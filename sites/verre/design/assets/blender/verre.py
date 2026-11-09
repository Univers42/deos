# pyright: reportMissingImports=false
# (bpy / mathutils exist only inside Blender's bundled Python.)
"""VERRE — procedural night scenes for Blender 5.2 (Cycles, CPU): glass, wine, candlelight.

Usage (always pass --python-exit-code 1: without it Blender exits 0 even when this script raises):
  blender -b --factory-startup --python-exit-code 1 -P verre.py -- --scene counter --variant wide --res 1920x1200 --samples 64 --out ../raw/counter-wide.png
  blender -b --factory-startup --python-exit-code 1 -P verre.py -- --scene flight --seq --frames 48 --res 1600x1000 --samples 24 --out ../raw/seq-wide/
  blender -b --factory-startup --python-exit-code 1 -P verre.py -- --facts ../facts.json      # computed numbers only, no render

Scenes: counter (hero), flight (signature sequence), window (the shopfront), edge (the counter's glass edge),\nshelf and single (tiles only).
Variants: wide (landscape) and tall (portrait, composed for phones, not a crop).

Everything is generated (geometry, materials, light): licence-clean and deterministic.
Every number the site quotes about glass, pours, light or colour is computed here and written by --facts:
  - the glass is a lathe of a measured profile (mm), so its volume and pour heights are integrals of that profile;
  - each wine is a Beer-Lambert absorber with per-channel coefficients (1/m); swatches and the
    "light through the glass" readout are computed from the same coefficients the renders use;
  - candles and the pendant are blackbody emitters at stated temperatures (K).
Photographic rules (ART_DIRECTION.md): level camera (verticals vertical, framing by lens shift); light only from
practicals (candles, one tungsten pendant) plus a dim warm fill; no food and no people.
"""
import argparse
import json
import math
import os
import random
import sys

import bmesh
import bpy
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ap = argparse.ArgumentParser()
ap.add_argument("--scene", default="counter", choices=["counter", "flight", "window", "shelf", "single", "edge", "backdrop"])
ap.add_argument("--wine", type=int, default=10, help="list number for the single-glass scene")
ap.add_argument("--variant", default="wide", choices=["wide", "tall"])
ap.add_argument("--out", default="")
ap.add_argument("--res", default="480x300")
ap.add_argument("--samples", type=int, default=16)
ap.add_argument("--seq", action="store_true")
ap.add_argument("--frames", type=int, default=48)
ap.add_argument("--start", type=int, default=0)
ap.add_argument("--end", type=int, default=-1)
ap.add_argument("--frame-at", type=float, default=None, help="render one sequence position u in [0,1] as a still (tests)")
ap.add_argument("--facts", default="", help="write computed facts (JSON) and exit")
ap.add_argument("--wb", type=float, default=None, help="override the camera white balance (K), for tests")
ap.add_argument("--skip-existing", action="store_true", help="sequence: do not re-render frames already on disk")
args = ap.parse_args(argv)
W, H = (int(v) for v in args.res.split("x"))

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
random.seed(7)

# ----------------------------------------------------------------------------- facts: light and colour
CANDLE_K = 1850.0   # candle flame colour temperature used for the flames and their lights
PENDANT_K = 2700.0  # the one tungsten pendant over the counter
WB_K = 3800.0      # camera white balance (K)


def _g(x, mu, s1, s2):
    s = s1 if x < mu else s2
    return math.exp(-0.5 * ((x - mu) / s) ** 2)


def cie_xyz(lam):
    """CIE 1931 2-degree observer, multi-lobe Gaussian fit (Wyman, Sloan & Shirley 2013)."""
    x = 1.056 * _g(lam, 599.8, 37.9, 31.0) + 0.362 * _g(lam, 442.0, 16.0, 26.7) - 0.065 * _g(lam, 501.1, 20.4, 26.2)
    y = 0.821 * _g(lam, 568.8, 46.9, 40.5) + 0.286 * _g(lam, 530.9, 16.3, 31.1)
    z = 1.217 * _g(lam, 437.0, 11.8, 36.0) + 0.681 * _g(lam, 459.0, 26.0, 13.8)
    return x, y, z


def blackbody_rgb(kelvin):
    """Linear Rec.709/sRGB colour of a blackbody, normalised so max channel = 1 (negative channels clamped)."""
    X = Y = Z = 0.0
    for lam in range(380, 781, 5):
        m = lam * 1e-9
        b = 1.0 / (m ** 5 * (math.exp(1.4388e-2 / (m * kelvin)) - 1.0))
        x, y, z = cie_xyz(lam)
        X += b * x; Y += b * y; Z += b * z
    r = 3.2406 * X - 1.5372 * Y - 0.4986 * Z
    g = -0.9689 * X + 1.8758 * Y + 0.0415 * Z
    bl = 0.0557 * X - 0.2040 * Y + 1.0570 * Z
    v = [max(0.0, c) for c in (r, g, bl)]
    k = max(v)
    return tuple(c / k for c in v)


