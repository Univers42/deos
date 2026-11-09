---
title: Light through liquid — live glasses whose colour is Beer–Lambert, matched to the Cycles renders, three.js self-hosted
id: recipes/light-through-liquid
brand_fit: [wine, spirits, coffee, tea, perfume, glassware, any product whose colour IS the light passing through it, editorial "pale to dark" or "light to heavy" comparisons]
avoid_when: [no measured or modelled absorption (σ) per product, so the colour would be painted anyway (use photography), opaque products, a single hero object turned by scroll (three-hero), a fixed camera path that a frame sequence tells as well (blender-turntable → scroll-sequence is lighter), a page that cannot afford ~190 KB gzip of three.js after load]
deps: ["three@0.187.0 (MIT), self-hosted: three.core.min.js + three.module.min.js made by vendor-three.mjs", "terser as precompiled inside next (next/dist/compiled/terser) for the vendoring step only; no new install", "Blender (Cycles) for the renders the live scene is matched to; the scene JSON generator is plain Python"]
perf_budget: "Nothing 3D in the first load: the gate waits for window load and 150% of a viewport. three 0.187 minified: 395,631 B (102,881 B gzip -9) core + 374,665 B (87,542 B gzip -9) module, both fetched (measured on the vendored files). DPR ≤ 1.5 desktop / 1.25 phones; transmission target 1× / 0.5×; lathe 72 / 48 segments. Frames only while the camera damps or the flames settle (1.5 s after the last scroll); paused off-screen. Long tasks, idle draw calls and phone frame times: UNVERIFIED (not measured in DEOS)."
reduced_motion: "The still: no pin, no tall track, no canvas, no three.js or scene JSON request. The Cycles poster frame and one caption per glass in normal flow (an ordered list), each with its readout line. The same layout under Save-Data, without WebGL2, after an import error and after webglcontextlost."
---

# Light through liquid

A row of glasses on a counter, a candle behind each, a baked backdrop plate behind them all. The camera dollies along
the row as the visitor scrolls. Each liquid's colour is **the light that passes through it**: Beer–Lambert with the
liquid's absorption σ, the same σ the Cycles volume uses, so "pale to dark" is computed, not painted, and the readout
("8% of the candle comes through") is the same number.

Source: `sites/verre/site/motion/flight-3d.js`, `flight.js`, `tools/vendor-three.mjs`, as read on 2026-11-09 around 12:35.
VERRE's builder was still editing; this recipe describes those files at that time.

| File | What it is |
|---|---|
| `beer-lambert.js` | Pure maths, no three.js: `transmittance`, `attenuation` (three.js colour + distance), `luminousThrough` (the readout %), `blackbody`, `whiteBalance`, `toSrgb8`. |
| `beer-lambert.test.mjs` | `node --test`: the exp law, the shader round-trip, the 1 m pitfall, VERRE's printed 93…8 %, blackbody, white balance, sRGB. |
| `liquid-scene.js` | `mountLiquidScene(section, opts)`: the live scene, adapted from flight-3d.js (site names became options). Runs on a site with three; **not runnable inside DEOS**. |
| `vendor-three.mjs` | Minifies three's ES build into a static site's vendor folder with Next's bundled terser; pins the version. |
| `demo.html` | The still path: six pours coloured in-page by Beer–Lambert from VERRE's real σ, with the computed percentages. |

## When to use

Use it when the product's colour is a transmission fact (wine, spirits, tea, perfume, glass) and a comparison across
products is the story. Being able to say "computed, not painted" is the point; without real σ values the scene is
just a nice render, so a photograph is cheaper. One live scene per page (`knowledge/motion/scroll-and-3d.md`).

## Anatomy

1. **One scene file, written by the render's own generator.** VERRE's `flight_scene.py` reads the constants and pure
   functions out of `verre.py` (the Blender script) by picking them from its syntax tree, and the wines out of
   `facts.json`. "Nothing is retyped". It writes `flight-scene.json`: lathe profiles, counter, glasses, candles, pendant,
   camera lenses and path, backdrop plate, grade, and per wine `sigma_per_m`. The live code holds no scene numbers.
