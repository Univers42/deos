# riser — Asset plan
> Owner: asset-director (played by claude, delegated by dlesieur, 2026-11-09) · Every asset is recorded in `assets/licences.json` (source, licence, author, attribution).

## Source ladder decision (client photo / stock / Blender render / generative scenery / AI — and why)
- **Client photography:** none exists — the product is fictional [confirmed, brief].
- **Licensed stock:** impossible — no photo of this object can exist, and a photo of another brewer would be a lie.
- **Blender render: chosen, for everything.** One procedural script, `design/assets/blender/riser.py`, builds the brewer from dimensioned profiles (mm), exports the live model, renders the studio HDRI and every still from the **same geometry and the same light**. So the poster, the live model and every number on the page describe one object.
- **Generative scenery / AI imagery:** not used. No image on this site is AI-generated.
- Every render is captioned "Render — …" on the page (ART_DIRECTION checklist 12).

## Grade & treatment (one look for the whole set)
- **Light:** the cool studio (`riser.py --mode hdri --studio cool`): a soft key above-left-front, a long strip fill, a rim behind right, two flags; floor 0.55 for lighter steel. The 1k version lights the live model, the 2k version lights the stills.
- **Colour:** Cycles, view transform "Khronos PBR Neutral" (= three `NeutralToneMapping`), look None, exposure 0. No grading after render: what leaves Blender is what the page shows.
- **Ground:** the page colour `#eef0f3` (`--color-surface-page`) behind and through the glass (world Light Path "Is Transmission Ray" → page colour), plus one contact shadow from a separate pass at 0.6 opacity (`compose.py --page "#eef0f3" --shadow-opacity 0.6`). No visible image edge on the page.
- **Camera:** vertical fov 30°, elevation 10°, hero yaw −30° (baked into the GLB), turning radius fills 92% of the short side — the live camera uses the same numbers (TECHNICAL_SPEC.md § Camera).
- **Output:** PNG → `bin/deos images optimize <png> --out sites/riser/public/img --widths 640,1080,1440,1920` → AVIF + WebP.

| id | Used in | Subject & framing | Source | Status |
|---|---|---|---|---|
| `riser.glb` + `riser.model.json` | home 01–02 (live) | the whole brewer, five part nodes, coffee node; metres; 11 Principled materials | `riser.py --mode export` | done: 654,608 bytes, 15,644 triangles, 21 meshes, 2 textures (re-export pending for 7 new manifest fields, geometry unchanged) |
| `riser-studio-1k.hdr` | live environment | equirect 1024 × 512, cool studio | `riser.py --mode hdri --studio cool --res 1024x512` | done (≈ 72 KB, in `raw/hdri/`; copy to `public/hdri/`) |
| `poster-steel-walnut` | home 01 poster (LCP), /register/ | square, hero yaw, steel body, walnut handle and knob, empty glass | `--shot hero --finish steel --wood walnut --res 1600x1600 --samples 64` | queued |
| `poster-steel-ash` · `poster-graphite-walnut` · `poster-graphite-ash` | home 01 (finish via query / no-WebGL), /register/ | as above, other finishes | `--shot hero --finish … --wood … --res 1600x1600 --samples 40` | queued |
| `exploded-{steel,graphite}-{walnut,ash}` | home 03; home 01 "Take it apart" without WebGL; /care/ 03 crop (steel-walnut) | square, the five parts lifted apart on the axis (offsets from the manifest) | `--shot exploded --res 1600x1600 --samples 40` (32 for the three non-default) | queued |
| `brew-150` | home 02 under reduced motion / no WebGL | square, hero framing, coffee at 150 ml, steel-walnut | `--shot hero --coffee 150 --res 1600x1600 --samples 48` | queued |
| `detail-glass` | home 04 | 16:10 close-up: glass wall, column, printed lines, coffee at 120 ml | `--shot glass --coffee 120 --res 1600x1000 --samples 48` | draft queued |
| `detail-handle` | home 04 | 16:10 close-up: walnut handle on its ferrule, brass valve below | `--shot handle --res 1600x1000 --samples 48` | draft queued |
| `section` | /brew/ 01 | square, the brewer cut in half on its axis: water in the boiler to the valve, basket, column, empty glass | `--shot section --res 1600x1600 --samples 40` | draft queued |
| fonts | all pages | Schibsted Grotesk 400/500/800, Martian Mono 400/500 (latin WOFF2) | `npm pack` (@fontsource), OFL | done (`concepts/fonts/` + licence files) |

