const V = 'wm-v104';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const isDoc = r.mode === 'navigate' || r.url.endsWith('index.html');
  e.respondWith(isDoc
    ? fetch(r).then(x => { const c = x.clone(); caches.open(V).then(ch => ch.put(r, c)); return x; }).catch(() => caches.match(r).then(m => m || caches.match('./index.html')))
    : caches.match(r).then(m => m || fetch(r).then(x => { const c = x.clone(); if (x.ok) caches.open(V).then(ch => ch.put(r, c)); return x; })));
});
