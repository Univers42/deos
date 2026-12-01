"""ASAP signature render: the through-line A as the hub of an engineered platform, with the company's tools as modules
wired to it. Blender 4.5, Cycles CPU.

Usage: blender -b -P infra_scene.py -- --variant night|porcelain|glass --out /path/out.png [--samples 128] [--res 1920x1200]
       [--cam hero|close|top|mark] [--mark]
"""
import bpy, bmesh, math, sys, argparse
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ap = argparse.ArgumentParser()
ap.add_argument("--variant", default="night")
ap.add_argument("--out", default="/tmp/asap.png")
ap.add_argument("--samples", type=int, default=128)
ap.add_argument("--res", default="1920x1200")
ap.add_argument("--cam", default="hero")
ap.add_argument("--mark", action="store_true", help="the mark alone on its plinth: no platform, modules or traces")
a = ap.parse_args(argv)
W, H = (int(v) for v in a.res.split("x"))

PAL = {
    "night":     dict(world=(0.010, 0.012, 0.016), world_str=1.0, plat=(0.028, 0.032, 0.040), module=(0.80, 0.82, 0.80), icon=(0.020, 0.024, 0.030),
                      floor=(0.012, 0.014, 0.018), glow=(0.08, 0.2, 1.0), glow_str=6.0, a_glass=True, rim=(0.45, 0.55, 1.0), frosted=True, core=(0.70, 0.72, 0.76)),
    "porcelain": dict(world=(0.88, 0.89, 0.90), world_str=1.0, plat=(0.84, 0.85, 0.86), module=(0.94, 0.96, 1.0), icon=(0.03, 0.035, 0.045),
                      floor=(0.88, 0.89, 0.90), glow=(0.03, 0.12, 1.0), glow_str=2.6, a_glass=True, rim=(0.9, 0.93, 1.0), frosted=True),
    "glass":     dict(world=(0.012, 0.013, 0.017), world_str=1.0, plat=(0.035, 0.038, 0.046), module=(0.05, 0.055, 0.065), icon=(0.55, 0.62, 1.0),
                      floor=(0.012, 0.013, 0.017), glow=(0.08, 0.2, 1.0), glow_str=6.0, a_glass=True, rim=(0.45, 0.55, 1.0)),
}[a.variant]

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
sc.cycles.device = "CPU"
sc.cycles.samples = a.samples
sc.cycles.use_adaptive_sampling = True
sc.cycles.use_denoising = True
sc.cycles.max_bounces = 8
sc.cycles.transmission_bounces = 8
sc.render.resolution_x, sc.render.resolution_y = W, H
sc.render.film_transparent = False
sc.view_settings.view_transform = "AgX"
try: sc.view_settings.look = "AgX - Medium High Contrast"
except Exception: pass

# ---------- materials ----------
def mat(name, color, rough=0.4, metal=0.0, coat=0.0, trans=0.0, ior=1.45, emit=None, emit_str=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (*color, 1)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Metallic"].default_value = metal
    p.inputs["Coat Weight"].default_value = coat
    p.inputs["Coat Roughness"].default_value = 0.08
    p.inputs["Transmission Weight"].default_value = trans
    p.inputs["IOR"].default_value = ior
    if emit:
        p.inputs["Emission Color"].default_value = (*emit, 1)
        p.inputs["Emission Strength"].default_value = emit_str
    return m

M_PLAT = mat("platform", PAL["plat"], rough=0.42, coat=0.25)
if PAL.get("frosted"):
    M_MOD = mat("module", PAL["module"], rough=0.32, trans=1.0, ior=1.45, coat=0.6)
elif a.variant == "glass":
    M_MOD = mat("module", PAL["module"], rough=0.12, trans=0.85, ior=1.5, coat=1.0)
else:
    M_MOD = mat("module", PAL["module"], rough=0.22, coat=0.8)
M_CORE = mat("core", PAL.get("core", (0.96, 0.965, 0.97)), rough=0.5)
M_ICON = mat("icon", PAL["icon"], rough=0.35, emit=PAL["icon"] if a.variant == "glass" else None, emit_str=3.0 if a.variant == "glass" else 0)
M_GLOW = mat("glow", PAL["glow"], rough=0.3, emit=PAL["glow"], emit_str=PAL["glow_str"])
M_FLOOR = mat("floor", PAL["floor"], rough=0.6)
if PAL["a_glass"]:
    M_A = mat("a", (0.92, 0.94, 1.0), rough=0.06, trans=1.0, ior=1.5)
else:
    M_A = mat("a", (0.11, 0.13, 0.15), rough=0.28, coat=0.7)

def bevel(obj, w, seg=5):
    md = obj.modifiers.new("bevel", "BEVEL"); md.width = w; md.segments = seg; md.limit_method = "ANGLE"
    obj.modifiers.new("ws", "WEIGHTED_NORMAL"); return obj

def box(name, size, loc, material, bev=0.0, seg=5, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    o.data.materials.append(material)
    for f in o.data.polygons: f.use_smooth = True
    if bev: bevel(o, bev, seg)
    return o

def cyl(name, r, depth, loc, material, rot=(0, 0, 0), verts=48):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=depth, location=loc, rotation=rot, vertices=verts)
    o = bpy.context.object; o.name = name; o.data.materials.append(material)
    for f in o.data.polygons: f.use_smooth = True
    return o

def sphere(name, r, loc, material):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=48, ring_count=24)
    o = bpy.context.object; o.name = name; o.data.materials.append(material)
    for f in o.data.polygons: f.use_smooth = True
    return o

