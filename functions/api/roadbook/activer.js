/* POST /api/roadbook/activer { roadbook: "saint-malo-mont", cle: "…" }
   Active la clé de l'acheteur sur cet appareil et pose le cookie d'accès. */
import { PROTEGES, modeTest, secret, signer, poserCookie, lemon, json } from "../../../functions-lib/acces.js";

function appareil(request) {
  const ua = request.headers.get("User-Agent") || "";
  const quoi = /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) ? "iPad" : /Android/.test(ua) ? "Android" : /Macintosh/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : "Appareil";
  return `${quoi} · ${new Date().toISOString().slice(0, 10)}`;
}

export async function onRequestPost({ request, env }) {
  let d;
  try { d = await request.json(); } catch (_) { return json(400, { erreur: "requete" }); }
  const slug = String(d.roadbook || "");
  const ref = PROTEGES[slug];
  const cle = String(d.cle || "").trim();
  if (!ref || !cle || cle.length > 200) return json(400, { erreur: "requete" });

  const sec = secret(env, request);
  if (!sec) return json(503, { erreur: "fermee" });

  let contenu;
  if (modeTest(request) && cle.toUpperCase() === `TEST-${ref}`) {
    contenu = { r: ref, test: 1, t: Date.now() };
  } else {
    const produit = env[`LSB_PRODUIT_${ref}`];
    if (!produit) return json(modeTest(request) ? 403 : 503, { erreur: modeTest(request) ? "invalide" : "fermee" });
    const a = await lemon("activate", { license_key: cle, instance_name: appareil(request) });
    if (!a.activated) return json(403, { erreur: /limit/i.test(a.error || "") ? "limite" : "invalide" });
    if (String(a.meta && a.meta.product_id) !== String(produit)) {
      // Clé d'un autre produit : on rend l'activation consommée.
      if (a.instance && a.instance.id) await lemon("deactivate", { license_key: cle, instance_id: a.instance.id });
      return json(403, { erreur: "invalide" });
    }
    contenu = { r: ref, k: cle, i: a.instance && a.instance.id, t: Date.now() };
  }
  return json(200, { ok: true }, { "Set-Cookie": poserCookie(ref, slug, await signer(sec, contenu)) });
}
