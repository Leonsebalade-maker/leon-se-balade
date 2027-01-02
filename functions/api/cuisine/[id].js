// Synchro de La cuisine de Léon. Le contenu arrive déjà chiffré par les téléphones : ici on ne fait que le ranger.
// Nécessite une base D1 reliée au projet Pages sous le nom CUISINE_DB.
const MAX = 100000, ROOMS = 200;
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
let ready = false;
async function open(env) {
  if (!env.CUISINE_DB) return null;
  if (!ready) { await env.CUISINE_DB.prepare("CREATE TABLE IF NOT EXISTS cuisine (id TEXT PRIMARY KEY, v INTEGER NOT NULL, data TEXT NOT NULL, at INTEGER NOT NULL)").run(); ready = true; }
  return env.CUISINE_DB;
}
const okId = id => /^[0-9a-f]{64}$/.test(id);

export async function onRequestGet({ env, params, request }) {
  const db = await open(env); if (!db) return json({ error: "off" }, 503);
  if (!okId(params.id)) return json({ error: "id" }, 400);
  const row = await db.prepare("SELECT v, data FROM cuisine WHERE id = ?").bind(params.id).first();
  if (!row) return json({ error: "absent" }, 404);
  return Number(new URL(request.url).searchParams.get("v")) === row.v ? json({ v: row.v }) : json(row);
}

// v = version que le téléphone connaît. Si l'autre a écrit entre-temps : 409, le téléphone relit, fusionne et recommence.
export async function onRequestPut({ env, params, request }) {
  const db = await open(env); if (!db) return json({ error: "off" }, 503);
  if (!okId(params.id)) return json({ error: "id" }, 400);
  const text = await request.text(); if (text.length > MAX) return json({ error: "taille" }, 413);
  let b; try { b = JSON.parse(text); } catch { return json({ error: "json" }, 400); }
  if (!b || !Number.isInteger(b.v) || b.v < 0 || typeof b.data !== "string" || !/^[A-Za-z0-9+/=.]+$/.test(b.data)) return json({ error: "format" }, 400);
  const now = Date.now();
  const r = b.v === 0
    ? await db.prepare("INSERT OR IGNORE INTO cuisine (id, v, data, at) SELECT ?, 1, ?, ? WHERE (SELECT COUNT(*) FROM cuisine) < ?").bind(params.id, b.data, now, ROOMS).run()
    : await db.prepare("UPDATE cuisine SET v = v + 1, data = ?, at = ? WHERE id = ? AND v = ?").bind(b.data, now, params.id, b.v).run();
  return r.meta.changes ? json({ v: b.v + 1 }) : json({ error: "conflit" }, 409);
}

export async function onRequestDelete({ env, params }) {
  const db = await open(env); if (!db) return json({ error: "off" }, 503);
  if (!okId(params.id)) return json({ error: "id" }, 400);
  await db.prepare("DELETE FROM cuisine WHERE id = ?").bind(params.id).run();
  return json({ ok: true });
}
