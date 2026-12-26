const CACHE_NAME = 'cache-zoe-20261226-030313';
const ASSETS = [
  "./",
  "./carnet.html",
  "./editeur.html",
  "./index.html",
  "./multitool.html",
  "./widgets.html",
  "./html2canvas.min.js",
  "./zoe_shared.js",
  "./zoe_theme.css",
  "./data.json",
  "./etat_vehicule.json",
  "./manifest.json",
  "./manifest_multitool.json",
  "./recharges_certifiees.json",
  "./trips_zoe.json",
  "./carnet-icon-192.png",
  "./carnet-icon.png",
  "./icon-192.png",
  "./icon.png",
  "./mt-icon-192.png",
  "./mt-icon.png",
  "./planner-icon.png",
  "./icon.svg",
  "./mt-icon.svg",
  "./logos/alpine.svg?v=202612250500",
  "./logos/atlante.svg?v=202612250500",
  "./logos/auchan.svg?v=202612250500",
  "./logos/carrefour.svg?v=202612250500",
  "./logos/chargepoint.png?v=202612250500",
  "./logos/fastned.png?v=202612250500",
  "./logos/freshmile.svg?v=202612250500",
  "./logos/intermarche.png?v=202612250500",
  "./logos/leclerc.svg?v=202612250500",
  "./logos/leplein.svg?v=202612250500",
  "./logos/lidl.svg?v=202612250500",
  "./logos/mairie.svg?v=202612250500",
  "./logos/pluginn.svg",
  "./logos/powerdot.png?v=202612250500",
  "./logos/renault.svg?v=202612250500",
  "./logos/sowatt.png?v=202612250500",
  "./logos/superu.svg?v=202612250500",
  "./logos/tesla.svg"
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.allSettled(PRECACHE_ASSETS.map(url => cache.add(url)))
    )
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});

// ZOE_INTERMARCHE_BADGE_HOOK
(function(){const sync=()=>{document.querySelectorAll('img[src*="intermarche"]').forEach(img=>{const box=img.closest('button,span,a,div')||img;box.classList.add('zoe-badge-enseigne','zoe-badge-intermarche');});};if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',sync);}else{sync();}new MutationObserver(sync).observe(document.documentElement,{childList:true,subtree:true});})();

// ZOE_SUPERMARCHES_HOOK
(function(){const names=['intermarche','lidl','carrefour','auchan','leclerc','intermarché','superu','u-express'];const apply=()=>{document.querySelectorAll('img').forEach(img=>{const s=(img.getAttribute('src')||'').toLowerCase();if(names.some(n=>s.includes(n))){const box=img.closest('button,span,a,div')||img;box.classList.add('zoe-badge-enseigne');if(s.includes('intermarch'))box.classList.add('zoe-badge-intermarche');}});};if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',apply);}else{apply();}new MutationObserver(apply).observe(document.documentElement,{childList:true,subtree:true});})();

self.addEventListener('unhandledrejection', function(e) { if (e && e.reason && String(e.reason).indexOf('document') !== -1) e.preventDefault(); });

self.addEventListener('unhandledrejection', function(e){ if (e && e.reason && String(e.reason).indexOf('document') !== -1) e.preventDefault(); });
