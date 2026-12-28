// Coodley — allow-listed external image hosts.
// This is the SINGLE SOURCE OF TRUTH: the Image Link Picker (Phase 3),
// server-side validation, and the CSP `img-src` directive (scripts/sync-csp.js)
// all read from this file. Add a host here and run `npm run sync-csp`.

export const IMAGE_HOSTS = [
  {
    host: 'images.pexels.com',
    label: 'Pexels',
    risk: 'ok',
    note: 'Free license. Direct hotlinking generally supported. Use ?auto=compress&cs=tinysrgb&w=N for sizing.',
  },
  {
    host: 'cdn.pixabay.com',
    label: 'Pixabay',
    risk: 'caution',
    note: "Pixabay's docs don't guarantee permanent hotlinking and their API URLs can expire. Avoid for critical banners.",
  },
  {
    host: 'images.unsplash.com',
    label: 'Unsplash',
    risk: 'ok',
    note: 'Free license, hotlinking commonly supported. Use ?w=N&q=80&fm=webp for sizing.',
  },
  {
    host: 'i.pinimg.com',
    label: 'Pinterest',
    risk: 'warning',
    note: 'Not a licensed image source — the pinned image usually belongs to someone else. Only use your own pins or images you have permission for.',
  },
  {
    host: 'encrypted-tbn0.gstatic.com',
    label: 'Google Images thumbnail',
    risk: 'warning',
    note: 'Small, temporary thumbnail of an image that usually belongs to someone else. Prefer Pexels, Unsplash or your own GitHub image.',
  },
  {
    host: 'encrypted-tbn1.gstatic.com',
    label: 'Google Images thumbnail',
    risk: 'warning',
    note: 'Small, temporary thumbnail of an image that usually belongs to someone else. Prefer Pexels, Unsplash or your own GitHub image.',
  },
  {
    host: 'encrypted-tbn2.gstatic.com',
    label: 'Google Images thumbnail',
    risk: 'warning',
    note: 'Small, temporary thumbnail of an image that usually belongs to someone else. Prefer Pexels, Unsplash or your own GitHub image.',
  },
  {
    host: 'encrypted-tbn3.gstatic.com',
    label: 'Google Images thumbnail',
    risk: 'warning',
    note: 'Small, temporary thumbnail of an image that usually belongs to someone else. Prefer Pexels, Unsplash or your own GitHub image.',
  },
  {
    host: 'cdn.jsdelivr.net',
    label: 'jsDelivr (GitHub repo)',
    risk: 'recommended',
    note: 'Most stable option. Serve your own images from a public GitHub repo via the jsDelivr CDN. Best for logo / OG image / important banners.',
  },
  {
    host: 'raw.githubusercontent.com',
    label: 'GitHub (raw)',
    risk: 'ok',
    note: 'Stable, but prefer jsDelivr for CDN caching and lower GitHub bandwidth pressure.',
  },
];

export const ALLOWED_IMAGE_HOSTS = IMAGE_HOSTS.map((h) => h.host);

export function hostOf(url) {
  try {
    return new URL(url).host;
  } catch {
    return null;
  }
}

export function isAllowedImageHost(url) {
  const host = hostOf(url);
  return !!host && ALLOWED_IMAGE_HOSTS.includes(host);
}

export function sourceOf(url) {
  const host = hostOf(url);
  const match = IMAGE_HOSTS.find((h) => h.host === host);
  return match ? match.label : 'Other';
}
