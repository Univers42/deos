---
title: Sun study — a site as an architect's white model, lit by the real sun of one day, driven by scroll
id: recipes/sun-study
brand_fit: [architecture and landscape practices, urbanism, real estate with a real site and orientation, daylight/solar engineering, any story where "the light is true" is the claim]
avoid_when: [there is no real geometry (never invent a building), the site's latitude or orientation is unknown, a fixed camera path told by path-traced frames is enough (blender-turntable + scroll-sequence), photorealism is the point (a white model reads as a study, not a render), the page already has a 3D scene (one per page)]
deps: ["three@0.187.0 (MIT): WebGLRenderer, EdgesGeometry, InstancedMesh, three/examples/jsm/utils/BufferGeometryUtils.js mergeGeometries", "Blender 5.2.2 (local) for the export (export_model.py pattern)", "playwright (repo root) + Chromium SwiftShader for posters.mjs"]
perf_budget: "First load: the morning still only. Deferred: three.js (tree-shaken) + scene module + model JSON (Atelier North: 11.6 KB, 39 boxes, 2 planes, 97 trees, 3 boulders). The ≤ 200 KB gzip total in Atelier North's INTERACTIONS.md is UNVERIFIED (not measured). DPR ≤ 1.5 desktop / 1.25 phones; shadow map 2048² / 1024²; trees in one instanced draw call; the rAF loop stops once every damped value settles (0 frames idle by construction; not measured with a trace: UNVERIFIED). Stills: 18–25 KB each at 1600 w (AVIF/WebP, measured)."
reduced_motion: "The triptych: three stills (morning, noon, dusk) of the same white model, each with its caption and readout, laid out by CSS before any JS runs. No pin, no track, no canvas, no three.js or model request. Save-Data, no WebGL2, a failed import/fetch get the same layout through .is-error."
---

# Sun study

The building and its site as an architect's **white model** (white boxes, ink edges, basswood trees, a board-edge
site cut), lit by a directional light whose direction is the **real solar position** for one day at the site's
latitude. Scroll is the clock: progress `u` 0 → 1 runs the sun from just after sunrise to just before sunset, the
sky tints toward dusk, the interior comes on, and the camera arcs slowly around the sun side. Nothing moves by itself.

Source: Atelier North, "One day at Hald" (`sites/atelier-north/src/components/motion/SunStudy.tsx`,
`sun-study/scene.ts`, `src/lib/sun.ts`, `src/lib/sunstudy.ts`, `design/assets/blender/scenes.py`,
`design/assets/sun-study/posters.mjs`), 2026-11-09.

| File | What it is |
|---|---|
| `scene.ts` | `createSunStudy(options)`: vanilla three.js scene from the exported JSON. `setProgress(u)`, `snap(u)`, `resize`, `rendered`, `dispose`. |
| `sunstudy.ts` + `.test.ts` | Three-free maths: axes, sun direction, sky/room/warmth rules, camera arc, damping. |
| `sun.ts` + `.test.ts` | Solar geometry for a `SunDay` (latitude, declination, start/end altitude, frames), readout, sun path. |
| `export_model.py` | The Blender pattern: builder wrappers record into a `MODEL` dict; `--export-model` writes the site cut as JSON, no render. |
| `posters.mjs` | Renders the triptych stills from the live scene with Playwright. |
| `demo.html` | Dependency-free: the triptych path, each still drawn in plan from `sun.ts`'s maths. |

## When to use

- The claim is about light: overhangs, orientation, a terrace that gets evening sun, a room that never glares.
- You have the real geometry (a Blender scene, CAD massing) and the real latitude.
- A pre-rendered sequence would do if the camera path were the story; here the **sun** is the story, and live 3D
  lets the light be exact at every scroll position at ~12 KB of geometry instead of MBs of frames.
- White model, not photoreal: it reads as a design study, hides missing materials, and survives software rendering.

## Anatomy

