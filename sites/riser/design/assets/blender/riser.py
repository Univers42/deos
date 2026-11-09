# pyright: reportMissingImports=false
# bpy, bmesh, mathutils and numpy exist only inside Blender's bundled Python: run with `blender -b … -P`.
"""RISER — the procedural stovetop brewer, its studio environment, its GLB and its Cycles stills (Blender 5.2.2).

Always pass --python-exit-code 1 (without it Blender exits 0 when this script raises):

  B="nice -n 10 blender -b --factory-startup --python-exit-code 1 -P riser.py --"
  $B --mode hdri   --out ../raw/riser-studio-2k.hdr --res 2048x1024          # the studio light, as an equirect HDR
  $B --mode export --out ../../../public/models/riser.glb                   # GLB + riser.model.json (measurements)
  $B --mode still  --hdri ../raw/riser-studio-2k.hdr --shot hero --res 1600x1600 --samples 64 --out ../raw/stills/hero.png

Units: the model is built in millimetres and scaled to metres (glTF's unit). Every number the site prints is
computed here from the same profiles that make the mesh, and written to riser.model.json by --mode export.

Coordinates: Blender Z up, front = -Y (the glTF/three.js front, +Z in three after the exporter's Y-up conversion).
The handle points +X in the model's own frame; HERO_YAW turns the whole model so the default view is a
three-quarter view with the handle reaching right and slightly toward the camera.

Materials are Principled-only with flat PBR values (they export to glTF). Two small textures are generated
here with numpy (not procedural nodes, which would not export): a greyscale wood grain, tinted per species by
baseColorFactor, and a perforation pattern for the filter plates.
"""
import argparse
import json
import math
import os
import struct
import sys
from typing import NamedTuple

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector

MM = 0.001
HERO_YAW = -30.0  # degrees about the vertical axis, baked into the export

# Angles in the model's own frame (0 = +X, the handle); -90 = the front (-Y)
A_HANDLE, A_SPOUT, A_VALVE, A_TICKS = 0.0, 180.0, -120.0, -80.0

# ----------------------------------------------------------------------------- profiles (r, z) in mm
# The boiler: deep-drawn steel, 1.2 mm wall, foot radius, shoulder and threaded neck.
# The wall leans in by 2.4 mm over its height: a wide, stable foot on the hob.
BOILER = [(0, 0.8), (36, 0.2), (43.6, 0.0), (45.4, 0.5), (46.0, 1.8), (43.6, 51.5), (43.3, 53.6),
          (42.6, 55.2), (42.6, 58.0), (42.3, 58.4), (41.7, 58.4), (41.4, 58.0), (41.4, 55.4),
          (42.1, 53.6), (42.4, 51.5), (44.8, 2.4), (43.6, 1.2), (0, 1.2)]
BOILER_WALL_OUT = ((46.0, 1.8), (43.6, 51.5))
BOILER_WALL_IN = ((44.8, 2.4), (42.4, 51.5))
BOILER_IN_R, BOILER_FLOOR = 42.4, 1.2   # BOILER_IN_R: the narrowest inner radius (at the shoulder)
VALVE_Z = 33.0          # valve axis height; the fill line is the bottom of its bore
VALVE_BORE_R = 2.0
# The funnel basket: flange on the boiler rim, 22 mm cup, perforated floor, tube to 6 mm above the floor.
BASKET = [(4.9, 6.0), (5.5, 6.0), (5.5, 35.0), (6.2, 35.4), (36.2, 35.4), (37.0, 36.2), (37.0, 58.4),
          (43.0, 58.4), (43.4, 58.8), (43.0, 59.2), (36.4, 59.2), (36.4, 36.6), (35.8, 36.0), (4.9, 36.0)]
BASKET_CUP = (36.4, 36.0, 59.2)   # inner radius, floor top, rim (z)
TUBE_R = 5.5
# The seal and filter plate under the upper chamber.
GASKET = [(34.0, 59.2), (41.6, 59.2), (41.8, 59.6), (41.8, 61.8), (41.6, 62.2), (34.0, 62.2)]
PLATE = [(0, 60.2), (33.6, 60.2), (34.0, 59.9), (33.6, 59.6), (0, 59.6)]
# The collar: 24-facet grip that screws over the boiler neck; its top is the floor of the glass chamber.
COLLAR = [(42.8, 56.0), (44.6, 56.0), (45.6, 57.0), (45.6, 71.0), (44.8, 72.0), (39.8, 72.0), (39.8, 70.5),
          (6.0, 70.5), (6.0, 68.5), (42.0, 68.5), (42.8, 67.7)]
CHAMBER_FLOOR = 70.5
COLLAR_FACETS = 24
# The visible silicone line between collar and glass.
SEAL = [(39.8, 72.0), (44.2, 72.0), (44.6, 72.5), (44.6, 74.5), (44.2, 75.0), (39.8, 75.0)]
# Borosilicate glass, 2.2 mm wall.
GLASS = [(39.8, 75.0), (41.6, 75.0), (42.0, 75.4), (42.0, 146.6), (41.6, 147.0), (40.2, 147.0), (39.8, 146.6),
         (39.8, 75.4)]
GLASS_IN_R, GLASS_OUT_R = 39.8, 42.0
# The column: coffee leaves through the dark slot band under its cap.
COLUMN = [(4.3, 62.0), (5.5, 62.0), (5.5, 118.6), (6.4, 119.0), (6.4, 121.4), (7.0, 122.2), (7.0, 123.6),
          (5.4, 125.6), (0, 126.0)]
COLUMN_TOP = 119.0      # the slots: coffee above this height runs back down the column
COLUMN_SLOT = (119.0, 121.4)
# The top rim (clamps the glass; carries the spout).
RIM = [(42.1, 144.5), (43.6, 144.5), (44.4, 145.3), (44.4, 153.0), (43.6, 154.0), (39.6, 154.0), (39.0, 153.2),
       (39.0, 147.6), (42.1, 147.6)]
# The lid: domed shell with a plug ring.
LID = [(0, 160.0), (18, 159.4), (32, 157.6), (40, 155.6), (43.2, 154.8), (43.6, 154.3), (43.2, 154.0),
       (38.6, 154.0), (38.6, 151.2), (38.0, 150.8), (37.4, 151.2), (37.4, 153.4), (31.5, 156.6), (17.5, 158.4),
       (0, 158.9)]
