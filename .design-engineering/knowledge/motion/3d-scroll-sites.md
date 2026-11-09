---
title: 3D scroll sites — choosing the 3D technique, building it from one source of truth, and verifying it
id: motion/3d-scroll-sites
load_when: live 3D, three.js, React Three Fiber, scroll film, camera keyframes, white model, sun study, Blender export, glTF, transmission, glass or liquid, setViewOffset, "the object passes behind the text", WebGL fallback, 3D performance, vendoring three.js
rubric: [art_direction, imagery, interaction, composition, performance, runtime_health, accessibility, responsive]
sources: [sites/riser (src/lib/film.ts + film.test.ts, src/lib/camera.ts, src/components/motion/RiserCanvas.tsx, design/INTERACTIONS.md § The scroll film), sites/atelier-north (src/components/motion/sun-study/scene.ts, SunStudy.tsx, src/lib/sun.ts + sunstudy.ts + tests, design/assets/blender/scenes.py export_model, design/assets/sun-study/posters.mjs, design/notes/3d-process.md), sites/verre (site/motion/flight-3d.js, tools/vendor-three.mjs, design/INTERACTIONS.md § Home 3), sites/riser/node_modules/three 0.187.0 (build/ listing; src/renderers/webgl/WebGLShadowMap.js:99-101; src/math/Color.js:313,348), recipes three-hero, scroll-film, sun-study, light-through-liquid, all read 2026-11-09]
---
# 3D scroll sites

## Why it matters
On 2026-11-09 three demo sites went live-3D with three different answers: Riser (a product film, R3F), Atelier North
(a white model under the real sun, vanilla three.js) and VERRE (Beer–Lambert wine in glasses, three.js vendored into
a static site). What they share is the method: **one source of truth for every render and every live vertex**, a
camera that is a pure function of scroll, framing that never puts the object behind the words, rendering only while
something settles, and a still for everyone the gate turns away. What differs is the decision below. Pair this with
`motion/scroll-and-3d.md` (whether to use 3D at all).

## Principles
1. **The camera tells the story; the object never performs.** No idle spin, float, bounce, orbit controls or wheel zoom. Things move only because the visitor scrolled (Riser, Atelier North, VERRE INTERACTIONS).
2. **One source of truth.** The Blender stills and the live scene read the same numbers: a GLB + manifest (Riser), a JSON export of the Blender scene (Atelier North), a scene JSON written by the render's generator (VERRE). Never retype a dimension.
3. **Maths outside three.js, unit-tested.** Camera framing, sun position, Beer–Lambert colour live in plain modules (`film.ts`, `sunstudy.ts`, `beer-lambert.js`) that `node --test` runs without a GPU.
4. **The still path is the design, not an error page.** Reduced motion, Save-Data, no WebGL2, a WebGL error or context loss, and "not ready yet" all get the same designed stills with every caption visible.
5. **Render on demand.** A frame only while a damped value is outside its epsilon; 0 draw calls when the visitor stops.

## Decisions & defaults

### Which technique (decide in this order)
| The story needs… | Use | Why | Reference |
|---|---|---|---|
| One fixed path (a turn, an explode) with path-traced light, no choice by the visitor | Blender frame sequence | Cycles quality, no WebGL, works everywhere; costs MBs of frames | `blender-turntable` → `scroll-sequence` |
| An abstract or terrain motif with no photographable subject | Generated frames or a live token-bound shader | Seeded, brand-bound; render to frames when it must be identical everywhere | `scenery-*` → `frames render` |
| Several beats on one real object, or the visitor must turn / configure it | Live 3D (R3F) with a scroll film | One continuous shot across chapters; frames cannot follow drag or material swaps | `three-hero` + `scroll-film` (Riser) |
| A building or site whose argument is light, time of day, shadow | White model + real sun (vanilla three.js) | The physics is the content: shadows must be true at every scroll position; a white model reads as architecture, not as a game | `sun-study` (Atelier North) |
| Colour that is a physical property (liquid, glass) | Live transmission with Beer–Lambert | The order "pale to dark" is computed from σ, not painted | `light-through-liquid` (VERRE) |
| None of the above | No 3D | `motion/scroll-and-3d.md`, principle 3 | — |

