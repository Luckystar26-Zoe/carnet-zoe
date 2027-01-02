const CACHE_NAME = "cache-zoe-v5-20261231";
const PRECACHE = [
  "./",
  "./template.html",
  "./index.html",
  "./carnet.html",
  "./editeur.html",
  "./widgets.html",
  "./multitool-inline.html",
  "./zoe_theme.css",
  "./zoe_topbar_clean.js",
  "./etat_vehicule.json",
  "./trips_zoe.json",
  "./recharges_certifiees.json"
];
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((c) => Promise.allSettled(PRECACHE.map((u) => c.add(u)))));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r && r.ok) caches.open(CACHE_NAME).then((c) => c.put(e.request, r.clone()));
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
