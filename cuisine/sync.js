/* Synchro entre téléphones : chaque case est une clé datée, la modification la plus récente gagne. Tout est chiffré avant l'envoi. */
const Sync = (() => {
  const KEY = "cuisine-leon-sync", ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let m = null, app = null, keys = null, busy = false, again = false, timer, state = "";
  try { m = JSON.parse(localStorage.getItem(KEY)); } catch (_) {}
  const store = () => { try { m ? localStorage.setItem(KEY, JSON.stringify(m)) : localStorage.removeItem(KEY); } catch (_) {} };
  const b64 = u => { let s = ""; for (const x of u) s += String.fromCharCode(x); return btoa(s); }, un64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

  // État <-> clés. Le lieu (maison / Léon) et le matériel restent propres à chaque téléphone.
  function flat(st) {
    const f = { menu: [st.start, st.week] }, put = (p, l, v) => l.forEach((x, i) => f[p + x] = v ? v(x, i) : 1);
    for (const k in st.got) f["got:" + k] = st.got[k];
    st.extra.forEach(e => f["extra:" + e.t] = e.on ? 1 : 0); st.mine.forEach(e => f["mine:" + e.t] = e.on ? 1 : 0);
    put("ban:", st.ban); put("stock:", st.stock); if (st.checked) f.checked = st.checked;
    for (const l in st.trips) { const t = st.trips[l]; ["on", "off", "mine"].forEach(z => put(`trip:${l}:${z}:`, t[z])); if (t.at) f[`trip:${l}:at`] = t.at; }
    return f;
  }
  function apply(st, d) {
    const live = Object.entries(d).filter(([, x]) => x[0] !== null), pick = p => live.filter(([k]) => k.startsWith(p)).map(([k, x]) => [k.slice(p.length), x[0]]);
    if (d.menu) { st.start = d.menu[0][0]; st.week = d.menu[0][1]; }
    st.got = Object.fromEntries(pick("got:")); st.ban = pick("ban:").map(x => x[0]); st.stock = pick("stock:").map(x => x[0]); st.checked = d.checked ? d.checked[0] : null;
    for (const z of ["extra", "mine"]) { const old = st[z].map(e => e.t), pos = t => old.includes(t) ? old.indexOf(t) : 1e6; st[z] = pick(z + ":").map(([t, on]) => ({ t, on: !!on })).sort((a, b) => pos(a.t) - pos(b.t)); }
    st.trips = {};
    for (const l of ["etape", "grand"]) { const g = z => pick(`trip:${l}:${z}:`).map(x => x[0]), at = d[`trip:${l}:at`]; st.trips[l] = { on: g("on"), off: g("off"), mine: g("mine"), at: at ? at[0] : null }; }
  }
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  // Date les clés qui ont changé depuis la dernière fois ; une clé disparue devient null
  function stamp() {
    const f = flat(app.get()), now = Date.now(); let n = 0;
    for (const k of new Set([...Object.keys(f), ...Object.keys(m.d)])) { const v = k in f ? f[k] : null, o = m.d[k]; if (o ? !same(o[0], v) : v !== null) { m.d[k] = [v, Math.max(now, o ? o[1] + 1 : 0)]; n++; } }
    if (n) { m.dirty = true; store(); }
  }
  function merge(r) { // vrai si l'autre téléphone apporte du neuf ; dirty si nous en avons aussi
    let got = false, ours = false;
    for (const k of new Set([...Object.keys(r), ...Object.keys(m.d)])) { const a = m.d[k], b = r[k]; if (!b) { ours = true; continue; }
      const newer = !a || b[1] > a[1] || (b[1] === a[1] && JSON.stringify(b[0]) > JSON.stringify(a[0]));
      if (newer) { if (!a || !same(a[0], b[0])) got = true; m.d[k] = b; } else if (!same(a, b)) ours = true; }
    m.dirty = ours; return got;
  }
  const prune = () => { const old = Date.now() - 180 * 864e5; for (const k in m.d) if (m.d[k][0] === null && m.d[k][1] < old) delete m.d[k]; };

  async function load(code) {
    const e = new TextEncoder(), raw = e.encode("cuisine-leon:" + code), id = await crypto.subtle.digest("SHA-256", e.encode("id:" + code));
    const base = await crypto.subtle.importKey("raw", raw, "HKDF", false, ["deriveKey"]);
    return { id: [...new Uint8Array(id)].map(x => x.toString(16).padStart(2, "0")).join(""), key: await crypto.subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt: e.encode("leon"), info: e.encode("aes") }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]) };
  }
  const enc = async (k, o) => { const iv = crypto.getRandomValues(new Uint8Array(12)); return b64(iv) + "." + b64(new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k.key, new TextEncoder().encode(JSON.stringify(o))))); };
  const dec = async (k, s) => { const [iv, d] = s.split("."); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: un64(iv) }, k.key, un64(d)))); };
  const call = async (k, method, q = "", body) => { const r = await fetch(`/api/cuisine/${k.id}${q}`, { method, body: body && JSON.stringify(body), cache: "no-store", signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined });
    let o; try { o = await r.json(); } catch (_) { const e = new Error("off"); throw e; } return { s: r.status, o }; };
  const say = s => { if (s !== state) { state = s; app && app.status(); } };

  async function run() {
    if (!m || !navigator.onLine) { if (m) say("offline"); return; }
    if (busy) { again = true; return; } busy = true; const me = m;
    try {
      keys = keys || await load(m.code); stamp();
      for (let i = 0; i < 6; i++) {
        const g = await call(keys, "GET", "?v=" + m.v); if (m !== me) return;
        if (g.s === 503 || (g.s === 404 && g.o.error !== "absent")) throw new Error("off");
        if (g.s === 404) { say("gone"); return; }
        if (g.s !== 200) throw new Error("net");
        if (g.o.data) { const r = await dec(keys, g.o.data); if (m !== me) return; stamp(); const fresh = merge(r); m.v = g.o.v; store(); if (fresh) { const st = app.get(); apply(st, m.d); app.remote(); } }
        if (!m.dirty) break;
        prune(); m.dirty = false; const sent = await enc(keys, m.d), p = await call(keys, "PUT", "", { v: m.v, data: sent }); if (m !== me) return;
        if (p.s === 200) { m.v = p.o.v; store(); if (!m.dirty) break; } else { m.dirty = true; if (p.s !== 409) throw new Error("net"); await new Promise(r => setTimeout(r, 100 + Math.random() * 300)); }
      }
      m.last = Date.now(); store(); say("ok");
    } catch (e) { if (m === me) { stamp(); say(e.message === "off" ? "off" : "offline"); } }
    finally { busy = false; if (again) { again = false; soon(300); } }
  }
  function soon(ms) { clearTimeout(timer); timer = setTimeout(run, ms); }
  const tick = () => { if (m && !document.hidden) soon(0); };

  return {
    start(a) { app = a; setInterval(tick, 5000); document.addEventListener("visibilitychange", tick); addEventListener("online", tick); addEventListener("offline", () => m && say("offline")); tick(); },
    changed() { if (m) { stamp(); soon(600); } },
    get on() { return !!m; }, get code() { return m && m.code; }, get state() { return state; }, get last() { return m && m.last; },
    clean: s => { const x = (s.match(/\[synchro ([A-Z0-9 -]+)\]/i) || [0, s])[1].toUpperCase().replace(/[^A-Z0-9]/g, ""); return x.length === 24 && [...x].every(c => ABC.includes(c)) ? x : null; },
    async create() {
      const code = Array.from(crypto.getRandomValues(new Uint32Array(24)), x => ABC[x % ABC.length]).join(""), k = await load(code), d = {}, now = Date.now(), f = flat(app.get());
      for (const x in f) d[x] = [f[x], now];
      const p = await call(k, "PUT", "", { v: 0, data: await enc(k, d) }); if (p.s === 503) throw new Error("off"); if (p.s !== 200) throw new Error("net");
      m = { code, v: p.o.v, d, dirty: false, last: now }; keys = k; store(); state = "ok";
    },
    async join(code) {
      const k = await load(code), g = await call(k, "GET", "?v=-1"); if (g.s === 503) throw new Error("off"); if (g.s === 404) throw new Error(g.o.error === "absent" ? "absent" : "off"); if (g.s !== 200) throw new Error("net");
      const d = await dec(k, g.o.data); m = { code, v: g.o.v, d, dirty: false, last: Date.now() }; keys = k; store(); state = "ok"; apply(app.get(), d); app.remote();
    },
    async leave(erase) { if (erase && m) { const r = await call(keys || await load(m.code), "DELETE"); if (r.s !== 200) throw new Error("net"); } m = null; keys = null; state = ""; store(); }
  };
})();
