"""ASAP film "Two clicks", the 3D shots: a small company's operations room at night. Three people (MakeHuman characters built
by the MPFB extension, CC0 assets), desks, laptops, a wall of server racks, and the brand's line as a strip of light that
comes on when ASAP arrives. Blender 4.5, Cycles on the processor.

Needs the MPFB extension and its system asset pack in the Blender user folder (see notes/ad-people-plan-2026-12-02.md).

Usage: blender -b -P office_scene.py -- --shot s1 --out /dir [--frames A:B] [--step 1] [--res 1920x1080] [--samples 64]
       --still T renders one frame at film time T seconds (for checking) instead of the shot's range.
       --screen /path.png puts a recording of the product on the operations laptop (the over-the-shoulder shot).
       --font /path.ttf sets the word ASAP on the wall above the racks; it lights with the line.
Every value that moves is a function of the film time in seconds, so any frame can be rendered alone and in any order.
"""
import bpy, bmesh, os, sys, math, argparse, random
from math import radians, sin, cos, pi
from mathutils import Vector, Matrix
import addon_utils

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ap = argparse.ArgumentParser()
ap.add_argument("--shot", default="s4")
ap.add_argument("--out", default="/tmp/office")
ap.add_argument("--frames", default="")
ap.add_argument("--step", type=int, default=1)
ap.add_argument("--still", type=float, default=None)
ap.add_argument("--res", default="1920x1080")
ap.add_argument("--samples", type=int, default=64)
ap.add_argument("--bounces", type=int, default=6)
ap.add_argument("--eye", type=float, default=14.0, help="watts of the soft light beside the lens in the close shots (it puts light in the eyes)")
ap.add_argument("--screen", default="")
ap.add_argument("--font", default="", help="a .ttf for the ASAP sign on the wall (raw/fonts/schibsted-700.ttf)")
a = ap.parse_args(argv)
W, H = (int(v) for v in a.res.split("x"))
FPS = 25

# ---------- the film's clock (seconds), shared with two-clicks-3d.html ----------
T_LIT = 13.5                                   # the line comes on
SHOTS = {  # name: (film start, film end)
    "s1": (0.0, 3.3), "s2": (3.2, 6.3), "s3": (6.2, 10.0), "s4": (9.9, 15.6), "s5": (15.5, 15.54), "s6": (27.4, 30.6),
    "s7": (30.5, 34.6), "s8": (34.5, 34.54), "s9": (37.8, 41.4),
}
def ss(a_, b_, v): t = min(1, max(0, (v - a_) / (b_ - a_))); return t * t * (3 - 2 * t)
def lerp(a_, b_, k): return a_ + (b_ - a_) * k
def win(t, a_, b_, c_, d_): return min(ss(a_, b_, t), 1 - ss(c_, d_, t))

bpy.ops.wm.read_factory_settings(use_empty=True)
addon_utils.enable("bl_ext.blender_org.mpfb", default_set=True)
from bl_ext.blender_org.mpfb.services.humanservice import HumanService
from bl_ext.blender_org.mpfb.services.targetservice import TargetService
DATA = os.path.expanduser("~/.config/blender/4.5/extensions/.user/blender_org/mpfb/data")

sc = bpy.context.scene
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = a.samples
sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = 0.03; sc.cycles.use_denoising = True
sc.cycles.max_bounces = a.bounces; sc.cycles.caustics_reflective = False; sc.cycles.caustics_refractive = False
sc.render.resolution_x, sc.render.resolution_y = W, H
sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.compression = 15
sc.view_settings.view_transform = "AgX"
try: sc.view_settings.look = "AgX - Medium High Contrast"
except Exception: pass
world = bpy.data.worlds.new("w"); sc.world = world; world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.006, 0.008, 0.014, 1)