KNOB = [(0, 159.5), (6.0, 159.5), (6.5, 160.5), (5.2, 162.5), (5.0, 163.5), (8.5, 167.0), (9.4, 170.0),
        (8.6, 172.6), (6.0, 174.0), (0, 174.4)]
# The handle, along its own axis t (mm from the ferrule's start).
HANDLE_WOOD = [(0, 8.0), (7.6, 8.0), (8.2, 8.6), (8.4, 14.0), (9.6, 38.0), (10.2, 58.0), (9.6, 76.0),
               (8.2, 83.0), (5.5, 85.6), (0, 86.0)]
FERRULE = [(6.8, 0.0), (8.4, 0.0), (8.9, 0.5), (8.9, 7.5), (8.4, 8.2), (6.8, 8.2)]
HANDLE_ROOT = (47.0, 64.0)      # x, z where the ferrule starts
HANDLE_TILT = 10.0              # degrees above horizontal
SPOUT = dict(depth=6.5, lift=1.6, power=10)
TICKS = [(50, 10.0), (100, 18.0), (150, 10.0), (200, 18.0)]  # (ml, arc width in degrees)

# ----------------------------------------------------------------------------- finishes (flat PBR, linear)
class Finish(NamedTuple):
    satin: tuple[float, float, float]     # base colour (linear) of the satin steel
    satin_r: float                        # its roughness
    polish: tuple[float, float, float]    # polished steel (rims, lid edge)
    polish_r: float


FINISHES = {
    "steel":    Finish(satin=(0.62, 0.62, 0.63), satin_r=0.30, polish=(0.70, 0.70, 0.71), polish_r=0.14),
    "graphite": Finish(satin=(0.055, 0.055, 0.06), satin_r=0.34, polish=(0.07, 0.07, 0.075), polish_r=0.18),
}
WOODS = {"walnut": (0.215, 0.115, 0.066), "ash": (0.66, 0.53, 0.38)}
SILICONE = (0.035, 0.13, 0.52)      # cobalt silicone (linear); the brand's one owned colour
BRASS = (0.80, 0.56, 0.30)

# ----------------------------------------------------------------------------- args
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ap = argparse.ArgumentParser(prog="riser.py")
ap.add_argument("--mode", choices=["hdri", "export", "still"], required=True)
ap.add_argument("--out", required=True)
ap.add_argument("--res", default="1600x1600")
ap.add_argument("--samples", type=int, default=64)
ap.add_argument("--hdri", help="studio .hdr for --mode still (from --mode hdri)")
ap.add_argument("--shot", default="hero",
                help="hero | exploded | back | glass | handle | section | top")
ap.add_argument("--finish", default="steel", choices=sorted(FINISHES))
ap.add_argument("--wood", default="walnut", choices=sorted(WOODS))
ap.add_argument("--coffee", type=float, default=0.0, help="coffee in the glass, ml (0 = empty)")
ap.add_argument("--segments", type=int, default=64)
ap.add_argument("--elevation", type=float, default=10.0)
ap.add_argument("--fill", type=float, default=0.92, help="share of the short side the turn sphere fills")
ap.add_argument("--fov", type=float, default=30.0, help="vertical field of view, degrees (three.js camera fov)")
ap.add_argument("--studio", default="cool", choices=["cool", "warm", "night"],
                help="--mode hdri: the light. cool = the product studio used by the site; warm and night exist "
                     "only for the rejected concept tiles")
ap.add_argument("--page", default="#eef0f3",
                help="page colour behind the product: rays that pass through the glass see it, as the live canvas "
                     "does with scene.background set to the page colour")
ap.add_argument("--flame", action="store_true", help="a blue gas ring under the boiler (concept tile C only)")
ap.add_argument("--save-blend")
args = ap.parse_args(argv)
W, H = (int(v) for v in args.res.lower().split("x"))
OUT = os.path.abspath(args.out)
os.makedirs(os.path.dirname(OUT), exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
TEX_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "raw", "tex")


# ----------------------------------------------------------------------------- helpers
def link(obj, parent=None):
    scene.collection.objects.link(obj)
    if parent is not None:
        obj.parent = parent
    return obj


def empty(name, parent=None):
    return link(bpy.data.objects.new(name, None), parent)


def lathe(name, profile, mat_for_segment, segments=None, closed=False, smooth_angle=35.0, deform=None,
          flat_sides=False, parent=None, scale=MM):
    """Revolve a (r, z) profile about Z. mat_for_segment(i) gives the material index of the band between
    profile points i and i+1. Points with r == 0 collapse to one vertex (a fan). UVs: u around (0..1),
    v along the profile length (0..1). deform(r, z, theta) -> (r, z) shapes the ring (the spout)."""
    seg = segments or args.segments
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    lengths = [0.0]
    for (r0, z0), (r1, z1) in zip(profile, profile[1:] + ([profile[0]] if closed else [])):
        lengths.append(lengths[-1] + math.hypot(r1 - r0, z1 - z0))
    total = lengths[-1] or 1.0
    rings = []
    for (r, z) in profile:
        if r == 0:
            rings.append([bm.verts.new((0.0, 0.0, z * scale))] * seg)
            continue
        ring = []
        for i in range(seg):
            th = 2 * math.pi * i / seg
            rr, zz = deform(r, z, th) if deform else (r, z)
            ring.append(bm.verts.new((rr * math.cos(th) * scale, rr * math.sin(th) * scale, zz * scale)))
        rings.append(ring)
    pairs = list(range(len(profile) - 1)) + ([len(profile) - 1] if closed else [])
    for k in pairs:
        a, b = rings[k], rings[(k + 1) % len(profile)]
        v0, v1 = lengths[k] / total, lengths[k + 1] / total
        for i in range(seg):
            j = (i + 1) % seg
            quad = [a[i], a[j], b[j], b[i]]
            uvs = [(i / seg, v0), ((i + 1) / seg, v0), ((i + 1) / seg, v1), (i / seg, v1)]
            keep = [(v, t) for n, (v, t) in enumerate(zip(quad, uvs)) if quad.index(v) == n]
            if len(keep) < 3:
                continue
            try:
                f = bm.faces.new([v for v, _ in keep])
            except ValueError:
                continue
            f.material_index = mat_for_segment(k)
            for loop, (_, t) in zip(f.loops, keep):
                loop[uv].uv = t
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    me.shade_smooth()
    me.set_sharp_from_angle(angle=math.radians(smooth_angle))
    if flat_sides:
        pass
    obj = bpy.data.objects.new(name, me)
    return link(obj, parent)


