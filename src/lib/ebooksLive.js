// Live refresh of the ebook store from Firestore (public read of PUBLISHED ebooks).
// The pages are pre-rendered at build time for SEO; this keeps price changes and
// brand-new ebooks visible immediately, without waiting for the next deploy.
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from './firebase';

export async function fetchPublishedEbooks() {
  if (!db) return null;
  const snap = await getDocs(query(collection(db, 'ebooks'), where('status', '==', 'published')));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => String(b.publishedAt || '').localeCompare(String(a.publishedAt || '')));
}

export const rupees = (n) => (n > 0 ? `₹${n}` : 'Free');
