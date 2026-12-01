"""Isometric ecosystem diorama -> SVG, in three concept styles.

The visitor's tools are islands; ASAP is the hub; connectors are ground paths.
The same geometry later feeds Blender (stills) and three.js (live scene).
Usage: python3 -I iso.py <out_dir>
"""
import math
import sys

COS, SIN = math.cos(math.radians(30)), math.sin(math.radians(30))

# (label, grid x, grid y, kind) — generic tool categories, never brand names.
ISLANDS = [
    ("Mail", -5.2, -1.0, "mail"),
    ("Calendar", -2.6, -4.6, "calendar"),
    ("Docs", 1.8, -5.0, "docs"),
    ("CRM", 4.4, -1.4, "crm"),
    ("Databases", 3.6, 2.8, "db"),
    ("ERP", -0.6, 4.2, "erp"),
    ("Your machines", -4.6, 2.6, "machines"),
]
HUB = (-0.9, -0.9, 2.4)  # x, y, size

STYLES = {
    "a": dict(  # Plan: architectural line drawing on porcelain
        bg="#F2F3EF", top="#FBFBF9", left="#E4E6E1", right="#EEEFEB", stroke="#1D2126", sw=1.1,
        path="#2340C8", path_w=2.2, glow=False, label="#1D2126", label_font="IBM Plex Mono", hub_top="#FFFFFF",
        accent="#2340C8", shadow=False, leaders=True, grid=True, grid_col="#D9DCD5", detail="#8A929B"),
    "b": dict(  # Night shift: charcoal plinths, amber traces
        bg="#16171A", top="#2B2D31", left="#1C1D20", right="#232528", stroke="#3A3D43", sw=0.8,
        path="#F2A541", path_w=2.0, glow=True, label="#D4D2CC", label_font="Martian Mono", hub_top="#34363B",
        accent="#F2A541", shadow=False, leaders=False, grid=True, grid_col="#202226", detail="#F2A541"),
    "c": dict(  # Companion: matte clay, soft daylight
        bg="#E7EDF1", top="#FFFFFF", left="#D3DDE4", right="#E9EFF3", stroke="none", sw=0,
        path="#1B2A3A", path_w=2.4, glow=False, label="#1B2A3A", label_font="Figtree", hub_top="#FFFFFF",
        accent="#FFD23F", shadow=True, leaders=False, grid=False, grid_col="#DCE4EA", detail="#9FB1BF"),
}

W, H, S = 1200, 780, 44
OX, OY = W / 2, H / 2 + 10


def P(x, y, z=0.0):
    return (OX + (x - y) * COS * S, OY + (x + y) * SIN * S - z * S)


def poly(pts, fill, st):
    d = " ".join(f"{a:.1f},{b:.1f}" for a, b in pts)
    stroke = "" if st["stroke"] == "none" else f' stroke="{st["stroke"]}" stroke-width="{st["sw"]}" stroke-linejoin="round"'
    return f'<polygon points="{d}" fill="{fill}"{stroke}/>'


def box(x, y, w, d, z0, h, st, top=None):
    t = top or st["top"]
    out = []
    # +x face (screen right) and +y face (screen left) are visible
    out.append(poly([P(x + w, y, z0), P(x + w, y + d, z0), P(x + w, y + d, z0 + h), P(x + w, y, z0 + h)], st["right"], st))
    out.append(poly([P(x, y + d, z0), P(x + w, y + d, z0), P(x + w, y + d, z0 + h), P(x, y + d, z0 + h)], st["left"], st))
    out.append(poly([P(x, y, z0 + h), P(x + w, y, z0 + h), P(x + w, y + d, z0 + h), P(x, y + d, z0 + h)], t, st))
    return out


def cyl(cx, cy, r, z0, h, st, top=None):
    """Vertical cylinder: side band + top ellipse (iso circle)."""
    n = 28
    ring = lambda z: [P(cx + r * math.cos(a), cy + r * math.sin(a), z) for a in [2 * math.pi * i / n for i in range(n)]]
    lo, hi = ring(z0), ring(z0 + h)
    # front half of the band: angles where (cos+sin) > 0 face the viewer
    idx = [i for i in range(n) if math.cos(2 * math.pi * i / n) + math.sin(2 * math.pi * i / n) > -0.2]
    band = [lo[i] for i in idx] + [hi[i] for i in reversed(idx)]
    return [poly(band, st["left"], st), poly(hi, top or st["top"], st)]


def lines_on_top(x, y, w, d, z, pairs, col, sw=1.0):
    out = []
    for (u1, v1), (u2, v2) in pairs:
        a, b = P(x + u1 * w, y + v1 * d, z), P(x + u2 * w, y + v2 * d, z)
        out.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{col}" stroke-width="{sw}" stroke-linecap="round"/>')
    return out


