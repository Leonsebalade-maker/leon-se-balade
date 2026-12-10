/* © 2026 Léon se balade (leonsebalade.com) – tous droits réservés. Reproduction interdite sans autorisation. */
/* Canal de Nantes à Brest – carnet des écluses (Léon se balade)
   Tout est stocké dans le téléphone (IndexedDB). Aucun compte, aucun serveur. */
(function () {
  "use strict";
  const DATA = window.ECLUSES;
  const LOCKS = DATA.locks;
  const SECTIONS = DATA.sections;
  const byId = Object.fromEntries(LOCKS.map(l => [l.id, l]));
  const secById = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  /* ---------- Stockage (IndexedDB) ---------- */
  let db;
  function openDB() {
    return new Promise((res, rej) => {
      const r = indexedDB.open("canal-nantes-brest", 1);
      r.onupgradeneeded = () => {
        const d = r.result;
        d.createObjectStore("state", { keyPath: "id" });
        const p = d.createObjectStore("photos", { keyPath: "pid", autoIncrement: true });
        p.createIndex("lock", "lock");
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  const tx = (store, mode, fn) => new Promise((res, rej) => {
    const t = db.transaction(store, mode); const st = t.objectStore(store);
    let out; const r = fn(st); if (r) r.onsuccess = () => { out = r.result; };
    t.oncomplete = () => res(out); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
  });
  const state = {}; // id -> {visited, date, notes}
  async function loadState() {
    const all = await tx("state", "readonly", s => s.getAll());
    all.forEach(x => { state[x.id] = x; });
  }
  function saveState(id) { return tx("state", "readwrite", s => s.put(Object.assign({ id }, state[id]))); }
  const photosOf = id => tx("photos", "readonly", s => s.index("lock").getAll(id));
  const photoCount = {};
  async function countPhotos() {
    const all = await tx("photos", "readonly", s => s.getAll());
    all.forEach(p => { photoCount[p.lock] = (photoCount[p.lock] || 0) + 1; });
  }

  /* Réduit une photo (≈1600 px) pour ne pas remplir le téléphone */
  function shrink(file) {
    return new Promise((res) => {
      const url = URL.createObjectURL(file); const img = new Image();
      img.onload = () => {
        const max = 1600; let { width: w, height: h } = img;
        const k = Math.min(1, max / Math.max(w, h)); w = Math.round(w * k); h = Math.round(h * k);
        const c = document.createElement("canvas"); c.width = w; c.height = h;
        c.getContext("2d").drawImage(img, 0, 0, w, h); URL.revokeObjectURL(url);
        c.toBlob(b => res(b || file), "image/jpeg", 0.82);
      };
      img.onerror = () => { URL.revokeObjectURL(url); res(file); };
      img.src = url;
    });
  }

  /* ---------- Accueil ---------- */
  const isDone = id => !!(state[id] && state[id].visited);
  const OFFICIAL = window.PHOTOS || {};
  const offOf = id => OFFICIAL[id] || [];
  const hasGG = l => !!((l.gg && l.gg.length) || (state[l.id] && state[l.id].gg));
  function updateProgress() {
    const n = LOCKS.filter(l => isDone(l.id)).length;
    $("#doneCount").textContent = n; $("#totalCount").textContent = LOCKS.length;
    $("#bar").style.width = (100 * n / LOCKS.length) + "%";
  }

  let map, markers = {};
  function markerIcon(l) {
    const cls = "lock-marker" + (isDone(l.id) ? " done" : l.sunk ? " sunk" : "") + (l.approx ? " nogps" : "") + (hasGG(l) ? " gg" : "");
    const z = map ? map.getZoom() : 8;
    if (z < 11) { const s = z < 9 ? 9 : 12; return L.divIcon({ className: "", html: `<div class="${cls}" style="width:${s}px;height:${s}px;border-width:2px"></div>`, iconSize: [s, s], iconAnchor: [s / 2, s / 2] }); }
    const size = (l.n.length > 3 ? 34 : 28) - (z < 13 ? 4 : 0);
    return L.divIcon({ className: "", html: `<div class="${cls}" style="width:${size}px;height:${size}px">${esc(l.n)}</div>`, iconSize: [size, size], iconAnchor: [size / 2, size / 2] });
  }
  function initMap() {
    map = L.map("map", { zoomControl: true, attributionControl: true, tap: true });
    const ign = (layer, fmt, label, maxNat) => L.tileLayer(
      `https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=${layer}&STYLE=normal&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&FORMAT=${fmt}`,
      { maxZoom: 18, maxNativeZoom: maxNat, attribution: "© IGN" + (label ? " – " + label : "") });
    const layers = {
      "Plan (OpenStreetMap)": L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }),
      "Plan IGN": ign("GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2", "image/png", "", 18),
      "Photos aériennes": ign("ORTHOIMAGERY.ORTHOPHOTOS", "image/jpeg", "", 18),
      "Carte d'état-major (1820-1866)": ign("GEOGRAPHICALGRIDSYSTEMS.ETATMAJOR40", "image/jpeg", "carte d'état-major", 15),
      "Carte de Cassini (XVIIIᵉ s.)": ign("BNF-IGNF_GEOGRAPHICALGRIDSYSTEMS.CASSINI", "image/png", "BnF, carte de Cassini", 14)
    };
    const saved = localStorage.getItem("fond");
    (layers[saved] || layers["Plan (OpenStreetMap)"]).addTo(map);
    L.control.layers(layers, null, { collapsed: true, position: "topright" }).addTo(map);
    map.on("baselayerchange", e => localStorage.setItem("fond", e.name));
    const pts = LOCKS.filter(l => l.lat != null);
    L.polyline(pts.filter(l => !l.offline).map(l => [l.lat, l.lon]), { color: "#4f7c8a", weight: 3, opacity: .55, dashArray: "6 6" }).addTo(map);
    // On dessine du dernier au premier pour que les petits numéros restent au-dessus
    pts.slice().reverse().forEach(l => {
      const m = L.marker([l.lat, l.lon], { icon: markerIcon(l), title: `${l.n} – ${l.name}` }).addTo(map);
      m.bindPopup(() => `<b>Écluse n° ${esc(l.n)}</b><br>${esc(l.name)}<br><small>${esc(l.commune || "")}</small><br><a href="#/e/${encodeURIComponent(l.id)}">Ouvrir la fiche ›</a>`);
      markers[l.id] = m;
    });
    map.fitBounds(L.latLngBounds(pts.map(l => [l.lat, l.lon])), { padding: [20, 20] });
    let lastBand = null;
    map.on("zoomend", () => { const z = map.getZoom(); const band = z < 9 ? 0 : z < 11 ? 1 : z < 13 ? 2 : 3;
      if (band !== lastBand) { lastBand = band; LOCKS.forEach(l => refreshMarker(l.id)); } });
    map.fire("zoomend");
  }
  function refreshMarker(id) { const l = byId[id]; if (markers[id]) markers[id].setIcon(markerIcon(l)); }

  function renderList() {
    const q = $("#search").value.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const only = $("#onlyTodo").checked;
    let html = "", cur = null;
    LOCKS.forEach(l => {
      const hay = (l.n + " " + l.name + " " + (l.commune || "")).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      if (q && !hay.includes(q)) return;
      if (only && isDone(l.id)) return;
      if ($("#onlyGG").checked && !hasGG(l)) return;
      if (l.sec !== cur) { cur = l.sec; html += `<h2 class="section-h">${esc(secById[cur].name)}</h2>`; }
      const d = isDone(l.id); const pc = photoCount[l.id];
      html += `<div class="row${d ? " done" : ""}${l.sunk && !d ? " sunk" : ""}">
        <span class="num">${esc(l.n)}</span>
        <a href="#/e/${encodeURIComponent(l.id)}"><span class="name">${esc(l.name)}</span>
        <span class="meta">${esc(l.commune || "")}${l.sunk ? " · engloutie" : ""}${hasGG(l) ? " · 🍻" : ""}${offOf(l.id).length ? " · 📸" : ""}</span>${pc ? ` <span class="cam">· 📷 ${pc}</span>` : ""}</a>
        <input type="checkbox" class="check" data-id="${esc(l.id)}" ${d ? "checked" : ""} aria-label="Écluse ${esc(l.n)} faite">
      </div>`;
    });
    $("#list").innerHTML = html || "<p>Aucune écluse trouvée.</p>";
  }
  async function setVisited(id, on) {
    state[id] = Object.assign({}, state[id], { visited: on, date: on ? (state[id] && state[id].date) || new Date().toISOString().slice(0, 10) : null });
    await saveState(id); updateProgress(); refreshMarker(id);
  }
  $("#list").addEventListener("change", e => {
    if (e.target.matches(".check")) { setVisited(e.target.dataset.id, e.target.checked).then(renderList); }
  });
  $("#search").addEventListener("input", renderList);
  $("#onlyTodo").addEventListener("change", renderList);
  $("#onlyGG").addEventListener("change", renderList);
  document.querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(x => x.classList.toggle("active", x === b));
    const t = b.dataset.tab; $("#mapWrap").hidden = t !== "map"; $("#listWrap").hidden = t !== "list";
    if (t === "map") setTimeout(() => map.invalidateSize(), 50); else renderList();
    sessionStorage.setItem("tab", t);
  }));

  /* ---------- Fiche écluse ---------- */
  const urls = [];
  async function renderDetail(id) {
    const l = byId[id]; if (!l) { location.hash = "#/"; return; }
    urls.splice(0).forEach(u => URL.revokeObjectURL(u));
    const st = state[id] || {}; const sec = secById[l.sec];
    const idx = LOCKS.indexOf(l); const prev = LOCKS[idx - 1], next = LOCKS[idx + 1];
    const hist = (l.hist || []).map(p => `<p>${esc(p)}</p>`).join("");
    const secHist = (sec.hist || []).map(p => `<p>${esc(p)}</p>`).join("");
    const facts = [l.km != null ? `${l.km} km depuis Nantes` : "", l.alt != null ? `altitude ${l.alt} m` : ""].filter(Boolean).join(" · ");
    $("#detail").innerHTML = `
      ${offOf(id).length ? `<section class="official">${offOf(id).map((p, i) => `<figure><img src="photos/${encodeURI(p.f)}" alt="${esc(p.legende || "Écluse n° " + l.n)}" loading="${i ? "lazy" : "eager"}" data-off="${i}"><figcaption>${p.legende ? esc(p.legende) + " · " : ""}📸 ${esc(p.credit || "Léon se balade")}</figcaption></figure>`).join("")}</section>` : ""}
      <section class="hero">
        <div class="big">n° ${esc(l.n)}</div>
        <h2>${esc(l.name)}</h2>
        ${l.commune ? `<p class="where">📍 ${esc(l.commune)}${l.dept ? " (" + esc(l.dept) + ")" : ""}</p>` : ""}
        ${facts ? `<p class="where small">${esc(facts)}</p>` : ""}
        ${hasGG(l) ? `<a href="#" class="gg-flag" id="ggFlag">🍻 ${l.gg && l.gg.length ? esc(l.gg[0].name) : "Guinguette / café repéré ici"} ›</a>` : ""}
        <span class="badge">${esc(sec.name)}</span>${l.sunk ? '<span class="badge sunk">Engloutie sous le lac de Guerlédan</span>' : ""}
        <label class="visit${st.visited ? " on" : ""}" id="visitLbl">
          <input type="checkbox" id="visit" ${st.visited ? "checked" : ""}>
          <span>${st.visited ? "J'y suis allée ✔" : "J'y suis allée ?"}<small id="visitDate">${st.visited && st.date ? "le " + new Date(st.date).toLocaleDateString("fr-FR") : "Coche quand tu l'as faite"}</small></span>
        </label>
        <div class="actions">
          ${l.lat != null ? `<a href="https://maps.apple.com/?q=${encodeURIComponent("Écluse " + l.name)}&ll=${l.lat},${l.lon}" target="_blank" rel="noopener">🧭 Itinéraire (Plans)</a>
          <a href="#/" id="seeOnMap">🗺️ Voir sur la carte</a>` : ""}
        </div>
      </section>
      <section class="card history"><h3>Un peu d'histoire</h3>${hist || secHist}
        ${hist ? `<details class="troncon"><summary>Le tronçon : ${esc(sec.name)}</summary>${secHist}</details>` : ""}
        <p class="src">Sources : Wikipédia (CC BY-SA), OpenStreetMap, open data des Côtes-d'Armor. <a href="#/histoire">Toute l'histoire du canal ›</a></p></section>
      <p class="report"><a href="https://ig.me/m/leon_se_balade" target="_blank" rel="noopener" id="report">✉️ Une erreur ou une info sur cette écluse ? Écris-nous</a></p>
      <section class="card gg-card"><h3>🍻 Pause guinguette</h3>
        ${(l.gg || []).length ? `<ul class="gg-list">${l.gg.map(g => `<li><strong>${esc(g.name)}</strong> <span class="meta">${esc(g.kind)}${g.dist > 30 ? " · à ~" + g.dist + " m" : " · au bord de l'écluse"}</span>${g.desc ? `<p class="gg-desc">${esc(g.desc)}</p>` : ""}</li>`).join("")}</ul>
        <p class="src">Repérée par Léon ou sur OpenStreetMap. Souvent saisonnier : vérifie les horaires avant de venir !</p>` : `<p class="meta">Aucune guinguette connue ici… pour l'instant.</p>`}
        <label class="gg-toggle"><input type="checkbox" id="ggMine" ${st.gg ? "checked" : ""}> J'ai trouvé une guinguette / un café ici</label>
        <a href="#/histoire" class="small">L'esprit guinguette sur le canal ›</a></section>
      <section class="card"><h3>Mes photos perso</h3>
        <p class="small">Elles restent uniquement sur ton téléphone : personne d'autre ne les voit.</p>
        <label class="primary like-btn">📷 Ajouter des photos<input type="file" id="addPhotos" accept="image/*" multiple hidden></label>
        <div class="photos" id="photos"></div></section>
      <section class="card"><h3>Mes notes</h3>
        <textarea id="notes" placeholder="Souvenirs, éclusier sympa, où dormir avec Léon, coin pique-nique…">${esc(st.notes || "")}</textarea>
        <div class="saved" id="saved"></div></section>
      <nav class="nav">
        ${prev ? `<button class="ghost" data-go="${esc(prev.id)}">‹ n° ${esc(prev.n)}</button>` : "<span></span>"}
        ${next ? `<button class="ghost" data-go="${esc(next.id)}">n° ${esc(next.n)} ›</button>` : "<span></span>"}
      </nav>`;
    $("#title").textContent = `Écluse n° ${l.n}`; $("#subtitle").textContent = l.name;

    const ggf = $("#ggFlag"); if (ggf) ggf.addEventListener("click", e => { e.preventDefault(); document.querySelector(".gg-card").scrollIntoView({ behavior: "smooth", block: "center" }); });
    $("#ggMine").addEventListener("change", async e => { state[id] = Object.assign({}, state[id], { gg: e.target.checked }); await saveState(id); refreshMarker(id); });
    $("#visit").addEventListener("change", async e => { await setVisited(id, e.target.checked); renderDetail(id); });
    let timer; $("#notes").addEventListener("input", e => {
      clearTimeout(timer); $("#saved").textContent = "…";
      timer = setTimeout(async () => { state[id] = Object.assign({}, state[id], { notes: e.target.value }); await saveState(id); $("#saved").textContent = "Enregistré ✓"; }, 500);
    });
    $("#addPhotos").addEventListener("change", async e => {
      const files = [...e.target.files]; if (!files.length) return;
      $("#saved").textContent = "";
      for (const f of files) {
        const blob = await shrink(f);
        await tx("photos", "readwrite", s => s.add({ lock: id, blob, created: Date.now() }));
        photoCount[id] = (photoCount[id] || 0) + 1;
      }
      showPhotos(id);
    });
    document.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => { location.hash = "#/e/" + encodeURIComponent(b.dataset.go); }));
    $("#report").addEventListener("click", () => { try { navigator.clipboard.writeText(`Écluse n° ${l.n} (${l.name}) : `); } catch (e) {} });
    const see = $("#seeOnMap"); if (see) see.addEventListener("click", () => { pendingFocus = id; });
    document.querySelectorAll("[data-off]").forEach(img => img.addEventListener("click", () => openViewer(img.src, null, null)));
    showPhotos(id);
    window.scrollTo(0, 0);
  }
  async function showPhotos(id) {
    const list = await photosOf(id);
    const box = $("#photos"); if (!box) return;
    box.innerHTML = list.length ? "" : '<p class="small">Pas encore de photo.</p>';
    list.forEach(p => {
      const u = URL.createObjectURL(p.blob); urls.push(u);
      const img = new Image(); img.src = u; img.alt = "Photo"; img.loading = "lazy";
      img.addEventListener("click", () => openViewer(u, p.pid, id)); box.appendChild(img);
    });
  }
  let viewerPid = null, viewerLock = null;
  function openViewer(u, pid, lock) { $("#viewerImg").src = u; viewerPid = pid; viewerLock = lock; $("#viewerDelete").hidden = pid == null; $("#viewer").hidden = false; }
  $("#viewerClose").addEventListener("click", () => { $("#viewer").hidden = true; });
  $("#viewerDelete").addEventListener("click", async () => {
    if (!confirm("Supprimer cette photo ?")) return;
    await tx("photos", "readwrite", s => s.delete(viewerPid));
    photoCount[viewerLock] = Math.max(0, (photoCount[viewerLock] || 1) - 1);
    $("#viewer").hidden = true; showPhotos(viewerLock);
  });

  /* ---------- Navigation ---------- */
  let pendingFocus = null;
  function renderStory() {
    const STORY_PICS = [
      { after: "Il y en a trois", f: "img/bosmeleac-2.jpg", leg: "Le lac de Bosméléac, réservoir qui alimente la rigole d'Hilvern" },
      { after: "Il y en a trois", f: "img/bosmeleac-1.jpg", leg: "Le barrage de Bosméléac et sa cascade" },
      { after: "Il y en a trois", f: "img/bief-partage-glomel.jpg", leg: "Le bief de partage de Glomel, à 184 m : le point le plus haut du canal" }];
    const pic = p => STORY_PICS.filter(i => p.startsWith(i.after)).map(x => `<figure class="story-pic"><img src="${x.f}" alt="${esc(x.leg)}" loading="lazy"><figcaption>${esc(x.leg)} · 📸 Léon se balade</figcaption></figure>`).join("");
    const chapters = DATA.story.map(c => `<section class="card"><h2>${esc(c.title)}</h2>${c.paras.map(p => `<p>${esc(p)}</p>${pic(p)}`).join("")}</section>`).join("");
    const secs = SECTIONS.map(s => {
      const ls = LOCKS.filter(l => l.sec === s.id); const done = ls.filter(l => isDone(l.id)).length;
      return `<a href="#/e/${encodeURIComponent(ls[0].id)}">${esc(s.name)} <span>n° ${esc(ls[0].n)}–${esc(ls[ls.length - 1].n)} · ${done}/${ls.length} ✓</span></a>`;
    }).join("");
    $("#story").innerHTML = `<div class="story">${chapters}
      <section class="card"><h2>Le canal tronçon par tronçon</h2><div class="sec-list">${secs}</div></section>
      <p class="src">Textes rédigés d'après Wikipédia (articles du canal, des communes riveraines, de Glomel, de la rigole d'Hilvern, du lac de Guerlédan, du bagne de Brest…), sous licence CC BY-SA.</p></div>`;
    $("#title").textContent = "L'histoire du canal"; $("#subtitle").textContent = "De Napoléon à la Vélodyssée";
    window.scrollTo(0, 0);
  }
  function route() {
    const m = location.hash.match(/^#\/e\/(.+)$/);
    const isStory = location.hash === "#/histoire";
    $("#story").hidden = !isStory;
    if (isStory) {
      $("#home").hidden = true; $("#detail").hidden = true; $("#back").hidden = false; renderStory();
    } else if (m) {
      $("#home").hidden = true; $("#detail").hidden = false; $("#back").hidden = false;
      renderDetail(decodeURIComponent(m[1]));
    } else {
      $("#detail").hidden = true; $("#home").hidden = false; $("#back").hidden = true;
      $("#title").textContent = "Canal de Nantes à Brest"; $("#subtitle").textContent = "Léon se balade · " + LOCKS.length + " écluses";
      if (map) {
        setTimeout(() => {
          map.invalidateSize();
          if (pendingFocus && markers[pendingFocus]) {
            document.querySelector('.tab[data-tab="map"]').click();
            map.setView(markers[pendingFocus].getLatLng(), 15); markers[pendingFocus].openPopup();
          }
          pendingFocus = null;
        }, 60);
      }
      if (!$("#listWrap").hidden) renderList();
    }
  }
  // Menu du site (comme sur leonsebalade.com)
  const smBtn = $("#siteMenuBtn"), sm = $("#siteMenu");
  smBtn.addEventListener("click", () => { const o = sm.classList.toggle("open"); smBtn.setAttribute("aria-expanded", o); smBtn.textContent = o ? "Fermer" : "Menu"; });
  $("#back").addEventListener("click", () => { if (history.length > 1) history.back(); else location.hash = "#/"; });
  window.addEventListener("hashchange", route);

  /* ---------- Sauvegarde / restauration ---------- */
  const blobToData = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });
  $("#menuBtn").addEventListener("click", async () => {
    const info = $("#storageInfo");
    if (navigator.storage && navigator.storage.estimate) {
      const e = await navigator.storage.estimate(); info.textContent = `Place utilisée : ${(e.usage / 1048576).toFixed(1)} Mo.`;
    }
    $("#menu").showModal();
  });
  $("#menuClose").addEventListener("click", () => $("#menu").close());
  $("#exportBtn").addEventListener("click", async () => {
    const btn = $("#exportBtn"); btn.textContent = "Préparation…";
    const photos = await tx("photos", "readonly", s => s.getAll());
    const out = { app: "canal-nantes-brest", version: 1, date: new Date().toISOString(), state: Object.values(state), photos: [] };
    for (const p of photos) out.photos.push({ lock: p.lock, created: p.created, data: await blobToData(p.blob) });
    const name = `ecluses-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
    const file = new File([JSON.stringify(out)], name, { type: "application/json" });
    btn.textContent = "💾 Sauvegarder";
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: "Sauvegarde écluses" }); return; } catch (e) { if (e.name === "AbortError") return; }
    }
    const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = name; a.click();
  });
  $("#importInput").addEventListener("change", async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (d.app !== "canal-nantes-brest") throw new Error("format");
      if (!confirm(`Restaurer la sauvegarde du ${new Date(d.date).toLocaleDateString("fr-FR")} ? Les écluses cochées et notes seront fusionnées, les photos ajoutées.`)) return;
      for (const s of d.state) { state[s.id] = Object.assign({}, state[s.id], s); await saveState(s.id); }
      const existing = await tx("photos", "readonly", s => s.getAll());
      const seen = new Set(existing.map(p => p.lock + "|" + p.created));
      for (const p of d.photos) {
        if (seen.has(p.lock + "|" + p.created)) continue;
        const blob = await (await fetch(p.data)).blob();
        await tx("photos", "readwrite", s => s.add({ lock: p.lock, blob, created: p.created }));
        photoCount[p.lock] = (photoCount[p.lock] || 0) + 1;
      }
      alert("Sauvegarde restaurée ✓"); $("#menu").close();
      LOCKS.forEach(l => refreshMarker(l.id)); updateProgress(); route();
    } catch (err) { alert("Ce fichier n'est pas une sauvegarde valide."); }
    e.target.value = "";
  });

  /* ---------- Démarrage ---------- */
  (async function start() {
    db = await openDB();
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
    await loadState(); await countPhotos();
    updateProgress(); initMap();
    const t = sessionStorage.getItem("tab"); if (t === "list") document.querySelector('.tab[data-tab="list"]').click();
    route();
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
  })();
})();
