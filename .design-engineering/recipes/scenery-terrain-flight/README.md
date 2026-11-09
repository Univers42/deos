---
title: Scenery terrain flight — a token-bound raymarched valley flight (eroded fbm, aerial perspective, sun to dusk), live or rendered to frames
id: recipes/scenery-terrain-flight
brand_fit: [geospatial, survey and LiDAR, hydrology and flood risk, avalanche and mountain safety, outdoor-gear engineering, landscape architecture, climate and earth-observation research]
avoid_when: [the business has a real place to photograph (a lodge, a trail, a valley it works in): shoot or license that instead, food/rooms/people/products (research 06 §8.5, "not a substitute"), the palette has no earthy mid tone (a neon or purple brand turns it into a "shader demo"), a page already has another moving layer, low-end phones are the main audience and the live mode is wanted (ship the frames instead)]
deps: [none]
perf_budget: "Offline (renderFrame): one full-screen triangle, ≤ 200 march steps × 7-octave eroded fbm, 9-octave normals, a 40-step soft-shadow ray. Measured under SwiftShader (software GL, 8 CPU threads) at 960×540: 3110 ms per frame on average (2.4–6.0 s). Live: 0.5 × CSS × min(DPR, 1.5), 90 steps, no shadow rays, ≤ 24 fps, plays once (≈ 59 s) then stops drawing; paused off-screen and in hidden tabs. Live frame time on a real GPU or phone: UNVERIFIED. The shipped page cost is scroll-sequence's when the frames are used instead."
reduced_motion: "One still at posterProgress (0.6, golden hour); no flight. Without WebGL, or after a context loss, the host shows a CSS landscape poster (sky, low sun, two ridges) from the same four tokens."
---

# Scenery terrain flight

A low flight up a river valley between eroded ridges, while the sun drops from afternoon to dusk. Every colour
comes from four brand tokens, lit in linear light. It reads as a **place** (snow on the peaks, a braided river,
haze between the ridges), not as noise. It runs live as a backdrop, or `bin/deos frames render` turns it into a
frame film for `scroll-sequence` (canvas) or its `video.currentTime` variant (MP4).

| File | What it is |
|---|---|
| `scenery-terrain-flight.js` | `mountTerrainFlight(canvas, options) → { mode, renderFrame(i, n), destroy }`, plus the shared helpers `readColors`, `readDurationMs`, `mulberry32` and `createLoop` (copied from scenery-waves). |
| `scenery-terrain-flight.css` | `.scenery` host: the token landscape poster, the canvas under the content, `.is-fallback`, print. |
| `demo.html` | "Tarn Geodata": a terrain-survey hero over its valley flight, with the `deosRenderFrame` hook. `demo.html?frames` is the clean plate (canvas only) for `frames render`. |

## When to use

The business measures, models or protects terrain, and has no photograph of *its* valley: a flood-modelling
firm, a LiDAR survey company, an avalanche-forecasting service. The flight says "we know this ground" in a way
fog or contours cannot. It is also the harness's reference for the **generated-video pipeline**: scene →
`frames render` → `frames encode` / ffmpeg → `scroll-sequence`.

Do not use it in place of a real place the client owns or works in (knowledge/craft/imagery-and-art-direction.md:
real photography first). Never present it as footage of a real site.

## Anatomy

- **Terrain.** Value noise with analytic derivatives, summed as an *eroded* fbm: each octave is divided by
  `1 + |Σ∇|²`, so steep slopes lose fine detail (sharp ridges, smooth scree) and flats keep it. A river line
  `pathX(z)` (two incommensurate sines) carves the valley: `h = a·(0.4 + 3v) + 0.7v² − 0.1`, with
  `v = smoothstep(0.5, 4.5, |x − pathX(z)|)`. Below `WATER` (0.2) is a river with Fresnel sky reflection, fine
  ripples and a sun glint.
- **Camera.** It flies along `pathX`, at `altitude` over a floor averaged from 4 samples (no bobbing), looks 3
  units ahead and slightly down, and **banks** with the path's curvature. `distance` units over one flight.
- **Light.** Sun elevation goes from `sun[0]` to `sun[1]` degrees with an eased progress. Sun colour: light
  token → accent. Sky: a zenith that sinks into the deep token, and a horizon that glows on the sun's side only
  at dusk. Diffuse sun + soft shadows (offline) + sky ambient by normal + a faint accent bounce. Snow is the light
  token on high, flat ground.
- **Atmosphere.** Exponential aerial perspective (`0.022 × haze` per unit, denser in the valley), towards a haze
  colour that warms near the sun. A high cloud deck appears where the sky shows. Then an exposure tonemap
  (darker at dusk, not just warmer), linear → sRGB, a vignette and a static dither.
- **Tokens.** `readColors` resolves each alias through a 1×1 canvas (oklch, hex, `var()`), then converts to
  linear light. A missing token throws with its name.
- **Determinism.** `seed` → mulberry32 → the noise offset. `renderFrame(i, n)` draws progress `i / (n − 1)`:
  frame 0 is the afternoon, frame n − 1 is dusk. No clock, no `Math.random`; `gl.finish()` before returning.
