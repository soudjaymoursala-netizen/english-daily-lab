/* English Daily Lab : synchronisation de la progression entre appareils.
   Stockage : Cloudflare KV. Chaque appareil envoie un code de synchronisation secret (en-tête X-Sync-Key) ;
   le code n'est jamais stocké en clair (clé KV = SHA-256 du code). Aucune donnée personnelle demandée. */
const ALLOWED = [/^https:\/\/soudjaymoursala-netizen\.github\.io$/, /^http:\/\/localhost(:\d+)?$/];
const KEY_RE = /^[A-HJ-NP-Z2-9]{16}$/;
const MAX = 2_000_000;

async function hash(s) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("edl-sync:" + s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED.some((r) => r.test(origin)) ? origin : "https://soudjaymoursala-netizen.github.io",
      "Access-Control-Allow-Methods": "GET, PUT, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, X-Sync-Key",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin"
    };
    const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" } });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    const url = new URL(req.url);
    if (url.pathname === "/" || url.pathname === "/health") return json({ ok: true, service: "english-daily-lab-sync" });
    if (url.pathname !== "/sync") return json({ error: "not_found" }, 404);
    const key = (req.headers.get("X-Sync-Key") || "").toUpperCase();
    if (!KEY_RE.test(key)) return json({ error: "bad_key" }, 400);
    const id = await hash(key);
    if (req.method === "GET") {
      const v = await env.SYNC.get(id);
      if (!v) return json({ empty: true });
      return new Response(v, { headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" } });
    }
    if (req.method === "PUT") {
      const body = await req.text();
      if (body.length > MAX) return json({ error: "too_large" }, 413);
      let o; try { o = JSON.parse(body); } catch (e) { return json({ error: "bad_json" }, 400); }
      if (!o || typeof o !== "object" || !o.state) return json({ error: "bad_body" }, 400);
      await env.SYNC.put(id, body);
      return json({ ok: true, at: Date.now() });
    }
    return json({ error: "method" }, 405);
  }
};
