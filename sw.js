/* English Daily Lab : fonctionnement hors ligne.
   L'application (HTML, données) : réseau d'abord, copie locale si pas de réseau.
   L'audio : seulement si « Audio hors ligne » est activé dans Profil (adresse avec off=1) ;
   le fichier est alors gardé et servi par morceaux (réponses 206), comme l'attend Safari. */
const V = "__BUILD__", SHELL = "edl-shell-" + V, AUDIO = "edl-audio-v1";
const CORE = ["./", "index.html", "data.js", "data-general.js", "data-dialogues.js", "data-dialogues2.js", "data-more.js", "data-grammar.js", "data-cert.js", "data-num.js", "audio/manifest.js", "manifest.json", "icon-192.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(SHELL).then((c) => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("edl-shell-") && k !== SHELL).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
function ranged(buf, req) {
  const total = buf.byteLength, range = req.headers.get("range");
  const base = { "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes" };
  if (!range) return new Response(buf, { status: 200, headers: { ...base, "Content-Length": String(total) } });
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  let s = 0, e = total - 1;
  if (m) { if (m[1] === "" && m[2] !== "") s = Math.max(0, total - Number(m[2])); else { s = Number(m[1] || 0); if (m[2] !== "") e = Math.min(total - 1, Number(m[2])); } }
  if (s >= total) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${total}` } });
  return new Response(buf.slice(s, e + 1), { status: 206, statusText: "Partial Content", headers: { ...base, "Content-Range": `bytes ${s}-${e}/${total}`, "Content-Length": String(e - s + 1) } });
}
async function audio(req, u) {
  u.searchParams.delete("off");
  const key = u.href, c = await caches.open(AUDIO);
  let hit = await c.match(key);
  if (!hit) {
    const res = await fetch(key);
    if (!res.ok) return res;
    await c.put(key, res.clone());
    hit = res;
  }
  return ranged(await hit.arrayBuffer(), req);
}
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== location.origin || u.pathname.endsWith("version.json")) return;
  if (u.pathname.endsWith(".mp3")) { if (u.searchParams.has("off")) e.respondWith(audio(r, u)); return; }
  e.respondWith(fetch(r).then((res) => {
    if (res.ok && res.type === "basic") { const cp = res.clone(); caches.open(SHELL).then((c) => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || (r.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
