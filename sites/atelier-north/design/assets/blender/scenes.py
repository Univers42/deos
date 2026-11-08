# pyright: reportMissingImports=false
# (bpy / mathutils exist only inside Blender's bundled Python.)
"""ATELIER NORTH — procedural architecture scenes for Blender 5.2 (Cycles, CPU).

Usage:
  blender -b --factory-startup -P scenes.py -- --scene pavilion --out ../raw/pavilion.png --res 1920x1200 --samples 64
  blender -b --factory-startup -P scenes.py -- --scene pavilion --seq --frames 72 --out ../raw/seq/ --res 1280x720 --samples 24

Scenes: pavilion, courtyard, chapel, terraces. All geometry and materials are generated here (licence-clean).
Art direction: northern raking light, board-marked concrete, limewash, oak, dark glass, still water.
"""
import argparse
import math
import os
import sys

import bpy
from mathutils import Vector

# ----------------------------------------------------------------------------- args
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ap = argparse.ArgumentParser()
ap.add_argument("--scene", default="pavilion")
ap.add_argument("--out", required=True)
ap.add_argument("--res", default="1920x1200")
ap.add_argument("--samples", type=int, default=64)
ap.add_argument("--seq", action="store_true")
ap.add_argument("--frames", type=int, default=72)
ap.add_argument("--start", type=int, default=0)
ap.add_argument("--end", type=int, default=-1)
args = ap.parse_args(argv)
W, H = (int(v) for v in args.res.split("x"))

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