- **Two qualities.** Live: 0.5× resolution, 90 steps, no shadow rays (shadows faked by `N·L`). Offline: full
  CSS size, 200 steps, soft shadows. `renderFrame` switches to offline for the rest of the page's life.
- **Fallbacks.** No WebGL or a failed compile: `.is-fallback`, the CSS poster, one `console.warn`. A lost
  context shows the same poster.

## Integration

### Live backdrop (vanilla)

```html
<link rel="stylesheet" href="/scenery/scenery-terrain-flight.css">
<header class="hero scenery">
  <canvas class="scenery__canvas" aria-hidden="true"></canvas>
  <h1>…</h1>
</header>
<script type="module">
  import { mountTerrainFlight } from '/scenery/scenery-terrain-flight.js';
  mountTerrainFlight(document.querySelector('.scenery__canvas'), { seed: 5 });
</script>
```

```css
:root {
  --color-scenery-1: var(--color-pine);  /* deep: shadow, night sky       */
  --color-scenery-2: var(--color-moss);  /* mid: valley ground            */
  --color-scenery-3: var(--color-haze);  /* light: haze, snow, day sky    */
  --color-scenery-4: var(--color-ember); /* accent: the sun, dusk horizon */
}
```

React: the same `useEffect` mount/`destroy` as scenery-waves.

### Frame film (the recommended production path)

The live raymarch is a GPU cost on every visitor. For a hero film, render it once and ship frames:

```bash
# 1. frames: the clean plate (no copy), N frames from afternoon to dusk
bin/deos frames render .design-engineering/recipes/scenery-terrain-flight/demo.html?frames \
  --out /tmp/terrain-flight --frames 72 --size 960x540
# 2. a web sequence for scroll-sequence (desktop + a smaller set)
bin/deos frames encode /tmp/terrain-flight/png --out public/seq/valley --width 960 --mobile-width 640
# 3. or one MP4 for scroll-sequence's video.currentTime variant (short GOP for seeking)
ffmpeg -framerate 24 -i /tmp/terrain-flight/png/f_%04d.png -an -c:v libx264 -preset slow -crf 22 \
  -pix_fmt yuv420p -g 8 -keyint_min 8 -sc_threshold 0 -movflags +faststart valley.mp4
```

In a site, copy the JS and CSS next to a `scene.html` that maps the site's tokens and adds the same `?frames`
rule, so the frames carry the site's palette. Set scroll-sequence's `--seq-bg` to the frames' edge colour; the
vignette darkens the edges towards the deep token.

## Tuning knobs

| Option | Default | Notes |
|---|---|---|
| `palette` | `--color-scenery-1…4` | Deep, mid, light, accent. The mid token must be an earth or vegetation tone (L 40–60%, low chroma), or the ground reads as plastic. |
| `seed` | 1 | Picks the valley. Render 2–3 frames of a few seeds at 480×270 and choose with art direction. |
| `cycles` × `durationToken` | 54 × `--duration-slow` | Live flight length (≈ 59 s). Under 30 s the flight becomes the subject. |
| `distance` | 14 | Terrain units per flight. More = faster ground. At 72 frames, 14 units moves ≈ 0.19 units per frame. The point where scrubbed frames start to strobe is UNVERIFIED. |
| `altitude` | 0.5 | Clearance over the floor. 0.3 = skimming the river; 1.2 = ridge views, less parallax. |
| `sun` | `[24, 1]` | Start/end elevation in degrees. `[8, 8]` holds golden hour; end below 0 for blue hour (dark). |
| `azimuth` | 18 | Degrees right of the flight axis. Near 0 = flying into the sun (backlit haze); 90+ = side light, more relief. |
| `haze` | 1 | Aerial-perspective density. 0.6 = crisp alpine air; 1.6 = humid valley. |
| `liveSteps` / `renderSteps` | 90 / 200 | Fewer steps make holes in grazing ridges (sky shows through the ground). |
| `resolution` / `dprCap` / `fps` | 0.5 / 1.5 / 24 | Live only. The offline path ignores `resolution`. |
| `posterProgress` | 0.6 | The reduced-motion still. |

## The "generic shader demo" anti-pattern

