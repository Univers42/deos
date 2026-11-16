# riser — Asset plan
> Owner: asset-director (played by claude, delegated by dlesieur, 2026-11-09) · Every asset is recorded in `assets/licences.json` (source, licence, author, attribution).
> **Revised 2026-11-16** for ART_DIRECTION.md's 3D-composition delta (one transparent stage, framings K0–K5, line art): new sections "Stage stills" and "Drawings", the scene font, updated statuses. Status: draft.

## Source ladder decision (client photo / stock / Blender render / generative scenery / AI — and why)
- **Client photography:** none exists — the product is fictional [confirmed, brief].
- **Licensed stock:** impossible — no photo of this object can exist, and a photo of another brewer would be a lie.
- **Blender render: chosen, for everything.** One procedural script, `design/assets/blender/riser.py`, builds the brewer from dimensioned profiles (mm), exports the live model, renders the studio HDRI and every still from the **same geometry and the same light**. So the poster, the live model and every number on the page describe one object.
- **Drawings (new):** the same procedural model, through Blender Line Art (K0, K2), and the same lathe profiles written straight to SVG (K5). No traced photos, no hand-drawn approximations.
- **Generative scenery / AI imagery:** not used. No image on this site is AI-generated.
- Every render is captioned "Render — …", every drawing "Drawing — …" on the page (ART_DIRECTION checklist 23).

## Grade & treatment (one look for the whole set)
- **Light:** the cool studio (`riser.py --mode hdri --studio cool`): a soft key above-left-front, a long strip fill, a rim behind right, two flags; floor 0.55 for lighter steel. The 1k version lights the live model, the 2k version lights the stills.
- **Colour:** Cycles, view transform "Khronos PBR Neutral" (= three `NeutralToneMapping`), look None, exposure 0, OpenImageDenoise. No grading after render, no grain, vignette or LUT: what leaves Blender is what the page shows.
- **Ground, 2026-11-09 set:** the page colour `#eef0f3` baked behind and through the glass (world Light Path "Is Transmission Ray" → page colour, `riser.py:725-737`; `film_transparent_glass = False`, `riser.py:707`), plus one contact shadow at 0.6 opacity, flattened to RGB by `compose.py`.
- **Ground, stage stills (2026-11-16): not baked.** Transparent film + transparent glass, so the page, the `sunken` band and the h1 show around and through the glass; the contact shadow stays in the alpha. No image edge can show, on any ground.
- **DOF** only on K1, K3 and K4, matching the live focus (ART_DIRECTION Imagery strategy).
- **Output:** PNG → `bin/deos images optimize` → AVIF + WebP. Alpha survives: verified 2026-11-16, `bin/deos images optimize raw/stills/poster-steel-walnut.png` (RGBA) → `poster-steel-walnut-640.avif` and `.webp` both `hasAlpha=true`, alpha min/max 0/255 (sharp metadata + stats).

## 2026-11-09 set (square, opaque, page colour baked)
| id | Used in | Subject & framing | Source | Status |
|---|---|---|---|---|
| `riser.glb` + `riser.model.json` | home 01–05 (live) | the whole brewer, five part nodes, coffee node; metres; 11 Principled materials | `riser.py --mode export` | done: `public/models/riser.glb` 654,608 bytes, 15,644 triangles (re-export pending for 7 new manifest fields, geometry unchanged) |
| `riser-studio-1k.hdr` | live environment | equirect 1024 × 512, cool studio | `riser.py --mode hdri --studio cool --res 1024x512` | done: `public/hdri/riser-studio-1k.hdr`, 73,341 bytes |
| `poster-{steel,graphite}-{walnut,ash}` | /register/; home 01 **below 1024 only** (see below) | square, hero yaw, empty glass | `--shot hero --res 1600x1600 --samples 64` (steel-walnut) / 40 | done: 640 · 1080 · 1440 (AVIF + WebP) |
| `exploded-{steel,graphite}-{walnut,ash}` | /care/ 03 crop (steel-walnut) | square, the five parts lifted apart on the axis (manifest offsets) | `--shot exploded --res 1600x1600 --samples 40` / 32 | done: 640 · 1080 · 1440 |
| `brew-150` | — (superseded on home by `brew-150-k1`) | square, hero framing, coffee at 150 ml | `--shot hero --coffee 150 --samples 48` | done |
| `detail-glass` · `detail-handle` | — (superseded on home by `-k3`, `-k4`) | 16:10 close-ups | `--shot glass --coffee 120` / `--shot handle`, 1600x1000, 48 | done |
| `section` | /brew/ 01 | square, the brewer cut in half on its axis | `--shot section --samples 40` | done |

