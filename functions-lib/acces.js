/* Protection des roadbooks vendus : clé de licence Lemon Squeezy, limitée en nombre d'appareils.
   Ce fichier ne contient aucun secret : la clé de signature et les numéros de produit sont des
   variables d'environnement Cloudflare (voir roadbook/REFERENCES.md, section 9). */

// Roadbooks protégés : dossier -> référence. Ajouter aussi leurs fichiers data*.js dans /_routes.json.
export const PROTEGES = { "saint-malo-mont": "35A", "loire-atlantique": "44A" };

// Adresses de production : la clé de test n'y est jamais acceptée.
const PRODUCTION = ["leonsebalade.com", "www.leonsebalade.com", "leon-se-balade.pages.dev"];
export const modeTest = request => !PRODUCTION.includes(new URL(request.url).hostname);

// En aperçu (et seulement là), une clé de signature de test permet d'essayer sans rien configurer.
export const secret = (env, request) => env.LSB_SECRET || (modeTest(request) ? "lsb-apercu-test-uniquement" : null);

const enc = new TextEncoder();
const b64u = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const deb64u = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)));

async function hmac(cle, texte) {
  const k = await crypto.subtle.importKey("raw", enc.encode(cle), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64u(await crypto.subtle.sign("HMAC", k, enc.encode(texte)));
}

export async function signer(cle, contenu) {
  const p = b64u(enc.encode(JSON.stringify(contenu)));
  return `${p}.${await hmac(cle, p)}`;
}

export async function lire(cle, jeton) {
  if (!cle || !jeton) return null;
  const [p, s] = jeton.split(".");
  if (!p || !s || (await hmac(cle, p)) !== s) return null;
  try { return JSON.parse(deb64u(p)); } catch (_) { return null; }
}

export const nomCookie = ref => `lsb_${ref}`;

export function lireCookie(request, nom) {
  const c = request.headers.get("Cookie") || "";
  const m = c.match(new RegExp(`(?:^|;\\s*)${nom}=([^;]+)`));
  return m ? m[1] : null;
}

// Cookie réservé au dossier du roadbook, invisible pour le JavaScript, valable 10 ans.
export const poserCookie = (ref, slug, jeton) =>
  `${nomCookie(ref)}=${jeton}; Path=/roadbook/${slug}/; Max-Age=315360000; HttpOnly; Secure; SameSite=Lax`;
export const effacerCookie = (ref, slug) =>
  `${nomCookie(ref)}=; Path=/roadbook/${slug}/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;

// API de licences Lemon Squeezy (pas besoin de clé d'API pour ces trois appels).
export async function lemon(action, champs) {
  const r = await fetch(`https://api.lemonsqueezy.com/v1/licenses/${action}`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(champs)
  });
  try { return await r.json(); } catch (_) { return {}; }
}

export const json = (status, corps, entetes = {}) =>
  new Response(JSON.stringify(corps), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...entetes } });
