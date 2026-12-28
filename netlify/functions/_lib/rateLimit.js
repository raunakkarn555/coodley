// Coodley — Firestore-backed rate limiter.
//
// Design goal: cheap on the Spark plan's daily write quota. Each call is
// AT MOST 1 read + 1 write (a single doc get+set in a transaction), not a
// query. The window is fixed (not a true sliding window) to keep it to
// one doc per key per window instead of one doc per request.
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from './firebaseAdmin.js';
import { hashIp } from './crypto.js';

export class RateLimitError extends Error {
  constructor(retryAfterSeconds) {
    super('Too many requests.');
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

function clientIp(event) {
  const fwd = event?.headers?.['x-nf-client-connection-ip'] || event?.headers?.['x-forwarded-for'];
  if (!fwd) return 'unknown';
  return fwd.split(',')[0].trim();
}

/**
 * @param {object} event Netlify function event
 * @param {string} route a short, stable key for the endpoint, e.g. 'contact-form'
 * @param {{ limit?: number, windowSeconds?: number, global?: boolean }} [opts]
 *   default: 10 requests / 60s, keyed per-IP. Pass `global: true` for a
 *   single shared counter across ALL callers regardless of IP (e.g. the
 *   site-wide "1 deploy per 2 minutes" limit).
 * @returns {Promise<void>} resolves if under the limit, throws RateLimitError otherwise
 */
export async function rateLimit(event, route, opts = {}) {
  try {
    await checkLimit(event, route, opts);
  } catch (err) {
    if (err instanceof RateLimitError) throw err;
    // Fail OPEN: the limiter itself (Firestore hiccup, quota, config) must
    // never take a feature down. Log it and let the request through.
    console.error(`rateLimit(${route}) failed — allowing request:`, err);
  }
}

async function checkLimit(event, route, opts) {
  const limit = opts.limit ?? 10;
  const windowSeconds = opts.windowSeconds ?? 60;

  const key = opts.global ? `global:${route}` : `${hashIp(clientIp(event))}:${route}`;
  const windowId = Math.floor(Date.now() / 1000 / windowSeconds);
  const docId = `${key}:${windowId}`;
  const ref = adminDb.collection('rateLimits').doc(docId);

  const result = await adminDb.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const count = snap.exists ? snap.data().count || 0 : 0;
    if (count >= limit) return { blocked: true, count };
    tx.set(
      ref,
      {
        count: FieldValue.increment(1),
        route,
        expiresAt: (windowId + 1) * windowSeconds * 1000,
      },
      { merge: true },
    );
    return { blocked: false, count: count + 1 };
  });

  if (result.blocked) {
    const retryAfterSeconds = (windowId + 1) * windowSeconds - Math.floor(Date.now() / 1000);
    throw new RateLimitError(Math.max(retryAfterSeconds, 1));
  }
}

// NOTE: `rateLimits` docs are short-lived (one per key per window). There
// is no Cloud Functions on this plan to auto-expire them via TTL policies
// running server-side triggers, but Firestore DOES support native TTL
// policies configured purely via the console/gcloud (no Cloud Functions
// required) — set a TTL policy on the `expiresAt` field for this
// collection so old docs clean themselves up without costing extra reads.
