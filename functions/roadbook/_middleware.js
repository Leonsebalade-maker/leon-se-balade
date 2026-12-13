/* Gardien des roadbooks vendus : leurs fichiers de contenu (data.js, data-xx.js) ne partent
   qu'avec un cookie d'accès valide. Le reste (page, photos, appli) reste servi normalement. */
import { PROTEGES, modeTest, secret, signer, lire, lireCookie, nomCookie, poserCookie, effacerCookie, lemon } from "../../functions-lib/acces.js";

const REVALIDER = 30 * 24 * 3600 * 1000; // on revérifie la licence chez Lemon Squeezy tous les 30 jours

const refus = entetes => new Response("/* Roadbook protégé : active ta clé d'accès. */", {
  status: 401, headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-store", ...entetes }
});

export async function onRequest({ request, env, next }) {
  const m = new URL(request.url).pathname.match(/^\/roadbook\/([^/]+)\/data(?:-[a-z]{2})?\.js$/);
  const ref = m && PROTEGES[m[1]];
  if (!ref) return next();
  const slug = m[1];

  const sec = secret(env, request);
  const j = await lire(sec, lireCookie(request, nomCookie(ref)));
  if (!j || j.r !== ref || (j.test && !modeTest(request))) return refus();

  let nouveau = null;
  if (!j.test && Date.now() - j.t > REVALIDER) {
    const v = await lemon("validate", { license_key: j.k, instance_id: j.i }).catch(() => null);
    if (v && v.valid === false) return refus({ "Set-Cookie": effacerCookie(ref, slug) });
    if (v && v.valid === true) nouveau = poserCookie(ref, slug, await signer(sec, { ...j, t: Date.now() }));
    // Lemon Squeezy injoignable : on laisse passer, on réessaiera plus tard.
  }

  const r = await next();
  const out = new Response(r.body, r);
  out.headers.set("Cache-Control", "private, no-store");
  if (nouveau) out.headers.append("Set-Cookie", nouveau);
  return out;
}
