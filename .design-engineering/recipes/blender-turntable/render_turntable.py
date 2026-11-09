# pyright: reportMissingImports=false
# bpy and numpy exist only inside Blender's bundled Python; run this file with `blender -b … -P`, never with python3.
"""DEOS recipe: headless Blender turntable -> numbered PNG frames for a scroll sequence.

    blender -b --factory-startup --python-exit-code 1 -P render_turntable.py -- --model in.glb --hdri studio.hdr \
        --frames 120 --res 1920x1080 --out frames/

    # no assets needed: a built-in primitive, studio lights, tiny output
    blender -b --factory-startup --python-exit-code 1 -P render_turntable.py -- \
        --test-primitive --frames 4 --res 128x72 --samples 8 --out /tmp/deos-turntable/

Written and run against Blender 5.2.2 LTS. Every bpy name used here was checked in that
version (engine ids, view transforms, importer operators, Cycles settings, image settings).

Output: <out>/f_0001.png ... f_NNNN.png plus <out>/turntable.json (the settings used).
Encode the PNGs to a WebP/AVIF sequence with `deos frames` (see README).
"""

import argparse
import json
import math
import os
import struct
import sys
import time
import zlib

import bpy
import numpy as np
from bpy_extras import anim_utils

IMPORTERS = {
    ".glb": lambda f: bpy.ops.import_scene.gltf(filepath=f),
    ".gltf": lambda f: bpy.ops.import_scene.gltf(filepath=f),
    ".fbx": lambda f: bpy.ops.import_scene.fbx(filepath=f),
    ".obj": lambda f: bpy.ops.wm.obj_import(filepath=f),
    ".stl": lambda f: bpy.ops.wm.stl_import(filepath=f),
    ".ply": lambda f: bpy.ops.wm.ply_import(filepath=f),
    ".usd": lambda f: bpy.ops.wm.usd_import(filepath=f),
    ".usda": lambda f: bpy.ops.wm.usd_import(filepath=f),
    ".usdc": lambda f: bpy.ops.wm.usd_import(filepath=f),
    ".usdz": lambda f: bpy.ops.wm.usd_import(filepath=f),
}
GEOMETRY_TYPES = {"MESH", "CURVE", "SURFACE", "META", "FONT"}


# ---------------------------------------------------------------- arguments

def parse_res(value):
    try:
        w, h = (int(v) for v in value.lower().split("x"))
    except ValueError:
        raise argparse.ArgumentTypeError(f"--res must look like 1920x1080, got {value!r}")
    if w < 1 or h < 1:
        raise argparse.ArgumentTypeError("--res must be positive")
    return w, h


def parse_orbit(value):
    if value == "full":
        return 360.0
    try:
        return float(value)
    except ValueError:
        raise argparse.ArgumentTypeError("--orbit takes 'full' or degrees, e.g. 90")


def parse_background(value):
    if value in ("transparent", "hdri"):
        return value
    h = value.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    try:
        if len(h) != 6:
            raise ValueError
        return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    except ValueError:
        raise argparse.ArgumentTypeError("--background takes transparent, hdri or #rrggbb")


