/* © 2026 Léon se balade (leonsebalade.com) – tous droits réservés.
   Accès aux roadbooks vendus : sans cookie valide, le serveur refuse data.js et on affiche l'écran
   d'activation de la clé reçue à l'achat. Une fois activé, le roadbook marche aussi hors connexion. */
(() => {
  const A = window.ROADBOOK_ACCES;
  if (!A) return;
  const q = (document.querySelector('script[src*="data.js"]') || { src: "" }).src.split("?")[1];
  const v = q ? "?" + q : "";

  if (window.ROADBOOK) {
    // Déverrouillé : on garde aussi les traductions pour pouvoir changer de langue hors connexion.
    (window.ROADBOOK.langues || []).filter(l => l !== "fr").forEach(l => fetch(`data-${l}.js${v}`).catch(() => {}));
    return;
  }

  const TXT = {
    fr: { titre: "🔑 Active ton roadbook", intro: "Saisis la clé d'accès reçue par mail après ton achat. Elle fonctionne sur {n} appareils.",
      champ: "Ta clé d'accès", bouton: "Activer", attente: "Vérification…",
      ios: "📱 Sur iPhone ou iPad{N}: ajoute d'abord le roadbook à ton écran d'accueil (bouton Partager ⬆️ puis «{N}Sur l'écran d'accueil{N}»), puis active-le depuis l'icône. Une seule activation suffit ainsi.",
      achat: "Pas encore de clé{N}? Découvre le roadbook", aide: "Un souci{N}? Écris-nous{N}: ",
      invalide: "Cette clé n'est pas reconnue. Vérifie-la (le plus sûr, c'est de la copier-coller depuis le mail).",
      limite: "Cette clé est déjà activée sur {n} appareils. Écris-nous, on t'aidera à libérer une place.",
      fermee: "Les ventes de ce roadbook ne sont pas encore ouvertes.",
      reseau: "Pas de connexion{N}: l'activation demande du réseau, une seule fois. Réessaie dès que tu captes.", offert: "🎁 Le jour 1 est offert{N}!", offertTxt: "Parcours-le librement{N}: carte, visites, adresses et nuit. Les jours suivants t'attendent dans le roadbook complet.", debloquer: "Débloquer les {j} jours · {prix}", dejaCle: "Tu as déjà une clé{N}?" },
    en: { titre: "🔑 Activate your roadbook", intro: "Enter the access key you received by email after your purchase. It works on {n} devices.",
      champ: "Your access key", bouton: "Activate", attente: "Checking…",
      ios: "📱 On iPhone or iPad: first add the roadbook to your home screen (Share button ⬆️ then “Add to Home Screen”), then activate it from the icon. That way, one activation is enough.",
      achat: "No key yet? Discover the roadbook", aide: "Any problem? Write to us: ",
      invalide: "This key isn't recognised. Please check it (copying and pasting it from the email is safest).",
      limite: "This key is already activated on {n} devices. Write to us and we'll help you free up a slot.",
      fermee: "Sales of this roadbook haven't opened yet.",
      reseau: "No connection: activation needs the internet, just once. Try again as soon as you have signal.", offert: "🎁 Day 1 is on us!", offertTxt: "Explore it freely: map, sights, addresses and where to sleep. The following days are waiting for you in the full roadbook.", debloquer: "Unlock all {j} days · {prix}", dejaCle: "Already have a key?" },
    es: { titre: "🔑 Activa tu roadbook", intro: "Introduce la clave de acceso que recibiste por correo tras tu compra. Funciona en {n} dispositivos.",
      champ: "Tu clave de acceso", bouton: "Activar", attente: "Comprobando…",
      ios: "📱 En iPhone o iPad: añade primero el roadbook a tu pantalla de inicio (botón Compartir ⬆️ y luego «Añadir a pantalla de inicio») y actívalo desde el icono. Así basta con una sola activación.",
      achat: "¿Todavía no tienes clave? Descubre el roadbook", aide: "¿Algún problema? Escríbenos: ",
      invalide: "Esta clave no se reconoce. Compruébala (lo más seguro es copiarla y pegarla desde el correo).",
      limite: "Esta clave ya está activada en {n} dispositivos. Escríbenos y te ayudaremos a liberar un hueco.",
      fermee: "Las ventas de este roadbook aún no están abiertas.",
      reseau: "Sin conexión: la activación necesita internet, solo una vez. Vuelve a intentarlo en cuanto tengas cobertura.", offert: "🎁 ¡El día 1 es gratis!", offertTxt: "Recórrelo libremente: mapa, visitas, direcciones y dónde dormir. Los días siguientes te esperan en el roadbook completo.", debloquer: "Desbloquear los {j} días · {prix}", dejaCle: "¿Ya tienes una clave?" },
    de: { titre: "🔑 Roadbook aktivieren", intro: "Gib den Zugangsschlüssel ein, den du nach dem Kauf per E-Mail erhalten hast. Er funktioniert auf {n} Geräten.",
      champ: "Dein Zugangsschlüssel", bouton: "Aktivieren", attente: "Wird geprüft…",
      ios: "📱 Auf iPhone oder iPad: Füge das Roadbook zuerst zum Home-Bildschirm hinzu (Teilen ⬆️, dann „Zum Home-Bildschirm“) und aktiviere es dann über das Symbol. So reicht eine einzige Aktivierung.",
      achat: "Noch keinen Schlüssel? Entdecke das Roadbook", aide: "Ein Problem? Schreib uns: ",
      invalide: "Dieser Schlüssel wird nicht erkannt. Bitte prüfe ihn (am sichersten per Kopieren und Einfügen aus der E-Mail).",
      limite: "Dieser Schlüssel ist bereits auf {n} Geräten aktiviert. Schreib uns, wir helfen dir, einen Platz freizumachen.",
      fermee: "Der Verkauf dieses Roadbooks ist noch nicht eröffnet.",
      reseau: "Keine Verbindung: Die Aktivierung braucht einmalig Internet. Versuch es erneut, sobald du Empfang hast.", offert: "🎁 Tag 1 schenken wir dir!", offertTxt: "Entdecke ihn ganz frei: Karte, Sehenswertes, Adressen und Übernachtung. Die folgenden Tage warten im vollständigen Roadbook auf dich.", debloquer: "Alle {j} Tage freischalten · {prix}", dejaCle: "Du hast schon einen Schlüssel?" },
    nl: { titre: "🔑 Activeer je roadbook", intro: "Vul de toegangssleutel in die je na je aankoop per e-mail hebt ontvangen. Hij werkt op {n} apparaten.",
      champ: "Je toegangssleutel", bouton: "Activeren", attente: "Bezig met controleren…",
      ios: "📱 Op iPhone of iPad: zet het roadbook eerst op je beginscherm (deelknop ⬆️ en dan ‘Zet op beginscherm’) en activeer het daarna via het icoon. Zo is één activering genoeg.",
      achat: "Nog geen sleutel? Ontdek het roadbook", aide: "Een probleem? Schrijf ons: ",
      invalide: "Deze sleutel wordt niet herkend. Controleer hem (kopiëren en plakken uit de e-mail is het veiligst).",
      limite: "Deze sleutel is al op {n} apparaten geactiveerd. Schrijf ons, dan helpen we je een plek vrij te maken.",
      fermee: "De verkoop van dit roadbook is nog niet geopend.",
      reseau: "Geen verbinding: activeren heeft één keer internet nodig. Probeer het opnieuw zodra je bereik hebt.", offert: "🎁 Dag 1 krijg je van ons!", offertTxt: "Ontdek hem vrij: kaart, bezienswaardigheden, adressen en overnachten. De volgende dagen wachten op je in het volledige roadbook.", debloquer: "Alle {j} dagen ontgrendelen · {prix}", dejaCle: "Heb je al een sleutel?" }
  };
  const langues = A.langues || ["fr"];
  const voulue = localStorage.getItem("lsb-lang") || (navigator.language || "fr").slice(0, 2).toLowerCase();
  const T = TXT[langues.includes(voulue) && TXT[voulue] ? voulue : "fr"];
  const t = k => T[k].replace(/\{N\}/g, " ").replace(/\{n\}/g, A.appareils || 3).replace(/\{prix\}/g, A.prix || "").replace(/\{j\}/g, A.jours || 7);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const mail = ["leon.se.balade", "gmail.com"].join("@");
  const ios = /iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone;

  const formulaire = `
      <form id="accesForm" novalidate>
        <input id="accesCle" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${esc(t("champ"))}" aria-label="${esc(t("champ"))}" required>
        <button id="accesBtn" type="submit">${esc(t("bouton"))}</button>
      </form>
      <p id="accesMsg" class="acces-msg" role="alert" hidden></p>
      ${ios ? `<p class="hint">${esc(t("ios"))}</p>` : ""}`;
  const aide = `${esc(t("aide"))}<a href="mailto:${mail}">${mail}</a>`;
  const achat = esc(A.achat || "/roadbooks.html");
  let ecran;

  if (A.apercu) {
    // Aperçu gratuit : les jours offerts sont lisibles, l'encart d'achat et d'activation se place en haut de l'accueil.
    const charger = src => new Promise((ok, ko) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = ko; document.body.append(s); });
    // app.js (placé après ce script dans la page) s'est arrêté faute de données : on le relance une fois l'aperçu chargé.
    charger(`apercu.js${v}`).then(() => charger(document.querySelector('script[src*="app.js"]').src)).then(() => {
      ecran = document.createElement("section");
      ecran.className = "card acces offert";
      ecran.id = "accesBox";
      ecran.innerHTML = `
        <h2>${esc(t("offert"))}</h2>
        <p>${esc(t("offertTxt"))}</p>
        <a class="acces-achat" href="${achat}">${esc(t("debloquer"))}</a>
        <details><summary>${esc(t("dejaCle"))}</summary>${formulaire}</details>
        <p class="acces-aide">${aide}</p>`;
      const home = document.getElementById("home");
      (home.querySelector(".hero") || home.firstElementChild).after(ecran);
      const vers = () => {
        if (location.hash !== "#/cle") return;
        history.replaceState(null, "", location.pathname + location.search);
        dispatchEvent(new HashChangeEvent("hashchange"));
        setTimeout(() => { ecran.querySelector("details").open = true; ecran.scrollIntoView({ behavior: "smooth", block: "start" }); ecran.querySelector("#accesCle").focus(); }, 50);
      };
      addEventListener("hashchange", vers); vers();
      brancher();
    }).catch(() => {});
    return;
  }

  document.querySelectorAll("main").forEach(m => { m.hidden = true; });
  ecran = document.createElement("main");
  ecran.className = "view acces";
  ecran.innerHTML = `
    <section class="card">
      <h2>${esc(t("titre"))}</h2>
      <p>${esc(t("intro"))}</p>${formulaire}
    </section>
    <p class="acces-liens"><a href="${achat}">${esc(t("achat"))}</a><br>${aide}</p>`;
  const foot = document.querySelector("footer");
  foot ? foot.before(ecran) : document.body.append(ecran);
  brancher();

  function brancher() {
  const form = ecran.querySelector("#accesForm"), cle = ecran.querySelector("#accesCle"), btn = ecran.querySelector("#accesBtn"), msg = ecran.querySelector("#accesMsg");
  const dire = k => { msg.textContent = t(k); msg.hidden = false; };
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const valeur = cle.value.trim();
    if (!valeur) { cle.focus(); return; }
    btn.disabled = true; btn.textContent = t("attente"); msg.hidden = true;
    try {
      const r = await fetch("/api/roadbook/activer", {
        method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin",
        body: JSON.stringify({ roadbook: A.slug, cle: valeur })
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.ok) { location.reload(); return; }
      dire(["invalide", "limite", "fermee"].includes(d.erreur) ? d.erreur : "invalide");
    } catch (_) { dire("reseau"); }
    btn.disabled = false; btn.textContent = t("bouton");
  });
  }
})();