def box(name, lo, hi, bevel, parent=None):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co = Vector([(lo[i] + (hi[i] - lo[i]) * (v.co[i] + 0.5)) * MM for i in range(3)])
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    obj = link(bpy.data.objects.new(name, me), parent)
    mod = obj.modifiers.new("Bevel", "BEVEL")
    mod.width = bevel * MM
    mod.segments = 3
    mod.limit_method = "NONE"
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=mod.name)
    obj.data.shade_smooth()
    obj.data.set_sharp_from_angle(angle=math.radians(40))
    return obj


def place_along(obj, origin_mm, direction):
    """Point the object's local +Z along `direction`, with its local origin at origin_mm."""
    d = Vector(direction).normalized()
    rot = Vector((0, 0, 1)).rotation_difference(d).to_matrix().to_4x4()
    obj.matrix_world = Matrix.Translation(Vector(origin_mm) * MM) @ rot


def ring_volume(profile_r_in, z0, z1):
    return math.pi * profile_r_in ** 2 * (z1 - z0)


def wall_r(wall, z):
    (r0, z0), (r1, z1) = wall
    return r0 + (r1 - r0) * (z - z0) / (z1 - z0)


def boiler_water_mm3(z_top, steps=2000):
    """Inside the tapered boiler, from its floor to z_top, minus the funnel tube that dips into the water."""
    vol, dz = 0.0, (z_top - BOILER_FLOOR) / steps
    for i in range(steps):
        z = BOILER_FLOOR + (i + 0.5) * dz
        vol += math.pi * wall_r(BOILER_WALL_IN, max(z, BOILER_WALL_IN[0][1])) ** 2 * dz
    return vol - ring_volume(TUBE_R, 6.0, z_top)


# ----------------------------------------------------------------------------- textures (numpy, saved as JPEG/PNG)
def save_image(name, rgb, path, fmt="JPEG"):
    h, w, _ = rgb.shape
    img = bpy.data.images.new(name, w, h, alpha=False)
    px = np.ones((h, w, 4), dtype=np.float32)
    px[..., :3] = rgb[::-1]  # Blender rows are bottom-up
    img.pixels.foreach_set(px.ravel())
    img.filepath_raw = path
    img.file_format = fmt
    if fmt == "JPEG":
        bpy.context.scene.render.image_settings.quality = 88
    img.save()
    bpy.data.images.remove(img)
    return path


def wood_texture(path):
    """Greyscale long grain (light, so baseColorFactor tints it per species). u = around, v = along."""
    rng = np.random.default_rng(7)
    h, w = 512, 512
    v = np.linspace(0, 1, h)[:, None]
    u = np.linspace(0, 1, w, endpoint=False)[None, :]
    wobble = sum(a * np.sin(2 * np.pi * (f * v + p)) for a, f, p in
                 [(0.035, 1.3, rng.random()), (0.012, 4.1, rng.random()), (0.004, 11.0, rng.random())])
    phase = 2 * np.pi * (u * 9 + wobble)
    rings = 0.5 + 0.5 * np.sin(phase + 0.9 * np.sin(phase * 2.3))
    fine = 0.5 + 0.5 * np.sin(2 * np.pi * (u * 61 + wobble * 3.0))
    pores = rng.random((h, w)) ** 6
    val = 0.86 - 0.20 * rings ** 3 - 0.05 * fine - 0.10 * pores
    val = np.clip(val, 0, 1)
    rgb = np.repeat(val[..., None], 3, axis=2).astype(np.float32)
    return save_image("wood_grain", rgb, path)


def perforation_texture(path):
    """Steel disc with a hexagonal field of 1.6 mm holes (dark), in UV space of a lathe (u around, v radial)."""
    h = w = 256
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    cell = 14.0
    row = np.floor(yy / (cell * 0.866))
    xs = xx + (row % 2) * cell / 2
    dx = (xs % cell) - cell / 2
    dy = (yy % (cell * 0.866)) - cell * 0.433
    hole = (dx * dx + dy * dy) < 9.0
    base = np.full((h, w), 0.78, dtype=np.float32)
    base[hole] = 0.05
    rgb = np.repeat(base[..., None], 3, axis=2)
    return save_image("perforation", rgb, path, fmt="PNG")


# ----------------------------------------------------------------------------- materials
def principled(name, base, metallic=0.0, rough=0.5, transmission=0.0, ior=1.5, coat=0.0):
    m = bpy.data.materials.new(name)  # Blender 5.2: new materials carry a Principled BSDF node tree
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*base, 1.0)
    b.inputs["Metallic"].default_value = metallic
    b.inputs["Roughness"].default_value = rough
    b.inputs["IOR"].default_value = ior
    if transmission:
        b.inputs["Transmission Weight"].default_value = transmission
    if coat:
        b.inputs["Coat Weight"].default_value = coat
        b.inputs["Coat Roughness"].default_value = 0.08
    return m


def textured(m, path, tint=None):
    """Image texture into Base Color. For export the tint stays out of the node tree (it is written as
    baseColorFactor into the GLB afterwards); for rendering it is multiplied in."""
    nt = m.node_tree
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(path, check_existing=True)
    b = nt.nodes["Principled BSDF"]
    if tint is None:
        nt.links.new(tex.outputs["Color"], b.inputs["Base Color"])
    else:
        mix = nt.nodes.new("ShaderNodeMix")
        mix.data_type = "RGBA"
        mix.blend_type = "MULTIPLY"
        mix.inputs["Factor"].default_value = 1.0
        nt.links.new(tex.outputs["Color"], mix.inputs["A"])
        mix.inputs["B"].default_value = (*tint, 1.0)
        nt.links.new(mix.outputs["Result"], b.inputs["Base Color"])
    return m


