// Coodley — slug generation + uniqueness checking.
//
// Titles are often Hindi/Hinglish ("Data Structures — पूरी Guide") so a
// plain `toLowerCase().replace(/\s/g,'-')` would either leave Devanagari
// in the URL (bad for links shared in plain-text chat apps) or collapse
// to an empty string. We transliterate common Hinglish patterns are NOT
// attempted (too unreliable); instead: strip non-ASCII, collapse
// whitespace/punctuation to hyphens, and if that leaves nothing
// meaningful, fall back to a short random suffix so the slug is never
// empty.
import { adminDb } from './firebaseAdmin.js';
import { randomToken } from './crypto.js';

export function slugify(input) {
  const ascii = String(input || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '') // strip diacritics from Latin chars
    // eslint-disable-next-line no-control-regex -- deliberate: strips anything outside the printable ASCII range (e.g. Devanagari), not a vulnerability
    .replace(/[^\x00-\x7F]/g, ' ')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

  return ascii || `untitled-${randomToken(3)}`;
}

// Firestore treats "/" as a path separator, so a fullPath such as "blog/js" cannot be a document ID.
// slugify() never produces "~", so this mapping is unambiguous.
export const pathKey = (fullPath) => String(fullPath).replace(/\//g, '~');

/**
 * Builds a full path from ancestor slugs + this node's own slug, e.g.
 * "learn/dsa/arrays". Root-level nodes (no parent) are just their own slug.
 */
export function buildFullPath(ancestorSlugs, ownSlug) {
  return [...ancestorSlugs, ownSlug].filter(Boolean).join('/');
}

/**
 * Ensures a fullPath is unique across `nodes` (and doesn't collide with a
 * `redirects` source, which would create a confusing double-hop).
 * Appends `-2`, `-3`, ... until it's free. `excludeNodeId` lets an update
 * keep its own current path without tripping over itself.
 */
export async function ensureUniqueFullPath(fullPath, { excludeNodeId } = {}) {
  let candidate = fullPath;
  let n = 2;
  // Bounded loop — quota-friendly, and a real title collision chain this
  // long (10+) almost certainly means something else is wrong upstream.
  for (let attempts = 0; attempts < 10; attempts += 1) {
    const [nodeSnap, redirectSnap] = await Promise.all([
      adminDb.collection('slugs').doc(pathKey(candidate)).get(),
      adminDb.collection('redirects').doc(pathKey(candidate)).get(),
    ]);
    const takenByOther = nodeSnap.exists && (!excludeNodeId || nodeSnap.data().nodeId !== excludeNodeId);
    if (!takenByOther && !redirectSnap.exists) return candidate;
    candidate = `${fullPath}-${n}`;
    n += 1;
  }
  return `${fullPath}-${randomToken(3)}`;
}