def island(label, x, y, kind, st):
    s = 1.7  # plinth size
    out = []
    if st["shadow"]:
        c = P(x + s / 2 + 0.25, y + s / 2 + 0.25, 0)
        out.append(f'<ellipse cx="{c[0]:.1f}" cy="{c[1]:.1f}" rx="{s*S*0.95:.1f}" ry="{s*S*0.5:.1f}" fill="#1B2A3A" opacity="0.10" filter="url(#soft)"/>')
    out += box(x, y, s, s, 0, 0.28, st)
    z = 0.28
    det = st["detail"]
    if kind == "db":
        for i in range(3):
            out += cyl(x + s / 2, y + s / 2, 0.48, z + i * 0.26, 0.2, st)
    elif kind == "mail":
        out += box(x + 0.3, y + 0.35, 1.1, 0.9, z, 0.22, st)
        out += lines_on_top(x + 0.3, y + 0.35, 1.1, 0.9, z + 0.22, [((0, 0), (0.5, 0.55)), ((0.5, 0.55), (1, 0))], det, 1.2)
    elif kind == "calendar":
        out += box(x + 0.3, y + 0.3, 1.1, 1.1, z, 0.16, st)
        g = [((i / 4, 0), (i / 4, 1)) for i in range(1, 4)] + [((0, j / 4), (1, j / 4)) for j in range(1, 4)]
        out += lines_on_top(x + 0.3, y + 0.3, 1.1, 1.1, z + 0.16, g, det, 0.8)
    elif kind == "docs":
        for i in range(4):
            out += box(x + 0.35 + i * 0.04, y + 0.3 - i * 0.04, 0.9, 1.1, z + i * 0.09, 0.07, st)
    elif kind == "crm":
        out += box(x + 0.25, y + 0.3, 0.55, 0.55, z, 0.55, st)
        out += box(x + 0.95, y + 0.85, 0.5, 0.5, z, 0.38, st)
    elif kind == "erp":
        out += box(x + 0.45, y + 0.45, 0.8, 0.8, z, 1.25, st)
        for k in range(1, 5):
            zz = z + k * 0.25
            a, b, c = P(x + 1.25, y + 0.45, zz), P(x + 1.25, y + 1.25, zz), P(x + 0.45, y + 1.25, zz)
            out.append(f'<polyline points="{a[0]:.1f},{a[1]:.1f} {b[0]:.1f},{b[1]:.1f} {c[0]:.1f},{c[1]:.1f}" fill="none" stroke="{det}" stroke-width="0.8" opacity="0.8"/>')
    elif kind == "machines":
        out += box(x + 0.25, y + 0.35, 0.45, 0.9, z, 0.85, st)
        out += box(x + 0.85, y + 0.35, 0.45, 0.9, z, 0.6, st)
    # label anchor (above the plinth's front corner)
    lx, ly = P(x + s, y + s, 0)
    if st["leaders"]:
        tx, ty = P(x + s / 2, y + s / 2, 1.6)
        ax, ay = P(x + s / 2, y + s / 2, 0.9)
        out.append(f'<line x1="{ax:.1f}" y1="{ay:.1f}" x2="{tx:.1f}" y2="{ty-6:.1f}" stroke="{st["stroke"]}" stroke-width="0.8"/>')
        out.append(f'<circle cx="{ax:.1f}" cy="{ay:.1f}" r="2.2" fill="{st["stroke"]}"/>')
        out.append(f'<text x="{tx:.1f}" y="{ty-12:.1f}" text-anchor="middle" font-family="{st["label_font"]}" font-size="12.5" fill="{st["label"]}">{label}</text>')
    else:
        out.append(f'<text x="{lx:.1f}" y="{ly+22:.1f}" text-anchor="middle" font-family="{st["label_font"]}" font-size="13" font-weight="500" fill="{st["label"]}">{label}</text>')
    return out


def route(ix, iy, st):
    """Manhattan path from island centre to hub edge, on the ground."""
    hx, hy, hs = HUB
    cx, cy = hx + hs / 2, hy + hs / 2
    sx, sy = ix + 0.85, iy + 0.85
    pts = [P(sx, sy), P(cx, sy), P(cx, cy)] if abs(sx - cx) > abs(sy - cy) else [P(sx, sy), P(sx, cy), P(cx, cy)]
    d = "M" + " L".join(f"{a:.1f},{b:.1f}" for a, b in pts)
    out = []
    if st["glow"]:
        out.append(f'<path d="{d}" fill="none" stroke="{st["path"]}" stroke-width="7" opacity="0.18" filter="url(#glow)"/>')
    dash = ' stroke-dasharray="1 7" stroke-linecap="round"' if st is STYLES["c"] else ""
    out.append(f'<path class="trace" d="{d}" fill="none" stroke="{st["path"]}" stroke-width="{st["path_w"]}"{dash}/>')
    if not st["glow"] and st is not STYLES["c"]:
        out.append(f'<circle cx="{pts[0][0]:.1f}" cy="{pts[0][1]:.1f}" r="3" fill="{st["path"]}"/>')
    return out


