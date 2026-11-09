# VERRE — live 3D process notes (Home §03 "Pale to dark")
> Raw material for a `light-through-liquid` recipe. Written by the builder (verre-build), 2026-11-09. three.js 0.187.0, vanilla, no addons.
> Code: `site/motion/flight.js` (gate), `site/motion/flight-3d.js` (scene), `site/styles/sequence.css` (still + pin). Data: `site/data/flight-scene.json`. Check scripts: `sites/verre/tools/3d-check/`.

## What I did, in order
1. **Still first.** §03 ships as a still layout: the frame-30 poster and the six captions, each with its readout, in normal flow. `.is-live` (added only after the module loads) switches on the recipe's pin and track CSS (`--seq-frames` 60 × `--seq-px-per-frame` 40 px + 100svh). The canvas fades in over the poster on `.is-ready`, after its first frame.
2. **Gate (`flight.js`, 1.2 KB br).** Requires `data-scene`, no `prefers-reduced-motion`, no Save-Data and WebGL2 **on a GPU**: the renderer string must not match `/swiftshader|llvmpipe|softpipe/i`. Then an IntersectionObserver (`rootMargin: 150% 0px`) and the window `load` event, then `import('./flight-3d.js')`. Any throw removes `.is-live` and adds `.is-error`: the still.
3. **Module.** `import * as THREE from '../vendor/three.module.min.js'` (static import, relative), so three.js arrives only with the dynamically imported module. Fetch the JSON; every scene number comes from it.
4. **Renderer.** AgX tone mapping, `toneMappingExposure = 2 ** grade.exposure`, DPR capped at 1.5 (1.25 on phones), `transmissionResolutionScale = 0.5`. The clear colour is `--seq-bg`, resolved through a 1 px 2D canvas, because three.js can't parse oklch.
5. **White balance like Cycles.** Light colours are divided by `blackbody(white_balance_K)`, a JS port of verre.py's CIE 1931 fit, then max-normalised.
6. **Plate.** The Cycles render of the back wall on a plane at `backdrop.center` and `size`. `MeshBasicMaterial({ map, toneMapped: false })`, because the grade is baked in. AVIF first, WebP on decode failure; the 1080 variant on phones.
7. **Environment.** `PMREMGenerator.fromScene(room, 0.03)`, where the room is **the plate mesh itself** plus a pendant card (×6) and six candle cards (×3). It is used as an `envMap` on glossy materials only; the scene is lit by its point lights.
8. **Counter.** One box (`counter.*`), `oak_rgb_linear`, roughness 0.06, clearcoat 1 (roughness 0.04), `ior = slab_ior`, envMapIntensity 0.3.
9. **Glass.** `LatheGeometry(glass.lathe)`, 72 segments (48 on phones). **Specular-only additive shell** (see "Glass over wine").
10. **Wine.** `LatheGeometry(wine.lathe)`, `MeshPhysicalMaterial` with transmission 1, ior 1.34 (verre.py:448), roughness 0.02, `thickness = wine.path_m`, `attenuationColor = exp(−σ·path)`, `attenuationDistance = path`, `toneMapped: false`.
11. **Pools.** One additive circle per glass on the counter, z + 0.13, scaled 1 × 1.8, tinted candle × exp(−σ·path).
12. **Candles.** A dim wax cylinder; an open smoked tumbler; a flame (MeshBasic sphere stretched to the flame height, colour × 6); a glow sprite plus a mirrored sprite under the slab (opacity 0.35); one `PointLight` (distance 2.5, decay 2). Plus one pendant `PointLight` (distance 4, decay 2).
13. **Camera.** `PerspectiveCamera`, `setFocalLength(lens_mm)` after setting a `filmGauge` that reproduces the poster's cover crop; lens shift via `setViewOffset`. The path is `x = x0 + (x1 − x0)(½ − ½cos πu)`, using the tall camera (`x_start` to `−x_start`) on phones.
14. **Loop.** rAF on demand:
    - `u` from the section rect;
    - damping `current += (target − current)(1 − e^(−4·dt))`, with dt capped at 0.5 s;
    - flicker ±6% from `wobble(scrollY·0.004 + settle·2, seed)`;
    - captions get `data-active` by u-range, and the readout text changes only when the nearest glass changes.

    It draws while moving and for 1.5 s after the last scroll, then stops. An IntersectionObserver pauses it off screen, a ResizeObserver handles size, and `webglcontextlost` returns to the still.
