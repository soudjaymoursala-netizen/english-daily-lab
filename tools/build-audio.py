"""Génère les fichiers audio MP3 de l'app avec Piper (voix neuronales libres, hors ligne).
Usage : python tools/build-audio.py texts.json <dossier_modeles>
Les fichiers déjà présents sont gardés : seules les nouvelles phrases sont générées."""
import io, json, os, sys, wave
import lameenc
from piper import PiperVoice

texts = json.load(open(sys.argv[1]))
models = sys.argv[2]
VOICES = {"m": "en_US-lessac-medium", "a": "en_US-ryan-medium", "b": "en_GB-jenny_dioco-medium"}
loaded = {}
os.makedirs("audio", exist_ok=True)
keys = {"m": [], "a": [], "b": []}
todo = [t for t in texts if not os.path.exists(f"audio/{t['v']}/{t['k']}.mp3")]
print(f"{len(texts)} phrases, {len(todo)} à générer", flush=True)
for n, t in enumerate(todo, 1):
    v = t["v"]
    if v not in loaded:
        loaded[v] = PiperVoice.load(os.path.join(models, VOICES[v] + ".onnx"))
    os.makedirs(f"audio/{v}", exist_ok=True)
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        loaded[v].synthesize_wav(t["text"], w)
    buf.seek(0)
    with wave.open(buf, "rb") as r:
        rate, ch, sw = r.getframerate(), r.getnchannels(), r.getsampwidth()
        pcm = r.readframes(r.getnframes())
    # 0,25 s de silence au début : le premier mot n'est jamais coupé (Bluetooth, iPhone).
    pcm = b"\0" * (int(rate * 0.25) * ch * sw) + pcm + b"\0" * (int(rate * 0.15) * ch * sw)
    enc = lameenc.Encoder()
    enc.set_bit_rate(48); enc.set_in_sample_rate(rate); enc.set_channels(ch); enc.set_quality(2)
    with open(f"audio/{v}/{t['k']}.mp3", "wb") as f:
        f.write(enc.encode(pcm) + enc.flush())
    if n % 100 == 0:
        print(f"{n}/{len(todo)}", flush=True)
for t in texts:
    if os.path.exists(f"audio/{t['v']}/{t['k']}.mp3"):
        keys[t["v"]].append(t["k"])
ver = os.environ.get("GITHUB_SHA", "local")[:8]
with open("audio/manifest.js", "w") as f:
    f.write("window.EN_AUDIO=" + json.dumps({"ver": ver, "m": keys["m"], "a": keys["a"], "b": keys["b"]}, separators=(",", ":")) + ";\n")
print("ok", len(keys["m"]), len(keys["a"]), len(keys["b"]))