def parse_args(argv):
    p = argparse.ArgumentParser(prog="render_turntable.py",
                                description="Render a turntable of a 3D model to numbered PNG frames.")
    src = p.add_mutually_exclusive_group(required=True)
    src.add_argument("--model", help="model file: " + " ".join(sorted(IMPORTERS)))
    src.add_argument("--test-primitive", action="store_true",
                     help="render a built-in subdivided monkey in brushed gold instead of a model")
    p.add_argument("--out", required=True, help="output directory (created if missing)")
    p.add_argument("--frames", type=int, default=120)
    p.add_argument("--res", type=parse_res, default=(1920, 1080), help="WxH, e.g. 1920x1080 or 1080x1920")
    p.add_argument("--hdri", help="equirectangular .hdr/.exr (Poly Haven CC0). Omit for a 3-point studio")
    p.add_argument("--hdri-strength", type=float, default=1.0)
    p.add_argument("--hdri-rotation", type=float, default=0.0, help="degrees about Z")
    p.add_argument("--background", type=parse_background, default="transparent",
                   help="transparent (RGBA) | hdri (environment visible) | #rrggbb (flattened in display space)")
    p.add_argument("--shadow-catcher", action=argparse.BooleanOptionalAction, default=None,
                   help="invisible ground that keeps only the contact shadow (Cycles). "
                        "Default: on, unless --background hdri or --engine EEVEE")
    p.add_argument("--orbit", type=parse_orbit, default=360.0,
                   help="'full' or degrees. 360 loops seamlessly (the last frame stops one step "
                        "before the first); anything else is an arc whose first and last frames hit its ends")
    p.add_argument("--start-angle", type=float, default=0.0, help="degrees; 0 = front view from -Y (the glTF front)")
    p.add_argument("--elevation", type=float, default=12.0, help="camera height in degrees above the model's centre")
    p.add_argument("--distance", type=float, default=0.0, help="camera distance; 0 = auto-fit from the bounds")
    p.add_argument("--fill", type=float, default=0.8,
                   help="auto-fit: share of the short frame side the bounding sphere fills (0-1)")
    p.add_argument("--lens", type=float, default=70.0, help="focal length in mm on a 36 mm sensor")
    p.add_argument("--fit-size", type=float, default=2.0,
                   help="scale the model so its largest dimension is this many metres; 0 keeps the file's scale")
    p.add_argument("--light-lock", choices=["camera", "world"], default="camera",
                   help="camera: lights and HDRI travel with the camera, so the key light stays fixed in frame "
                        "(matches a page with one light source). world: the camera walks around a fixed room")
    p.add_argument("--keep-imported-lights", action="store_true", help="keep lights that came with the model")
    p.add_argument("--engine", choices=["CYCLES", "EEVEE"], default="CYCLES")
    p.add_argument("--device", choices=["auto", "gpu", "cpu"], default="auto", help="Cycles device; auto = GPU if any")
    p.add_argument("--samples", type=int, default=128)
    p.add_argument("--denoise", action=argparse.BooleanOptionalAction, default=True)
    p.add_argument("--seed", type=int, default=0, help="Cycles seed, fixed for every frame")
    p.add_argument("--view", default="AgX", help="view transform: AgX | Standard | 'Khronos PBR Neutral' | Filmic")
    p.add_argument("--look", default="None", help="e.g. 'AgX - Medium High Contrast'")
    p.add_argument("--exposure", type=float, default=0.0)
    p.add_argument("--format", choices=["PNG", "WEBP", "AVIF"], default="PNG")
    p.add_argument("--depth", choices=["8", "16"], default="8", help="PNG bit depth")
    p.add_argument("--skip-existing", action="store_true", help="resume: keep frames already on disk")
    p.add_argument("--save-blend", help="also save the scene as a .blend for art-direction tweaks")
    args = p.parse_args(argv)

    if args.frames < 1:
        p.error("--frames must be >= 1")
    if not 0 < args.fill <= 1:
        p.error("--fill must be in (0, 1]")
    if isinstance(args.background, tuple) and args.format != "PNG":
        p.error("a #hex background is flattened by this script and needs --format PNG")
    if args.background == "hdri" and not args.hdri:
        p.error("--background hdri needs --hdri")
    if args.model and not os.path.isfile(args.model):
        p.error(f"model not found: {args.model}")
    if args.hdri and not os.path.isfile(args.hdri):
        p.error(f"HDRI not found: {args.hdri}")
    if args.shadow_catcher is None:
        args.shadow_catcher = args.engine == "CYCLES" and args.background != "hdri"
    elif args.shadow_catcher and args.engine != "CYCLES":
        warn("--shadow-catcher is Cycles-only; ignored for EEVEE")
        args.shadow_catcher = False
    return args


def warn(msg):
    print(f"[turntable] warning: {msg}", file=sys.stderr)


# ---------------------------------------------------------------- scene building

def link(scene, obj):
    scene.collection.objects.link(obj)
    return obj


def clear_scene():
    """Remove every object; works whatever the startup file contained."""
    for obj in list(bpy.data.objects):
        bpy.data.objects.remove(obj, do_unlink=True)
    for coll in (bpy.data.meshes, bpy.data.lights, bpy.data.cameras):
        for block in list(coll):
            if block.users == 0:
                coll.remove(block)


