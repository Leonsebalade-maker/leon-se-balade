/* © 2026 Léon se balade (leonsebalade.com) – tous droits réservés. */
(() => {
  const R = window.ROADBOOK;
  const KEY = R.id;
  const store = JSON.parse(localStorage.getItem(KEY) || "{}");
  store.done = store.done || {};
  const save = () => localStorage.setItem(KEY, JSON.stringify(store));
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
  const ATTR = "© OpenStreetMap";

  // Jour en cours d'après la date de départ (1 à 7, sinon 0)
  function photosHtml(j) {
  const ph = j.photos || (j.photo ? [j.photo] : []);
  if (!ph.length) return "";
  const fig = p => `<figure class="day-photo"><img src="${esc(p.src)}" alt="${esc(p.legende || j.ville)}" loading="lazy">${p.legende ? `<figcaption>${esc(p.legende)}</figcaption>` : ""}</figure>`;
  if (ph.length === 1) return fig(ph[0]);
  return `<div class="day-photos" aria-label="Photos de l'étape (fais glisser)">${ph.map(fig).join("")}</div><p class="day-photos-hint">${ph.length} photos · fais glisser ➜</p>`;
}

function todayIndex() {
    if (!store.start) return 0;
    const d0 = new Date(store.start + "T00:00:00");
    const now = new Date(); now.setHours(0, 0, 0, 0);
    const n = Math.round((now - d0) / 86400000) + 1;
    return n >= 1 && n <= R.jours.length ? n : 0;
  }
  const pin = (txt, cls) => L.divIcon({ className: "", html: `<div class="pin ${cls || ""}">${txt}</div>`, iconSize: [28, 28], iconAnchor: [14, 14] });
  const gmaps = p => `https://www.google.com/maps/dir/?api=1&destination=${p[0]},${p[1]}`;

  let homeMap, dayMap;

  function renderHome() {
    $("titre").textContent = R.titre;
    $("soustitre").textContent = R.sousTitre;
    $("meta").textContent = `${R.jours.length} jours · ≈ ${R.totalKm} km · ${R.gabarit}`;
    $("intro").textContent = R.intro;
    $("avant").innerHTML = R.avantDepart.map(t => `<li>${esc(t)}</li>`).join("");
    $("startDate").value = store.start || "";
    const t = todayIndex();
    $("startHint").textContent = store.start
      ? (t ? `Aujourd'hui, c'est le jour ${t}. Bonne route !` : "Le voyage n'a pas encore commencé (ou il est déjà terminé).")
      : "Indique ta date de départ : le roadbook t'ouvrira directement le bon jour.";
    $("segments").innerHTML = R.jours.map(j => `<i class="${j.j === t ? "now" : (store.done[j.j] || (t && j.j < t)) ? "past" : ""}"></i>`).join("");
    $("days").innerHTML = R.jours.map(j => `
      <li class="${j.j === t ? "today" : ""} ${store.done[j.j] ? "done" : ""}">
        <a href="#/jour/${j.j}">
          <span class="n">J${j.j}</span>
          <span><strong>${esc(j.ville)}${j.j === t ? '<span class="badge">Aujourd\'hui</span>' : ""}</strong>
          <small>${esc(j.theme)}${j.km ? " · " + j.km + " km" : ""}</small></span>
          <span class="chev">›</span>
        </a>
      </li>`).join("");

    if (!homeMap) {
      homeMap = L.map("map", { zoomControl: false, attributionControl: true, scrollWheelZoom: false });
      L.tileLayer(TILES, { maxZoom: 18, attribution: ATTR }).addTo(homeMap);
      const all = [];
      R.jours.forEach(j => j.trace.forEach(p => all.push(p)));
      L.polyline(all, { color: "#b26f45", weight: 4, opacity: .9, dashArray: "1 8", lineCap: "round" }).addTo(homeMap);
      homeMap.fitBounds(L.latLngBounds(all), { padding: [24, 24] });
      homeMap._pins = R.jours.map(j => L.marker(j.pos, { icon: pin(j.j) }).addTo(homeMap)
        .on("click", () => { location.hash = `#/jour/${j.j}`; }));
    }
    homeMap._pins.forEach((m, i) => m.setIcon(pin(i + 1, i + 1 === t ? "now" : "")));
    setTimeout(() => homeMap.invalidateSize(), 50);
  }

  function renderDay(n) {
    const j = R.jours.find(x => x.j === n);
    if (!j) { location.hash = "#/"; return; }
    const t = todayIndex();
    const prev = R.jours.find(x => x.j === n - 1), next = R.jours.find(x => x.j === n + 1);
    $("day").innerHTML = `
      <section class="day-hero">
        <div id="dayMap" class="map"></div>
        <div class="hero-text">
          <p class="eyebrow">Jour ${j.j} sur ${R.jours.length}${j.j === t ? " · Aujourd'hui" : ""}</p>
          <h1>${esc(j.ville)}</h1>
          <p class="theme">${esc(j.theme)}</p>
          <p class="meta">${j.km ? "≈ " + j.km + " km de route" : "Journée sur place"}</p>
        </div>
      </section>
      ${photosHtml(j)}

      <h2 class="section-title">À voir</h2>
      <div class="spots">${j.voir.map((v, i) => `
        <article class="spot">
          <h3>${i + 1}. ${esc(v.nom)}</h3>
          <p>${esc(v.txt)}</p>
          ${v.pos ? `<a class="go" href="${gmaps(v.pos)}" target="_blank" rel="noopener">📍 Y aller</a>` : ""}
        </article>`).join("")}
      </div>

      <h2 class="section-title">La pépite</h2>
      <div class="note pepite"><p>💎 ${esc(j.pepite)}</p></div>

      <h2 class="section-title">Côté route</h2>
      <div class="note route"><p>🚐 ${esc(j.route)}</p></div>

      ${j.adresses ? `<h2 class="section-title">Nos bonnes adresses</h2>
      <div class="spots">${j.adresses.map(ad => `
        <article class="spot adresse">
          <span class="type">${esc(ad.type)}</span>
          <h3>${esc(ad.nom)}</h3>
          <p>${esc(ad.txt)}</p>
          ${ad.pos ? `<a class="go" href="${gmaps(ad.pos)}" target="_blank" rel="noopener">📍 Y aller</a>` : ""}
        </article>`).join("")}
      </div>` : ""}

      <h2 class="section-title">Où dormir ce soir</h2>
      <div class="spots">${j.nuits.map(nu => `
        <article class="spot nuit">
          <span class="type">${esc(nu.type)}</span>
          <h3>${esc(nu.nom)}</h3>
          <p>${esc(nu.txt)}</p>
          <div>${nu.verif ? '<span class="verif">⚠️ Infos à vérifier avant d\'y aller</span> ' : ""}${nu.pos ? `<a class="go" href="${gmaps(nu.pos)}" target="_blank" rel="noopener">📍 Y aller</a>` : ""}</div>
        </article>`).join("")}
      </div>

      ${j.teste ? `<div class="teste"><p><strong>🚐 Testé par Léon</strong>${esc(j.teste)}</p></div>` : ""}

      ${j.leon ? `<div class="leon"><span>😉</span><p><strong>Le clin d'œil</strong>${esc(j.leon)}</p></div>` : ""}

      <button class="done-btn ${store.done[n] ? "is-done" : ""}" id="doneBtn">${store.done[n] ? "✓ Étape faite (annuler)" : "J'ai fait cette étape !"}</button>

      <nav class="nav-days">
        <a href="#/jour/${prev ? prev.j : ""}" class="${prev ? "" : "empty"}">‹ J${prev ? prev.j : ""}</a>
        <a href="#/">Sommaire</a>
        <a href="#/jour/${next ? next.j : ""}" class="${next ? "" : "empty"}">J${next ? next.j : ""} ›</a>
      </nav>`;

    $("doneBtn").onclick = () => { store.done[n] = !store.done[n]; save(); renderDay(n); };

    if (dayMap) dayMap.remove();
    dayMap = L.map("dayMap", { zoomControl: false, scrollWheelZoom: false });
    L.tileLayer(TILES, { maxZoom: 18, attribution: ATTR }).addTo(dayMap);
    const pts = [j.pos];
    L.polyline(j.trace, { color: "#b26f45", weight: 4, opacity: .9, dashArray: "1 8", lineCap: "round" }).addTo(dayMap);
    j.voir.forEach((v, i) => { if (v.pos) { pts.push(v.pos); L.marker(v.pos, { icon: pin(i + 1, "spot-pin") }).bindPopup(esc(v.nom)).addTo(dayMap); } });
    j.nuits.forEach(nu => { if (nu.pos) { pts.push(nu.pos); L.marker(nu.pos, { icon: pin("🌙", "night") }).bindPopup("Nuit : " + esc(nu.nom)).addTo(dayMap); } });
    dayMap.fitBounds(L.latLngBounds(pts), { padding: [28, 28], maxZoom: 13 });
  }

  function route() {
    const m = location.hash.match(/^#\/jour\/(\d+)/);
    const isDay = !!m;
    $("home").hidden = isDay;
    $("day").hidden = !isDay;
    $("back").hidden = !isDay;
    const jr = isDay && R.jours.find(x => x.j === +m[1]);
    $("topTitle").textContent = isDay ? `Jour ${m[1]} · ${jr ? jr.ville : R.court}` : R.court;
    if (isDay) renderDay(+m[1]); else renderHome();
    window.scrollTo(0, 0);
  }

  $("startDate").addEventListener("change", e => { store.start = e.target.value || null; save(); renderHome(); });
  window.addEventListener("hashchange", route);

  // Ouvre directement le jour en cours au premier lancement de la journée
  const t = todayIndex();
  const stamp = new Date().toDateString();
  if (t && !location.hash && store.opened !== stamp) { store.opened = stamp; save(); location.hash = `#/jour/${t}`; }
  route();

  // Indicateur réseau
  const net = () => $("net").classList.toggle("off", !navigator.onLine);
  addEventListener("online", net); addEventListener("offline", net); net();

  // Hors connexion
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