1. **One geometry source.** The Blender script that renders the stills also writes the live model
   (`export_model.py`). Each builder wrapper (`box`, `plane`, the tree placement, `boulder`) appends to `MODEL`
   before its Blender op; `--export-model` exports after `build()` and returns before world/camera/render (~10 s).
   - Seeded RNG only, and never change the order of `rnd` calls: one extra call moves every later tree.
   - JSON stays in Blender axes and metres; the browser converts `(x, y, z) → (x, z, −y)` and box sizes
     `(sx, sy, sz) → (sx, sz, sy)` (`toThree`, tested).
   - Export a rectangular site cut only, drawn live as one board (1.2 m edge) whose top is z = 0. Atelier North's
     ground is flat inside the cut; with terrain, export a height grid (not in the source: UNVERIFIED).
2. **One sun source.** `sun.ts` holds the formulas; the Blender script uses the same constants and writes the sun of
   every frame to JSON; a site test asserts the two agree to 1e-5° (Atelier North: `blender/seq-sun.json`). The
   readout ("sun 33.9° · S"), the captions and the live light all read `sequenceSun` on the same 72-frame time base.
   The hour angle runs linearly, so equal scroll is equal clock time.
3. **The white model.**
   - `MeshStandardMaterial` paper (roughness 0.92) for concrete/limewash, `paper-deep` ground, `rule` board edge,
     paper→lamp 18% for wood, paper→dusk 55% for water, a 32%-opacity glass with no depth write.
   - Ink edges: `EdgesGeometry(geo, 30)` + `LineBasicMaterial` ink at 50% opacity on every non-glass box and the cut;
     30° keeps creases, drops triangle seams.
   - Trees: two stacked cones merged (`mergeGeometries`), one `InstancedMesh` for all of them (97 trees, 1 draw call).
4. **Light.**
   - Sun: `DirectionalLight` placed 150 m from the target along `sunDirection(elevation, azimuth)`; intensity
     `2.6 × (0.55 + 0.45 × min(1, el/12))`; colour white → warm `(1, 0.72, 0.46)` by `sunWarmth` (smoothstep 3°–25°).
   - Shadows: `PCFShadowMap` + `shadow.radius` 3 (2 on phones), map 2048² (1024²), ortho frustum = 0.62 × the cut's
     long side, bias −0.0004, normalBias 0.04. `PCFSoftShadowMap` is deprecated since r186 (warns, falls back).
   - Sky: `HemisphereLight` paper/paper 1.6, tinted toward dusk; background = mix(paper, dusk, `dusk`) then
     mix(·, lamp, `lamp`) from `skyWeights`, so shadows stay pale grey, never mud.
   - Interior: a `PointLight` (lamp, 140 × glow) and the named back wall's emissive (2.2 × glow) follow
     `roomGlow`: 0 until the **evening** sun drops below 14°, 1 at 1°. Same rule as the renders.
5. **Camera.** On a sphere around the target, azimuth from north: 160° → 200° (SSE → SSW), 50° → 40° elevation,
   125 → 105 m, smootherstep in `u`; phones step back 1.3× and use fov 38 (desktop 30). A bird's-eye: low and close,
   12–28 m trees dwarf a 4.2 m roof and hide the shadows.
6. **Framing clear of text.** `camera.setViewOffset(w, h, dx, dy, w, h)`: desktop `dx = −0.1w, dy = −0.08h` (model
   right of centre and low, clear of a caption plate top-left); phones `dy = 0.16h` (model in the top 60%, plate
   below). The offset shifts the frame without changing the projection.
7. **On demand.** `setProgress(u)` requests one rAF; each frame damps `u`, azimuth, elevation, distance (λ 5,
   `dt` capped at 0.1 s so an idle gap never jumps) and re-requests only while `|Δu| ≥ 1e-4` or a camera value
   is ≥ 1e-3 off. Settled = no rAF, no draw.
8. **Gate and fallback** (`SunStudy.tsx` pattern, from three-hero):
   - reduced motion: return before anything; CSS (`@media (prefers-reduced-motion: reduce)`) already lays out the
     triptych, captions in flow, the dusk readout;
   - Save-Data, no WebGL2, a failed `import()` or model `fetch` (non-2xx throws): add `.is-error`, which CSS maps to
     the same triptych;
   - otherwise an `IntersectionObserver` (`rootMargin: '100% 0px'`) loads the scene module and the JSON in parallel
     within one viewport, then `snap(progress())` so a mid-page load starts in place;
   - `onReady` (after the first rendered frame) adds `.is-ready`: the canvas crossfades over the morning still.
