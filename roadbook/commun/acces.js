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
      reseau: "Pas de connexion{N}: l'activation demande du réseau, une seule fois. Réessaie dès que tu captes." },
    en: { titre: "🔑 Activate your roadbook", intro: "Enter the access key you received by email after your purchase. It works on {n} devices.",
      champ: "Your access key", bouton: "Activate", attente: "Checking…",
      ios: "📱 On iPhone or iPad: first add the roadbook to your home screen (Share button ⬆️ then “Add to Home Screen”), then activate it from the icon. That way, one activation is enough.",
      achat: "No key yet? Discover the roadbook", aide: "Any problem? Write to us: ",
      invalide: "This key isn't recognised. Please check it (copying and pasting it from the email is safest).",
      limite: "This key is already activated on {n} devices. Write to us and we'll help you free up a slot.",
      fermee: "Sales of this roadbook haven't opened yet.",
      reseau: "No connection: activation needs the internet, just once. Try again as soon as you have signal." },
    es: { titre: "🔑 Activa tu roadbook", intro: "Introduce la clave de acceso que recibiste por correo tras tu compra. Funciona en {n} dispositivos.",
      champ: "Tu clave de acceso", bouton: "Activar", attente: "Comprobando…",
      ios: "📱 En iPhone o iPad: añade primero el roadbook a tu pantalla de inicio (botón Compartir ⬆️ y luego «Añadir a pantalla de inicio») y actívalo desde el icono. Así basta con una sola activación.",
      achat: "¿Todavía no tienes clave? Descubre el roadbook", aide: "¿Algún problema? Escríbenos: ",
      invalide: "Esta clave no se reconoce. Compruébala (lo más seguro es copiarla y pegarla desde el correo).",
      limite: "Esta clave ya está activada en {n} dispositivos. Escríbenos y te ayudaremos a liberar un hueco.",
      fermee: "Las ventas de este roadbook aún no están abiertas.",
      reseau: "Sin conexión: la activación necesita internet, solo una vez. Vuelve a intentarlo en cuanto tengas cobertura." },
    de: { titre: "🔑 Roadbook aktivieren", intro: "Gib den Zugangsschlüssel ein, den du nach dem Kauf per E-Mail erhalten hast. Er funktioniert auf {n} Geräten.",
      champ: "Dein Zugangsschlüssel", bouton: "Aktivieren", attente: "Wird geprüft…",
      ios: "📱 Auf iPhone oder iPad: Füge das Roadbook zuerst zum Home-Bildschirm hinzu (Teilen ⬆️, dann „Zum Home-Bildschirm“) und aktiviere es dann über das Symbol. So reicht eine einzige Aktivierung.",
      achat: "Noch keinen Schlüssel? Entdecke das Roadbook", aide: "Ein Problem? Schreib uns: ",
      invalide: "Dieser Schlüssel wird nicht erkannt. Bitte prüfe ihn (am sichersten per Kopieren und Einfügen aus der E-Mail).",
      limite: "Dieser Schlüssel ist bereits auf {n} Geräten aktiviert. Schreib uns, wir helfen dir, einen Platz freizumachen.",
      fermee: "Der Verkauf dieses Roadbooks ist noch nicht eröffnet.",
      reseau: "Keine Verbindung: Die Aktivierung braucht einmalig Internet. Versuch es erneut, sobald du Empfang hast." },
    nl: { titre: "🔑 Activeer je roadbook", intro: "Vul de toegangssleutel in die je na je aankoop per e-mail hebt ontvangen. Hij werkt op {n} apparaten.",
      champ: "Je toegangssleutel", bouton: "Activeren", attente: "Bezig met controleren…",
      ios: "📱 Op iPhone of iPad: zet het roadbook eerst op je beginscherm (deelknop ⬆️ en dan ‘Zet op beginscherm’) en activeer het daarna via het icoon. Zo is één activering genoeg.",
      achat: "Nog geen sleutel? Ontdek het roadbook", aide: "Een probleem? Schrijf ons: ",
      invalide: "Deze sleutel wordt niet herkend. Controleer hem (kopiëren en plakken uit de e-mail is het veiligst).",
      limite: "Deze sleutel is al op {n} apparaten geactiveerd. Schrijf ons, dan helpen we je een plek vrij te maken.",
      fermee: "De verkoop van dit roadbook is nog niet geopend.",
      reseau: "Geen verbinding: activeren heeft één keer internet nodig. Probeer het opnieuw zodra je bereik hebt." }
  };
  const langues = A.langues || ["fr"];
  const voulue = localStorage.getItem("lsb-lang") || (navigator.language || "fr").slice(0, 2).toLowerCase();
  const T = TXT[langues.includes(voulue) && TXT[voulue] ? voulue : "fr"];
  const t = k => T[k].replace(/\{N\}/g, " ").replace(/\{n\}/g, A.appareils || 3);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const mail = ["leon.se.balade", "gmail.com"].join("@");
  const ios = /iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone;

  document.querySelectorAll("main").forEach(m => { m.hidden = true; });
  const ecran = document.createElement("main");
  ecran.className = "view acces";
  ecran.innerHTML = `
    <section class="card">
      <h2>${esc(t("titre"))}</h2>
      <p>${esc(t("intro"))}</p>
      <form id="accesForm" novalidate>
        <input id="accesCle" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${esc(t("champ"))}" aria-label="${esc(t("champ"))}" required>
        <button id="accesBtn" type="submit">${esc(t("bouton"))}</button>
      </form>
      <p id="accesMsg" class="acces-msg" role="alert" hidden></p>
      ${ios ? `<p class="hint">${esc(t("ios"))}</p>` : ""}
    </section>
    <p class="acces-liens"><a href="${esc(A.achat || "/roadbooks.html")}">${esc(t("achat"))}</a><br>${esc(t("aide"))}<a href="mailto:${mail}">${mail}</a></p>`;
  const foot = document.querySelector("footer");
  foot ? foot.before(ecran) : document.body.append(ecran);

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
})();
