// Vérifie qu'une traduction (data-xx.js) couvre bien tous les textes de data.js, avec la même structure.
// Usage : node roadbook/outils/verif-traduction.js roadbook/saint-malo-mont en
const fs = require("fs"), path = require("path"), vm = require("vm");
const [dir, lang] = process.argv.slice(2);
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(dir, "data.js"), "utf8"), ctx);
vm.runInNewContext(fs.readFileSync(path.join(dir, `data-${lang}.js`), "utf8"), ctx);
const base = ctx.window.ROADBOOK, tr = (ctx.window.ROADBOOK_I18N || {})[lang];
if (!tr) { console.error(`Aucune traduction « ${lang} » trouvée.`); process.exit(1); }
const SKIP = new Set(["id", "src", "j", "pos", "trace", "verif", "km", "totalKm", "langues", "credit"]);
const errs = [];
(function walk(a, b, p) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b)) return errs.push(`${p} : tableau attendu`);
    if (a.length !== b.length) errs.push(`${p} : ${a.length} éléments en français, ${b.length} traduits`);
    a.forEach((x, i) => walk(x, b[i], `${p}[${i}]`));
  } else if (a && typeof a === "object") {
    if (!b || typeof b !== "object") return errs.push(`${p} : objet attendu`);
    for (const k in b) if (!(k in a)) errs.push(`${p}.${k} : champ inconnu en français`);
    for (const k in a) if (!SKIP.has(k)) walk(a[k], b[k], `${p}.${k}`);
  } else if (typeof a === "string") {
    if (typeof b !== "string" || !b.trim()) errs.push(`${p} : texte manquant`);
  }
})(base, tr, lang);
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
console.log(`${lang} : traduction complète ✓`);
