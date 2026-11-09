# pyright: reportMissingImports=false
# (bpy / mathutils exist only inside Blender's bundled Python.)
"""ATELIER NORTH — procedural architecture scenes for Blender 5.2 (Cycles, CPU).

Usage (always pass --python-exit-code 1: without it Blender exits 0 even when this script raises):
  blender -b --factory-startup --python-exit-code 1 -P scenes.py -- --scene pavilion --out ../raw/pavilion.png --res 1920x1200 --samples 64
  blender -b --factory-startup --python-exit-code 1 -P scenes.py -- --scene pavilion --variant tall --out ../raw/pavilion-tall.png --res 1080x1620
  blender -b --factory-startup --python-exit-code 1 -P scenes.py -- --scene pavilion --seq --frames 72 --out ../raw/seq/ --res 1280x720 --samples 24

Scenes: pavilion, study, chapel, terraces. Variants: wide (landscape), tall (portrait, composed for mobile) and
detail (a second, different camera at 4:5 for the project pages; the pavilion's is inside the glass room).
--seq renders the signature sequence on its own camera path (a truck along the pool, facing the building) under the
sun of one equinox day at Hald, 56.1° N, from 6° after sunrise to 1° before sunset: the same formulas as
src/lib/sun.ts. Each run writes blender/seq-sun.json, which src/lib/sun.test.ts checks against the site's readout.
Everything here is generated (geometry, terrain, trees, materials, sky): licence-clean, deterministic (seeded).

Photographic rules applied (ART_DIRECTION.md):
  - the camera is always level; framing uses lens shift, so verticals stay vertical (architectural photography);
  - the sun is low and raking, so it reveals board marks, limewash and grass; no high noon, no glossy CGI sky;
  - aerial perspective: trees fade toward a cool grey-blue with distance;
  - texture scales are in metres (object coordinates), so materials read correctly at every distance.
"""
import argparse
import json
import math
import os
import random
import sys

import bpy
from mathutils import Vector

# ----------------------------------------------------------------------------- args
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ap = argparse.ArgumentParser()
ap.add_argument("--scene", default="pavilion")
ap.add_argument("--variant", default="wide", choices=["wide", "tall", "detail"])
ap.add_argument("--out", required=True)
ap.add_argument("--res", default="1920x1200")
ap.add_argument("--samples", type=int, default=64)
ap.add_argument("--seq", action="store_true")
ap.add_argument("--frames", type=int, default=72)
ap.add_argument("--start", type=int, default=0)
ap.add_argument("--end", type=int, default=-1)
ap.add_argument("--skip-existing", action="store_true", help="--seq: keep frames already on disk (resume)")
ap.add_argument("--sun-gain", type=float, default=1.0, help="multiply the sun lamp (look development only)")
ap.add_argument("--shift", type=float, default=None, help="override the preset lens shift (more sky above a level horizon)")
ap.add_argument("--export-model", action="store_true",
                help="write the scene as JSON to --out (boxes, planes, trees and boulders inside the site cut) for the live sun study; no render")
args = ap.parse_args(argv)
W, H = (int(v) for v in args.res.split("x"))

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# --export-model: every box, plane, tree and boulder the scene builds is also recorded here (Blender units = metres).
MODEL = {"boxes": [], "planes": [], "trees": [], "boulders": []}


