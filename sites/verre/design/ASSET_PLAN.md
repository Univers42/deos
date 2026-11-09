# verre — Asset plan
> Owner: asset-director (played by claude, delegated by dlesieur, 2026-11-09) · Every asset is recorded in `assets/licences.json` (source, licence, author, attribution). Computed numbers: `assets/facts.json`, written by `blender … -P blender/verre.py -- --facts facts.json`.

## Source ladder decision (client photo / stock / Blender render / generative scenery / AI — and why)
- **Rungs 1–2 (client photos, a commissioned shoot): impossible.** VERRE is fictional, so there is no room, glass or wine to photograph. **[confirmed]** (PROJECT_BRIEF, the lead's brief.)
- **Rung 3, Blender 5.2.2 (Cycles, CPU): every picture.** The artefact here is glass, wine and candlelight, which is geometry and optics. Blender renders that truthfully, and the same script computes the numbers the copy quotes. Everything is procedural: geometry, materials and light. No HDRI, texture or model is downloaded, so there is no third-party licence and no network fetch. **[confirmed]**
- **Generative SVG (the scenery rung) for the computed graphics:** the spectrum of the 18 wine colours, the section of the house glass and the favicon. They are data, drawn from `facts.json` and the glass profile in `verre.py`. **[confirmed]**
- **Live 3D for the signature** (direction change, 2026-11-09, dlesieur's decision; INTERACTIONS § Home 3): "Pale to dark" is drawn in the browser with three.js, not as frames. The asset side supplies a Cycles plate for its background (`flight-backdrop`), the scene's numbers (`site/data/flight-scene.json`, generated from `verre.py`) and the two Cycles posters (frame 30) for the no-WebGL and reduced-motion paths. **[confirmed]**
- **Stock: refused.** It would show "our room", and the lead's brief forbids it. **AI images: refused** (the brief). **[confirmed]**
- **No food and no people.** Blender does not depict either convincingly (`.design-engineering/knowledge/craft/imagery-and-art-direction.md` §1, rung 3), so the kitchen stays text only (PAGE_SPECIFICATIONS Home 5). **[confirmed]**

## Grade & treatment (one look for the whole set)
- **One grade for every render** (`verre.py`, `render_settings()` and `world()`):
  - Cycles on the CPU, view transform AgX with the look "AgX - Medium High Contrast", exposure +0.6;
  - camera white balance 3 800 K (`WB_K`): the 2 700 K pendant reads warm-neutral, and the 1 850 K candles stay orange, as a photographer would balance for the tungsten light;
  - light comes only from practicals (candles at 1 850 K, one pendant at 2 700 K) plus one dim warm fill from the camera side. The window scene adds a 3 200 K street lamp, off frame.
- **Camera:** 35–50 mm, f/2 with a shallow focus, level (verticals stay vertical; framing by lens shift). Nothing tilted, no Dutch angle.
- **On the page:** full bleed or a 7-column split; square corners; no mat, grain, duotone or filter. The only overlay is the hero scrim, and only where a measurement needs it (DESIGN_SYSTEM, "Scrim"). Every render has a caption that starts with "Render —".
- **Ratios:** 16:10 (wide) and 2:3 (tall) only. The tall art is **composed** for portrait (its own camera), never a crop of the wide art.
- **Text in images:** none, with one exception. The word VERRE is silvered on the shopfront window (`window-*`). It is part of the scene (the brand fact: the glazier's sign), not copy. The h1 and the caption carry the message in HTML, and the alt text reads the word. **[recommendation: accepted exception; the critic should check that no copy depends on it]**
- **The signature's stage background** stays `--color-surface-deep` (umber 900): the poster and the live canvas cover the stage (see "Signature").

## Assets
| id | Used in | Subject & framing | Source | Status |
|---|---|---|---|---|
| `counter-wide` | Home 1 hero (≥ 768 px); Story 3 (7-column crop); `og:image` (1200 w) | 16:10. Three glasses from the list on the glass-topped oak counter at night. 01 (Clairette) is in focus, right of centre. 10 (Cinsault) and 18 (Mourvèdre) stand behind it, each backlit by a bare candle. A bottle shelf is in soft focus. The left 55% is quiet wall, for the h1 | Blender: `--scene counter --variant wide --res 1920x1200 --samples 64` | **Rendered** (337 s); looked at 2026-11-09 |
| `counter-tall` | Home 1 hero (< 768 px) | 2:3, its own camera (35 mm). 01 is in focus, lower left, and 10 is behind it on the right. Two shelf rows. The top 25% is quiet wall, for the h1 | Blender: `--scene counter --variant tall --res 1440x2160 --samples 64` | **Rendered** (465 s); looked at 2026-11-09 |
| `window-wide` | Home 6 (≥ 768 px); Story 1 hero (≥ 768 px) | 16:10. The shopfront at night, seen from the pavement. A painted timber frame holds one large pane with VERRE silvered on its inside face. Behind it is the lit room: the counter, four glasses (01, 08, 13, 18), two candles and two pendants | Blender: `--scene window --variant wide --res 1920x1200 --samples 64` | **Rendered** (636 s); looked at 2026-11-09. The right third is quiet stone facade, for the Story h1 |
| `window-tall` | (was: Home 6 and Story 1 under 768 px; Visit 2) | 2:3, its own camera (30 mm), the same subject | Blender: `--scene window --variant tall --res 1440x2160 --samples 64` | **Deferred, not rendered.** Killed twice (exit 137), then its Blender time went to the other sites. The pages use `window-wide` at its own 16:10 ratio (no crop); Story's phone h1 sits under the image (contracts/story.md 01). About 10 min of locked Blender time if wanted later |
| `counter-edge` | Story 3, "A cutting table, under glass" (7-column split) | 16:10 and 2:3. The counter's front edge, close and level: 19 mm of float glass overhangs the oak by 2 cm, and its face shows green through the slab's 0.68 m depth. Glass 13 (Gamay) stands near the edge, with candles behind it. It makes the Story copy ("the green is the iron in the glass") visible in the picture | Blender: `--scene edge` (added 2026-11-09), wide 1920×1200 and tall 1440×2160, 64 samples | **Cancelled before any render** (Blender time reassigned, 2026-11-09). The scene stays in `verre.py`, untested. Story 3 uses the `counter-wide` crop; the copy is unchanged (it tells a visitor where to look in the room, not in the picture) |
| `seq-flight` | (was: Home 3 as a 60-frame sequence) | Six glasses of the list in a row along the counter: 01, 06, 08, 10, 13, 18 at x = −0.60 + 0.24 k m, each backlit by a candle in a smoked tumbler at wine height. The camera dollies level: x = −0.66 + 1.32 e m, e = ½ − ½ cos(π u), u = frame ÷ 59 | Blender: `--scene flight --seq --frames 60`; wide 1600×1000 and tall 720×1080, 20 samples | **Stopped; no frames ship** (direction change: live 3D). Rendered before the stop: wide frames 0–30, tall frames 0–54, in `assets/raw/` only. Only frame 30 is used (the posters) |
| `flight-poster` | Home 3: the still before the live canvas, and the whole signature under reduced motion, Save-Data, no WebGL2 or no JS | Frame 30 (u = 30/59 = 0.508, camera at x = 0.018 m): glasses 08 (amber) and 10 (copper rosé) in the middle, with their candles; the bottle wall soft behind. Wide 1600×1000 and tall 720×1080 | `seq-flight` `f_0030.png` → `bin/deos images optimize` | **Done**, looked at 2026-11-09: `site/img/flight-poster-wide-{640…1600}` (1600 w: AVIF 20.8 KB, WebP 35.1 KB) and `flight-poster-tall-{640,720}` (720 w: AVIF 14.8 KB, WebP 25.1 KB) |
| `flight-backdrop` | Home 3: the plane behind the live glasses | 2:1. The flight's back wall and its two shelves of bottles, out of focus, lit by the candles and the pendant; **no glasses, counter, candles or pendant in the picture** (the live scene draws them in front, where their parallax is right: baked flames would slide against the live glasses as the camera moves). Seen from the middle of the path at the wide camera's distance and height; the lens (18.87 mm) and aperture (f/0.73) give the plate the same blur on the bottles' plane as 50 mm at f/2. The plate is 4.22 × 2.11 m on the bottles' plane (y = 1.43 m in Blender), which keeps every camera position on the path inside it, for any landscape viewport (wide camera) and any portrait one (tall camera) | Blender: `--scene backdrop --res 2048x1024 --samples 36` (`verre.py` `scene_backdrop`, `backdrop_plate`, `backdrop_camera`) | **Done**, looked at 2026-11-09: `site/img/flight-backdrop-{640…2048}` (2048 w: AVIF 15.0 KB, WebP 28.9 KB; budget 150 KB) |
| `flight-scene` | Home 3: the numbers of the live scene | JSON: the glass and wine lathe profiles, 12 cl depth, counter, the six glasses, candles and tumblers, lights, both cameras and the path, the poster frame, the backdrop plane, the six wines' `sigma_per_m` and `candle_through_12cl`, the grade | generative: `assets/generative/flight_scene.py` reads `verre.py`'s constants and pure functions (no retyping) and `facts.json` → `site/data/flight-scene.json` | **Done** |
| `spectrum` | Home 4; List 1; Story 4 | 18 equal swatches, palest to darkest: 60 mm of each wine against white light, from the same absorption coefficients the renders use | generative: `assets/generative/spectrum.py` → `assets/out/spectrum.svg` | **Done**; each swatch has a `<title>` |
| `glass-section` | List 3, "Our glass, measured" | The section of the house glass: outer and inner profiles, the 6 cl and 12 cl pour lines with labels, the height, bowl and rim. The 12 cl fill is wine 10. Strokes use `currentColor`, ivory by default | generative: `assets/generative/glass_section.py` → `assets/out/glass-section.svg` | **Done**; looked in `concepts/shots/specimen` |
| `favicon` | every page (`<link rel="icon" type="image/svg+xml">`) | 32×32: the house glass in silhouette, ivory on the room colour, with the 12 cl pour in wine 10. Checked at 16, 32, 128 and 512 px | generative: `assets/generative/favicon.py` → `assets/out/favicon.svg` | **Done** |
| fonts | every page | Bodoni Moda (roman and italic, `standard` variable: wght and opsz) and Commissioner (`standard` variable) WOFF2, latin subset | `npm pack @fontsource-variable/bodoni-moda@5.3.0` and `@fontsource-variable/commissioner@5.3.0`; OFL-1.1 (from each `package.json`) | **Done**: `concepts/fonts/` with `LICENSE-*.txt`; copied into `site/fonts/` at build |

### Alt text (the ledger's `alt` field; the design-engineer copies it verbatim)
- `counter-wide`, `counter-tall`: "Three glasses of wine on a glass-topped counter at night: a pale white in focus, a copper rosé and a dark red behind it, each lit from behind by a candle."
- `window-wide`, `window-tall`: "A shopfront at night with the word VERRE in silvered letters on the window, and a candlelit counter with glasses of wine inside." (Checked against the render before encoding.)
- The live canvas: `aria-hidden="true"`. `flight-poster` alt (it shows frame 30, two glasses, checked against the render): "Two glasses from the middle of the list on the counter at night, an amber white and a copper rosé, each lit from behind by a candle in a smoked glass."
- `flight-backdrop`: none (a texture inside the `aria-hidden` canvas).
- `spectrum`: `role="img"`, `aria-label`: "The colours of the eighteen wines on the list, from nearly clear to dark red."
- `glass-section`: its `aria-label`, generated from the facts: "Section of the house glass: 206 mm tall, bowl 84 mm across, rim 63 mm. A 6 cl taste fills it 25 mm deep, a 12 cl glass 37 mm."

### Numbers the copy quotes, and where they come from (`assets/facts.json`)
| Copy | Value | Field |
|---|---|---|
| glass height, bowl, rim | 206 mm, 84 mm, 63 mm | `glass.height_mm` 206.0, `bowl_max_diameter_mm` 84.0, `rim_diameter_mm` 63.2 |
| pour depths | 6 cl: 25 mm; 12 cl: 37 mm | `fill_6cl_mm` 24.5 (rounded half up), `fill_12cl_mm` 37.4 |
| brim volume | 460 ml | `brim_volume_ml` 460.2 |
| wine across a 12 cl glass | 71 mm | `path_12cl_mm` 71.1 |
| candle, pendant | 1 850 K, 2 700 K | `light.candle_K`, `light.pendant_K` |
| "% of the candle comes through" | 93, 79, 68, 64, 37, 8 | `wines[n].candle_through_12cl` for 01, 06, 08, 10, 13, 18 |
| counter slab | 19 mm | `verre.py` `SLAB = 0.019` (used by `counter()`) |

## Render log (wall time on 8 shared CPU cores, `nice -n 10`)
Sources: `assets/raw/render-all.log` and `assets/raw/render-more.log`, and the PNGs' modification times for the sequences. Before 2026-11-09 ~03:40, another site's Blender job shared the CPU and RAM, so the early times are upper bounds. Since then every VERRE Blender call goes through `bin/blender-exclusive` (the machine-wide lock).

| Item | Size × samples | Wall time |
|---|---|---|
| facts.json | — | < 5 s |
| counter-wide | 1920×1200 × 64 | 337 s |
| counter-tall | 1440×2160 × 64 | 465 s |
| window-wide | 1920×1200 × 64 | 636 s |
| window-tall | 1440×2160 × 64 | killed twice (exit 137): after 760 s while another site's Blender ran (swap full), then 4 s after its second start. Deferred |
| seq-wide | 1600×1000 × 20 | frames 0–30 at 98.7 s per frame on average (min 83 s); stopped after frame 30 |
| seq-tall | 720×1080 × 20 | frames 0–54 at about 40 s per frame (min 32 s); no frame was written between 04:21 and 11:00 although the process was alive (cause UNKNOWN). Stopped at the direction change |
| flight-backdrop | 2048×1024 × 36 | 158 s of render (Blender's log: saved at 02:37.9), 186 s with the lock wait |

## Signature: live 3D (no frames; direction change, 2026-11-09)
- **What ships:** the two posters (`flight-poster-*`), the plate (`flight-backdrop-*`) and `site/data/flight-scene.json`. No frame sequence, so no `bin/deos frames encode`.
- **Encode:** one run over every still, so `site/img/images.json` lists them all (each run rewrites it; this one keeps every earlier file name): `bin/deos images optimize sites/verre/design/assets/raw/stills --out sites/verre/site/img --widths 640,720,1080,1440,1600,1920,2048 --quality 88`. The engine emits only widths ≤ the source's, and encodes AVIF at quality − 22 = 66. The default (72, so AVIF 50) showed macro-blocks in the smooth wall gradient of `counter-wide` (compared with the PNG on a 1100×700 crop, 2026-11-09); at 88 they are gone.
- **Budgets** (INTERACTIONS): posters ≤ 200 KB each, the plate ≤ 150 KB. Measured: the largest poster file is 35.1 KB, and the plate at 2048 w is 15.0 KB (AVIF) or 28.9 KB (WebP).
- **The plate and the live camera:** `flight-scene.json` gives the plane's centre and size in three.js axes, the camera the plate was rendered from, and the wide and tall flight cameras (lens, 36 mm gauge on the larger side, height, distance, shift, path). Show the plate unlit (`MeshBasicMaterial`, `toneMapped: false`): the AgX grade, white balance and exposure are baked in.
- **Regenerate** after any change to `verre.py` or `facts.json`: `python3 assets/generative/flight_scene.py --out ../site/data/flight-scene.json` (run from `design/`), and re-render the plate if the room, the camera or the plate maths changed.
- **Edge colour** (measured before the change, kept for the record): the wide frames' outer 2% is about oklch(0.21 0.048 47) against `--color-surface-deep` at oklch(0.13 0.02 50). It no longer matters: the poster and the live canvas fill the stage.
- **Raw renders** stay in `assets/raw/` (gitignored, reproducible from the scripts).
