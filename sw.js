const CACHE_NAME = 'cache-zoe-20261225-034053';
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
  "./logos/alpine.svg",
  "./logos/atlante.png",
  "./logos/auchan.svg",
  "./logos/carrefour.svg",
  "./logos/chargepoint.png",
  "./logos/fastned.png",
  "./logos/freshmile.png",
  "./logos/intermarche.png",
  "./logos/leclerc.svg",
  "./logos/leplein.svg",
  "./logos/lidl.svg",
  "./logos/mairie.svg",
  "./logos/pluginn.png",
  "./logos/powerdot.png",
  "./logos/renault.svg",
  "./logos/sowatt.png",
  "./logos/superu.svg",
  "./logos/tesla.png"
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
