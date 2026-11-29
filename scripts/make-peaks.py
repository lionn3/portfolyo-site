"""Her mp3 için süre + dalga formu özeti üretir -> src/data/audio-meta.json
Kullanım (proje kökünden):  python3 scripts/make-peaks.py
Gereksinim: ffmpeg, numpy
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
BARS = 96
SR = 8000

def decode(path):
    cmd = ["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0

def peaks(samples):
    if len(samples) == 0:
        return [0] * BARS
    chunks = np.array_split(np.abs(samples), BARS)
    # RMS per chunk gives a more musical shape than raw peak
    vals = np.array([np.sqrt(np.mean(c ** 2)) if len(c) else 0 for c in chunks])
    top = np.percentile(vals, 98) or 1.0
    vals = np.clip(vals / top, 0, 1)
    return [int(round(v * 100)) for v in vals]

meta = {}
for mp3 in sorted(PUBLIC.rglob("*.mp3")):
    rel = "/" + mp3.relative_to(PUBLIC).as_posix()
    s = decode(mp3)
    meta[rel] = {"duration": round(len(s) / SR, 2), "peaks": peaks(s)}
    print(f"{rel:60s} {meta[rel]['duration']:8.1f}s")

out = ROOT / "src" / "data" / "audio-meta.json"
out.write_text(json.dumps(meta, separators=(",", ":")))
print(f"\n{len(meta)} dosya -> {out.relative_to(ROOT)} ({out.stat().st_size/1024:.1f} KB)")
