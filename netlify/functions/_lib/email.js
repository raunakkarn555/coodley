// Coodley — minimal email-sending helper.
//
// Uses Resend's HTTP API (https://resend.com) since it's a single REST
// call with no SDK needed — keeps the Netlify Functions bundle small.
// Swap the fetch call below for any other provider (Postmark, SendGrid,
// etc.) without touching call sites, since everything goes through
// `sendEmail()`.
//
// If RESEND_API_KEY isn't set (e.g. local dev, or before the owner has
// picked a provider), this logs the email instead of sending it and
// still resolves successfully — so contact-form/feedback submissions
// never fail just because email isn't wired up yet.
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const FROM_ADDRESS = process.env.EMAIL_FROM || 'Coodley <notifications@coodley.in>';
const NOTIFY_TO = process.env.EMAIL_NOTIFY_TO || 'raunakkarn555@gmail.com';

export async function sendEmail({ to = NOTIFY_TO, subject, text, html }) {
  if (!RESEND_API_KEY) {
    console.log(`[email: not configured, logging instead] to=${to} subject="${subject}"\n${text}`);
    return { sent: false, reason: 'RESEND_API_KEY not set' };
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from: FROM_ADDRESS, to: [to], subject, text, html: html || `<p>${text}</p>` }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    console.error(`email send failed: ${res.status} ${body}`);
    return { sent: false, reason: `Resend API ${res.status}` };
  }

  return { sent: true };
}
