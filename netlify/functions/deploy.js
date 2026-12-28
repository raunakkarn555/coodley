// POST /.netlify/functions/deploy
// admin+ only. Triggers NETLIFY_BUILD_HOOK_URL, rate-limited to once per
// 2 minutes (each deploy costs one of Netlify's free-tier build minutes —
// see PHASE 3 spec: "Har deploy Netlify credits kharch karta hai").
import { adminDb } from './_lib/firebaseAdmin.js';
import { AuthError } from './_lib/auth.js';
import { requireRole, ForbiddenError } from './_lib/requireRole.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { badRequest, forbidden, methodNotAllowed, ok, serverError, tooManyRequests, unauthorized } from './_lib/response.js';
import { guard } from './_lib/guard.js';

async function handlerImpl(event) {
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST']);

  let caller;
  try {
    caller = await requireRole(event, ['admin']);
  } catch (err) {
    if (err instanceof AuthError) return unauthorized(event, err.message);
    if (err instanceof ForbiddenError) return forbidden(event, err.message);
    throw err;
  }

  const hookUrl = process.env.NETLIFY_BUILD_HOOK_URL;
  if (!hookUrl) return badRequest('NETLIFY_BUILD_HOOK_URL is not configured.', event);

  try {
    // 1 per 2 minutes, GLOBALLY (not per-IP) — a shared key so two
    // different admins clicking "Deploy" seconds apart don't both
    // trigger a build.
    await rateLimit(event, 'deploy', { limit: 1, windowSeconds: 120, global: true });
  } catch (err) {
    if (err instanceof RateLimitError) {
      return tooManyRequests(
        event,
        'A deploy was already triggered recently. Please wait before deploying again.',
        err.retryAfterSeconds,
      );
    }
    throw err;
  }

  try {
    const res = await fetch(hookUrl, { method: 'POST' });
    if (!res.ok) return serverError(event, `Netlify build hook returned ${res.status}.`);

    const now = new Date().toISOString();
    await adminDb.collection('auditLog').add({ type: 'deploy', byUid: caller.uid, at: now });

    // Mark the current pending queue as "in flight" so the Publish
    // Queue screen reflects that a deploy was just kicked off, without
    // waiting for Netlify to report back (there's no webhook wired up
    // for build completion in this Spark-plan setup).
    const pending = await adminDb.collection('deployQueue').where('deployed', '==', false).limit(500).get();
    const batch = adminDb.batch();
    pending.docs.forEach((d) => batch.update(d.ref, { deployed: true, deployedAt: now, deployedBy: caller.uid }));
    await batch.commit();

    return ok({ triggered: true, at: now, queuedCount: pending.size }, event);
  } catch (err) {
    console.error('deploy.js error:', err);
    throw err; // guard() turns this into a readable JSON 500
  }
}

export const handler = guard(handlerImpl, 'deploy', { expose: true });