def smoothstep(a, b, x):
    t = max(0.0, min(1.0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


# ----------------------------------------------------------------------------- materials
def material(name, base, rough, var=0.0, col_scale=0.6, bump=0.0, bump_scale=12.0, bands=0.0, band_scale=8.0,
             spec=None, emit=None, base2=None, transmission=0.0):
    """Principled material with colour variation and bump driven by object coordinates (metres)."""
    m = bpy.data.materials.new(name)  # Blender 5.2: new materials already carry a Principled BSDF node tree
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = rough
    tc = nt.nodes.new("ShaderNodeTexCoord")
    if var > 0 or base2:
        n1 = nt.nodes.new("ShaderNodeTexNoise")
        n1.inputs["Scale"].default_value = col_scale
        n1.inputs["Detail"].default_value = 6.0
        nt.links.new(tc.outputs["Object"], n1.inputs["Vector"])
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        lo = base if base2 else [max(0.0, c * (1 - var)) for c in base]
        hi = base2 if base2 else [min(1.0, c * (1 + var)) for c in base]
        ramp.color_ramp.elements[0].position = 0.35
        ramp.color_ramp.elements[1].position = 0.65
        ramp.color_ramp.elements[0].color = (*lo, 1)
        ramp.color_ramp.elements[1].color = (*hi, 1)
        nt.links.new(n1.outputs["Fac"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    else:
        bsdf.inputs["Base Color"].default_value = (*base, 1)
    normal = None
    if bump > 0:
        n2 = nt.nodes.new("ShaderNodeTexNoise")
        n2.inputs["Scale"].default_value = bump_scale
        n2.inputs["Detail"].default_value = 10.0
        nt.links.new(tc.outputs["Object"], n2.inputs["Vector"])
        b1 = nt.nodes.new("ShaderNodeBump")
        b1.inputs["Strength"].default_value = bump
        nt.links.new(n2.outputs["Fac"], b1.inputs["Height"])
        normal = b1.outputs["Normal"]
    if bands > 0:  # board-marked formwork: horizontal boards
        wave = nt.nodes.new("ShaderNodeTexWave")
        wave.wave_type = "BANDS"
        wave.bands_direction = "Z"
        wave.inputs["Scale"].default_value = band_scale
        wave.inputs["Distortion"].default_value = 2.0
        wave.inputs["Detail"].default_value = 4.0
        nt.links.new(tc.outputs["Object"], wave.inputs["Vector"])
        b2 = nt.nodes.new("ShaderNodeBump")
        b2.inputs["Strength"].default_value = bands
        nt.links.new(wave.outputs["Fac"], b2.inputs["Height"])
        if normal is not None:
            nt.links.new(normal, b2.inputs["Normal"])
        normal = b2.outputs["Normal"]
    if normal is not None:
        nt.links.new(normal, bsdf.inputs["Normal"])
    if spec is not None:
        bsdf.inputs["Specular IOR Level"].default_value = spec
    if transmission > 0:
        bsdf.inputs["Transmission Weight"].default_value = transmission
        bsdf.inputs["IOR"].default_value = 1.45
    if emit:
        bsdf.inputs["Emission Color"].default_value = (*emit[0], 1)
        bsdf.inputs["Emission Strength"].default_value = emit[1]
    return m


MAT = {}


def mats():
    MAT["concrete"] = material("concrete", (0.40, 0.385, 0.36), 0.86, var=0.14, col_scale=0.5, bump=0.08, bump_scale=30, bands=0.45, band_scale=2.6)
    MAT["limewash"] = material("limewash", (0.74, 0.70, 0.63), 0.93, var=0.06, col_scale=1.2, bump=0.10, bump_scale=18)
    MAT["oak"] = material("oak", (0.33, 0.21, 0.12), 0.52, var=0.22, col_scale=3.0, bump=0.04, bump_scale=40)
    MAT["glass"] = material("glass", (0.85, 0.88, 0.88), 0.02, spec=0.7, transmission=1.0)  # lit rooms show through at dusk
    MAT["water"] = material("water", (0.008, 0.012, 0.014), 0.02, bump=0.05, bump_scale=1.4, spec=0.8)
    MAT["gravel"] = material("gravel", (0.46, 0.44, 0.40), 1.0, var=0.18, col_scale=4.0, bump=0.45, bump_scale=60)
    MAT["meadow"] = material("meadow", (0.105, 0.115, 0.045), 1.0, base2=(0.26, 0.22, 0.10), col_scale=0.08, bump=0.55, bump_scale=35)
    MAT["stone"] = material("stone", (0.33, 0.32, 0.30), 0.72, var=0.12, col_scale=2.0, bump=0.25, bump_scale=9)
    MAT["glow"] = material("glow", (1.0, 0.75, 0.48), 1.0, emit=((1.0, 0.68, 0.40), 0.0))
    # aerial perspective bands for trees: near → far fades to the sky's cool grey-blue
    MAT["tree_near"] = material("tree_near", (0.020, 0.032, 0.022), 0.9, var=0.25, col_scale=0.2)
    MAT["tree_mid"] = material("tree_mid", (0.055, 0.070, 0.068), 0.9)
    MAT["tree_far"] = material("tree_far", (0.13, 0.155, 0.17), 0.9)


# ----------------------------------------------------------------------------- geometry
def box(name, size, loc, mat, bevel=0.012):
    MODEL["boxes"].append({"name": name, "size": list(size), "loc": list(loc), "mat": mat})
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        b = o.modifiers.new("bevel", "BEVEL")
        b.width = bevel
        b.segments = 2
    o.data.materials.append(MAT[mat])
    return o


def plane(name, size, loc, mat):
    MODEL["planes"].append({"name": name, "size": list(size), "loc": list(loc), "mat": mat})
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = (size[0], size[1], 1)
    bpy.ops.object.transform_apply(scale=True)
    o.data.materials.append(MAT[mat])
    return o


def hills(seed, amp, flat_center, flat_r, low=None):
    """Height field from summed directional sine waves (deterministic), flat near the building.
    `low` = (azimuth, half-width, scale): seen from the origin, that compass sector keeps only `scale` of the height
    (an open horizon, so a sun a few degrees up is not hidden behind a hill)."""
    rnd = random.Random(seed)
    waves = [(rnd.uniform(0.006, 0.03), rnd.uniform(0, 2 * math.pi), rnd.uniform(0, math.pi), rnd.uniform(0.4, 1.0)) for _ in range(8)]
    norm = sum(w[3] for w in waves)

    def h(x, y):
        k = smoothstep(flat_r, flat_r * 2.8, math.hypot(x - flat_center[0], y - flat_center[1]))
        if low is not None:
            off = abs((math.degrees(math.atan2(x, y)) - low[0] + 180.0) % 360.0 - 180.0)   # compass bearing from the origin
            k *= low[2] + (1.0 - low[2]) * smoothstep(low[1], low[1] + 25.0, off)
        s = sum(a * math.sin(f * (x * math.cos(t) + y * math.sin(t)) + ph) for f, ph, t, a in waves) / norm
        return k * amp * (0.55 + 0.45 * s)
    return h


def terrain(name, center, size, height, mat="meadow", n=200):
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=n, y_subdivisions=n, size=size, location=(center[0], center[1], 0))
    o = bpy.context.active_object
    o.name = name
    for v in o.data.vertices:
        v.co.z = height(v.co.x + center[0], v.co.y + center[1])
    bpy.ops.object.shade_smooth()
    o.data.materials.append(MAT[mat])
    return o


def spruce_mesh(seed):
    """A spruce: a trunk and 12 drooping, ragged tiers (jittered branch tips), unit height, instanced everywhere.
    Cones with clean 6-8 sided rims read as toy trees at hero scale; the ragged rims read as branches."""
    rnd = random.Random(seed)
    parts = []
    bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=0.012, depth=0.9, location=(0, 0, 0.45))
    parts.append(bpy.context.active_object)
    tiers = 12
    for i in range(tiers):
        u = i / (tiers - 1)
        r = (0.24 - 0.21 * u ** 0.9) * rnd.uniform(0.85, 1.15)
        d = 0.17 - 0.07 * u
        z0 = 0.10 + 0.78 * u
        n = 16
        bpy.ops.mesh.primitive_cone_add(vertices=n, radius1=r, radius2=0.0, depth=d, location=(0, 0, z0 + d / 2),
                                        rotation=(rnd.uniform(-0.05, 0.05), rnd.uniform(-0.05, 0.05), rnd.uniform(0, math.pi)))
        cone = bpy.context.active_object
        rim = [v for v in cone.data.vertices if abs(v.co.z + d / 2) < 1e-6 and v.co.length > 1e-6]
        for k, v in enumerate(rim):                  # alternate long and short branch tips, drooping at the ends
            f = (1.18 if k % 2 == 0 else 0.72) * rnd.uniform(0.85, 1.15)
            v.co.x *= f
            v.co.y *= f
            v.co.z -= d * 0.35 * (f - 0.7)
        parts.append(cone)
    for p in parts:
        p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    proto = bpy.context.active_object
    mesh = proto.data
    bpy.data.objects.remove(proto)
    return mesh


def forest(seed, count, region, height_fn, cam_xy, keep=None):
    """Scatter linked-duplicate spruces; material band by distance from the camera (aerial perspective)."""
    rnd = random.Random(seed)
    meshes = {k: [spruce_mesh(seed * 10 + j) for j in range(3)] for k in ("tree_near", "tree_mid", "tree_far")}
    for k, variants in meshes.items():
        for me in variants:
            me.materials.append(MAT[k])
    centers = []
    while len(centers) < max(4, count // 28):
        cx, cy = rnd.uniform(region[0], region[1]), rnd.uniform(region[2], region[3])
        if keep is None or keep(cx, cy):
            centers.append((cx, cy))
    placed = 0
    tries = 0
    while placed < count and tries < count * 30:
        tries += 1
        if rnd.random() < 0.8:                       # stands, not a lattice
            cx, cy = rnd.choice(centers)
            x, y = rnd.gauss(cx, 16.0), rnd.gauss(cy, 16.0)
        else:
            x, y = rnd.uniform(region[0], region[1]), rnd.uniform(region[2], region[3])
        if keep is not None and not keep(x, y):
            continue
        d = math.hypot(x - cam_xy[0], y - cam_xy[1])
        band = "tree_near" if d < 110 else ("tree_mid" if d < 210 else "tree_far")
        o = bpy.data.objects.new(f"spruce{placed}", rnd.choice(meshes[band]))
        hgt = rnd.uniform(12, 28)
        sx, sy = rnd.uniform(0.8, 1.1), rnd.uniform(0.8, 1.1)
        rot = (rnd.uniform(-0.04, 0.04), rnd.uniform(-0.04, 0.04), rnd.uniform(0, 2 * math.pi))
        z = height_fn(x, y) - 0.3
        o.scale = (hgt * sx, hgt * sy, hgt)
        o.rotation_euler = rot
        o.location = (x, y, z)
        MODEL["trees"].append({"x": x, "y": y, "z": z, "h": hgt, "sx": sx, "sy": sy, "rot": rot[2]})
        scene.collection.objects.link(o)
        placed += 1


def boulder(loc, s):
    MODEL["boulders"].append({"loc": list(loc), "size": [s * 1.4, s, s * 0.55]})
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=1, location=loc)
    o = bpy.context.active_object
    o.scale = (s * 1.4, s, s * 0.55)
    d = o.modifiers.new("disp", "DISPLACE")
    t = bpy.data.textures.new("rock", "CLOUDS")
    t.noise_scale = 0.6
    d.texture = t
    d.strength = 0.25 * s
    o.modifiers.new("smooth", "SUBSURF").levels = 1
    o.data.materials.append(MAT["stone"])
    return o


def area_light(name, loc, size, color, energy=0.0):
    L = bpy.data.objects.new(name, bpy.data.lights.new(name, "AREA"))
    L.data.size = size
    L.data.color = color
    L.data.energy = energy
    L.location = loc
    scene.collection.objects.link(L)
    return L


# ----------------------------------------------------------------------------- light & camera
def sun_dir(elev, azim):
    e, a = math.radians(elev), math.radians(azim)
    return Vector((math.cos(e) * math.sin(a), math.cos(e) * math.cos(a), math.sin(e)))


def setup_world():
    w = bpy.data.worlds.new("sky")
    scene.world = w
    nt = w.node_tree
    bg = nt.nodes["Background"]
    sky = nt.nodes.new("ShaderNodeTexSky")
    sky.sky_type = "MULTIPLE_SCATTERING"
    sky.sun_disc = False
    nt.links.new(sky.outputs["Color"], bg.inputs["Color"])
    lamp = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN"))
    scene.collection.objects.link(lamp)
    lamp.data.angle = math.radians(0.55)
    return sky, bg, lamp


def set_sun(sky, bg, lamp, elev, azim, strength=4.0, sky_strength=0.16):
    sky.sun_elevation = math.radians(max(elev, 0.5))
    sky.sun_rotation = math.radians(azim)
    d = sun_dir(elev, azim)
    lamp.rotation_euler = (-d).to_track_quat("-Z", "Y").to_euler()
    t = max(0.0, min(1.0, elev / 28.0))  # warmer and weaker through the long atmospheric path near the horizon
    lamp.data.color = (1.0, 0.58 + 0.36 * t, 0.34 + 0.54 * t)
    lamp.data.energy = strength * (0.25 + 0.75 * t) * args.sun_gain
    bg.inputs["Strength"].default_value = sky_strength * (0.45 + 0.55 * t)


def camera(lens):
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    scene.collection.objects.link(cam)
    scene.camera = cam
    cam.data.lens = lens
    cam.data.sensor_width = 36
    cam.data.sensor_fit = "AUTO"
    return cam


def level_aim(cam, loc, target, shift_y):
    """Level camera (pitch 90°): yaw toward the target; vertical framing only through lens shift."""
    cam.location = loc
    dx, dy = target[0] - loc[0], target[1] - loc[1]
    cam.rotation_euler = (math.radians(90), 0.0, math.atan2(-dx, dy))
    cam.data.shift_y = shift_y


def render_settings(samples):
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.02
    scene.cycles.use_denoising = True
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
    scene.cycles.max_bounces = 8
    scene.cycles.diffuse_bounces = 4
    scene.cycles.glossy_bounces = 3
    scene.cycles.transmission_bounces = 4
    scene.render.resolution_x, scene.render.resolution_y = W, H
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_depth = "8"
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"  # Blender 5.2 enum name (prefixed)
    scene.view_settings.exposure = 0.0
    scene.render.film_transparent = False


# ----------------------------------------------------------------------------- scenes
def scene_pavilion():
    """Hald Pavilion: a 32 m roof slab on slender columns over a glass room; a reflecting pool; spruce forest behind."""
    # The sequence's day starts 6° up, due east: there the eastern hills are lowered and the eastern stand moves north,
    # so the sun reaches the building. The stills (blue hour, sun in the NNE) keep the stand that closes the hero's view.
    h = hills(seed=7, amp=22.0, flat_center=(0, 30), flat_r=70, low=(100.0, 30.0, 0.15) if args.seq else None)
    terrain("land", (0, 120), 620, h)
    forest(11, 720, (-280, 280, 20, 380), h, (-22, -18.5), keep=lambda x, y: y > 20 + 0.1 * abs(x))
    forest(12, 18, (-70, -36, -12, 22), h, (-22, -18.5))         # a stand at the west edge for depth
    forest(13, 420, (-70, 130, 34, 110), h, (-22, -18.5))           # the forest edge right behind the pavilion
    forest(14, 260, (95, 260, 40, 120) if args.seq else (95, 260, -30, 90), h, (-22, -18.5))   # the eastern stand
    box("plinth", (36, 14, 0.5), (0, 1, 0.25), "concrete", 0.02)
    plane("gravel", (40, 3.6), (0, -7.8, 0.012), "gravel")
    plane("pool", (34, 7), (0, -12.6, 0.06), "water")
    box("pool_edge_n", (34.6, 0.35, 0.18), (0, -9.0, 0.09), "concrete")
    box("pool_edge_s", (34.6, 0.35, 0.18), (0, -16.2, 0.09), "concrete")
    box("roof", (32, 11, 0.38), (0, 1, 4.2), "concrete", 0.015)
    for i in range(14):
        x = -15 + i * (30 / 13)
        for y in (-4.2, 6.2):
            box(f"col{i}{y}", (0.16, 0.16, 3.5), (x, y, 2.25), "concrete", 0.006)
    # the glass room is three 30 mm panes (south, east, west) in front of the back wall, not a solid block of glass:
    # a solid block refracts the room behind it and makes an interior camera impossible
    box("glass_s", (18, 0.03, 3.5), (1.5, -1.7, 2.25), "glass", 0.0)
    box("glass_e", (0.03, 6.2, 3.5), (10.5, 1.4, 2.25), "glass", 0.0)
    box("glass_w", (0.03, 6.2, 3.5), (-7.5, 1.4, 2.25), "glass", 0.0)
    box("backwall", (17.6, 0.2, 3.4), (1.5, 4.2, 2.2), "limewash", 0.0)      # reads through the glass
    box("core", (4.2, 3.0, 3.5), (8.5, 2.5, 2.25), "limewash", 0.01)
    box("bench", (6, 0.6, 0.45), (-9, -2.8, 0.72), "oak", 0.01)
    box("table", (3.2, 1.1, 0.06), (-1.5, 1.6, 1.24), "oak", 0.004)
    for (x, y, s) in [(-27, -24, 1.3), (21, -25, 0.8), (28, 10, 1.6)]:
        boulder((x, y, 0.15), s)
    lights = [area_light(f"interior{i}", (-6 + i * 3, 1.4, 3.85), 1.4, (1.0, 0.70, 0.44), 90.0) for i in range(6)]
    return {"lights": lights}


def scene_study():
    """Light study: board-marked concrete and limewash under a grazing evening sun; an oak bench."""
    plane("floor", (40, 40), (0, -8, 0), "gravel")
    rnd = random.Random(5)
    for i in range(35):  # board-formed concrete: each 12 cm board steps 4–6 mm in or out of its neighbour
        step = (0.005 if i % 2 else 0.0) + rnd.uniform(-0.001, 0.001)
        box(f"board{i}", (9, 0.5 + step, 0.12), (0, 0.25 - step / 2, 0.06 + i * 0.12), "concrete", 0.003)
    box("return", (0.45, 6, 4.2), (4.72, -2.5, 2.1), "limewash", 0.01)
    box("lintel", (9.6, 1.6, 0.3), (0.3, -0.3, 4.35), "concrete", 0.01)
    box("bench", (3.4, 0.5, 0.08), (0.6, -0.55, 0.46), "oak", 0.004)
    box("bench_leg_a", (0.08, 0.42, 0.42), (-0.9, -0.55, 0.21), "oak", 0.003)
    box("bench_leg_b", (0.08, 0.42, 0.42), (2.1, -0.55, 0.21), "oak", 0.003)
    box("slot", (0.22, 0.6, 2.6), (-2.6, 0.25, 1.9), "glass", 0.0)          # dark slot window in the wall
    return {}


def scene_chapel():
    """Saltholm Chapel: a tall limewash room; one vertical slot throws a blade of sun across floor and pews."""
    box("floor", (8, 18, 0.3), (0, 0, -0.15), "stone", 0.0)
    box("wallL", (0.5, 18, 11), (-4.25, 0, 5.5), "limewash", 0.0)
    box("wallR_a", (0.5, 7.7, 11), (4.25, -5.15, 5.5), "limewash", 0.0)
    box("wallR_b", (0.5, 9.7, 11), (4.25, 4.15, 5.5), "limewash", 0.0)     # 0.6 m slot at y = -1.0
    box("wallBack", (9, 0.5, 11), (0, 9.25, 5.5), "limewash", 0.0)
    box("wallFront", (9, 0.5, 11), (0, -9.25, 5.5), "limewash", 0.0)
    box("ceiling", (7.9, 19, 0.4), (0.55, 0, 11.2), "concrete", 0.0)    # 0.6 m skylight along the left wall
    box("ceiling_edge", (0.5, 19, 0.4), (-4.25, 0, 11.2), "concrete", 0.0)
    for i in range(6):
        box(f"pew{i}", (4.4, 0.42, 0.45), (-0.8, -6.0 + i * 1.7, 0.45), "oak", 0.008)
    box("altar", (1.8, 0.8, 1.0), (0, 7.2, 0.5), "stone", 0.02)
    return {}


def scene_terraces():
    """Lysø Library: concrete terraces stepping down to a still lake; lit at dusk; forest behind."""
    h = hills(seed=21, amp=26.0, flat_center=(0, 30), flat_r=55)
    plane("lake", (520, 300), (0, -140, -2.4), "water")
    terrain("land", (0, 235), 410, h)
    plane("shore", (140, 26), (0, 25, 0.0), "meadow")
    forest(23, 520, (-260, 260, 36, 420), h, (24, -24), keep=lambda _x, y: y > 38)
    for i in range(6):
        depth = 3.2
        box(f"step{i}", (44 - i * 3, depth, 0.9), (0, 10 - i * depth, -0.45 - i * 0.38), "concrete", 0.02)
        box(f"glass{i}", (40 - i * 3, 0.1, 0.55), (0, 10 - i * depth - 1.45, 0.25 - i * 0.38), "glass", 0.0)
        box(f"glow{i}", (39 - i * 3, 0.05, 0.45), (0, 10 - i * depth - 1.2, 0.25 - i * 0.38), "glow", 0.0)
    box("roofslab", (46, 6, 0.5), (0, 13, 2.6), "concrete")
    box("tower", (6, 6, 9), (-18, 16, 4.5), "concrete")
    for i in range(4):
        box(f"tower_slot{i}", (0.25, 0.05, 6.5), (-20 + i * 1.3, 12.97, 4.6), "glow", 0.0)
    for (x, y, s) in [(-34, -6, 2.4), (30, -4, 1.6)]:
        boulder((x, y, -1.4), s)
    MAT["glow"].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 7.0
    return {}


# name → builder, sun (elev, azim, strength, sky), exposure, cameras {variant: (loc, target, lens, shift_y)}
SCENES = {
    "pavilion": (scene_pavilion, (4.5, 25.0, 5.5, 0.26), 0.9, {
        "wide": ((-20.5, -14.0, 0.9), (6.0, -3.0), 26, 0.08),
        "tall": ((-15.0, -17.8, 1.1), (2.0, -1.0), 22, 0.12),
        "detail": ((-6.6, 3.6, 1.5), (3.0, -9.0), 22, 0.04),        # inside the glass room at dusk, out to the pool
    }),
    "study": (scene_study, (10.0, 260.0, 10.0, 0.06), 0.2, {
        "wide": ((-4.5, -3.2, 1.3), (1.5, 0.2), 32, 0.08),
        "tall": ((-3.6, -3.0, 1.3), (1.2, 0.2), 24, 0.14),
    }),
    "chapel": (scene_chapel, (20.0, 110.0, 7.5, 0.06), 1.4, {
        "wide": ((-2.4, -8.4, 1.45), (0.4, 4.0), 20, 0.16),
        "tall": ((-1.8, -8.4, 1.45), (0.3, 4.0), 18, 0.20),
        "detail": ((-3.2, 4.6, 1.5), (3.0, -2.6), 22, 0.10),       # from the west wall back toward the slot and its blade
    }),
    "terraces": (scene_terraces, (2.0, 300.0, 3.2, 0.22), 0.35, {
        "wide": ((24.0, -24.0, 1.4), (-3.0, 6.0), 30, 0.08),
        "tall": ((18.0, -22.0, 1.4), (-3.0, 5.0), 24, 0.12),
        "detail": ((-14.0, -4.6, 0.55), (10.0, -1.0), 28, 0.06),    # along the third terrace, glass front at eye level
    }),
}


# ----------------------------------------------------------------------------- the sequence's day (src/lib/sun.ts)
HALD_LAT = 56.1
SEQ_ALT_START, SEQ_ALT_END = 6.0, 1.0   # degrees: after sunrise, before sunset


def solar_altitude(lat, decl, h):
    r = math.radians
    return math.degrees(math.asin(math.sin(r(lat)) * math.sin(r(decl)) + math.cos(r(lat)) * math.cos(r(decl)) * math.cos(r(h))))


def solar_azimuth(lat, decl, h):
    r = math.radians
    alt = solar_altitude(lat, decl, h)
    c = (math.sin(r(decl)) - math.sin(r(alt)) * math.sin(r(lat))) / (math.cos(r(alt)) * math.cos(r(lat)))
    a = math.degrees(math.acos(max(-1.0, min(1.0, c))))
    return 360.0 - a if h > 0 else a


def hour_angle_at(lat, decl, alt):
    r = math.radians
    return math.degrees(math.acos((math.sin(r(alt)) - math.sin(r(lat)) * math.sin(r(decl))) / (math.cos(r(lat)) * math.cos(r(decl)))))


def equinox_sun(frame, frames):
    """(elevation, azimuth, hour angle) of frame `frame`: hour angle linear in time from 6° morning to 1° evening."""
    u = min(1.0, max(0.0, frame / max(1, frames - 1)))
    h0, h1 = -hour_angle_at(HALD_LAT, 0.0, SEQ_ALT_START), hour_angle_at(HALD_LAT, 0.0, SEQ_ALT_END)
    h = h0 + (h1 - h0) * u
    return solar_altitude(HALD_LAT, 0.0, h), solar_azimuth(HALD_LAT, 0.0, h), h


# Direct sun against the multiple-scattering sky: at the stills' 5.5 the sky's fill swamps it and nothing casts a
# shadow, so the sequence (a daylight film) runs the sun 3× stronger and prints a stop darker.
SEQ_SUN, SEQ_EXPOSURE = 16.5, -0.8

# The sequence's own camera (not the hero's): a truck along the far side of the pool, square to the building.
SEQ_PATHS = {
    # East to west with the sun: the morning is watched at the east end, where the level sun rakes under the roof;
    # the dusk at the west end, where it sinks behind the western spruce.
    "wide": {"from": (9.0, -18.0, 2.6), "to": (-9.0, -18.0, 2.6), "lens": 26, "shift": 0.0},
    "tall": {"from": (8.0, -18.0, 2.6), "to": (-8.0, -18.0, 2.6), "lens": 28, "shift": 0.0},
}


# The live sun study's site cut (metres, Blender axes: +x east, +y north): the pavilion, the pool and the forest edge.
MODEL_CUT = (-56.0, 56.0, -32.0, 56.0)


def export_model():
    """Everything inside MODEL_CUT as JSON (y-up conversion is the browser's job). The terrain is flat inside the cut
    (hills() is 0 within flat_r = 70 m of (0, 30)), so the ground is the cut's rectangle at z = 0."""
    x0, x1, y0, y1 = MODEL_CUT
    inside = lambda x, y: x0 <= x <= x1 and y0 <= y <= y1
    r = lambda v: round(v, 4)
    out = {
        "generator": "sites/atelier-north/design/assets/blender/scenes.py --export-model (Blender %s)" % bpy.app.version_string,
        "units": "metres; Blender axes: +x east, +y north, +z up",
        "latitude": HALD_LAT,
        "cut": {"x": [x0, x1], "y": [y0, y1]},
        "boxes": [{**b, "size": [r(v) for v in b["size"]], "loc": [r(v) for v in b["loc"]]} for b in MODEL["boxes"] if inside(b["loc"][0], b["loc"][1])],
        "planes": [{**p, "size": [r(v) for v in p["size"]], "loc": [r(v) for v in p["loc"]]} for p in MODEL["planes"] if inside(p["loc"][0], p["loc"][1])],
        "trees": [{k: r(v) for k, v in t.items()} for t in MODEL["trees"] if inside(t["x"], t["y"])],
        "boulders": [{"loc": [r(v) for v in b["loc"]], "size": [r(v) for v in b["size"]]} for b in MODEL["boulders"] if inside(b["loc"][0], b["loc"][1])],
    }
    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    with open(os.path.abspath(args.out), "w") as fh:
        json.dump(out, fh, separators=(",", ":"))
    print("model: %d boxes, %d planes, %d trees, %d boulders -> %s" % (len(out["boxes"]), len(out["planes"]), len(out["trees"]), len(out["boulders"]), args.out))


def main():
    mats()
    render_settings(args.samples)
    build, (elev, azim, strength, sky_strength), exposure, cams = SCENES[args.scene]
    extras = build()
    if args.export_model:
        export_model()
        return
    sky, bg, lamp = setup_world()
    loc, target, lens, shift = cams[args.variant]
    if args.shift is not None:
        shift = args.shift
    cam = camera(lens)
    level_aim(cam, Vector(loc), target, shift)
    set_sun(sky, bg, lamp, elev, azim, strength, sky_strength)
    scene.view_settings.exposure = exposure

    if not args.seq:
        scene.render.filepath = os.path.abspath(args.out)
        bpy.ops.render.render(write_still=True)
        return

    # Signature sequence (pavilion, brief #142): the camera trucks along the pool, square to the building, while one
    # equinox day passes at Hald (56.1° N): from 6° after sunrise (due east) through noon (33.9°, due south) to 1°
    # before sunset (due west). Same formulas and constants as src/lib/sun.ts; seq-sun.json lets its test compare.
    os.makedirs(args.out, exist_ok=True)
    n = args.frames
    end = n - 1 if args.end < 0 else min(args.end, n - 1)
    path = SEQ_PATHS[args.variant]
    p0, p1 = Vector(path["from"]), Vector(path["to"])
    cam.data.lens = path["lens"]
    suns = [equinox_sun(f, n) for f in range(n)]
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "seq-sun.json"), "w") as fh:
        json.dump({"latitude": HALD_LAT, "declination": 0.0, "frames": [{"frame": f, "elevation": round(e, 6), "azimuth": round(az, 6)} for f, (e, az, _h) in enumerate(suns)]}, fh, indent=1)
    glow = MAT["glow"].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]
    for f in range(args.start, end + 1):
        u = f / max(1, n - 1)
        e = 0.5 - 0.5 * math.cos(math.pi * u)            # ease-in-out: no lurch at either end of the scroll
        loc_f = p0.lerp(p1, e)
        level_aim(cam, loc_f, (loc_f.x, loc_f.y + 20.0), path["shift"])   # square to the facade: looking due north
        elev, azim, hour = suns[f]
        set_sun(sky, bg, lamp, elev, azim, SEQ_SUN, 0.26)
        dusk = 1.0 - smoothstep(1.0, 14.0, elev) if hour > 0 else 0.0     # the room comes on as the afternoon sun sinks
        dawn = 1.0 - smoothstep(6.0, 20.0, elev) if hour < 0 else 0.0     # and the low morning sun gets a brighter print
        for L in extras.get("lights", []):
            L.data.energy = 260.0 * dusk
        glow.default_value = 4.0 * dusk
        scene.view_settings.exposure = SEQ_EXPOSURE + 1.6 * dusk + 0.3 * dawn
        scene.render.filepath = os.path.join(os.path.abspath(args.out), f"f_{f:04d}.png")
        if args.skip_existing and os.path.exists(scene.render.filepath):
            continue
        bpy.ops.render.render(write_still=True)


main()
