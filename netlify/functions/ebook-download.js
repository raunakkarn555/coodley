// POST /.netlify/functions/ebook-download   (auth required)
// Body: { ebookId } → { url, title }
//   • free ebook   → claimed into the user's library on first download
//   • paid ebook   → only if the user has bought it (ebookPurchases/{uid_ebookId})
//   • owner        → may always download (to check the file)
// Free plan: limited downloads per day (src/config/plans.js); Orbit plan: unlimited.
// The real file link lives in ebookFiles/{id} (clients can never read it) and is only
// returned here, after the checks above.
import { adminDb } from './_lib/firebaseAdmin.js';
import { requireUser, AuthError } from './_lib/auth.js';
import { parseBody, z, ValidationError } from './_lib/validate.js';
import { rateLimit, RateLimitError } from './_lib/rateLimit.js';
import { handlePreflight } from './_lib/cors.js';
import { consumeQuota, QuotaError, quotaResponse } from './_lib/quota.js';
import { getEbook, hasPurchased, purchaseId } from './_lib/ebooks.js';
import { json, methodNotAllowed, notFound, ok, tooManyRequests, unauthorized, unprocessable } from './_lib/response.js';
import { guard } from './_lib/guard.js';

const schema = z.object({ ebookId: z.string().min(1).max(60) });

async function handlerImpl(event) {
  const preflight = handlePreflight(event);
  if (preflight) return preflight;
  if (event.httpMethod !== 'POST') return methodNotAllowed(event, ['POST', 'OPTIONS']);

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
    await rateLimit(event, 'ebook-download', { limit: 20, windowSeconds: 600 });
  } catch (err) {
    if (err instanceof RateLimitError) return tooManyRequests(event, undefined, err.retryAfterSeconds);
    throw err;
  }

  const ebook = await getEbook(body.ebookId);
  const isOwner = user.role === 'owner';
  if (!ebook || (ebook.status !== 'published' && !isOwner)) return notFound(event, 'Ebook not found.');

  const isFree = (Number(ebook.price) || 0) === 0;
  if (!isFree && !isOwner && !(await hasPurchased(user.uid, ebook.id))) {
    return json(402, { ok: false, error: 'This is a paid ebook — purchase it first.', purchaseRequired: true }, event);
  }

  try {
    await consumeQuota(user.uid, 'ebookDownload');
  } catch (err) {
    if (err instanceof QuotaError) return quotaResponse(event, err);
    throw err;
  }

  const file = await adminDb.collection('ebookFiles').doc(ebook.id).get();
  const url = file.exists ? file.data().downloadUrl : null;
  if (!url) return notFound(event, 'The file for this ebook is not available yet.');

  // Library entry: free ebooks are "claimed" on first download so they show up in Dashboard → My Ebooks.
  if (isFree && !isOwner) {
    await adminDb
      .collection('ebookPurchases')
      .doc(purchaseId(user.uid, ebook.id))
      .set({ uid: user.uid, ebookId: ebook.id, amount: 0, source: 'free', createdAt: new Date().toISOString() }, { merge: true });
  }
  return ok({ url, title: ebook.title }, event);
}

export const handler = guard(handlerImpl, 'ebook-download');
