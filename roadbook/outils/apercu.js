#!/usr/bin/env node
/* Fabrique la version « aperçu » publique d'un roadbook vendu : le ou les jours offerts en entier,
   les autres en vitrine (titre, thème, km, carte, une photo) avec un cadenas.
   Usage : node roadbook/outils/apercu.js <dossier_roadbook> [jours offerts, ex. 1 ou 1,2]
   Écrit apercu.js et apercu-xx.js à côté de data.js. À relancer après chaque modification du contenu. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = path.resolve(process.argv[2] || "");
const offerts = (process.argv[3] || "1").split(",").map(Number);
if (!fs.existsSync(path.join(dir, "data.js"))) { console.error("Usage : node apercu.js <dossier_roadbook> [1]"); process.exit(1); }

const charger = f => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx); return ctx.window; };
const entete = "/* © 2026 Léon se balade (leonsebalade.com) – tous droits réservés.\n   Aperçu public, fabriqué par roadbook/outils/apercu.js : NE PAS MODIFIER À LA MAIN. */\n";

const R = charger("data.js").ROADBOOK;
const vitrine = j => ({ j: j.j, ville: j.ville, theme: j.theme, km: j.km, pos: j.pos, trace: j.trace, photos: (j.photos || []).slice(0, 1), verrou: true });
// Les variantes (R.variantes) restent réservées au roadbook complet : seulement leur vitrine.
const vitrineV = v => ({ id: v.id, jour: v.jour, ville: v.ville, theme: v.theme, km: v.km, pos: v.pos, trace: v.trace, photos: (v.photos || []).slice(0, 1), verrou: true });
const A = { ...R, apercu: true, jours: R.jours.map(j => offerts.includes(j.j) ? j : vitrine(j)) };
if (R.variantes) A.variantes = R.variantes.map(vitrineV);
fs.writeFileSync(path.join(dir, "apercu.js"), entete + "window.ROADBOOK = " + JSON.stringify(A, null, 1) + ";\n");
let n = 1;

for (const l of (R.langues || []).filter(x => x !== "fr")) {
  const f = `data-${l}.js`;
  if (!fs.existsSync(path.join(dir, f))) continue;
  const T = charger(f).ROADBOOK_I18N[l];
  const jours = (T.jours || []).map((j, i) => offerts.includes(R.jours[i].j) ? j
    : { ville: j.ville, theme: j.theme, photos: (j.photos || []).slice(0, 1) });
  fs.writeFileSync(path.join(dir, `apercu-${l}.js`), entete +
    `window.ROADBOOK_I18N = window.ROADBOOK_I18N || {};\nwindow.ROADBOOK_I18N[${JSON.stringify(l)}] = ` + JSON.stringify({ ...T, jours,
      ...(T.variantes ? { variantes: T.variantes.map(v => ({ ville: v.ville, theme: v.theme, photos: (v.photos || []).slice(0, 1) })) } : {}) }, null, 1) + ";\n");
  n++;
}
console.log(`Aperçu fabriqué (${n} fichier(s)) : jour(s) offert(s) ${offerts.join(", ")}.`);
