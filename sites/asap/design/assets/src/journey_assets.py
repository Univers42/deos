# Exports the 3D parts the homepage journey loads at run time, as one GLB:
#   A      the letter of the through-line mark, extruded with a soft bevel
#   Rod    the line that runs through it; NodeL / NodeR, the two ends
#   Key    one rounded keycap, the same family as the keys in the brand film
# Same drawing as brand/marks/through-line.svg (120 x 120 units), centred, 1 unit = 60 SVG units.
# Run from design/assets:  docker run --rm -v $PWD:/w asap-tools:1 blender -b -P /w/src/journey_assets.py -- /w/renders/journey/asap.glb
import bpy, math, sys

out = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else '/w/renders/journey/asap.glb'
bpy.ops.wm.read_factory_settings(use_empty=True)
K = 1 / 60.0
col = bpy.context.scene.collection


def finish(ob, angle=35):
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
    if ob.type != 'MESH': bpy.ops.object.convert(target='MESH')
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(angle))


# the letter: a flat outline, extruded along its normal, then stood up so it faces the viewer
pts = [(21, 104), (50, 16), (70, 16), (99, 104), (80.5, 104), (60, 41.5), (39.5, 104)]
cu = bpy.data.curves.new('A', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
for p, (x, y) in zip(sp.points, pts): p.co = ((x - 60) * K, (60 - y) * K, 0, 1)
sp.use_cyclic_u = True
cu.extrude = 5.5 * K; cu.bevel_depth = 1.5 * K; cu.bevel_resolution = 5; cu.offset = -1.5 * K
a = bpy.data.objects.new('A', cu); col.objects.link(a); a.rotation_euler = (math.radians(90), 0, 0); finish(a)

zc = (60 - 73) * K
bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=7 * K, depth=100 * K, location=(0, 0, zc), rotation=(0, math.radians(90), 0))
rod = bpy.context.object; rod.name = 'Rod'; finish(rod, 50)
for name, x in (('NodeL', 10), ('NodeR', 110)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=9.5 * K, location=((x - 60) * K, 0, zc))
    n = bpy.context.object; n.name = name; finish(n, 180)

# the keycap: a soft slab, top face up
bpy.ops.mesh.primitive_cube_add(size=1, location=(4, 0, 0)); key = bpy.context.object; key.name = 'Key'; key.scale = (1, 1, 0.36)
bpy.ops.object.transform_apply(scale=True)
bv = key.modifiers.new('bevel', 'BEVEL'); bv.width = 0.15; bv.segments = 10; bv.profile = 0.62
bpy.ops.object.modifier_apply(modifier='bevel'); key.location = (0, 0, 0); finish(key, 60)

for o in bpy.data.objects: o.select_set(True)
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=True, export_apply=True, export_yup=True,
                          export_materials='NONE', export_texcoords=True, export_normals=True)
print('wrote', out, [(o.name, len(o.data.vertices)) for o in bpy.data.objects])