2. **Beer–Lambert, exact.** `T = exp(−σ·d)` per linear channel. three.js computes
   `coefficient = −log(attenuationColor) / attenuationDistance` and `T = exp(−coefficient · length(ray))`
   (three 0.187 `transmission_pars_fragment.glsl.js:162-163`). So:
   - `transmission: 1`, `thickness: path` (the light's path across the pour, metres: 0.0711 for 12 cl in VERRE's glass);
   - `attenuationColor = exp(−σ·path)`, `attenuationDistance = path` (`attenuation(σ, path)`).

   Stating it at 1 m (`exp(−σ)`, distance 1) is the same law on paper, but `exp(−σ)` < 1e-6 for σ > 13.8/m. VERRE's
   JSON stored it rounded to 6 decimals and the code floored it at 1e-6, which capped every dark channel at
   σ = 13.8/m: the darkest wine (No. 18, true T 0.148 / 0.002 / 0.010) rendered as a 0.37 neutral grey. Found today
   and fixed in flight-3d.js by stating it at the path; `beer-lambert.test.mjs` reproduces it.
3. **The glass never hides the liquid.** The shell is `MeshPhysicalMaterial` with `color: 0`, roughness 0.03,
   `specularIntensity: 1`, **additive blending**, `transparent`, `depthWrite: false`, `DoubleSide`, `renderOrder: 2`.
   It is not transmissive: only its Fresnel reflection is added over what is behind. A transmissive shell would hide
   the liquid from the transmission pass.
4. **The liquid's own light.** A pool on the counter in front of each glass: a radial-glow circle (r 0.06 m, stretched
   1.8× in depth, 0.13 m forward) coloured `candle × T × look.pool`, additive. Same σ, same path.
