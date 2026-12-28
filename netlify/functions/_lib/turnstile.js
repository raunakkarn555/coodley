// Coodley — Cloudflare Turnstile verification (spam/bot gate on the
// contact form). If TURNSTILE_SECRET_KEY isn't set yet, verification is
// skipped with a warning — matches the graceful-degrade pattern used for
// email (_lib/email.js) and Firebase credentials elsewhere, so a fresh
// clone still works end-to-end before every third-party service is wired up.
const SECRET = process.env.TURNSTILE_SECRET_KEY;

export async function verifyTurnstile(token, remoteIp) {
  if (!SECRET) {
    console.warn('verifyTurnstile: TURNSTILE_SECRET_KEY not set — skipping verification.');
    return true;
  }
  if (!token) return false;

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret: SECRET, response: token, ...(remoteIp ? { remoteip: remoteIp } : {}) }),
    });
    const data = await res.json();
    return !!data.success;
  } catch (err) {
    console.error('verifyTurnstile: request failed', err);
    return false;
  }
}
