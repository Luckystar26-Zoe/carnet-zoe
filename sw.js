// v-1797704044
// v-1797703956
// v-1797703880
// v-1797703786
// v-1797703709
// v-1797703664
// v-1797703512
// v-1797703404
// v-1797703070
// v-1797702969
// v-1797702682
// v-1797702578
// v-1797702514
// v-1797701753
self.addEventListener("install",()=>self.skipWaiting());self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.map(k=>caches.delete(k)))).then(()=>self.clients.claim())));