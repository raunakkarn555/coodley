// POST /.netlify/functions/contact
// Public. Body: { name, email, message, topic?, turnstileToken, website? }
// `hp_check` (and the legacy `website`) is a honeypot field — real users never fill it in (it's
// hidden via CSS on the form); any non-empty value is a near-certain bot.
import { adminDb } from './_lib/firebaseAdmin.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { verifyTurnstile } from './_lib/turnstile.js';
import { sendEmail } from './_lib/email.js';
import { handlePreflight } from './_lib/cors.js';
import { methodNotAllowed, ok, serverError, tooManyRequests, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(2000),
  topic: z.string().trim().max(40).optional(),
  turnstileToken: z.string().nullish(),
  // Honeypot — real users leave it empty. NOT validated here (browser autofill can fill it by
  // accident). A filled honeypot never loses the message: it is saved flagged `spam: true` and
  // shows up under Admin → Inbox → spam instead of the normal list.
  hp_check: z.string().nullish(),
  website: z.string().nullish(), // legacy field name (cached older pages)
});

/** Human-readable reason for a failed validation (shown directly on the contact form). */
function friendlyReason(issues) {
  const f = issues?.fieldErrors || {};
  if (f.name) return 'Enter your name (maximum 100 characters).';
  if (f.email) return 'Enter a valid email address.';
  if (f.message) return 'The message must be between 10 and 2000 characters.';
  return 'The form data is not valid. Reload the page and try again.';
}

async function handlerImpl(event) {
  const preflight = handlePreflight(event);
  if (preflight) return preflight;
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST', 'OPTIONS']);

  let body;
  try {
    body = parseBody(event, schema);
  } catch (err) {
    if (err instanceof ValidationError) return unprocessable(event, friendlyReason(err.issues), err.issues);
    throw err;
  }

  const suspectedSpam = !!(body.hp_check || body.website);

  try {
    await rateLimit(event, 'contact', { limit: 5, windowSeconds: 3600 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, 'Too many messages. Try again in an hour.', err.retryAfterSeconds);
    throw err;
  }

  const remoteIp = event.headers['x-nf-client-connection-ip'] || event.headers['x-forwarded-for'];
  const turnstileOk = await verifyTurnstile(body.turnstileToken, remoteIp);
  if (!turnstileOk) return unprocessable(event, 'Spam check failed. Reload the page and try again.');

  try {
    const now = new Date().toISOString();
    await adminDb.collection('inbox').add({
      type: 'contact',
      name: body.name,
      email: body.email,
      topic: body.topic || null,
      message: body.message,
      read: false,
      spam: suspectedSpam,
      createdAt: now,
    });

    // Suspected spam is stored but never emailed.
    if (suspectedSpam) return ok({ sent: true }, event);

    // The message is already saved (it shows up in Admin → Inbox). A failing email notification
    // must never turn that into an error for the visitor.
    try {
      await sendEmail({
        subject: `Coodley contact form${body.topic ? ` [${body.topic}]` : ''}: ${body.name}`,
        text: `From: ${body.name} <${body.email}>\n\n${body.message}`,
      });
    } catch (mailErr) {
      console.error('contact.js: notification email failed (message was saved):', mailErr);
    }

    return ok({ sent: true }, event);
  } catch (err) {
    console.error('contact.js error:', err);
    return serverError(event);
  }
}

export const handler = guard(handlerImpl, 'contact');