def import_model(path, keep_lights):
    ext = os.path.splitext(path)[1].lower()
    if ext not in IMPORTERS:
        raise SystemExit(f"unsupported model type {ext!r}; use one of {sorted(IMPORTERS)}")
    before = set(bpy.data.objects)
    IMPORTERS[ext](os.path.abspath(path))
    new = [o for o in bpy.data.objects if o not in before]
    drop = [o for o in new if o.type == "CAMERA" or (o.type == "LIGHT" and not keep_lights)]
    names = {o.name for o in drop}
    for o in drop:
        bpy.data.objects.remove(o, do_unlink=True)
    return [o for o in bpy.data.objects if o not in before and o.name not in names]


def build_test_primitive():
    bpy.ops.mesh.primitive_monkey_add(size=2.0)
    monkey = bpy.context.active_object
    sub = monkey.modifiers.new("Subdivision", "SUBSURF")
    sub.levels = 2
    sub.render_levels = 2
    monkey.data.shade_smooth()
    mat = bpy.data.materials.new("DEOS_BrushedGold")
    bsdf = next(n for n in mat.node_tree.nodes if n.bl_idname == "ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (0.80, 0.56, 0.26, 1.0)  # scene-linear
    bsdf.inputs["Metallic"].default_value = 1.0
    bsdf.inputs["Roughness"].default_value = 0.3
    bsdf.inputs["Anisotropic"].default_value = 0.4
    monkey.data.materials.append(mat)
    return [monkey]


def mesh_points(objs):
    """World-space vertices of the evaluated geometry (modifiers and pose applied)."""
    depsgraph = bpy.context.evaluated_depsgraph_get()
    chunks = []
    for obj in objs:
        if obj.type not in GEOMETRY_TYPES:
            continue
        ev = obj.evaluated_get(depsgraph)
        mesh = ev.to_mesh()
        if mesh is not None and len(mesh.vertices):
            co = np.empty(len(mesh.vertices) * 3, dtype=np.float64)
            mesh.vertices.foreach_get("co", co)
            m = np.array(ev.matrix_world)
            chunks.append(co.reshape(-1, 3) @ m[:3, :3].T + m[:3, 3])
        ev.to_mesh_clear()
    return np.concatenate(chunks) if chunks else None


def normalise(scene, objs, fit_size):
    """Parent the model to one root, scale it, stand it on z=0 centred on Z.
    Returns (sphere_centre, sphere_radius) of the result."""
    pts = mesh_points(objs)
    if pts is None:
        raise SystemExit("the model has no renderable geometry")
    lo, hi = pts.min(axis=0), pts.max(axis=0)
    scale = fit_size / float((hi - lo).max()) if fit_size > 0 else 1.0
    root = link(scene, bpy.data.objects.new("DEOS_ModelRoot", None))
    members = set(objs)
    for obj in objs:
        if obj.parent is None or obj.parent not in members:
            obj.parent = root  # root sits at identity, so world transforms are unchanged
    centre_xy = (lo + hi) / 2
    root.scale = (scale,) * 3
    root.location = (-centre_xy[0] * scale, -centre_xy[1] * scale, -lo[2] * scale)
    bpy.context.view_layer.update()
    pts = pts * scale + np.array(root.location)
    lo, hi = pts.min(axis=0), pts.max(axis=0)
    centre = (lo + hi) / 2
    radius = float(np.linalg.norm(pts - centre, axis=1).max())
    return centre, max(radius, 1e-4)


def track_to(obj, target):
    con = obj.constraints.new("TRACK_TO")
    con.target = target
    con.track_axis = "TRACK_NEGATIVE_Z"
    con.up_axis = "UP_Y"


def build_rig(scene, centre, radius, args):
    pivot = link(scene, bpy.data.objects.new("DEOS_Pivot", None))
    pivot.location = tuple(centre)
    cam_data = bpy.data.cameras.new("DEOS_Camera")
    cam_data.lens = args.lens
    cam_data.sensor_width = 36.0
    cam_data.sensor_fit = "AUTO"  # the sensor spans the longer image side
    w, h = args.res
    half_long = math.atan(cam_data.sensor_width / 2 / args.lens)
    tan_short = math.tan(half_long) * min(w, h) / max(w, h)
    distance = args.distance or radius / math.sin(math.atan(args.fill * tan_short))
    cam_data.clip_start = max(distance - radius * 4, distance * 0.01)
    cam_data.clip_end = distance + radius * 40
    cam = link(scene, bpy.data.objects.new("DEOS_Camera", cam_data))
    cam.parent = pivot
    e = math.radians(args.elevation)
    cam.location = (0.0, -distance * math.cos(e), distance * math.sin(e))
    track_to(cam, pivot)
    scene.camera = cam
    return pivot, distance


def add_area_light(scene, name, loc, power, size, kelvin, shadow, target, parent):
    data = bpy.data.lights.new(name, "AREA")
    data.shape = "DISK"
    data.size = size
    data.energy = power
    data.use_temperature = True
    data.temperature = kelvin
    data.use_shadow = shadow
    obj = link(scene, bpy.data.objects.new(name, data))
    obj.location = loc
    obj.parent = parent
    track_to(obj, target)
    return obj


def build_studio(scene, pivot, radius, light_lock):
    """Key above-left (the usual UI light), soft cool fill right, warm rim behind.
    Positions scale with the model; power scales with distance squared.
    Only the key casts shadows: a rim behind the model would throw a second shadow
    toward the camera, which reads as a light behind the page."""
    parent = pivot if light_lock == "camera" else None
    r = radius
    rigs = [  # name, camera-relative position (camera sits on -Y), irradiance factor, size, kelvin, shadow
        ("DEOS_Key", (-2.4 * r, -2.2 * r, 2.6 * r), 1.0, 2.6 * r, 5200, True),
        ("DEOS_Fill", (3.0 * r, -2.4 * r, 0.8 * r), 0.3, 3.4 * r, 6500, False),
        ("DEOS_Rim", (1.8 * r, 3.0 * r, 2.2 * r), 1.1, 1.4 * r, 4800, False),
    ]
    for name, rel, factor, size, kelvin, shadow in rigs:
        power = 12.0 * factor * sum(c * c for c in rel)  # ~constant irradiance whatever the model size
        # a child of the pivot is placed relative to it; a free light around the model's centre
        loc = rel if parent else tuple(a + b for a, b in zip(rel, pivot.location))
        add_area_light(scene, name, loc, power, size, kelvin, shadow, pivot, parent)


def build_world(scene, args):
    world = bpy.data.worlds.new("DEOS_World")
    scene.world = world
    nodes, links = world.node_tree.nodes, world.node_tree.links
    bg = next(n for n in nodes if n.bl_idname == "ShaderNodeBackground")
    if not args.hdri:
        bg.inputs["Color"].default_value = (0.045, 0.045, 0.05, 1.0)  # dim ambient so metals have something to reflect
        bg.inputs["Strength"].default_value = 1.0
        return None
    coords = nodes.new("ShaderNodeTexCoord")
    mapping = nodes.new("ShaderNodeMapping")
    env = nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(os.path.abspath(args.hdri), check_existing=True)
    if 0 in env.image.size:  # an unreadable file loads "fine" and Cycles renders a black or pink world
        raise SystemExit(f"HDRI could not be decoded: {args.hdri}")
    links.new(coords.outputs["Generated"], mapping.inputs["Vector"])
    links.new(mapping.outputs["Vector"], env.inputs["Vector"])
    links.new(env.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = args.hdri_strength
    mapping.inputs["Rotation"].default_value[2] = math.radians(args.hdri_rotation)
    return mapping


def build_shadow_catcher(radius):
    bpy.ops.mesh.primitive_plane_add(size=radius * 40, location=(0.0, 0.0, 0.0))
    ground = bpy.context.active_object
    ground.name = "DEOS_ShadowCatcher"
    ground.is_shadow_catcher = True
    return ground


def setup_device(scene, want):
    if want == "cpu":
        scene.cycles.device = "CPU"
        return "CPU"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    for kind in ("OPTIX", "CUDA", "HIP", "ONEAPI", "METAL"):
        try:
            prefs.compute_device_type = kind
        except TypeError:  # not offered on this platform (e.g. METAL on Linux)
            continue
        prefs.refresh_devices()
        if any(d.type == kind for d in prefs.devices):
            for d in prefs.devices:
                d.use = d.type == kind
            scene.cycles.device = "GPU"
            return f"GPU/{kind}"
    if want == "gpu":
        raise SystemExit("--device gpu: no OptiX/CUDA/HIP/oneAPI/Metal device found")
    scene.cycles.device = "CPU"
    return "CPU"


def configure_render(scene, args):
    r = scene.render
    r.resolution_x, r.resolution_y = args.res
    r.resolution_percentage = 100
    r.film_transparent = args.background != "hdri"
    r.use_persistent_data = True  # keep the BVH between frames
    device = "GPU" if args.engine == "EEVEE" else None
    if args.engine == "CYCLES":
        r.engine = "CYCLES"
        c = scene.cycles
        device = setup_device(scene, args.device)
        c.samples = args.samples
        c.use_adaptive_sampling = True
        c.adaptive_threshold = 0.01
        c.use_denoising = args.denoise
        if args.denoise:
            c.denoiser = "OPENIMAGEDENOISE"
        c.seed = args.seed
        c.use_animated_seed = False  # same noise pattern every frame: less shimmer once scrubbed
        c.caustics_reflective = False
        c.caustics_refractive = False
    else:
        r.engine = "BLENDER_EEVEE"
        scene.eevee.taa_render_samples = args.samples

    vs = scene.view_settings
    try:
        vs.view_transform = args.view
        vs.look = args.look
    except TypeError as err:
        raise SystemExit(f"colour management: {err}")
    vs.exposure = args.exposure

    im = r.image_settings
    im.media_type = "IMAGE"
    im.file_format = args.format
    im.color_mode = "RGB" if args.background == "hdri" else "RGBA"
    if args.format == "PNG":
        im.color_depth = args.depth
        im.compression = 15
    else:
        im.quality = 90
    return device


def keyframe_orbit(scene, pivot, mapping, args):
    """Linear keys on the pivot (and on the HDRI rotation when lights are camera-locked),
    so a saved .blend replays the orbit. A full turn keys frame N+1 at +360 degrees and
    renders 1..N: evenly spaced, and the last frame never duplicates the first."""
    n = args.frames
    full = math.isclose(abs(args.orbit), 360.0)
    end_frame = n + 1 if full else max(n, 2)
    start = math.radians(args.start_angle)
    sweep = math.radians(args.orbit)
    scene.frame_start, scene.frame_end = 1, n
    hdri_base = math.radians(args.hdri_rotation)
    for frame, angle in ((1, start), (end_frame, start + sweep)):
        pivot.rotation_euler = (0.0, 0.0, angle)
        pivot.keyframe_insert("rotation_euler", index=2, frame=frame)
        if mapping is not None and args.light_lock == "camera":
            # turn the environment with the camera so reflections stay put in frame
            mapping.inputs["Rotation"].default_value[2] = hdri_base + angle
            mapping.inputs["Rotation"].keyframe_insert("default_value", index=2, frame=frame)
    for id_data in (pivot, scene.world.node_tree):
        make_linear(id_data)


def make_linear(id_data):
    """Set the keys to LINEAR on the curves themselves, not through the user preference
    (Blender 5 has no Action.fcurves: the curves live in the slot's channelbag)."""
    ad = id_data.animation_data
    if ad is None or ad.action is None:
        return
    bag = anim_utils.action_get_channelbag_for_slot(ad.action, ad.action_slot)
    for fc in bag.fcurves if bag else ():
        for key in fc.keyframe_points:
            key.interpolation = "LINEAR"


# ---------------------------------------------------------------- output

def write_png(path, rgb, bits):
    """Minimal RGB PNG writer (numpy + zlib), so flattened frames skip Blender's colour pipeline."""
    h, w, _ = rgb.shape
    if bits == 16:
        data = np.clip(np.rint(rgb * 65535), 0, 65535).astype(">u2").reshape(h, -1).view(np.uint8)
    else:
        data = np.clip(np.rint(rgb * 255), 0, 255).astype(np.uint8).reshape(h, -1)
    raw = np.concatenate([np.zeros((h, 1), dtype=np.uint8), data], axis=1).tobytes()

    def chunk(tag, body):
        return struct.pack(">I", len(body)) + tag + body + struct.pack(">I", zlib.crc32(tag + body) & 0xFFFFFFFF)

    with open(path, "wb") as fh:
        fh.write(b"\x89PNG\r\n\x1a\n")
        fh.write(chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, bits, 2, 0, 0, 0)))
        fh.write(chunk(b"sRGB", b"\x00"))
        fh.write(chunk(b"IDAT", zlib.compress(raw, 6)))
        fh.write(chunk(b"IEND", b""))