5. **White balance and grade from the render.**
   - Lights are divided by `blackbody(white_balance_K)` (3 800 K in VERRE) and renormalised to max 1, as Cycles'
     white balance does. `blackbody` is the Wyman, Sloan & Shirley (2013) CIE fit with the XYZ → sRGB matrix, the same
     as `verre.py blackbody_rgb()`; the JS and Python agree to < 2e-3 on the 1 850 K candle (test).
   - `toneMapping = AgXToneMapping`, `toneMappingExposure = 2 ** grade.exposure` (the render's AgX, +0.6 stops).
6. **The backdrop is a baked plate.** The bottle wall, rendered out of focus by Cycles, on a plane with
   `MeshBasicMaterial({ toneMapped: false })`: its grade is baked in, and the depth of field costs nothing. Phones load
   the `-1080.webp` variant, falling back to the full plate. The liquid is `toneMapped: false` too: what it transmits is
   the already-graded plate, so both stay in one pipeline.
7. **Reflections from the same room.** `PMREMGenerator.fromScene(room, 0.03)` over a small scene: the plate plus
   emissive cards at the pendant (0.5 m, ×6) and each candle (0.08 m, ×3). Used as `envMap` on glossy materials only;
   point lights (one per candle at 1 850 K, one pendant) light the scene.
8. **Candles.** Wax cylinder, a smoked tumbler whose opacity is `1 − min(exp(−σ·2·wall)) + look.smoke`, an unlit
   flame ellipsoid at ×6, a halo sprite, and a mirrored halo at 0.35 opacity below the counter top (a fake slab
   reflection, no reflection pass).
9. **Camera = the Blender camera, so the canvas lands on the poster.**
   - The lens (`lens_mm`, `sensor_mm`, `shift_y`) and path come from the JSON (wide on desktop, tall on phones).
   - Path: `x = x0 + (x1 − x0)(½ − ½cos πu)`, the render's own ease.
   - `poster.decode()` gives the poster's natural aspect. The film is fitted like Blender's AUTO sensor fit and cropped
     like the poster's `object-fit: cover`: `camera.filmGauge = filmH × max(aspect, 1)`, then `setFocalLength(lens_mm)`.
   - Blender's lens shift becomes `setViewOffset(w, h, 0, −shift_y × sensor_mm × (h / filmH), w, h)`.
10. **On demand.** One rAF loop, woken by scroll and resize:
    - the camera's u damps toward the scroll target (λ 4) and snaps at 1e-4;
    - the flames breathe ±6% from a **stateless** sum of sines of `scrollY × 0.004 + settle × 2`, so scrolling back
      replays the same flicker; `settle` only advances within 1.5 s of the last scroll;
    - the loop stops when u has settled and 1.5 s have passed; an IntersectionObserver (`rootMargin: 10%`) pauses it
      off-screen;
    - dt is capped at 0.5 s ("a slow frame catches up instead of crawling"). three-hero caps at 0.1 s; either way,
      cap it.
11. **Gate (`flight.js`).** The section ships in its still layout. The 3D loads only if the section names its data
    (`data-scene`, `data-three`), there is no reduced motion and no Save-Data, the section is within 150% of the
    viewport, WebGL2 is available (probe context released with `WEBGL_lose_context`), **and window `load` has fired**,
    so the scene never competes with the hero LCP. Any failure → `is-error`, the still stays. `webglcontextlost` →
    `preventDefault`, dispose, `is-error`.
12. **Tokens.** three.js parses only hex/rgb/hsl; an `oklch()` token is resolved through a 1-px 2D canvas
    (`getImageData`) to sRGB bytes.
13. **First frame, then crossfade.** `resize → apply → render` once, then `is-ready`; CSS crossfades the canvas over
    the poster. Captions and readout are HTML, written from u; the canvas is `aria-hidden`.

## Integration (static site, no bundler)

```bash
# once per three upgrade: vendor from any node_modules that has three@0.187.0 and next (VERRE used riser's)
node .design-engineering/recipes/light-through-liquid/vendor-three.mjs sites/<other>/node_modules sites/<site>/site/vendor 0.187.0
# the scene JSON: a generator that imports the Blender script's constants, never a hand-typed copy
python3 design/assets/generative/<scene>.py --out site/data/<scene>.json
```

```html
<section data-seq data-scene="/data/flight-scene.json" data-three="/vendor/three.module.min.js" style="--seq-bg: var(--color-surface-deep)">
  <div data-seq-stage><div data-seq-frame><img data-seq-poster src="/img/flight-30-wide.webp" width="1600" height="900" alt="…"></div>…captions…</div>
</section>
<script type="module">
  // gate as in Anatomy 11, then:
  const { mountLiquidScene } = await import('/motion/liquid-scene.js'); // + beer-lambert.js beside it
  await mountLiquidScene(section, { scene: section.dataset.scene, three: section.dataset.three, onProgress: (u) => readout(u) });
</script>
```

The pin and the still layout reuse `scroll-sequence`'s markup and CSS (`[data-seq]`, `[data-seq-stage]`,
`[data-seq-from]`/`[data-seq-to]` captions, `is-live`/`is-ready`/`is-error`).

## Tuning knobs