# ----------------------------------------------------------------------------- materials
def material(name, base, rough, bump=0.0, bump_scale=40.0, var=0.0, bands=0.0, glass=False, emit=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = rough
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = bump_scale
    noise.inputs["Detail"].default_value = 8.0
    if var > 0:
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        lo = [max(0.0, c * (1 - var)) for c in base]
        hi = [min(1.0, c * (1 + var)) for c in base]
        ramp.color_ramp.elements[0].color = (*lo, 1)
        ramp.color_ramp.elements[1].color = (*hi, 1)
        nt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    else:
        bsdf.inputs["Base Color"].default_value = (*base, 1)
    if bump > 0 or bands > 0:
        bmp = nt.nodes.new("ShaderNodeBump")
        bmp.inputs["Strength"].default_value = max(bump, bands)
        if bands > 0:  # board-marked formwork: horizontal bands
            wave = nt.nodes.new("ShaderNodeTexWave")
            wave.wave_type = "BANDS"
            wave.bands_direction = "Z"
            wave.inputs["Scale"].default_value = 6.0
            wave.inputs["Distortion"].default_value = 1.5
            nt.links.new(wave.outputs["Fac"], bmp.inputs["Height"])
        else:
            nt.links.new(noise.outputs["Fac"], bmp.inputs["Height"])
        nt.links.new(bmp.outputs["Normal"], bsdf.inputs["Normal"])
    if glass:
        bsdf.inputs["Specular IOR Level"].default_value = 0.6
    if emit:
        bsdf.inputs["Emission Color"].default_value = (*emit[0], 1)
        bsdf.inputs["Emission Strength"].default_value = emit[1]
    return m


MAT = {}


def mats():
    MAT["concrete"] = material("concrete", (0.56, 0.54, 0.50), 0.82, bands=0.08, var=0.06, bump_scale=30)
    MAT["limewash"] = material("limewash", (0.80, 0.77, 0.71), 0.92, bump=0.05, var=0.04, bump_scale=60)
    MAT["oak"] = material("oak", (0.40, 0.27, 0.16), 0.55, bump=0.03, var=0.18, bump_scale=8)
    MAT["glass"] = material("glass", (0.018, 0.022, 0.026), 0.035, glass=True)
    MAT["water"] = material("water", (0.012, 0.018, 0.022), 0.015, bump=0.02, bump_scale=3)
    MAT["gravel"] = material("gravel", (0.50, 0.48, 0.44), 1.0, bump=0.35, var=0.15, bump_scale=180)
    MAT["meadow"] = material("meadow", (0.13, 0.15, 0.08), 1.0, bump=0.4, var=0.35, bump_scale=90)
    MAT["stone"] = material("stone", (0.36, 0.35, 0.33), 0.75, bump=0.25, var=0.12, bump_scale=12)
    MAT["warm"] = material("warm_light", (1.0, 0.72, 0.42), 1.0, emit=((1.0, 0.70, 0.40), 0.0))


# ----------------------------------------------------------------------------- geometry helpers
def box(name, size, loc, mat, bevel=0.012, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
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
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = (size[0], size[1], 1)
    o.data.materials.append(MAT[mat])
    return o


def boulder(loc, s):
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


# ----------------------------------------------------------------------------- light & camera
def sun_dir(elev, azim):
    e, a = math.radians(elev), math.radians(azim)
    return Vector((math.cos(e) * math.sin(a), math.cos(e) * math.cos(a), math.sin(e)))


def setup_world():
    w = bpy.data.worlds.new("sky")
    scene.world = w
    w.use_nodes = True
    nt = w.node_tree
    bg = nt.nodes["Background"]
    sky = nt.nodes.new("ShaderNodeTexSky")
    sky.sky_type = "MULTIPLE_SCATTERING"
    sky.sun_disc = False
    nt.links.new(sky.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = 0.22
    lamp = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN"))
    scene.collection.objects.link(lamp)
    lamp.data.angle = math.radians(0.6)
    return sky, bg, lamp


def set_sun(sky, bg, lamp, elev, azim, strength=4.2):
    sky.sun_elevation = math.radians(max(elev, 0.5))
    sky.sun_rotation = math.radians(azim)
    d = sun_dir(elev, azim)
    lamp.rotation_euler = (-d).to_track_quat("-Z", "Y").to_euler()
    # warmer, weaker sun near the horizon (atmospheric path)
    t = max(0.0, min(1.0, elev / 30.0))
    lamp.data.color = (1.0, 0.62 + 0.33 * t, 0.38 + 0.52 * t)
    lamp.data.energy = strength * (0.35 + 0.65 * t)
    bg.inputs["Strength"].default_value = 0.10 + 0.16 * t


def camera(loc, target, lens=32):
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    scene.collection.objects.link(cam)
    scene.camera = cam
    cam.data.lens = lens
    cam.data.sensor_width = 36
    cam.location = loc
    aim(cam, target)
    return cam


def aim(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()


def render_settings(samples):
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.02
    scene.cycles.use_denoising = True
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
    scene.cycles.max_bounces = 6
    scene.cycles.glossy_bounces = 3
    scene.cycles.transmission_bounces = 4
    scene.render.resolution_x, scene.render.resolution_y = W, H
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_depth = "8"
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "Medium High Contrast"
    scene.view_settings.exposure = 0.0
    scene.render.film_transparent = False


# ----------------------------------------------------------------------------- scenes
def scene_pavilion():
    """Hald Pavilion: a 32 m roof slab on slender columns over a glass room, a reflecting pool in front."""
    plane("ground", (140, 140), (0, 0, 0), "meadow")
    box("plinth", (36, 14, 0.5), (0, 1, 0.25), "concrete", 0.02)
    plane("gravel", (40, 4), (0, -7.6, 0.01), "gravel")
    pool = plane("pool", (34, 7), (0, -12.6, 0.06), "water")
    box("pool_edge", (34.6, 0.35, 0.18), (0, -9.0, 0.09), "concrete")
    box("roof", (32, 11, 0.38), (0, 1, 4.2), "concrete", 0.015)
    for i in range(14):
        x = -15 + i * (30 / 13)
        for y in (-4.2, 6.2):
            box(f"col{i}{y}", (0.16, 0.16, 3.5), (x, y, 2.25), "concrete", 0.006)
    box("glassroom", (18, 6.2, 3.5), (1.5, 1.4, 2.25), "glass", 0.0)
    box("core", (4.2, 3.0, 3.5), (8.5, 2.5, 2.25), "limewash", 0.01)
    box("bench", (6, 0.6, 0.45), (-9, -2.8, 0.72), "oak", 0.01)
    for (x, y, s) in [(-22, -20, 1.4), (19, -21, 0.9), (26, 9, 1.8), (-30, 14, 2.2)]:
        boulder((x, y, 0.2), s)
    # interior warm lights (switched on at dusk in the sequence)
    lights = []
    for i in range(6):
        L = bpy.data.objects.new(f"interior{i}", bpy.data.lights.new(f"interior{i}", "AREA"))
        L.data.size = 1.2
        L.data.color = (1.0, 0.72, 0.46)
        L.data.energy = 0.0
        L.location = (-6 + i * 3, 1.4, 3.7)
        scene.collection.objects.link(L)
        lights.append(L)
    return {"pool": pool, "lights": lights}


def scene_courtyard():
    """Kvarn House: thick limewash walls around an oak-decked courtyard; a slot of light."""
    plane("ground", (120, 120), (0, 0, 0), "meadow")
    box("deck", (14, 10, 0.2), (0, 0, 0.1), "oak", 0.004)
    box("wallN", (16, 0.6, 3.6), (0, 5.3, 1.8), "limewash")
    box("wallW", (0.6, 10.6, 3.6), (-7.7, 0.3, 1.8), "limewash")
    box("wallE_lo", (0.6, 4.0, 3.6), (7.7, 3.0, 1.8), "limewash")
    box("roofN", (16, 5, 0.3), (0, 7.6, 3.75), "concrete")
    box("glassN", (9, 0.1, 3.0), (0.5, 4.95, 1.7), "glass", 0.0)
    for i in range(5):  # vertical light slots in the west wall
        box(f"slot{i}", (0.7, 0.18, 2.6), (-7.7, -3.2 + i * 1.3, 1.6), "glass", 0.0)
    box("bench", (3.2, 0.7, 0.42), (-2.0, 3.4, 0.41), "oak", 0.01)
    box("basin", (1.4, 1.4, 0.5), (3.6, -1.8, 0.45), "stone", 0.03)
    for (x, y, s) in [(-14, -10, 1.0), (13, -12, 1.3)]:
        boulder((x, y, 0.2), s)
    return {}


def scene_chapel():
    """Saltholm Chapel interior: a tall limewash room, a single vertical slot of sun."""
    box("floor", (8, 18, 0.3), (0, 0, -0.15), "stone", 0.0)
    box("wallL", (0.5, 18, 11), (-4.25, 0, 5.5), "limewash", 0.0)
    box("wallR_a", (0.5, 7.85, 11), (4.25, -5.075, 5.5), "limewash", 0.0)
    box("wallR_b", (0.5, 9.85, 11), (4.25, 4.075, 5.5), "limewash", 0.0)   # 0.3 m slot at y=-1.0
    box("wallBack", (9, 0.5, 11), (0, 9.25, 5.5), "limewash", 0.0)
    box("wallFront", (9, 0.5, 11), (0, -9.25, 5.5), "limewash", 0.0)
    box("ceiling", (9, 19, 0.4), (0, 0, 11.2), "concrete", 0.0)
    for i in range(5):
        box(f"pew{i}", (4.6, 0.42, 0.45), (-0.6, -4.5 + i * 1.6, 0.45), "oak", 0.008)
    box("altar", (1.8, 0.8, 1.0), (0, 6.8, 0.5), "stone", 0.02)
    return {}


def scene_terraces():
    """Lysø Library: concrete terraces stepping down to a still lake at dusk."""
    plane("lake", (220, 220), (0, -40, -2.4), "water")
    plane("land", (220, 120), (0, 60, 0.0), "meadow")
    for i in range(6):
        depth = 3.2
        box(f"step{i}", (44 - i * 3, depth, 0.9), (0, 10 - i * depth, -0.45 - i * 0.38), "concrete", 0.02)
        box(f"glass{i}", (40 - i * 3, 0.1, 0.55), (0, 10 - i * depth - 1.45, 0.25 - i * 0.38), "glass", 0.0)
    box("roofslab", (46, 6, 0.5), (0, 13, 2.6), "concrete")
    box("tower", (6, 6, 9), (-18, 16, 4.5), "concrete")
    for (x, y, s) in [(-34, -6, 2.4), (30, -4, 1.6)]:
        boulder((x, y, -1.4), s)
    return {}


SCENES = {
    # name: (builder, camera loc, target, lens, sun elev, sun azim)
    "pavilion": (scene_pavilion, (-17.5, -21.0, 1.55), (3.0, 0.5, 2.6), 30, 11.0, 248.0),
    "courtyard": (scene_courtyard, (5.6, -4.4, 1.55), (-4.5, 2.0, 1.7), 26, 16.0, 252.0),
    "chapel": (scene_chapel, (-1.6, -8.4, 1.5), (0.8, 4.0, 4.2), 22, 24.0, 95.0),
    "terraces": (scene_terraces, (26.0, -26.0, 3.2), (-2.0, 4.0, -0.5), 34, 3.0, 300.0),
}


def main():
    mats()
    render_settings(args.samples)
    build, cam_loc, target, lens, elev, azim = SCENES[args.scene]
    extras = build()
    sky, bg, lamp = setup_world()
    cam = camera(cam_loc, target, lens)
    set_sun(sky, bg, lamp, elev, azim, strength=5.5 if args.scene == "chapel" else 4.2)
    if args.scene == "chapel":
        bg.inputs["Strength"].default_value = 0.05
        scene.view_settings.exposure = 0.9

    if not args.seq:
        scene.render.filepath = os.path.abspath(args.out)
        bpy.ops.render.render(write_still=True)
        return

    # Sequence (pavilion): dolly along the pool while the light moves from late morning to dusk.
    os.makedirs(args.out, exist_ok=True)
    n = args.frames
    end = n - 1 if args.end < 0 else min(args.end, n - 1)
    p0, p1 = Vector((-17.5, -21.0, 1.55)), Vector((6.5, -18.5, 1.45))
    t0, t1 = Vector((3.0, 0.5, 2.6)), Vector((9.5, 1.0, 2.4))
    for f in range(args.start, end + 1):
        u = f / max(1, n - 1)
        e = 0.5 - 0.5 * math.cos(math.pi * u)            # ease-in-out
        cam.location = p0.lerp(p1, e)
        aim(cam, t0.lerp(t1, e))
        set_sun(sky, bg, lamp, 26.0 - 24.5 * u, 205.0 + 60.0 * u)
        dusk = max(0.0, (u - 0.55) / 0.45)
        for L in extras.get("lights", []):
            L.data.energy = 220.0 * dusk * dusk
        scene.view_settings.exposure = 0.0 + 0.9 * dusk
        scene.render.filepath = os.path.join(os.path.abspath(args.out), f"f_{f:04d}.png")
        bpy.ops.render.render(write_still=True)


main()
