self.addEventListener('install',e=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.map(c=>caches.delete(c)))).then(()=>self.clients.claim())));self.addEventListener('fetch',e=>e.respondWith(fetch(e.request)));
// build-1797478664
// build-1797478863

// sync-1797483829
// v-1797484638
// v-1797510575
// v-1797510926
// v-1797511128
// v-1797511314