def flatten(src, dst, colour, bits):
    """Composite a straight-alpha RGBA PNG over a page colour in display (sRGB) space,
    the way a browser composites the transparent frame over that colour."""
    img = bpy.data.images.load(src, check_existing=False)
    img.colorspace_settings.is_data = True  # raw stored values, no colour conversion
    w, h = img.size
    px = np.empty(w * h * 4, dtype=np.float32)
    img.pixels.foreach_get(px)
    bpy.data.images.remove(img)
    px = px.reshape(h, w, 4)[::-1]  # Blender stores rows bottom-up
    alpha = px[..., 3:4]
    write_png(dst, px[..., :3] * alpha + np.asarray(colour, dtype=np.float32) * (1 - alpha), bits)
    os.remove(src)


def render_frames(scene, args, out_dir):
    ext = scene.render.file_extension
    written = skipped = 0
    flat = isinstance(args.background, tuple)
    t0 = time.time()
    for frame in range(1, args.frames + 1):
        final = os.path.join(out_dir, f"f_{frame:04d}{ext}")
        if args.skip_existing and os.path.exists(final):
            skipped += 1
            continue
        scene.frame_set(frame)
        base = os.path.join(out_dir, ".deos_rgba_tmp") if flat else final[: -len(ext)]
        scene.render.filepath = base
        tf = time.time()
        bpy.ops.render.render(write_still=True)
        if flat:
            flatten(base + ext, final, args.background, int(args.depth))
        written += 1
        print(f"[turntable] frame {frame}/{args.frames} {time.time() - tf:.1f}s", flush=True)
    return written, skipped, time.time() - t0


