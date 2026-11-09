# riser — Technical spec
> Owner: design-engineer (played by claude, delegated by dlesieur, 2026-11-09) · Recipe: `.design-engineering/recipes/three-hero` (ProductHero, ProductCanvas, product-hero.css), **adapted** from scroll-turn to drag-and-button turn (INTERACTIONS.md). Everything below that is not marked [recommendation] was checked in the installed sources cited.

## Stack & versions (verified)
| Package | Version | Evidence |
|---|---|---|
| next | 16.4.5 (`output: 'export'`, `trailingSlash: true`, `images.unoptimized`) | `sites/atelier-north/package.json`, `next.config.ts` (same pattern) |
| react, react-dom | 19.3.1 (pin: R3F peer is `>=19 <19.4`) | recipe front matter `deps`; `/tmp/deos-recipes-test/typecheck/node_modules/react/package.json` → 19.3.1 |
| three · @types/three | 0.187.0 · 0.187.0 | recipe `deps`; installed copy reports 0.187.0 |
| @react-three/fiber | 9.8.2 | installed copy reports 9.8.2 |
| @react-three/drei | 10.7.9 | installed copy reports 10.7.9 |
| tailwindcss · @tailwindcss/postcss | 4.3.5 | `sites/atelier-north/package.json` |
| typescript | 5.9.3 | same |
No other runtime dependency. No animation library: the turn, explode and coffee level are `MathUtils.damp` in `useFrame` (recipe pattern); UI transitions are CSS.

## Folder structure (sections/, ui/, motion/, styles/)
```
sites/riser/
  next.config.ts  package.json  tsconfig.json  postcss.config.mjs
  public/models/riser.glb  riser.model.json        ← generated, never edited by hand
  public/hdri/riser-studio-1k.hdr                   ← generated (ASSET_PLAN.md)
  public/img/<asset-id>-<w>.{avif,webp}             ← bin/deos images optimize
  public/fonts/*.woff2 + LICENSE-*.txt              ← copied from design/concepts/fonts/
  src/app/{layout.tsx, page.tsx, brew/page.tsx, care/page.tsx, register/page.tsx, not-found.tsx, globals.css}
  src/components/sections/   Stage (ScrollFilm: the film root, chapters 01–04), WatchItRise, Parts, Materials, Specification
  src/components/ui/         Shell (header, closing band, footer), SiteNav, RegisterLink, RegisterForm, FinishRadios,
                             FinishStill, Picture, Measured
  src/components/motion/     RiserStage.tsx (client: gate + poster + dynamic canvas + overlays), RiserCanvas.tsx (R3F
                             scene and the film loop), rig.ts, text-reveal/ (recipe)
  src/content/               copy.ts (strings from PAGE_SPECIFICATIONS.md), finishes.ts, assets.ts (alts from ASSET_PLAN.md)
  src/lib/                   model.ts (typed riser.model.json + formatters), camera.ts (riser.py camera_for in TS),
                             film.ts (keyframes, film(), besideText), stage.ts, section.ts, glb.ts, sizes.ts, images.ts,
                             ease.ts; *.test.ts (node --test)
  src/styles/                tokens.css, theme.css (bin/deos tokens build; state.json tokensOut = src/styles)
```
- **Numbers are imported, never retyped:** `src/lib/model.ts` reads `riser.model.json` (`measurements.*`, `explode_offsets_mm`, `camera.*`) and formats them with one decimal and a unit. A unit test checks that every number in `copy.ts` that the spec ties to the model equals the manifest value.

## Token integration (tokens.css / theme.css)
- `bin/deos tokens build riser` writes `tokens.css` (`:root` custom properties) and `theme.css` (Tailwind `@theme`) to `src/styles/`; `globals.css` imports both. Utilities come from the theme; anything missing goes back to `tokens.json` (visual-designer).
- The canvas needs two token values in JS: the page colour and the explode duration. Read them once with `getComputedStyle(document.documentElement)` (`--color-surface-page`, `--duration-explode`) — no hex in components.
- `tokens.css` emits the page colour as `oklch(0.955 0.004 250)` (`design/build/tokens.css:14`), and three 0.187's `Color.setStyle` parses only hex, `rgb()` and `hsl()` (`src/math/Color.js:313,348`, else "Unknown color model" at 370). Convert in the browser: paint the token on a 1 × 1 2D canvas (`fillStyle = value; fillRect; getImageData`) and pass the resulting sRGB bytes to `new Color().setRGB(r/255, g/255, b/255, SRGBColorSpace)`. Expected result `#eef0f3` (checked with `/tmp/riser/oklch.py`; the posters' ground is the same hex).

