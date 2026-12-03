// Liste toutes les phrases que l'app peut lire, avec la clé du fichier audio.
// Usage : node tools/audio-texts.js > /tmp/texts.json
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["data.js", "data-general.js", "data-dialogues.js", "data-dialogues2.js", "data-more.js", "data-grammar.js", "data-cert.js", "data-num.js"]) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx);
const W = ctx.window;
// Doit rester identique à audioKey() dans index.html.
const norm = (t) => String(t).trim().replace(/\s+/g, " ");
function audioKey(t) {
  const s = norm(t); let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(36);
}
const out = { m: new Map(), a: new Map(), b: new Map() };
const add = (v, t) => { if (t && norm(t)) out[v].set(audioKey(t), norm(t)); };
for (const d of Object.keys(W.EN_WORDS)) W.EN_WORDS[d].forEach((w) => { add("m", w[0]); add("m", w[3]); });
for (const d of Object.keys(W.EN_EXPR)) W.EN_EXPR[d].forEach((e) => add("m", e[0]));
for (const l of Object.keys(W.EN_GEN_WORDS)) W.EN_GEN_WORDS[l].forEach((w) => { add("m", w[0]); add("m", w[3]); });
for (const l of Object.keys(W.EN_GEN_EXPR)) W.EN_GEN_EXPR[l].forEach((e) => add("m", e[0]));
add("m", "Let's check the pressure gauge before opening the valve.");
// Doit rester identique à irregSay() dans index.html.
const irregSay = (v) => `${v[0]}, ${v[1].replace(/\s*\/\s*/g, ", ").replace(/\s*\(.*\)/, "")}, ${v[2].replace(/\s*\/\s*/g, ", ").replace(/\s*\(.*\)/, "")}`;
(W.EN_IRREG || []).forEach((v) => add("m", irregSay(v)));
(W.EN_GRAM_TOPICS || []).forEach((t) => t.ex.forEach(([en]) => add("m", en)));
for (const dl of W.EN_DIALOGUES || []) dl.lines.forEach(([who, en]) => add(who === "A" ? "a" : "m", en));
for (const l of Object.keys(W.EN_MORE_WORDS || {})) W.EN_MORE_WORDS[l].forEach((w) => { add("m", w[0]); add("m", w[3]); });
for (const l of Object.keys(W.EN_COLLOC || {})) W.EN_COLLOC[l].forEach((e) => add("m", e[0]));
for (const d of Object.keys(W.EN_MORE_PRO || {})) W.EN_MORE_PRO[d].forEach((w) => { add("m", w[0]); add("m", w[3]); });
for (const d of Object.keys(W.EN_MORE_PRO_EXPR || {})) W.EN_MORE_PRO_EXPR[d].forEach((e) => add("m", e[0]));
(W.EN_QR || []).forEach((x) => add("m", x[0]));
(W.EN_SPEAK || []).forEach((t) => { add("m", t.text); add("m", t.model); });
(W.EN_NUM || []).forEach((x) => add("m", x[0]));
// Voix britannique : les mêmes phrases que la voix principale.
for (const [k, text] of out.m) out.b.set(k, text);
const res = [];
for (const v of ["m", "a", "b"]) for (const [k, text] of out[v]) res.push({ v, k, text });
process.stdout.write(JSON.stringify(res));
