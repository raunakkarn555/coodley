// Coodley — auth helper for Netlify Functions: parse the Bearer token,
// verify it against Firebase Auth (checking revocation), and return a
// small, safe shape functions can rely on for role checks.
import { adminAuth } from './firebaseAdmin.js';

export class AuthError extends Error {}

function parseBearer(event) {
  const header = event?.headers?.authorization || event?.headers?.Authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  const token = header.slice('Bearer '.length).trim();
  return token || null;
}

/**
 * Verifies the caller's Firebase ID token.
 * - `checkRevoked = true` catches tokens issued before a `revokeRefreshTokens`
 *   call (e.g. right after a role change), so a stale token can't still be
 *   used with the old role for up to an hour.
 * Returns { uid, role, emailVerified, token } or throws AuthError.
 */
export async function requireUser(event, { checkRevoked = true } = {}) {
  const idToken = parseBearer(event);
  if (!idToken) throw new AuthError('Missing Authorization: Bearer <idToken> header.');

  let decoded;
  try {
    decoded = await adminAuth.verifyIdToken(idToken, checkRevoked);
  } catch {
    throw new AuthError('Invalid or expired token.');
  }

  return {
    uid: decoded.uid,
    role: decoded.role || 'user',
    emailVerified: !!decoded.email_verified,
    email: decoded.email || null,
    token: decoded,
  };
}

/** Same as requireUser, but returns null instead of throwing when there's no token. */
export async function optionalUser(event, opts) {
  try {
    return await requireUser(event, opts);
  } catch {
    return null;
  }
}
