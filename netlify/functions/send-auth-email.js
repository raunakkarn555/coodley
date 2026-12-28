// POST /.netlify/functions/send-auth-email
// Body: { type: 'verify' }                 — needs Authorization: Bearer <idToken>
//       { type: 'reset', email: string }   — public (rate-limited)
//
// Generates the Firebase action link with firebase-admin, then emails it
// ourselves from the Coodley domain (Resend) with a branded template, so the
// mail says only "Coodley" (no Firebase project id) and lands in the inbox
// instead of spam. The link points to OUR pages (/verify-email, /reset-password).
import { adminAuth } from './_lib/firebaseAdmin.js';
import { requireUser, AuthError } from './_lib/auth.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { sendEmail } from './_lib/email.js';
import { verifyEmailTemplate, resetPasswordTemplate } from './_lib/authEmail.js';
import { handlePreflight } from './_lib/cors.js';
import { methodNotAllowed, ok, tooManyRequests, unauthorized, unprocessable, json } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const SITE_URL = (process.env.SITE_URL || process.env.URL || 'https://coodley.in').replace(/\/$/, '');

const schema = z.object({
  type: z.enum(['verify', 'reset']),
  email: z.string().email().max(254).optional(),
});

function oobCodeFrom(firebaseLink) {
  return new URL(firebaseLink).searchParams.get('oobCode');
}

async function handlerImpl(event) {
  const preflight = handlePreflight(event);
  if (preflight) return preflight;
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST', 'OPTIONS']);

  let body;
  try {
    body = parseBody(event, schema);
  } catch (err) {
    if (err instanceof ValidationError) return unprocessable(event, 'Invalid request body.', err.issues);
    throw err;
  }

  try {
    await rateLimit(event, `auth-email-${body.type}`, { limit: 6, windowSeconds: 600 });
  } catch (err) {
    if (err instanceof RateLimitError) {
      return tooManyRequests(event, 'Too many requests. Please try again later.', err.retryAfterSeconds);
    }
    throw err;
  }

  if (body.type === 'verify') {
    let user;
    try {
      user = await requireUser(event);
    } catch (err) {
      if (err instanceof AuthError) return unauthorized(event, err.message);
      throw err;
    }
    if (!user.email) return unprocessable(event, 'This account has no email address.');
    if (user.emailVerified) return ok({ sent: false, alreadyVerified: true }, event);

    const fbLink = await adminAuth.generateEmailVerificationLink(user.email);
    const link = `${SITE_URL}/verify-email?mode=verifyEmail&oobCode=${encodeURIComponent(oobCodeFrom(fbLink))}`;
    const result = await sendEmail({ to: user.email, ...verifyEmailTemplate({ link, siteUrl: SITE_URL }) });
    if (!result.sent) return json(503, { ok: false, error: 'Email service is not configured.' }, event);
    return ok({ sent: true }, event);
  }

  // type === 'reset'
  if (!body.email) return unprocessable(event, 'Email is required.');
  try {
    const fbLink = await adminAuth.generatePasswordResetLink(body.email);
    const link = `${SITE_URL}/reset-password?mode=resetPassword&oobCode=${encodeURIComponent(oobCodeFrom(fbLink))}`;
    const result = await sendEmail({ to: body.email, ...resetPasswordTemplate({ link, siteUrl: SITE_URL }) });
    if (!result.sent) return json(503, { ok: false, error: 'Email service is not configured.' }, event);
  } catch (err) {
    // Unknown email: answer exactly like success so accounts can't be enumerated.
    if (err?.code === 'auth/user-not-found' || err?.errorInfo?.code === 'auth/user-not-found') {
      return ok({ sent: true }, event);
    }
    throw err;
  }
  return ok({ sent: true }, event);
}

export const handler = guard(handlerImpl, 'send-auth-email');
