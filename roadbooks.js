/* Catalogue public des roadbooks : tout vient de roadbook/registre.json (source unique).
   Seuls les roadbooks au statut « publié » s'affichent ; « en préparation » et « archivé » restent cachés. */
(async () => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sansAccent = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const NB = " ";

  let reg, T;
  try {
    [reg, T] = await Promise.all(["roadbook/registre.json", "roadbook/territoires.json"].map(u => fetch(u, { cache: "no-cache" }).then(r => r.json())));
  } catch (e) { $("catalogue").innerHTML = "<p>Le catalogue n'a pas pu être chargé. Réessayez dans un instant.</p>"; return; }

  // Lexique : abréviations des régions et des pays (données de référence, aucun roadbook)
  const dl = o => Object.entries(o).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
  $("lex-regions").innerHTML = dl(T.regions);
  $("lex-pays").innerHTML = dl({ ...T.pays, EU: "Plusieurs pays européens" });

  const liste = reg.roadbooks.filter(r => r.statut === "publié");
  const dep = c => `${T.departements[c] || c} (${c})`;
  const enum_ = a => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " et " + a[a.length - 1];
  const territoire = r => {
    if (r.departements?.length && /departement/.test(r.categorie)) return enum_(r.departements.map(dep));
    if (r.regions?.length && /region/.test(r.categorie)) return enum_(r.regions.map(c => T.regions[c] || c));
    return enum_((r.pays || []).map(c => T.pays[c] || c));
  };
  const lien = r => `${r.dossier}/`;
  const icone = r => r.icone;
  const fiche = r => ({ r, terr: territoire(r), cle: sansAccent([r.ref, r.code, r.titre, r.description, territoire(r), (r.regions || []).map(c => T.regions[c]).join(" "), (r.pays || []).map(c => T.pays[c]).join(" ")].join(" ")) });
  const toutes = liste.map(fiche).sort((a, b) =>
    (a.r.pays[0] || "").localeCompare(b.r.pays[0] || "") || (T.regions[a.r.regions[0]] || "").localeCompare(T.regions[b.r.regions[0]] || "") || a.r.ref.localeCompare(b.r.ref));

  // Filtres : uniquement les valeurs réellement présentes dans le catalogue
  const remplir = (sel, valeurs, nom) => {
    [...new Set(valeurs)].sort((a, b) => nom(a).localeCompare(nom(b))).forEach(v => sel.insertAdjacentHTML("beforeend", `<option value="${esc(v)}">${esc(nom(v))}</option>`));
  };
  remplir($("f-pays"), liste.flatMap(r => r.pays || []), c => T.pays[c] || c);
  remplir($("f-region"), liste.flatMap(r => r.regions || []), c => T.regions[c] || c);
  remplir($("f-dep"), liste.flatMap(r => r.departements || []), dep);
  remplir($("f-ref"), liste.map(r => r.ref), x => x);
  if (liste.length > 1) $("filtres").hidden = false;

  const carte = ({ r, terr }) => `
    <article class="rbc-carte">
      <div class="rbc-carte-haut">
        <a class="rbc-icone" href="${esc(lien(r))}"><img src="${esc(icone(r))}" alt="Icône du roadbook ${esc(r.ref)}" width="120" height="120" loading="lazy"></a>
        <div class="rbc-carte-texte">
          <p class="rbc-ref">Réf. ${esc(r.ref)}</p>
          <h3><a href="${esc(lien(r))}">${esc(r.titre)}</a></h3>
          <p class="rbc-terr">📍 ${esc(terr)}</p>
          <p class="rbc-desc">${esc(r.description)}</p>
        </div>
        <div class="rbc-carte-infos">
          ${r.duree ? `<p>🗓️ ${esc(r.duree)}</p>` : ""}
          ${r.km ? `<p>🛣️ ≈${NB}${esc(r.km)}${NB}km</p>` : ""}
          <a class="rbc-bouton" href="${esc(lien(r))}">Accéder au roadbook <span aria-hidden="true">›</span></a>
        </div>
      </div>
      ${r.image ? `<img class="rbc-photo" src="${esc(r.image)}" alt="" loading="lazy">` : ""}
    </article>`;

  function afficher() {
    const q = sansAccent($("f-texte").value.trim()), p = $("f-pays").value, g = $("f-region").value, d = $("f-dep").value, x = $("f-ref").value;
    const vues = toutes.filter(({ r, cle }) =>
      (!q || q.split(/\s+/).every(m => cle.includes(m))) && (!p || r.pays.includes(p)) && (!g || r.regions.includes(g)) &&
      (!d || r.departements.includes(d)) && (!x || r.ref === x));
    $("compte").textContent = `(${vues.length} roadbook${vues.length > 1 ? "s" : ""})`;
    if (!vues.length) { $("catalogue").innerHTML = `<p class="rbc-vide">${liste.length ? "Aucun roadbook ne correspond à cette recherche." : "Aucun roadbook n'est disponible pour le moment."}</p>`; return; }
    // Regroupement par zone géographique dès que la collection grandit
    if (vues.length > 4) {
      const groupes = {};
      vues.forEach(v => { const z = `${T.pays[v.r.pays[0]] || v.r.pays[0]} · ${T.regions[v.r.regions[0]] || ""}`; (groupes[z] = groupes[z] || []).push(v); });
      $("catalogue").innerHTML = Object.entries(groupes).map(([z, l]) => `<h3 class="rbc-zone">${esc(z)}</h3><div class="rbc-grille">${l.map(carte).join("")}</div>`).join("");
    } else $("catalogue").innerHTML = `<div class="rbc-grille">${vues.map(carte).join("")}</div>`;
  }
  ["f-texte", "f-pays", "f-region", "f-dep", "f-ref"].forEach(id => $(id).addEventListener("input", afficher));
  $("filtres").addEventListener("reset", () => setTimeout(afficher));
  $("filtres").addEventListener("submit", e => e.preventDefault());
  afficher();

  // Répertoire des correspondances (mêmes données, sans double saisie)
  $("rep-corps").innerHTML = [...toutes].sort((a, b) => a.r.ref.localeCompare(b.r.ref, "fr", { numeric: true })).map(({ r, terr }) => `
    <tr>
      <td><img src="${esc(icone(r))}" alt="" width="48" height="48" loading="lazy"></td>
      <td><strong>${esc(r.ref)}</strong></td>
      <td>${esc(r.titre)}</td>
      <td>${esc(terr)}</td>
      <td class="rbc-duree">${esc(r.duree || "")}</td>
      <td><a href="${esc(lien(r))}" aria-label="Ouvrir le roadbook ${esc(r.ref)}">↗</a></td>
    </tr>`).join("");

  // Sur téléphone, les deux encarts s'ouvrent à la demande
  if (matchMedia("(max-width: 700px)").matches) ["lexique", "repertoire"].forEach(id => $(id).open = false);
})();
