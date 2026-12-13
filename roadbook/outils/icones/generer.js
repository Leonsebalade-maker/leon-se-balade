/* Générateur des icônes officielles des roadbooks Léon se balade.
 *
 * C'est le MODÈLE GRAPHIQUE MAÎTRE : toutes les icônes sortent de ce fichier,
 * sans IA générative. Les textes sont convertis en tracés vectoriels, donc les SVG
 * produits ne dépendent d'aucune police installée.
 *
 * Usage (depuis la racine du dépôt) :
 *   npm --prefix roadbook/outils/icones install          (une seule fois par machine)
 *   node roadbook/outils/icones/generer.js                (toutes les icônes du registre)
 *   node roadbook/outils/icones/generer.js 35A            (une seule référence)
 *   node roadbook/outils/icones/generer.js --essai "44 • 35" B /chemin/dossier   (essai hors registre)
 */
const fs = require("fs"), path = require("path");
const opentype = require("opentype.js");

const RACINE = path.resolve(__dirname, "../../..");
const POL = n => opentype.loadSync(path.join(__dirname, "polices", n));
const F = { code: POL("PlayfairDisplay-ExtraBold.ttf"), lettre: POL("PlayfairDisplay-SemiBoldItalic.ttf"), mention: POL("DMSans-SemiBold.ttf") };

// Charte : couleurs officielles
const C = { olive: "#59634c", oliveClair: "#636d55", oliveFonce: "#4d5641", ombre: "#262b20", creme: "#f7f3e9", terra: "#b26f45" };

/* ---------- Mesure et tracé des textes ---------- */
function trace(font, txt, size, x = 0, y = 0, tracking = 0) {
  if (!tracking) { const p = font.getPath(txt, x, y, size, { kerning: true }); return { d: p.toPathData(2), bb: p.getBoundingBox() }; }
  let d = "", cx = x, bb = { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity };
  for (const ch of txt) {
    const p = font.getPath(ch, cx, y, size); d += p.toPathData(2);
    const b = p.getBoundingBox(); if (b.x2 > b.x1) { bb.x1 = Math.min(bb.x1, b.x1); bb.y1 = Math.min(bb.y1, b.y1); bb.x2 = Math.max(bb.x2, b.x2); bb.y2 = Math.max(bb.y2, b.y2); }
    cx += font.getAdvanceWidth(ch, size) + tracking * size;
  }
  return { d, bb };
}


/* Chiffres alignés (« .lf ») de Playfair, comme sur la maquette : aucun chiffre ne descend sous la ligne. */
function traceCode(txt, size, x = 0, y = 0, f0 = F.code) {
  const u = size / f0.unitsPerEm;
  let d = "", cx = x, bb = { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity };
  for (const ch of txt) {
    let g = f0.charToGlyph(ch);
    if (/\d/.test(ch)) { for (let i = 0; i < f0.glyphs.length; i++) { const h = f0.glyphs.get(i); if (h.name === g.name + ".lf") { g = h; break; } } }
    const p = g.getPath(cx, y, size); d += p.toPathData(2);
    const b = p.getBoundingBox(); if (b.x2 > b.x1) { bb.x1 = Math.min(bb.x1, b.x1); bb.y1 = Math.min(bb.y1, b.y1); bb.x2 = Math.max(bb.x2, b.x2); bb.y2 = Math.max(bb.y2, b.y2); }
    cx += g.advanceWidth * u;
  }
  return { d, bb };
}

/* Bloc « code + lettre encerclée », construit à l'échelle 100 (ligne de base y = 0).
   La lettre, capitale en Playfair italique, est placée dans un cercle fin, en haut à droite, comme un exposant.
   Diamètre du cercle ≈ moitié de la hauteur des chiffres (rc = rapport diamètre / hauteur). */
