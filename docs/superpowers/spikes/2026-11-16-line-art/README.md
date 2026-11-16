# SPIKE (throwaway): vector line art on riser.glb — 2026-11-16

What it proves (Chromium 158 headless, SwiftShader, 1200×900):
- Crease + boundary edges (static, `creaseDeg` 30°) plus **silhouettes recomputed per camera move**:
  - the silhouette update takes 4–6 ms for 15,644 triangles and gives 6,651 segments;
  - building the edges takes 33–58 ms once.
- `EdgesGeometry`-style creases alone miss the outlines of lathed parts. Compare `lines-naive-creases-only.png` with `lines.png`.
- The technical-drawing convention works with three 0.187 `LineSegments2` + `LineMaterial`:
  - visible lines solid;
  - hidden lines dashed (`depthFunc = GreaterDepth`, opacity 0.32);
  - a depth pre-pass from the meshes (`colorWrite:false` + polygonOffset).
- Drawing → object: one horizontal plane. `LineMaterial` and the depth pre-pass keep y > cut; the PBR materials keep y < cut (`renderer.localClippingEnabled = true`). See `mixed-cut-045.png`.

To do in the real build (not done here):
- Exclude glass from the depth pre-pass, so lines behind glass stay solid ("you can see into").
- Add a seam in the accent colour at the cut.
- Draw-on (reveal key or a sweeping plane).
- Preallocate line buffers instead of calling `setPositions` per update.
- Fewer hidden lines on small parts.

How to run it:
- Symlink `three` → `sites/riser/node_modules/three` and `riser.glb` → `sites/riser/public/models/riser.glb`.
- Serve the folder and open `?mode=lines|mixed|solid&cut=0.45&az=20&el=10&naive`.

## Blender side: Grease Pencil Line Art still (Blender 5.2.2, headless, EEVEE)

`blender_lineart_still.py` works on any GLB:
- it imports the GLB and frames it with the same az/el/fov maths as the three.js spike;
- it adds a `LINEART_SCENE` Grease Pencil object (`bpy.ops.object.grease_pencil_add(type='LINEART_SCENE')`);
- it renders a transparent PNG in about 1 minute at 1200×900.

Facts measured on 2026-11-16:
- The stroke width property in Blender 5.2 is `radius` (metres), not `thickness`. Setting `thickness` raises AttributeError.
- With `hide_render = True` on the meshes, Line Art ignores them and the frame comes out **empty**. Put the meshes in a collection with `holdout = True` instead: invisible in the image, still read by Line Art.
- glTF import splits vertices along UV seams and hard normals. Line Art draws those splits as false lines (a vertical seam down lathed parts, a "star" on fan caps; see `blender-lineart-unwelded.png`). Weld them with `bmesh.ops.remove_doubles(dist=1e-5)` first (`blender-lineart-welded.png`). The trade-off: some crease detail goes, such as the collar's knurls; lower the crease threshold to get it back.

How the two paths compare:

| | Blender Line Art | three.js vector line art |
|---|---|---|
| Use it for | posters, reduced-motion stills, print, drawn frame sequences (`frames encode` → scroll-sequence) | live draw-on, scroll-driven drawing → object |
| Look | an illustration, occlusion-exact | a technical drawing (hidden lines dashed) |
