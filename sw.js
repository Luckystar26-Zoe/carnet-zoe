const C='trousse-zoe-v1545';self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./carnet.html','./manifest.json','./icon.svg'])).catch(()=>{}));});self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('/st')||e.request.url.includes('/run'))return;e.respondWith(fetch(e.request).then(r=>{const cl=r.clone();caches.open(C).then(c=>c.put(e.request,cl)).catch(()=>{});return r;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./carnet.html'))));});
// v1797622171

// v1797626784
