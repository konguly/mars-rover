const CACHE = 'mars-rover-v1';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const url = new URL(req.url);
  const isAsset = /\.(png|ico|jpg|webp)$/.test(url.pathname);
  if (url.pathname.endsWith('version.txt')) return; // always network
  if (isAsset) {
    // images: cache-first
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => { const c = res.clone(); caches.open(CACHE).then((ch) => ch.put(req, c)); return res; })));
  } else {
    // html / js / css / json: network-first
    e.respondWith(fetch(req).then((res) => { const c = res.clone(); caches.open(CACHE).then((ch) => ch.put(req, c)); return res; }).catch(() => caches.match(req)));
  }
});
