/* Ciné — service worker.
   Prend la nouvelle version tout de suite (skipWaiting + clients.claim).
   Ne supprime jamais les données du site : pas de vidage du localStorage,
   du Cache Storage ni d'IndexedDB. */
const CACHE = "cine-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      cache.addAll(["./", "./index.html", "./css/styles.css", "./js/app.js", "./manifest.webmanifest", "./icons/icon.svg"]).catch(() => {})
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cles) =>
      Promise.all(cles.filter((c) => c === CACHE).map((c) => caches.open(c)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || !req.url.startsWith("http")) return;

  event.respondWith(
    fetch(req)
      .then((rep) => {
        if (rep.ok && new URL(req.url).origin === self.location.origin) {
          const copie = rep.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copie)).catch(() => {});
        }
        return rep;
      })
      .catch(() =>
        caches.match(req).then((reponse) => reponse || caches.match("./index.html"))
      )
  );
});