## The viewer (RiserStage + RiserCanvas)
**Gate (recipe, unchanged):** no canvas under `prefers-reduced-motion: reduce`, `navigator.connection.saveData`, or without WebGL2; mount through `next/dynamic(() => import('./RiserCanvas'), { ssr: false })` when an IntersectionObserver (`rootMargin: '50%'`) fires, +200 ms. Suspense inside and outside `<Canvas>`; a `WebGLBoundary` falls back to the poster on any error.

**Canvas props:**
- `frameloop="demand"`, `dpr={[1, 1.5]}` (recipe tuning knob for transmission), `gl={{ toneMapping: NeutralToneMapping, antialias: true }}`, `camera={{ fov: 30, near: 0.01, far: 10 }}` (metres).
- `onCreated`: `gl.transmissionResolutionScale = 0.75` when `matchMedia('(pointer: coarse)')` matches. Property exists in three 0.187.0 (`src/renderers/WebGLRenderer.js:298`).
- **Opaque page-colour background, not a transparent canvas** (a deliberate departure from the recipe): `<color attach="background" args={[page]} />`. Reason: the glass is a transmission material, and three's transmission pass renders `scene.background` behind transmissive objects (`WebGLRenderer.js` `renderTransmissionPass`, line ≈ 2015, calls `background.render(scene)` ≈ 2071–2073); with a transparent canvas the glass would show black or nothing instead of the page. A `Color` background is a clear colour and is **not tone-mapped** (`WebGLBackground.js:55`, `setClear` at 239–241), so the canvas edge is invisible against the page. `ContactShadows` nulls the background only during its own pass (drei `core/ContactShadows.js:78–90`).

**Model:** `useGLTF('/models/riser.glb', false)` (no Draco: the file is not compressed and `false` keeps drei from fetching a decoder from gstatic, recipe § Model). **Do not rescale to 1.6 units** (recipe default): the GLB is in metres and the camera numbers in the manifest are in metres. The hero yaw (−30°) is baked into the file (`hero_yaw_deg_baked`).
- Turn group: wrap the model in a group rotated about **the body axis** (x = z = 0 in the GLB), not the bounding-box centre (the handle makes the box asymmetric). If drei `Center` is used, pass `disableX disableZ` (props exist in drei 10.7.9 `core/Center.js`) and only centre Y, or skip `Center` entirely and place the model at its own origin (the base sits at y = 0).
- Parts: the five nodes `lid`, `upper`, `seal_plate`, `basket`, `boiler` (children of `riser`) move along +Y by `explode_offsets_mm / 1000` (boiler 0) over `--duration-explode` with the out-expo curve (damped toward target is acceptable if it settles in ≤ 900 ms).
- Coffee: node `coffee` (origin on the chamber floor, 150 ml tall at `scale.y = 1`); `scale.y = V / 150`, `visible = V > 0.5`.
- Finishes: change `material.color` (and roughness/metalness from `riser.model.json` `materials`) on `steel_satin` / `steel_polished` (body) and `wood` (handle and knob) over `--duration-base`. The four sets are listed in the manifest; never invent values.

**Light:** `<Environment files="/hdri/riser-studio-1k.hdr" />` (self-hosted, loaded by three-stdlib RGBELoader: drei `core/useEnvironment.js:146`; never `preset`). `<ContactShadows position={[0, 0.0005, 0]} scale={0.4} blur={2.4} far={0.2} opacity={0.6} />` — opacity 0.6 matches the posters' shadow pass (`compose.py --shadow-opacity 0.6`). No lights other than the environment.

