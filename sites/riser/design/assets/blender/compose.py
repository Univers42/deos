"""Compose a Riser still for the web: page colour, then the contact shadow (black, its alpha scaled by
--shadow-opacity, like ContactShadows' opacity), then the product pass. Pillow only; run with python3 -I.

  python3 -I compose.py raw/stills/hero.png --page "#eef0f3" --out raw/web/hero.png [--shadow-opacity 0.42]
"""
import argparse
import os

from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument("src")
ap.add_argument("--page", required=True)
ap.add_argument("--out", required=True)
ap.add_argument("--shadow-opacity", type=float, default=0.42)
a = ap.parse_args()

obj = Image.open(a.src).convert("RGBA")
canvas = Image.new("RGBA", obj.size, a.page)
shadow_path = os.path.splitext(a.src)[0] + "-shadow.png"
if os.path.exists(shadow_path):
    sh = Image.open(shadow_path).convert("RGBA")
    alpha = sh.getchannel("A").point(lambda v: round(v * a.shadow_opacity))
    black = Image.new("RGBA", obj.size, (0, 0, 0, 0))
    black.putalpha(alpha)
    canvas.alpha_composite(black)
canvas.alpha_composite(obj)
os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
canvas.convert("RGB").save(a.out)
print(a.out, obj.size, "shadow" if os.path.exists(shadow_path) else "no shadow")