# The list, pale to dark. Each wine's colour is a Beer-Lambert absorber; T = exp(-sigma * d).
# Keystones: target linear transmittance through REF_D of wine, against white light.
REF_D = 0.060  # metres: about the width of the glass at the 12 cl surface
KEYS = [  # position on the list (0..1), transmittance (R, G, B) through REF_D
    (0.00, (0.955, 0.930, 0.700)),  # pale: pressed straight off the skins
    (0.25, (0.920, 0.780, 0.380)),  # gold
    (0.42, (0.860, 0.520, 0.160)),  # amber: weeks on the skins
    (0.55, (0.880, 0.420, 0.330)),  # copper-pink: rosé, clairet
    (0.72, (0.640, 0.090, 0.080)),  # light red
    (1.00, (0.200, 0.006, 0.020)),  # the darkest
]
WINES = [  # no., grape, place, style; position on the list follows the number
    (1, "Clairette", "Languedoc", "pressed straight off the skins"),
    (2, "Rolle", "Provence", "pressed straight off the skins"),
    (3, "Chenin", "Anjou", "a year in old barrels"),
    (4, "Grenache blanc", "Roussillon", "two days on the skins"),
    (5, "Savagnin", "Jura", "topped-up barrels"),
    (6, "Muscat à petits grains", "Roussillon", "five days on the skins"),
    (7, "Macabeu", "Roussillon", "three weeks on the skins"),
    (8, "Grenache gris", "Roussillon", "four weeks on the skins"),
    (9, "Pinot gris", "Alsace", "ten days on the skins"),
    (10, "Cinsault", "Provence", "rosé, pressed at once"),
    (11, "Grenache, Cinsault", "Provence", "clairet, one night on the skins"),
    (12, "Poulsard", "Jura", "light red"),
    (13, "Gamay", "Beaujolais", "whole bunches"),
    (14, "Pinot noir", "Alsace", "whole bunches"),
    (15, "Grenache", "Roussillon", "concrete tank"),
    (16, "Carignan", "Languedoc", "old vines"),
    (17, "Syrah", "Saint-Joseph", "old barrels"),
    (18, "Mourvèdre", "Bandol", "two years in large casks"),
]
FLIGHT = [1, 6, 8, 10, 13, 18]  # the six glasses on the counter in the signature sequence


def sigma_at(t):
    """Absorption coefficients (1/m) at list position t, interpolated linearly in sigma between keystones."""
    sig = [[-math.log(c) / REF_D for c in rgb] for _, rgb in KEYS]
    for i in range(len(KEYS) - 1):
        t0, t1 = KEYS[i][0], KEYS[i + 1][0]
        if t <= t1 or i == len(KEYS) - 2:
            u = max(0.0, min(1.0, (t - t0) / (t1 - t0)))
            return tuple(a + (b - a) * u for a, b in zip(sig[i], sig[i + 1]))
    return tuple(sig[-1])


def wine_sigma(no):
    return sigma_at((no - 1) / (len(WINES) - 1))


def transmit(sig, d):
    return tuple(math.exp(-s * d) for s in sig)


def luminous_through(sig, d, light_rgb):
    """Share of a light's luminance (Rec.709 Y) that passes through d metres of wine."""
    wy = (0.2126, 0.7152, 0.0722)
    t = transmit(sig, d)
    return sum(w * l * c for w, l, c in zip(wy, light_rgb, t)) / sum(w * l for w, l in zip(wy, light_rgb))


# ----------------------------------------------------------------------------- the glass (mm profile)
# Outer profile of the house glass, (radius, height) in mm, foot to rim. Wall 1.1 mm in the bowl.
GLASS_OUT = [(0.0, 0.0), (38.0, 0.0), (38.5, 1.2), (37.5, 2.6), (20.0, 4.2), (6.0, 6.5), (3.6, 10.0),
             (3.4, 50.0), (3.4, 80.0), (4.2, 84.0), (9.0, 87.5), (20.0, 93.0), (30.0, 101.0), (37.0, 112.0),
             (41.0, 125.0), (42.0, 136.0), (41.2, 150.0), (38.8, 166.0), (35.6, 182.0), (32.6, 198.0),
             (31.6, 206.0)]
WALL = 1.1
BOWL_BOTTOM = 89.0  # inner bottom of the bowl, mm

# ----------------------------------------------------------------------------- the room (m)
TOP = 1.05            # counter height
SLAB = 0.019          # the float-glass slab on the oak table
COUNTER_DEPTH = 0.68  # front to back; the slab's green edge is this path through the glass
BACK_WALL_Y = 1.55    # face of the back wall; the shelf bottles stand 0.12 m in front of it
CANDLE_LIGHT = (0.013, 1.6)  # the candle's point light: height above the wax (m), power (W)
FLAME = (0.003, 0.026, 0.0042)  # flame mesh: gap above the wax, height, widest radius (m)
GLASS_IOR = 1.52      # soda-lime glass: the house glass, the slab, the bottles, the tumblers
FLOAT_SIGMA = (2.2, 0.55, 1.6)  # float glass absorption (1/m, R G B): iron oxide, green along the slab's depth
SMOKE_SIGMA = (14.0, 20.0, 32.0)  # the smoked tumblers (1/m)
OAK = ((0.05, 0.028, 0.014), (0.11, 0.065, 0.035), 0.45)  # the table's grain: dark and light linear RGB, roughness


def tumbler(radius, h):
    """Smoked-glass tumbler around a candle of this radius and height: outer radius, wall, rim height (m)."""
    return radius + 0.006, 0.0025, h + 0.002


def inner_radius(z):
    """Inner bowl radius (mm) at height z (mm): the outer profile minus the wall."""
    pts = [p for p in GLASS_OUT if p[1] >= 84.0]
    for (r0, z0), (r1, z1) in zip(pts, pts[1:]):
        if z0 <= z <= z1:
            r = r0 + (r1 - r0) * (z - z0) / (z1 - z0)
            return max(0.0, r - WALL)
    return 0.0


def volume_ml(h_mm):
    """Liquid volume (ml) from the inner bottom up to a surface h_mm above it."""
    v, dz = 0.0, 0.05
    z = BOWL_BOTTOM
    while z < BOWL_BOTTOM + h_mm:
        r = inner_radius(z + dz / 2)
        v += math.pi * r * r * dz
        z += dz
    return v / 1000.0


def fill_height(ml):
    lo, hi = 0.0, 116.0
    for _ in range(60):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if volume_ml(mid) < ml else (lo, mid)
    return (lo + hi) / 2


