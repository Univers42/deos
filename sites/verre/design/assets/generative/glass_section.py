"""Section drawing of the house glass, with its pour lines, generated from the same profile the renders use.

Reads GLASS_OUT / WALL / BOWL_BOTTOM from ../blender/verre.py (by parsing, so no Blender is needed) and the
computed fill heights from ../facts.json. Strokes use currentColor; the 12 cl fill and the counter line use
CSS custom properties with fallbacks, so the drawing follows the tokens when inlined and still renders as <img>
(the root sets color to text.primary, #efe7d8 = oklch(0.93 0.022 85), since an <img> does not inherit the page colour).
Usage: python3 glass_section.py --out glass-section.svg [--wine 08]
"""
import argparse
import ast
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser()
ap.add_argument("--out", required=True)
ap.add_argument("--wine", default="10", help="list number whose colour fills the 12 cl pour")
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
g = facts["glass"]
wine = next(w for w in facts["wines"] if w["no"] == int(a.wine))
import sys  # noqa: E402
sys.path.insert(0, HERE)
import colour  # noqa: E402
fill_hex = colour.hex_from_linear(wine["swatch_linear"])


def mm(x):
    """Round half up (24.5 → 25), as the copy does."""
    return int(x + 0.5)


def inner_r(z):
    pts = [p for p in P if p[1] >= 84.0]
    for (r0, z0), (r1, z1) in zip(pts, pts[1:]):
        if z0 <= z <= z1:
            return max(0.0, r0 + (r1 - r0) * (z - z0) / (z1 - z0) - WALL)
    return 0.0


S = 2.0                      # px per mm
W, H = 430, 520
cx, base = 150, 470          # glass axis x, counter line y (px)
X = lambda r: cx + r * S     # noqa: E731
Y = lambda z: base - z * S   # noqa: E731

outer = " ".join(f"{X(r):.1f},{Y(z):.1f}" for r, z in P)
outer_l = " ".join(f"{X(-r):.1f},{Y(z):.1f}" for r, z in reversed(P))
inner_pts = [(inner_r(z), z) for z in [BB + i for i in range(0, int(P[-1][1] - BB) + 1, 2)]]
inner = " ".join(f"{X(r):.1f},{Y(z):.1f}" for r, z in inner_pts)
inner_l = " ".join(f"{X(-r):.1f},{Y(z):.1f}" for r, z in reversed(inner_pts))
h12, h6 = g["fill_12cl_mm"], g["fill_6cl_mm"]
liq = [(inner_r(BB + h12 * i / 20), BB + h12 * i / 20) for i in range(21)]
liq_d = ("M" + " L".join(f"{X(-r):.1f},{Y(z):.1f}" for r, z in reversed(liq)) + " L"
         + " L".join(f"{X(r):.1f},{Y(z):.1f}" for r, z in liq) + " Z")


def pour_line(h, label):
    z = BB + h
    r = inner_r(z)
    return (f'<line x1="{X(-r):.1f}" y1="{Y(z):.1f}" x2="{X(r) + 70:.1f}" y2="{Y(z):.1f}" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>'
            f'<text x="{X(r) + 76:.1f}" y="{Y(z) + 4:.1f}">{label}</text>')


top = P[-1][1]
bowl_r = max(r for r, _ in P)
bowl_z = next(z for r, z in P if r == bowl_r)
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img"
 style="color: var(--color-text-primary, #efe7d8)"
 aria-label="Section of the house glass: {mm(g['height_mm'])} mm tall, bowl {mm(g['bowl_max_diameter_mm'])} mm across, rim {mm(g['rim_diameter_mm'])} mm. A 6 cl taste fills it {mm(h6)} mm deep, a 12 cl glass {mm(h12)} mm.">
<g font-family="Commissioner, system-ui, sans-serif" font-size="12" fill="currentColor" style="font-variant-numeric: tabular-nums">
<path d="{liq_d}" style="fill: var(--color-wine-{int(a.wine):02d}, {fill_hex})" opacity="0.9"/>
<polyline points="{outer} {outer_l}" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>
<polyline points="{inner}" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.6"/>
<polyline points="{inner_l}" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.6"/>
{pour_line(h6, f"6 cl · {mm(h6)} mm")}
{pour_line(h12, f"12 cl · {mm(h12)} mm")}
<line x1="{X(-bowl_r):.1f}" y1="{Y(bowl_z):.1f}" x2="{X(bowl_r):.1f}" y2="{Y(bowl_z):.1f}" stroke="currentColor" stroke-width="0.6" opacity="0.6"/>
<text x="{cx}" y="{Y(bowl_z) - 6:.1f}" text-anchor="middle">Ø {mm(g['bowl_max_diameter_mm'])}</text>
<text x="{cx}" y="{Y(top) - 10:.1f}" text-anchor="middle">rim Ø {mm(g['rim_diameter_mm'])}</text>
<line x1="{X(-bowl_r) - 22:.1f}" y1="{Y(0):.1f}" x2="{X(-bowl_r) - 22:.1f}" y2="{Y(top):.1f}" stroke="currentColor" stroke-width="0.6"/>
<text transform="translate({X(-bowl_r) - 28:.1f} {Y(top / 2):.1f}) rotate(-90)" text-anchor="middle">{mm(g['height_mm'])} mm</text>
<line x1="8" y1="{base}" x2="{W - 8}" y2="{base}" style="stroke: var(--color-border-counter, #77ad87)" stroke-width="1"/>
</g></svg>
'''
open(a.out, "w").write(svg)
print(f"wrote {a.out}: 12 cl at {h12} mm, 6 cl at {h6} mm, fill = wine {a.wine} {fill_hex}")
