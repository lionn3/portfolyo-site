"""Kapak görsellerinin hafif sürümlerini üretir -> public/covers/<id>-640.jpg ve -1280.jpg
Kullanım (proje kökünden):  python3 scripts/make-covers.py
Yeni proje eklerken COVERS listesine (id, orijinal dosya yolu) satırı ekle.
Gereksinim: ffmpeg + ffprobe
"""
import json, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
OUT = PUBLIC / "covers"
OUT.mkdir(exist_ok=True)

COVERS = [
    ("avlunun-krali", "avlunun_krali/cover.jpg"),
    ("sovyet-cicek", "sovyet_cicek_laboratuvari/cover.jpg"),
    ("rocket-rat", "rocket_rat/cover.jpg"),
    ("nine-stages", "nine_stages_of_heaven/cover.jpg"),
    # ("final-crystal", "find_the_last_crystal/cover.jpg"),  # <- gerçek kapağı ekleyince bu satırı aç
    ("uncultivated", "uncultivated.jpg"),
    ("fine-flow", "fine_flow.jpg"),
]

def size(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0",
                        "-show_entries", "stream=width,height", "-of", "json", str(path)],
                       capture_output=True, text=True, check=True)
    s = json.loads(r.stdout)["streams"][0]
    return s["width"], s["height"]

meta = {}
for cid, rel in COVERS:
    src = PUBLIC / rel
    if not src.exists():
        print(f"ATLANDI (dosya yok): {rel}")
        continue
    w, h = size(src)
    for target in (640, 1280):
        dst = OUT / f"{cid}-{target}.jpg"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(src),
                        "-vf", f"scale='min({target},iw)':-2", "-q:v", "4", str(dst)], check=True)
    meta[cid] = {"w": w, "h": h}
    print(f"{cid:15s} {w}x{h}  -> {(OUT / (cid + '-640.jpg')).stat().st_size // 1024} KB / {(OUT / (cid + '-1280.jpg')).stat().st_size // 1024} KB")

(ROOT / "src" / "data" / "covers.json").write_text(json.dumps(meta, indent=1))