Each still also writes `<out>.json` (camera, finish, `projections_xy_fraction` of the knob top, base, graduations and parts) and `<out>-shadow.png` (contact-shadow pass). The builder positions the dimension line and the line labels from that JSON.

## Alt text (the builder copies these verbatim)
| id | alt |
|---|---|
| `poster-steel-walnut` | Riser stovetop brewer in satin steel with a walnut handle and knob: a steel boiler with a brass valve below, a clear glass chamber with four printed lines above, joined by a blue silicone seal. |
| `poster-steel-ash` | Riser stovetop brewer in satin steel with a pale ash handle and knob: a steel boiler with a brass valve below, a clear glass chamber with four printed lines above, joined by a blue silicone seal. |
| `poster-graphite-walnut` | Riser stovetop brewer in dark graphite steel with a walnut handle and knob, a clear glass chamber with four printed lines above, joined by a blue silicone seal. |
| `poster-graphite-ash` | Riser stovetop brewer in dark graphite steel with a pale ash handle and knob, a clear glass chamber with four printed lines above, joined by a blue silicone seal. |
| `exploded-*` | The Riser brewer taken apart along its axis, from the bottom: the boiler with its brass valve, the funnel basket, the blue seal with the filter plate, the glass chamber with its collar and handle, and the lid with its knob. ({finish in words}) |
| `brew-150` | The glass chamber filled with coffee up to the 150 ml line, with the 50, 100, 150 and 200 ml lines printed on the glass. |
| `detail-glass` | Close-up of the glass chamber: the thin glass wall, the steel column inside it, coffee part way up and the printed lines. |
| `detail-handle` | Close-up of the walnut handle on its steel ferrule, tilted slightly upward, with the brass safety valve on the boiler below. |
| `section` | The brewer cut in half: water in the boiler up to the valve, the funnel basket above it, and the steel column rising into the empty glass chamber. |
Alt texts are checked against the final renders before approval of the build (asset-director); a mismatch is fixed here, never in code.

## Commands (run from `sites/riser/design/assets/`, one Blender at a time)
```
./blender/wait-and-run.sh <log> -- --mode export --out ../../public/models/riser.glb
./blender/wait-and-run.sh <log> -- --mode still --hdri raw/hdri/riser-studio-cool-2k.hdr --shot <shot> [--finish steel|graphite] [--wood walnut|ash] [--coffee <ml>] --res <WxH> --samples <n> --out raw/stills/<id>.png
python3 -I blender/compose.py raw/stills/<id>.png --page "#eef0f3" --shadow-opacity 0.6 --out raw/web/<id>.png
bin/deos images optimize sites/riser/design/assets/raw/web/<id>.png --out sites/riser/public/img --widths 640,1080,1440,1920
```
`wait-and-run.sh` waits while any `blender` process runs (CPU shared with other sites' agents) and runs `nice -n 10 blender -b --factory-startup --python-exit-code 1`. `raw/` is gitignored; the scripts are the source.

## Validation
- **GLB in three 0.187.0: PASS (2026-11-09, pre-re-export file, same geometry).** `assets/validate/three-glb.html` + `three-glb.mjs`: Playwright's Chromium with SwiftShader WebGL2, `GLTFLoader` + `HDRLoader` (`riser-studio-1k.hdr`), `NeutralToneMapping`, `scene.background` = `#eef0f3`, the manifest camera. Result: `OK meshes=24 tris=15644 materials=brass,coffee,glass,perforated,print,silicone,slot,steel_inner,steel_polished,steel_satin,wood webgl2=true calls=47`; console: none. The exploded offsets and `coffee` scale 1 (150 ml) work: coffee top at 101.23 mm = the 150 ml line's centre (101.23 mm), from world bounding boxes. Screenshot: `reports/glb-three-0.187.png` (hero · exploded · 150 ml). The glass shows the page colour through it. Measured: the object spans 0.6475 of the square frame's height at the poster camera (used for the stage size, ART_DIRECTION.md). Re-run after the re-export: `python3 -m http.server` in a folder linking `three/`, `models/`, `hdri/`, then `node three-glb.mjs <port> <outdir>`.
- Posters: 1440 w AVIF ≤ 200 KB — **pending** until the final renders exist.

## Sequences (frames, size budget, mobile set)
None. The turn is live 3D; the brew is a scaled mesh, not frames.
