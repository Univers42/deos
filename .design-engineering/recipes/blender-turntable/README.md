---
title: Blender turntable — headless Cycles render of a real model to numbered frames for a scroll sequence
id: recipes/blender-turntable
brand_fit: [physical products with a real glTF/CAD model (hardware, watches, jewellery, ceramics, furniture, bottles, cosmetics), architecture and interior models, industrial design studios]
avoid_when: [there is no real model (never invent a product), the story is a camera path through a space rather than an orbit (keyframe a .blend and render it with `blender -b scene.blend -a`), the visitor must control the object (three-hero), the client's photography already covers the angles]
deps: [Blender 5.2.2 LTS on the machine (not npm; numpy ships inside Blender), bin/deos frames encode (sharp) or ffmpeg for encoding; the page side is recipes/scroll-sequence]
perf_budget: "Offline cost, not page cost. Measured on this laptop, 8 CPU threads, sharing the CPU with another Blender job: 0.7 s/frame at 128×72 with 8 samples; 19.9 s/frame at 960×540 with 16 samples (2026-11-08). A clean 1920×1080 benchmark is in knowledge/motion/scroll-and-3d.md (26.8 s/frame at 64 samples). The page budget belongs to scroll-sequence: ≤ 10 MB per tier."
reduced_motion: "The script makes no motion decision. Under reduced motion, scroll-sequence shows its poster: export frame 1 (or the hero angle) as the poster, at full resolution."
---

# Blender turntable

`render_turntable.py` turns a model file into a seamless orbit of numbered PNG frames, plus a
`turntable.json` recording every setting. Encode the frames with `bin/deos frames encode` and mount them with
`recipes/scroll-sequence`. Unlike a video generator there is no drift: the geometry is fixed, the
light is fixed, and the seed is fixed.

| File | What it is |
|---|---|
| `render_turntable.py` | Blender Python, run headless: `blender -b --factory-startup --python-exit-code 1 -P render_turntable.py -- <flags>`. `--help` lists every flag. |

There is no `demo.html`: the output is image files, and the browser side is the scroll-sequence demo.
The verification below covers the full chain from Blender to the browser.

## When to use

- A product hero where the object turns as the visitor scrolls, a "360°" detail section, or a slow loop
  behind a headline.
- When the brand has a model: CAD exports to glTF, or a photogrammetry scan. The model's licence goes in the
  asset manifest (`knowledge/craft/imagery-and-art-direction.md`, the `source` field).
- Choose it over three-hero when the material must look path-traced (metal, glass, ceramics, fabric), when
  the page must work without WebGL, or when the model is too heavy to ship.

## Anatomy

1. **Clean scene.** `--factory-startup` ignores the user's startup file and add-ons. The script then removes
   every remaining object.
2. **Import.** `.glb/.gltf`, `.fbx`, `.obj`, `.stl`, `.ply` and `.usd/.usda/.usdc/.usdz` are supported.
   Cameras and lights that come with the file are dropped (`--keep-imported-lights` keeps the lights).
3. **Normalise.** The script measures the **evaluated** geometry (modifiers applied). It then scales the
   model so its largest side is `--fit-size` metres, stands it on z = 0 and centres it on the turn axis.
   Whatever units the CAD export used, the framing is the same.
4. **Rig.** The camera is parented to a pivot at the model's centre. It aims with a Track-To constraint at
   `--elevation` degrees. Distance is auto-fitted, so the bounding sphere fills `--fill` of the short frame
   side for the chosen `--lens`. The pivot turns, the model stays still: physics, cloth and any animation on
   the model are unaffected.
5. **Light.** There are two options:
   - **HDRI** (`--hdri`, equirectangular `.hdr`/`.exr`);
   - **studio:** a key light above-left (the usual UI light, matching `light-and-depth`'s default
     −38°), a cool fill on the right and a warm rim behind.

   Only the key casts shadows: a rim behind the model would throw a second shadow toward the camera.
   With `--light-lock camera` (the default), the lights and the HDRI rotation turn with the camera.
   Highlights then stay put in frame while the object turns, as they do on a real turntable in a fixed
   studio.
6. **Shadow catcher.** An invisible ground keeps only the contact shadow, in the alpha channel (Cycles).
   The frames sit on any page colour.
7. **Render.** Cycles with adaptive sampling, OpenImageDenoise and a **fixed seed**
   (`use_animated_seed = False`). Every frame gets the same noise pattern, so a scrubbed sequence does not
   shimmer. `use_persistent_data` keeps the BVH between frames. The GPU (OptiX, CUDA, HIP, oneAPI or Metal)
   is used when one is present; otherwise the CPU.
8. **Colour.** AgX is the default view transform. `--view "Khronos PBR Neutral"` keeps brand and product
   colours closer to their albedo; the name was verified to exist in 5.2.2.
9. **Seamless loop.** A full turn keys the pivot at frame 1 = start and frame N+1 = start + 360°, then renders
   frames 1…N. The steps are even, and the last frame is one step before the first, so there is no
   duplicate at the seam. The keys are set to LINEAR **on the F-curves**, through the slot's channelbag:
   Blender 5 has no `Action.fcurves`.
10. **Output.** The frames are `f_0001.png … f_NNNN.png` (8-bit RGBA by default) plus `turntable.json`.
    With `--background '#rrggbb'`, each frame is composited over that colour in display space, the way a
    browser would, and written as RGB.

## Integration

### 1. Render (local, offline)

```bash
# --python-exit-code 1: without it Blender exits 0 even when the script raises (measured below).
# Draft first: 960×540, 16 samples. Check the contact sheet, then render the final overnight.
blender -b --factory-startup --python-exit-code 1 -P .design-engineering/recipes/blender-turntable/render_turntable.py -- \
  --model product.glb --hdri studio.hdr --frames 120 --res 1920x1080 --samples 128 --out renders/d/
# Phones: a portrait master, not a crop of the landscape one
blender -b --factory-startup --python-exit-code 1 -P .design-engineering/recipes/blender-turntable/render_turntable.py -- \
  --model product.glb --hdri studio.hdr --frames 60 --res 1080x1920 --samples 128 --out renders/m/
# Resume after an interruption
blender -b --factory-startup --python-exit-code 1 -P …/render_turntable.py -- … --skip-existing
# Review sheet for the critic
ffmpeg -nostdin -i renders/d/f_%04d.png -vf "select='not(mod(n\,10))',scale=480:-2,tile=4x3" -frames:v 1 sheet.png
```

HDRIs: Poly Haven publishes its HDRIs under CC0, which allows commercial use with no attribution
(https://polyhaven.com/license; seen as a snippet in research 06 [A3] and research/05-tooling.md:105, not
re-fetched here). Download them by hand, keep them out of the site's public folder, and record the source
in the asset manifest.

### 2. Encode

**Primary route: `bin/deos frames encode`** (sharp; `.design-engineering/scripts/lib/media.ts:36-58`). Output:
`desktop/f_0000.webp …`, `mobile/…`, and

```json
{ "count": 120, "format": "webp",
  "sets": { "desktop": { "width": 1920, "height": 1080, "bytes": 0, "files": ["desktop/f_0000.webp"] },
            "mobile":  { "width": 900,  "height": 506,  "bytes": 0, "files": ["mobile/f_0000.webp"] } } }
```

```bash
bin/deos frames encode renders/d --out public/seq/product --width 1920 --mobile-width 900 --quality 72
```

- `scroll-sequence` reads this manifest directly (its `fromEngine` normaliser).
- The engine's mobile set is the **same landscape frames, narrower**; phones will cover-crop them. For a
  portrait tier, encode `renders/m` with ffmpeg (below) and write the manifest in scroll-sequence's own
  shape (`{ width, height, frames, mobile: {…} }`).
- `--width` must not exceed the render width. The engine records the requested width, not the encoded one
  (`media.ts:50,55`).
- `--every 2` halves the frame count without re-rendering.

**Fallback: ffmpeg** (no Node). It keeps the alpha channel, measured below:

```bash
ffmpeg -nostdin -framerate 24 -i renders/m/f_%04d.png -vf "scale=720:-2:flags=lanczos" \
  -c:v libwebp -quality 76 -compression_level 4 public/seq/product/m/f_%04d.webp
```

- Use `-compression_level 4`. Level 6 ran more than 25 times slower here (over 120 s for 18 frames, against
  4.5 s for 24).
- Use `-nostdin` in scripts.

**Poster:** frame 1 (or the hero angle) at full resolution → `bin/deos images optimize` → AVIF/WebP.

### 3. Mount (vanilla or React / Next.js)

```html
<section data-seq aria-label="The R1 kettle turning a full circle" style="--seq-bg: #efe9df">
  <div data-seq-stage>
    <img data-seq-poster src="/seq/product/poster.avif" alt="R1 kettle, three-quarter view" width="1920" height="1080">
    <canvas data-seq-canvas aria-hidden="true"></canvas>
  </div>
</section>
<script type="module">
  import { mountSequence } from '/recipes/scroll-sequence.js';
  mountSequence(document.querySelector('[data-seq]'), { manifest: '/seq/product/manifest.json' });
</script>
```

```tsx
<ScrollSequence manifest="/seq/product/manifest.json" background="#efe9df"
  poster={{ src: '/seq/product/poster.avif', width: 1920, height: 1080, alt: 'R1 kettle, three-quarter view' }}
  label="The R1 kettle turning a full circle" />
```

`--seq-bg` must be the page colour. With transparent frames, the canvas flattens each frame onto it.

## Tuning knobs

| Flag | Default | Notes |
|---|---|---|
| `--frames` | 120 | Pacing in scroll-sequence is 25–50 px per frame: 120 frames ≈ 3000–6000 px of scroll. 72 is enough for a slow object. |
| `--res` | 1920x1080 | Draft at 960x540. Render a portrait master (1080x1920) for phones. |
| `--orbit` / `--start-angle` | full / 0 | `90` gives an arc whose first and last frames hit both ends. 0° is the glTF front (−Y). |
| `--elevation` | 12 | 8–20° is a product on a table; 30°+ reads as a catalogue shot. |
| `--fill` / `--lens` | 0.8 / 70 | 50–85 mm keeps proportions true; under 35 mm distorts products. |
| `--light-lock` | camera | `world` makes the camera walk around a fixed room: reflections slide across the object. |
| `--hdri-strength` / `--hdri-rotation` | 1 / 0 | Rotate the HDRI so its key window agrees with the page light. |
| `--background` | transparent | `hdri` shows the environment; `#rrggbb` flattens (PNG only). Transparent plus `--seq-bg` is the most flexible. |
| `--shadow-catcher` | on (Cycles, non-HDRI background) | `--no-shadow-catcher` for objects that float. |
| `--view` / `--look` / `--exposure` | AgX / None / 0 | `"Khronos PBR Neutral"` for colour-critical products; `--look "AgX - Medium High Contrast"` for more punch. |
| `--samples` / `--denoise` / `--seed` | 128 / on / 0 | Raise the samples before touching the denoiser; the seed stays fixed across frames. |
| `--engine` / `--device` | CYCLES / auto | EEVEE is faster but has no shadow catcher (the script turns it off). |
| `--fit-size` | 2 | 0 keeps the file's own scale. |
| `--skip-existing` / `--save-blend` | off | Resume long renders, or save the generated scene to art-direct it in the UI. |

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| The turn eases in and out, and pauses at the loop seam | BEZIER keys: in 5.2.2, `keyframe_insert` from Python produced eased keys even with the LINEAR preference set (seen in the first contact sheet) | Built in: LINEAR set on the F-curve keys (channelbag) |
| One frame repeats at the loop seam | 360° keyed on the last rendered frame | Built in: key frame N+1, render 1…N |
| A second, hard shadow falls toward the camera | A rim or back light casting shadows onto the catcher | Built in: only the key casts shadows (found in verification) |
| Frames smear into each other or sit on black in the browser | RGBA frames on an opaque canvas | Fixed in scroll-sequence (it fills `--seq-bg` first). Set `--seq-bg` |
| Grain "boils" when scrubbed | Animated seed, or too few samples for the denoiser | Fixed seed (built in); raise `--samples` |
| Reflections slide across a metal product | Lights fixed in the world while the camera orbits | `--light-lock camera` (the default) |
| Brand red looks pink or washed out | AgX desaturates very saturated colours (seen on the test torus) | `--view "Khronos PBR Neutral"`; compare with the brand swatch |
| Model tiny, huge or off-centre | Mixed CAD units, origin far from the geometry | Auto-normalised from the evaluated bounds; adjust `--fill` or `--fit-size` |
| Product cropped on phones | Landscape frames cover-fitted into a portrait viewport | Render a portrait master; or `focus` in scroll-sequence |
| The render takes all night | Final settings on draft iterations | Draft at 960×540 and 16 samples; `--skip-existing`; `--every 2` when encoding |
| `--device gpu` exits | No OptiX/CUDA/HIP/oneAPI/Metal device | Use `auto`; this laptop renders on the CPU |
| A batch "succeeds" with no frames | Blender exits 0 when the Python script raises | Always pass `--python-exit-code 1`; check `turntable.json` exists |
| Black or pink world, no error | Unreadable HDRI: Cycles logs "Failed to load 1 image files" and renders anyway | Built in: the script exits 1 with `HDRI could not be decoded` (found in verification) |

## Critic checks

- [ ] The contact sheet shows even angular steps, and the last frame leads into the first.
- [ ] One light direction, and it agrees with the page's `--shadow-light-angle`. One soft contact shadow.
- [ ] Product colours match the brand swatch (compare with `--view "Khronos PBR Neutral"` if they don't).
- [ ] No boiling noise when scrubbing quickly; no seam or rectangle around the subject on the page.
- [ ] A phone capture shows the whole product (portrait tier or `focus`).
- [ ] `turntable.json` is kept with the frames, and the model and HDRI licences are in the asset manifest.

## Verification (2026-11-08, Blender 5.2.2 LTS, CPU, all outputs in /tmp/deos-recipes-test/blender)

- `blender -b --factory-startup --python-expr "import bpy; print(bpy.app.version_string)"` printed
  `5.2.2 LTS`; numpy 2.3.4 is bundled.
- Required test: `--test-primitive --frames 4 --res 128x72 --samples 8` gave exit 0, four 128×72 8-bit RGBA
  PNGs (checked from the IHDR) and `turntable.json`, in 2.9 s.
- `--test-primitive --frames 8 --res 640x360 --background '#efe9df'` gave eight RGB PNGs. Looking at the
  contact sheet found two defects, both fixed and re-rendered:
  - eased keys (uneven steps);
  - a rim-light shadow thrown toward the camera.

  A `--save-blend` check then showed the pivot keys `(1, 0, LINEAR) → (9, 2π, LINEAR)` and that only
  `DEOS_Key` casts shadows.
- `--model torus.glb --hdri studio.hdr` used a glTF and an HDR generated locally by Blender, with a camera
  and a light inside the glTF:
  - the camera and light were dropped;
  - the world Mapping rotation was keyed LINEAR, 0 → 2π;
  - the transparent run and the `--background hdri` run both rendered.
- Full chain:
  - 24 frames at 960×540 → `bin/deos frames encode --width 960 --mobile-width 480` (desktop 0.92 MB,
    mobile 0.36 MB) → scroll-sequence over HTTP in Chromium 158 at 1440×900 and 390×844;
  - result: 0 console errors and all 24 frames loaded per tier, frames 0 → 12 → 23 across the scroll;
  - the screenshot was clean after the scroll-sequence matte fix.
- The ffmpeg WebP fallback took 4.5 s for 24 frames at level 4. Alpha was kept: corner 0, subject 255.
- Exit codes: a script that raises gave exit 0 without `--python-exit-code 1` and exit 1 with it. Bad arguments
  exit 2 either way (argparse). An unreadable `.hdr` used to render silently; it now exits 1 and writes no frame.
- `pyright render_turntable.py`: 0 errors, 0 warnings. The `# pyright: reportMissingImports=false` header covers
  bpy and numpy, which exist only in Blender's Python.
- Not tested:
  - GPU rendering (no GPU here);
  - EEVEE;
  - FBX, OBJ, STL, PLY and USD imports. Their operators exist in 5.2.2 (`get_rna_type()` probe), but no
    file of those types was imported;
  - `--orbit` arcs;
  - a real Poly Haven HDRI.
