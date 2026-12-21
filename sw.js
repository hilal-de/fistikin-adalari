/* Fıstık'ın Adaları — çevrimdışı çalışma. Uygulama dosyaları önce internetten, yoksa önbellekten;
   ses dosyaları önce önbellekten gelir (bir kez dinlenen ses internetsiz de çalar). */
const V = 'fistik-v11';
const SHELL = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'js/core.js', 'js/pics.js', 'js/engine.js', 'js/okuma-data.js', 'js/kitaplik.js', 'js/okuma.js', 'js/matematik.js',
  'js/turkce.js', 'js/hayat.js', 'js/genel.js', 'js/genel-ek.js', 'js/muzik.js', 'js/calgi.js', 'js/app.js', 'ses/index.json?v=5', 'ses/sessiz.mp3'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const audio = /\.mp3$/.test(u.pathname) || /fonts\.(gstatic|googleapis)\.com/.test(u.host);
  if (audio) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === 'opaque') { const cl = res.clone(); caches.open(V).then(c => c.put(r, cl)); } return res; })));
  } else if (u.origin === location.origin) {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cl = res.clone(); caches.open(V).then(c => c.put(r, cl)); } return res; }).catch(() => caches.match(r, { ignoreSearch: true })));
  }
});
