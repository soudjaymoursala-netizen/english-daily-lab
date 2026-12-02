"""Génère les fichiers audio MP3 de l'app avec Piper (voix neuronales libres, hors ligne).
Usage : python tools/build-audio.py texts.json <dossier_modeles>
Les fichiers déjà présents sont gardés : seules les nouvelles phrases sont générées."""
import json, os, subprocess, sys, wave, tempfile
from piper import PiperVoice

texts = json.load(open(sys.argv[1]))
models = sys.argv[2]
VOICES = {"m": "en_US-lessac-medium", "a": "en_US-ryan-medium"}
loaded = {}
os.makedirs("audio", exist_ok=True)
keys = {"m": [], "a": []}
todo = [t for t in texts if not os.path.exists(f"audio/{t['v']}/{t['k']}.mp3")]
print(f"{len(texts)} phrases, {len(todo)} à générer", flush=True)
tmp = tempfile.mkdtemp()
for n, t in enumerate(todo, 1):
    v = t["v"]
    if v not in loaded:
        loaded[v] = PiperVoice.load(os.path.join(models, VOICES[v] + ".onnx"))
    os.makedirs(f"audio/{v}", exist_ok=True)
    wav = os.path.join(tmp, "x.wav")
    with wave.open(wav, "wb") as w:
        loaded[v].synthesize_wav(t["text"], w)
    # 0,25 s de silence au début : le premier mot n'est jamais coupé (Bluetooth, iPhone).
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-af", "adelay=250,apad=pad_dur=0.15",
                    "-ac", "1", "-ar", "22050", "-b:a", "48k", f"audio/{v}/{t['k']}.mp3"], check=True)
    if n % 100 == 0:
        print(f"{n}/{len(todo)}", flush=True)
for t in texts:
    if os.path.exists(f"audio/{t['v']}/{t['k']}.mp3"):
        keys[t["v"]].append(t["k"])
ver = os.environ.get("GITHUB_SHA", "local")[:8]
with open("audio/manifest.js", "w") as f:
    f.write("window.EN_AUDIO=" + json.dumps({"ver": ver, "m": keys["m"], "a": keys["a"]}, separators=(",", ":")) + ";\n")
print("ok", len(keys["m"]), len(keys["a"]))