# ---------- materials ----------
def mat(name, color, rough=0.5, metal=0.0, emit=None, emit_str=0.0, coat=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; m.use_fake_user = True     # MPFB purges materials nobody uses yet
    p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (*color, 1); p.inputs["Roughness"].default_value = rough; p.inputs["Metallic"].default_value = metal
    p.inputs["Coat Weight"].default_value = coat
    if emit: p.inputs["Emission Color"].default_value = (*emit, 1); p.inputs["Emission Strength"].default_value = emit_str
    return m
COBALT = (0.05, 0.14, 1.0)
M_FLOOR = mat("floor", (0.012, 0.014, 0.02), rough=0.16, coat=0.4)
M_WALL = mat("wall", (0.02, 0.022, 0.03), rough=0.7)
M_RACK = mat("rack", (0.016, 0.018, 0.024), rough=0.35, metal=0.8)
M_DESK = mat("desk", (0.09, 0.075, 0.06), rough=0.45)
M_LEG = mat("leg", (0.02, 0.02, 0.024), rough=0.4, metal=0.9)
M_CHAIR = mat("chair", (0.025, 0.027, 0.034), rough=0.8)
M_ALU = mat("alu", (0.28, 0.29, 0.31), rough=0.3, metal=1.0)
M_BOX = mat("box", (0.42, 0.29, 0.16), rough=0.85)
M_PAPER = mat("paper", (0.9, 0.9, 0.88), rough=0.6)
M_MUG = mat("mug", (0.05, 0.12, 0.7), rough=0.25, coat=0.6)

def value_node(nt, name, v=0.0):
    n = nt.nodes.new("ShaderNodeValue"); n.name = name; n.outputs[0].default_value = v; return n
DRIVEN = []          # (node, function of film time): one clock sets every moving material
def emissive(name, color, strength, fn=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; m.use_fake_user = True; nt = m.node_tree
    p = nt.nodes["Principled BSDF"]; p.inputs["Base Color"].default_value = (0.01, 0.01, 0.012, 1); p.inputs["Emission Color"].default_value = (*color, 1)
    if fn: v = value_node(nt, "drive"); nt.links.new(v.outputs[0], p.inputs["Emission Strength"]); DRIVEN.append((v, lambda t: strength * fn(t)))
    else: p.inputs["Emission Strength"].default_value = strength
    return m

# the line: a strip whose lit part ends at a travelling head (world x), so one value sweeps the whole room
def line_material():
    m = bpy.data.materials.new("line"); m.use_nodes = True; nt = m.node_tree
    p = nt.nodes["Principled BSDF"]; p.inputs["Base Color"].default_value = (0.02, 0.02, 0.03, 1); p.inputs["Emission Color"].default_value = (0.25, 0.38, 1.0, 1)
    geo = nt.nodes.new("ShaderNodeNewGeometry"); sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(geo.outputs["Position"], sep.inputs[0])
    head = value_node(nt, "head", -99)
    sub = nt.nodes.new("ShaderNodeMath"); sub.operation = "SUBTRACT"; nt.links.new(head.outputs[0], sub.inputs[0]); nt.links.new(sep.outputs["X"], sub.inputs[1])
    mul = nt.nodes.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; mul.use_clamp = True; nt.links.new(sub.outputs[0], mul.inputs[0]); mul.inputs[1].default_value = 2.5
    gain = nt.nodes.new("ShaderNodeMath"); gain.operation = "MULTIPLY"; nt.links.new(mul.outputs[0], gain.inputs[0]); gain.inputs[1].default_value = 26.0
    nt.links.new(gain.outputs[0], p.inputs["Emission Strength"])
    DRIVEN.append((head, lambda t: lerp(-7.5, 8.5, ss(T_LIT, T_LIT + 1.75, t)) if t >= T_LIT else -99))
    return m
# the racks' status lights: restless amber before the line, steady cobalt after it has passed them
def led_material():
    m = bpy.data.materials.new("led"); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; L = nt.links
    p = N["Principled BSDF"]; p.inputs["Base Color"].default_value = (0.01, 0.01, 0.01, 1)
    geo = N.new("ShaderNodeNewGeometry"); sep = N.new("ShaderNodeSeparateXYZ"); L.new(geo.outputs["Position"], sep.inputs[0])
    head = value_node(nt, "head", -99); clock = value_node(nt, "clock", 0)
    def math(op, x, y=None, clamp=False):
        n = N.new("ShaderNodeMath"); n.operation = op; n.use_clamp = clamp
        for i, v in enumerate((x, y)):
            if v is None: continue
            if isinstance(v, (int, float)): n.inputs[i].default_value = v
            else: L.new(v, n.inputs[i])
        return n.outputs[0]
    rnd = geo.outputs["Random Per Island"]
    calm = math("MULTIPLY", math("SUBTRACT", head.outputs[0], sep.outputs["X"]), 3.0, True)
    rate = math("ADD", math("MULTIPLY", rnd, 2.6), 0.5)
    phase = math("FRACT", math("ADD", math("MULTIPLY", clock.outputs[0], rate), math("MULTIPLY", rnd, 17.3)))
    blink = math("LESS_THAN", phase, 0.45)
    steady = math("GREATER_THAN", math("FRACT", math("MULTIPLY", rnd, 7.7)), 0.3)
    mixc = N.new("ShaderNodeMix"); mixc.data_type = "RGBA"; L.new(calm, mixc.inputs[0])
    hue = N.new("ShaderNodeMix"); hue.data_type = "RGBA"; L.new(math("GREATER_THAN", math("FRACT", math("MULTIPLY", rnd, 3.1)), 0.7), hue.inputs[0])
    hue.inputs[6].default_value = (1.0, 0.42, 0.05, 1); hue.inputs[7].default_value = (1.0, 0.08, 0.04, 1)
    L.new(hue.outputs[2], mixc.inputs[6]); mixc.inputs[7].default_value = (0.05, 0.16, 1.0, 1)
    L.new(mixc.outputs[2], p.inputs["Emission Color"])
    mixs = N.new("ShaderNodeMix"); L.new(calm, mixs.inputs[0]); L.new(math("MULTIPLY", blink, 9.0), mixs.inputs[2]); L.new(math("MULTIPLY", steady, 4.0), mixs.inputs[3])
    L.new(mixs.outputs[0], p.inputs["Emission Strength"])
    DRIVEN.append((head, lambda t: lerp(-7.5, 8.5, ss(T_LIT, T_LIT + 1.75, t)) if t >= T_LIT else -99)); DRIVEN.append((clock, lambda t: t))
    return m
M_LINE, M_LED = line_material(), led_material()

# ---------- geometry helpers ----------
def box(name, size, loc, m, rot=(0, 0, 0), bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = bpy.context.object; o.name = name; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel: b = o.modifiers.new("b", "BEVEL"); b.width = bevel; b.segments = 3
    o.data.materials.append(m); return o
def area(name, loc, target, energy, color, size, size_y=None):
    l = bpy.data.lights.new(name, "AREA"); l.energy = energy; l.color = color; l.size = size
    if size_y: l.shape = "RECTANGLE"; l.size_y = size_y
    o = bpy.data.objects.new(name, l); sc.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); return o

# ---------- the room ----------
box("floor", (30, 30, 0.1), (0, 0, -0.05), M_FLOOR)
box("wall", (30, 0.2, 6), (0, 4.4, 3), M_WALL)
rng = random.Random(4)
leds = bmesh.new()
for i in range(13):                                   # a wall of racks behind them
    x = -7.2 + i * 1.2
    box(f"rack{i}", (1.0, 0.9, 2.3), (x, 3.6, 1.15), M_RACK, bevel=0.012)
    for u in range(14):                               # each unit: a darker face plate and a few status lights
        z = 0.28 + u * 0.14
        for k in range(rng.randint(2, 6)):
            lx = x - 0.4 + rng.random() * 0.8
            bmesh.ops.create_cube(leds, size=1, matrix=Matrix.Translation((lx, 3.14, z)) @ Matrix.Diagonal((0.022, 0.01, 0.014, 1)))
me = bpy.data.meshes.new("leds"); leds.to_mesh(me); leds.free(); o = bpy.data.objects.new("leds", me); sc.collection.objects.link(o); me.materials.append(M_LED)
box("line-top", (16.5, 0.03, 0.035), (0.45, 3.12, 2.42), M_LINE)          # the line: above the racks …
box("line-floor", (16.5, 0.05, 0.02), (0.45, 3.1, 0.012), M_LINE)         # … and where they meet the floor

if a.font:                                             # the word on the wall: dark until the line arrives
    cu = bpy.data.curves.new("sign", "FONT"); cu.body = "ASAP"; cu.font = bpy.data.fonts.load(a.font); cu.size = 0.62; cu.align_x = "CENTER"; cu.extrude = 0.012
    sign = bpy.data.objects.new("sign", cu); sc.collection.objects.link(sign); sign.location = (0.2, 4.29, 2.62); sign.rotation_euler = (radians(90), 0, 0)
    cu.materials.append(emissive("sign", (0.55, 0.65, 1.0), 9.0, lambda t: 0.02 + 0.98 * ss(T_LIT + 0.7, T_LIT + 1.5, t)))

def desk(x, y=-0.62):
    box("desk", (1.5, 0.78, 0.035), (x, y, 0.735), M_DESK, bevel=0.006)
    box("panel", (1.42, 0.018, 0.46), (x, y - 0.34, 0.49), M_DESK)            # a front panel, as office desks have
    for dx in (-0.7, 0.7):
        for dy in (-0.33, 0.33): box("leg", (0.035, 0.035, 0.72), (x + dx, y + dy, 0.36), M_LEG)
def chair(x, y=-0.04):
    box("seat", (0.48, 0.46, 0.07), (x, y - 0.1, 0.44), M_CHAIR, bevel=0.02)
    box("back", (0.46, 0.06, 0.5), (x, y + 0.14, 0.78), M_CHAIR, rot=(radians(-8), 0, 0), bevel=0.03)
    box("post", (0.05, 0.05, 0.42), (x, y - 0.08, 0.21), M_LEG)
LAPTOPS = {}
def laptop(key, x, y=-0.6, yaw=0.0, screen_img=None):
    g = bpy.data.objects.new(f"laptop-{key}", None); sc.collection.objects.link(g); g.location = (x, y, 0.753); g.rotation_euler = (0, 0, yaw)
    base = box("lbase", (0.33, 0.23, 0.014), (0, 0, 0.007), M_ALU, bevel=0.004); base.parent = g
    tilt = radians(18)                                # the lid leans away from the person; its screen faces them
    n = Vector((0, cos(tilt), sin(tilt))); c = Vector((0, -0.115, 0.014)) + 0.1075 * Vector((0, -sin(tilt), cos(tilt)))    # the lid's normal and centre
    lid = box("lid", (0.33, 0.012, 0.215), c, M_ALU, rot=(tilt, 0, 0), bevel=0.004); lid.parent = g
    # the mark on the back of the lid: a short line that lights when ASAP is open on that machine
    on = {"ops": lambda t: ss(T_LIT + 1.0, T_LIT + 1.6, t), "acc": lambda t: ss(32.0, 32.6, t)}[key]
    bar = box("bar", (0.085, 0.004, 0.007), c - n * 0.0065, emissive(f"bar-{key}", (0.3, 0.42, 1.0), 40.0, on), rot=(tilt, 0, 0)); bar.parent = g
    # the screen: a recording of the product when the camera can read it, else a plain glow
    sm = bpy.data.materials.new(f"screen-{key}"); sm.use_nodes = True; nt = sm.node_tree; p = nt.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (0.01, 0.01, 0.012, 1); p.inputs["Roughness"].default_value = 0.2
    if screen_img:
        tex = nt.nodes.new("ShaderNodeTexImage"); tex.image = bpy.data.images.load(screen_img); tex.extension = "CLIP"
        nt.links.new(tex.outputs[0], p.inputs["Emission Color"]); p.inputs["Emission Strength"].default_value = 0.7
    else:
        p.inputs["Emission Color"].default_value = (0.75, 0.8, 0.95, 1); p.inputs["Emission Strength"].default_value = 1.6
    bpy.ops.mesh.primitive_plane_add(size=1); s = bpy.context.object; s.name = "screen"; s.scale = (0.31, 0.195, 1); bpy.ops.object.transform_apply(scale=True)
    s.rotation_euler = (radians(90) - tilt, 0, pi); s.location = c + n * 0.0065; s.parent = g; s.data.materials.append(sm)
    LAPTOPS[key] = g; return g

OPS_X, ACC_X, WH = -1.9, 0.1, (2.15, 1.0)
desk(OPS_X); chair(OPS_X); laptop("ops", OPS_X, screen_img=a.screen or None)
desk(ACC_X); chair(ACC_X); laptop("acc", ACC_X)
bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.04, depth=0.095, location=(OPS_X - 0.42, -0.5, 0.80)); mug = bpy.context.object; mug.data.materials.append(M_MUG); bpy.ops.object.shade_smooth()
mug.modifiers.new("b", "BEVEL").width = 0.004
box("phone", (0.075, 0.15, 0.008), (OPS_X + 0.36, -0.5, 0.757), M_RACK, rot=(0, 0, radians(12)), bevel=0.003)
for i, (dx, dz, s) in enumerate([(0.0, 0.0, 0.5), (0.56, 0.0, 0.44), (0.1, 0.5, 0.4), (-0.6, 0.0, 0.36), (0.6, 0.44, 0.3)]):   # the warehouse corner: stock in boxes
    box(f"carton{i}", (s, s * 0.9, s), (3.5 + dx, 1.9 + (i % 2) * 0.2, s / 2 + dz), M_BOX, rot=(0, 0, radians(rng.uniform(-12, 12))), bevel=0.006)
box("pallet", (1.5, 1.1, 0.12), (3.6, 1.95, 0.0), M_DESK)

# his printout on the desk, her tablet
paper = box("paper", (0.21, 0.297, 0.002), (0.1 + 0.44, -0.52, 0.755), M_PAPER, rot=(0, 0, radians(20)))
tablet = box("tablet", (0.26, 0.012, 0.19), (0, 0, -5), M_RACK, bevel=0.004)
tab_glow = box("tabglow", (0.24, 0.002, 0.17), (0, -0.0075, 0), emissive("tabscreen", (0.3, 0.42, 1.0), 3.0, lambda t: 0.25 + 0.75 * ss(33.0, 33.6, t))); tab_glow.parent = tablet

# ---------- the people ----------
import bl_ext.blender_org.mpfb as _mpfb
EXPR = os.path.join(os.path.dirname(_mpfb.__file__), "data/targets/expression/units/caucasian"); FACE = {}
def person(tag, gender, age, skin, hair, clothes, eyes="brown", brow="eyebrow001", height=0.5):
    m = TargetService.get_default_macro_info_dict(); m.update(gender=gender, age=age, muscle=0.5, weight=0.5, height=height, proportions=0.6)
    m["race"] = dict(asian=0.0, caucasian=1.0, african=0.0)
    base = HumanService.create_human(macro_detail_dict=m); HumanService.add_builtin_rig(base, "default")
    add = lambda kind, name, typ: HumanService.add_mhclo_asset(f"{DATA}/{kind}/{name}/{name}.mhclo", base, asset_type=typ, subdiv_levels=1 if kind == "clothes" else 0)
    HumanService.set_character_skin(f"{DATA}/skins/{skin}/{skin}.mhmat", base, skin_type="ENHANCED_SSS")
    HumanService.add_mhclo_asset(f"{DATA}/eyes/high-poly/high-poly.mhclo", base, asset_type="Eyes", subdiv_levels=0, material_type="PROCEDURAL_EYES")
    add("eyebrows", brow, "Eyebrows"); add("eyelashes", "eyelashes01", "Eyelashes"); add("hair", hair, "Hair"); add("teeth", "teeth_base", "Teeth")
    for c in clothes: add("clothes", c, "Clothes")
    s = base.modifiers.new("smooth", "SUBSURF"); s.levels = 1; s.render_levels = 1
    rig = base.parent; rig.name = tag
    FACE[tag] = {}                                     # the few face shapes the film uses: a blink and a small smile
    for key, f in (("blinkL", "eye-left-closure"), ("blinkR", "eye-right-closure"), ("smile", "mouth-corner-puller")):
        TargetService.load_target(base, f"{EXPR}/{f}.target.gz", weight=0.0, name=key); FACE[tag][key] = base.data.shape_keys.key_blocks[-1]
    for pb in rig.pose.bones: pb.rotation_mode = "QUATERNION"
    return rig
ops = person("ops", 0.0, 0.56, "middleage_caucasian_female", "long01", ["female_elegantsuit01", "shoes01"])
acc = person("acc", 1.0, 0.48, "young_caucasian_male", "short01", ["male_casualsuit01", "shoes02"])
wh = person("wh", 0.0, 0.40, "young_caucasian_female", "ponytail01", ["male_worksuit01", "shoes03"], brow="eyebrow003")

def reset(rig):
    for pb in rig.pose.bones: pb.rotation_quaternion = (1, 0, 0, 0); pb.location = (0, 0, 0)
def rot(rig, name, axis, deg):
    """Turn one bone about an axis of the person's own space (X = their left, -Y = in front of them, Z = up), through the bone's head."""
    if abs(deg) < 1e-4: return
    bpy.context.view_layer.update(); pb = rig.pose.bones[name]; M = pb.matrix.copy(); h = M.to_translation()
    pb.matrix = Matrix.Translation(h) @ Matrix.Rotation(radians(deg), 4, axis) @ Matrix.Translation(-h) @ M
def drop(rig, dz, dy=0.0):
    bpy.context.view_layer.update(); pb = rig.pose.bones["root"]; pb.matrix = Matrix.Translation((0, dy, -dz)) @ pb.matrix
HIP = {r.name: (r.matrix_world @ r.data.bones["upperleg01.L"].head_local).z for r in (ops, acc, wh)}
def aim(rig, name, child, d):
    """Point one bone (from its head to its child's head) along a direction given in the person's own space."""
    bpy.context.view_layer.update(); pb = rig.pose.bones[name]; cur = (rig.pose.bones[child].head - pb.head).normalized()
    M = pb.matrix.copy(); h = M.to_translation()
    pb.matrix = Matrix.Translation(h) @ cur.rotation_difference(Vector(d).normalized()).to_matrix().to_4x4() @ Matrix.Translation(-h) @ M
def arm(rig, side, upper, fore):
    """Directions for the left arm; the right arm mirrors them."""
    sg = 1 if side == "L" else -1
    aim(rig, f"upperarm01.{side}", f"lowerarm01.{side}", (upper[0] * sg, upper[1], upper[2])); aim(rig, f"lowerarm01.{side}", f"wrist.{side}", (fore[0] * sg, fore[1], fore[2]))
def arms_desk(rig, tense, bob=(0.0, 0.0)):
    """Elbows by the ribs, forearms on the desk, hands at the keyboard. tense lifts the shoulders; bob moves each hand a little (typing)."""
    for i, side in enumerate("LR"):
        arm(rig, side, (0.16, -0.24, -0.96), (-0.42, -0.9, 0.13 + bob[i]))
        rot(rig, f"clavicle.{side}", "Y", (1 if side == "L" else -1) * -9 * tense)
def arms_down(rig):
    for side in "LR": arm(rig, side, (0.13, 0.02, -0.99), (0.07, -0.2, -0.98))
def head(rig, turn=0.0, nod=0.0, tilt=0.0, jaw=0.0):
    rot(rig, "neck01", "Z", turn * 0.35); rot(rig, "head", "Z", turn * 0.65); rot(rig, "neck01", "X", nod * 0.4); rot(rig, "head", "X", nod * 0.6)
    rot(rig, "head", "Y", tilt); rot(rig, "jaw", "X", jaw)
def sit(rig, lean=4.0):
    drop(rig, HIP[rig.name] - 0.53)
    for side in "LR":
        sg = 1 if side == "L" else -1
        aim(rig, f"upperleg01.{side}", f"lowerleg01.{side}", (0.1 * sg, -1, 0.02)); aim(rig, f"lowerleg01.{side}", f"foot.{side}", (0.0, -0.08, -1))
    rot(rig, "spine05", "X", lean)
def talk(t, spans):   # the jaw follows the syllables, roughly
    for a_, b_ in spans:
        if a_ < t < b_: return 6.5 * abs(sin((t - a_) * 15.5)) * (0.55 + 0.45 * sin((t - a_) * 4.1 + 1) ** 2) * win(t, a_, a_ + 0.1, b_ - 0.15, b_)
    return 0.0
SPEAK = {"ops": [(29.45, 30.7)], "acc": [(3.7, 6.4), (27.9, 29.3)], "wh": [(6.9, 10.0)]}
def hand(rig, side): bpy.context.view_layer.update(); return rig.matrix_world @ rig.pose.bones[f"wrist.{side}"].tail

SEAT_Y = -0.1                                  # where the two seated people sit, close enough for their hands to reach the keys
def pose(t):
    calm = ss(T_LIT + 0.2, T_LIT + 1.8, t); tense = 1 - calm
    breath = lambda i: sin(t * 1.5 + i * 2.1)
    # --- operations: at her desk the whole film ---
    reset(ops); ops.location = (OPS_X, SEAT_Y, 0); ops.rotation_euler = (0, 0, 0)
    sit(ops, 5 + 3 * tense * ss(0.5, 3, t) + 0.6 * breath(0))
    typing = (1 - ss(1.6, 2.2, t)) * 0.9 + win(t, T_LIT + 1.2, T_LIT + 1.6, 26.5, 27.2) * 0.6 + ss(31.2, 31.8, t) * 0.5
    arms_desk(ops, tense * ss(0.6, 3.0, t), (0.05 * typing * sin(t * 17), 0.05 * typing * sin(t * 17 + 1.7)))
    look_phone = win(t, 1.5, 2.1, 2.6, 3.1)                              # the phone buzzes: a glance to her left
    turn_acc = win(t, 27.6, 28.2, 30.6, 31.2)                             # he is at her left shoulder
    up = win(t, T_LIT + 0.3, T_LIT + 1.0, T_LIT + 2.6, T_LIT + 3.4)        # the light passes: she looks up
    head(ops, turn=24 * look_phone + 30 * turn_acc, nod=5 - 2 * look_phone - 10 * up - 5 * turn_acc + 0.8 * breath(0), jaw=talk(t, SPEAK["ops"]))
    # --- accounts: at his desk; he comes over to her for the question, then is back at his own ---
    reset(acc)
    at_ops = 27.0 < t < 30.55
    if at_ops:
        acc.location = (OPS_X + 0.6, SEAT_Y + 0.36, 0); acc.rotation_euler = (0, 0, radians(-16))
        rot(acc, "spine05", "X", 20 + 0.8 * breath(1)); rot(acc, "spine03", "X", 10); arms_down(acc)
        arm(acc, "R", (0.2, -0.45, -0.87), (-0.1, -0.75, -0.6))                              # his right hand on the edge of her desk
        head(acc, turn=-4 + 12 * win(t, 29.3, 29.8, 30.6, 31), nod=10 - 6 * win(t, 27.9, 28.3, 29.2, 29.6), jaw=talk(t, SPEAK["acc"]))
    else:
        acc.location = (ACC_X, SEAT_Y, 0); acc.rotation_euler = (0, 0, 0)
        work = ss(31.8, 32.4, t)
        sit(acc, 4 + 0.6 * breath(1)); arms_desk(acc, tense, (0.05 * work * sin(t * 16 + 0.5), 0.05 * work * sin(t * 16 + 2.1)))
        ask = win(t, 3.3, 3.9, 6.3, 6.9)                                   # he turns to her and raises a hand
        if ask > 0.02:
            arm(acc, "R", (0.16 + 0.2 * ask, -0.24 - 0.3 * ask, -0.96 + 0.2 * ask), (-0.42 + 0.5 * ask, -0.9 + 0.35 * ask, 0.13 + 0.75 * ask))
        up = win(t, T_LIT + 0.8, T_LIT + 1.5, T_LIT + 2.8, T_LIT + 3.6)
        head(acc, turn=-32 * ask, nod=4 - 3 * ask - 9 * up + 0.8 * breath(1), jaw=talk(t, SPEAK["acc"]))
    # --- the warehouse: on her feet by the stock, a tablet in her hands ---
    reset(wh); wh.location = (WH[0], WH[1], 0); wh.rotation_euler = (0, 0, radians(16))
    rot(wh, "spine05", "X", 2 + 0.7 * breath(2))
    for side in "LR":
        arm(wh, side, (0.14, -0.12, -0.98), (-0.5, -0.78, 0.36)); rot(wh, f"clavicle.{side}", "Y", (1 if side == "L" else -1) * -8 * tense)
    say = win(t, 6.5, 7.0, 9.9, 10.5); up = win(t, T_LIT + 1.3, T_LIT + 2.0, T_LIT + 3.0, T_LIT + 3.8)
    head(wh, turn=-14 * say, nod=14 - 12 * say - 18 * up + 0.8 * breath(2), jaw=talk(t, SPEAK["wh"]))
    l, r = hand(wh, "L"), hand(wh, "R")
    tablet.location = (l + r) / 2 + Vector((0, -0.03, 0.03)); tablet.rotation_euler = (radians(-55), 0, radians(16))
    for i, k in enumerate(("ops", "acc", "wh")):          # blinks every few seconds, each on their own beat; a small smile once it is quiet
        period = 3.3 + i * 0.6; ph = (t + i * 1.3) % period; b = max(0.0, 1 - abs(ph - 0.12) / 0.12)
        FACE[k]["blinkL"].value = FACE[k]["blinkR"].value = b
        FACE[k]["smile"].value = 0.45 * calm + (0.35 * win(t, 29.4, 29.9, 30.8, 31.4) if k == "ops" else 0)
    for node, fn in DRIVEN: node.outputs[0].default_value = fn(t)
    lights(t)

# ---------- light ----------
KEY = {k: area(f"key-{k}", (x + 0.9, y - 2.2, 2.6), (x, y, 1.15), 1, (1.0, 0.93, 0.86), 1.6) for k, (x, y) in (("ops", (OPS_X, SEAT_Y)), ("acc", (ACC_X, SEAT_Y)), ("wh", WH))}
SCR = {k: area(f"scr-{k}", (x, -0.62, 0.9), (x, SEAT_Y, 1.2), 1, (0.75, 0.82, 1.0), 0.3, 0.2) for k, x in (("ops", OPS_X), ("acc", ACC_X))}
TAB = area("scr-wh", (WH[0] - 0.1, WH[1] - 0.45, 1.05), (WH[0], WH[1], 1.5), 1, (0.75, 0.82, 1.0), 0.25)
RIM = [area(f"rim{i}", (x, 2.9, 2.5), (x, 0.0, 1.2), 1, (0.2, 0.32, 1.0), 2.5, 0.5) for i, x in enumerate((-4.0, -1.9, 0.1, 2.15, 4.2))]
FILL = area("fill", (0, -5, 4.5), (0, 0.5, 1), 1, (0.5, 0.6, 1.0), 8)
EYE = area("eye", (0, -3, 1.3), (0, 0, 1.2), 0, (1.0, 0.95, 0.9), 0.7)      # moved beside the lens by camera(); off in the wide shots
def lights(t):
    head_x = lerp(-7.5, 8.5, ss(T_LIT, T_LIT + 1.75, t)) if t >= T_LIT else -99
    calm = ss(T_LIT + 0.3, T_LIT + 2.2, t)
    for k, l in KEY.items(): l.data.energy = lerp(26, 95, calm)
    on = {"ops": ss(T_LIT + 1.0, T_LIT + 1.6, t), "acc": ss(32.0, 32.6, t)}
    for k, l in SCR.items(): l.data.energy = lerp(9, 12, on[k]); l.data.color = (lerp(0.75, 0.45, on[k]), lerp(0.82, 0.58, on[k]), 1.0)
    w_on = ss(33.0, 33.6, t); TAB.data.energy = lerp(1.5, 7, w_on); TAB.data.color = (lerp(0.75, 0.45, w_on), lerp(0.82, 0.58, w_on), 1.0)
    for l in RIM: l.data.energy = 380 * min(1, max(0, (head_x - l.location.x) * 0.8 + 0.5)) + 14
    FILL.data.energy = lerp(60, 150, calm)
    world.node_tree.nodes["Background"].inputs[1].default_value = lerp(0.6, 1.0, calm)

# ---------- cameras: [film time, position, look-at, lens mm, f-stop] keys per shot ----------
OH = (OPS_X, SEAT_Y - 0.1, 1.2); AH = (ACC_X, SEAT_Y - 0.1, 1.27); WHD = (WH[0], WH[1], 1.5); MID = (0.1, 0.2, 1.05)
CAMS = {
    "s1": [(0.0, (OPS_X + 0.85, -2.85, 1.1), (OPS_X, SEAT_Y, 1.05), 62, 2.0, OH), (3.3, (OPS_X + 0.78, -2.6, 1.1), (OPS_X, SEAT_Y, 1.06), 62, 2.0, OH)],
    "s2": [(3.2, (ACC_X + 0.95, -2.8, 1.14), (ACC_X - 0.05, SEAT_Y, 1.09), 62, 2.0, AH), (6.3, (ACC_X + 0.86, -2.6, 1.14), (ACC_X - 0.05, SEAT_Y, 1.1), 62, 2.0, AH)],
    "s3": [(6.2, (WH[0] - 1.15, WH[1] - 3.3, 1.42), (WH[0] - 0.05, WH[1], 1.25), 58, 2.0, WHD), (10.0, (WH[0] - 1.05, WH[1] - 3.05, 1.42), (WH[0] - 0.05, WH[1], 1.26), 58, 2.0, WHD)],
    "s4": [(9.9, (0.2, -5.6, 1.4), MID, 30, 4.0, AH), (15.6, (0.2, -5.1, 1.36), MID, 30, 4.0, AH)],
    "s5": [(15.5, (OPS_X + 0.36, SEAT_Y + 0.5, 1.3), (OPS_X - 0.04, -0.74, 0.9), 35, 2.8, (OPS_X, -0.74, 0.88))],
    "s6": [(27.4, (OPS_X + 1.15, -2.9, 1.34), (OPS_X + 0.2, SEAT_Y + 0.1, 1.2), 46, 2.4, OH), (30.6, (OPS_X + 1.05, -2.7, 1.34), (OPS_X + 0.2, SEAT_Y + 0.1, 1.21), 46, 2.4, OH)],
    "s7": [(30.5, (0.2, -5.2, 1.38), MID, 30, 4.0, AH), (34.6, (0.2, -4.7, 1.34), MID, 30, 4.0, AH)],
    "s8": [(34.5, (WH[0] - 0.95, WH[1] - 2.3, 1.5), (WH[0] - 0.1, WH[1], 1.3), 50, 2.2, WHD)],
    "s9": [(37.8, (0.2, -4.8, 1.34), MID, 30, 4.0, AH), (41.4, (0.2, -5.6, 1.44), MID, 30, 4.0, AH)],
}
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = cam
cam.data.dof.use_dof = True; cam.data.sensor_width = 36
def camera(shot, t):
    keys = CAMS[shot]; a0 = keys[0]; b0 = keys[-1]; k = 0 if len(keys) == 1 else min(1, max(0, (t - a0[0]) / (b0[0] - a0[0])))
    loc = Vector(a0[1]).lerp(Vector(b0[1]), k); tgt = Vector(a0[2]).lerp(Vector(b0[2]), k)
    cam.location = loc; cam.rotation_euler = (tgt - loc).to_track_quat("-Z", "Y").to_euler()
    cam.data.lens = lerp(a0[3], b0[3], k); cam.data.dof.aperture_fstop = a0[4]; cam.data.dof.focus_distance = (Vector(a0[5]) - loc).length
    close = shot in ("s1", "s2", "s3", "s6", "s8"); head = Vector(a0[5]); EYE.data.energy = a.eye * ((head - loc).length / 2.8) ** 2 if close else 0
    if close: EYE.location = (loc.x - 0.3, loc.y, head.z - 0.12); EYE.rotation_euler = (head - EYE.location).to_track_quat("-Z", "Y").to_euler()

# ---------- render ----------
os.makedirs(a.out, exist_ok=True)
t0, t1 = SHOTS[a.shot]
if a.still is not None:
    todo = [(a.still, f"{a.out}/{a.shot}-t{a.still:05.2f}.png")]
else:
    n = round((t1 - t0) * FPS); fa, fb = (int(v) for v in a.frames.split(":")) if a.frames else (0, n)
    todo = [(t0 + f / FPS, f"{a.out}/f{f:04d}.png") for f in range(fa, min(fb, n) if n else 1, a.step)] if n > 1 else [(t0, f"{a.out}/f0000.png")]
import time
for t, path in todo:
    if os.path.exists(path): continue
    s = time.time(); pose(t); camera(a.shot, t); sc.render.filepath = path; bpy.ops.render.render(write_still=True)
    print(f"FRAME {a.shot} t={t:.2f} {time.time() - s:.1f}s", flush=True)
