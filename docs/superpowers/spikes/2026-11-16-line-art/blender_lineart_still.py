# SPIKE: headless Blender Line Art still of any GLB. Usage:
# blender -b --factory-startup --python-exit-code 1 -P lineart_still.py -- --glb in.glb --out out.png [--az 20 --el 10 --res 1200x900 --fov 30]
import bpy, sys, math, argparse, mathutils
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ap = argparse.ArgumentParser()
ap.add_argument("--glb", required=True); ap.add_argument("--out", required=True)
ap.add_argument("--az", type=float, default=20); ap.add_argument("--el", type=float, default=10)
ap.add_argument("--res", default="1200x900"); ap.add_argument("--fov", type=float, default=30)
ap.add_argument("--thickness", type=int, default=6)
ap.add_argument("--engine", default="BLENDER_EEVEE")
a = ap.parse_args(argv)
for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
bpy.ops.import_scene.gltf(filepath=a.glb)
meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
# glTF splits vertices along UV seams and hard normals: Line Art reads those splits as boundaries (a false vertical
# seam down every lathed part). Weld them first.
import bmesh
for o in meshes:
    bm = bmesh.new(); bm.from_mesh(o.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bm.to_mesh(o.data); bm.free()
mn = mathutils.Vector((1e9,) * 3); mx = mathutils.Vector((-1e9,) * 3)
for o in meshes:
    for c in o.bound_box:
        w = o.matrix_world @ mathutils.Vector(c)
        mn = mathutils.Vector(map(min, mn, w)); mx = mathutils.Vector(map(max, mx, w))
centre = (mn + mx) / 2; height = mx.z - mn.z   # Blender is Z-up after glTF import
W, H = map(int, a.res.split("x"))
cam_data = bpy.data.cameras.new("cam"); cam_data.sensor_fit = 'VERTICAL'; cam_data.angle_y = math.radians(a.fov)
cam = bpy.data.objects.new("cam", cam_data); bpy.context.scene.collection.objects.link(cam)
dist = (height * 0.5 / 0.78) / math.tan(math.radians(a.fov / 2))
az, el = math.radians(a.az), math.radians(a.el)
# glTF +z (front) becomes Blender -y
cam.location = centre + mathutils.Vector((math.sin(az) * math.cos(el) * dist, -math.cos(az) * math.cos(el) * dist, math.sin(el) * dist))
cam.rotation_euler = (centre - cam.location).to_track_quat('-Z', 'Y').to_euler()
sc = bpy.context.scene; sc.camera = cam
sc.render.resolution_x, sc.render.resolution_y = W, H
sc.render.film_transparent = True
sc.render.engine = a.engine
# the drawing only: the meshes go into a holdout collection (transparent in the image, still read by Line Art;
# hide_render=True makes Line Art ignore them: the first try rendered an empty frame)
col = bpy.data.collections.new("model"); sc.collection.children.link(col)
for o in meshes:
    for c in list(o.users_collection): c.objects.unlink(o)
    col.objects.link(o)
bpy.context.view_layer.layer_collection.children["model"].holdout = True
bpy.ops.object.grease_pencil_add(type='LINEART_SCENE', location=(0, 0, 0))
gp = bpy.context.object
print("GP object:", gp.name, gp.type, [m.type for m in gp.modifiers])
for m in gp.modifiers:
    if m.type == 'LINEART':
        print("lineart props:", sorted(p.identifier for p in m.bl_rna.properties if not p.is_readonly))
        if hasattr(m, 'radius'): m.radius = a.thickness / 10000.0
        elif hasattr(m, 'thickness'): m.thickness = a.thickness
sc.render.filepath = a.out
bpy.ops.render.render(write_still=True)
print("WROTE", a.out)