15. **Warm-up.** `if (renderer.extensions.has('KHR_parallel_shader_compile')) await renderer.compileAsync(scene, camera)` before the first frame.

## Numbers measured
- **Transfer, brotli** (`bin/deos serve` sends `content-encoding: br`; Playwright `request.sizes()`):

  | File | Bytes |
  |---|---|
  | three.module.min.js | 82,160 |
  | three.core.min.js | 95,228 |
  | flight-3d.js | 7,003 |
  | readout.js | 703 |
  | flight-scene.json | 2,856 (regenerated without `attenuation_color_linear`) |
  | **Deferred total** | **187,950** (budget ≤ 200 KB) |

  As gzip -6, the four JS files total 199,280.
- **Plate:** 2048 AVIF 15,355 B on desktop, 1080 AVIF 7,564 B on phones (WebP: 29,653 / 13,663). **Posters:** wide-1440 AVIF 19,180 B; tall-720 AVIF 15,156 B.
- **First-load JS on Home** (status, menu, header, flight.js), gzip -6: 3,843 B.
- **Draw calls per frame** (`renderer.info.render.calls`, transmission pass included):

  | | Draw calls | Triangles |
  |---|---|---|
  | 1440×900 | 25–40 | 25k–40k |
  | 390×844 | 26–34 | 17k–20k |

  18 programs, 6 textures. **0 frames drawn** in the 2 s after scrolling stops.
- **Frame times, Intel Iris Xe** (Chromium 158 headless, `--enable-gpu --ignore-gpu-blocklist --use-angle=vulkan`), wheel-scrolling the whole track from the moment the canvas is ready: p50 16.7 ms, p95 16.7–16.8 ms, **0 long tasks**, at both 1440×900 (DPR 1) and 390×844 (DPR 3, canvas at 1.25).
- **A/B at DPR 2** (2160×1129 canvas):

  | Variant | Long tasks |
  |---|---|
  | Full-resolution transmission | 2, up to 65 ms |
  | Half-resolution transmission | 0 |
  | No antialiasing | 0 |

  Antialiasing was kept; half-resolution transmission was taken.
- **SwiftShader** (the default headless renderer): about 1 fps. One `verify` viewport took over 9 min with the scene live, so a full verify would have taken about an hour.
- **Lighthouse** (verify --perf, run `20261109-123804Z-verify`, still layout): mobile 0.99, LCP 2.26 s, CLS 0, TBT 0; desktop 1.0, LCP 0.24 s.

## What broke, and the fix
- **Attenuation in three 0.187.** three computes `attenuationColor ^ (thickness ÷ attenuationDistance)`.
  - The scene file's `attenuation_color_linear = exp(−σ)` is rounded to 6 decimals, so it reads `0` for the dark wines. A `max(c, 1e-6)` floor then caps σ at 13.8 /m, and **No. 01 and No. 18 came out the same brown**.
  - Fix: compute from `sigma_per_m` and state the colour **at the path**: `attenuationColor = exp(−σ·path)`, `attenuationDistance = path`. It is the same Beer–Lambert law, and stays in float range on mediump (`exp(−85)` underflows).
