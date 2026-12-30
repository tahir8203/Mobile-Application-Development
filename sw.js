/* MAD Course offline cache. Bump VERSION with the ?v= number in index.html. */
/* lectures that have phone demos in assets/demos/ (keep in step with DEMO_FILES in assets/present.js) */
const DEMO_LIST = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
const VERSION = 'mad-v25';
const CORE = ['./', 'index.html', 'manifest.webmanifest',
  'assets/theme.css?v=25', 'assets/present.css?v=25', 'assets/portal.css?v=25',
  'assets/portal-data.js?v=25', 'assets/present.js?v=25', 'assets/course-data.js?v=25',
  'assets/course.js?v=25', 'assets/labs.js?v=25', 'assets/portal.js?v=25',
  'handout.html', 'assets/handout.css?v=25', 'assets/handout.js?v=25',
  'assets/instructor.webp', 'assets/icons/icon-192.png']
  .concat(DEMO_LIST.map(n => 'assets/demos/l' + String(n).padStart(2, '0') + '.js?v=25'))
  .concat(Array.from({ length: 16 }, (_, i) => 'assets/explain/l' + String(i + 1).padStart(2, '0') + '.js?v=25'))
  .concat(Array.from({ length: 16 }, (_, i) => 'assets/slides/l' + String(i + 1).padStart(2, '0') + '.js?v=25'));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const page = req.mode === 'navigate' || req.destination === 'document';
  if (page) { // newest page when online, cached page when offline
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put('index.html', c)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); }
    return r;
  })));
});