**Camera and framing (poster parity):** use exactly the stills' math, `camera_for()` in `design/assets/blender/riser.py` (≈ line 786): vertical fov 30°, elevation 10°, target `camera.target_y_m` (0.0872 m), turning radius `camera.radius_m` (0.13297 m), `tanShort = min(tan(fov/2), tan(fov/2) × width/height)`, `distance = radius / sin(atan(tanShort × 0.92))` (the radius sphere is tangent to a cone that fills 92% of the short side), camera at `target + distance × (0, sin 10°, cos 10°)` looking at the target. Do not use `radius / (fill × tan)`: it places the camera ≈ 3% further and breaks AC-V5. Exploded: `exploded_target_y_m` 0.1535 and `exploded_radius_m` 0.15959 with the same formula, eased with the parts. Each still's `raw/stills/<id>.json` records `distance_mm`, `target_z_mm` and the projected points, so the TS framing can be unit-tested against it. The stage box is square on desktop so the poster and the canvas coincide (AC-V5).

**Drag:** pointer events on the canvas wrapper, `touch-action: pan-y`, 0.5° per CSS pixel horizontal, 8 px direction lock, `setPointerCapture`; `invalidate()` on every change; no OrbitControls (no zoom, no tilt).

**Watch it rise (before the scroll film; now chapter 02 of it, below):** a 140svh track after step 03; progress `p` from the track's `getBoundingClientRect()` on scroll (passive listener, one rAF), `V = 150 × p`. Each rendered frame projects the four tick heights (`measurements.graduations`, mm above the base) through the camera and writes `--tick-50-y` … into the stage's style (no React state). The readout text is updated through a ref; `aria-live="polite"` only receives the value when scrolling stops (300 ms idle).

