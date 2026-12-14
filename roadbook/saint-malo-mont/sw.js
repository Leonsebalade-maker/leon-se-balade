// Garde le roadbook disponible hors connexion (sur la grève, le réseau joue à marée basse).
const VERSION = "rb35-v113";
const PROTEGES = ["data.js", "data-en.js", "data-es.js", "data-de.js", "data-nl.js"];
const SHELL = ["./", "index.html", "../commun/app.css", "../commun/app.js", "../commun/acces.js", "apercu.js", "apercu-en.js", "apercu-es.js", "apercu-de.js", "apercu-nl.js", "../commun/lib/leaflet.js", "../commun/lib/leaflet.css", "../commun/lib/images/marker-icon.png",
  "manifest.webmanifest", "icons/icon-192.png", "icons/apple-touch-icon.png", "icons/favicon.ico", "icons/favicon.svg", "photos/05-grande-rue-soir.jpg", "photos/09-mont-heure-bleue.jpg", "photos/11-vue-terrasse-passerelle.jpg", "photos/14-abbatiale-nef.jpg", "photos/15-cloitre.jpg", "photos/16-refectoire.jpg", "photos/18-omelette-mere-poulard.jpg", "photos/21-vue-aleth-intra-muros.jpg", "photos/24-tour-solidor-nuit.jpg", "photos/26-ruines-aleth.jpg", "photos/27-vue-haut-cite-aleth.jpg", "photos/30-arche-saint-servan.jpg", "photos/33-porte-intra-muros-soir.jpg", "photos/35-cancale-houle-maree-basse.jpg", "photos/36-cancale-port-houle.jpg", "photos/70-cancale-huitres-greve.jpg", "photos/37-fort-la-latte-fougeres.jpg", "photos/38-fort-la-latte-chemin.jpg", "photos/39-cap-frehel-phare.jpg", "photos/40-fort-national-brise-lames.jpg", "photos/41-chateau-saint-malo.jpg", "photos/42-hotel-de-ville-chateau.jpg", "photos/64-saint-malo-grand-be.jpg", "photos/65-saint-malo-fort-national.jpg", "photos/43-gr34-vers-fort-la-latte.jpg", "photos/44-gr34-anse-frehel.jpg", "photos/45-phare-cap-frehel.jpg", "photos/46-dol-grande-rue-stuarts.jpg", "photos/47-dol-maison-guillotiere.jpg", "photos/49-dol-cour-chartier.jpg", "photos/50-dol-cathedrale-porche.jpg", "photos/51-dol-cathedrale-nef.jpg", "photos/62-saint-malo-brise-lames-couchant.jpg", "photos/63-saint-malo-brise-lames-1927.jpg", "photos/53-rotheneuf-rochers-sculptes.jpg", "photos/54-rotheneuf-personnage-mer.jpg", "photos/55-rotheneuf-visage-barbu.jpg", "photos/56-dinard-plage-ecluse-villas.jpg", "photos/61-dinard-clair-de-lune-moulinet.jpg", "photos/60-cancale-sentier-douaniers.jpg", "photos/66-pointe-du-grouin-ile-des-landes.jpg", "photos/67-pointe-du-grouin-rochers.jpg", "photos/68-baie-chapelle-herbus.jpg", "photos/69-baie-mont-au-loin.jpg", "photos/58-dinan-rue-du-petit-fort.jpg", "photos/59-dinan-rue-du-jerzual.jpg", "photos/71-dinan-place-des-merciers.jpg", "photos/72-dinan-maisons-colombages.jpg", "/Logo.PNG"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))
    // Contenu protégé : gardé seulement si l'accès est activé sur cet appareil (sinon le serveur refuse).
    .then(() => Promise.all(PROTEGES.map(u => fetch(new Request(u, { cache: "reload" })).then(r => r.ok && c.put(u, r)).catch(() => {})))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("rb35-") && n !== VERSION && n !== "rb35-tiles").map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.hostname === "tile.openstreetmap.org") {
    // Fonds de carte : on garde ceux déjà vus pour un usage hors connexion
    e.respondWith(caches.open("rb35-tiles").then(async c => {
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