| Knob | Default | Notes |
|---|---|---|
| `attenuationDistance` | the pour's path | Never 1 m with a rounded `exp(−σ)` (Anatomy 2). |
| `thickness` | the pour's path (m) | The path the readout's % uses, so picture and number agree. |
| `damping` | 4 /s | 3–6. Lower turns a flick into a slower dolly. |
| `settleMs` / `flicker` | 1500 ms / 0.06 | Flames breathe only after scroll; never a perpetual loop (WCAG 2.2.2). |
| `look.*` | VERRE's | **Matched by eye** to the frame-30 Cycles poster (the JSON says Cycles watts are "to be scaled for three.js by eye"). Re-match per scene, side by side with the poster. |
| DPR | 1.5 / 1.25 phones | Transmission is a second pass; do not raise it. |
| `transmissionResolutionScale` | 1 / 0.5 phones | three 0.187 `WebGLRenderer.js:298`, used for the transmission target at `:2057`. |
| tone mapping | AgX, `2 ** exposure` | Whatever the renders used; the plate is not tone-mapped twice. |

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| Dark liquids look grey, the flight is not pale to dark | `exp(−σ)` at 1 m underflows, rounds or floors to 1e-6 (σ capped at 13.8/m) | `attenuation(σ, path)` (built in; test reproduces the bug) |
| The liquid disappears or looks empty | A transmissive glass shell in front of it | Additive, non-transmissive shell (Anatomy 3) |
| Colours do not match the poster | Different white balance, tone mapping or exposure | Blackbody WB + AgX + `2 ** exposure` from the JSON |
| Backdrop too contrasty or washed out | The baked plate tone-mapped again | `toneMapped: false` on the plate and the liquid |
| A visible jump when the canvas fades in | Camera fov/shift not matched to the poster crop | filmGauge + setFocalLength + setViewOffset from the Blender lens (Anatomy 9) |
| Flames flicker forever, a hot laptop | A perpetual loop | Breathe only within `settleMs` of scroll (built in) |
| Flicker differs when scrolling back | Random or stateful noise | Stateless sines of scroll position (built in) |
| A second, unminified three is fetched | `three.module` still imports `./three.core.js` | The vendor script rewrites the import and fails if it did not |
| Token colours black or wrong in three | `Color.setStyle` cannot parse `oklch()` | Resolve through a 2D canvas (Anatomy 12) |
| The 3D slows the hero's LCP | Mounted before load | Gate waits for window `load` and 150% proximity |

## Critic checks

- [ ] Order the glasses by eye from a screenshot: it must match the σ order (pale to dark), with no grey or washed-out dark pour. `color_light`
- [ ] Each liquid's hue matches its poster pour in a side-by-side crop (same frame of the Cycles render). `imagery`
- [ ] The readout percentages equal `luminousThrough(σ, path, candle)` for each glass (93/79/68/64/37/8 in VERRE). `message_ia`
- [ ] Canvas fade-in: no jump in glass positions between poster and first live frame. `interaction`
- [ ] Idle 2 s after scrolling: no frames (Performance panel). `performance`
- [ ] Reduced motion, Save-Data, WebGL off: no `three*.js`, no scene JSON requested; poster + every caption visible. `accessibility`
- [ ] No request leaves the origin (three is self-hosted, with its LICENSE). `build_quality`

## Verification (2026-11-09, in DEOS)

- `node --test beer-lambert.test.mjs`: 8/8 pass, including VERRE's printed percentages from its σ and path, and the
  1 m pitfall reproduced (the darkest wine's green channel 0.3745 live vs 0.0023 Beer–Lambert).
- `vendor-three.mjs sites/riser/node_modules /tmp/… 0.187.0`: 11.9 s; output byte-identical (`cmp`) to VERRE's
  `site/vendor/three.core.min.js` and `three.module.min.js`. `three/build/` of 0.187.0 holds `three.cjs`,
  `three.core.js`, `three.module.js`, `three.tsl.js`, `three.webgpu.js`, `three.webgpu.nodes.js`: no `.min.js`.
- `demo.html` in Playwright Chromium (1440 × 900 and 390 × 844, with and without reduced motion): 0 console errors,
  0 off-origin requests, no horizontal overflow, nothing hidden; screenshot reviewed.
- `liquid-scene.js`: `node --check` only. It needs three.js, which DEOS does not install.

UNVERIFIED: the live scene's frame times, long tasks, idle draw calls and its visual match to the poster (not measured
here; check on the site with a Performance trace and side-by-side captures); Safari and Firefox; real GPUs.
