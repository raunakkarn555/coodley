// Tracker service worker: network-first (always fresh when online), cached copy when offline.
const CACHE = 'coodley-tracker-v10';
const SHELL = ['/tools/progress-tracker/', '/assets/css/main.css', '/assets/js/tracker-bridge.js', '/assets/js/emoji-icons.js', '/tools/progress-tracker/tracker-ux.css', '/tools/progress-tracker/tracker-ux.js', '/tools/progress-tracker/coodley-ai.css', '/tools/progress-tracker/coodley-ai.js', '/icon-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const ok = u.origin === location.origin || u.hostname === 'cdnjs.cloudflare.com';
  if (!ok || u.pathname.startsWith('/.netlify/')) return;
  e.respondWith(fetch(r).then((res) => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then((x) => x.put(r, c)); } return res; })
    .catch(() => caches.match(r).then((m) => m || (r.mode === 'navigate' ? caches.match('/tools/progress-tracker/') : Response.error()))));
});