Rules that flip the choice:
- No real model and no real data → no live 3D. Never fake a product.
- Static site with no bundler → vanilla three.js vendored (VERRE); a Next app → R3F (Riser) or vanilla in a client island (Atelier North; ~250 lines, no React per frame).
- White model when the content is geometry and light (architecture, urbanism); textured PBR when the content is material (steel, walnut, glass).

### The end-to-end process
1. **Write the film as a table** in INTERACTIONS.md before code: chapter, track height, text column, keyframe at its end (azimuth · elevation · radius · target · frame offset, desktop and phone), what else moves, its still.
2. **Export the geometry once.** Blender script → GLB (+ a manifest of measured numbers) or `--export-model` JSON: wrappers (`box()`, `plane()`, `tree()`) append to a `MODEL` dict as the scene builds, and the flag writes the dict instead of rendering (Atelier North: 11.6 KB, ~10 s, 39 boxes, 97 trees). Keep the RNG call order unchanged or placement drifts from the renders.
3. **Convert axes in one function.** Blender (x E, y N, z up) → three.js (x E, y up, z S): `(x, y, z) → (x, z, −y)`; box sizes `(sx, sy, sz) → (sx, sz, sy)` (`toThree`, tested).
4. **Same lens both sides.** Riser's `fitDistance = radius / sin(atan(tan_short × fill))` is used by the Blender camera and the live one; VERRE sets `filmGauge` + `setFocalLength` from the Blender sensor and lens and maps Blender's lens shift to `setViewOffset`. The first live frame must land on the poster.
5. **Posters and fallbacks from the same scene.** Blender stills (Riser, VERRE) or screenshots of the live scene itself (Atelier North `posters.mjs`: Playwright, SwiftShader, hide overlays, scroll to `u`, wait 3 s for damping, screenshot the canvas → `bin/deos images optimize`). Shoot "noon" at the computed maximum, not at u = 0.5 (Atelier North's 0.5 is 1.5 frames past noon: 33.8° vs 33.9°).
6. **Gate and mount** (three-hero): reduced motion, Save-Data, WebGL2 probe → stills; else lazy-load within 0.5–1.5 viewports (IO). Crossfade over the poster after the first frame with the model; switch chapters to film layout only then.
7. **Verify** (below), then capture with `bin/deos capture`.

### Camera choreography
- The pose is a **function of scroll progress**, never a triggered timeline: scrolling back plays it in reverse (Riser `filmPose`, tested).
- Chapter progress `p = (line − top) / height` from `getBoundingClientRect()`, `line` = the stage's middle; one passive listener.
- Between keyframes: smootherstep `t³(6t² − 15t + 10)` so every move starts and ends at rest. A chapter may finish its move early (`until: 0.35`) and hold, so its words arrive with the object already in place (Riser's handle half: swing in 0–0.5, hold).
- Then damp drawn values toward the target: λ 4–5 for the camera (Riser 5, Atelier North 5, VERRE 4), cap `dt` at 0.1 s (VERRE caps at 0.5 s; slower frames catch up instead of crawling).
- A first keyframe that holds for ~40% of the hero while its h1 is read; viewer controls (drag, explode) work only there.
- The camera arc for a site study stays on the sunny side (Atelier North: 160° → 200°, 50° → 40°, 125 → 105 m), high enough that trees do not hide the shadows.

### Framing clear of the text
- Use `camera.setViewOffset(fullW, fullH, x, y, w, h)` to place the subject, never a wider fov or an off-centre `lookAt` (both distort the proportions the stills promise). It shifts the frame, not the projection, so a slide is exact in px.
- Riser renders a square frame of the hero's side centred at `(ox·w, oy·h)`; `besideText` slides it away from the chapter's text column, then pulls the camera back only if it still overlaps, never closer than specified, testing every third mesh vertex (bounding-box corners overstate lathed parts up to √2). Gap 24 px.
- Atelier North offsets the whole frame: desktop `dx = −0.1 w, dy = −0.08 h` (clear of the caption plate top-left), phones `dy = 0.16 h` (model in the top 60%) and the camera 1.3× further back.
- Phones: the object lives in the top band; the text scrolls over an opaque panel below (no blur).

### Budgets (as built; UNVERIFIED where marked)
| Item | Riser | Atelier North | VERRE |
|---|---|---|---|
| DPR | `[1, 1.5]` (transmission) | 1.5 desktop / 1.25 phone | 1.5 / 1.25 |
| Second pass | `transmissionResolutionScale` 0.75 on coarse pointers | none | transmission 1 / 0.5 on phones |
| Shadows | ContactShadows (blur 2.4, opacity 0.6) | 2048² desktop / 1024² phone, `shadow.radius` 3 / 2 | none (baked plate) |
| Instancing | — | ~97 spruces in 1 `InstancedMesh` (2 cones merged) | lathe geometry shared by 6 glasses |
| Idle | 0 draws once within 1e-4 / 1e-6 | rAF stops when settled (1e-4 u, 1e-3 camera) | stops 1.5 s after the last scroll (flames), paused off-screen (IO) |
| Weight | three-hero's 291 KB gzip chunk + 0.65 MB GLB + 72 KB HDRI | three + module + 11.6 KB JSON; ≤ 200 KB gzip target UNVERIFIED | 102.9 + 87.5 KB gzip (core + module, measured) |
No post-processing on any of the three. No `PerformanceMonitor` with an on-demand loop (it reads idle as low fps).

### three.js r186+ gotchas (seen 2026-11-09, three 0.187.0)
- `PCFSoftShadowMap` was removed: `WebGLShadowMap` warns "PCFSoftShadowMap has been removed. Using PCFShadowMap instead." (`src/renderers/webgl/WebGLShadowMap.js:99-101`). Use `PCFShadowMap` and soften with `light.shadow.radius` (Atelier North: 3 desktop, 2 phones).
- `Color.setStyle` parses hex, `rgb()` and `hsl()` only (`src/math/Color.js:313,348`): an oklch token silently gives a wrong colour. Resolve tokens through a 1 px 2D canvas (`fillStyle = token; getImageData`) → `setRGB(r/255, g/255, b/255, SRGBColorSpace)`.
- three 0.187 ships **no minified build**: `build/` has `three.core.js` (1.4 MB), `three.module.js` (644 KB), `three.cjs`, `three.tsl.js`, `three.webgpu*.js`. For a static site, minify core + module with the terser Next ships precompiled (`next/dist/compiled/terser`; no new install), rewrite `./three.core.js` → `./three.core.min.js` in the module and fail the script if the rewrite did not happen, pin the version, copy the LICENSE (VERRE `tools/vendor-three.mjs`).
- Beer–Lambert in `MeshPhysicalMaterial`: three applies `attenuationColor^(thickness ÷ attenuationDistance)`. State the colour **at the pour's path**: `attenuationColor = exp(−σ·path)`, `attenuationDistance = path`, `thickness = path`. Stating `exp(−σ)` at 1 m lost precision (6-decimal JSON and a 1e-6 floor cap every channel above σ ≈ 13.8 /m; VERRE's darkest wine came out neutral grey until fixed on 2026-11-09).
- R3F resets the default camera's aspect on resize unless it is flagged `manual = true` (Riser comment, R3F `events-e51d7528.esm.js:564`); set it when you own `setViewOffset`.
- A `Color` scene background is a clear colour, not tone-mapped: use it for "canvas edge invisible on the page colour", and make it opaque when transmission must see the page behind the glass (Riser).

## Recipes
Load the one the decision table picked: `.design-engineering/recipes/scroll-film/`, `sun-study/`,
`light-through-liquid/`, `three-hero/`, `blender-turntable/`. Each carries the maths module and its tests, the scene
code, and a `demo.html` of the still path (DEOS installs no three.js, so live scenes are verified on the sites).

## How to VERIFY 3D (QA and critic)
1. **Unit tests first** for the maths: reversible film, keyframes reached, noon shadow due north ±0.5°, renders and site agree on the sun to 1e-5°, transmittance percentages match the copy.
2. **Screenshots at several scroll positions**, not just the fold: the end of every chapter (or u = 0, the computed noon, 1) at 1440, 1280 and 390 wide. Wait for damping to settle (Atelier North waits 3 s) before each shot.
3. **Object vs text overlap**: project the object's points (or read the canvas's non-background pixels) and compare with the text column's `getBoundingClientRect()`; 0 px overlap inside the stage height.
4. **Poster vs first live frame**: capture both at progress 0 and diff; a visible jump is a finding.
5. **Performance trace** while scrolling the whole film: no long task over 50 ms (Riser and Atelier North target); then 2 s idle with 0 frames rendered. Not yet traced on any of the three sites: UNVERIFIED.
6. **Fallbacks**: reduced motion (no canvas, no 3D request), WebGL2 disabled, a 404 model or JSON (→ stills, `.is-error`), context loss (VERRE handles `webglcontextlost`; Atelier North does not: UNVERIFIED there).
7. **Headless caveat**: Playwright's Chromium renders WebGL through SwiftShader (`--use-angle=swiftshader --enable-unsafe-swiftshader`). Colours and shadows are right; frame times are CPU-bound and say nothing about real GPUs, and slow frames stretch damping (cap `dt`, or the idle check fails). Measure performance on a real browser and device.
8. **Console**: 0 errors and 0 warnings from three (the PCFSoft warning is a regression).

