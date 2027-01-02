// Garde l'appli disponible hors connexion (au fond du supermarché, le réseau est parfois timide).
const VERSION = "cuisine-v11";
const SHELL = ["./", "index.html", "app.css", "app.js", "data.js", "sync.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("cuisine-") && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin || new URL(e.request.url).pathname.startsWith("/api/")) return;
  // Réseau d'abord (pour avoir les mises à jour), cache si pas de réseau
  e.respondWith(fetch(e.request.mode === "navigate" ? e.request : new Request(e.request, { cache: "no-cache" }))
    .then(r => { if (r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
