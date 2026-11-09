# pyright: reportMissingImports=false
"""export_model.py — DEOS recipe sun-study. The Blender → JSON pattern: ONE scene script builds the geometry for the
Cycles renders AND writes it as JSON for the live three.js scene, so the stills and the live model never disagree.

Adapted from sites/atelier-north/design/assets/blender/scenes.py (MODEL, box(), plane(), forest(), boulder(),
export_model(), main()). This file is a snippet to merge into your scene script, not a standalone script.

  blender -b --factory-startup --python-exit-code 1 -P scenes.py -- --scene site --export-model --out ../../public/models/site.json

Rules (each one was needed on Atelier North):
  - Record inside the builder wrappers, BEFORE any Blender op: whatever the scene builds is what the JSON holds.
  - Seeded RNG only (random.Random(seed)), and never change the order of rnd calls in a builder: one extra call
    shifts every later tree, and the live model drifts from the renders.
  - Export after build() and before world/camera/render setup, then return: no render (Atelier North: ~10 s,
    11.6 KB for 39 boxes, 2 planes, 97 trees, 3 boulders).
  - Keep Blender axes and metres in the JSON (+x east, +y north, +z up); the browser converts:
    (x, y, z) → (x, z, −y), box sizes (sx, sy, sz) → (sx, sz, sy).
  - Export only a site cut (a rectangle) and say in the docstring why the ground inside it is flat (or export a
    height grid): the live scene draws the cut as one board whose top is z = 0.
"""
import json
import os

import bpy

# every box, plane, tree and boulder the scene builds is also recorded here (Blender units = metres)
MODEL = {"boxes": [], "planes": [], "trees": [], "boulders": []}

# the live scene's site cut (metres, Blender axes): x0, x1, y0, y1
MODEL_CUT = (-56.0, 56.0, -32.0, 56.0)


def box(name, size, loc, mat, bevel=0.012):
    MODEL["boxes"].append({"name": name, "size": list(size), "loc": list(loc), "mat": mat})
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    # ... bevel, material: unchanged from your render script
    return o


def plane(name, size, loc, mat):
    MODEL["planes"].append({"name": name, "size": list(size), "loc": list(loc), "mat": mat})
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc)
    # ... unchanged
    return bpy.context.active_object


def record_tree(x, y, z, hgt, sx, sy, rot_z):
    """Call from your forest() where each instance is placed, after its rnd draws (do not add rnd calls)."""
    MODEL["trees"].append({"x": x, "y": y, "z": z, "h": hgt, "sx": sx, "sy": sy, "rot": rot_z})


def boulder(loc, s):
    MODEL["boulders"].append({"loc": list(loc), "size": [s * 1.4, s, s * 0.55]})
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=1, location=loc)
    # ... unchanged
    return bpy.context.active_object


def export_model(out_path, latitude):
    """Everything inside MODEL_CUT as JSON (the y-up conversion is the browser's job)."""
    x0, x1, y0, y1 = MODEL_CUT
    inside = lambda x, y: x0 <= x <= x1 and y0 <= y <= y1
    r = lambda v: round(v, 4)
    out = {
        "generator": "scenes.py --export-model (Blender %s)" % bpy.app.version_string,
        "units": "metres; Blender axes: +x east, +y north, +z up",
        "latitude": latitude,
        "cut": {"x": [x0, x1], "y": [y0, y1]},
        "boxes": [{**b, "size": [r(v) for v in b["size"]], "loc": [r(v) for v in b["loc"]]} for b in MODEL["boxes"] if inside(b["loc"][0], b["loc"][1])],
        "planes": [{**p, "size": [r(v) for v in p["size"]], "loc": [r(v) for v in p["loc"]]} for p in MODEL["planes"] if inside(p["loc"][0], p["loc"][1])],
        "trees": [{k: r(v) for k, v in t.items()} for t in MODEL["trees"] if inside(t["x"], t["y"])],
        "boulders": [{"loc": [r(v) for v in b["loc"]], "size": [r(v) for v in b["size"]]} for b in MODEL["boulders"] if inside(b["loc"][0], b["loc"][1])],
    }
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    with open(os.path.abspath(out_path), "w") as fh:
        json.dump(out, fh, separators=(",", ":"))
    print("model: %d boxes, %d planes, %d trees, %d boulders -> %s"
          % (len(out["boxes"]), len(out["planes"]), len(out["trees"]), len(out["boulders"]), out_path))


# In main(), right after the geometry is built:
#     extras = build()
#     if args.export_model:
#         export_model(args.out, SITE_LATITUDE)
#         return
#     ...world, camera, sun, render
# and in the argparser:
#     ap.add_argument("--export-model", action="store_true",
#                     help="write the scene inside MODEL_CUT as JSON to --out; no render")