9. **Scroll.** One passive listener, rAF-throttled: `u = −rect.top / (rect.height − stage.offsetHeight)`; it writes
   `--seq-progress`, toggles `data-active` on captions by `data-seq-from/to`, updates the readout only when its text
   changes, and calls `setProgress(u)`. No React state per frame. `ResizeObserver` → `resize`.
10. **Tokens.** three's `Color` does not parse `oklch()`; resolve each token through a 1 px 2D canvas
    (`fillStyle` → `getImageData`) to sRGB hex before `createSunStudy` (`tokenColors()` in SunStudy.tsx).
11. **Posters from the live scene** (`posters.mjs`): Chromium with `--use-angle=swiftshader
    --enable-unsafe-swiftshader`, DPR 1, hide the caption plate, progress line and dev overlay, wait for `.is-ready`,
    scroll to `u` ∈ {0, noon, 1}, wait 3 s (λ 5 settles well inside), screenshot the canvas; then
    `bin/deos images optimize <raw> --out <site>/public/img --widths 640,1080,1600`. The still under the canvas is
    then the canvas's own first frame: no pop on crossfade.

## Integration

```bash
# in the SITE, never in the DEOS repo
npm i three@0.187.0 && npm i -D @types/three@0.187.0
blender -b --factory-startup --python-exit-code 1 -P scenes.py -- --scene site --export-model --out ../../public/models/site.json
node --test src/lib/sun.test.ts src/lib/sunstudy.test.ts       # plus your seq-sun.json agreement test
node <recipe>/posters.mjs http://localhost:3000/ design/assets/raw/sunstudy section.seq 1600x1056
bin/deos images optimize design/assets/raw/sunstudy --out public/img --widths 640,1080,1600
```

Copy `scene.ts`, `sunstudy.ts`, `sun.ts` into the site (`@/lib`, `components/motion/sun-study/`). The section markup
is the scroll-sequence recipe's (`[data-seq]`, `[data-seq-stage]`, `[data-seq-from/to]` captions, `.is-error`,
`.is-ready`), with a `<canvas data-seq-canvas aria-hidden="true">` over `.seq__stills`. The stills are rendered on
the server and passed in as children, so the image manifest stays out of the client bundle.

```ts
const [{ createSunStudy }, model] = await Promise.all([import('./sun-study/scene'), fetch('/models/site.json').then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })]);
const study = createSunStudy({ canvas, model, colors: tokenColors(), compact: matchMedia('(max-aspect-ratio: 4/5), (max-width: 767px)').matches, day: SITE_DAY, onReady: () => section.classList.add('is-ready') });
study.resize(canvas.clientWidth, canvas.clientHeight);
study.snap(progress());
```

## Tuning knobs