function bloc(code, lettre, rc = 0.5) {
  const S = 100;
  const parts = code.split("•").map(s => s.trim()).filter(Boolean);
  const hRef = traceCode("H", S).bb, hc = hRef.y2 - hRef.y1;
  let x = 0, d = "", points = [];
  parts.forEach((p, i) => {
    if (i) { const r = 0.075 * S, gap = 0.07 * S; x += gap + r; points.push({ cx: x, cy: -hc / 2, r }); x += r + gap; }
    const t = traceCode(p, S, 0, 0), t2 = traceCode(p, S, x - t.bb.x1, 0);
    d += t2.d; x = t2.bb.x2;
  });
  // Cercle (ou pastille arrondie pour AA, AB…) et lettre capitale centrée dedans
  const D = rc * hc, trait = 0.04 * hc;
  const lt = traceCode(lettre, 100, 0, 0, F.lettre), lH = lt.bb.y2 - lt.bb.y1, taille = (0.6 * D) / lH * 100;
  const l0 = traceCode(lettre, taille, 0, 0, F.lettre), lw = l0.bb.x2 - l0.bb.x1;
  const W = Math.max(D, lw + 0.45 * D), gapC = 0.05 * hc;
  const cx0 = x + gapC, cy0 = -hc - 0.04 * hc; // coin haut gauche : aligné sur le haut des chiffres
  const centre = { x: cx0 + W / 2, y: cy0 + D / 2 };
  const L = traceCode(lettre, taille, centre.x - lw / 2 - l0.bb.x1, centre.y + (l0.bb.y2 - l0.bb.y1) / 2 - l0.bb.y2, F.lettre);
  const cercle = { x: cx0 + trait / 2, y: cy0 + trait / 2, w: W - trait, h: D - trait, r: (D - trait) / 2, trait };
  const bb = { x1: 0, y1: cy0, x2: cx0 + W, y2: 0 };
  return { d, points, L: L.d, cercle, bb, hc };
}
const dessinBloc = (b, rempl) => `<path d="${b.d}"/>${b.points.map(p => `<circle cx="${f(p.cx)}" cy="${f(p.cy)}" r="${f(p.r)}"/>`).join("")}` +
  `<rect x="${f(b.cercle.x)}" y="${f(b.cercle.y)}" width="${f(b.cercle.w)}" height="${f(b.cercle.h)}" rx="${f(b.cercle.r)}" fill="none" stroke="${rempl}" stroke-width="${f(b.cercle.trait)}"/>` +
  `<path d="${b.L}"/>`;

/* ---------- Icône complète (1024 × 1024, fond plein, sans coins arrondis) ----------
   Référence + lettre encerclée, trait terracotta, ROADBOOK. Léger relief (ombre portée douce). */
function svgComplet(code, lettre) {
  const b = bloc(code, lettre);
  const W = b.bb.x2 - b.bb.x1;
  const k = Math.min(800 / W, 340 / b.hc);
  const tx = 512 - (b.bb.x1 + W / 2) * k, base = 400 + b.hc * k / 2; // chiffres centrés vers y = 395
  const T = 104, tr = 0.06;
  const m0 = trace(F.mention, "ROADBOOK", T, 0, 0, tr), ms = Math.min(T, T * 660 / (m0.bb.x2 - m0.bb.x1));
  const m1 = trace(F.mention, "ROADBOOK", ms, 0, 0, tr);
  const mention = trace(F.mention, "ROADBOOK", ms, 512 - (m1.bb.x2 - m1.bb.x1) / 2 - m1.bb.x1, 822, tr).d;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
<title>Roadbook ${esc(code)}${esc(lettre)} – Léon se balade</title>
<defs>
  <radialGradient id="fond" cx="38%" cy="28%" r="90%"><stop offset="0" stop-color="${C.oliveClair}"/><stop offset=".55" stop-color="${C.olive}"/><stop offset="1" stop-color="${C.oliveFonce}"/></radialGradient>
  <linearGradient id="reflet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset=".6" stop-color="${C.creme}"/><stop offset="1" stop-color="#ebe3d0"/></linearGradient>
  <filter id="relief" x="-10%" y="-10%" width="120%" height="130%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="f"/><feOffset in="f" dx="3" dy="7" result="o"/>
    <feFlood flood-color="${C.ombre}" flood-opacity=".55"/><feComposite in2="o" operator="in" result="ombre"/>
    <feMerge><feMergeNode in="ombre"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<rect width="1024" height="1024" fill="url(#fond)"/>
<g filter="url(#relief)">
  <g transform="translate(${f(tx)},${f(base)}) scale(${f(k)})" fill="url(#reflet)">${dessinBloc(b, C.creme)}</g>
  <rect x="282" y="626" width="460" height="26" rx="13" fill="${C.terra}"/>
  <path d="${mention}" fill="url(#reflet)"/>
</g>
</svg>
`;
}

/* ---------- Version réduite pour les favicons (16 à 48 px) : la référence seule, en grand ---------- */
function svgMini(code, lettre) {
  const b = bloc(code, lettre, 0.62);
  const W = b.bb.x2 - b.bb.x1, H = b.bb.y2 - b.bb.y1;
  const k = Math.min(920 / W, 620 / H);
  const tx = 512 - (b.bb.x1 + W / 2) * k, ty = 512 - (b.bb.y1 + H / 2) * k;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
<rect width="1024" height="1024" fill="${C.olive}"/>
<g transform="translate(${f(tx)},${f(ty)}) scale(${f(k)})" fill="${C.creme}">${dessinBloc(b, C.creme)}</g>
</svg>
`;
}

