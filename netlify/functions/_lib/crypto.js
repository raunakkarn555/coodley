// Coodley — hashing utilities for Netlify Functions.
//
// IMPORTANT: password hashing is NEVER done here — Firebase Authentication
// handles that entirely on Google's side (bcrypt/scrypt under the hood).
// These helpers are for everything else that needs a one-way hash or a
// constant-time comparison: rate-limit keys, IP hashing for analytics /
// audit logs (never store a raw IP), and signed tokens (newsletter
// unsubscribe links, etc. — Phase 5/6A).
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

let warnedNoSalt = false;

/** SHA-256 hex digest of a UTF-8 string. */
export function sha256(input) {
  return createHash('sha256').update(String(input), 'utf8').digest('hex');
}

/**
 * Hash a client IP with a server-only salt (IP_HASH_SALT env var) so raw
 * IPs never land in Firestore (auditLog, rateLimit, download logs, daily
 * analytics rollups). Same IP + same salt always hashes the same way,
 * which is enough for rate-limiting and abuse detection without storing
 * anything personally identifying in the clear.
 */
export function hashIp(ip) {
  // Prefer the dedicated IP_HASH_SALT. If it was never set in Netlify, fall
  // back to a salt derived from the (already secret) service-account key so
  // rate-limiting keeps working instead of crashing every endpoint with a 502.
  let salt = process.env.IP_HASH_SALT;
  if (!salt) {
    salt = sha256(`${process.env.FIREBASE_PRIVATE_KEY || ''}|${process.env.FIREBASE_CLIENT_EMAIL || ''}|coodley-ip-salt`);
    if (!warnedNoSalt) {
      warnedNoSalt = true;
      console.warn('hashIp: IP_HASH_SALT is not set — using a derived fallback salt. Set IP_HASH_SALT in Netlify env vars.');
    }
  }
  return sha256(`${salt}:${ip || 'unknown'}`);
}

/** A URL-safe random token, e.g. for email-verify / unsubscribe links. */
export function randomToken(bytes = 32) {
  return randomBytes(bytes).toString('base64url');
}

/** HMAC-SHA256 hex digest — used to verify webhook signatures (Cashfree webhooks, etc.). */
export function hmacSha256(payload, secret) {
  return createHmac('sha256', secret).update(payload).digest('hex');
}

/**
 * Constant-time string comparison, length-safe (never short-circuits on
 * length mismatch in a way that leaks timing info). Use for comparing
 * secrets/signatures — never use `===` for that.
 */
export function safeEqual(a, b) {
  const bufA = Buffer.from(String(a), 'utf8');
  const bufB = Buffer.from(String(b), 'utf8');
  if (bufA.length !== bufB.length) {
    // Still run a constant-time compare against a same-length buffer so
    // the length mismatch itself doesn't produce a materially different
    // timing signature than a same-length mismatch would.
    timingSafeEqual(bufA, bufA);
    return false;
  }
  return timingSafeEqual(bufA, bufB);
}