# ---------- floor and platform ----------
bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, -0.5)); bpy.context.object.data.materials.append(M_FLOOR)
PT = 0.0  # platform top
if not a.mark: box("platform", (10.4, 7.6, 0.5), (0, 0.4, PT - 0.25), M_PLAT, bev=0.12)
box("plinth", (3.4, 1.6, 0.16), (0, 0, PT + 0.08), M_PLAT, bev=0.05)

# ---------- the A ----------
AH = 2.9; S = AH / 88.0
pts = [(21, 104), (50, 16), (70, 16), (99, 104), (80.5, 104), (60, 41.5), (39.5, 104)]
me = bpy.data.meshes.new("A"); bm = bmesh.new()
AD = 0.62; base_z = PT + 0.16
front = [bm.verts.new(((x - 60) * S, -AD / 2, base_z + (104 - y) * S)) for x, y in pts]
back = [bm.verts.new(((x - 60) * S, AD / 2, base_z + (104 - y) * S)) for x, y in pts]
bm.faces.new(front[::-1]); bm.faces.new(back)
n = len(pts)
for i in range(n): bm.faces.new((front[i], front[(i + 1) % n], back[(i + 1) % n], back[i]))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
A = bpy.data.objects.new("A", me); sc.collection.objects.link(A); A.data.materials.append(M_A)
bevel(A, 0.035, 4)

BAR_Z = base_z + (104 - 73) * S
# The through-line: a clear glass tube with a thin light filament, so it reads as precise, not as a toy.
M_TUBE = mat("tube", (0.95, 0.97, 1.0), rough=0.04, trans=1.0, ior=1.45, coat=1.0)
M_FIL = mat("filament", PAL["glow"], rough=0.3, emit=PAL["glow"], emit_str=PAL["glow_str"] * 2.2)
cyl("bar", 3.6 * S, 100 * S, (0, 0, BAR_Z), M_TUBE, rot=(0, math.pi / 2, 0))
cyl("filament", 1.1 * S, 99 * S, (0, 0, BAR_Z), M_FIL, rot=(0, math.pi / 2, 0), verts=24)
for sx in (-1, 1):
    sphere("node", 7.5 * S, (sx * 50 * S, 0, BAR_Z), M_TUBE)
    sphere("node-core", 3.0 * S, (sx * 50 * S, 0, BAR_Z), M_FIL)

# ---------- modules (the tools) ----------
MS, MH = 1.25, 0.5
MODS = [("mail", -3.4, -0.9), ("calendar", -3.4, 1.5), ("docs", -1.4, 3.0),
        ("crm", 1.4, 3.0), ("database", 3.4, 1.5), ("machine", 3.4, -0.9)] if not a.mark else []
T = 7  # icon stroke, in 100-unit icon grid
ICONS = {
    "mail": [("seg", 16, 24, 84, 24), ("seg", 16, 76, 84, 76), ("seg", 16, 24, 16, 76), ("seg", 84, 24, 84, 76), ("seg", 19, 28, 50, 52), ("seg", 81, 28, 50, 52)],
    "calendar": [("seg", 16, 22, 84, 22), ("seg", 16, 80, 84, 80), ("seg", 16, 22, 16, 80), ("seg", 84, 22, 84, 80), ("bar", 16, 34, 84, 34, 9),
                 ("dot", 34, 52), ("dot", 50, 52), ("dot", 66, 52), ("dot", 34, 67), ("dot", 50, 67)],
    "docs": [("seg", 24, 14, 76, 14), ("seg", 24, 86, 76, 86), ("seg", 24, 14, 24, 86), ("seg", 76, 14, 76, 86),
             ("seg", 36, 36, 64, 36), ("seg", 36, 52, 64, 52), ("seg", 36, 68, 54, 68)],
    "crm": [("disc", 50, 36, 13), ("bar", 28, 72, 72, 72, 18)],
    "database": [("bar", 22, 28, 78, 28, 11), ("bar", 22, 50, 78, 50, 11), ("bar", 22, 72, 78, 72, 11)],
    "machine": [("seg", 16, 20, 84, 20), ("seg", 16, 64, 84, 64), ("seg", 16, 20, 16, 64), ("seg", 84, 20, 84, 64),
                ("seg", 50, 64, 50, 78), ("seg", 34, 80, 66, 80)],
}