These files stay as they are: the inner pages keep the 2026-11-09 direction this round (ART_DIRECTION Open), and nothing is re-rendered over them. **They cannot serve the home stage at ≥ 1024:** their glass is opaque page colour, so the h1 behind the glass (O1, checklist 24) would disappear where it crosses the chamber. Measured 2026-11-16: `raw/stills/poster-steel-walnut.png` is RGBA with only 7,668 partial-alpha pixels in 2.56 M (the glass is solid in alpha), and `raw/web/poster-steel-walnut.png`, the source of the published files, is RGB.

**K0 below 1024 keeps the existing poster** [recommendation]. Its camera is K0 exactly (`raw/stills/poster-steel-walnut.json`: azimuth 0°, elevation 10°, fov 30°, target 87.2 mm), and the phone composition has no type behind the object, on a `page` ground (ART_DIRECTION Phones, 01). So it stays the still and the LCP candidate on phones until `poster-*-k0` lands, after which one file can serve both.

Each still also writes `<out>.json` (camera, finish, `projections_xy_fraction` of the knob top, base, graduations and parts) and `<out>-shadow.png` (contact-shadow pass). The builder positions the dimension line and the line labels from that JSON.

## Stage stills (2026-11-16): alpha, at the K0–K4 framings
Used under reduced motion, Save-Data and without WebGL (checklist 24), and as posters: K0 for the 2D fallback of the arrival ("the solid poster is clipped upward over the drawing").

### Method: (a) Blender Cycles, for all five families. (b) Live capture is the framing check, not the source.
**Evidence that (a) can do it** (2026-11-16, `blender -b --factory-startup --python-expr …` printing the RNA, Blender 5.2.2 LTS, hash d13f752e3b9c):
```
render.film_transparent           BOOLEAN  "World background is transparent, for compositing the render over another background"
cycles.film_transparent_glass     BOOLEAN  "Render transmissive surfaces as transparent, for compositing glass over another background"
cycles.film_transparent_roughness FLOAT 0.1 "For transparent transmission, keep surfaces with roughness above the threshold opaque"
```
- The glass is roughness 0.02 with transmission 1.0 (`riser.py:355`), under the 0.1 threshold, so it goes to alpha.
- The coffee has no transmission (`riser.py:360`), so it stays opaque, as it should.
- `film_transparent` is already on in `setup_render` (`riser.py:708`), so the change is one flag.

**Why not (b), capturing the live three.js canvas:**
1. On a transparent canvas, three 0.187's transmission pass gives the glass a 0.5-alpha white veil (ART_DIRECTION Stage, the trap, verified by the creative director). A capture inherits it unless the engineer picks route 2. A still must show the DOM h1 through clean glass (checklist 24: "The hero still shows the h1 through the poster's glass").
2. The stills *are* the product for visitors without motion or WebGL. Cycles gives path-traced refraction of the column, steel reflections and real DOF. Headless capture runs SwiftShader, and whether the live DOF and N8AO passes keep alpha on the transparent canvas is still unverified (ART_DIRECTION Open).
3. The one thing (b) wins, an exact framing, (a) gets by rendering from the build's own keyframe cameras (the contract below), and is checked against a capture of the live hold.

(b) remains an interim fallback only if the engineer ships route 2 (no transmission) and the Cycles set is not ready at ship. That swap would be recorded here.