def build_materials(for_export):
    os.makedirs(TEX_DIR, exist_ok=True)
    wood_path = os.path.join(TEX_DIR, "riser-wood-grain.jpg")
    perf_path = os.path.join(TEX_DIR, "riser-perforation.png")
    if not os.path.exists(wood_path):
        wood_texture(wood_path)
    if not os.path.exists(perf_path):
        perforation_texture(perf_path)
    f = FINISHES[args.finish]
    M = {
        "steel_satin": principled("steel_satin", f.satin, 1.0, f.satin_r),
        "steel_polished": principled("steel_polished", f.polish, 1.0, f.polish_r),
        "steel_inner": principled("steel_inner", (0.60, 0.60, 0.61), 1.0, 0.38),
        "glass": principled("glass", (1.0, 1.0, 1.0), 0.0, 0.02, transmission=1.0, ior=1.47),
        "silicone": principled("silicone", SILICONE, 0.0, 0.52),
        "brass": principled("brass", BRASS, 1.0, 0.28),
        "print": principled("print", (0.86, 0.86, 0.84), 0.0, 0.55),
        "slot": principled("slot", (0.012, 0.012, 0.012), 0.0, 0.6),
        "coffee": principled("coffee", (0.075, 0.032, 0.012), 0.0, 0.06, coat=0.0),
        "wood": textured(principled("wood", (1, 1, 1), 0.0, 0.48), wood_path,
                         None if for_export else WOODS[args.wood]),
        "perforated": textured(principled("perforated", (1, 1, 1), 1.0, 0.36), perf_path),
    }
    return M, wood_path


# ----------------------------------------------------------------------------- the model
def spout_deform(r, z, th):
    k = max(0.0, math.cos(th - math.radians(A_SPOUT))) ** SPOUT["power"]
    w = min(1.0, max(0.0, (z - 147.0) / 6.0))  # only the upper part of the rim flares
    return r + SPOUT["depth"] * k * w, z + SPOUT["lift"] * k * w * (1 if z > 152 else 0.4)


def build_model(M, coffee_ml=0.0):
    """Returns (root, parts) — parts: name -> empty. Materials are slotted per object."""
    root = empty("riser")
    parts = {n: empty(n, root) for n in ("boiler", "basket", "seal_plate", "upper", "lid")}

    def mats(obj, *names):
        for n in names:
            obj.data.materials.append(M[n])
        return obj

    # boiler: outside satin, inside a duller steel; the bands after the rim are the inside
    inner_from = BOILER.index((41.7, 58.4))
    mats(lathe("boiler_shell", BOILER, lambda k: 0 if k < inner_from else 1, parent=parts["boiler"]),
         "steel_satin", "steel_inner")
    # the safety valve: a brass hex nut, a domed cap and a pin, on the boiler side
    valve = empty("valve", parts["boiler"])
    nut = mats(lathe("valve_nut", [(2.0, 0.0), (5.2, 0.0), (5.2, 3.0), (4.6, 3.6), (2.0, 3.6)],
                     lambda _: 0, segments=6, smooth_angle=20, parent=valve), "brass")
    cap = mats(lathe("valve_cap", [(0, 3.4), (3.6, 3.4), (3.6, 5.8), (3.0, 7.0), (1.2, 7.3), (1.0, 8.4),
                                   (0.6, 8.8), (0, 8.8)], lambda _: 0, segments=32, parent=valve), "brass")
    th = math.radians(A_VALVE)
    place_along(valve, (wall_r(BOILER_WALL_OUT, VALVE_Z) - 0.4) * Vector((math.cos(th), math.sin(th), 0)) +
                Vector((0, 0, VALVE_Z)),
                (math.cos(th), math.sin(th), 0))
    # funnel basket: steel, perforated floor (the band at the cup floor top)
    floor_band = BASKET.index((35.8, 36.0))
    mats(lathe("basket_shell", BASKET, lambda k: 1 if k == floor_band else 0, closed=True,
               parent=parts["basket"]), "steel_polished", "perforated")
    # seal + filter plate (under the collar when assembled)
    mats(lathe("gasket", GASKET, lambda _: 0, closed=True, parent=parts["seal_plate"]), "silicone")
    mats(lathe("filter_plate", PLATE, lambda _: 0, parent=parts["seal_plate"]), "perforated")
    # the upper chamber: collar (24 facets), seal line, glass, ticks, column, rim, handle
    mats(lathe("collar", COLLAR, lambda _: 0, closed=True, segments=COLLAR_FACETS, smooth_angle=12,
               parent=parts["upper"]), "steel_polished")
    mats(lathe("seal_line", SEAL, lambda _: 0, closed=True, parent=parts["upper"]), "silicone")
    mats(lathe("glass", GLASS, lambda _: 0, closed=True, segments=96, smooth_angle=50, parent=parts["upper"]),
         "glass")
    slot_band = COLUMN.index((6.4, 119.0))
    mats(lathe("column", COLUMN, lambda k: 1 if k == slot_band else 0, segments=32, parent=parts["upper"]),
         "steel_polished", "slot")
    mats(lathe("rim", RIM, lambda _: 0, closed=True, deform=spout_deform, segments=96, parent=parts["upper"]),
         "steel_polished")
    for ml, width in TICKS:
        z = CHAMBER_FLOOR + ml * 1000.0 / chamber_mm2()
        tick = tick_mesh(f"tick_{ml}", z, width, parts["upper"])
        mats(tick, "print")
    handle = empty("handle", parts["upper"])
    mats(lathe("ferrule", FERRULE, lambda _: 0, closed=True, segments=32, parent=handle), "steel_polished")
    mats(lathe("handle_wood", HANDLE_WOOD, lambda _: 0, segments=40, parent=handle), "wood")
    t = math.radians(HANDLE_TILT)
    place_along(handle, (HANDLE_ROOT[0], 0, HANDLE_ROOT[1]), (math.cos(t), 0, math.sin(t)))
    mats(box("bracket", (43.0, -6.0, 61.6), (49.0, 6.0, 66.4), 1.0, parts["upper"]), "steel_polished")
    # lid + knob
    mats(lathe("lid_shell", LID, lambda _: 0, closed=True, segments=96, parent=parts["lid"]), "steel_polished")
    mats(lathe("knob", KNOB, lambda _: 0, segments=40, parent=parts["lid"]), "wood")
    # coffee: an annulus around the column, its origin on the chamber floor so a builder can scale it in Y
    coffee = mats(lathe("coffee", [(TUBE_R + 0.1, 0.0), (GLASS_IN_R - 0.1, 0.0),
                                   (GLASS_IN_R - 0.1, max(coffee_ml, 150.0) * 1000.0 / chamber_mm2()),
                                   (TUBE_R + 0.1, max(coffee_ml, 150.0) * 1000.0 / chamber_mm2())],
                        lambda _: 0, closed=True, segments=96, smooth_angle=50, parent=parts["upper"]), "coffee")
    coffee.location = (0, 0, CHAMBER_FLOOR * MM)
    coffee.scale = (1, 1, (coffee_ml / 150.0) if coffee_ml else 1.0)
    root.rotation_euler = (0, 0, math.radians(HERO_YAW))
    bpy.context.view_layer.update()
    return root, parts, coffee


