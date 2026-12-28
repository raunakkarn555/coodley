// GET/PUT /.netlify/functions/path-sync   (auth required)
// Cloud copy of "My Path" (which units the learner picked for the Progress Tracker).
//   Orbit plan  → unlimited saves, always synced.
//   Free plan   → a small LIFETIME trial (FREE_PATH_SYNC_SAVES saves, src/config/plans.js). When it is
//                 used up the account just stays in normal (this-browser-only) mode: 200 + exhausted:true.
//                 Nobody is charged automatically; Orbit plan is a separate, explicit purchase.
//   GET → { cloud, used, limit, exhausted, units, updatedAt }   (units only while allowed)
//   PUT → body { units: ['u1', ...] } → { saved, cloud, used, limit, exhausted }
import { adminDb } from './_lib/firebaseAdmin.js';
import { requireUser, AuthError } from './_lib/auth.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { handlePreflight } from './_lib/cors.js';
import { hasCloudAccess } from './_lib/subscription.js';
import { methodNotAllowed, ok, serverError, tooManyRequests, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';
import { FREE_PATH_SYNC_SAVES } from '../../src/config/plans.js';

const UNIT_IDS = ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u8', 'u9', 'u10'];
const schema = z.object({ units: z.array(z.enum(UNIT_IDS)).min(1).max(UNIT_IDS.length) });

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
    await rateLimit(event, 'path-sync', { limit: 30, windowSeconds: 60 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, undefined, err.retryAfterSeconds);
    throw err;
  }

  try {
    const cloud = await hasCloudAccess(user.uid, user.role);
    const ref = adminDb.collection('pathSync').doc(user.uid);

    if (event.httpMethod === 'GET') {
      const snap = await ref.get();
      const d = snap.exists ? snap.data() : {};
      const used = d.freeSaves || 0;
      const exhausted = !cloud && used >= FREE_PATH_SYNC_SAVES;
      return ok({ cloud, used, limit: FREE_PATH_SYNC_SAVES, exhausted, units: exhausted ? null : d.units || null, updatedAt: d.updatedAt || null }, event);
    }

    let body;
    try {
      body = parseBody(event, schema);
    } catch (err) {
      if (err instanceof ValidationError) return unprocessable(event, 'Invalid units.', err.issues);
      throw err;
    }
    const units = [...new Set(body.units)];
    const updatedAt = new Date().toISOString();

    const result = await adminDb.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      const used = snap.exists ? snap.data().freeSaves || 0 : 0;
      if (cloud) {
        tx.set(ref, { uid: user.uid, units, updatedAt, freeSaves: used }, { merge: true });
        return { saved: true, used };
      }
      if (used >= FREE_PATH_SYNC_SAVES) return { saved: false, used };
      tx.set(ref, { uid: user.uid, units, updatedAt, freeSaves: used + 1 }, { merge: true });
      return { saved: true, used: used + 1 };
    });
    return ok({ saved: result.saved, cloud, used: result.used, limit: FREE_PATH_SYNC_SAVES, exhausted: !cloud && result.used >= FREE_PATH_SYNC_SAVES }, event);
  } catch (err) {
    console.error('path-sync error:', err);
    return serverError(event);
  }
}

export const handler = guard(handlerImpl, 'path-sync');