What jurors and the critic discount (research 06 [Q2]; research/10): a neon or rainbow palette from no token;
infinite isotropic fbm hills with no landmark; a camera flying fast and straight; full-contrast sky gradients; no
copy over it; the same landscape on a bakery and a bank. This recipe answers each: tokens only, lit in linear
light; a river valley with a reason to exist (water, snow line, haze); a slow banking flight; dusk that darkens
rather than saturates; a scrim under the copy; and a brand fit restricted to terrain businesses.

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| Everything is one flat haze | `haze` too high, or the fog colour equals the ground | `haze` 0.6–1; keep deep and light ≥ 50 L% apart. Seen in the first render (fog 0.045 per unit): fixed at 0.022 |
| Dusk is a uniform orange wash | The horizon and haze took the accent everywhere | Built in: the dusk glow is masked to the sun's side (`toSun`) and the haze tends to deep, not to the accent |
| Sky shows through a ridge (holes) | Too few march steps for grazing rays | Raise `renderSteps`; lower step factor 0.42 → 0.35 (slower) |
| A bright crescent on the water | A sharp glint off broad, smooth ripple normals | Built in: fine ripples (26 per unit) and a 600 exponent. Seen in a probe frame at 480×270 |
| First offline frame costs double | `resize()` redrew at the new size before the frame's draw | Built in: `renderFrame` resizes without drawing |
| Frames include the headline | `frames render` screenshots the viewport | Render `demo.html?frames` (or a site `scene.html`), never the page with copy |
| Stair-stepped ridges and shorelines | One sample per pixel; worse in the live 0.5× buffer | For frames, render at 2× and let `frames encode` downscale (cost ≈ 4×, UNVERIFIED); live, raise `resolution` only if the GPU allows. Seen in the 405 px portrait set and the reduced-motion still |
| The fan spins on a laptop | Live raymarch at full resolution | Ship the frame film; or `resolution` 0.35, `liveSteps` 64 |
| Different output between renders | A clock or `Math.random` in the frame path | `renderFrame` is a pure function of seed, i/n and size |

## Critic checks

- [ ] Does it read as a place in one glance (a valley, water, a snow line), not as noise? Look at frames 0, n/2 and n−1.
- [ ] Every colour comes from the four tokens (compare with `tokens.json`); no hue appears that the palette lacks.
- [ ] Afternoon → dusk darkens the scene (lower exposure), not only warms it; the dusk frame keeps readable ridges.
- [ ] Copy over the live backdrop passes 4.5:1 on the brightest frame (the afternoon, sky side).
- [ ] The brand is a terrain business (state it in one sentence); it is not passed off as footage of a real site.
- [ ] Reduced motion: one still. WebGL disabled: the token landscape poster, no error.
- [ ] Frame film: `frames encode` reports ≤ 10 MB for the desktop set; scroll-sequence's `--seq-bg` matches the frame edges.

## Verification (2026-11-09)

All numbers come from this machine: 8 CPU threads, 7 GB RAM shared with other jobs, Playwright Chromium, WebGL
on **SwiftShader** (software GL, launched by `renderScene`), not a GPU.

- **Frames (wide).** `bin/deos frames render demo.html?frames --frames 72 --size 960x540` took 226.31 s of wall
  time, **3110 ms/frame** on average. The first frame took 6004 ms; afternoon frames about 4.3 s (sunlit ground
  casts shadow rays the full length); dusk frames 2.4–3.0 s. The 72 PNGs total 35 MB.
- **Frames (portrait).** `--size 405x720` took 190.92 s, 2619 ms/frame.
- **Encode.** `bin/deos frames encode … --width 960 --mobile-width 405 --mobile-src <portrait pngs>` (WebP q72)
  took 22.19 s: desktop **0.76 MB** for 72 frames at 960 px; mobile **0.45 MB** for 72 frames at 405 px.
- **MP4.** The ffmpeg command above, at 960×540 and 24 fps: **801,821 bytes (783 KB)**, 72 frames, 3.0 s, in
  5.48 s. ffprobe showed keyframes at 0, 0.333, 0.667 and 1.0 s.
- **Looked at:** contact sheets of frames 0/14/28/43/57/71 (wide and portrait), webp frame 36, and the
  reduced-motion and WebGL-disabled demo screenshots. What they show: a green afternoon valley with snow on the
  peaks, then a lake, then a dusk river between darkening ridges, with haze separating the ridges into planes.
- **Demo.** `test/recipes.test.ts`: desktop, mobile and reduced motion all passed (0 console errors, 0 external
  requests). Drawing buffer: 720×450 at 1440×900 (0.5×); 293×633 on a 390×844 3× phone (0.5 × 1.5).
- **WebGL disabled** (`--disable-3d-apis`): `.is-fallback`, the CSS poster, and one `console.warn`.
- **Determinism:** `deosRenderFrame(1, 5)` rendered twice gave identical screenshots; frames 1 and 2 differed.
- **Changed after looking:**
  - The first probe was a wall of haze: fog went from 0.045 to 0.022 per unit.
  - Dusk was an orange wash: the horizon glow is now masked to the sun's side.
  - A crescent glint showed on the water: the ripples are finer now.
  - The first offline frame drew twice (10.3 s at 960×540): `renderFrame` now resizes without drawing.
  - The poster's oklch mix of haze and ember showed a green band: the mixes are now in oklab.
- **Known and not fixed:**
  - Shorelines and ridge silhouettes are aliased: there is no antialiasing, and it shows at 405 px and in the
    live 0.5× mode. Rendering at 2× and downscaling would fix it, at about 4× the frame cost (UNVERIFIED).
  - The dusk half of the flight is nearly monochrome warm brown.
- **Not measured:** live frame time on a real GPU or a phone; the scroll-sequence page cost with these frames
  (the recipe's own numbers apply).