def facts():
    candle, pendant = blackbody_rgb(CANDLE_K), blackbody_rgb(PENDANT_K)
    h12, h6 = fill_height(120.0), fill_height(60.0)
    d12 = 2 * inner_radius(BOWL_BOTTOM + h12 * 0.6)  # path across the bowl through the middle of a 12 cl pour
    out = {
        "glass": {
            "height_mm": GLASS_OUT[-1][1], "bowl_max_diameter_mm": round(2 * max(r for r, _ in GLASS_OUT), 1),
            "rim_diameter_mm": round(2 * GLASS_OUT[-1][0], 1), "foot_diameter_mm": round(2 * 38.5, 1),
            "wall_mm": WALL, "brim_volume_ml": round(volume_ml(GLASS_OUT[-1][1] - BOWL_BOTTOM - 0.5), 1),
            "fill_12cl_mm": round(h12, 1), "fill_6cl_mm": round(h6, 1),
            "path_12cl_mm": round(d12, 1),
        },
        "light": {"candle_K": CANDLE_K, "pendant_K": PENDANT_K,
                  "candle_rgb_linear": [round(c, 4) for c in candle], "pendant_rgb_linear": [round(c, 4) for c in pendant]},
        "ref_path_mm": REF_D * 1000,
        "wines": [],
    }
    for no, grape, place, style in WINES:
        sig = wine_sigma(no)
        out["wines"].append({
            "no": no, "grape": grape, "place": place, "style": style,
            "sigma_per_m": [round(s, 3) for s in sig],
            "swatch_linear": [round(c, 4) for c in transmit(sig, REF_D)],
            "candle_through_12cl": round(luminous_through(sig, d12 / 1000.0, candle), 4),
            "in_flight": no in FLIGHT,
        })
    return out


if args.facts:
    with open(args.facts, "w") as f:
        json.dump(facts(), f, indent=2, ensure_ascii=False)
    print("facts written", args.facts)
    sys.exit(0)


# ----------------------------------------------------------------------------- mesh helpers
def lathe(name, profile, segments=64, smooth=True):
    """Revolve (r, z) points (metres) around Z. Points with r == 0 become poles."""
    verts, rings = [], []
    for r, z in profile:
        if r <= 1e-9:
            rings.append([len(verts)])
            verts.append((0.0, 0.0, z))
        else:
            ring = []
            for i in range(segments):
                a = 2 * math.pi * i / segments
                ring.append(len(verts))
                verts.append((r * math.cos(a), r * math.sin(a), z))
            rings.append(ring)
    faces = []
    for ra, rb in zip(rings, rings[1:]):
        if len(ra) == 1 and len(rb) == 1:
            continue
        if len(ra) == 1:
            faces += [(ra[0], rb[i], rb[(i + 1) % segments]) for i in range(segments)]
        elif len(rb) == 1:
            faces += [(ra[i], rb[0], ra[(i + 1) % segments]) for i in range(segments)]
        else:
            faces += [(ra[i], rb[i], rb[(i + 1) % segments], ra[(i + 1) % segments]) for i in range(segments)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.validate()
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)  # closed solids: normals out (refraction needs it)
    bm.to_mesh(me)
    bm.free()
    me.update()
    if smooth:
        for p in me.polygons:
            p.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    scene.collection.objects.link(ob)
    return ob


