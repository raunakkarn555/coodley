// POST /.netlify/functions/track-event
// Public (works for guests too, best-effort). Body: { type: 'completion', nodeId }
// Increments stats/{yyyy-mm-dd}.completions.{nodeId} — a daily rollup
// counter, NOT a per-event row, so this never grows the database per
// visitor the way raw event logging would. Deliberately only tracks
// deliberate actions (lesson completion), not page views, to avoid a
// Function call + Firestore write on every single page load.
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from './_lib/firebaseAdmin.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { handlePreflight } from './_lib/cors.js';
import { methodNotAllowed, ok, tooManyRequests, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const schema = z.object({ type: z.literal('completion'), nodeId: z.string() });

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
    await rateLimit(event, 'track-event', { limit: 30, windowSeconds: 60 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, undefined, err.retryAfterSeconds);
    throw err;
  }

  // Best-effort: analytics should never break the actual feature it's
  // measuring. Any Firestore error here is swallowed (logged, not thrown).
  try {
    const today = new Date().toISOString().slice(0, 10);
    await adminDb.collection('stats').doc(today).set(
      { completions: { [body.nodeId]: FieldValue.increment(1) } },
      { merge: true },
    );
  } catch (err) {
    console.error('track-event.js: failed to record (non-fatal):', err);
  }

  return ok({ recorded: true }, event);
}

export const handler = guard(handlerImpl, 'track-event');
