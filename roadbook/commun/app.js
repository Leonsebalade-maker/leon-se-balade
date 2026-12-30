/* © 2026 Léon se balade (leonsebalade.com) – tous droits réservés. */
(() => {
  // Langues : le contenu français est dans data.js, chaque traduction dans data-xx.js (mêmes champs, même ordre).
  // Dans les textes ci-dessous, {N} devient une espace insécable.
  const LANGS = { fr: "FR", en: "EN", es: "ES", de: "DE", nl: "NL" };
  const UI = {
    fr: {
      varTease: "Un jour de plus{N}?",
      varHint: "Variante possible ›",
      varTitle: "Variante", varTxt: "Un jour de plus ou envie de sortir des sentiers battus{N}? Essaie cette variante{N}:", varOf: "Variante du jour {j}", varBack: "Retour au jour {j}",
      back: "Retour au sommaire", net: "État de la connexion", map: "Carte de l'itinéraire", lang: "Langue",
      eyebrow: "Roadbook Léon se balade · {n} jours", start: "📅 Date de départ",
      hintNone: "Indique ta date de départ{N}: le roadbook t'ouvrira directement le bon jour.",
      hintToday: "Aujourd'hui, c'est le jour {t}. Bonne route{N}!", hintOff: "Le voyage n'a pas encore commencé (ou il est déjà terminé).",
      meta: "{n} jours · ≈ {km} km · {g}", today: "Aujourd'hui", abbr: "J", day: "Jour", dayOf: "Jour {j} sur {n}",
      kmRoute: "≈ {km} km de route", onSite: "Journée sur place",
      voir: "À voir", pepite: "La pépite", route: "Côté route", adresses: "Nos bonnes adresses", nuits: "Où dormir ce soir",
      teste: "Testé par Léon", leon: "Le clin d'œil", go: "📍 Y aller", verif: "⚠️ Infos à vérifier avant d'y aller", night: "Nuit{N}: ",
      done: "✓ Étape faite (annuler)", todo: "J'ai fait cette étape{N}!", sommaire: "Sommaire",
      photos: "{n} photos · fais glisser ➜", photosAria: "Photos de l'étape (fais glisser)", photoPrev: "Photo précédente", photoNext: "Photo suivante",
      avant: "Avant de partir", offTitle: "📶 Sans réseau{N}? Pas de souci.",
      off: "<p>Ce roadbook s'enregistre dans ton téléphone. Pour l'avoir sous la main comme une appli{N}:</p><p><strong>iPhone{N}:</strong> bouton Partager ⬆️ puis «{N}Sur l'écran d'accueil{N}».<br><strong>Android{N}:</strong> menu ⋮ puis «{N}Installer l'application{N}».</p><p class=\"hint\">Astuce{N}: ouvre chaque jour une fois avant de partir, pour garder aussi les cartes en mémoire.</p>",
      foot: "© 2026 <a href=\"/\">Léon se balade</a> · Roadbook réservé à son acheteur.<br>Copie, partage ou revente interdits sans autorisation.<br>Toutes les photos sont des photos personnelles, prises par nous au fil de nos voyages.<br>Aucun partenariat : nous n'avons aucun lien avec les lieux cités (restaurants, bars, campings…) et ne connaissons personnellement aucun de leurs propriétaires. Ce sont des endroits où nous sommes allés en simples clients et où nous avons payé. Aucune publicité payante, aucune contrepartie.<br><span class=\"small\">Cartes © contributeurs OpenStreetMap. Infos pratiques à vérifier avant le départ.</span>",
      independant: "Aucun partenariat : on y est allés en simples clients et on a payé.", photosOwn: "Toutes les photos sont des photos personnelles, prises par nous au fil de nos voyages.", photosMix: "Sauf mention contraire, les photos sont des photos personnelles, prises par nous au fil de nos voyages.", photoBy: "Photo :", contact: "Une remarque, une info qui a changé ou une bonne adresse à partager ? N'hésite pas à nous écrire :",
      lockTitle: "Ce jour fait partie du roadbook complet", lockTxt: "Débloque les {n} jours pour découvrir les spots, la pépite, nos bonnes adresses et où dormir.", lockBuy: "Débloquer les {n} jours · {prix}", lockKey: "J'ai déjà une clé"
    },
    en: {
      varTease: "One more day?",
      varHint: "Alternative route available ›",
      varTitle: "Alternative route", varTxt: "One more day, or fancy going off the beaten track? Try this alternative:", varOf: "Alternative for day {j}", varBack: "Back to day {j}",
      back: "Back to contents", net: "Connection status", map: "Route map", lang: "Language",
      eyebrow: "Léon se balade roadbook · {n} days", start: "📅 Departure date",
      hintNone: "Enter your departure date: the roadbook will open straight on the right day.",
      hintToday: "Today is day {t}. Enjoy the ride!", hintOff: "The trip hasn't started yet (or it's already over).",
      meta: "{n} days · ≈ {km} km · {g}", today: "Today", abbr: "D", day: "Day", dayOf: "Day {j} of {n}",
      kmRoute: "≈ {km} km of driving", onSite: "No driving today",
      voir: "Must-sees", pepite: "The hidden gem", route: "On the road", adresses: "Our favourite places", nuits: "Where to sleep tonight",
      teste: "Tested by Léon", leon: "With a wink", go: "📍 Take me there", verif: "⚠️ Check the details before you go", night: "Night: ",
      done: "✓ Stage done (undo)", todo: "I've done this stage!", sommaire: "Contents",
      photos: "{n} photos · swipe ➜", photosAria: "Photos of the stage (swipe)", photoPrev: "Previous photo", photoNext: "Next photo",
      avant: "Before you go", offTitle: "📶 No signal? No problem.",
      off: "<p>This roadbook saves itself on your phone. To keep it handy like an app:</p><p><strong>iPhone:</strong> Share button ⬆️ then “Add to Home Screen”.<br><strong>Android:</strong> menu ⋮ then “Install app”.</p><p class=\"hint\">Tip: open each day once before you leave, so the maps are saved too.</p>",
      foot: "© 2026 <a href=\"/\">Léon se balade</a> · Roadbook for the buyer's personal use only.<br>No copying, sharing or reselling without permission.<br>All the photos are our own, taken on our travels.<br>No partnerships: we have no ties with the places mentioned (restaurants, bars, campsites…) and don't personally know any of their owners. We went there as ordinary customers and paid our way. No paid advertising, nothing in return.<br><span class=\"small\">Maps © OpenStreetMap contributors. Check practical details before you set off.</span>",
      independant: "No partnerships: we went there as ordinary customers and paid our way.", photosOwn: "All the photos are our own, taken on our travels.", photosMix: "Unless otherwise credited, all the photos are our own, taken on our travels.", photoBy: "Photo:", contact: "A comment, something that has changed or a good spot to share? Feel free to write to us:",
      lockTitle: "This day is part of the full roadbook", lockTxt: "Unlock all {n} days to discover the sights, the hidden gem, our favourite places and where to sleep.", lockBuy: "Unlock all {n} days · {prix}", lockKey: "I already have a key"
    },
    es: {
      varTease: "¿Un día más?",
      varHint: "Variante posible ›",
      varTitle: "Variante", varTxt: "¿Un día más o ganas de salirte de lo habitual? Prueba esta variante:", varOf: "Variante del día {j}", varBack: "Volver al día {j}",
      back: "Volver al índice", net: "Estado de la conexión", map: "Mapa del itinerario", lang: "Idioma",
      eyebrow: "Roadbook Léon se balade · {n} días", start: "📅 Fecha de salida",
      hintNone: "Indica tu fecha de salida: el roadbook se abrirá directamente en el día que toca.",
      hintToday: "Hoy es el día {t}. ¡Buen viaje!", hintOff: "El viaje aún no ha empezado (o ya ha terminado).",
      meta: "{n} días · ≈ {km} km · {g}", today: "Hoy", abbr: "D", day: "Día", dayOf: "Día {j} de {n}",
      kmRoute: "≈ {km} km de carretera", onSite: "Hoy sin carretera",
      voir: "Qué ver", pepite: "La joya escondida", route: "En carretera", adresses: "Nuestras direcciones", nuits: "Dónde dormir esta noche",
      teste: "Probado por Léon", leon: "El guiño", go: "📍 Cómo llegar", verif: "⚠️ Comprueba los datos antes de ir", night: "Noche: ",
      done: "✓ Etapa hecha (deshacer)", todo: "¡He hecho esta etapa!", sommaire: "Índice",
      photos: "{n} fotos · desliza ➜", photosAria: "Fotos de la etapa (desliza)", photoPrev: "Foto anterior", photoNext: "Foto siguiente",
      avant: "Antes de salir", offTitle: "📶 ¿Sin cobertura? No pasa nada.",
      off: "<p>Este roadbook se guarda en tu móvil. Para tenerlo a mano como una app:</p><p><strong>iPhone:</strong> botón Compartir ⬆️ y luego «Añadir a pantalla de inicio».<br><strong>Android:</strong> menú ⋮ y luego «Instalar aplicación».</p><p class=\"hint\">Consejo: abre cada día una vez antes de salir, así los mapas también se guardan.</p>",
      foot: "© 2026 <a href=\"/\">Léon se balade</a> · Roadbook reservado a su comprador.<br>Prohibido copiarlo, compartirlo o revenderlo sin autorización.<br>Todas las fotos son nuestras, tomadas a lo largo de nuestros viajes.<br>Sin colaboraciones: no tenemos ningún vínculo con los lugares citados (restaurantes, bares, campings…) ni conocemos personalmente a sus propietarios. Fuimos como simples clientes y pagamos. Ninguna publicidad pagada, ninguna contrapartida.<br><span class=\"small\">Mapas © colaboradores de OpenStreetMap. Comprueba la información práctica antes de salir.</span>",
      independant: "Sin colaboraciones: fuimos como simples clientes y pagamos.", photosOwn: "Todas las fotos son nuestras, tomadas a lo largo de nuestros viajes.", photosMix: "Salvo indicación contraria, las fotos son nuestras, tomadas a lo largo de nuestros viajes.", photoBy: "Foto:", contact: "¿Un comentario, algo que ha cambiado o un buen sitio que compartir? No dudes en escribirnos:",
      lockTitle: "Este día forma parte del roadbook completo", lockTxt: "Desbloquea los {n} días para descubrir los lugares, la joya, nuestras direcciones favoritas y dónde dormir.", lockBuy: "Desbloquear los {n} días · {prix}", lockKey: "Ya tengo una clave"
    },
    de: {
      varTease: "Einen Tag mehr?",
      varHint: "Variante möglich ›",
      varTitle: "Variante", varTxt: "Einen Tag mehr oder Lust abseits der üblichen Wege? Probier diese Variante:", varOf: "Variante zu Tag {j}", varBack: "Zurück zu Tag {j}",
      back: "Zurück zur Übersicht", net: "Verbindungsstatus", map: "Karte der Route", lang: "Sprache",
      eyebrow: "Roadbook Léon se balade · {n} Tage", start: "📅 Abreisedatum",
      hintNone: "Gib dein Abreisedatum ein: Das Roadbook öffnet sich dann direkt am richtigen Tag.",
      hintToday: "Heute ist Tag {t}. Gute Fahrt!", hintOff: "Die Reise hat noch nicht begonnen (oder ist schon vorbei).",
      meta: "{n} Tage · ≈ {km} km · {g}", today: "Heute", abbr: "T", day: "Tag", dayOf: "Tag {j} von {n}",
      kmRoute: "≈ {km} km Fahrt", onSite: "Heute ohne Fahrt",
      voir: "Sehenswert", pepite: "Der Geheimtipp", route: "Unterwegs", adresses: "Unsere Adressen", nuits: "Wo du heute Nacht schläfst",
      teste: "Von Léon getestet", leon: "Mit einem Augenzwinkern", go: "📍 Hinfahren", verif: "⚠️ Angaben vor der Fahrt prüfen", night: "Nacht: ",
      done: "✓ Etappe erledigt (rückgängig)", todo: "Diese Etappe habe ich gemacht!", sommaire: "Übersicht",
      photos: "{n} Fotos · wischen ➜", photosAria: "Fotos der Etappe (wischen)", photoPrev: "Vorheriges Foto", photoNext: "Nächstes Foto",
      avant: "Vor der Abfahrt", offTitle: "📶 Kein Netz? Kein Problem.",
      off: "<p>Dieses Roadbook speichert sich auf deinem Handy. So hast du es wie eine App griffbereit:</p><p><strong>iPhone:</strong> Teilen-Taste ⬆️, dann „Zum Home-Bildschirm“.<br><strong>Android:</strong> Menü ⋮, dann „App installieren“.</p><p class=\"hint\">Tipp: Öffne jeden Tag einmal vor der Abfahrt, damit auch die Karten gespeichert werden.</p>",
      foot: "© 2026 <a href=\"/\">Léon se balade</a> · Roadbook nur für den Käufer bestimmt.<br>Kopieren, Weitergeben oder Weiterverkaufen ohne Erlaubnis verboten.<br>Alle Fotos sind unsere eigenen, auf unseren Reisen aufgenommen.<br>Keine Kooperationen: Wir haben keinerlei Verbindung zu den genannten Orten (Restaurants, Bars, Campingplätze…) und kennen keinen ihrer Inhaber persönlich. Wir waren dort als ganz normale Gäste und haben selbst bezahlt. Keine bezahlte Werbung, keine Gegenleistung.<br><span class=\"small\">Karten © OpenStreetMap-Mitwirkende. Praktische Angaben vor der Abreise prüfen.</span>",
      independant: "Keine Kooperationen: Wir waren dort als normale Gäste und haben selbst bezahlt.", photosOwn: "Alle Fotos sind unsere eigenen, auf unseren Reisen aufgenommen.", photosMix: "Sofern nicht anders angegeben, sind alle Fotos unsere eigenen, auf unseren Reisen aufgenommen.", photoBy: "Foto:", contact: "Eine Anmerkung, etwas hat sich geändert oder ein guter Tipp zum Teilen? Schreib uns gern:",
      lockTitle: "Dieser Tag gehört zum vollständigen Roadbook", lockTxt: "Schalte alle {n} Tage frei: Sehenswertes, Geheimtipp, unsere Lieblingsadressen und Übernachtungsplätze.", lockBuy: "Alle {n} Tage freischalten · {prix}", lockKey: "Ich habe schon einen Schlüssel"
    },
    nl: {
      varTease: "Een dag extra?",
      varHint: "Variant mogelijk ›",
      varTitle: "Variant", varTxt: "Een dag extra, of zin om van de gebaande paden af te gaan? Probeer deze variant:", varOf: "Variant van dag {j}", varBack: "Terug naar dag {j}",
      back: "Terug naar het overzicht", net: "Verbindingsstatus", map: "Kaart van de route", lang: "Taal",
      eyebrow: "Roadbook Léon se balade · {n} dagen", start: "📅 Vertrekdatum",
      hintNone: "Vul je vertrekdatum in: het roadbook opent dan meteen op de juiste dag.",
      hintToday: "Vandaag is het dag {t}. Goede reis!", hintOff: "De reis is nog niet begonnen (of al voorbij).",
      meta: "{n} dagen · ≈ {km} km · {g}", today: "Vandaag", abbr: "D", day: "Dag", dayOf: "Dag {j} van {n}",
      kmRoute: "≈ {km} km rijden", onSite: "Vandaag niet rijden",
      voir: "Bezienswaardig", pepite: "De verborgen parel", route: "Onderweg", adresses: "Onze adresjes", nuits: "Waar je vannacht slaapt",
      teste: "Getest door Léon", leon: "Met een knipoog", go: "📍 Erheen", verif: "⚠️ Controleer de info voor je gaat", night: "Nacht: ",
      done: "✓ Etappe gedaan (ongedaan maken)", todo: "Deze etappe heb ik gedaan!", sommaire: "Overzicht",
      photos: "{n} foto's · veeg ➜", photosAria: "Foto's van de etappe (veeg)", photoPrev: "Vorige foto", photoNext: "Volgende foto",
      avant: "Voor vertrek", offTitle: "📶 Geen bereik? Geen probleem.",
      off: "<p>Dit roadbook wordt op je telefoon bewaard. Zo heb je het bij de hand als een app:</p><p><strong>iPhone:</strong> knop Deel ⬆️ en dan ‘Zet op beginscherm’.<br><strong>Android:</strong> menu ⋮ en dan ‘App installeren’.</p><p class=\"hint\">Tip: open elke dag één keer voor vertrek, zodat ook de kaarten bewaard worden.</p>",
      foot: "© 2026 <a href=\"/\">Léon se balade</a> · Roadbook alleen voor de koper.<br>Kopiëren, delen of doorverkopen zonder toestemming verboden.<br>Alle foto's zijn van onszelf, genomen tijdens onze reizen.<br>Geen samenwerkingen: we hebben geen enkele band met de genoemde plekken (restaurants, bars, campings…) en kennen geen van de eigenaars persoonlijk. We waren er als gewone klanten en hebben zelf betaald. Geen betaalde reclame, geen tegenprestatie.<br><span class=\"small\">Kaarten © OpenStreetMap-bijdragers. Controleer de praktische info voor vertrek.</span>",
      independant: "Geen samenwerkingen: we waren er als gewone klanten en hebben zelf betaald.", photosOwn: "Alle foto's zijn van onszelf, genomen tijdens onze reizen.", photosMix: "Tenzij anders vermeld, zijn alle foto's van onszelf, genomen tijdens onze reizen.", photoBy: "Foto:", contact: "Een opmerking, iets dat veranderd is of een goed adres om te delen? Schrijf ons gerust:",
      lockTitle: "Deze dag hoort bij het volledige roadbook", lockTxt: "Ontgrendel alle {n} dagen voor de bezienswaardigheden, de parel, onze favoriete adressen en waar je slaapt.", lockBuy: "Alle {n} dagen ontgrendelen · {prix}", lockKey: "Ik heb al een sleutel"
    }
  };
  const BASE = window.ROADBOOK;
  if (!BASE) return; // roadbook protégé pas encore activé : acces.js affiche l'écran d'activation
  const dispo = BASE.langues || ["fr"];
  const wanted = localStorage.getItem("lsb-lang") || (navigator.language || "fr").slice(0, 2).toLowerCase();
  const lang = dispo.includes(wanted) ? wanted : "fr";
  // Superpose la traduction au contenu français : tableaux élément par élément, texte remplacé, le reste (positions, photos) gardé.
  const merge = (a, b) => {
    if (b === undefined || b === null) return a;
    if (Array.isArray(a)) return a.map((x, i) => merge(x, Array.isArray(b) ? b[i] : undefined));
    if (a && typeof a === "object") { const o = { ...a }; for (const k in b) o[k] = merge(a[k], b[k]); return o; }
    return b;
  };
  const go = () => {
    const tr = (window.ROADBOOK_I18N || {})[lang];
    start(tr ? merge(BASE, tr) : BASE, tr ? lang : "fr");
  };
  if (lang === "fr") go();
  else {
    const me = [...document.scripts].find(s => /data\.js/.test(s.src));
    const v = me ? (me.src.split("?")[1] || "") : "";
    const sc = document.createElement("script");
    sc.src = `${BASE.apercu ? "apercu" : "data"}-${lang}.js${v ? "?" + v : ""}`;
    sc.onload = go; sc.onerror = go;
    document.head.appendChild(sc);
  }

function start(R, LG) {
  const T = Object.assign({}, UI.fr, UI[LG]);
  const tr = (k, o = {}) => T[k].replace(/\{(\w+)\}/g, (_, x) => x === "N" ? " " : o[x]);
  const KEY = R.id;
  const store = JSON.parse(localStorage.getItem(KEY) || "{}");
  store.done = store.done || {};
  const save = () => localStorage.setItem(KEY, JSON.stringify(store));
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // Texte enrichi : sites, mails et téléphones deviennent cliquables.
  const rich = s => esc(s)
    .replace(/\b[\w.+-]+@[\w-]+(?:\.[\w-]+)+\b/g, m => `<a href="mailto:${m}">${m}</a>`)
    .replace(/(^|[\s(])((?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|fr|bzh|org|net|eu)(?:\/[^\s<)]*[^\s<).,;:!?])?)(?![\w@])/gi,
      (m, p, u) => `${p}<a href="https://${u}" target="_blank" rel="noopener">${u}</a>`)
    .replace(/(?:\+33[\s ]?[1-9]|\b0[1-9])(?:[\s .]?\d{2}){4}\b/g,
      m => `<a href="tel:${m.replace(/[^\d+]/g, "").replace(/^0/, "+33")}">${m}</a>`);
  const TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
  const ATTR = "© OpenStreetMap";

  // Jour en cours d'après la date de départ (1 à 7, sinon 0)
  function photosHtml(j) {
  const ph = j.photos || (j.photo ? [j.photo] : []);
  if (!ph.length) return "";
  // Photo empruntée (licence libre) : crédit obligatoire, avec l'auteur, la licence et la source
  const credit = c => c ? `<span class="credit">${tr("photoBy")} <a href="${esc(c.source)}" target="_blank" rel="noopener">${esc(c.auteur)}</a>, <a href="${esc(c.licenceUrl)}" target="_blank" rel="noopener">${esc(c.licence)}</a>, via Wikimedia Commons</span>` : "";
  const fig = p => `<figure class="day-photo"><img src="${esc(p.src)}" alt="${esc(p.legende || j.ville)}" loading="lazy">${p.legende || p.credit ? `<figcaption>${esc(p.legende || "")}${credit(p.credit)}</figcaption>` : ""}</figure>`;
  if (ph.length === 1) return fig(ph[0]);
  // Sur ordinateur, pas de glisser au doigt : deux flèches font défiler les photos.
  const [nb, glisser] = tr("photos", { n: ph.length }).split(" · ");
  return `<div class="day-photos-wrap"><div class="day-photos" aria-label="${tr("photosAria")}">${ph.map(fig).join("")}</div>
    <button type="button" class="ph-nav ph-prev" aria-label="${esc(T.photoPrev)}" hidden>‹</button><button type="button" class="ph-nav ph-next" aria-label="${esc(T.photoNext)}">›</button></div>
    <p class="day-photos-hint">${nb}<span class="ph-glisser"> · ${glisser}</span></p>`;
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
    $("meta").textContent = tr("meta", { n: R.jours.length, km: R.totalKm, g: R.gabarit });
    $("intro").textContent = R.intro;
    $("avant").innerHTML = R.avantDepart.map(t => `<li>${rich(t)}</li>`).join("");
    const enc = $("encore");
    if (enc) { enc.hidden = !R.encore; if (R.encore) { $("encoreTitre").textContent = R.encore.titre; $("encoreTxt").textContent = R.encore.txt; } }
    $("startDate").value = store.start || "";
    const t = todayIndex();
    $("startHint").textContent = store.start
      ? (t ? tr("hintToday", { t }) : tr("hintOff"))
      : tr("hintNone");
    $("segments").innerHTML = R.jours.map(j => `<i class="${j.j === t ? "now" : (store.done[j.j] || (t && j.j < t)) ? "past" : ""}"></i>`).join("");
    $("days").innerHTML = R.jours.map(j => `
      <li class="${j.j === t ? "today" : ""} ${store.done[j.j] ? "done" : ""}">
        <a href="#/jour/${j.j}">
          <span class="n">${T.abbr}${j.j}</span>
          <span><strong>${esc(j.ville)}${j.j === t ? '<span class="badge">${esc(T.today)}</span>' : ""}</strong>
          <small>${esc(j.theme)}${j.km ? " · " + j.km + " km" : ""}</small></span>
          <span class="chev">${j.verrou ? "🔒" : "›"}</span>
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

  function renderDay(n, vid) {
    // Une variante (R.variantes) s'affiche comme un jour, rattachée au jour j.jour.
    const V = vid !== undefined ? (R.variantes || []).find(x => x.id === vid) : null;
    if (vid !== undefined && !V) { location.hash = "#/"; return; }
    if (V) n = V.jour;
    const j = V || R.jours.find(x => x.j === n);
    if (!j) { location.hash = "#/"; return; }
    const variantes = V ? [] : (R.variantes || []).filter(x => x.jour === n);
    const t = todayIndex();
    const prev = R.jours.find(x => x.j === n - 1), next = R.jours.find(x => x.j === n + 1);
    const A = window.ROADBOOK_ACCES || {};
    const verrou = j.verrou ? `
      <section class="card verrou">
        <h2>🔒 ${esc(T.lockTitle)}</h2>
        <p>${esc(tr("lockTxt", { n: R.jours.length }))}</p>
        <a class="done-btn" href="${esc(A.achat || "/roadbooks.html")}">${esc(tr("lockBuy", { n: R.jours.length, prix: A.prix || "" }))}</a>
        <a class="verrou-cle" href="#/cle">${esc(T.lockKey)}</a>
      </section>` : "";
    $("day").innerHTML = `
      <section class="day-hero">
        <div id="dayMap" class="map"></div>
        <div class="hero-text">
          ${variantes.length ? `<div class="var-box"><p class="var-tease">${tr("varTease")}</p><button type="button" class="var-hint" id="varHint">🔀 ${esc(T.varHint)}</button></div>` : ""}
          <p class="eyebrow">${V ? "🔀 " + tr("varOf", { j: n }) : tr("dayOf", { j: j.j, n: R.jours.length }) + (j.j === t ? " · " + T.today : "")}</p>
          <h1>${esc(j.ville)}</h1>
          <p class="theme">${esc(j.theme)}</p>
          <p class="meta">${j.km ? tr("kmRoute", { km: j.km }) : T.onSite}</p>
        </div>
      </section>
      ${photosHtml(j)}
      ${j.verrou ? verrou : `
      <h2 class="section-title">${T.voir}</h2>
      <div class="spots">${j.voir.map((v, i) => `
        <article class="spot">
          <h3>${i + 1}. ${esc(v.nom)}</h3>
          <p>${rich(v.txt)}</p>
          ${v.pos ? `<a class="go" href="${gmaps(v.pos)}" target="_blank" rel="noopener">${T.go}</a>` : ""}
        </article>`).join("")}
      </div>

      ${j.pepite ? `<h2 class="section-title">${T.pepite}</h2>
      <div class="note pepite"><p>💎 ${rich(j.pepite)}</p></div>` : ""}

      ${j.route ? `<h2 class="section-title">${T.route}</h2>
      <div class="note route"><p>🚐 ${rich(j.route)}</p></div>` : ""}

      ${j.adresses ? `<h2 class="section-title">${T.adresses}</h2>
      <p class="independant">${esc(T.independant)}</p>
      <div class="spots">${j.adresses.map(ad => `
        <article class="spot adresse">
          <span class="type">${esc(ad.type)}</span>
          <h3>${esc(ad.nom)}</h3>
          <p>${rich(ad.txt)}</p>
          ${ad.pos ? `<a class="go" href="${gmaps(ad.pos)}" target="_blank" rel="noopener">${T.go}</a>` : ""}
        </article>`).join("")}
      </div>` : ""}

      ${(j.nuits || []).length ? `<h2 class="section-title">${T.nuits}</h2>
      <div class="spots">${j.nuits.map(nu => `
        <article class="spot nuit">
          <span class="type">${esc(nu.type)}</span>
          <h3>${esc(nu.nom)}</h3>
          <p>${rich(nu.txt)}</p>
          <div>${nu.verif ? `<span class="verif">${T.verif}</span> ` : ""}${nu.pos ? `<a class="go" href="${gmaps(nu.pos)}" target="_blank" rel="noopener">${T.go}</a>` : ""}</div>
        </article>`).join("")}
      </div>` : ""}

      ${j.teste ? `<div class="teste"><p><strong>🚐 ${T.teste}</strong>${rich(j.teste)}</p></div>` : ""}

      ${j.leon ? `<div class="leon"><span>😉</span><p><strong>${T.leon}</strong>${esc(j.leon)}</p></div>` : ""}

      ${V ? "" : `<button class="done-btn ${store.done[n] ? "is-done" : ""}" id="doneBtn">${store.done[n] ? T.done : tr("todo")}</button>`}`}

      ${variantes.map((v, i) => `<a class="card variante-lien"${i ? "" : ' id="varCard"'} href="#/variante/${esc(v.id)}">
        <span class="eyebrow">🔀 ${esc(T.varTitle)}</span>
        <p>${tr("varTxt")}</p>
        <strong>${esc(v.ville)} ›</strong><small>${esc(v.theme)}${v.km ? " · " + v.km + "\u00a0km" : ""}${v.verrou ? " · 🔒" : ""}</small>
      </a>`).join("")}

      ${V ? `<nav class="nav-days"><a href="#/jour/${n}">‹ ${esc(tr("varBack", { j: n }))}</a><a href="#/">${T.sommaire}</a></nav>` : `<nav class="nav-days">
        <a href="#/jour/${prev ? prev.j : ""}" class="${prev ? "" : "empty"}">‹ ${T.abbr}${prev ? prev.j : ""}</a>
        <a href="#/">${T.sommaire}</a>
        <a href="#/jour/${next ? next.j : ""}" class="${next ? "" : "empty"}">${T.abbr}${next ? next.j : ""} ›</a>
      </nav>`}`;

    document.querySelectorAll("#day .day-photos-wrap").forEach(w => {
      const g = w.querySelector(".day-photos"), prev = w.querySelector(".ph-prev"), next = w.querySelector(".ph-next");
      const pas = () => (g.querySelector(".day-photo") || g).offsetWidth + 10;
      const maj = () => { prev.hidden = g.scrollLeft < 5; next.hidden = g.scrollLeft + g.clientWidth > g.scrollWidth - 5; };
      prev.onclick = () => g.scrollBy({ left: -pas(), behavior: "smooth" });
      next.onclick = () => g.scrollBy({ left: pas(), behavior: "smooth" });
      g.addEventListener("scroll", maj, { passive: true }); maj();
    });
    if ($("varHint")) $("varHint").onclick = () => $("varCard").scrollIntoView({ behavior: "smooth", block: "center" });
    if ($("doneBtn")) $("doneBtn").onclick = () => { store.done[n] = !store.done[n]; save(); renderDay(n); };

    if (dayMap) dayMap.remove();
    dayMap = L.map("dayMap", { zoomControl: false, scrollWheelZoom: false });
    L.tileLayer(TILES, { maxZoom: 18, attribution: ATTR }).addTo(dayMap);
    const pts = [j.pos];
    L.polyline(j.trace, { color: "#b26f45", weight: 4, opacity: .9, dashArray: "1 8", lineCap: "round" }).addTo(dayMap);
    (j.voir || []).forEach((v, i) => { if (v.pos) { pts.push(v.pos); L.marker(v.pos, { icon: pin(i + 1, "spot-pin") }).bindPopup(esc(v.nom)).addTo(dayMap); } });
    (j.nuits || []).forEach(nu => { if (nu.pos) { pts.push(nu.pos); L.marker(nu.pos, { icon: pin("🌙", "night") }).bindPopup(tr("night") + esc(nu.nom)).addTo(dayMap); } });
    dayMap.fitBounds(L.latLngBounds(pts), { padding: [28, 28], maxZoom: 13 });
  }

  function route() {
    const m = location.hash.match(/^#\/jour\/(\d+)/), mv = location.hash.match(/^#\/variante\/([\w-]+)/);
    const isDay = !!(m || mv);
    $("home").hidden = isDay;
    $("day").hidden = !isDay;
    $("back").hidden = !isDay;
    const vr = mv && (R.variantes || []).find(x => x.id === mv[1]);
    const jr = m && R.jours.find(x => x.j === +m[1]);
    $("topTitle").textContent = mv ? `🔀 ${vr ? vr.ville : R.court}` : m ? `${T.day} ${m[1]} · ${jr ? jr.ville : R.court}` : R.court;
    if (mv) renderDay(0, mv[1]); else if (m) renderDay(+m[1]); else renderHome();
    window.scrollTo(0, 0);
  }

  // Textes fixes de la page et sélecteur de langue
  document.documentElement.lang = LG;
  const set = (id, k, html) => { const el = $(id); if (el) el[html ? "innerHTML" : "textContent"] = tr(k, { n: R.jours.length }); };
  set("eyebrow", "eyebrow"); set("startLabel", "start"); set("avantTitle", "avant"); set("offTitle", "offTitle");
  set("offBody", "off", 1); set("footText", "foot", 1);
  if ($("footText") && !$("footContact")) {
    const mail = ["leon.se.balade", "gmail.com"].join("@");
    $("footText").insertAdjacentHTML("beforebegin", `<p id="footContact" class="contact">${esc(T.contact)} <a href="mailto:${mail}">${mail}</a></p>`);
  }
  // Dès qu'une photo empruntée est créditée, la mention devient « Sauf mention contraire… »
  if (R.jours.concat(R.variantes || []).some(j => (j.photos || []).some(p => p.credit)) && $("footText")) $("footText").innerHTML = $("footText").innerHTML.replace(T.photosOwn, T.photosMix);
  $("back").setAttribute("aria-label", T.back); $("net").title = T.net; $("map").setAttribute("aria-label", T.map);
  const sel = $("lang");
  if (sel && dispo.length > 1) {
    sel.innerHTML = dispo.map(l => `<option value="${l}"${l === LG ? " selected" : ""}>${LANGS[l] || l.toUpperCase()}</option>`).join("");
    sel.setAttribute("aria-label", T.lang); sel.hidden = false;
    sel.onchange = () => { localStorage.setItem("lsb-lang", sel.value); location.reload(); };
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
}
})();
