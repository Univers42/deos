# atelier-north — Asset plan
> Owner: asset-director (played by claude, delegated by dlesieur, 2026-11-08) · Every asset is recorded in `assets/licences.json` (source, licence, author, attribution).

## Source ladder decision (client photo / stock / Blender render / generative scenery / AI — and why)
- **Choice: Blender renders** (rung 3), generated locally by `assets/blender/scenes.py` (Blender 5.2.2, Cycles CPU).
- **Why:** this is a fictional demonstration brand ([confirmed]), so no client photography exists. The brief mandates math-generated, licence-clean imagery ([confirmed]). Stock would show other architects' real buildings, which is dishonest for a portfolio. AI image generation is not used.
- **Honesty rule:** every image is captioned "Study — …", and the footer states that all buildings are rendered studies.

## Grade & treatment (one look for the whole set)
- **Grade:**
  - AgX view transform, "AgX - Medium High Contrast" look;
  - OpenImageDenoise;
  - no added grain, vignette or LUT.
- **Camera:**
  - always level, with lens shift for framing, so verticals stay vertical;
  - lenses of 18–30 mm on a 36 mm sensor.
- **Light:** low sun (≤ 12°) or blue hour for exteriors; a single slot or skylight for interiors. The live sun study is the only place a high sun appears.

| id | Used in | Subject & framing | Source | Status |
|---|---|---|---|---|
| pavilion-wide | home hero (desktop), Hald project hero | pavilion at blue hour, room lit, pool reflection; level 2-point view from the pool's west end; 1920×1200 | `scenes.py --scene pavilion --variant wide` | rendered 2026-11-08 (213 s) |
| pavilion-tall | home hero (mobile), Hald project hero (mobile) | same, portrait, 22 mm; 1080×1620 | `--variant tall` | rendered (157 s) |
| terraces-wide | Lysø spread, Lysø project hero | terraces stepping into a lake at dusk, lit tower slots; 1920×1200 | `--scene terraces` | rendered (198 s) |
| terraces-tall | Lysø (mobile), work index thumb | portrait; 1080×1620 | `--variant tall` | rendered (125 s) |
| chapel-wide | Saltholm project hero | limewash room, slot and skylight, pews; 1920×1200 | `--scene chapel` | rendered (422 s) |
| chapel-tall | home spread, work index thumb | portrait; 1080×1620 | `--variant tall` | rendering |
| study-wide | home studio section | 35 board-formed concrete boards under raking sun, oak bench; 1920×1200 | `--scene study` | queued |
| study-tall | studio section (mobile) | portrait | `--variant tall` | queued |
| pavilion-detail | Hald spread (home), Hald second image | inside the glass room at dusk, out over the columns and the pool; 1440×1800 | `--variant detail` | round 2 |
| terraces-detail | Lysø second image | low along the terraces toward the lake at dusk; 1440×1800 | `--variant detail` | round 2 |
| chapel-detail | Saltholm second image | from the west wall back to the slot, the blade of sun across the pews; 1440×1800 | `--variant detail` | round 2 |

## Live 3D (replaces the sequence, 2026-11-09)
| id | What | Size | Source |
|---|---|---|---|
| `hald.json` (`public/models/`) | The pavilion's site cut (x −56…56 m, y −32…56 m): 39 boxes, 2 planes, 97 spruces and 3 boulders, the same numbers the renders use | 11.6 KB | `scenes.py --scene pavilion --seq --export-model --out ../../public/models/hald.json` (no render, ~10 s) |
| `sunstudy-{morning,noon,dusk}` | The reduced-motion triptych and the pre-mount poster: frames of the live white model at u = 0, 0.5 and 1 | 1600×1000 (wide) and 720×1080 (tall), AVIF/WebP ≤ 120 KB each | rendered from the live scene in headless Chromium (`design/assets/sun-study/posters.ts`), then `bin/deos images optimize` |

There are no frame sequences on this site any more. The round-1 frames in `public/seq/hald/` are removed when the sun study ships.

**Production:**
1. `design/assets/blender/render-all.sh` (sequential renders; outputs go to `design/assets/raw/`, gitignored, reproducible).
2. `bin/deos images optimize` (AVIF and WebP at 640 / 1080 / 1600 / 1920 w).
3. `scenes.py --export-model` (above) whenever the pavilion scene changes; the posters are rendered after it.