def chamber_mm2():
    """Free cross-section of the glass chamber around the column, mm²: 1 mm of height holds this many mm³."""
    return math.pi * (GLASS_IN_R ** 2 - TUBE_R ** 2)


def tick_mesh(name, z, width_deg, parent):
    """A printed graduation: a 0.7 mm band, 0.08 mm proud of the glass, centred on A_TICKS."""
    seg = 8
    bm = bmesh.new()
    r = GLASS_OUT_R + 0.08
    a0 = math.radians(A_TICKS - width_deg / 2)
    a1 = math.radians(A_TICKS + width_deg / 2)
    top, bot = [], []
    for i in range(seg + 1):
        a = a0 + (a1 - a0) * i / seg
        bot.append(bm.verts.new((r * math.cos(a) * MM, r * math.sin(a) * MM, (z - 0.35) * MM)))
        top.append(bm.verts.new((r * math.cos(a) * MM, r * math.sin(a) * MM, (z + 0.35) * MM)))
    for i in range(seg):
        bm.faces.new([bot[i], bot[i + 1], top[i + 1], top[i]])
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    return link(bpy.data.objects.new(name, me), parent)


# ----------------------------------------------------------------------------- measurements
def world_points(objs):
    dg = bpy.context.evaluated_depsgraph_get()
    pts = []
    for o in objs:
        if o.type != "MESH":
            continue
        ev = o.evaluated_get(dg)
        me = ev.to_mesh()
        co = np.empty(len(me.vertices) * 3)
        me.vertices.foreach_get("co", co)
        m = np.array(ev.matrix_world)
        pts.append(co.reshape(-1, 3) @ m[:3, :3].T + m[:3, 3])
        ev.to_mesh_clear()
    return np.concatenate(pts)


def meshes_under(obj):
    return [o for o in obj.children_recursive if o.type == "MESH"]


def measure(root, parts, coffee):
    hide = {coffee.name}
    allm = [o for o in meshes_under(root) if o.name not in hide]
    p = world_points(allm) / MM
    lo, hi = p.min(axis=0), p.max(axis=0)
    zc = (lo[2] + hi[2]) / 2
    r_axis = float(np.sqrt(p[:, 0] ** 2 + p[:, 1] ** 2 + (p[:, 2] - zc) ** 2).max())
    radial = np.sqrt(p[:, 0] ** 2 + p[:, 1] ** 2)
    fill_z = VALVE_Z - VALVE_BORE_R
    boiler_ml = boiler_water_mm3(fill_z) / 1000.0
    basket_ml = ring_volume(BASKET_CUP[0], BASKET_CUP[1], BASKET_CUP[2]) / 1000.0
    chamber_ml = chamber_mm2() * (COLUMN_TOP - CHAMBER_FLOOR) / 1000.0
    yaw = math.radians(-HERO_YAW)  # back to the model's own frame: handle along +X
    own_x = p[:, 0] * math.cos(yaw) - p[:, 1] * math.sin(yaw)
    own_y = p[:, 0] * math.sin(yaw) + p[:, 1] * math.cos(yaw)
    return {
        "height_mm": round(float(hi[2] - lo[2]), 1),
        "width_with_handle_mm": round(float(own_x.max() - own_x.min()), 1),
        "depth_mm": round(float(own_y.max() - own_y.min()), 1),
        "handle_reach_from_axis_mm": round(float(own_x.max()), 1),
        "body_diameter_mm": round(2 * max(r for r, _ in BOILER), 1),
        "collar_across_corners_mm": round(2 * COLLAR[2][0], 1),
        "glass_outer_diameter_mm": 2 * GLASS_OUT_R,
        "glass_wall_mm": round(GLASS_OUT_R - GLASS_IN_R, 1),
        "glass_inner_diameter_mm": 2 * GLASS_IN_R,
        "lid_diameter_mm": round(2 * max(r for r, _ in LID), 1),
        "seal_outer_diameter_mm": round(2 * max(r for r, _ in GASKET), 1),
        "filter_plate_diameter_mm": round(2 * max(r for r, _ in PLATE), 1),
        "basket_flange_diameter_mm": round(2 * max(r for r, _ in BASKET), 1),
        "column_diameter_mm": 2 * TUBE_R,
        "valve_height_from_base_mm": VALVE_Z,
        "glass_height_mm": GLASS[3][1] - GLASS[0][1] + 0.0,
        "boiler_fill_ml": round(boiler_ml, 1),
        "boiler_fill_line": f"bottom of the valve bore, {fill_z:.1f} mm above the boiler floor's underside",
        "basket_volume_ml": round(basket_ml, 1),
        "chamber_capacity_to_column_ml": round(chamber_ml, 1),
        "chamber_ml_per_mm": round(chamber_mm2() / 1000.0, 3),
        "graduations": {str(ml): round(CHAMBER_FLOOR + ml * 1000.0 / chamber_mm2(), 2) for ml, _ in TICKS},
        "handle_length_mm": HANDLE_WOOD[-1][1],
        "handle_tilt_deg": HANDLE_TILT,
        "parts_count": 5,
        "bbox_mm": {"min": [round(float(v), 2) for v in lo], "max": [round(float(v), 2) for v in hi]},
        "turn_axis_center_z_mm": round(float(zc), 2),
        "turn_axis_radius_mm": round(r_axis, 2),
    }


def explode_offsets():
    """Lift each part clear of the one below, 18 mm apart. Values in mm along +Z (three.js +Y)."""
    gap = 18.0
    basket = BOILER[9][1] - BASKET[0][1] + gap                  # tube bottom clears the boiler rim
    seal = (basket + BASKET[8][1]) - GASKET[0][1] + gap          # clears the basket's flange
    upper = (seal + GASKET[3][1]) - COLLAR[0][1] + gap           # collar clears the gasket
    lid = (upper + RIM[4][1]) - LID[8][1] + gap                  # lid plug clears the rim
    return {"boiler": 0.0, "basket": round(basket, 1), "seal_plate": round(seal, 1),
            "upper": round(upper, 1), "lid": round(lid, 1)}


