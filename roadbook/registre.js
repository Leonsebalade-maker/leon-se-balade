/* Outil du registre des roadbooks Léon se balade (source unique : roadbook/registre.json).
 *
 *   node roadbook/registre.js verifier
 *       Contrôle le registre (références uniques, séries sans réemploi, fichiers présents)
 *       et met à jour tout seul ce qui se déduit des roadbooks : durée, kilomètres (data.js)
 *       et date de dernière modification (historique git).
 *
 *   node roadbook/registre.js prochaine departement 35
 *   node roadbook/registre.js prochaine deux-departements 44 35
 *   node roadbook/registre.js prochaine region BZH     |  pays IE  |  europe
 *       Donne la prochaine référence libre pour ce territoire, sans rien écrire.
 *
 *   node roadbook/registre.js ajouter fiche.json
 *       Inscrit un nouveau roadbook (statut « en préparation ») avec la prochaine lettre libre.
 *       fiche.json : { categorie, codes: [...], titre, departements, regions, pays, description, dossier, abreviation? }
 *       Puis : node roadbook/outils/icones/generer.js <REF>
 */
const fs = require("fs"), path = require("path"), { execSync } = require("child_process");
const RACINE = path.resolve(__dirname, "..");
const FICHIER = path.join(__dirname, "registre.json");
const STATUTS = ["en préparation", "publié", "archivé"];

const lire = () => JSON.parse(fs.readFileSync(FICHIER, "utf8"));
const ecrire = reg => fs.writeFileSync(FICHIER, JSON.stringify(reg, null, 2) + "\n");

// A, B, … Z, AA, AB, … (on ne revient jamais en arrière)
const lettreDe = n => { let s = ""; n++; while (n > 0) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); } return s; };
const rangDe = l => [...l].reduce((n, c) => n * 26 + (c.charCodeAt(0) - 64), 0) - 1;

/* Série = territoire qui partage une suite de lettres. 44 • 35 et 35 • 44 forment la même série. */
function serieDe(categorie, codes, abreviation) {
  const c = codes.map(x => String(x).trim().toUpperCase());
  switch (categorie) {
    case "departement": case "region": case "pays": return c[0];
    case "deux-departements": case "multi-regions": return [...c].sort().join("•");
    case "europe": return "EU";
    case "multi-departements": if (!abreviation) throw new Error("Trois départements ou plus : une abréviation géographique est nécessaire (à valider avec Pat)."); return abreviation.toUpperCase();
    default: throw new Error(`Catégorie inconnue : ${categorie}. Nouvelle catégorie : la faire valider par Pat.`);
  }
}
const codeAffiche = (categorie, codes, abreviation) =>
  categorie === "europe" ? "EU" : categorie === "multi-departements" ? abreviation.toUpperCase() : codes.map(x => String(x).toUpperCase()).join("•");
const refDe = (code, lettre) => /^[\d•]+$/.test(code) && !code.includes("•") ? code + lettre : `${code.replace(/•/g, " • ")} ${lettre}`;

function prochaine(reg, serie) {
  const pris = reg.roadbooks.filter(r => r.serie === serie).map(r => rangDe(r.lettre)); // archivés compris : jamais réutilisés
  return lettreDe(pris.length ? Math.max(...pris) + 1 : 0);
}

