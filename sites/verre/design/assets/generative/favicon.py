"""Favicon: the silhouette of the house glass, from the same profile the renders use, on the room colour.

Reads GLASS_OUT / WALL / BOWL_BOTTOM from ../blender/verre.py (by parsing) and the 12 cl fill height from
../facts.json. Colours are the token values as hex (an icon cannot read CSS custom properties):
room #180c06 (color.umber.850), ivory #efe7d8 (color.umber.100), wine 10 from facts swatch_linear.
Usage: python3 favicon.py --out favicon.svg
"""
import argparse
import ast
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import colour  # noqa: E402

ap = argparse.ArgumentParser()
ap.add_argument("--out", required=True)
a = ap.parse_args()

src = open(os.path.join(HERE, "..", "blender", "verre.py")).read()
consts = {}
for node in ast.parse(src).body:
    if isinstance(node, ast.Assign) and len(node.targets) == 1:
        t = node.targets[0]
        if isinstance(t, ast.Name) and t.id in ("GLASS_OUT", "WALL", "BOWL_BOTTOM"):
            consts[t.id] = ast.literal_eval(node.value)
P, WALL, BB = consts["GLASS_OUT"], consts["WALL"], consts["BOWL_BOTTOM"]
facts = json.load(open(os.path.join(HERE, "..", "facts.json")))
h12 = facts["glass"]["fill_12cl_mm"]
wine = colour.hex_from_linear(next(w for w in facts["wines"] if w["no"] == 10)["swatch_linear"])

top = P[-1][1]
S = 28.0 / top               # 28 of 32 px tall
cx, base = 16.0, 30.0
X = lambda r: cx + r * S     # noqa: E731
Y = lambda z: base - z * S   # noqa: E731
STEM = 1.2 / S               # stem drawn at least 1.2 px wide, or it vanishes at 16 px


def r_at(r):
    return max(r, STEM / 2)


outline = ([f"{X(r_at(r)):.2f},{Y(z):.2f}" for r, z in P]
           + [f"{X(-r_at(r)):.2f},{Y(z):.2f}" for r, z in reversed(P)])


def inner_r(z):
    pts = [p for p in P if p[1] >= 84.0]
    for (r0, z0), (r1, z1) in zip(pts, pts[1:]):
        if z0 <= z <= z1:
            return max(0.0, r0 + (r1 - r0) * (z - z0) / (z1 - z0) - WALL)
    return 0.0


# foot and stem (everything below the bowl's inside) are solid glass: fill them, or the stem reads as two lines
low = [(r, z) for r, z in P if z <= BB]
solid = ([f"{X(r_at(r)):.2f},{Y(z):.2f}" for r, z in low] + [f"{X(-r_at(r)):.2f},{Y(z):.2f}" for r, z in reversed(low)])
liq = [(inner_r(BB + h12 * i / 12), BB + h12 * i / 12) for i in range(13)]
liq_pts = ([f"{X(-r):.2f},{Y(z):.2f}" for r, z in reversed(liq)] + [f"{X(r):.2f},{Y(z):.2f}" for r, z in liq])

svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">'
       f'<rect width="32" height="32" fill="#180c06"/>'
       f'<polygon points="{" ".join(outline)}" fill="#efe7d8" fill-opacity="0.22" stroke="#efe7d8" stroke-width="1" stroke-linejoin="round"/>'
       f'<polygon points="{" ".join(solid)}" fill="#efe7d8"/>'
       f'<polygon points="{" ".join(liq_pts)}" fill="{wine}"/>'
       f'</svg>\n')
open(a.out, "w").write(svg)
print(f"wrote {a.out}: 32x32, glass {top:.0f} mm → 28 px, 12 cl fill in wine 10 {wine}")