def apply_explode(parts, k=1.0):
    off = explode_offsets()
    for n, e in parts.items():
        e.location = (0, 0, off[n] * MM * k)
    bpy.context.view_layer.update()


# ----------------------------------------------------------------------------- GLB post-processing
def patch_glb(path, wood_tint):
    with open(path, "rb") as fh:
        data = fh.read()
    magic, version, _ = struct.unpack_from("<III", data, 0)
    jlen, jtype = struct.unpack_from("<II", data, 12)
    doc = json.loads(data[20:20 + jlen])
    rest = data[20 + jlen:]
    for m in doc.get("materials", []):
        if m.get("name") == "wood":
            m.setdefault("pbrMetallicRoughness", {})["baseColorFactor"] = [*wood_tint, 1.0]
    doc.setdefault("asset", {})["extras"] = {"source": "sites/riser/design/assets/blender/riser.py",
                                              "units": "metres", "licence": "generated for the RISER demo"}
    js = json.dumps(doc, separators=(",", ":")).encode()
    js += b" " * ((4 - len(js) % 4) % 4)
    out = struct.pack("<III", magic, version, 12 + 8 + len(js) + len(rest)) + \
        struct.pack("<II", len(js), jtype) + js + rest
    with open(path, "wb") as fh:
        fh.write(out)
    return doc


def glb_stats(doc, path):
    tris = 0
    for mesh in doc["meshes"]:
        for prim in mesh["primitives"]:
            tris += doc["accessors"][prim["indices"]]["count"] // 3
    return {"bytes": os.path.getsize(path), "triangles": tris, "meshes": len(doc["meshes"]),
            "materials": [m["name"] for m in doc["materials"]], "images": len(doc.get("images", [])),
            "nodes": [n.get("name") for n in doc["nodes"]]}


# ----------------------------------------------------------------------------- environment (HDRI)
def emissive(name, rgb, strength):
    m = bpy.data.materials.new(name)
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.bl_idname != "ShaderNodeOutputMaterial":
            nt.nodes.remove(n)
    e = nt.nodes.new("ShaderNodeEmission")
    e.inputs["Color"].default_value = (*rgb, 1)
    e.inputs["Strength"].default_value = strength
    nt.links.new(e.outputs["Emission"], nt.nodes["Material Output"].inputs["Surface"])
    return m


def panel(name, size, centre, mat):
    """A rectangle facing the origin."""
    bm = bmesh.new()
    sx, sy = size
    vs = [bm.verts.new((x * sx / 2, y * sy / 2, 0)) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    bm.faces.new(vs)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    o = link(bpy.data.objects.new(name, me))
    o.data.materials.append(mat)
    c = Vector(centre)
    o.location = c
    o.rotation_euler = (-c).to_track_quat("Z", "Y").to_euler()
    return o


def room(wall_rgb, wall, floor_rgb, floor, ceil_rgb, ceil):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=16.0)
    me = bpy.data.meshes.new("room")
    bm.to_mesh(me)
    bm.free()
    o = link(bpy.data.objects.new("room", me))
    for m in (emissive("wall", wall_rgb, wall), emissive("floor", floor_rgb, floor), emissive("ceiling", ceil_rgb, ceil)):
        o.data.materials.append(m)
    for poly in o.data.polygons:
        poly.material_index = 1 if poly.center.z < -7 else (2 if poly.center.z > 7 else 0)
    o.location = (0, 0, 4.0)  # floor 4 m below the product
    return o


def build_studio_room(kind):
    """Seen from the origin, where the product sits; the camera looks from -Y.
    cool: the site's product studio. A bright ceiling over a dark horizon band (so the steel shows a light top
          and a dark waist), a soft key above-left-front, a tall strip right, a cool rim behind-left and two black
          flags that draw dark lines down the steel.
    warm, night: only for the concept tiles B and C."""
    if kind == "cool":
        room((0.92, 0.93, 0.95), 0.10, (0.95, 0.95, 0.95), 0.55, (0.95, 0.96, 0.98), 0.80)
        panel("key", (2.6, 1.9), (-2.4, -2.6, 2.7), emissive("key", (1.0, 0.97, 0.92), 9.0))
        panel("strip_right", (0.55, 3.2), (3.3, -1.3, 0.5), emissive("strip", (1.0, 1.0, 1.0), 6.0))
        panel("rim_left", (0.5, 2.8), (-2.6, 2.8, 1.2), emissive("rim", (0.92, 0.96, 1.0), 5.0))
        flag = emissive("flag", (0.01, 0.01, 0.012), 1.0)
        panel("flag_left", (0.9, 3.6), (-3.4, -0.6, 0.2), flag)
        panel("flag_right", (0.9, 3.6), (2.6, 2.4, 0.2), flag)
    elif kind == "warm":
        room((1.0, 0.90, 0.78), 0.16, (1.0, 0.88, 0.74), 0.24, (1.0, 0.93, 0.85), 0.30)
        panel("sun_window", (0.9, 1.3), (-3.4, -1.4, 1.0), emissive("sun", (1.0, 0.82, 0.60), 46.0))
        panel("bounce", (3.0, 2.0), (3.0, -2.0, 0.6), emissive("bounce", (1.0, 0.93, 0.84), 0.9))
    else:
        room((0.6, 0.7, 1.0), 0.004, (0.6, 0.7, 1.0), 0.006, (0.6, 0.7, 1.0), 0.01)
        panel("top", (1.0, 1.0), (-0.6, -1.2, 3.0), emissive("top", (1.0, 0.86, 0.68), 40.0))
        panel("rim_blue", (0.4, 2.6), (-2.4, 2.6, 0.8), emissive("rimb", (0.45, 0.62, 1.0), 3.0))


def render_hdri():
    build_studio_room(args.studio)
    cam = bpy.data.cameras.new("pano")
    cam.type = "PANO"
    cam.panorama_type = "EQUIRECTANGULAR"
    co = link(bpy.data.objects.new("pano", cam))
    co.rotation_euler = (math.pi / 2, 0, -math.pi / 2)  # forward +X, up +Z: Blender's equirect centre
    scene.camera = co
    r = scene.render
    r.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 16
    scene.cycles.use_denoising = False
    r.resolution_x, r.resolution_y, r.resolution_percentage = W, H, 100
    scene.view_settings.view_transform = "Standard"
    im = r.image_settings
    im.file_format = "HDR"
    im.color_mode = "RGB"
    r.filepath = OUT
    bpy.ops.render.render(write_still=True)
    print("RISER_HDRI", OUT, os.path.getsize(OUT))


