// Coodley — ebook helpers shared by create-order / ebook-download / my-ebooks.
//
// Collections (all written ONLY by Netlify Functions via firebase-admin):
//   ebooks/{id}               public metadata (readable by everyone once status === 'published')
//   ebookFiles/{id}           { downloadUrl } — SERVER-ONLY, never readable by clients
//   ebookPurchases/{uid_id}   a user's library entry (paid order, or a claimed free ebook)
import { adminDb } from './firebaseAdmin.js';
import { DEFAULT_CLOUD_EBOOK_DISCOUNT } from '../../../src/config/plans.js';

export const purchaseId = (uid, ebookId) => `${uid}_${ebookId}`;

export async function getEbook(ebookId) {
  const snap = await adminDb.collection('ebooks').doc(ebookId).get();
  return snap.exists ? { id: snap.id, ...snap.data() } : null;
}

export async function hasPurchased(uid, ebookId) {
  const snap = await adminDb.collection('ebookPurchases').doc(purchaseId(uid, ebookId)).get();
  return snap.exists;
}

/** Final price in INR (integer). Orbit members get the ebook's discount (or the site default). */
export function priceFor(ebook, isCloud) {
  const base = Number(ebook.price) || 0;
  if (base <= 0 || !isCloud) return base;
  const pct = Number.isFinite(ebook.cloudDiscountPercent) ? ebook.cloudDiscountPercent : DEFAULT_CLOUD_EBOOK_DISCOUNT;
  const discounted = Math.round(base * (1 - Math.min(Math.max(pct, 0), 90) / 100));
  return Math.max(discounted, 1); // Cashfree minimum
}
