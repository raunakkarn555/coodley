// GET /.netlify/functions/me
// Returns the caller's own safe profile fields, creating users/{uid} on
// first call (default role: 'user'). Never returns the whole doc as-is —
// only an explicit allow-list of fields, so anything sensitive we add to
// the user doc later doesn't leak by accident.
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb } from './_lib/firebaseAdmin.js';
import { requireUser, AuthError } from './_lib/auth.js';
import { handlePreflight } from './_lib/cors.js';
import { methodNotAllowed, ok, serverError, unauthorized } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const SAFE_FIELDS = ['uid', 'email', 'displayName', 'photoURL', 'role', 'createdAt', 'emailVerified', 'progressSummary', 'emailPrefs'];

function pick(obj, fields) {
  const out = Object.fromEntries(fields.map((f) => [f, obj?.[f] ?? null]));
  // Firestore Timestamps don't serialize cleanly — expose only a plain, safe subscription shape.
  const sub = obj?.subscription;
  out.subscription = sub ? { status: sub.status || null, plan: sub.plan || null, expiresAt: sub.expiresAtISO || null } : null;
  const grant = obj?.cloudGrant;
  out.cloudGrant = grant ? { permanent: !!grant.permanent, expiresAt: grant.expiresAtISO || null } : null;
  return out;
}

async function handlerImpl(event) {
  const preflight = handlePreflight(event);
  if (preflight) return preflight;

  if (event.httpMethod !== 'GET') return methodNotAllowed(event, ['GET', 'OPTIONS']);

  let user;
  try {
    user = await requireUser(event);
  } catch (err) {
    if (err instanceof AuthError) return unauthorized(event, err.message);
    throw err;
  }

  try {
    const ref = adminDb.collection('users').doc(user.uid);
    const snap = await ref.get();

    if (!snap.exists) {
      const profile = {
        uid: user.uid,
        email: user.email,
        displayName: user.token.name || null,
        photoURL: user.token.picture || null,
        role: 'user',
        emailVerified: user.emailVerified,
        createdAt: new Date().toISOString(),
      };
      await ref.set(profile);

      // Daily signup rollup — this is the natural, once-per-account hook
      // for it (the user doc is created exactly once, right here), so no
      // separate "track signup" call is needed from the client.
      const today = new Date().toISOString().slice(0, 10);
      await adminDb
        .collection('stats')
        .doc(today)
        .set({ signups: FieldValue.increment(1) }, { merge: true })
        .catch((err) => console.error('me.js: signup rollup failed (non-fatal):', err));

      return ok(pick(profile, SAFE_FIELDS), event);
    }

    return ok(pick({ uid: user.uid, ...snap.data() }, SAFE_FIELDS), event);
  } catch (err) {
    console.error('me.js error:', err);
    throw err; // guard() turns this into a readable JSON 500
  }
}

export const handler = guard(handlerImpl, 'me');