# ----------------------------------------------------------------------------- stills
SHOTS = {
    # name: (azimuth deg relative to the front, elevation deg, exploded, fill override, target z override, aspect)
    "hero": (0, None, False, None, None),
    "exploded": (0, None, True, None, None),
    "back": (180, None, False, None, None),
    "top": (0, 58, False, None, None),
    "glass": (12, 6, False, 2.6, 108.0),
    "handle": (-38, 14, False, 2.4, 70.0),
    "section": (0, 4, False, None, None),
}


def setup_render(hdri):
    r = scene.render
    r.engine = "CYCLES"
    c = scene.cycles
    c.device = "CPU"
    c.samples = args.samples
    c.use_adaptive_sampling = True
    c.adaptive_threshold = 0.01
    c.use_denoising = True
    c.denoiser = "OPENIMAGEDENOISE"
    c.seed = 0
    c.max_bounces = 16
    c.transmission_bounces = 16
    c.transparent_max_bounces = 16
    c.caustics_reflective = False
    c.caustics_refractive = False
    c.film_transparent_glass = False  # glass stays opaque in alpha: it shows the page colour (world mix below)
    r.film_transparent = True         # only the background and the shadow catcher are transparent
    r.resolution_x, r.resolution_y, r.resolution_percentage = W, H, 100
    r.use_persistent_data = True
    vs = scene.view_settings
    vs.view_transform = "Khronos PBR Neutral"  # = three.js NeutralToneMapping: poster and live model agree
    vs.look = "None"
    vs.exposure = 0.0
    im = r.image_settings
    im.file_format = "PNG"
    im.color_mode = "RGBA"
    im.color_depth = "8"
    world = bpy.data.worlds.new("studio")
    scene.world = world
    nt = world.node_tree
    bg = next(n for n in nt.nodes if n.bl_idname == "ShaderNodeBackground")
    env = nt.nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(os.path.abspath(hdri), check_existing=True)
    if 0 in env.image.size:
        raise SystemExit(f"HDRI could not be decoded: {hdri}")
    # Light, reflections and the camera background come from the studio HDRI; a ray that has passed through
    # glass sees the page colour instead, which is what the browser shows behind the live model.
    page = nt.nodes.new("ShaderNodeRGB")
    page.outputs["Color"].default_value = (*srgb_to_linear(args.page), 1.0)
    path = nt.nodes.new("ShaderNodeLightPath")
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    nt.links.new(path.outputs["Is Transmission Ray"], mix.inputs["Factor"])
    nt.links.new(env.outputs["Color"], mix.inputs["A"])
    nt.links.new(page.outputs["Color"], mix.inputs["B"])
    nt.links.new(mix.outputs["Result"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = 1.0
    return bg


def render_contact_shadow(root, base_out):
    """Second pass: the contact shadow alone, as occlusion of a uniform white sky, with the product held out.
    It mirrors the live scene's ContactShadows (a soft occlusion directly under the object, darkest where the
    base meets the ground), so the poster and the first live frame agree. Written as <out>-shadow.png
    (black, shadow in alpha)."""
    nt = scene.world.node_tree
    bg = nt.nodes["Background"]
    for link_ in list(bg.inputs["Color"].links):
        nt.links.remove(link_)
    bg.inputs["Color"].default_value = (1, 1, 1, 1)
    bg.inputs["Strength"].default_value = 1.0
    bpy.ops.mesh.primitive_plane_add(size=1.6, location=(0, 0, 0))
    ground = bpy.context.active_object
    ground.name = "shadow_catcher"
    ground.is_shadow_catcher = True
    for o in meshes_under(root):
        o.is_holdout = True
    scene.cycles.samples = max(16, args.samples // 2)
    path = base_out + "-shadow.png"
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    return path


def projections(points_mm):
    """Where model points land on the still, as fractions of the frame (x right, y down): for HTML overlays
    (dimension lines, graduation labels) drawn over the poster."""
    from bpy_extras.object_utils import world_to_camera_view
    out = {}
    for name, p in points_mm.items():
        v = world_to_camera_view(scene, scene.camera, Vector(p) * MM)
        out[name] = [round(v.x, 4), round(1 - v.y, 4)]
    return out


def srgb_to_linear(hexcol):
    h = hexcol.lstrip("#")
    out = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return tuple(out)


def camera_for(shot, info):
    az, elev, exploded, fill, tz = SHOTS[shot]
    elev = args.elevation if elev is None else elev
    cam = bpy.data.cameras.new("cam")
    cam.sensor_fit = "VERTICAL"
    cam.sensor_height = 24.0
    cam.lens = cam.sensor_height / 2 / math.tan(math.radians(args.fov) / 2)
    co = link(bpy.data.objects.new("cam", cam))
    scene.camera = co
    zc = info["turn_axis_center_z_mm"] if tz is None else tz
    radius = info["turn_axis_radius_mm"]
    tan_v = math.tan(math.radians(args.fov) / 2)
    tan_short = min(tan_v, tan_v * W / H)
    if fill is not None:   # close-ups: the turn radius divided by `fill` fills 90% of the short side
        radius = radius / fill
        dist = radius / math.sin(math.atan(tan_short * 0.9))
    else:
        dist = radius / math.sin(math.atan(tan_short * args.fill))
    a, e = math.radians(-90 + az), math.radians(elev)
    target = Vector((0, 0, zc * MM))
    co.location = target + Vector((math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e))) * dist * MM
    co.rotation_euler = (target - co.location).to_track_quat("-Z", "Y").to_euler()
    cam.clip_start = 0.005
    cam.clip_end = 50.0
    return {"distance_mm": round(dist, 2), "target_z_mm": round(zc, 2), "elevation_deg": elev,
            "azimuth_deg": az, "fov_deg": args.fov}


def section_cut(root):
    """Cut every mesh in half (the half nearest the camera removed) with a boolean, for the cutaway still."""
    bpy.ops.mesh.primitive_cube_add(size=1.0)
    cutter = bpy.context.active_object
    cutter.name = "cutter"
    cutter.scale = (0.6, 0.3, 0.6)
    cutter.location = (0, -0.15 - 0.0005, 0.1)
    cutter.hide_render = True
    for o in meshes_under(root):
        mod = o.modifiers.new("cut", "BOOLEAN")
        mod.operation = "DIFFERENCE"
        mod.object = cutter
        mod.solver = "EXACT"
    return cutter


def section_water(parts):
    """Water in the boiler up to the fill line, shown in the cutaway."""
    water = principled("water", (0.80, 0.90, 0.95), 0.0, 0.02, transmission=1.0, ior=1.33)
    fill_z = VALVE_Z - VALVE_BORE_R
    w = lathe("water", [(0, BOILER_FLOOR + 0.05), (wall_r(BOILER_WALL_IN, 2.4) - 0.05, BOILER_FLOOR + 0.05),
                        (wall_r(BOILER_WALL_IN, fill_z) - 0.05, fill_z), (TUBE_R + 0.05, fill_z),
                        (TUBE_R + 0.05, 6.0), (0, 6.0)],
              lambda _: 0, closed=False, segments=96, smooth_angle=50, parent=parts["boiler"])
    w.data.materials.append(water)
    return w


# ----------------------------------------------------------------------------- main
def main():
    if args.mode == "hdri":
        render_hdri()
        return
    M, wood_path = build_materials(for_export=args.mode == "export")
    root, parts, coffee = build_model(M, args.coffee)
    info = measure(root, parts, coffee)
    if args.mode == "export":
        for o in list(bpy.data.objects):
            o.select_set(False)
        bpy.ops.export_scene.gltf(filepath=OUT, export_format="GLB", export_yup=True, export_apply=True,
                                  export_texcoords=True, export_normals=True, export_tangents=False,
                                  export_materials="EXPORT", export_image_format="AUTO", export_extras=False,
                                  export_draco_mesh_compression_enable=False)
        doc = patch_glb(OUT, WOODS["walnut"])
        stats = glb_stats(doc, OUT)
        z_shift = info["turn_axis_center_z_mm"]
        manifest = {
            "model": os.path.basename(OUT),
            "generator": "sites/riser/design/assets/blender/riser.py (Blender %s)" % bpy.app.version_string,
            "units": "glTF metres; numbers below in mm or ml",
            "hero_yaw_deg_baked": HERO_YAW,
            "glb": stats,
            "measurements": info,
            "parts": {"boiler": "stainless steel boiler with brass safety valve",
                      "basket": "funnel basket, stainless steel, perforated floor",
                      "seal_plate": "silicone gasket and perforated filter plate",
                      "upper": "collar, silicone seal line, borosilicate glass, column, top rim and spout, "
                               "walnut or ash handle",
                      "lid": "steel lid with wooden knob"},
            "explode_offsets_mm": explode_offsets(),
            "materials": {
                "steel_satin / steel_polished": {k: {"baseColor_linear": v.satin, "roughness": v.satin_r,
                                                     "polished_baseColor_linear": v.polish,
                                                     "polished_roughness": v.polish_r, "metalness": 1.0}
                                                 for k, v in FINISHES.items()},
                "wood": {k: {"baseColorFactor_linear": v} for k, v in WOODS.items()},
                "silicone": {"baseColor_linear": SILICONE, "roughness": 0.52},
                "glass": {"transmission": 1.0, "ior": 1.47, "roughness": 0.02},
                "coffee": "node 'coffee' (origin on the chamber floor); scale.y = ml / 150; hide it by default",
            },
            "camera": {"fov_deg_vertical": args.fov, "elevation_deg": args.elevation, "fill_short_side": args.fill,
                       "target_y_m": round(z_shift * MM, 5), "radius_m": round(info["turn_axis_radius_mm"] * MM, 5),
                       "note": "turn about the body axis (x=z=0 in the GLB), not the bounding-box centre"},
        }
        # the exploded framing
        apply_explode(parts, 1.0)
        einfo = measure(root, parts, coffee)
        manifest["camera"]["exploded_target_y_m"] = round(einfo["turn_axis_center_z_mm"] * MM, 5)
        manifest["camera"]["exploded_radius_m"] = round(einfo["turn_axis_radius_mm"] * MM, 5)
        mpath = os.path.splitext(OUT)[0] + ".model.json"
        with open(mpath, "w") as fh:
            json.dump(manifest, fh, indent=2)
        print("RISER_EXPORT " + json.dumps({"glb": stats["bytes"], "tris": stats["triangles"], "manifest": mpath}))
        return
    # still
    if not args.hdri:
        raise SystemExit("--mode still needs --hdri")
    setup_render(args.hdri)
    shot = args.shot
    if SHOTS[shot][2]:
        apply_explode(parts, 1.0)
        info_now = measure(root, parts, coffee)
    else:
        info_now = info
    if args.coffee <= 0:
        coffee.hide_render = True
    if args.flame:
        bpy.ops.mesh.primitive_torus_add(major_radius=0.030, minor_radius=0.0028, location=(0, 0, -0.004))
        ring = bpy.context.active_object
        ring.data.materials.append(emissive("flame", (0.18, 0.40, 1.0), 60.0))
    if shot == "section":
        section_water(parts)
        section_cut(root)
    cam = camera_for(shot, info_now)
    if args.save_blend:
        bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(args.save_blend), copy=True)
    scene.render.filepath = OUT
    bpy.ops.render.render(write_still=True)
    yaw = math.radians(HERO_YAW)
    tick = math.radians(A_TICKS) + yaw
    pts = {"base_axis": (0, 0, 0), "top_knob": (0, 0, info_now["bbox_mm"]["max"][2]),
           **{f"tick_{ml}": (GLASS_OUT_R * math.cos(tick), GLASS_OUT_R * math.sin(tick),
                             CHAMBER_FLOOR + ml * 1000.0 / chamber_mm2()) for ml, _ in TICKS}}
    proj = projections(pts) if not SHOTS[shot][2] else {}
    shadow = None
    if shot in ("hero", "exploded", "back", "top") and not args.flame:
        shadow = render_contact_shadow(root, os.path.splitext(OUT)[0])
    meta = {"shot": shot, "projections_xy_fraction": proj, "shadow_pass": shadow and os.path.basename(shadow), "finish": args.finish, "wood": args.wood, "coffee_ml": args.coffee, "res": [W, H],
            "samples": args.samples, "camera": cam, "view_transform": "Khronos PBR Neutral",
            "hdri": os.path.basename(args.hdri), "blender": bpy.app.version_string}
    with open(os.path.splitext(OUT)[0] + ".json", "w") as fh:
        json.dump(meta, fh, indent=2)
    print("RISER_STILL " + json.dumps(meta))


main()