| Knob | Default | Notes |
|---|---|---|
| `day` | equinox, 56.1° N, 6° → 1°, 72 frames | Equinox: sunrise due E, sunset due W, noon at mid-track. Solstices skew noon off-centre: re-key the captions. |
| `CAMERA_FROM/TO` | 160°/50°/125 m → 200°/40°/105 m | Stay on the sun side (south, northern hemisphere) so lit faces show; scale distance to the cut. |
| `target` | Blender (0, −4, 1) | Between the building and what its shadow falls on (Atelier North: roof and pool). |
| `setViewOffset` dx, dy | −0.1w, −0.08h / 0, 0.16h | Measure against the caption plate at every viewport; the model never sits behind text. |
| damping λ | 5 | 4–7. Lower drifts after the scroll stops; higher shows wheel steps. |
| DPR | 1.5 / 1.25 | Shadow-mapped scenes are fill-bound; do not raise on phones. |
| shadow map, radius | 2048², 3 / 1024², 2 | Frustum = 0.62 × cut; a bigger cut needs a bigger map or blurrier shadows. |
| `EdgesGeometry` threshold | 30° | Lower draws bevel seams; higher drops real creases. |
| edge opacity | 0.5 | The drawing sits over the light; 1.0 turns the model into a wireframe. |
| `roomGlow` | evening, 14° → 1° | Use the renders' own rule so stills and live agree. |

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| Live trees stand in other places than in the renders | RNG call order changed in a builder | Record after the existing draws; never add `rnd` calls (`export_model.py` docstring) |
| Building rotated or mirrored, shadows on the wrong side | Blender z-up passed straight to three | `toThree`: (x, y, z) → (x, z, −y); sizes (sx, sz, sy) (tested) |
| Readout says noon, live shadows are not due north | Two copies of the solar maths | One `sun.ts`; Blender writes per-frame sun JSON; a test compares to 1e-5° |
| Console warning about `PCFSoftShadowMap` | Deprecated since three r186 | `PCFShadowMap` + `shadow.radius` |
| All colours black or default | `oklch()` token passed to `Color` | Resolve through a 2D canvas to sRGB hex first |
| Shadows mud-black, model looks dirty | No sky fill | `HemisphereLight` tinted with the sky (built in) |
| Dense aliased "wireframe" look | Edges threshold too low or opacity 1 | 30°, 0.5 |
| Fan spins / battery drains while reading | Continuous rAF | Settle check stops the loop (built in) |
| Sun jumps on the first scroll after idle | `dt` spans the idle gap | Cap 0.1 s; reset `last` when settled (built in) |
| Model sits under the caption plate | Centred framing | `setViewOffset` per layout (built in); check at 5 viewports |
| Pop when the canvas fades in | Poster from another camera or renderer | `posters.mjs` from the live scene, `snap(u)` on mount |
| "Noon" still is not noon (33.8° instead of 33.9° at 56.1° N) | `u = 0.5` is 1.5 frames past the readout's noon | Pass the highest-sun `u` as `posters.mjs`'s 5th argument (34/71 here; `demo.html` computes it). Atelier North's original shoots 0.5 |
| Blank canvas after a GPU reset | `webglcontextlost` not handled in the source | Add a listener → `dispose()` + `.is-error` (VERRE's flight-3d.js does; UNVERIFIED here) |

## Critic checks

- [ ] At the noon caption the column/roof shadows point away from the sun's azimuth (due north at an equinox in the
      northern hemisphere); morning shadows fall west, evening east. `rubric: imagery, color_light`
- [ ] The readout, the caption in view and the light agree at three scroll positions. `rubric: message_ia`
- [ ] The model never sits behind the caption plate at 390, 768, 1024, 1440, 1920 px. `rubric: composition, responsive`
- [ ] Edges read as a drawing (thin, ~50% ink), not a wireframe; shadows are grey, not black. `rubric: art_direction`
- [ ] Reduced motion: no canvas, no three.js/JSON request, three stills with all captions visible. `rubric: accessibility`
- [ ] Idle 2 s after scrolling: no frames (Performance panel). `rubric: performance`
- [ ] The still under the canvas matches its first frame (no pop on crossfade). `rubric: runtime_health`

## Verification

- **Tests (run 2026-11-09):** `node --test sun.test.ts sunstudy.test.ts` in this folder: 9 pass, 0 fail (noon
  shadow due north ±0.5°, 6° E → 1° W, room glow rule, camera south of the target at 125 m, damping frame-rate
  independent, a June day at 40° N). These are not run by `npm test` (it globs `scripts/test/` only).
- **demo.html:** Chromium headless at 1440×900, 390×844 and 1440×900 reduced motion: 0 console errors, 0 requests
  off the local server, `scrollWidth` = viewport width, readouts "sun 6.0° · E / 33.9° · S / 1.0° · W". Screenshot
  reviewed: morning shadows west, noon north, dusk east.
- **scene.ts:** adapted from code running on the Atelier North site. Not executed in this folder (three is not
  installed in DEOS); the adaptation (options for target, room light, glow wall, day, camera arc) is not type-checked
  or run: UNVERIFIED.
- **Measured on Atelier North (files on disk):** `hald.json` 11.6 KB; stills 18–25 KB at 1600 w AVIF/WebP.
- **Not measured (UNVERIFIED):** the 3D chunk gzip size, 0 draws idle in a trace, long tasks while scrolling, phone
  GPU frame times, `posters.mjs` in this adapted form (the site's original produced the stills).
- **Spec drift on the source site:** Atelier North's INTERACTIONS.md specifies a 165° → 195°, 32° → 24°, 78 → 66 m
  camera and an ink sun-path arc over the model; the code uses 160° → 200°, 50° → 40°, 125 → 105 m and draws no arc.
  This recipe documents the code. `sunPath()` in `sun.ts` is ready for the arc if a site wants it.
