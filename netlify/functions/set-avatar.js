// POST /.netlify/functions/set-avatar
// Any signed-in user. Body: { type: 'google'|'builtin'|'link', value }
//   - google:  value ignored, uses the Firebase Auth photoURL from Google sign-in
//   - builtin: value is one of the built-in avatar preset ids (src/config/avatars.js)
//   - link:    value is an image URL — validated with the SAME SSRF-safe
//              check the admin Image Link Picker uses (imageValidate.js),
//              just without requiring editor+ role, since this is a
//              self-service profile action, not content publishing.
import { adminAuth, adminDb } from './_lib/firebaseAdmin.js';
import { requireUser, AuthError } from './_lib/auth.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { validateImageUrl, ImageValidationError } from './_lib/imageValidate.js';
import { badRequest, methodNotAllowed, ok, serverError, tooManyRequests, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';
import { consumeQuota, QuotaError, quotaResponse } from './_lib/quota.js';

const BUILTIN_IDS = ['bolt', 'owl', 'fox', 'rocket', 'ghost', 'robot'];

const schema = z.object({
  type: z.enum(['google', 'builtin', 'link']),
  value: z.string().optional(),
});

async function handlerImpl(event) {
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST']);

  let user;
  try {
    user = await requireUser(event);
  } catch (err) {
    if (err instanceof AuthError) return unauthorized(event, err.message);
    throw err;
  }

  let body;
  try {
    body = parseBody(event, schema);
  } catch (err) {
    if (err instanceof ValidationError) return unprocessable(event, 'Invalid request body.', err.issues);
    throw err;
  }

  try {
    await rateLimit(event, 'set-avatar', { limit: 10, windowSeconds: 60 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, undefined, err.retryAfterSeconds);
    throw err;
  }

  try {
    await consumeQuota(user.uid, 'avatarChange');
  } catch (err) {
    if (err instanceof QuotaError) return quotaResponse(event, err);
    throw err;
  }

  try {
    let photoURL = null;
    let avatarType = body.type;

    if (body.type === 'google') {
      const authUser = await adminAuth.getUser(user.uid);
      const googlePhoto = authUser.providerData.find((p) => p.providerId === 'google.com')?.photoURL;
      if (!googlePhoto) return badRequest('No Google photo available for this account.', event);
      photoURL = googlePhoto;
    } else if (body.type === 'builtin') {
      if (!BUILTIN_IDS.includes(body.value)) return badRequest('Unknown built-in avatar id.', event);
      photoURL = `builtin:${body.value}`;
    } else if (body.type === 'link') {
      if (!body.value) return badRequest('`value` (image URL) is required for type "link".', event);
      try {
        const validated = await validateImageUrl(body.value);
        photoURL = validated.finalUrl;
      } catch (err) {
        if (err instanceof ImageValidationError) return unprocessable(event, err.message, { hint: err.hint });
        throw err;
      }
    }

    await adminDb.collection('users').doc(user.uid).set({ photoURL, avatarType }, { merge: true });
    return ok({ photoURL, avatarType }, event);
  } catch (err) {
    console.error('set-avatar.js error:', err);
    return serverError(event);
  }
}

export const handler = guard(handlerImpl, 'set-avatar');