def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    args = parse_args(argv)
    out_dir = os.path.abspath(args.out)
    os.makedirs(out_dir, exist_ok=True)

    scene = bpy.context.scene
    clear_scene()
    objs = build_test_primitive() if args.test_primitive else import_model(args.model, args.keep_imported_lights)
    centre, radius = normalise(scene, objs, args.fit_size)
    pivot, distance = build_rig(scene, centre, radius, args)
    mapping = build_world(scene, args)
    if not args.hdri:
        build_studio(scene, pivot, radius, args.light_lock)
    if args.shadow_catcher:
        build_shadow_catcher(radius)
    device = configure_render(scene, args)
    keyframe_orbit(scene, pivot, mapping, args)
    if args.save_blend:
        bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(args.save_blend), copy=True)

    written, skipped, seconds = render_frames(scene, args, out_dir)
    bg = args.background
    summary = {
        "frames": args.frames,
        "written": written,
        "skipped": skipped,
        "pattern": "f_%04d" + scene.render.file_extension,
        "out": out_dir,
        "res": list(args.res),
        "engine": scene.render.engine,
        "device": device,
        "samples": args.samples,
        "orbit_deg": args.orbit,
        "start_angle_deg": args.start_angle,
        "elevation_deg": args.elevation,
        "camera_distance": round(distance, 4),
        "lens_mm": args.lens,
        "background": "#%02x%02x%02x" % tuple(round(c * 255) for c in bg) if isinstance(bg, tuple) else bg,
        "lighting": "hdri" if args.hdri else "studio-3-point",
        "light_lock": args.light_lock,
        "view_transform": args.view,
        "source": os.path.basename(args.model) if args.model else "test-primitive",
        "blender": bpy.app.version_string,
        "seconds": round(seconds, 2),
    }
    with open(os.path.join(out_dir, "turntable.json"), "w") as fh:
        json.dump(summary, fh, indent=2)
    print("DEOS_TURNTABLE " + json.dumps(summary), flush=True)


if __name__ == "__main__":
    main()
