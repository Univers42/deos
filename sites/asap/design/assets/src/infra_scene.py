"""ASAP signature render: the through-line A as the hub of an engineered platform, with the company's tools as modules
wired to it. Blender 4.5, Cycles CPU.

Usage: blender -b -P infra_scene.py -- --variant night|porcelain|glass --out /path/out.png [--samples 128] [--res 1920x1200]
       [--cam hero|close|top|mark|film] [--mark]
Film:  add --film for the wider "ecosystem" scene (leaf tools, hubs, the A, one floating interface panel).
       --frame N renders one still of the loop; --anim A:B renders frames A..B into --out (a directory), skipping finished ones.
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
ap.add_argument("--film", action="store_true", help="wider ecosystem scene with leaf tools and the interface panel")
ap.add_argument("--ad", action="store_true", help="the 20 second brand film: one continuous camera move through the film scene")
ap.add_argument("--loop", type=int, default=144, help="frames in one seamless loop")
ap.add_argument("--frame", type=int, default=0)
ap.add_argument("--anim", default="", help="A:B frame range; --out is then a directory")
a = ap.parse_args(argv)
if a.ad: a.film = True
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
if a.ad: sc.cycles.adaptive_threshold = 0.03; sc.cycles.caustics_reflective = False; sc.cycles.caustics_refractive = False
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
if a.film: box("platform", (13.0, 9.4, 0.5), (0, 1.3, PT - 0.25), M_PLAT, bev=0.12)
elif not a.mark: box("platform", (10.4, 7.6, 0.5), (0, 0.4, PT - 0.25), M_PLAT, bev=0.12)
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

def icon(kind, cx, cy, top, M_ICON=M_ICON):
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

HUB_ICON = {}
for name, x, y in MODS:
    box("mod-" + name, (MS, MS, MH), (x, y, PT + MH / 2), M_MOD, bev=0.16, seg=8)
    if PAL.get("frosted"):
        box("core-" + name, (MS * 0.8, MS * 0.8, MH * 0.72), (x, y, PT + MH * 0.38), M_CORE, bev=0.1, seg=6)
    mi = M_ICON
    if a.film:
        mi = mat("icon-" + name, PAL["icon"], rough=0.35, emit=PAL["icon"], emit_str=3.0); HUB_ICON[name] = mi
    icon(name, x, y, PT + MH, mi)

# ---------- traces: from each module to the plinth, routed like a circuit board ----------
TW, TH = 0.075, 0.03
def trace(p, q):
    d = Vector(q) - Vector(p); L = d.length
    if L < 1e-4: return
    mid = (Vector(p) + Vector(q)) / 2; ang = math.atan2(d.y, d.x)
    box("trace", (L + TW, TW, TH), (mid.x, mid.y, PT + TH / 2 + 0.002), M_GLOW, rot=(0, 0, ang))

def hub_path(name, x, y):
    sx = 1 if x > 0 else -1
    if name in ("docs", "crm"):  # top row: down the y axis then into the plinth back edge
        return [(x, y - MS / 2), (x, 1.15), (sx * 0.9, 1.15), (sx * 0.9, 0.8)]
    return [(x - sx * MS / 2, y), (sx * 1.7, y), (sx * 1.7, 0)]

def polyline(pts):
    for p, q in zip(pts, pts[1:]): trace(p, q)

for name, x, y in MODS: polyline(hub_path(name, x, y))
for sx in (-1, 1):
    # drops from the line's end points down to the plinth
    cyl("drop", 0.014, BAR_Z - PT, (sx * 50 * S, 0, (BAR_Z + PT) / 2), M_FIL, verts=16)
# a few packets of light on the traces
for (px, py) in ([] if a.mark or a.film else [(-2.4, -0.9), (-1.7, 0.6), (2.4, 1.5), (1.7, -0.6), (-1.4, 1.9), (1.4, 2.3)]):
    sphere("packet", 0.06, (px, py, PT + 0.05), M_GLOW)


# ---------- film: leaf tools, moving light, and the one interface ----------
LS, LH = 0.7, 0.3
PATHS = []  # (hub name, [points leaf -> hub -> plinth], distance at which the hub is crossed)
ROWS = {}
if a.film:
    M_LEAF = mat("leaf", PAL["module"], rough=0.14, trans=0.85, ior=1.5, coat=1.0)
    M_DOT = mat("leaf-dot", PAL["icon"], rough=0.35, emit=PAL["icon"], emit_str=2.2)
    for name, x, y in MODS:
        sx = 1 if x > 0 else -1
        for d in (-1, 1):
            if name in ("docs", "crm"):
                lx, ly = x + d * 0.75, 5.0
                lp = [(lx, ly - LS / 2), (lx, 4.2), (x + d * 0.3, 4.2), (x + d * 0.3, y + MS / 2)]
            else:
                lx, ly = sx * 5.6, y + d * 0.7
                lp = [(lx - sx * LS / 2, ly), (sx * 4.6, ly), (sx * 4.6, y + d * 0.3), (x + sx * MS / 2, y + d * 0.3)]
            box("leaf", (LS, LS, LH), (lx, ly, PT + LH / 2), M_LEAF, bev=0.1, seg=6)
            cyl("leaf-dot", 0.075, 0.03, (lx, ly, PT + LH + 0.012), M_DOT, verts=24)
            polyline(lp)
            pts = lp + [(x, y)] + hub_path(name, x, y)
            dist = sum((Vector(q) - Vector(p)).length for p, q in zip(lp, lp[1:])) + (Vector((x, y)) - Vector(lp[-1])).length
            PATHS.append((name, pts, dist))

    # the interface: one glass panel above the mark, with a row for each tool
    PW, PH, PZ, PY, TILT = 4.6, 2.75, 5.45, 0.25, math.radians(-10)
    root = bpy.data.objects.new("panel-root", None); sc.collection.objects.link(root)
    root.location = (0, PY, PZ); root.rotation_euler = (TILT, 0, math.radians(16))
    M_PANEL = mat("panel", (0.012, 0.014, 0.022), rough=0.08, trans=0.55, ior=1.45, coat=1.0)
    M_UI = mat("ui", (0.5, 0.56, 0.75), rough=0.4, emit=(0.5, 0.58, 0.9), emit_str=0.42)
    M_UIB = mat("ui-blue", PAL["glow"], rough=0.4, emit=PAL["glow"], emit_str=3.2)
    def pbox(name, w, h, cx, cz, m, depth=0.03, bev=0.02):
        o = box(name, (w, depth, h), (cx, -0.04 - depth / 2, cz), m, bev=bev, seg=3); o.parent = root; return o
    o = box("panel", (PW, 0.08, PH), (0, 0, 0), M_PANEL, bev=0.035, seg=5); o.parent = root
    L, Tp = -PW / 2 + 0.22, PH / 2 - 0.22
    for i in range(3): pbox("dot", 0.07, 0.07, L + 0.04 + i * 0.13, Tp, M_UI, bev=0.03)
    pbox("search", 1.5, 0.11, 0.35, Tp, M_UI, bev=0.05)
    for i, (name, x, y) in enumerate(MODS):
        m = mat("row-" + name, PAL["glow"], rough=0.4, emit=(0.42, 0.52, 1.0), emit_str=0.4); ROWS[name] = m
        z = Tp - 0.38 - i * 0.27
        pbox("row-ic", 0.11, 0.11, L + 0.055, z, m, bev=0.03); pbox("row", 0.62 + 0.14 * ((i * 7) % 3), 0.085, L + 0.2 + (0.62 + 0.14 * ((i * 7) % 3)) / 2, z, m, bev=0.04)
    pbox("divider", 0.012, PH - 0.75, L + 1.18, -0.16, M_UI, bev=0)
    MX = L + 1.4; MW = PW / 2 - 0.22 - MX
    pbox("title", 1.25, 0.14, MX + 0.625, Tp - 0.42, M_UI, bev=0.06)
    pbox("accent", 0.5, 0.14, MX + MW - 0.25, Tp - 0.42, M_UIB, bev=0.06)
    cw = (MW - 0.24) / 3
    for i in range(3):
        cx = MX + cw / 2 + i * (cw + 0.12)
        pbox("card-h", cw, 0.07, cx, Tp - 0.76, M_UI, bev=0.03)
        pbox("card-v", cw * (0.45 + 0.2 * i), 0.2, MX + i * (cw + 0.12) + cw * (0.45 + 0.2 * i) / 2, Tp - 0.98, M_UIB if i == 1 else M_UI, bev=0.05)
    for i in range(4):
        pbox("line", MW * (1.0, 0.86, 0.94, 0.6)[i], 0.06, MX + MW * (1.0, 0.86, 0.94, 0.6)[i] / 2, Tp - 1.36 - i * 0.19, M_UI, bev=0.028)
    # the stem that plugs the interface into the mark
    A_TOP = base_z + 88 * S; P_BOT = PZ - PH / 2 * math.cos(TILT)
    M_PK = mat("packet", (0.6, 0.7, 1.0), rough=0.3, emit=(0.35, 0.5, 1.0), emit_str=38.0)
    PK = [[sphere("pk", r, (0, 0, -5), M_PK) for r in (0.075, 0.056, 0.04, 0.028)] for _ in PATHS]
    UP = [sphere("pk-up", 0.05, (0, 0, -5), M_PK) for _ in PATHS]

def along(pts, s):
    for p, q in zip(pts, pts[1:]):
        d = (Vector(q) - Vector(p)).length
        if s <= d: return Vector(p).lerp(Vector(q), s / d if d else 0)
        s -= d
    return Vector(pts[-1])

TRAVEL, RISE = 0.60, 0.10  # share of the loop a packet spends on the board, then rising into the interface
def pose(f):
    t = (f % a.loop) / a.loop
    hub = {n: 0.0 for n in ROWS}; row = {n: 0.0 for n in ROWS}
    for k, (name, pts, hub_d) in enumerate(PATHS):
        total = sum((Vector(q) - Vector(p)).length for p, q in zip(pts, pts[1:]))
        hi = [m[0] for m in MODS].index(name)
        u = (t + hi / 6.0 + (k % 2) * 0.5) % 1.0
        for j, o in enumerate(PK[k]):
            s = u / TRAVEL * total - j * 0.17
            if u < TRAVEL and 0 <= s <= total:
                p = along(pts, s); o.location = (p.x, p.y, PT + 0.075); o.scale = (1, 1, 1)
            else: o.location = (0, 0, -5); o.scale = (0, 0, 0)
        if TRAVEL <= u < TRAVEL + RISE:
            v = (u - TRAVEL) / RISE; UP[k].location = (0, PY * 0.5, A_TOP + v * (P_BOT - A_TOP)); UP[k].scale = (1, 1, 1)
        else: UP[k].location = (0, 0, -5); UP[k].scale = (0, 0, 0)
        uh = hub_d / total * TRAVEL
        hub[name] += math.exp(-((u - uh) / 0.035) ** 2)
        row[name] += math.exp(-((u - TRAVEL - RISE) % 1.0) * 5.0)
    for n in ROWS:
        HUB_ICON[n].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 3.0 + 14.0 * hub[n]
        ROWS[n].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 0.4 + 9.0 * row[n]
    return t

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
bgn = w.node_tree.nodes["Background"]; bgn.inputs[0].default_value = (*PAL["world"], 1); bgn.inputs[1].default_value = PAL["world_str"] * (0.45 if a.ad else 1.0)

# ---------- camera ----------
cd = bpy.data.cameras.new("cam"); cam = bpy.data.objects.new("cam", cd); sc.collection.objects.link(cam); sc.camera = cam
CAMS = {"hero": ((9.4, -11.6, 7.4), (0.0, 0.55, 0.85), 52), "close": ((4.6, -6.4, 3.4), (0.0, 0.2, 1.2), 50),
        "top": ((0.01, -6.0, 14.0), (0.0, 0.6, 0.0), 40), "mark": ((3.0, -7.4, 2.1), (0.0, 0.0, 1.3), 58),
        "film": ((13.2, -16.6, 9.4), (0.75, 0.8, 2.4), 50)}
loc, tgt, lens = CAMS[a.cam]
cam.location = loc; cd.lens = lens
cam.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
cd.dof.use_dof = True; cd.dof.focus_distance = (Vector(tgt) - Vector(loc)).length; cd.dof.aperture_fstop = 5.6 if a.cam == "hero" else 3.2

sc.render.image_settings.file_format = "PNG"
def render(path):
    sc.render.filepath = path; bpy.ops.render.render(write_still=True); print("RENDERED", path, flush=True)

if a.film:
    import os
    sc.render.use_persistent_data = True
    def frame(f):
        t = pose(f); w = 2 * math.pi * t
        # a slow sway around the scene; sine motion, so the last frame meets the first
        v = Vector(loc) - Vector(tgt); ang = math.radians(4.5) * math.sin(w)
        v = Vector((v.x * math.cos(ang) - v.y * math.sin(ang), v.x * math.sin(ang) + v.y * math.cos(ang), v.z + 0.3 * math.sin(w + 1.2)))
        cam.location = Vector(tgt) + v; cam.rotation_euler = (-v).to_track_quat("-Z", "Y").to_euler()
        cd.dof.focus_distance = v.length
    if a.ad:
        # frame: (camera, target, lens, f-stop). Catmull-Rom through these, so the move never stops or snaps.
        KEYS = [(0,   (-8.6, -3.4, 0.85), (-5.0, 0.4, 0.25), 34, 2.8),
                (96,  (-6.4, -5.2, 1.5),  (-2.8, 0.3, 0.45), 34, 2.8),
                (192, (-2.6, -7.4, 2.3),  (0.0, 0.0, 1.5),   36, 3.2),
                (300, (3.6, -9.4, 5.0),   (0.0, 0.3, 4.1),   40, 4.0),
                (408, (13.2, -16.6, 9.4), (0.75, 0.8, 2.4),  50, 5.6),
                (480, (14.4, -15.4, 9.9), (0.75, 0.8, 2.4),  50, 5.6)]
        def cr(p0, p1, p2, p3, u):
            return 0.5 * ((2 * p1) + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u ** 3)
        def frame(f):
            pose(f)
            i = max(k for k in range(len(KEYS) - 1) if KEYS[k][0] <= f) if f < KEYS[-1][0] else len(KEYS) - 2
            K = [KEYS[max(0, min(len(KEYS) - 1, j))] for j in (i - 1, i, i + 1, i + 2)]
            u = (f - K[1][0]) / (K[2][0] - K[1][0])
            pos = cr(*(Vector(k[1]) for k in K), u); tg = cr(*(Vector(k[2]) for k in K), u)
            e = u * u * (3 - 2 * u)
            cd.lens = K[1][3] + (K[2][3] - K[1][3]) * e; cd.dof.aperture_fstop = K[1][4] + (K[2][4] - K[1][4]) * e
            cam.location = pos; cam.rotation_euler = (tg - pos).to_track_quat("-Z", "Y").to_euler(); cd.dof.focus_distance = (tg - pos).length
    if a.anim:
        lo, hi = (int(v) for v in a.anim.split(":")); os.makedirs(a.out, exist_ok=True)
        for f in range(lo, hi + 1):
            path = os.path.join(a.out, "f%04d.png" % f)
            if os.path.exists(path): continue
            frame(f); render(path)
    else:
        frame(a.frame); render(a.out)
else:
    render(a.out)
