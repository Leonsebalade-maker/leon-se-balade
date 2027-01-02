// Garde le roadbook disponible hors connexion (entre deux chaos de granit, le réseau se cache aussi).
const VERSION = "rb22-v85";
const SHELL = ["./", "index.html", "data.js", "../commun/app.css", "../commun/app.js", "../commun/lib/leaflet.js", "../commun/lib/leaflet.css", "../commun/lib/images/marker-icon.png",
  "manifest.webmanifest", "icons/icon-192.png", "icons/apple-touch-icon.png", "icons/favicon.ico", "icons/favicon.svg", "photos/01-phare-mean-ruz.jpg", "photos/02-phare-mean-ruz-mer.jpg", "photos/03-rocher-sentier-douaniers.jpg", "photos/04-rocher-visage-sentier.jpg", "photos/05-plaque-chapeau-napoleon.jpg", "photos/06-oratoire-saint-guirec.jpg", "photos/07-plage-saint-guirec.jpg", "photos/08-chateau-costaeres.jpg", "photos/09-port-ploumanach.jpg", "photos/10-parc-des-sculptures.jpg", "photos/11-chapelle-du-diable.jpg", "photos/12-baie-perros-guirec.jpg", "photos/20-tregastel-sentier-bord-de-mer.jpg", "photos/21-tregastel-plage-costaeres.jpg", "photos/22-tregastel-costaeres-mean-ruz.jpg", "photos/23-tregastel-sentier-pins.jpg", "photos/24-tregastel-rocher-profil.jpg", "photos/25-tregastel-chaos-lande.jpg", "photos/26-tregastel-aquarium-pere-eternel.jpg", "photos/27-tregastel-plage-coz-pors.jpg", "photos/28-tregastel-coz-pors-cale.jpg", "photos/29-tregastel-coz-pors-rochers.jpg", "photos/30-tregastel-coz-pors-ilot.jpg", "photos/31-tregastel-tas-de-crepes.jpg", "photos/40-lannion-leguer.jpg", "photos/41-lannion-place-leclerc.jpg", "photos/42-lannion-rue-pans-de-bois.jpg", "photos/43-lannion-rue-pluie.jpg", "photos/44-lannion-lettres.jpg", "photos/45-lannion-monastere-sainte-anne.jpg", "photos/46-lannion-leguer-soleil.jpg", "photos/47-lannion-vallee-leguer.jpg", "photos/48-lannion-maison-pans-de-bois.jpg", "photos/50-trestel-plage-tempete.jpg", "photos/51-trestel-pins-falaise.jpg", "photos/52-trestel-maree-basse.jpg", "photos/53-trestel-vers-le-bourg.jpg", "photos/54-trevou-rochers-vagues.jpg", "photos/55-trevou-rochers-eclaircie.jpg", "photos/56-trevou-crique-galets.jpg", "photos/57-trestel-digue-soleil.jpg", "photos/58-trestel-contre-jour.jpg", "photos/60-treguier-cathedrale-fleche.jpg", "photos/61-treguier-porche-sculpte.jpg", "photos/62-treguier-port.jpg", "photos/63-treguier-maisons-tours.jpg", "photos/64-treguier-pans-de-bois.jpg", "photos/65-treguier-ruelle-pavee.jpg", "photos/66-treguier-vieilles-poutres.jpg", "photos/67-treguier-maison-rouge.jpg", "/Logo.PNG"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("rb22-") && n !== VERSION && n !== "rb22-tiles").map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.hostname === "tile.openstreetmap.org") {
    // Fonds de carte : on garde ceux déjà vus pour un usage hors connexion
    e.respondWith(caches.open("rb22-tiles").then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; } catch (_) { return hit || Response.error(); }
    }));
    return;
  }
  if (url.origin === location.origin) {
    // Réseau d'abord (pour les mises à jour), cache si pas de réseau
    e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true })));
  }
});
