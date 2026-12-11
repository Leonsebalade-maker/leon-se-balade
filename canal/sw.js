// Garde l'appli disponible hors connexion (au bord du canal, le réseau est parfois timide).
const VERSION = "canal-v30";
const SHELL = ["./", "index.html", "app.css", "app.js", "data/ecluses.js", "photos/photos.js", "img/illustration-canal.jpg", "lib/leaflet.js", "lib/leaflet.css",
  "manifest.webmanifest", "icons/icon-192.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("canal-") && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.hostname === "tile.openstreetmap.org" || url.hostname === "data.geopf.fr") {
    // Fonds de carte : on garde ceux déjà vus pour un usage hors connexion
    e.respondWith(caches.open("tiles").then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; } catch (_) { return hit || Response.error(); }
    }));
    return;
  }
  if (url.origin === location.origin) {
    // Réseau d'abord (pour avoir les mises à jour), cache si pas de réseau
    e.respondWith(fetch(e.request.mode === "navigate" ? e.request : new Request(e.request, { cache: "no-cache" })).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true })));
  }
});
