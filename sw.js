const CACHE = 'zoe-carnet-v-1797964190';
const ASSETS = ['./', 'index.html', 'carnet.html', 'app.js', 'calc.js?v=1797801440', 'data.json', 'editeur.html', 'manifest.json'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).catch(()=>{}))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(res => {
    const cp = res.clone();
    caches.open(CACHE).then(c => c.put(e.request, cp)).catch(()=>{});
    return res;
  }).catch(() => fetch(e.request).catch(()=>caches.match(e.request))));
});