## Failure modes → fixes
| Symptom | Cause | Fix |
|---|---|---|
| The object slides behind the words at some widths | Offsets tuned at one viewport | Recompute framing from the text column rects on resize (`besideText`) |
| Live frame "pops" over the poster | Different lens or framing | Same `fitDistance`/lens in Blender and three.js; K0 = poster framing |
| Shadows point the wrong way | Axis swap or azimuth convention | One `toThree`; azimuth from north clockwise; test the noon shadow |
| Trees or parts not where the render has them | RNG call order changed in the Blender script | Record in the wrappers; never reorder random calls |
| Colours off or black | oklch token parsed by `Color` | 2D-canvas conversion |
| Wine/glass grey or uniform | Beer–Lambert stated at 1 m, rounded | Colour at the pour's path, `attenuationDistance = path` |
| Fan spins, battery drains | Continuous rAF | On demand; stop when settled; pause off-screen |
| A second, unminified three downloads | Module still imports `./three.core.js` | Rewrite and check in the vendor script |
| Section empty when WebGL fails | Film layout before Ready, or no listener for errors | Stills until the first frame; `.is-error` on failure and on context loss |

## Critic checks
- [ ] The object never overlaps a text column at any chapter end, desktop and phone (composition).
- [ ] The same scroll position shows the same frame going down and coming back (interaction).
- [ ] The first live frame matches the poster; no jump on the crossfade (imagery).
- [ ] Shadows, light colour and readouts agree with the copy's numbers (noon 33.9° due south; the six percentages) (art_direction).
- [ ] Reduced motion / no WebGL: designed stills with every caption, no canvas, no 3D requests (accessibility).
- [ ] Idle 2 s: 0 frames; scrolling: no long task > 50 ms in a trace from a real browser, not SwiftShader (performance).
- [ ] 0 console errors and warnings, including three's deprecation warnings (runtime_health).
