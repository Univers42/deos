"""The list as a spectrum: one band per wine, its colour computed from the absorption the renders use.

Reads ../facts.json (written by `blender ... verre.py -- --facts`). Each swatch is the colour of
REF_D (60 mm) of that wine held against white light: T = exp(-sigma * d), linear sRGB, then encoded.
Optional: --path computes the colour through another depth of wine (e.g. the 71 mm across a 12 cl pour).
Usage: python3 spectrum.py --out spectrum.svg [--width 1800 --height 120] [--gap 0]
"""
import argparse
import json
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import colour  # noqa: E402

ap = argparse.ArgumentParser()
ap.add_argument("--facts", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "facts.json"))
ap.add_argument("--out", required=True)
ap.add_argument("--width", type=int, default=1800)
ap.add_argument("--height", type=int, default=120)
ap.add_argument("--gap", type=float, default=0.0)
ap.add_argument("--path", type=float, default=None, help="depth of wine in mm (default: the facts' reference path)")
a = ap.parse_args()

f = json.load(open(a.facts))
d = (a.path if a.path else f["ref_path_mm"]) / 1000.0
wines = f["wines"]
n = len(wines)
w = (a.width - a.gap * (n - 1)) / n
rects = []
for i, wine in enumerate(wines):
    rgb = [math.exp(-s * d) for s in wine["sigma_per_m"]]
    x = i * (w + a.gap)
    rects.append(f'<rect x="{x:.2f}" y="0" width="{w + (0.6 if a.gap == 0 else 0):.2f}" height="{a.height}" fill="{colour.hex_from_linear(rgb)}">'
                 f'<title>No. {wine["no"]:02d} {wine["grape"]}, {wine["place"]}</title></rect>')
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {a.width} {a.height}" width="{a.width}" height="{a.height}" '
       f'role="img" aria-label="The {n} wines of the sample list as colours, from the palest to the darkest">'
       + "".join(rects) + "</svg>\n")
open(a.out, "w").write(svg)
print(f"wrote {a.out}: {n} swatches through {d * 1000:.0f} mm")