const f = n => Math.round(n * 100) / 100;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- Export PNG / ICO ---------- */
async function exporter(code, lettre, dossier) {
  fs.mkdirSync(dossier, { recursive: true });
  const complet = svgComplet(code, lettre), mini = svgMini(code, lettre);
  fs.writeFileSync(path.join(dossier, "icone.svg"), complet);
  fs.writeFileSync(path.join(dossier, "favicon.svg"), mini);
  const { chromium } = require(require.resolve("playwright", { paths: [process.cwd(), "/usr/lib/node_modules", "/usr/local/lib/node_modules"] }));
  const nav = await chromium.launch();
  const page = await nav.newPage();
  const rendre = async (svg, taille, nom) => {
    await page.setViewportSize({ width: taille, height: taille });
    await page.setContent(`<html><body style="margin:0"><img id="i" style="display:block;width:${taille}px;height:${taille}px" src="data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}"></body></html>`);
    await page.waitForFunction(() => document.getElementById("i").complete);
    await page.screenshot({ path: path.join(dossier, nom), clip: { x: 0, y: 0, width: taille, height: taille } });
  };
  await rendre(complet, 1024, "icon-1024.png");
  await rendre(complet, 512, "icon-512.png");
  await rendre(complet, 192, "icon-192.png");
  await rendre(complet, 180, "apple-touch-icon.png");
  // Android (icônes « maskable ») : tout le dessin dans la zone sûre centrale (80 %), fond olive plein autour
  const masque = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024"><rect width="1024" height="1024" fill="${C.olive}"/><image href="data:image/svg+xml;base64,${Buffer.from(complet).toString("base64")}" x="122" y="122" width="780" height="780"/></svg>`;
  await rendre(masque, 512, "icon-maskable-512.png");
  for (const t of [16, 32, 48]) await rendre(mini, t, `favicon-${t}.png`);
  await nav.close();
  ico(dossier, [16, 32, 48]);
  for (const t of [16, 48]) fs.unlinkSync(path.join(dossier, `favicon-${t}.png`));
}

/* favicon.ico (16, 32 et 48 px dans un seul fichier, PNG intégrés) */
function ico(dossier, tailles) {
  const imgs = tailles.map(t => fs.readFileSync(path.join(dossier, `favicon-${t}.png`)));
  const tete = Buffer.alloc(6 + 16 * imgs.length); tete.writeUInt16LE(0, 0); tete.writeUInt16LE(1, 2); tete.writeUInt16LE(imgs.length, 4);
  let pos = tete.length;
  imgs.forEach((b, i) => {
    const o = 6 + 16 * i, t = tailles[i];
    tete.writeUInt8(t, o); tete.writeUInt8(t, o + 1); tete.writeUInt16LE(1, o + 4); tete.writeUInt16LE(32, o + 6);
    tete.writeUInt32LE(b.length, o + 8); tete.writeUInt32LE(pos, o + 12); pos += b.length;
  });
  fs.writeFileSync(path.join(dossier, "favicon.ico"), Buffer.concat([tete, ...imgs]));
}

module.exports = { svgComplet, svgMini, exporter };

if (require.main === module) (async () => {
  const a = process.argv.slice(2);
  if (a[0] === "--essai") { await exporter(a[1], a[2], path.resolve(a[3])); return console.log("Essai généré dans", a[3]); }
  const reg = require("../../registre.js").lire();
  const liste = a[0] ? reg.roadbooks.filter(r => r.ref === a[0]) : reg.roadbooks;
  if (!liste.length) { console.error("Référence introuvable dans le registre :", a[0]); process.exit(1); }
  for (const r of liste) {
    await exporter(r.code, r.lettre, path.join(RACINE, path.dirname(r.icone)));
    console.log(`${r.ref} : icônes générées dans ${path.dirname(r.icone)}/`);
  }
})();
