// GET /.netlify/functions/my-ebooks   (auth required)
// → { ebooks: [{ id, slug, title, cover, author, pages, boughtAt, amount, source }] }
// The signed-in user's library (paid + claimed-free ebooks). File links are NOT included —
// those only come from ebook-download.js.
import { adminDb } from './_lib/firebaseAdmin.js';
import { requireUser, AuthError } from './_lib/auth.js';
import { handlePreflight } from './_lib/cors.js';
import { methodNotAllowed, ok, unauthorized } from './_lib/response.js';
import { guard } from './_lib/guard.js';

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

  const purchases = await adminDb.collection('ebookPurchases').where('uid', '==', user.uid).get();
  const rows = purchases.docs.map((d) => d.data());
  const snaps = await Promise.all(rows.map((r) => adminDb.collection('ebooks').doc(r.ebookId).get()));
  const ebooks = rows
    .map((r, i) => {
      const e = snaps[i].exists ? snaps[i].data() : null;
      if (!e) return null; // ebook deleted by the owner
      return {
        id: r.ebookId,
        slug: e.slug,
        title: e.title,
        author: e.author || '',
        pages: e.pages || 0,
        cover: e.cover?.url ? { url: e.cover.url, alt: e.cover.alt || e.title } : null,
        amount: r.amount || 0,
        source: r.source || 'paid',
        boughtAt: r.createdAt || null,
      };
    })
    .filter(Boolean)
    .sort((a, b) => String(b.boughtAt).localeCompare(String(a.boughtAt)));

  return ok({ ebooks }, event);
}

export const handler = guard(handlerImpl, 'my-ebooks');