def hub(st, key):
    hx, hy, hs = HUB
    out = []
    if st["shadow"]:
        c = P(hx + hs / 2 + 0.3, hy + hs / 2 + 0.3, 0)
        out.append(f'<ellipse cx="{c[0]:.1f}" cy="{c[1]:.1f}" rx="{hs*S*1.0:.1f}" ry="{hs*S*0.52:.1f}" fill="#1B2A3A" opacity="0.12" filter="url(#soft)"/>')
    out += box(hx, hy, hs, hs, 0, 0.42, st)
    out += box(hx + 0.35, hy + 0.35, hs - 0.7, hs - 0.7, 0.42, 0.3, st, top=st["hub_top"])
    # ASAP mark on the hub top: four nodes linked to a centre (provisional)
    z = 0.72
    c = P(hx + hs / 2, hy + hs / 2, z)
    nodes = [P(hx + 0.75, hy + hs / 2, z), P(hx + hs - 0.75, hy + hs / 2, z), P(hx + hs / 2, hy + 0.75, z), P(hx + hs / 2, hy + hs - 0.75, z)]
    col = st["accent"] if key != "c" else "#1B2A3A"
    for n in nodes:
        out.append(f'<line x1="{c[0]:.1f}" y1="{c[1]:.1f}" x2="{n[0]:.1f}" y2="{n[1]:.1f}" stroke="{col}" stroke-width="2"/>')
        out.append(f'<ellipse cx="{n[0]:.1f}" cy="{n[1]:.1f}" rx="5" ry="2.9" fill="{col}"/>')
    out.append(f'<ellipse cx="{c[0]:.1f}" cy="{c[1]:.1f}" rx="8" ry="4.6" fill="{col}"/>')
    if key == "c":
        out += companion(hx + hs / 2, hy + hs / 2, z)
    return out


def companion(x, y, z):
    """Original capsule companion (seed: brief ref h09, not a copy of any known character)."""
    bx, by = P(x - 0.55, y + 0.75, z)
    w, h = 46, 64
    return [
        f'<g transform="translate({bx:.1f},{by:.1f}) scale(1.5) translate({-w/2:.1f},{-h-6:.1f})">',
        f'<ellipse cx="{w/2}" cy="{h+4}" rx="22" ry="6" fill="#1B2A3A" opacity="0.15"/>',
        f'<rect x="0" y="0" width="{w}" height="{h}" rx="23" fill="#FFFFFF" stroke="#C9D4DC" stroke-width="1"/>',
        f'<rect x="7" y="12" width="{w-14}" height="20" rx="10" fill="#1B2A3A"/>',
        '<rect x="14" y="18" width="7" height="8" rx="2" fill="#FFD23F"/>',
        '<rect x="25" y="18" width="7" height="8" rx="2" fill="#FFD23F"/>',
        f'<rect x="{w-4}" y="30" width="10" height="5" rx="2.5" fill="#FFFFFF" stroke="#C9D4DC"/>',
        '</g>',
    ]


def grid(st):
    out = []
    for k in range(-9, 10):
        a, b = P(k, -9), P(k, 9)
        c, d = P(-9, k), P(9, k)
        out.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{st["grid_col"]}" stroke-width="0.7"/>')
        out.append(f'<line x1="{c[0]:.1f}" y1="{c[1]:.1f}" x2="{d[0]:.1f}" y2="{d[1]:.1f}" stroke="{st["grid_col"]}" stroke-width="0.7"/>')
    return out


def render(key):
    st = STYLES[key]
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="230 150 740 470" role="img" aria-labelledby="t-{key}">',
           f'<title id="t-{key}">Your tools as islands, connected through ASAP at the centre</title>',
           '<defs><filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter>'
           '<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter></defs>']
    if st["grid"]:
        out += grid(st)
    for lab, x, y, k in ISLANDS:
        out += route(x, y, st)
    items = [(x + y, ("island", lab, x, y, k)) for lab, x, y, k in ISLANDS] + [(HUB[0] + HUB[1] + HUB[2] / 2, ("hub",))]
    for _, it in sorted(items, key=lambda t: t[0]):
        out += hub(st, key) if it[0] == "hub" else island(*it[1:], st)
    out.append("</svg>")
    return "\n".join(out)


if __name__ == "__main__":
    d = sys.argv[1]
    for k in STYLES:
        with open(f"{d}/iso-{k}.svg", "w") as f:
            f.write(render(k))
        print("wrote", f"{d}/iso-{k}.svg")
