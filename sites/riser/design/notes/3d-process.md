# Riser — 3D process notes (scroll film)
> Written by the design-engineer while building, for a future `scroll-film` recipe. Facts carry their source; anything not measured says so.

## What was built, in steps
1. **Shared camera math first.** `src/lib/camera.ts` ports riser.py `camera_for()` (fov 30° vertical, `dist = radius / sin(atan(tan_short × fill))`, fill 0.92, elevation 10°, target `turn_axis_center`). A unit test projects model points and compares them with each still's `projections_xy_fraction` (tolerance 0.002 of the frame; 0.004 for ticks). It passes against the 4 posters and brew-150. Do this before any canvas code: it is what makes poster → live seamless.
2. **The film as a pure function.** `src/lib/film.ts`: `keyframes()` (K0–K4 from INTERACTIONS.md) and `film(progress, keys)` → pose, coffee ml, 4 lifts, overlay opacities. Later chapters take over once their progress is > 0, so it is continuous and reversible. It is unit-tested without a browser (`src/lib/film.test.ts`).
3. **Progress from the DOM**, with a passive scroll listener and no library. Each chapter's `getBoundingClientRect()` is read against the stage's middle line, `header + (innerHeight − header)/2`. The coffee track is read against step 04's sticky top. A value change calls `invalidate()`.
4. **Render loop** (`RiserCanvas.tsx` `useFrame`):
   - `MathUtils.damp` the rendered pose toward `film()`;
   - set the camera from az/el/distance and `lookAt`, then `camera.zoom` and `camera.setViewOffset(side, side, side/2 − ox·w, side/2 − oy·h, w, h)`;
   - project the overlays and write CSS custom properties;
   - call `invalidate()` again only while something is still moving.
5. **Framing beside the words.** `besideText()` (film.ts) runs once per layout (on resize). It first slides the frame offset away from the chapter's text column, bounded so the keyframe's subject stays in the stage. Only if the object still reaches the column does it pull the camera back (a binary search on the radius). The same function keeps the overlay labels inside the stage.
6. **CSS layout switch after the first frame.** RiserStage adds `.film.is-film` once the canvas has drawn. Until then (no JS, reduced motion, Save-Data, no WebGL2) the page is the static stills layout, with nothing hidden.
7. **Swing windows.** Where the words change sides (02 → 03, glass → handle), padding makes an empty stage while the camera crosses. The outgoing words leave above the header as the swing starts, and the incoming words enter at the bottom as it ends.

## Numbers measured
| What | Value | How |
|---|---|---|
| riser.glb | 654,608 B (15,644 tris per manifest) | `ls -la public/models/riser.glb` |
| HDRI 1k | 73,341 B | `ls -la public/hdri/riser-studio-1k.hdr` |
| Hull points for the framing | 4,534 (every 3rd vertex) | scratch script over the GLB BIN chunk |
| besideText cost | 30 radius iterations × ~4.5k projections per keyframe, once per resize | code; wall time not measured (UNKNOWN) |
| K1 radius at 1440×900, with the readout left of the glass | 0.92 R (barely a close-up) | scratch run of besideText |
| K1 radius at 1440×900, with the readout right of the glass | 0.66 R at ox 0.17 | scratch run of besideText |
| K3 / K4 at 1440×900 | 0.45 R at ox 0.70 / 0.50 R at ox 0.18 (as specified, slid only) | scratch run of besideText |
| Engine motion capture, desktop only, 25 frames | 535 s (Blender rendering alongside, load average ≈ 15) | `bin/deos capture … --motion` |
| Bundle KB, draw calls, frame times | to be measured after the verify run | — |

## What broke, and the fix (failure modes)
- **"Never behind the text" checked by pulling back only.** K1, K3 and K4 decayed to the hero framing, so the film looked static. Fix: slide the frame offset first, bounded by a subject margin, and pull back only as a last resort.
- **AABB corners as the object hull.** A lathed part's box corners sit √2 × r off-axis, which overstated its width. Fix: the real vertices (every 3rd), in world space.
- **Cropped parts counted as overlap.** Fix: only points inside the stage's height count (`0 ≤ y ≤ h`).
- **`parseFloat(token('--spacing-margin'))` was 0**, because the token is a `clamp()`. Fix: a probe element with `inline-size: var(--spacing-margin)`, measured.
- **Text and object overlapped during side changes** (the parts heading came in while the object was still on its side). Fix: the swing windows (step 7).
- **Glass words never on screen with K3.** The words scrolled off as the camera arrived. Fix: K3 is reached by glass p 0.6 and holds. The glass words are sticky, and the half's `padding-block-end` (half the stage) releases them before the handle swing.
- **Part labels on top of each other while the parts sit stacked.** Fix: each moving part's label fades in as it lifts (lift 0.3 → 0.7).
- **Labels and the readout clipped at the stage edge** (labels at the left, the readout off the right edge on a phone). Fix: their measured widths are margins in `besideText`. On desktop the readout sits right of the glass; on phones it stays over the labels.
- **Layout measured before `.is-film`.** Fine in practice: the stage resizes when the class lands, and the effect depends on `size`. If a layout ever keeps the same size, re-run the layout on that class change.
- **Unsettled frames in headless captures.** Software GL draws a few frames per second, and `dt` is capped at 0.1 s per frame, so the damping lags behind a `scrollTo` (seen: 134.6 ml shown at track end, target 150). Waiting longer before the screenshot fixes it. This is a capture artefact, not a device one.
- **Busy timer was instant.** `parseDuration` returns seconds; multiply by 1000 for `setTimeout`.

## Knobs and their final values
- Damping λ: camera 5, turn 7, coffee 9, lifts 6. Epsilons: 1e-4 (angles, offsets), 1e-6 (radius, target), 0.05 ml (coffee).
- `dt` cap 0.1 s (the recipe floor). Keep it: a larger cap makes the first frame after idle jump.
- `STAGE_ZOOM` 1.05: the object spans 0.627 of the poster square, not 0.65 (ART #2).
- Lifts: part *i* over parts p ∈ [0.15 + 0.12 i, 0.45 + 0.12 i]. Swing over p 0 → 0.35. Drain over p 0 → 0.2. Close bottom-first over glass p [0.04·k, 0.13 + 0.04·k].
- K3 reached by glass p 0.6; K4 by handle p 0.5.
- Track heights (desktop film):
  - steps 70svh each, coffee track 140svh;
  - parts 200svh, with a top pad of half the stage + 70svh;
  - glass half 150svh, with a bottom pad of half the stage;
  - handle half 200svh, with a top pad of half the stage + 100svh.
- besideText margins:
  - text gap 24 px;
  - subject margin 2 × `--spacing-margin` (K2–K4);
  - K1 left room = line-label width + 32;
  - readout room = readout width ("150.0 ml") + 24;
  - part-label room = label width + 48.

## How it was verified
- `npm test`: film reversibility, the K1–K4 arrival points, top-first lifts, besideText (clears the column, keeps the subject, pulls back only when sliding can't), and poster parity against the still JSONs.
- A scratch Playwright script (`/tmp`) scrolled to chapter progress points: hero, mid-steps, K1, mid-track, after the track, parts 0.15 / 0.3 / 0.5 / 0.85, glass 0.5 / 1, handle 0.25 / 0.6 / 0.8. It shot 1440×900 and 390×844 frames, which were checked by eye. It is faster than the engine motion capture between iterations.
- `bin/deos capture --motion` and `bin/deos verify --build --motion` for the record.
