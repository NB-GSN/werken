// Offline-Cache für die Werkstatt
const CACHE = 'werkstatt-v7';
const CORE = ['./', './index.html', './lib/qrcode.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './img/faden.jpg', './img/bogen.jpg', './img/masu.jpg', './img/eigene/kerzen-1.jpg', './img/eigene/kerzen-2.jpg', './img/eigene/koenige-1.jpg', './img/eigene/kranz-1.jpg', './img/eigene/kranz-2.jpg', './img/eigene/ranken-1.jpg', './img/eigene/see-1.jpg', './img/eigene/see-2.jpg', './img/eigene/see-3.jpg', './img/eigene/tanne-1.jpg', './img/eigene/tanne-2.jpg', './img/eigene/tanne-3.jpg',
  './fonts/dancing-script-latin-400-normal.woff2', './fonts/dancing-script-latin-700-normal.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const isPage = e.request.mode === 'navigate';
  e.respondWith(isPage
    ? fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
    : caches.match(e.request).then(r => r || fetch(e.request).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; })));
});
