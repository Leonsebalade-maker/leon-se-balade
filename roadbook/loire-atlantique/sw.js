// Garde le roadbook disponible hors connexion (dans le marais, le réseau fait la sieste).
const VERSION = "rb44-v159";
const PROTEGES = ["data.js", "data-en.js", "data-es.js", "data-de.js", "data-nl.js"];
const SHELL = ["./", "index.html", "../commun/app.css", "../commun/app.js", "../commun/acces.js", "apercu.js", "apercu-en.js", "apercu-es.js", "apercu-de.js", "apercu-nl.js", "../commun/lib/leaflet.js", "../commun/lib/leaflet.css", "../commun/lib/images/marker-icon.png",
  "manifest.webmanifest", "icons/icon-192.png", "icons/apple-touch-icon.png", "icons/favicon.ico", "icons/favicon.svg", "/Logo.PNG"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))
    // Contenu protégé : gardé seulement si l'accès est activé sur cet appareil (sinon le serveur refuse).
    .then(() => Promise.all(PROTEGES.map(u => fetch(new Request(u, { cache: "reload" })).then(r => r.ok && c.put(u, r)).catch(() => {})))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("rb44-") && n !== VERSION && n !== "rb44-tiles").map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.hostname === "tile.openstreetmap.org") {
    // Fonds de carte : on garde ceux déjà vus pour un usage hors connexion
    e.respondWith(caches.open("rb44-tiles").then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; } catch (_) { return hit || Response.error(); }
    }));
    return;
  }
  if (url.origin === location.origin) {
    // Réseau d'abord (pour les mises à jour), cache si pas de réseau
    // Une réponse en erreur (accès refusé, panne) n'écrase jamais la copie gardée.
    e.respondWith(fetch(e.request).then(r => {
      if (r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); return r; }
      return caches.match(e.request, { ignoreSearch: true }).then(h => h || r);
    }).catch(() => caches.match(e.request, { ignoreSearch: true })));
  }
});
