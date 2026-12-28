// GET/PUT /.netlify/functions/tracker-sync   (auth required, Orbit plan only)
// Cloud storage for the Progress Tracker page. Free users never call a
// successful path here — their tracker stays in the browser's localStorage.
//   GET → { data: <json string|null>, updatedAt }          (402 when plan inactive)
//   PUT → body { data: <json string> } saves it            (402 when plan inactive)
import { adminDb } from './_lib/firebaseAdmin.js';
import { requireUser, AuthError } from './_lib/auth.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { handlePreflight } from './_lib/cors.js';
import { hasCloudAccess } from './_lib/subscription.js';
import { methodNotAllowed, ok, serverError, tooManyRequests, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const MAX_CHARS = 900000; // Firestore doc limit is 1 MiB
const schema = z.object({ data: z.string().max(MAX_CHARS) });
const paymentRequired = (event, message) => ({
  statusCode: 402,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ ok: false, error: message, cloud: false }),
});

async function handlerImpl(event) {
  const preflight = handlePreflight(event);
  if (preflight) return preflight;
  if (!['GET', 'PUT'].includes(event.httpMethod)) return methodNotAllowed(event, ['GET', 'PUT', 'OPTIONS']);

  let user;
  try {
    user = await requireUser(event);
  } catch (err) {
    if (err instanceof AuthError) return unauthorized(event, err.message);
    throw err;
  }

  try {
    await rateLimit(event, 'tracker-sync', { limit: 60, windowSeconds: 60 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, undefined, err.retryAfterSeconds);
    throw err;
  }

  try {
    const cloud = await hasCloudAccess(user.uid, user.role);
    if (!cloud) return paymentRequired(event, 'Orbit plan is not active. Recharge to use cloud sync.');

    const ref = adminDb.collection('trackerData').doc(user.uid);

    if (event.httpMethod === 'GET') {
      const snap = await ref.get();
      return ok({ cloud: true, data: snap.exists ? snap.data().data : null, updatedAt: snap.exists ? snap.data().updatedAt : null }, event);
    }

    let body;
    try {
      body = parseBody(event, schema);
      const parsed = JSON.parse(body.data);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object');
    } catch (err) {
      if (err instanceof ValidationError) return unprocessable(event, 'Invalid request body (tracker data too large?).', err.issues);
      return unprocessable(event, 'Tracker data must be a JSON object.');
    }
    const updatedAt = new Date().toISOString();
    await ref.set({ uid: user.uid, data: body.data, updatedAt });
    return ok({ cloud: true, updatedAt }, event);
  } catch (err) {
    console.error('tracker-sync error:', err);
    return serverError(event);
  }
}

export const handler = guard(handlerImpl, 'tracker-sync');