def icon(kind, cx, cy, top):
    k = 0.72 * MS / 100.0  # icon spans 72% of the key
    def P(x, y): return Vector((cx + (x - 50) * k, cy - (y - 50) * k, top))
    for prim in ICONS[kind]:
        t = prim[0]
        if t in ("seg", "bar"):
            x1, y1, x2, y2 = prim[1:5]; th = (prim[5] if t == "bar" else T) * k
            p1, p2 = P(x1, y1), P(x2, y2); mid = (p1 + p2) / 2; d = p2 - p1
            L = d.length + th; ang = math.atan2(d.y, d.x)
            o = box("icon", (L, th, 0.05), (mid.x, mid.y, top + 0.012), M_ICON, bev=min(th, 0.05) * 0.45, seg=3, rot=(0, 0, ang))
        elif t == "dot":
            cyl("icon", 4.2 * k, 0.05, P(prim[1], prim[2]) + Vector((0, 0, 0.012)), M_ICON, verts=24)
        elif t == "disc":
            cyl("icon", prim[3] * k, 0.05, P(prim[1], prim[2]) + Vector((0, 0, 0.012)), M_ICON, verts=40)

for name, x, y in MODS:
    box("mod-" + name, (MS, MS, MH), (x, y, PT + MH / 2), M_MOD, bev=0.16, seg=8)
    if PAL.get("frosted"):
        box("core-" + name, (MS * 0.8, MS * 0.8, MH * 0.72), (x, y, PT + MH * 0.38), M_CORE, bev=0.1, seg=6)
    icon(name, x, y, PT + MH)

# ---------- traces: from each module to the plinth, routed like a circuit board ----------
TW, TH = 0.075, 0.03
def trace(p, q):
    d = Vector(q) - Vector(p); L = d.length
    if L < 1e-4: return
    mid = (Vector(p) + Vector(q)) / 2; ang = math.atan2(d.y, d.x)
    box("trace", (L + TW, TW, TH), (mid.x, mid.y, PT + TH / 2 + 0.002), M_GLOW, rot=(0, 0, ang))

for name, x, y in MODS:
    sx = 1 if x > 0 else -1
    if abs(y) < 0.01 or name in ("docs", "crm"):
        # top row: down the y axis then into the plinth back edge
        trace((x, y - MS / 2), (x, 1.15)); trace((x, 1.15), (sx * 0.9, 1.15)); trace((sx * 0.9, 1.15), (sx * 0.9, 0.8))
    else:
        tx = sx * 1.7
        trace((x - sx * MS / 2, y), (tx, y)); trace((tx, y), (tx, 0)); trace((tx, 0), (sx * 1.7, 0))
for sx in (-1, 1):
    # drops from the line's end points down to the plinth
    cyl("drop", 0.014, BAR_Z - PT, (sx * 50 * S, 0, (BAR_Z + PT) / 2), M_FIL, verts=16)
# a few packets of light on the traces
for (px, py) in ([] if a.mark else [(-2.4, -0.9), (-1.7, 0.6), (2.4, 1.5), (1.7, -0.6), (-1.4, 1.9), (1.4, 2.3)]):
    sphere("packet", 0.06, (px, py, PT + 0.05), M_GLOW)

# ---------- light ----------
def area(name, loc, size, power, color=(1, 1, 1), target=(0, 0.5, 0.8)):
    ld = bpy.data.lights.new(name, "AREA"); ld.size = size; ld.energy = power; ld.color = color
    o = bpy.data.objects.new(name, ld); sc.collection.objects.link(o); o.location = loc
    d = Vector(target) - Vector(loc); o.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    return o
dark = a.variant != "porcelain"
area("key", (-5, -6, 8), 7, 2200 if dark else 2600)
area("rim", (4, 7, 4.5), 6, 1300 if dark else 600, PAL["rim"])
area("fill", (8, -3, 3), 4, 380 if dark else 900)
area("top", (0, 0.5, 9), 10, 300 if dark else 1200)

w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
bgn = w.node_tree.nodes["Background"]; bgn.inputs[0].default_value = (*PAL["world"], 1); bgn.inputs[1].default_value = PAL["world_str"]

# ---------- camera ----------
cd = bpy.data.cameras.new("cam"); cam = bpy.data.objects.new("cam", cd); sc.collection.objects.link(cam); sc.camera = cam
CAMS = {"hero": ((9.4, -11.6, 7.4), (0.0, 0.55, 0.85), 52), "close": ((4.6, -6.4, 3.4), (0.0, 0.2, 1.2), 50),
        "top": ((0.01, -6.0, 14.0), (0.0, 0.6, 0.0), 40), "mark": ((3.0, -7.4, 2.1), (0.0, 0.0, 1.3), 58)}
loc, tgt, lens = CAMS[a.cam]
cam.location = loc; cd.lens = lens
cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
cd.dof.use_dof = True; cd.dof.focus_distance = (Vector(tgt) - Vector(loc)).length; cd.dof.aperture_fstop = 5.6 if a.cam == "hero" else 3.2

sc.render.filepath = a.out
sc.render.image_settings.file_format = "PNG"
bpy.ops.render.render(write_still=True)
print("RENDERED", a.out)
