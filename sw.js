const CACHE_NAME = 'cache-zoe-20261225-013950';
const PRECACHE_ASSETS = [
  "./",
  "index.html",
  "carnet.html",
  "multitool.html",
  "widgets.html",
  "editeur.html",
  "zoe_shared.js",
  "zoe_theme.css",
  "trips_zoe.json",
  "etat_vehicule.json",
  "recharges_certifiees.json",
  "data.json",
  "html2canvas.min.js",
  "manifest.json",
  "manifest_multitool.json",
  "logos/alpine.svg",
  "logos/atlante.png",
  "logos/auchan.svg",
  "logos/carrefour.svg",
  "logos/chargepoint.png",
  "logos/fastned.png",
  "logos/intermarche.png",
  "logos/leclerc.svg",
  "logos/leplein.svg",
  "logos/lidl.svg",
  "logos/mairie.svg",
  "logos/pluginn.png",
  "logos/powerdot.png",
  "logos/renault.svg",
  "logos/sowatt.png",
  "logos/superu.svg",
  "logos/tesla.png"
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