### Timing
- Plan now, **render after the build fixes the framings**. Cycles CPU takes 5–13 min per still at 64 samples on this machine (the lead's measurement), and the keyframes may still be tuned during the build.
- **K0 may render first** [recommendation]. Its angles are already the poster's. If the engineer confirms that the live framing places the object with a view offset only (`camera.setViewOffset`, which is Blender's `shift_x/shift_y`) and keeps azimuth, elevation and fov, then position and scale are 2D placement in CSS, and the render does not depend on the tuning.
- K1–K4 wait for the camera export.
- The set (11 renders) is ≈ 1.5–2.5 h [assumption: scaled from the 5–13 min figure; the border render below spends samples only on the object's pixels]. One Blender at a time through `wait-and-run.sh`.

### Contract with the build (the input the renders wait for)
- **The camera export.** Once the holds are fixed, the design-engineer exports the keyframes as JSON; the engineer chooses the path, and the asset-director copies it to `design/assets/keyframes.json`. For each K, at 1440 × 900 and at the phone band (390 × 358):
  - the camera position and target (mm, model frame), fov, and view offset;
  - the object's state: explode fraction, coffee ml, yaw;
  - DOF focus distance and aperture;
  - contact-shadow opacity.
- **`riser.py` gains flags** (to implement; nothing is rendered yet):
  - `--glass transparent|page`, with `page` the default, so the 2026-11-09 stills re-render identically;
  - `--camera-json keyframes.json --key K0..K4`.
- **The Cycles border** (`render.use_border` + `use_crop_to_border`) is the object's projected box plus a 24 px margin for DOF and shadow, clipped to the union of the desktop window and the phone band. It sits in a virtual frame at 2× the 1440 × 900 layout (2880 × 1800), for DPR 2.
- **Outputs:**
  - `raw/stills/<id>.png` (RGBA, straight alpha);
  - `<id>-shadow.png`;
  - `<id>.json`: the camera, `crop_xy_fraction` of the 1440 × 900 frame, `axis_x`, projected height ÷ viewport height, and the label anchors as `projections_xy_fraction`.
- **Compose:** a new `compose.py --alpha` puts the shadow pass (black, 0.6) under the product and **keeps the transparency** (no page colour). Then `bin/deos images optimize … --widths 640,1080,1440,1920` (capped by the crop's width).

| id (new) | Framing (ART_DIRECTION chapter table) | Used in | State | Samples | Status |
|---|---|---|---|---|---|
| `poster-{steel,graphite}-{walnut,ash}-k0` | K0: 0° · 10° · 30°; axis 0.57 w, scale 0.74 (≤ 0.80) | home 01 ≥ 1024 still path, over the visible DOM h1, with the 174.4 mm line; the arrival's 2D fallback | empty glass | 64 steel-walnut, 40 others | planned; first to render (see Timing) |
| `brew-150-k1` | K1: ≈ 0° · 4° · 30°, DOF; axis 0.19, scale 1.12–1.15, cropped by the bottom edge | home 02 still, four labels, readout "150.0 ml" | coffee 150 ml | 48 | planned; waits for `keyframes.json` |
| `exploded-{steel,graphite}-{walnut,ash}-k2` | K2: +70° · 14° · 30°; axis 0.66, scale 0.52 | home 03 still on the `sunken` band, with `ghost-exploded` | lifted (`explode_offsets_mm`) | 40 steel-walnut, 32 others | planned; waits |
| `detail-glass-k3` | K3: +20° · 38° · 30°, DOF; axis 0.30, scale 2.0, rim may bleed left | home 04a still, "2.2 mm" and "Ø 84.0 mm" from the JSON | coffee [open]: the live state at the 04a hold (the 2026-11-09 still had 120 ml) | 48 | planned; waits |
| `detail-handle-k4` | K4: ≈ −55° · 6° · 30°, DOF; axis 0.70, scale 1.8, handle may bleed right | home 04b still, "10°" arc and two labels | — | 48 | planned; waits |

- [assumption] K1, K3 and K4 exist in steel-walnut only: ART_DIRECTION names them without a finish. With another finish chosen, those three chapters show steel-walnut. If that is wrong, it costs 3 × 3 more renders.
- [open] Whether the contact shadow shows at each hold follows the live scene; the export carries its opacity per K.

**Checks before handover** (the asset-director looks at every still):
1. **Framing.** Overlay the still on a `bin/deos capture riser` hold at 1440 × 900. The knob-top and base points match within ± 0.03 w and ± 5% scale (ART_DIRECTION, framing rule).
2. **Glass.** Alpha < 1 across the chamber. Over the h1, letters behind the glass measure ≥ 7:1 against the ground seen through it (O1).
3. **No edge.** Alpha is 0 along the crop border, except where the viewport cuts the object (K1, K3, K4).
4. **Look.** At K0, checklist 17 holds on the steel: top band, dark waist, one tall highlight right of the axis, two thin dark reflections.
5. **Budget.** Each AVIF at its 1440 layout width ≤ 200 KB.

## Drawings (SVG)
**The common format:**
- inline SVG in the page (not `<img>`), `aria-hidden="true"`;
- lines only, `fill="none"`, `vector-effect="non-scaling-stroke"`;
- line classes (`silhouette`, `edge`, `hidden`, `centre`, `dim`, `ext`) that the build maps to the tokens and weights of ART_DIRECTION's line table, with no raw colours in the file;
- the viewBox equals the matching still's crop, so drawing and still overlay 1 : 1 (the 2D cut clips one over the other).

**Numbers** ("174.4", "80.7 — 50 ml", "℄") are not SVG `<text>`. They are HTML labels placed from the drawing's `<id>.json` anchors, so they stay 12 px Martian Mono at every width. `<text>` would scale with the viewBox.

**Dashes** (5 4; 16 4 2 4) are `stroke-dasharray`. Whether Chromium keeps them in CSS px under `non-scaling-stroke` is UNVERIFIED. The first capture measures a dash at 1440 and at 390; if it scales, the build sets the dasharray from the SVG's scale.

| id | Camera | Method | Lines | Used in | Status |
|---|---|---|---|---|---|
| `drawing-hero` | K0 = the `poster-*-k0` crop | **Blender Line Art**, inside `riser.py` (`--mode lineart --key K0`, planned) on its own meshes | silhouette = `use_contour`, level 0; visible edges = `use_crease` (12°) + `use_material` (the four printed lines); hidden = levels 1–8, dashed | the arrival's drawing (light, paints before the 654 KB GLB) and its 2D fallback | planned; with K0 |
| `ghost-exploded` | K2 = the `exploded-*-k2` crop | **Blender Line Art**: an assembled copy of the five parts in a holdout collection; `source_type = COLLECTION`, `use_contour` only, `silhouette_filtering = 'GROUP'` (the outer silhouette only); the lifted parts `lineart.usage = 'EXCLUDE'`, so they hide nothing of it | the ghost: 1 px `muted`, 5 / 4 | home 03 still path, over `exploded-*-k2` | planned; with K2 |
| `drawing-elevation` | K5: front, elevation 0°, **orthographic** | **Written from the lathe profiles** (`riser.py:45-91`: BOILER … HANDLE_WOOD, HANDLE_ROOT, HANDLE_TILT) by a new `riser.py --mode elevation` (no render). Exact, so checklist 14 (straight rim and base, the 10° tilt, height ÷ width 0.952) holds by construction. | the full set: silhouettes, edges, hidden basket and column, the centre line, and the dimension and extension lines with 13 px ticks, all from the numbers in `riser.model.json` (the generator asserts they are equal) | home 05 still path, beside the table | planned; can run any time (no camera dependency) |

- **Why Blender Line Art for K0 and K2,** rather than serialising the live three.js lines: occlusion is computed on the CPU and is exact, and it comes out as occlusion *levels*, so visible and hidden lines are already separate data. The live spike decides visibility in the depth buffer on the GPU (`docs/superpowers/spikes/2026-11-16-line-art/README.md`), so there is nothing to serialise.
- **Line Art in Blender 5.2.2** (RNA printed 2026-11-16):
  - `GreasePencilLineartModifier` has `use_contour`, `use_crease`, `crease_threshold`, `use_material`, `use_multiple_levels`, `level_start`, `level_end`, `silhouette_filtering` {NONE, GROUP, INDIVIDUAL}, `source_type` {COLLECTION, OBJECT, SCENE} and `radius`.
  - `Object.lineart.usage` takes {INHERIT, INCLUDE, OCCLUSION_ONLY, EXCLUDE, …}.
  - `MaterialLineArt.mat_occlusion` is described as "Faces with this material will behave as if it has set number of layers in occlusion".
- **"Glass hides nothing"** = `mat_occlusion = 0` on the glass material [to verify at the first bake]: the column through the chamber must come out at level 0, solid, and the basket inside the boiler at level ≥ 1, dashed.
- **Getting the SVG out headless: tested 2026-11-16.**
  - The evaluated Line Art strokes are readable in `blender -b`. On a test cylinder with a cube inside, levels 1–3 gave 6 strokes and level 0 gave 2. Points project with `world_to_camera_view`.
  - So the generator writes the SVG itself: projected points, simplified to 0.25 px, grouped by line class.
  - `bpy.ops.wm.grease_pencil_export_svg` exists in 5.2.2, but its camera projection in background mode is untested, so it is not relied on.
- **Spike facts kept** (spike README): the stroke width is `radius`, not `thickness`. The meshes go in a `holdout` collection, never `hide_render`. The model is built in `riser.py`, so there is no glTF vertex split, but `bmesh.ops.remove_doubles(dist=1e-5)` stays as a guard.
- [unverified] `crease_threshold` is described as "Angles smaller than this will be treated as creases". Whether a 12° fold is 168° in that convention is checked at the first bake: the collar's 24 facets (15° each) must draw.
- [recommendation] Budget: `drawing-hero` ≤ 30 KB gzip (it is on the first paint), the others ≤ 40 KB.

## Fonts
| File | Used by | Source | Status |
|---|---|---|---|
| `public/fonts/schibsted-grotesk-latin-{400,500,800}-normal.woff2`, `martian-mono-latin-{400,500}-normal.woff2` | CSS, all pages | `npm pack` @fontsource 5.3.0, OFL | done (2026-11-09) |
| `public/fonts/schibsted-grotesk-latin-800-normal.woff` (WOFF1) | the h1's glyphs **in the 3D scene** (ART_DIRECTION route 1). drei `Text` = troika-three-text 0.52.5, which reads WOFF but not WOFF2 (`node_modules/troika-three-text/dist/troika-three-text.esm.js:24`: "Also adds support for WOFF files (not WOFF2)"). Not referenced from CSS. | `npm pack @fontsource/schibsted-grotesk` → 5.3.0 (tarball shasum d08603854b5935eecfa26af32c0d600aa4b58e1c), `files/schibsted-grotesk-latin-800-normal.woff`. Same release as the shipped WOFF2: the tarball's latin-800 WOFF2 is byte-identical to `public/fonts/…800-normal.woff2` (sha256 46876fbd…5292). `package.json` license "OFL-1.1"; the tarball's LICENSE is identical to `public/fonts/LICENSE-schibsted-grotesk.txt`. | done 2026-11-16: 30,788 bytes, magic `wOFF`, sha256 `c10df167927d3478641f7c7daaac9d13a18f0c30f3b8d44d3a0c3cdf3b74c983`. Used only if route 1 is picked. |

## Alt text (the builder copies these verbatim)
| id | alt |
|---|---|
| `poster-steel-walnut`, `poster-steel-walnut-k0` | Riser stovetop brewer in satin steel with a walnut handle and knob: a steel boiler with a brass valve below, a clear glass chamber with four printed lines above, joined by a blue silicone seal. |
| `poster-steel-ash`, `-k0` | Riser stovetop brewer in satin steel with a pale ash handle and knob: a steel boiler with a brass valve below, a clear glass chamber with four printed lines above, joined by a blue silicone seal. |
| `poster-graphite-walnut`, `-k0` | Riser stovetop brewer in dark graphite steel with a walnut handle and knob, a clear glass chamber with four printed lines above, joined by a blue silicone seal. |
| `poster-graphite-ash`, `-k0` | Riser stovetop brewer in dark graphite steel with a pale ash handle and knob, a clear glass chamber with four printed lines above, joined by a blue silicone seal. |
| `exploded-*`, `exploded-*-k2` | The Riser brewer taken apart along its axis, from the bottom: the boiler with its brass valve, the funnel basket, the blue seal with the filter plate, the glass chamber with its collar and handle, and the lid with its knob. ({finish in words}) |
| `brew-150`, `brew-150-k1` | The glass chamber filled with coffee up to the 150 ml line, with the 50, 100, 150 and 200 ml lines printed on the glass. |
| `detail-glass`, `detail-glass-k3` | Close-up of the glass chamber: the thin glass wall, the steel column inside it, coffee part way up and the printed lines. (Drop "coffee part way up" if the K3 hold is empty.) |
| `detail-handle`, `detail-handle-k4` | Close-up of the walnut handle on its steel ferrule, tilted slightly upward, with the brass safety valve on the boiler below. |
| `section` | The brewer cut in half: water in the boiler up to the valve, the funnel basket above it, and the steel column rising into the empty glass chamber. |
| `drawing-*`, `ghost-exploded` | none: `aria-hidden`. The specification table is the accessible source (ART_DIRECTION, the specification). |

Alt texts are checked against the final renders before approval of the build (asset-director); a mismatch is fixed here, never in code.

## Commands (run from `sites/riser/design/assets/`, one Blender at a time)
```
./blender/wait-and-run.sh <log> -- --mode export --out ../../public/models/riser.glb
./blender/wait-and-run.sh <log> -- --mode still --hdri raw/hdri/riser-studio-cool-2k.hdr --shot <shot> [--finish steel|graphite] [--wood walnut|ash] [--coffee <ml>] --res <WxH> --samples <n> --out raw/stills/<id>.png
python3 -I blender/compose.py raw/stills/<id>.png --page "#eef0f3" --shadow-opacity 0.6 --out raw/web/<id>.png
bin/deos images optimize sites/riser/design/assets/raw/web/<id>.png --out sites/riser/public/img --widths 640,1080,1440,1920
```
Planned (2026-11-16; the flags do not exist yet):
```
./blender/wait-and-run.sh <log> -- --mode still --glass transparent --camera-json keyframes.json --key K0 --finish steel --wood walnut --samples 64 --out raw/stills/poster-steel-walnut-k0.png
python3 -I blender/compose.py raw/stills/<id>.png --alpha --shadow-opacity 0.6 --out raw/web/<id>.png
./blender/wait-and-run.sh <log> -- --mode lineart --camera-json keyframes.json --key K0|K2 --out raw/drawings/<id>.svg
./blender/wait-and-run.sh <log> -- --mode elevation --out raw/drawings/drawing-elevation.svg
```
`wait-and-run.sh` waits while any `blender` process runs (CPU shared with other sites' agents) and runs `nice -n 10 blender -b --factory-startup --python-exit-code 1`. `raw/` is gitignored; the scripts are the source.

## Validation
- **GLB in three 0.187.0: PASS (2026-11-09, pre-re-export file, same geometry).**
  - Setup: `assets/validate/three-glb.html` + `three-glb.mjs`, in Playwright's Chromium with SwiftShader WebGL2; `GLTFLoader` + `HDRLoader` (`riser-studio-1k.hdr`), `NeutralToneMapping`, `scene.background` = `#eef0f3`, the manifest camera.
  - Result: `OK meshes=24 tris=15644 materials=brass,coffee,glass,perforated,print,silicone,slot,steel_inner,steel_polished,steel_satin,wood webgl2=true calls=47`; no console output.
  - The exploded offsets and `coffee` scale 1 (150 ml) work: from world bounding boxes, the coffee top is at 101.23 mm, which is the 150 ml line's centre (101.23 mm). Screenshot: `reports/glb-three-0.187.png` (hero · exploded · 150 ml).
  - The glass shows the page colour through it. Measured: the object spans 0.6475 of the square frame's height at the poster camera.
  - Re-run after the re-export: `python3 -m http.server` in a folder linking `three/`, `models/`, `hdri/`, then `node three-glb.mjs <port> <outdir>`.
- **Alpha through `images optimize`: PASS (2026-11-16)**, see Grade & treatment.
- **Blender 5.2.2 transparent glass and Line Art RNA: present (2026-11-16)**, see Stage stills and Drawings. Behaviour on the real model is SKIP until the first render and bake.
- **Scene font: file verified (2026-11-16)** (WOFF magic, sha256, licence identical). Loading it in drei `Text` is SKIP until the build uses it.
- Posters and stage stills: AVIF ≤ 200 KB at the 1440 layout width. **Pending** until the renders exist.

## Sequences (frames, size budget, mobile set)
None. The turn and the chapter moves are live 3D; the brew is a scaled mesh, not frames.