- **Glass over wine.**
  - A transmissive glass shell hides the wine, because transmissive objects are not in the transmission pass.
  - A normal-blended shell at opacity 0.12 *darkens* what is behind it (empty bowl sRGB 48 against the poster's 60).
  - Fix: shell `color: 0` (no diffuse), `blending: AdditiveBlending`, `depthWrite: false`, `side: DoubleSide`, envMap. Only its Fresnel reflection is added on top: bowl 63 against 60, and the edge highlights read as glass.
- **The wine was brighter than the plate it transmits.** The wine went through AgX and exposure; the plate is `toneMapped: false`. Fix: `toneMapped: false` on the wine too, so both use one pipeline.
- **The wine is still lighter than the poster mid-flight (unresolved).** No. 08 at u 0.508 is sRGB 95,31,2 live against 45,10,0 in Cycles.
  - The arithmetic fits: plate × T for the lit wall band just above the counter (101,45,14) gives 93,29,2. three's screen-space refraction offset samples that band, while Cycles refracts the darker counter into the bowl.
  - A uniform `color` 0.5 on the wine was tried and dropped: it turned No. 01 (93% through) grey.
- **Projection didn't match the poster on phones.** three fits `filmGauge` to the *viewport's* larger side; the page shows the 2:3 poster cover-cropped into a 390×459 stage, so the live view came out 1.27× wider.
  - Fix:

    ```
    [fw, fh] = pa ≥ 1 ? [S, S/pa] : [S·pa, S]
    filmH = va ≥ pa ? fw/va : fh
    filmGauge = filmH · max(va, 1)
    setViewOffset(w, h, 0, −shift·S·h/filmH, w, h)
    ```

    Here pa is the poster's aspect (from `naturalWidth/naturalHeight` after `decode()`), va the stage's, and S = `sensor_mm`.
  - Checked: the lens-shift sign, `-shift`, is right.
- **The env map used a flat wall card** about 7× brighter than the real wall. That gave a grey counter and bright glass feet at grazing angles, and the oak picked it up through diffuse IBL. Fix: put the plate itself in the PMREM room.
- **The tumblers looked gold:** white wax, lit by its own candle, showed through a 61%-opaque shell. Fix: wax colour = candle × 0.06, tumbler roughness 0.12, envMapIntensity 0.2.
- **Lights too strong.**
  - At `power_W × 0.05/0.04`, the counter was sRGB 66,25,0 on phones against 6,2,0 in the poster.
  - At × 0.015 for both: 24,4,0 against 20,5,1. The desktop band ended darker than the poster, which blurs the wall into it.
- **SwiftShader.** `failIfMajorPerformanceCaveat: true` does **not** refuse it in Chromium 158; the probe still got a SwiftShader context. Fix: check the renderer's name in the gate.
- **A console warning from `compileAsync` on SwiftShader** (missing `KHR_parallel_shader_compile`). Fix: guard with `renderer.extensions.has(…)`.
- **Long tasks right after mount** (21 tasks of 53–173 ms when scrolling started at once). Fix: `compileAsync` before the first frame, plus half-resolution transmission. Result: 0.
- **"GPU stall due to ReadPixels"** console warnings appear under SwiftShader only; a bare WebGL2 page that only clears logs the same four. They come from the environment.
- **Scratch-script trap:** measure the section's height **after** `.is-live`. Before it, the still layout is 1521 px, not 3300, and every requested u came out wrong.

## Knobs and their final values
- **`LOOK`**, by eye against frame 30:

  | Knob | Value | Knob | Value |
  |---|---|---|---|
  | candle | 0.015 × power_W | pendant | 0.015 × power_W |
  | smoke | +0.4 opacity | pool | 0.4 |
  | wax | 0.06 | tumblerEnv | 0.2 |
  | halo | 0.06 m | wineEnv | 0.25 |
  | glassEnv | 1 | slabEnv | 0.3 |

- **Motion** (INTERACTIONS): damping λ 4; settle 1500 ms; flicker ±0.06; dt cap 0.5 s.
- **Cost:** DPR 1.5 desktop and 1.25 phones; transmission 0.5; lathe segments 72 desktop and 48 phones; PMREM σ 0.03.
- **Materials:**
  - wine: ior 1.34, roughness 0.02;
  - glass: ior from data, roughness 0.03;
  - slab: roughness 0.06, clearcoat 1, clearcoat roughness 0.04;
  - flame colour × 6; mirrored halo 0.35.

## How I verified it
- **Registration with the poster.** `tools/3d-check/shot3d.mjs` screenshots u = 0.508 on the GPU; Python/PIL then samples fixed points against frame 30, cover-cropped to the same stage. Wall 52,24,7 against 53,25,8; shelf and band within 1–2 units; glass x, rims and wine lines within a few px at 1440×900 and 390×844 (the ±2% check in contract §03.5).
- **Pale to dark.** Screenshots at u 0.03 / 0.508 / 0.97: No. 01 near-clear gold, 08 and 10 copper, 18 near black-red.
- **Performance.** `perf3d.mjs` uses a PerformanceObserver for `longtask`, rAF intervals and `request.sizes()`; `perf-ab.mjs` serves variants of the module via `page.route`; `drawcalls.mjs` reads `renderer.info` through an intercepted copy.
- **Fallbacks.** `fallbacks.mjs`:
  - reduced motion: no canvas, 1521 px still, 0 captions hidden, no console output;
  - `--disable-webgl --disable-webgl2`: the same;
  - SwiftShader: the still (the gate).
- **Gates.** `npm test` 7/7; `npm run lint` PASS; `bin/deos verify verre --motion --build --perf`: all floors met.
