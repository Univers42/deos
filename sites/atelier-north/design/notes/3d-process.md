# Atelier North — live sun study: process notes (for the `sun-study` / `blender-to-web` recipes)

- 2026-11-09 · Blender → web: `scenes.py --export-model` records every box/plane/tree/boulder the scene builds (wrappers append to a MODEL dict) and writes the site cut as JSON (11.6 KB: 39 boxes, 2 planes, 97 trees, 3 boulders); ~10 s, no render. The random call order in forest() must not change, or tree placement drifts from the renders.
- Axes: Blender (x E, y N, z up) → three (x E, y up, z S): (x, y, z) → (x, z, −y); box sizes (sx, sy, sz) → (sx, sz, sy).
- three 0.187: `PCFSoftShadowMap` is deprecated since r186 (WebGLShadowMap warns and falls back); use `PCFShadowMap` + `shadow.radius`.
- Maths kept out of three (src/lib/sunstudy.ts) so `node --test` covers it: noon shadow due north (±0.5°), E→W light, room glow rule, camera south of the model.
