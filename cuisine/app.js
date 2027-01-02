/* © 2027 Léon se balade (leonsebalade.com) – tous droits réservés. */
(() => {
  const $ = s => document.querySelector(s), KEY = "cuisine-leon";
  const D = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
  const byId = Object.fromEntries(R.map(r => [r.id, r]));
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe");
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const plus = (s, n) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d + n); };
  const nextMonday = () => { const t = new Date(), k = (t.getDay() + 6) % 7; t.setDate(t.getDate() - k + (k > 4 ? 7 : 0)); return iso(t); };
  let st = { start: nextMonday(), week: ["veloute", "poulet-puree", "risotto", "saumon", "chili", "croque", "omelette"], got: {}, extra: [], ban: [], place: "maison", gear: { c: true, a: false }, stock: [], mine: [], checked: null, dep: "etape", trips: {}, fridge: { maison: [], leon: [] } };
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && Array.isArray(o.week) && o.week.length === 7) { st = { ...st, ...o }; st.week = st.week.map(i => byId[i] ? i : null); } } catch (_) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (_) {} };
  let undo = null, timer, lock = null, query = "", ver = null;
  const toast = (msg, back) => {
    clearTimeout(timer); undo = back || null; const t = $("#toast"); t.hidden = false;
    t.innerHTML = `<span>${esc(msg)}</span>${back ? '<button data-a="undo">Annuler</button>' : ""}`; timer = setTimeout(() => t.hidden = true, 6000);
  };
  const snap = () => JSON.stringify(st);

  const season = d => { const m = d.getMonth() + 1; return m >= 5 && m <= 9 ? "e" : "h"; };
  // Matériel : à la maison tout est là ; dans Léon, le feu plus ce qu'on a embarqué
  const inLeon = () => st.place === "leon";
  const has = k => [...k].every(x => !inLeon() || (x !== "t" && st.gear[x]));
  const how = r => { if (!inLeon()) return r.h; const l = ["ca", "c", "a", ""].filter(k => r.w[k] && has(k)); return l.length ? l.sort((x, y) => r.w[x][0] - r.w[y][0])[0] : null; };
  // Dans Léon, on va au simple : peu de temps, peu d'ingrédients, et l'airfryer d'abord quand il est à bord
  const effort = r => r.w[how(r)][0] + 1.5 * Object.values(r.i).filter(q => q).length - (how(r).includes("a") ? 5 : 0);
  const LABEL = { "": "Casserole et poêle", c: "Cookéo", a: "Airfryer", ca: "Cookéo et airfryer", t: "Thermomix", ta: "Thermomix et airfryer" };
  const pool = d => {
    const all = R.filter(r => (!r.s || r.s === season(d)) && !r.g && !st.ban.includes(r.id) && how(r) !== null);
    if (!inLeon()) return all;
    const quick = all.filter(r => r.w[how(r)][0] <= 30);
    return quick.length >= 10 ? quick : all.sort((a, b) => effort(a) - effort(b)).slice(0, 10);
  };
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Variété : au plus deux plats d'une même famille, au moins un poisson, et on évite la semaine en cours
  function compose(start) {
    const p = pool(plus(start, 0)); let best = null, top = -99;
    for (let k = 0; k < 300; k++) {
      const w = shuffle(p).slice(0, 7), n = {}; w.forEach(r => n[r.c] = (n[r.c] || 0) + 1);
      let s = -3 * w.filter(r => st.week.includes(r.id)).length - 4 * Object.values(n).reduce((a, x) => a + Math.max(0, x - 2), 0) + (n.poisson ? 5 : 0) + (n.vege ? 3 : 0) + (inLeon() ? -w.reduce((a, r) => a + effort(r), 0) / 20 : 0);
      if (s > top) { top = s; best = w; }
    }
    const ids = best.map(r => r.id); while (ids.length < 7) ids.push(null); return ids;
  }

  const fmt = (q, u) => u === null ? "" : u === "" ? `${Math.ceil(q)}` : u === "g" ? `${Math.round(q)} g` : `${Math.ceil(q)} ${u}${q > 1 && /^(tranche|gousse)$/.test(u) ? "s" : ""}`;
  function shopping() {
    const t = {}; st.week.forEach(id => id && Object.entries(byId[id].i).forEach(([k, q]) => t[k] = (t[k] || 0) + q)); return t;
  }
  const isGot = (k, q) => k in st.got && st.got[k] >= q;
  const range = () => { const a = plus(st.start, 0), b = plus(st.start, 6), f = (d, o) => d.toLocaleDateString("fr-FR", o); return `Du ${f(a, { day: "numeric", month: a.getMonth() === b.getMonth() ? undefined : "long" })} au ${f(b, { day: "numeric", month: "long" })}`; };

  const place = () => `<section class="place" aria-label="Où cuisines-tu ?"><div class="seg"><button data-a="place" data-p="maison" aria-pressed="${!inLeon()}">À la maison</button><button data-a="place" data-p="leon" aria-pressed="${inLeon()}">Dans Léon</button></div>
    ${inLeon() ? `<div class="gear"><label><input type="checkbox" data-g="c"${st.gear.c ? " checked" : ""}>J’ai le Cookéo</label><label><input type="checkbox" data-g="a"${st.gear.a ? " checked" : ""}>J’ai l’airfryer</label></div><p class="tip">Simple et rapide d’abord : « Nouvelle semaine » et « Surprends-moi » visent 30 min maximum.</p>
    ${st.gear.c || st.gear.a ? `<details><summary>Éviter de faire sauter la borne</summary><p>Une borne de 6 A fournit environ 1 380 W, une de 10 A environ 2 300 W. L’airfryer et beaucoup de Cookéo demandent 1 200 à 1 700 W : vérifie l’étiquette sous l’appareil. Utilise-les l’un après l’autre, sans chauffage électrique ni bouilloire en même temps.</p></details>` : ""}` : ""}</section>`;
  function vMenu() {
    const today = iso(new Date());
    const row = (id, i) => {
      const k = byId[id] && how(byId[id]);
      const d = plus(st.start, i), r = byId[id], nx = byId[st.week[i + 1]];
      return `<li class="${iso(d) === today ? "today" : ""}"><div class="when">${D[i]} ${d.getDate()}</div>
        ${r ? `<a class="dish" href="#r-${r.id}">${r.n}</a>${k === null ? '<p class="eve warn">Pas faisable avec ce matériel : touche « Changer ».</p>' : `<small>${r.w[k][0]} min, ${LABEL[k].toLowerCase()}${r.p === 4 ? ", avec un midi d’avance" : ""}</small>`}` : '<span class="dish off">Pas de cuisine ce soir</span>'}
        ${nx && nx.v ? `<p class="eve">Ce soir : ${nx.v.charAt(0).toLowerCase() + nx.v.slice(1)}.</p>` : ""}
        <button class="swap" data-a="swap" data-i="${i}" aria-label="Changer le dîner de ${D[i].toLowerCase()}">Changer</button></li>`;
    };
    const prep = st.week.map((id, i) => byId[id]?.m ? `<li><b>${D[i]}</b> ${byId[id].m}</li>` : "").join("");
    const first = byId[st.week[0]];
    return `<header class="hero"><img src="icons/icon-512.png" alt="" width="132" height="132"><div><h1>La cuisine de Léon</h1><p>${range()}</p></div></header>
      ${place()}<div class="doors"><a class="rescue fridge" href="#frigo"><strong>Qu’est-ce que j’ai ?</strong><small>3 recettes avec ton frigo et tes placards</small></a><a class="rescue" href="#placard"><strong>Placard de secours</strong><small>Dîner sans faire les courses</small></a><a class="rescue road" href="#depart"><strong>Check-list de départ</strong><small>Ne rien oublier avant de rouler</small></a></div>
      ${first?.v ? `<p class="card note">La veille du lundi : ${first.v.charAt(0).toLowerCase() + first.v.slice(1)}.</p>` : ""}
      <ol class="week">${st.week.map(row).join("")}</ol>
      <div class="acts"><button class="main" data-a="new">Nouvelle semaine</button><button data-a="share">Envoyer ce menu</button><button data-a="receive">Recevoir un menu</button></div>
      ${prep ? `<section class="card"><h2>À préparer d’avance</h2><p>Une demi-heure en début de semaine, puis au frigo en boîtes fermées.</p><ul class="prep">${prep}</ul></section>` : ""}`;
  }
  function vShop() {
    const t = shopping(), keys = Object.keys(t); let total = 0, done = 0;
    const box = (id, on, a, b) => { total++; if (on) done++; return `<label><input type="checkbox" data-k="${esc(id)}"${on ? " checked" : ""}><span>${a}</span><b>${b}</b></label>`; };
    const html = AISLES.map((n, x) => { const l = keys.filter(k => ING[k][2] === x).sort((a, b) => ING[a][0].localeCompare(ING[b][0], "fr"));
      return l.length ? `<fieldset><legend>${n}</legend>${l.map(k => box(k, isGot(k, t[k]), ING[k][0], fmt(t[k], ING[k][1]))).join("")}</fieldset>` : ""; }).join("");
    const ex = st.extra.map((e, i) => box("+" + i, e.on, esc(e.t), "")).join("");
    return `<header class="bar"><h1>Courses</h1><p>${done} sur ${total} dans le panier</p><div class="meter"><i style="width:${total ? done / total * 100 : 0}%"></i></div></header>
      <form id="add" class="add"><input id="extra" aria-label="Ajouter un article" placeholder="Ajouter : café, croquettes…" autocomplete="off" enterkeyhint="done"><button class="main">Ajouter</button></form>
      <div class="shop">${ex ? `<fieldset><legend>En plus</legend>${ex}</fieldset>` : ""}${html}</div>
      <div class="acts"><button class="main" data-a="list">Envoyer la liste</button><button data-a="uncheck">Tout décocher</button>${st.extra.some(e => e.on) ? '<button data-a="clean">Retirer les extras cochés</button>' : ""}</div>`;
  }
  const sName = k => ING[k][0].replace(/ \(.*\)$/, "");
  const sLabel = k => sName(k) + (STOCK[k] ? " : " + STOCK[k] : "");
  function vStock() {
    const all = Object.keys(STOCK), on = k => st.stock.includes(k), left = all.filter(k => !on(k)), mineLeft = st.mine.filter(m => !m.on).length;
    const total = all.length + st.mine.length, done = total - left.length - mineLeft;
    const need = r => Object.keys(r.i).filter(k => !on(k)), list = a => a.map(k => sName(k).toLowerCase()).join(", ");
    const dish = (r, t) => `<li><a class="rec" href="#r-${r.id}"><strong>${r.n}</strong><small>${r.w[how(r)][0]} min. ${t}</small></a></li>`;
    const ok = R.filter(r => how(r) !== null), full = ok.filter(r => Object.keys(r.i).every(k => k in STOCK)).sort((a, b) => need(a).length - need(b).length || effort(a) - effort(b));
    const near = ok.filter(r => !full.includes(r)).map(r => [r, Object.keys(r.i).filter(k => !(k in STOCK))]).filter(x => x[1].length <= 2 && x[0].w[how(x[0])][0] <= 30).sort((a, b) => a[1].length - b[1].length || effort(a[0]) - effort(b[0])).slice(0, 8);
    return `<header class="bar"><a class="home" href="#menu">Retour à l’accueil</a><h1>Placard de secours</h1><p>De quoi dîner quand tout est fermé : ${done} sur ${total} à bord</p><div class="meter"><i style="width:${done / total * 100}%"></i></div></header>
      <div class="acts"><button class="main" data-a="trip">Nouveau voyage : tout remettre à zéro</button></div><p class="since">${st.checked ? `Dernière remise à zéro : ${plus(st.checked, 0).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}` : "Avant chaque départ, remets à zéro puis coche ce que tu trouves dans le placard."}</p>
      <div class="shop"><fieldset><legend>À garder à bord</legend>${all.map(k => `<label class="keep"><input type="checkbox" data-s="${k}"${on(k) ? " checked" : ""}><span>${sName(k)}</span><b>${STOCK[k]}</b></label>`).join("")}${st.mine.map((m, i) => `<div class="own"><label class="keep"><input type="checkbox" data-m="${i}"${m.on ? " checked" : ""}><span>${esc(m.t)}</span></label><button data-a="unmine" data-i="${i}" aria-label="Retirer ${esc(m.t)}">Retirer</button></div>`).join("")}</fieldset></div>
      <form class="add" id="addmine"><input id="mine" aria-label="Ajouter un article au placard" placeholder="Ajouter : café, biscottes…" autocomplete="off" enterkeyhint="done"><button>Ajouter</button></form>
      <div class="acts">${left.length + mineLeft ? '<button class="main" data-a="restock">Mettre ce qui manque dans les courses</button><button data-a="full">Tout est à bord</button>' : '<p class="yes">Placard complet, bon voyage !</p>'}</div>
      <section class="card"><h2>Plats possibles</h2><ul class="recs in">${full.map(r => dish(r, need(r).length ? `Il manque : ${list(need(r))}` : "<b class='yes'>Prêt à cuisiner</b>")).join("")}</ul></section>
      <section class="card"><h2>Avec un ou deux produits en plus</h2><ul class="recs in">${near.map(([r, m]) => dish(r, `À acheter : ${list(m)}`)).join("")}</ul></section>`;
  }
  // Frigo et placards : une liste par lieu ; dans Léon, les articles de réserve sont ceux du placard de secours.
  // Huile, condiments et épices (dernier rayon) sont supposés présents et seulement rappelés.
  const shelf = k => inLeon() && k in STOCK ? st.stock : st.fridge[st.place];
  const own = k => shelf(k).includes(k), basic = k => ING[k][2] === 6, short = k => sName(k).split(",")[0];
  const mineKeys = () => Object.keys(ING).filter(k => !basic(k) && own(k));
  const setOwn = (k, on) => { const l = shelf(k), i = l.indexOf(k); if (on && i < 0) l.push(k); if (!on && i >= 0) l.splice(i, 1); };
  const lack = r => Object.keys(r.i).filter(k => !basic(k) && !own(k));
  const MINOR = ["oignon", "ail", "bouillon", "beurre", "citron"];
  function ideas() {
    const now = season(new Date());
    const l = R.filter(r => how(r) !== null && !st.ban.includes(r.id)).map(r => {
      const use = Object.keys(r.i).filter(k => !basic(k) && own(k) && !MINOR.includes(k)), no = lack(r);
      const s = use.reduce((a, k) => a + (ING[k][2] < 3 ? 1.6 : 1), 0) - no.reduce((a, k) => a + (MINOR.includes(k) ? 1 : 1.8), 0) + (no.length ? 0 : 4) - r.w[how(r)][0] / 30 - (r.s && r.s !== now ? 1 : 0);
      return { r, s, use, no };
    }).filter(x => x.use.length);
    // Variété : on pénalise un plat de la même famille que ceux déjà retenus dans le même lot de trois
    const out = [];
    while (l.length) { const c = out.slice(out.length - out.length % 3).map(x => x.r.c), v = x => x.s - 1.5 * c.filter(y => y === x.r.c).length; l.sort((a, b) => v(b) - v(a)); out.push(l.shift()); }
    return out.slice(0, 12);
  }
  let page = 0;
  const count = () => { const n = mineKeys().length; return n ? `${n} produit${n > 1 ? "s" : ""} sous la main` : "Touche ce que tu as, ou écris-le"; };
  function vFridge() {
    return `<header class="bar"><a class="home" href="#menu">Retour à l’accueil</a><h1>Qu’est-ce que j’ai ?</h1><p id="fcount" role="status">${count()}</p></header>
      ${place()}
      <form class="add" id="addfridge"><input id="have" aria-label="Produits que tu as" placeholder="œufs, jambon, courgettes" autocomplete="off" enterkeyhint="done"><button>Ajouter</button></form>
      <p class="since" id="fmsg" role="status">Sépare par des virgules, ou dicte avec le micro du clavier.</p>
      ${AISLES.slice(0, 6).map((n, x) => `<section class="chips"><h2>${n}</h2><div>${Object.keys(ING).filter(k => ING[k][2] === x).sort((a, b) => short(a).localeCompare(short(b), "fr")).map(k => `<button data-a="own" data-o="${k}" aria-pressed="${own(k)}">${short(k)}</button>`).join("")}</div></section>`).join("")}
      <p class="since">Huile, vinaigre, moutarde et épices : je considère que tu les as. ${inLeon() ? "Les produits du placard de secours sont partagés avec cette page." : ""}</p>
      <div class="acts"><button data-a="empty">Tout enlever</button></div>
      <div class="float"><button class="main" data-a="ideas">Voir mes 3 recettes</button></div>`;
  }
  function showIdeas() {
    const all = ideas(), l = all.slice(page * 3, page * 3 + 3), low = a => a.map(k => short(k).toLowerCase()).join(", ");
    open(!l.length ? `<h2>Pas encore d’idée</h2><p>${mineKeys().length ? "Rien d’assez proche avec ces produits. Ajoute par exemple des œufs, des pâtes ou un légume." : "Indique d’abord deux ou trois produits que tu as."}</p>` :
      `<h2>${page ? "D’autres idées" : l.length > 1 ? `Mes ${l.length} idées pour toi` : "Mon idée pour toi"}</h2>${l.map(({ r, use, no }) => { const sp = Object.keys(r.i).filter(k => basic(k) && k !== "huile");
        return `<section class="card idea"><h3><a href="#r-${r.id}">${r.n}</a></h3><small>${r.w[how(r)][0]} min, ${LABEL[how(r)].toLowerCase()}</small>
        ${no.length ? `<p><b>Il manque :</b> ${low(no)}</p>` : '<p class="yes">Tu as tout ce qu’il faut</p>'}<p><b>Ça utilise :</b> ${low(use)}</p>${sp.length ? `<p><b>À vérifier :</b> ${low(sp)}</p>` : ""}
        <div class="row"><a class="go" href="#r-${r.id}">Voir la recette</a>${no.length ? `<button data-a="need" data-id="${r.id}">Ajouter aux courses</button>` : ""}</div></section>`; }).join("")}
      <p class="since">Je regarde les produits, pas les quantités : jette un œil avant de commencer.</p>${all.length > 3 ? `<div class="acts"><button class="main" data-a="more">${(page + 1) * 3 < all.length ? "3 autres idées" : "Revenir aux premières"}</button></div>` : ""}`);
    dlg.scrollTop = 0;
  }
  // Comprend « œufs, jambon et 2 courgettes » : nom exact ou autre nom, puis début du nom, puis mot contenu
  function understand(text) {
    const one = w => w.split(" ").map(x => x.length > 3 ? x.replace(/[sx]$/, "") : x).join(" "), ok = [], ask = [], no = [];
    norm(text).replace(/’/g, "'").split(/[,;\n.]+|\s+et\s+/).forEach(raw => {
      const w = one(raw.replace(/\b\d+\s*(g|kg|cl|l)?\b/g, " ").replace(/^\s*((du|des|de la|de l'|de|d'|un peu de|un|une|le|la|les|l'|j'ai|reste de)(\s+|(?<=')))+/, "").trim().replace(/\s+/g, " ")); if (!w) return;
      const keys = Object.keys(ING), name = k => one(norm(short(k))).replace(/’/g, "'");
      let f = keys.filter(k => name(k) === w); if (!f.length && Object.hasOwn(ALIAS, w)) f = [ALIAS[w]];
      if (!f.length && w.length > 2) f = keys.filter(k => name(k).startsWith(w)); if (!f.length && w.length > 2) f = keys.filter(k => name(k).split(" ").some(x => x.startsWith(w)));
      f.length === 1 ? ok.push(f[0]) : f.length ? ask.push([raw.trim(), f]) : no.push(raw.trim());
    });
    return { ok: [...new Set(ok)], ask, no };
  }
  // Départ : par liste, articles cochés (on), masqués (off) et ajoutés (mine), plus la date de remise à zéro (at)
  const trip = () => st.trips[st.dep] ||= { on: [], off: [], mine: [], at: null };
  const tripBase = () => Object.values(TRIPS[st.dep][1]).flat();
  const tripItems = () => { const t = trip(), g = Object.entries(TRIPS[st.dep][1]).map(([n, l]) => [n, l.filter(x => !t.off.includes(x))]); const base = tripBase().map(norm), own = t.mine.filter(x => !base.includes(norm(x))), on = g.find(x => x[0] === "À bord"); if (own.length) on ? on[1].push(...own) : g.push(["À bord", own]); return g.filter(x => x[1].length); };
  let editing = false;
  function vDepart() {
    const t = trip(), g = tripItems(), all = g.flatMap(x => x[1]), done = all.filter(x => t.on.includes(x)).length, n = all.length - done;
    return `<header class="bar"><a class="home" href="#menu">Retour à l’accueil</a><h1>Départ de Léon</h1><p role="status">${!all.length ? "Liste vide" : n ? `${n} point${n > 1 ? "s" : ""} à vérifier` : "Tout est vérifié, bonne route !"}</p><div class="meter"><i style="width:${all.length ? done / all.length * 100 : 0}%"></i></div></header>
      <div class="place"><div class="seg">${Object.entries(TRIPS).map(([k, v]) => `<button data-a="dep" data-l="${k}" aria-pressed="${k === st.dep}">${v[0]}</button>`).join("")}</div></div>
      <div class="acts"><button class="main" data-a="zero">Remettre à zéro</button><button data-a="edit" aria-pressed="${editing}">${editing ? "Terminer" : "Modifier la liste"}</button></div>
      ${t.at ? `<p class="since">Dernière remise à zéro : ${new Date(t.at).toLocaleString("fr-FR", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}</p>` : ""}
      <div class="shop check">${g.map(([name, l]) => `<fieldset><legend>${name}</legend>${l.map(x => `<div class="own"><label><input type="checkbox" data-t="${esc(x)}"${t.on.includes(x) ? " checked" : ""}><span>${esc(x)}</span></label>${editing ? `<button data-a="drop" data-t="${esc(x)}" aria-label="Retirer ${esc(x)}">Retirer</button>` : ""}</div>`).join("")}${BUY.includes(name) && l.some(x => !t.on.includes(x)) ? `<button class="buy" data-a="buy" data-g="${name}">Mettre ce qui manque dans les courses</button>` : ""}</fieldset>`).join("")}</div>
      <form class="add" id="addtrip"><input id="tripnew" aria-label="Ajouter un point à vérifier" placeholder="Ajouter : rallonge, jumelles…" autocomplete="off" enterkeyhint="done"><button>Ajouter</button></form>
      ${editing && t.off.length ? `<div class="acts"><button data-a="restore">Remettre les ${t.off.length > 1 ? t.off.length + " points retirés" : "point retiré"}</button></div>` : ""}`;
  }
  const stay = sel => { save(); const y = scrollY; draw(); scrollTo(0, y); sel && [...document.querySelectorAll(sel[0])].find(e => sel[1] === undefined || e.dataset.t === sel[1])?.focus({ preventScroll: true }); };
  const words = () => norm(query).split(/[,;]+/).map(w => w.trim().replace(/[sx]$/, "")).filter(w => w.length > 1);
  const hits = (r, ws) => { const h = norm(r.n + " " + Object.keys(r.i).map(k => ING[k][0]).join(" ") + " " + Object.keys(r.w).filter(has).map(k => LABEL[k]).join(" ")); return ws.filter(w => h.includes(w)).length; };
  function cards(pick) {
    const ws = words(); let l = R.filter(r => how(r) !== null).map(r => [r, hits(r, ws)]).filter(x => !ws.length || x[1]);
    l.sort((a, b) => b[1] - a[1] || (inLeon() ? effort(a[0]) - effort(b[0]) : 0));
    const now = season(new Date());
    return l.length ? l.map(([r, h]) => `<li><${pick === undefined ? `a href="#r-${r.id}"` : `button data-a="pick" data-i="${pick}" data-id="${r.id}"`} class="rec"><strong>${r.n}</strong><small>${r.w[how(r)][0]} min, ${LABEL[how(r)].toLowerCase()}${r.s && r.s !== now ? ", hors saison" : ""}${st.ban.includes(r.id) ? ", écartée" : ""}${ws.length > 1 ? `, ${h} ingrédient${h > 1 ? "s" : ""} sur ${ws.length}` : ""}</small></${pick === undefined ? "a" : "button"}></li>`).join("") : "<li><p class='none'>Rien avec ces ingrédients. Essaie-en un seul, par exemple « œufs ».</p></li>";
  }
  const vRec = () => `<header class="bar"><h1>Recettes</h1><p>Vide-frigo : écris ce que tu as, séparé par des virgules.</p></header>
    <div class="add"><input id="q" type="search" aria-label="Ingrédients disponibles" placeholder="poireaux, œufs, airfryer" value="${esc(query)}" autocomplete="off"></div>
    ${place()}<ul class="recs" id="recs">${cards()}</ul>`;
  function vOne(r) {
    const ban = st.ban.includes(r.id), all = ["ta", "t", "ca", "c", "a", ""].filter(k => r.w[k]), b = how(r), k = ver !== null && r.w[ver] ? ver : b ?? r.h, [t, e] = r.w[k];
    return `<article class="one"><a class="back" href="#menu" data-a="back">Retour</a><h1>${r.n}</h1><p>${t} min environ, ${r.p} portions${r.p === 4 ? " : deux pour ce soir, deux pour un midi" : ""}</p>
      ${all.length > 1 ? `<div class="vers" role="group" aria-label="Version de la recette">${all.map(x => `<button data-a="ver" data-k="${x}" aria-pressed="${x === k}">${LABEL[x]}</button>`).join("")}</div>` : ""}
      ${b === null ? '<p class="card note">Pas faisable dans Léon avec le matériel choisi.</p>' : ""}
      ${r.v ? `<p class="card note">La veille : ${r.v.charAt(0).toLowerCase() + r.v.slice(1)}.</p>` : ""}
      <section class="card"><h2>Ingrédients</h2><ul class="ing">${Object.entries(r.i).map(([k, q]) => `<li><span>${ING[k][0]}</span><b>${q === 0.5 ? "½" : fmt(q, ING[k][1])}</b></li>`).join("")}</ul></section>
      <section class="card"><h2>Préparation</h2><ol class="steps">${e.map(x => `<li>${x}</li>`).join("")}</ol></section>
      <div class="acts">${"wakeLock" in navigator ? `<button class="main" data-a="lock">${lock ? "Écran maintenu allumé" : "Garder l’écran allumé"}</button>` : ""}<button data-a="ban" data-id="${r.id}">${ban ? "Proposer à nouveau" : "Ne plus proposer"}</button></div></article>`;
  }
  const dlg = $("#dlg");
  const open = html => { dlg.innerHTML = `<div class="sheet"><button class="close" data-a="close">Fermer</button>${html}</div>`; if (!dlg.open) dlg.showModal(); };
  function draw(top) {
    const h = location.hash.slice(1), r = h.startsWith("r-") && byId[h.slice(2)], tab = r || h === "recettes" ? "recettes" : h === "courses" ? "courses" : "menu";
    $("#view").innerHTML = r ? vOne(r) : h === "frigo" ? vFridge() : h === "placard" ? vStock() : h === "depart" ? vDepart() : tab === "recettes" ? vRec() : tab === "courses" ? vShop() : vMenu();
    document.querySelectorAll("nav a").forEach(a => a.hash === "#" + tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    if (top) scrollTo(0, 0);
    if (!r && lock) { lock.release().catch(() => {}); lock = null; }
  }
  async function send(title, text) {
    try { if (navigator.share) return await navigator.share({ title, text }); } catch (e) { if (e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(text); toast("Copié : tu peux le coller dans un message."); } catch (_) { toast("Envoi impossible sur ce navigateur."); }
  }
  const change = (msg, f) => { const b = snap(); f(); save(); draw(); toast(msg, () => { st = JSON.parse(b); save(); draw(); }); };
  const acts = {
    own(b) { const on = b.getAttribute("aria-pressed") !== "true"; setOwn(b.dataset.o, on); b.setAttribute("aria-pressed", on); page = 0; save(); $("#fcount").textContent = count(); },
    ideas() { page = 0; showIdeas(); },
    more() { page = (page + 1) * 3 < ideas().length ? page + 1 : 0; showIdeas(); },
    need(b) { lack(byId[b.dataset.id]).forEach(k => { const t = short(k); if (!st.extra.some(e => e.t === t && !e.on)) st.extra.push({ t, on: false }); }); save(); b.textContent = "Ajouté aux courses"; b.disabled = true; },
    empty() { mineKeys().length && change("Liste vidée.", () => { mineKeys().forEach(k => setOwn(k, false)); }); scrollTo(0, 0); },
    dep(b) { st.dep = b.dataset.l; editing = false; save(); draw(); document.querySelector(`[data-l="${st.dep}"]`)?.focus({ preventScroll: true }); },
    zero() { change(trip().mine.length ? "Check-list remise à zéro, ajouts effacés." : "Check-list remise à zéro.", () => { trip().on = []; trip().mine = []; trip().at = Date.now(); }); scrollTo(0, 0); },
    buy(b) {
      const y = scrollY, l = tripItems().find(x => x[0] === b.dataset.g)[1].filter(x => !trip().on.includes(x) && !st.extra.some(e => e.t === x && !e.on));
      l.length ? change(`${l.length} article${l.length > 1 ? "s ajoutés" : " ajouté"} aux courses.`, () => { st.extra = st.extra.filter(e => !l.includes(e.t)).concat(l.map(t => ({ t, on: false }))); }) : toast("Tout ce qui manque est déjà dans les courses."); scrollTo(0, y);
    },
    edit() { editing = !editing; stay(["[data-a=edit]"]); },
    drop(b) { const x = b.dataset.t, y = scrollY; change("Point retiré de la liste.", () => { const t = trip(); t.on = t.on.filter(i => i !== x); t.mine = t.mine.filter(i => norm(i) !== norm(x)); if (tripBase().includes(x)) t.off.push(x); }); scrollTo(0, y); },
    restore() { change("Points remis dans la liste.", () => { trip().off = []; }); },
    restock() {
      const miss = Object.keys(STOCK).filter(k => !st.stock.includes(k)).map(sLabel).concat(st.mine.filter(m => !m.on).map(m => m.t)).filter(t => !st.extra.some(e => e.t === t && !e.on));
      miss.length ? change(`${miss.length} article${miss.length > 1 ? "s ajoutés" : " ajouté"} aux courses, rubrique « En plus ».`, () => { st.extra = st.extra.filter(e => !miss.includes(e.t)).concat(miss.map(t => ({ t, on: false }))); }) : toast("Tout ce qui manque est déjà dans les courses.");
    },
    full() { change("Placard complet.", () => { st.stock = Object.keys(STOCK); st.mine.forEach(m => m.on = true); }); },
    // Nouveau voyage : on décoche tout, et on retire des courses les articles que le placard y avait mis
    trip() { change(st.mine.length ? "Placard remis à zéro, ajouts effacés." : "Placard remis à zéro.", () => { const mine = [...Object.keys(STOCK).map(sLabel), ...st.mine.map(m => m.t)]; st.stock = []; st.mine = []; st.fridge.leon = []; st.extra = st.extra.filter(e => !mine.includes(e.t)); st.checked = iso(new Date()); }); scrollTo(0, 0); },
    unmine(b) { change("Article retiré du placard.", () => { st.mine.splice(+b.dataset.i, 1); }); },
    place(b) { st.place = b.dataset.p; save(); draw(); document.querySelector(`[data-p="${st.place}"]`)?.focus({ preventScroll: true }); },
    ver(b) { ver = b.dataset.k; draw(); document.querySelector(".vers [aria-pressed=true]")?.focus({ preventScroll: true }); },
    undo() { const u = undo; $("#toast").hidden = true; u && u(); },
    close() { dlg.close(); },
    back(b, e) { if (history.length > 1) { e.preventDefault(); history.back(); } },
    new() { change("Nouvelle semaine prête.", () => { const w = nextMonday(); st.start = w; st.week = compose(w); st.got = {}; }); scrollTo(0, 0); },
    swap(b) { const i = +b.dataset.i; query = ""; open(`<h2>${D[i]} soir</h2><div class="acts"><button class="main" data-a="random" data-i="${i}">Surprends-moi</button><button data-a="pick" data-i="${i}" data-id="">Pas de cuisine</button></div><ul class="recs">${cards(i)}</ul>`); },
    random(b) { const l = pool(plus(st.start, +b.dataset.i)).filter(r => !st.week.includes(r.id)); if (!l.length) return; acts.pick({ dataset: { i: b.dataset.i, id: shuffle(l)[0].id } }); },
    pick(b) { dlg.close(); change("Menu modifié, courses à jour.", () => { st.week[+b.dataset.i] = b.dataset.id || null; }); },
    share() { send("Menu de la semaine", `Menu de la semaine\n${range()}\n\n${st.week.map((id, i) => `${D[i]} : ${byId[id]?.n || "pas de cuisine"}`).join("\n")}\n\nPour l’ouvrir dans l’appli, copie ce message entier puis touche « Recevoir un menu ».\n[menu ${st.start} ${st.week.map(i => i || "x").join(" ")}]`); },
    receive() { open('<h2>Recevoir un menu</h2><p>Colle ici le message reçu en entier.</p><textarea id="code" rows="5" aria-label="Message reçu"></textarea><p id="err" role="alert"></p><div class="acts"><button class="main" data-a="load">Utiliser ce menu</button></div>'); },
    load() {
      const m = $("#code").value.match(/\[menu (\d{4}-\d\d-\d\d) ([a-z -]+)\]/), w = m && m[2].trim().split(/\s+/);
      if (!w || w.length !== 7 || !w.every(i => i === "x" || byId[i])) { $("#err").textContent = "Je ne trouve pas de menu : vérifie que la dernière ligne entre crochets est bien là."; return; }
      dlg.close(); change("Menu reçu.", () => { st.start = m[1]; st.week = w.map(i => i === "x" ? null : i); st.got = {}; });
    },
    list() {
      const t = shopping(), out = [], ex = st.extra.filter(e => !e.on).map(e => e.t); if (ex.length) out.push("En plus", ...ex, "");
      AISLES.forEach((n, x) => { const l = Object.keys(t).filter(k => ING[k][2] === x && !isGot(k, t[k])).map(k => [ING[k][0], fmt(t[k], ING[k][1])].filter(Boolean).join(" : ")); if (l.length) out.push(n.toUpperCase(), ...l, ""); });
      out.length ? send("Courses", out.join("\n").trim()) : toast("Tout est déjà dans le panier.");
    },
    uncheck() { change("Liste décochée.", () => { st.got = {}; st.extra.forEach(e => e.on = false); }); },
    clean() { change("Extras retirés.", () => { st.extra = st.extra.filter(e => !e.on); }); },
    ban(b) { const id = b.dataset.id, on = st.ban.includes(id); change(on ? "Recette de nouveau proposée." : "Recette écartée des prochaines semaines.", () => { st.ban = on ? st.ban.filter(x => x !== id) : [...st.ban, id]; }); },
    async lock(b) { try { if (lock) { await lock.release(); lock = null; } else lock = await navigator.wakeLock.request("screen"); b.textContent = lock ? "Écran maintenu allumé" : "Garder l’écran allumé"; } catch (_) { toast("Ton téléphone refuse (mode économie d’énergie ?)."); } }
  };
  document.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (b) acts[b.dataset.a](b, e); });
  document.addEventListener("change", e => {
    const tk = e.target.dataset.t;
    if (tk) { const t = trip(); t.on = e.target.checked ? [...t.on, tk] : t.on.filter(x => x !== tk); stay(["input[data-t]", tk]); return; }
    const sk = e.target.dataset.s;
    if (sk) { st.stock = e.target.checked ? [...st.stock, sk] : st.stock.filter(x => x !== sk); save(); const y = scrollY; draw(); scrollTo(0, y); document.querySelector(`[data-s="${sk}"]`)?.focus({ preventScroll: true }); }
    const mk = e.target.dataset.m;
    if (mk) { st.mine[+mk].on = e.target.checked; save(); const y = scrollY; draw(); scrollTo(0, y); document.querySelector(`[data-m="${mk}"]`)?.focus({ preventScroll: true }); }
    const k = e.target.dataset.k, g = e.target.dataset.g;
    if (g) { st.gear[g] = e.target.checked; save(); draw(); document.querySelector(`[data-g="${g}"]`)?.focus({ preventScroll: true }); }
    if (k) { if (k[0] === "+") st.extra[+k.slice(1)].on = e.target.checked; else if (e.target.checked) st.got[k] = shopping()[k]; else delete st.got[k]; save(); draw(); document.querySelector(`[data-k="${k}"]`)?.focus({ preventScroll: true }); }
  });
  document.addEventListener("input", e => { if (e.target.id === "q") { query = e.target.value; $("#recs").innerHTML = cards(); } });
  document.addEventListener("submit", e => { e.preventDefault();
    if (e.target.id === "addfridge") { const u = understand($("#have").value); if (!u.ok.length && !u.ask.length && !u.no.length) return;
      u.ok.forEach(k => setOwn(k, true)); page = 0; save(); draw();
      $("#fmsg").textContent = [u.ok.length && `Ajouté : ${u.ok.map(k => short(k).toLowerCase()).join(", ")}.`, ...u.ask.map(([w, f]) => `« ${w} », précise : ${f.slice(0, 4).map(k => short(k).toLowerCase()).join(", ")} ?`), u.no.length && `Pas dans mes recettes : ${u.no.join(", ")}.`].filter(Boolean).join(" ");
      $("#have").focus({ preventScroll: true }); return; }
    if (e.target.id === "addtrip") { const n = $("#tripnew").value.trim(); if (n) { const t = trip(), all = tripItems().flatMap(x => x[1]); if (all.some(x => norm(x) === norm(n))) toast("Ce point est déjà dans la liste."); else if (t.off.includes(n)) t.off = t.off.filter(x => x !== n); else t.mine.push(n); stay(["#tripnew"]); } return; }
    if (e.target.id === "addmine") { const n = $("#mine").value.trim(); if (n) { if (!st.mine.some(m => norm(m.t) === norm(n))) st.mine.push({ t: n, on: false }); save(); const y = scrollY; draw(); scrollTo(0, y); $("#mine").focus({ preventScroll: true }); } return; }
    const t = $("#extra")?.value.trim(); if (t) { st.extra.push({ t, on: false }); save(); draw(); $("#extra").focus(); } });
  document.addEventListener("visibilitychange", async () => { if (!document.hidden && lock) try { lock = await navigator.wakeLock.request("screen"); } catch (_) { lock = null; } });
  addEventListener("hashchange", () => { $("#toast").hidden = true; if (dlg.open) dlg.close(); ver = null; editing = false; draw(true); });
  draw();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