function verifier({ ecrireMaj = true } = {}) {
  const reg = lire(), err = [], maj = [];
  const vus = new Set();
  for (const r of reg.roadbooks) {
    if (vus.has(r.ref)) err.push(`Référence en double : ${r.ref}`); vus.add(r.ref);
    if (refDe(r.code, r.lettre) !== r.ref) err.push(`${r.ref} : la référence ne correspond pas à code + lettre (${refDe(r.code, r.lettre)})`);
    if (!STATUTS.includes(r.statut)) err.push(`${r.ref} : statut inconnu « ${r.statut} »`);
    for (const k of ["titre", "description", "dossier", "url", "icone", "cree"]) if (!r[k]) err.push(`${r.ref} : champ « ${k} » manquant`);
    if (r.dossier && !fs.existsSync(path.join(RACINE, r.dossier))) err.push(`${r.ref} : dossier introuvable ${r.dossier}`);
    if (r.icone && !fs.existsSync(path.join(RACINE, r.icone))) err.push(`${r.ref} : icône introuvable ${r.icone} (lancer le générateur)`);
    if (r.image && !fs.existsSync(path.join(RACINE, r.image))) err.push(`${r.ref} : image introuvable ${r.image}`);
    // Ce qui se déduit du roadbook lui-même (pas de double saisie)
    const data = r.dossier && path.join(RACINE, r.dossier, "data.js");
    if (data && fs.existsSync(data)) {
      const t = fs.readFileSync(data, "utf8");
      const km = +(t.match(/totalKm:\s*(\d+)/) || [])[1], jours = (t.match(/^\s*j:\s*\d+/gm) || []).length;
      if (km && r.km !== km) { maj.push(`${r.ref} : km ${r.km} → ${km}`); r.km = km; }
      const duree = jours ? `${jours} jours` : r.duree;
      if (duree !== r.duree) { maj.push(`${r.ref} : durée ${r.duree} → ${duree}`); r.duree = duree; }
    }
    try {
      const d = execSync(`git log -1 --format=%ad --date=short -- "${r.dossier}"`, { cwd: RACINE }).toString().trim();
      if (d && d !== r.modifie) { maj.push(`${r.ref} : modifié le ${d}`); r.modifie = d; }
    } catch (e) { /* hors dépôt git : on garde la date */ }
  }
  // Séries : lettres uniques dans chaque série
  const parSerie = {};
  for (const r of reg.roadbooks) (parSerie[r.serie] = parSerie[r.serie] || []).push(r.lettre);
  for (const [s, l] of Object.entries(parSerie)) if (new Set(l).size !== l.length) err.push(`Série ${s} : lettre attribuée deux fois`);
  if (maj.length && ecrireMaj && !err.length) ecrire(reg);
  return { reg, err, maj };
}

module.exports = { lire, serieDe, prochaine, refDe, lettreDe, rangDe, verifier };

if (require.main === module) {
  const [cmd, ...a] = process.argv.slice(2);
  if (cmd === "verifier") {
    const { reg, err, maj } = verifier();
    maj.forEach(m => console.log("mis à jour :", m));
    if (err.length) { console.error(err.join("\n")); process.exit(1); }
    const pub = reg.roadbooks.filter(r => r.statut === "publié").length;
    console.log(`Registre OK : ${reg.roadbooks.length} roadbook(s), dont ${pub} publié(s), aucune référence en double.`);
  } else if (cmd === "prochaine") {
    const [categorie, ...codes] = a; const reg = lire();
    const ab = categorie === "multi-departements" ? codes.shift() : undefined;
    const serie = serieDe(categorie, codes.length ? codes : ["EU"], ab);
    const code = codeAffiche(categorie, codes, ab);
    console.log(refDe(code, prochaine(reg, serie)));
  } else if (cmd === "ajouter") {
    const fiche = JSON.parse(fs.readFileSync(a[0], "utf8")); const reg = lire();
    const serie = serieDe(fiche.categorie, fiche.codes || [], fiche.abreviation);
    const lettre = prochaine(reg, serie), code = codeAffiche(fiche.categorie, fiche.codes || [], fiche.abreviation);
    const ref = refDe(code, lettre), dossier = fiche.dossier.replace(/\/$/, "");
    const r = {
      ref, code, lettre, serie, categorie: fiche.categorie, titre: fiche.titre,
      departements: fiche.departements || [], regions: fiche.regions || [], pays: fiche.pays || ["FR"],
      description: fiche.description, duree: fiche.duree || null, km: fiche.km || null,
      cree: new Date().toISOString().slice(0, 10), modifie: new Date().toISOString().slice(0, 10),
      dossier, url: `https://leonsebalade.com/${dossier}/`, icone: `${dossier}/icons/icone.svg`,
      image: fiche.image || null, statut: "en préparation", note: fiche.note || ""
    };
    reg.roadbooks.push(r); ecrire(reg);
    console.log(`Inscrit : ${ref} (${r.titre}). Générer l'icône : node roadbook/outils/icones/generer.js "${ref}"`);
  } else {
    console.log(fs.readFileSync(__filename, "utf8").split("*/")[0]);
  }
}