def box(name, size, loc, mat, bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel > 0:
        m = o.modifiers.new("bevel", "BEVEL")
        m.width = bevel
        m.segments = 3
        o.data.polygons.foreach_set("use_smooth", [True] * len(o.data.polygons))
        m.harden_normals = True
    o.data.materials.append(mat)
    return o


def link(src, loc, name=None):
    o = src.copy()
    o.location = loc
    if name:
        o.name = name
    scene.collection.objects.link(o)
    return o


# ----------------------------------------------------------------------------- materials
def principled(name, base, rough, metallic=0.0, transmission=0.0, ior=1.45, spec=0.5, sss=0.0, sss_radius=None,
               emit=None):
    m = bpy.data.materials.new(name)  # Blender 5.2: new materials already carry a Principled BSDF node tree
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*base, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metallic
    b.inputs["Transmission Weight"].default_value = transmission
    b.inputs["IOR"].default_value = ior
    b.inputs["Specular IOR Level"].default_value = spec
    if sss:
        b.inputs["Subsurface Weight"].default_value = sss
        b.inputs["Subsurface Radius"].default_value = sss_radius or (1.0, 0.5, 0.25)
        b.inputs["Subsurface Scale"].default_value = 0.01
    if emit:
        b.inputs["Emission Color"].default_value = (*emit[0], 1)
        b.inputs["Emission Strength"].default_value = emit[1]
    return m


def absorber(m, sigma):
    """Add Beer-Lambert absorption to a material's volume: Cycles absorption = (1 - colour) * density (1/m)."""
    nt = m.node_tree
    dens = max(sigma)
    va = nt.nodes.new("ShaderNodeVolumeAbsorption")
    va.inputs["Color"].default_value = (*[1.0 - s / dens for s in sigma], 1)
    va.inputs["Density"].default_value = dens
    nt.links.new(va.outputs["Volume"], nt.nodes["Material Output"].inputs["Volume"])
    return m


def noisy_rough(m, lo, hi, scale):
    """Roughness that varies across the surface (fingerprints, wear) in object space (metres)."""
    nt = m.node_tree
    tc = nt.nodes.new("ShaderNodeTexCoord")
    n = nt.nodes.new("ShaderNodeTexNoise")
    n.inputs["Scale"].default_value = scale
    n.inputs["Detail"].default_value = 4.0
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.inputs["From Min"].default_value = 0.35
    mr.inputs["From Max"].default_value = 0.75
    mr.inputs["To Min"].default_value = lo
    mr.inputs["To Max"].default_value = hi
    nt.links.new(tc.outputs["Object"], n.inputs["Vector"])
    nt.links.new(n.outputs["Fac"], mr.inputs["Value"])
    nt.links.new(mr.outputs["Result"], nt.nodes["Principled BSDF"].inputs["Roughness"])
    return m


def grain_wood(name, dark, light, rough):
    """Oak: stretched noise along X for grain, bump from the same field."""
    m = principled(name, dark, rough)
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (2.0, 60.0, 60.0)
    wave = nt.nodes.new("ShaderNodeTexWave")
    wave.wave_type = "BANDS"
    wave.bands_direction = "X"
    wave.inputs["Scale"].default_value = 0.6
    wave.inputs["Distortion"].default_value = 6.0
    wave.inputs["Detail"].default_value = 6.0
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (*dark, 1)
    ramp.color_ramp.elements[1].color = (*light, 1)
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.15
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], wave.inputs["Vector"])
    nt.links.new(wave.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    nt.links.new(wave.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    return m


def plaster(name, base, var):
    m = principled(name, base, 0.92)
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    n = nt.nodes.new("ShaderNodeTexNoise")
    n.inputs["Scale"].default_value = 3.0
    n.inputs["Detail"].default_value = 8.0
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (*[c * (1 - var) for c in base], 1)
    ramp.color_ramp.elements[1].color = (*[min(1, c * (1 + var)) for c in base], 1)
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.25
    nt.links.new(tc.outputs["Object"], n.inputs["Vector"])
    nt.links.new(n.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    nt.links.new(n.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    return m


def flame_material(kelvin, strength):
    m = bpy.data.materials.new(f"flame{int(kelvin)}")
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.type == "BSDF_PRINCIPLED":
            nt.nodes.remove(n)
    em = nt.nodes.new("ShaderNodeEmission")
    bb = nt.nodes.new("ShaderNodeBlackbody")
    bb.inputs["Temperature"].default_value = kelvin
    em.inputs["Strength"].default_value = strength
    nt.links.new(bb.outputs["Color"], em.inputs["Color"])
    nt.links.new(em.outputs["Emission"], nt.nodes["Material Output"].inputs["Surface"])
    return m


MAT = {}


def mats():
    MAT["glass"] = noisy_rough(principled("glass", (1.0, 1.0, 1.0), 0.0, transmission=1.0, ior=GLASS_IOR), 0.0, 0.06, 14.0)
    # float glass: iron oxide makes thick edges green (absorption along the long path through the edge)
    MAT["float"] = absorber(principled("float", (1.0, 1.0, 1.0), 0.02, transmission=1.0, ior=GLASS_IOR), FLOAT_SIGMA)
    MAT["bottle"] = absorber(principled("bottle", (1.0, 1.0, 1.0), 0.08, transmission=1.0, ior=GLASS_IOR), (60.0, 22.0, 70.0))
    MAT["oak"] = grain_wood("oak", *OAK)
    MAT["wall"] = plaster("wall", (0.16, 0.085, 0.055), 0.25)
    MAT["wax"] = principled("wax", (0.30, 0.25, 0.20), 0.45, sss=0.10, sss_radius=(0.5, 0.28, 0.12))
    MAT["wick"] = principled("wick", (0.02, 0.015, 0.01), 0.8)
    MAT["flame"] = flame_material(CANDLE_K, 18.0)
    MAT["label"] = principled("label", (0.24, 0.20, 0.15), 0.85)
    MAT["label2"] = principled("label2", (0.10, 0.07, 0.05), 0.7)
    MAT["brass"] = principled("brass", (0.55, 0.38, 0.18), 0.35, metallic=1.0)
    MAT["bulb"] = flame_material(PENDANT_K, 40.0)
    MAT["iron"] = principled("iron", (0.03, 0.03, 0.03), 0.5, metallic=1.0)
    MAT["frame"] = principled("frame", (0.02, 0.03, 0.028), 0.55)  # shopfront timber painted near-black green
    MAT["silver"] = principled("silver", (0.92, 0.92, 0.9), 0.28, metallic=1.0)
    MAT["stone"] = plaster("stone", (0.10, 0.09, 0.08), 0.3)
    MAT["smoke"] = noisy_rough(absorber(principled("smoke", (1.0, 1.0, 1.0), 0.1, transmission=1.0, ior=GLASS_IOR), SMOKE_SIGMA), 0.20, 0.40, 30.0)
    for w in WINES:
        no = w[0]
        MAT[f"wine{no}"] = absorber(principled(f"wine{no}", (1.0, 1.0, 1.0), 0.0, transmission=1.0, ior=1.34),
                                    wine_sigma(no))


# ----------------------------------------------------------------------------- objects
def glass_profile():
    """The rendered glass as one closed lathe profile (r, z) in metres: outside foot to rim, the rim, inside down."""
    s = 0.001
    outer = [(r * s, z * s) for r, z in GLASS_OUT]
    inner = [((r - WALL) * s, z * s) for r, z in reversed(GLASS_OUT) if z >= BOWL_BOTTOM + 3]
    return outer + [(GLASS_OUT[-1][0] * s - WALL * s * 0.5, GLASS_OUT[-1][1] * s + 0.0004)] + inner + \
        [(inner_radius(BOWL_BOTTOM + 1.5) * s, (BOWL_BOTTOM + 1.5) * s), (0.0, BOWL_BOTTOM * s)]


def wine_profile(ml):
    """The rendered wine as a closed lathe profile (r, z) in metres: 0.03 mm inside the glass, ml millilitres deep."""
    s = 0.001
    h = fill_height(ml)
    zs = [BOWL_BOTTOM + h * i / 24 for i in range(25)]
    return [(0.0, BOWL_BOTTOM * s + 0.0001)] + [((inner_radius(z) - 0.03) * s, z * s) for z in zs[1:]] + \
        [(0.0, (BOWL_BOTTOM + h) * s)]


def wine_glass(loc, wine_no=None, ml=120.0, name="glass"):
    g = lathe(name, glass_profile(), 72)
    g.data.materials.append(MAT["glass"])
    g.location = loc
    parts = [g]
    if wine_no:
        lq = lathe(name + "_wine", wine_profile(ml), 72)
        lq.data.materials.append(MAT[f"wine{wine_no}"])
        lq.location = loc
        parts.append(lq)
    return parts


BOTTLE = [(0.0, 0.0), (36.0, 0.0), (38.5, 3.0), (39.0, 12.0), (39.0, 190.0), (37.0, 205.0), (30.0, 222.0),
          (20.0, 240.0), (15.0, 252.0), (14.4, 285.0), (15.6, 288.0), (15.6, 296.0), (14.0, 298.0), (0.0, 298.0)]


def bottle(loc, label=True):
    s = 0.001
    b = lathe("bottle", [(r * s, z * s) for r, z in BOTTLE], 48)
    b.data.materials.append(MAT["bottle"])
    b.location = loc
    if label:
        lab = lathe("label", [(0.0396, 0.060), (0.0396, 0.150)], 48)
        lab.data.materials.append(MAT["label"] if random.random() < 0.5 else MAT["label2"])
        lab.location = loc
        # open cylinder: give it thickness so it renders from both sides cleanly
        sol = lab.modifiers.new("t", "SOLIDIFY")
        sol.thickness = 0.0004
    return b


def candle(loc, height=0.075, radius=0.032, holder=False):
    """Pillar candle with a wax pool, a wick, a flame mesh (blackbody) and a small sphere light.
    holder=True stands it in a smoked-glass tumbler whose rim sits 6 mm under the flame."""
    s = 1.0
    h = height
    prof = [(0.0, 0.0), (radius, 0.0), (radius, h - 0.002), (radius - 0.003, h), (radius - 0.008, h - 0.004),
            (0.0, h - 0.006)]
    c = lathe("candle", [(r * s, z * s) for r, z in prof], 48)
    c.data.materials.append(MAT["wax"])
    c.location = loc
    wick = lathe("wick", [(0.0, h - 0.006), (0.0009, h - 0.006), (0.0008, h + 0.006), (0.0, h + 0.0065)], 12)
    wick.data.materials.append(MAT["wick"])
    wick.location = loc
    gap, fh, fr = FLAME
    fp = [(0.0, h + gap)] + [(fr * math.sin(math.pi * min(1.0, t / 0.35)) ** 0.8 * (1 - t) ** 0.6, h + gap + fh * t)
                             for t in [i / 16 for i in range(1, 16)]] + [(0.0, h + gap + fh)]
    fl = lathe("flame", fp, 24)
    fl.data.materials.append(MAT["flame"])
    fl.location = loc
    fl.visible_shadow = False
    L = bpy.data.objects.new("candle_light", bpy.data.lights.new("candle_light", "POINT"))
    L.data.shadow_soft_size = 0.004
    L.data.color = blackbody_rgb(CANDLE_K)
    L.data.energy = CANDLE_LIGHT[1]
    L.location = (loc[0], loc[1], loc[2] + h + CANDLE_LIGHT[0])
    scene.collection.objects.link(L)
    if holder:
        ro, wall, top = tumbler(radius, h)
        hp = [(0.0, 0.0), (ro, 0.0), (ro, top), (ro - wall, top), (ro - wall, 0.004), (0.0, 0.004)]
        cup = lathe("holder", hp, 48)
        cup.data.materials.append(MAT["smoke"])
        cup.location = loc
    return L


def pendant(loc, energy=26.0):
    """One tungsten bulb on a cord, brass cap; the bulb is a blackbody emitter plus a sphere light."""
    x, y, z = loc
    cord = lathe("cord", [(0.0, 0.0), (0.0025, 0.0), (0.0025, 1.2), (0.0, 1.2)], 12)
    cord.data.materials.append(MAT["iron"])
    cord.location = (x, y, z + 0.07)
    cap = lathe("cap", [(0.0, 0.0), (0.016, 0.0), (0.016, 0.05), (0.004, 0.07), (0.0, 0.07)], 32)
    cap.data.materials.append(MAT["brass"])
    cap.location = (x, y, z)
    bulb = lathe("bulb", [(0.0, -0.10), (0.03, -0.085), (0.045, -0.055), (0.038, -0.02), (0.014, 0.0), (0.0, 0.0)], 32)
    bulb.data.materials.append(MAT["bulb"])
    bulb.location = (x, y, z)
    bulb.visible_shadow = False
    L = bpy.data.objects.new("pendant_light", bpy.data.lights.new("pendant_light", "POINT"))
    L.data.shadow_soft_size = 0.035
    L.data.color = blackbody_rgb(PENDANT_K)
    L.data.energy = energy
    L.location = (x, y, z - 0.05)
    scene.collection.objects.link(L)
    return L


def counter(length=4.0, depth=COUNTER_DEPTH, top=TOP, x0=-2.0):
    """The glazier's oak cutting table, topped with a 19 mm float-glass slab; a back wall and a bottle shelf."""
    box("table", (length, depth - 0.04, 0.09), (x0 + length / 2, 0.0, top - SLAB - 0.045), MAT["oak"], bevel=0.004)
    box("apron", (length, 0.05, top - 0.11), (x0 + length / 2, -depth / 2 + 0.06, (top - 0.11) / 2), MAT["oak"], bevel=0.003)
    box("slab", (length, depth, SLAB), (x0 + length / 2, 0.0, top - SLAB / 2), MAT["float"], bevel=0.0015)
    box("floor", (12.0, 12.0, 0.02), (0.0, 0.0, -0.01), MAT["stone"])


def back_wall(y=BACK_WALL_Y, x0=-3.0, length=7.0, shelf_z=(1.35, 1.80), seed=3, wash=40.0):
    box("wall", (length, 0.1, 4.0), (x0 + length / 2, y + 0.05, 2.0), MAT["wall"])
    if wash:
        # a tungsten strip under the lowest shelf washes the wall below it: the warm field the wine is seen against
        L = bpy.data.objects.new("wash", bpy.data.lights.new("wash", "AREA"))
        L.data.shape = "RECTANGLE"
        L.data.size, L.data.size_y = length - 0.8, 0.03
        L.data.color = blackbody_rgb(PENDANT_K)
        L.data.energy = wash
        L.data.spread = math.radians(100)
        L.location = (x0 + length / 2, y - 0.03, shelf_z[0] - 0.02)
        L.rotation_euler = (math.radians(-25), 0.0, 0.0)  # tilted toward the wall
        L.visible_camera = False
        scene.collection.objects.link(L)
    rnd = random.Random(seed)
    for z in shelf_z:
        box("shelf", (length - 0.6, 0.24, 0.03), (x0 + length / 2, y - 0.12, z), MAT["oak"], bevel=0.003)
        x = x0 + 0.5
        while x < x0 + length - 0.5:
            bottle((x, y - 0.12 + rnd.uniform(-0.03, 0.03), z + 0.015), label=rnd.random() < 0.8)
            x += 0.084 + rnd.uniform(0.0, 0.05)


# ----------------------------------------------------------------------------- world, camera, render
def world(strength=0.004, color=(1.0, 0.62, 0.38)):
    w = bpy.data.worlds.new("room")
    scene.world = w
    bg = w.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (*color, 1)
    bg.inputs["Strength"].default_value = strength
    return bg


def fill_light(loc, size, energy, kelvin=PENDANT_K):
    L = bpy.data.objects.new("fill", bpy.data.lights.new("fill", "AREA"))
    L.data.size = size
    L.data.color = blackbody_rgb(kelvin)
    L.data.energy = energy
    L.location = loc
    L.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    L.visible_camera = False
    L.visible_glossy = False
    scene.collection.objects.link(L)
    return L


def camera(lens, fstop=None, focus=None):
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    scene.collection.objects.link(cam)
    scene.camera = cam
    cam.data.lens = lens
    cam.data.sensor_width = 36
    cam.data.sensor_fit = "AUTO"
    if fstop:
        cam.data.dof.use_dof = True
        cam.data.dof.aperture_fstop = fstop
        cam.data.dof.focus_distance = focus
    return cam


def level_aim(cam, loc, target, shift_y=0.0, shift_x=0.0):
    """Level camera (pitch 90 deg): yaw toward the target; vertical framing only through lens shift."""
    cam.location = loc
    dx, dy = target[0] - loc[0], target[1] - loc[1]
    cam.rotation_euler = (math.radians(90), 0.0, math.atan2(-dx, dy))
    cam.data.shift_y = shift_y
    cam.data.shift_x = shift_x


def render_settings(samples):
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.03
    scene.cycles.use_denoising = True
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
    scene.cycles.max_bounces = 12
    scene.cycles.diffuse_bounces = 3
    scene.cycles.glossy_bounces = 6
    scene.cycles.transmission_bounces = 12
    scene.cycles.volume_bounces = 2
    scene.cycles.transparent_max_bounces = 8
    scene.cycles.sample_clamp_indirect = 6.0
    scene.cycles.blur_glossy = 1.0
    scene.cycles.seed = 11
    scene.render.resolution_x, scene.render.resolution_y = W, H
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_depth = "8"
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"  # Blender 5.2 enum name (prefixed)
    scene.view_settings.exposure = 0.0
    # white-balanced for the tungsten pendant (as a photographer would): candles stay orange, wine keeps its colour
    scene.view_settings.use_white_balance = True
    scene.view_settings.white_balance_temperature = args.wb or WB_K
    scene.render.film_transparent = False


# ----------------------------------------------------------------------------- scenes
# The signature flight, kept pure (no bpy) so generative/flight_scene.py can hand the same numbers to the live scene.
FLIGHT_GAP = 0.24     # m between glasses along the counter
FLIGHT_WALL = (-4.0, 9.0)     # back wall: x0, length
FLIGHT_COUNTER = (-3.0, 6.0)  # counter: x0, length
FLIGHT_CAMS = {"wide": ((-0.66, -0.78, TOP + 0.13), (-0.66, 0.2), 50, 2.0, 0.70, 0.07),
               "tall": ((-0.62, -0.62, TOP + 0.14), (-0.62, 0.2), 35, 2.0, 0.55, 0.02)}
FLIGHT_PENDANT = ((0.0, 0.25, TOP + 0.80), 12.0)
FLIGHT_FILL = ((0.0, -2.5, 1.6), 3.0, 1.5)


def flight_layout():
    """Glasses (x, y, wine no.), candles ((x, y), height, radius; each in a tumbler) and the camera path (x0, x1)."""
    xs = [i * FLIGHT_GAP - 0.60 for i in range(len(FLIGHT))]
    glasses = [(x, -0.10 + 0.06 * (i % 2), no) for i, (x, no) in enumerate(zip(xs, FLIGHT))]
    candles = [((x + 0.015, 0.24 + 0.05 * (i % 2)), 0.080 + 0.006 * (i % 2), 0.024) for i, x in enumerate(xs)]
    return glasses, candles, (-0.66, xs[-1] + 0.06)


def backdrop_plate():
    """The flight-backdrop plate: a plane at the shelf bottles' depth, 2:1, that every flight camera sees only inside.

    Both cameras use the 36 mm gauge on the frame's larger side (Blender AUTO fit, three.js filmGauge), so at distance
    d the larger side spans 36/lens * d; shift is in the same unit. Covering the larger side both ways keeps any
    landscape viewport (wide camera) and any portrait one (tall camera) inside the plate, at every point of the path."""
    plane_y = BACK_WALL_Y - 0.12
    path = flight_layout()[2]
    lo, hi, half_x = [], [], 0.0
    for (_, cy, cz), _, lens, _, _, shift in FLIGHT_CAMS.values():
        d = plane_y - cy
        half, off = 18.0 / lens * d, shift * 36.0 / lens * d
        lo.append(cz + off - half)
        hi.append(cz + off + half)
        half_x = max(half_x, max(abs(path[0]), abs(path[1])) + half)
    h = max(max(hi) - min(lo), half_x)
    return {"plane_y": plane_y, "center": (0.0, plane_y, (max(hi) + min(lo)) / 2), "size": (2 * h, h)}


def backdrop_camera():
    """Camera for the plate: the wide flight camera's distance and height at the middle of the path, a lens wide
    enough for backdrop_plate(), and the aperture that blurs the bottles' plane as much as f/2 at 50 mm does."""
    (_, cy, cz), _, lens, fstop, focus, _ = FLIGHT_CAMS["wide"]
    p = backdrop_plate()
    d = p["plane_y"] - cy
    lens_p = 36.0 * d / p["size"][0]
    shift_p = (p["center"][2] - cz) * lens_p / (36.0 * d)
    # thin lens: a point on a plane at d, focused at s, blurs to a disc A (d - s)(d - f) / (d (s - f)) on that plane
    f0, f1 = lens / 1000.0, lens_p / 1000.0
    a1 = f0 / fstop * ((d - f0) / (focus - f0)) / ((d - f1) / (focus - f1))
    return ((0.0, cy, cz), (0.0, cy + 1.0), lens_p, f1 / a1, focus, shift_p)


def behind(cam, glass_xy, depth):
    """A point `depth` metres behind a glass on the camera's line of sight (so its flame shows through the wine)."""
    gx, gy = glass_xy
    d = Vector((gx - cam[0], gy - cam[1])).normalized()
    return (gx + d.x * depth, gy + d.y * depth)


def scene_counter():
    """Hero: three of the list at night on the glass-topped counter, a pale glass sharp in front, backlit by candles."""
    counter()
    back_wall()
    cams = {"wide": ((-0.02, -0.80, TOP + 0.12), (-0.02, 0.4), 50, 2.0, 0.70, 0.04),
            "tall": ((0.12, -0.55, TOP + 0.10), (0.12, 0.4), 35, 2.0, 0.44, 0.15)}
    cam = cams[args.variant][0]
    glasses = [(0.078, -0.12, 1), (0.195, 0.08, 10), (0.06, 0.30, 18)]
    for x, y, no in glasses:
        wine_glass((x, y, TOP), no, name=f"glass{no}")
    for (x, y, no), depth, h in [(glasses[0], 0.26, 0.110), (glasses[1], 0.24, 0.112), (glasses[2], 0.22, 0.118)]:
        candle((*behind(cam, (x, y), depth), TOP), height=h)   # bare pillars: the lit wax backlights the wine
    bottle((0.36, 0.52, TOP), label=True)
    pendant((0.25, 0.15, TOP + 0.78), energy=10.0)
    fill_light((0.0, -2.5, 1.6), 2.5, 1.5)
    world()
    scene.view_settings.exposure = 0.6
    return {"cams": cams}


def scene_flight():
    """Signature sequence: six of the list in a row along the counter, pale to dark; the camera tracks past them."""
    counter(x0=FLIGHT_COUNTER[0], length=FLIGHT_COUNTER[1])
    back_wall(x0=FLIGHT_WALL[0], length=FLIGHT_WALL[1])
    glasses, candles, path = flight_layout()
    for x, y, no in glasses:
        wine_glass((x, y, TOP), no, name=f"glass{no}")
    # a candle in a smoked tumbler behind every glass, flame at wine height: each wine is backlit as it passes
    for (x, y), h, r in candles:
        candle((x, y, TOP), height=h, radius=r, holder=True)
    pendant(FLIGHT_PENDANT[0], energy=FLIGHT_PENDANT[1])
    fill_light(*FLIGHT_FILL)
    world()
    scene.view_settings.exposure = 0.6
    return {"cams": FLIGHT_CAMS, "path": path}


def scene_single():
    """One glass of the list (--wine), a candle behind it on the line of sight, the room in soft focus."""
    counter()
    back_wall()
    cams = {"wide": ((0.0, -0.62, TOP + 0.115), (0.0, 0.4), 60, 2.0, 0.60, 0.10),
            "tall": ((0.0, -0.58, TOP + 0.12), (0.0, 0.4), 55, 2.0, 0.56, 0.02)}
    wine_glass((0.0, -0.02, TOP), args.wine, name="glass")
    candle((0.025, 0.24, TOP), height=0.108, radius=0.03)
    candle((-0.32, 0.55, TOP), height=0.07)
    candle((0.40, 0.70, TOP), height=0.09)
    pendant((0.2, 0.3, TOP + 0.80), energy=10.0)
    fill_light((0.0, -2.5, 1.6), 2.5, 1.5)
    world()
    scene.view_settings.exposure = 0.6
    return {"cams": cams}


def scene_backdrop():
    """flight-backdrop: the flight's room seen from the middle of the path, without the glasses or the counter, and
    with the candles and the pendant out of the picture (their light still falls on the wall). The live scene draws
    those in front of the plate, where their parallax is right; baked flames would slide against the live glasses."""
    scene_flight()
    for o in scene.objects:
        if o.name.startswith(("glass", "table", "apron", "slab")):
            o.hide_render = True
        elif o.type == "MESH" and o.name.startswith(("candle", "wick", "flame", "holder", "cord", "cap", "bulb")):
            o.visible_camera = False
    cam = backdrop_camera()
    return {"cams": {"wide": cam, "tall": cam}}


def scene_edge():
    """Story: the counter's front edge, close and level. 19 mm of float glass overhangs the oak by 2 cm; its face
    is lit through the slab's 0.68 m depth, so the iron in the glass shows as green (MAT["float"] absorber)."""
    counter()
    back_wall()
    wine_glass((0.06, -0.21, TOP), 13, name="glass13")
    for x, y, h in [(0.32, 0.05, 0.10), (-0.30, 0.18, 0.085), (0.62, 0.30, 0.07)]:
        candle((x, y, TOP), height=h)
    pendant((0.0, 0.10, TOP + 0.78), energy=10.0)
    fill_light((0.0, -2.5, 1.6), 2.5, 1.5)
    world()
    scene.view_settings.exposure = 0.6
    return {"cams": {"wide": ((-0.42, -0.80, TOP + 0.035), (0.20, -0.34), 50, 2.8, 0.62, 0.10),
                     "tall": ((-0.30, -0.78, TOP + 0.035), (0.12, -0.34), 50, 2.8, 0.58, 0.18)}}


def scene_shelf():
    back_wall(y=0.4, x0=-1.5, length=3.0, shelf_z=(0.95, 1.40), seed=5)
    counter(length=3.0, x0=-1.5, top=0.70)
    candle((0.15, -0.05, 0.70), height=0.09)
    pendant((-0.35, -0.10, 1.75), energy=20.0)
    fill_light((0.0, -2.5, 1.3), 2.5, 4.0)
    world()
    return {"cams": {"wide": ((0.0, -1.4, 1.15), (0.0, 0.4), 50, 2.8, 1.3, 0.0),
                     "tall": ((0.0, -1.3, 1.20), (0.0, 0.4), 40, 2.8, 1.2, 0.0)}}


def scene_window():
    """The shopfront at night from the street: painted timber frame, one large pane, silvered VERRE lettering
    on the inside of the glass, the lit room behind it."""
    # room behind the window (the counter runs parallel to the window, 1.6 m inside)
    counter(length=4.0, x0=-2.0)
    for o in [o for o in scene.objects if o.name.startswith(("table", "apron", "slab"))]:
        o.location.y += 1.6
    back_wall(y=3.2, x0=-3.0, length=6.0)
    box("side_l", (0.1, 3.0, 3.2), (-2.1, 1.75, 1.6), MAT["wall"])
    box("side_r", (0.1, 3.0, 3.2), (2.1, 1.75, 1.6), MAT["wall"])
    box("ceiling", (4.4, 3.0, 0.1), (0.0, 1.75, 3.15), MAT["wall"])
    for i, no in enumerate([1, 8, 13, 18]):
        wine_glass((-0.6 + i * 0.32, 1.55, TOP), no, name=f"g{no}")
    candle((-0.45, 1.75, TOP), 0.08)
    candle((0.35, 1.70, TOP), 0.06)
    pendant((-0.9, 1.7, TOP + 0.65), 26.0)
    pendant((0.9, 1.7, TOP + 0.65), 26.0)
    # facade: wall with an opening 3.0 x 2.4 m, sill at 0.5 m
    fw, fh, sill = 3.0, 2.4, 0.5
    box("facade_l", (4.0, 0.3, 7.0), (-fw / 2 - 2.0, 0.15, 3.5), MAT["stone"])
    box("facade_r", (4.0, 0.3, 7.0), (fw / 2 + 2.0, 0.15, 3.5), MAT["stone"])
    box("facade_t", (fw, 0.3, 7.0 - sill - fh), (0.0, 0.15, sill + fh + (7.0 - sill - fh) / 2), MAT["stone"])
    box("facade_b", (fw, 0.3, sill), (0.0, 0.15, sill / 2), MAT["stone"])
    t = 0.07
    for name, size, loc in [("fr_l", (t, 0.12, fh), (-fw / 2 + t / 2, 0.06, sill + fh / 2)),
                            ("fr_r", (t, 0.12, fh), (fw / 2 - t / 2, 0.06, sill + fh / 2)),
                            ("fr_t", (fw, 0.12, t), (0.0, 0.06, sill + fh - t / 2)),
                            ("fr_b", (fw, 0.16, 0.12), (0.0, 0.04, sill + 0.06)),
                            ("transom", (fw, 0.12, 0.05), (0.0, 0.06, sill + fh - 0.55))]:
        box(name, size, loc, MAT["frame"], bevel=0.006)
    box("pane", (fw - 2 * t, 0.010, fh - 0.12 - t), (0.0, 0.06, sill + 0.12 + (fh - 0.12 - t) / 2), MAT["glass"])
    # silvered lettering, applied on the inside face of the pane (read correctly from the street)
    cu = bpy.data.curves.new("verre_txt", "FONT")
    cu.body = "VERRE"
    cu.align_x = "CENTER"
    cu.size = 0.30
    cu.extrude = 0.0006
    cu.space_character = 1.25
    txt = bpy.data.objects.new("verre_txt", cu)
    scene.collection.objects.link(txt)
    txt.rotation_euler = (math.radians(90), 0.0, 0.0)
    txt.location = (0.0, 0.0675, sill + fh - 0.48)
    txt.data.materials.append(MAT["silver"])
    # street side: pavement
    box("pavement", (10.0, 3.0, 0.02), (0.0, -1.5, 0.0), MAT["stone"])
    lamp = bpy.data.objects.new("street_lamp", bpy.data.lights.new("street_lamp", "AREA"))
    lamp.data.shape = "DISK"
    lamp.data.size = 0.16
    lamp.data.color = blackbody_rgb(3200.0)
    lamp.data.energy = 170.0
    lamp.location = (1.6, -4.1, 3.4)  # off-frame right: its mirror image lands on the lettering
    lamp.rotation_euler = (Vector((0.0, 0.07, 2.4)) - lamp.location).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(lamp)
    world(strength=0.02, color=(0.20, 0.24, 0.32))  # night street ambient, cool and dim
    return {"cams": {"wide": ((-1.25, -3.1, 1.40), (0.25, 0.0), 35, 4.0, 3.4, 0.12),
                     "tall": ((-0.95, -2.9, 1.40), (0.15, 0.0), 30, 4.0, 3.1, 0.13)}}


SCENES = {"counter": scene_counter, "flight": scene_flight, "window": scene_window, "shelf": scene_shelf,
          "single": scene_single, "edge": scene_edge, "backdrop": scene_backdrop}


def main():
    mats()
    render_settings(args.samples)
    info = SCENES[args.scene]()
    loc, target, lens, fstop, focus, shift = info["cams"][args.variant]
    cam = camera(lens, fstop, focus)
    level_aim(cam, Vector(loc), target, shift)
    out = os.path.abspath(args.out) if args.out else os.path.abspath(f"{args.scene}-{args.variant}.png")

    if args.scene != "flight" or not (args.seq or args.frame_at is not None):
        scene.render.filepath = out
        bpy.ops.render.render(write_still=True)
        return

    # Signature sequence: a level dolly along the flight, pale to dark, eased at both ends.
    x0, x1 = info["path"]
    n = args.frames
    frame_at = args.frame_at
    if frame_at is not None:
        jobs: list[tuple[int | None, float]] = [(None, float(frame_at))]
    else:
        last = n - 1 if args.end < 0 else min(args.end, n - 1)
        jobs = [(f, f / max(1, n - 1)) for f in range(args.start, last + 1)]
    if args.seq:
        os.makedirs(out, exist_ok=True)
    for f, u in jobs:
        e = 0.5 - 0.5 * math.cos(math.pi * u)
        x = x0 + (x1 - x0) * e
        level_aim(cam, Vector((x, loc[1], loc[2])), (x + target[0] - loc[0], target[1]), shift)
        scene.render.filepath = out if f is None else os.path.join(out, f"f_{f:04d}.png")
        if f is not None and args.skip_existing and os.path.exists(scene.render.filepath):
            continue
        bpy.ops.render.render(write_still=True)


main()