## The scroll film (as built, INTERACTIONS.md § The scroll film)
- **Stage.** One `<Canvas>` in `.stage`, which becomes the film's sticky stage once the first frame has drawn (`.film.is-film`, set by RiserStage; before that, and without WebGL/JS/motion, the static stills layout is the page). Desktop: full-bleed, `top: var(--size-header)`, `100svh − header` tall. Phone/tablet: the stage box (`--size-stage-phone`) stays sticky above the text, which scrolls under it (opaque page colour) — the spec's full-bleed canvas with the object at y 0.28, with the lower part of the canvas never covering words.
- **Progress** (`RiserCanvas` scroll effect, passive): hero from the film root to `#rise`; steps from the first to the last `[data-film-step]` against the stage's middle line; the coffee track against step 04's sticky top; parts / glass / handle from `[data-film="…"]` against the middle line. `film()` (`src/lib/film.ts`) turns progress into a pose, the coffee, the four lifts and the overlay opacities; the render loop damps toward it (λ 5 camera, 9 coffee, 6 lifts, 7 turn) and calls `invalidate()` only while a value is more than its epsilon away.
- **Framing.** `camera.zoom = STAGE_ZOOM` and `camera.setViewOffset(side, side, side/2 − ox·w, side/2 − oy·h, w, h)`: the pose's square frame (the hero square's side) placed with its target at (ox, oy) of the canvas; the projection itself never changes (three 0.187 `PerspectiveCamera.js:353–378`). `camera.manual = true` keeps R3F from resetting the aspect (`events-e51d7528.esm.js:564`).
- **Keyframes beside the words (ART_DIRECTION checklist #13).** `besideText()` (film.ts) fits each specified keyframe at layout time: it slides the frame offset away from the chapter's text column (measured from `[data-film-text]`) as far as keeps the keyframe's subject inside the stage, then pulls the camera back only if the object still reaches the column. The object is every third vertex of the scene in world space; only points inside the stage's height count, so a close-up may crop the object at the top, bottom or far edge. The same function keeps the overlays inside the stage: the line labels left of the glass, the readout right of it, the part labels right of each part (on phones too).
- **Where the words change sides** (02 → 03, glass → handle) the camera swings across an empty stage: `.rise` gets a bottom padding of half the stage, `.parts` a top padding of half the stage + 0.35 × 200svh, the glass half a bottom padding of half the stage, the handle half (200svh) a top padding of half the stage + 100svh. `film()` reaches K3 by glass p 0.6 and K4 by handle p 0.5 and holds, so each chapter's words sit next to its keyframe.
- **Labels.** Tick leaders + readout (chapter 02), part labels (chapter 03, each shown once its part has lifted clear), the dimension line (K0 only) — projected every rendered frame and written as CSS custom properties on the stage (no React state per frame).

## Assets & media pipeline
- **Generated only by** `design/assets/blender/riser.py` (model, HDRI, stills) and `compose.py` (page colour + contact shadow). Commands and outputs: ASSET_PLAN.md. Re-export after any geometry change, then update the copy if a measurement moved (the unit test catches it).
- Stills → `bin/deos images optimize <raw> --out sites/riser/public/img --widths 640,1080,1440,1920` → AVIF + WebP srcsets; `<Picture>` with explicit `width`/`height`.
- The poster of the default finish is the LCP: `fetchpriority="high"`, `loading="eager"`, `sizes` matching the stage column.

## Performance budget
| Item | Budget | Current / evidence |
|---|---|---|
| Poster (LCP), 1440 w AVIF | ≤ 200 KB | measured after `images optimize` (ASSET_PLAN.md) |
| Fonts preloaded | ≤ 110 KB (Schibsted 400 + 800, 23.8 + 24.5 KB) | file sizes in `design/concepts/fonts/` |
| First-load JS (gzip) | ≤ 130 KB | builder measures `next build` output |
| 3D chunk (lazy) | ≈ 291 KB gzip | recipe measurement (esbuild) |
| `riser.glb` | ≤ 1.0 MB | 654,608 bytes, 15,644 triangles (`riser.model.json` → `glb`) |
| HDRI | ≤ 150 KB | `riser-studio-1k.hdr` ≈ 72 KB |
| Idle GPU | 0 draw calls when nothing moves | demand frameloop (recipe measurement: 0 idle) |
| LCP / CLS (Lighthouse mobile) | ≤ 2.5 s / ≤ 0.05 | measured at verify |

## Commands (dev / build / lint / start)
```
cd sites/riser && npm i            # pinned versions above, exact (no ^)
npm run dev                        # next dev -p 3002 (state.json appUrl http://localhost:3002)
npm run build                      # next build → out/
npm test                           # node --test (model numbers in copy, finish table, formatters)
npm run lint:types                 # tsc --noEmit
../../bin/deos serve riser         # static out/ on :3002
../../bin/deos verify riser --build --perf
```

## Constraints & known limitations
- **Film deviations from INTERACTIONS.md (by checklist #13, which outranks a keyframe):** K1's specified 0.62 R at x 0.32 puts the handle into the words' column; besideText slides the frame left first (x ≈ 0.17 at 1440 px) and keeps 0.66 R. On desktop the readout sits right of the glass (between the glass and the words); on phones and tablets it stays over the line labels, left of the glass, and K1 keeps room for it. The glass half is 150svh and the handle half 200svh (the spec says 100svh each) so that each half's words and keyframe are on screen together. Text columns: parts and glass in 1–5, rise and handle in 8–12 (as specified).
- **STAGE_ZOOM 1.05:** at the poster framing the object spans 0.627 of the square, not 0.65; the live camera zooms 5% (no change of position) to meet ART #2 (≥ 55% of 900 px desktop height, ≥ 250 px on a 390 px phone). The posters keep riser.py's framing; parity is tested at zoom 1.
- **`images.json`:** `bin/deos images optimize` rewrites `public/img/images.json` with only its own inputs, so `src/lib/images.ts` builds srcsets from the files in `public/img/` instead.
- **Part sizes:** `src/lib/sizes.ts` reads `lid_diameter_mm` etc. from the manifest and measures riser.glb only when a field is missing (an older export).
- **WebGL is required to turn the object.** Without it (and under reduced motion or Save-Data) the stage shows the four finish stills and the exploded still; there is no turning. [confirmed: INTERACTIONS.md reduced-motion table]
- **Transmission cost.** The glass renders a second pass. On coarse pointers the transmission buffer is 0.75 scale; there is no other quality switch (`PerformanceMonitor` is unreliable with demand frameloop, recipe failure modes).
- **Poster ↔ live differences that remain:** Cycles vs rasterised reflections (the live steel is a little flatter); the contact shadow is a blurred depth map, not a path-traced occlusion; on portrait phones the live framing is computed on the width, the posters are square — they coincide only when the stage is square.
- **Untested:** Safari/WebKit and real mobile GPUs. `riser.glb` was loaded and rendered with three 0.187.0 in Chromium/SwiftShader only (ASSET_PLAN.md § Validation: 15,644 triangles, 47 draw calls, no console messages).
- No Draco/Meshopt: 0.65 MB raw is under budget; compressing would add a self-hosted decoder.
- No analytics, no third-party requests (fonts, HDRI, decoder all self-hosted).
