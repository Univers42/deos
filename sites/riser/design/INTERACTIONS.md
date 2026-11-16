# riser — Interactions & motion
> Owner: motion-designer (played by claude, delegated by dlesieur; 2026-11-09, **revised 2026-11-16** for ART_DIRECTION's delta "Graduated, drawn"). Status: draft, awaiting approval.
> Recipes: `three-hero` (gate, poster, demand loop), `scroll-film` (keyframes, smootherstep, damping, `setViewOffset`), `light-and-depth` (contact shadow only); the line-art spike `docs/superpowers/spikes/2026-11-16-line-art/` (recipe `line-art-3d` is planned, not yet in `recipes/`).
> Numbers marked *(model)* come from `public/models/riser.model.json`. "AD" = `design/ART_DIRECTION.md`; its chapter table (K0–K5) and line table are the source of every position, scale, camera and line weight below.
> **What changed from 2026-11-09:** the film is re-keyed to K0–K5 and runs through chapter 05; the canvas is transparent and full-viewport; the hero arrives as a drawing; the specification returns to a drawing; DOF and AO on K1, K3, K4; capture parameters and the settle contract; the chapter-heading reveal is dropped.

## Motion principles for this brand
- **The camera tells the story; the object never performs.** No idle spin, float or bounce. The camera moves only because the visitor scrolled; parts move only because the film takes the brewer apart. [confirmed: AD § Motion appetite]
- **One signature, one device.** The signature is "Watch it rise" (chapter 02). The device is the height cut, used twice: drawing → object on load (hero), object → drawing on scroll (chapter 05). Things rise from the base: the coffee, the draw-on, the cut. Nothing else on the page animates beyond 120–240 ms UI feedback. [confirmed: AD]
- **Scroll is the timeline, never hijacked.** Native scroll; no smooth-scroll library, snapping or speed change. The glide is damping in the render loop. Scrolling back plays every frame in reverse: the film is a pure function of scroll progress, except the hero arrival, which plays once per page view. [confirmed]
- **Every frame is a true view.** Labels, dimension lines and the readout are projected from the model's numbers through the live camera in the same frame that draws the object. [confirmed]
- **Lines are ink, never effects.** Lines draw on, are cut, and hold. They never wiggle, glow, pulse or "scan". [confirmed: AD § Still excluded]
- **The static frame is still the design.** Without JS, under reduced motion, without WebGL2, with Save-Data or after a 3D error, every chapter shows its still in normal flow; nothing is hidden. [confirmed]

## Easing & duration (token → use)
| Token / constant | Value | Use |
|---|---|---|
| `--duration-fast` · `--ease-out` | 140 ms · cubic-bezier(0.2, 0, 0, 1) | link and button colour; focus ring; a dimension number's fade-in (arrival and chapter 05) |
| `--duration-base` · `--ease-out` | 240 ms | finish swap (material values interpolate); menu sheet; still swaps without WebGL |
| `--duration-complete` · `--ease-out` | 240 ms | skip-on-input: the rest of the arrival completes |
| `--duration-slow` · `--ease-out-expo` | 600 ms · cubic-bezier(0.16, 1, 0.3, 1) | poster → live canvas crossfade (arrival paths B and C only) |
| `--duration-explode` · `--ease-out-expo` | 900 ms | "Take it apart" / "Put it together" (chapter 01) |
| `--duration-draw` | 900 ms | arrival: the visible edges draw on (t 0–900) |
| `--duration-draw-hidden-delay` | 300 ms | arrival: the hidden edges start this late and end with the visible ones (t 300–900) |
| `--duration-edge-lead` | 160 ms | arrival: the leading band thins `--border-edge-lead` 2.5 px → `--border-edge` 1.5 px when the draw-on ends |
| `--duration-dimension` | 400 ms | arrival: the 174.4 mm line extends (t 900–1300) |
| `--duration-cut` | 1400 ms | arrival: the cut rises base → knob (t 1300–2700) |
| `--ease-cut` | cubic-bezier(0.5, 0, 0.5, 1) | the CSS stand-in for smootherstep in the 2D cut and the 2D draw-on (arrival paths B and C); its maximum error is 0.0087 of the travel (tokens.json) |
| smootherstep `t³(6t² − 15t + 10)` (code) | — | every live camera segment, part lift, cut, draw-on front, dimension draw and in-scene opacity ramp: everything starts and ends at rest |
| linear (code) | — | the coffee `V = 150 × p`: the scroll is the pour [confirmed as built, `film.ts:79`] |
| damping λ (code, `MathUtils.damp`) | 5 camera (az, el, scale, position, datum, fov, DOF focus) · 7 drag turn · 9 coffee · 6 lifts, cut, draw fractions, opacities, post weights | every rendered frame toward the film's target; `dt = min(delta, 0.1 s)` (`RiserCanvas.tsx:308`) |

- Line weights, dashes and offsets come from tokens too: `--border-silhouette` 2 px, `--border-edge` 1.5, `--border-edge-lead` 2.5, `--border-seam` 2, `--border-hair` 1 (hidden, centre, dimension and extension lines); `--stroke-hidden` 5 / 4 and `--stroke-centre` 16 / 4 / 2 / 4 (CSS px, screen space); `--size-tick` 13, `--size-extension-gap` 4, `--size-extension-overrun` 6, `--size-centre-overrun` 12. The canvas reads them once at mount, the same way it reads the duration tokens today (`ease.ts`). [confirmed: tokens.json, 2026-11-16]
- The arrival's durations are read from tokens, not typed into the render loop. With `--duration-*` at 0 (reduced motion) the arrival never runs anyway (§ Reduced-motion plan). [confirmed]

## Load sequence
1. **HTML first, nothing hidden.** The h1, deck, finish radios, price line, actions, control row and every chapter's text are server-rendered and visible at first paint. The poster `img` (`poster-{body}-{wood}`) is in the DOM with its alt text. [confirmed]
2. **The gate decides before paint** (inline script, recipe `three-hero`): reduced motion, Save-Data or no WebGL2 → the still path (poster visible, no 3D request). Otherwise `data-stage="live"`: the poster and the 174.4 mm line are held back (clipped to zero height, not `display: none`, so they stay in the accessibility tree), and the stage is empty: the h1 and the deck alone. [recommendation]
3. **The 3D starts at once on the home page** (the hero is in view at load): the R3F chunk, `riser.glb` and the studio light. A `preload` for the GLB is recommended (`as="fetch"`, `crossorigin`). [recommendation]
4. **Lines ready**: the GLB is parsed, the crease edges are built (33–58 ms once, spike; build them per mesh with a yield between meshes so no task exceeds 50 ms), and the K0 silhouettes are computed (4–6 ms). **Solid ready**: the PBR and transmission programs are compiled (`renderer.compileAsync`), the environment and textures are uploaded. [recommendation]
5. **The arrival plays** by one of three paths (§ The hero arrival). The film switches on (`.is-film`) as soon as the live solid is ready (on path A during the arrival, on B and C later): chapters 02–05 change from stills to their tracks. When that switch happens below the hero, the browser's scroll anchoring keeps the visible content in place. [open: Safari's scroll anchoring is UNVERIFIED]
6. **LCP.** On the live path the LCP candidate is the h1 (text), because the poster is held back. On paths B and C the poster becomes visible at ≈ 2.4–3.8 s; whether Chromium then reports it as a late LCP entry is UNVERIFIED and must be measured (`bin/deos verify riser --perf`). [open, for the performance-engineer]

## The stage
- **One canvas, transparent, full-viewport** (100vw × 100svh, under the header), from the top of the hero to the end of chapter 05. The page's own grounds (page, the `sunken` parts band) show around and through the glass. [confirmed: AD § The stage]
- **Release.** The stage is fixed in the viewport until chapter 05's progress reaches 1, then it moves up with the page at scroll speed: the drawing and its dimension labels scroll away together, with no fade and no last camera move. Built as a sticky stage inside a root that ends `--film-half` (`(100svh − header) ÷ 2`, `globals.css:307`) below the end of chapter 05's track, so the release falls exactly at p = 1. [confirmed: AD; build: recommendation]
- **Layers:** section grounds → the home h1 (`--z-backtype`) → the canvas (`--z-stage`) → projected labels, dimensions and the readout, DOM/SVG and `aria-hidden` (`--z-overlay`) → body text and controls (`--z-content`) → on phones, the band (`--z-band`) → the header (`--z-header`). [confirmed: AD § Layer order; tokens.json]
- **Projected overlays** are written to CSS custom properties from the render loop and move with `transform` only. No React state per frame. [confirmed as built]
- **Pointer events:** the stage takes pointer input only while chapter 01 holds (drag to turn). Otherwise `pointer-events: none`. [confirmed as built]

## The film: K0–K5
### The pose
A keyframe is `{ az, el, fov, S, X, datum }`. The camera is solved from it every frame, as a pure function in `film.ts`, unit-tested with `node --test`. [recommendation]
- **az, el**: degrees, in `camera.ts`'s convention: +az moves the camera towards +x; K0 = 0°, the poster. *(model: the handle's azimuth is +60°, the printed lines' −20°, from `riser.py:37-40`: HERO_YAW −30°, A_HANDLE 0°, A_TICKS −80°.)*
- **fov**: vertical, degrees.
- **S (scale)**: the object's projected height ÷ the viewport height, from the knob top (0, 174.4 mm, 0) to the foot's point nearest the camera. This is what the critic measures on a screenshot. The camera distance is solved so S holds at any fov. Above 1, the object is cropped.
- **X (position)**: the turn axis's screen x ÷ the viewport width.
- **datum**: one model point and the screen y it lands on. The frame is placed by `camera.setViewOffset` as a pure translation (no change of fov), so X and the datum are exact in px. [confirmed method: `RiserCanvas.tsx:396`]
- **Interpolation** between two keyframes: az, el, X and the datum linearly; S and `tan(fov/2)` in log space (an even zoom rate); all through smootherstep of the segment's progress. Near and far planes track the distance (`near = max(0.005 m, d − 0.25 m)`, `far = d + 0.25 m`) so the hidden-line depth test stays exact at K5's long distance. [recommendation]
- **Fitting.** `besideText` (`film.ts:148`) may move X by ± 0.03 and S by ± 5% (AD tolerance) to keep the object ≥ 24 px clear of the chapter's words. If it cannot, that is a build finding, not a silent pull-back. [recommendation]

### Keyframes (desktop, 1440 × 900, header 64 px)
| K | az · el · fov | S | X | datum | Style at the hold | Post | Contact shadow |
|---|---|---|---|---|---|---|---|
| K0 hero | 0° · 10° · 30° | 0.74 (fitted to the h1 rect, ≤ 0.80, rule O1) | 0.57 | knob top → 24 px under the header | solid (after the arrival) | none | 0.6 |
| K1 rise | −20° (the printed lines face the camera) · 4° · 30° | 1.12 | **0.81** (mirrored; the handle bleeds off the right edge) | knob top → 24 px under the header | solid, coffee | DOF + AO | 0 (base out of frame) |
| K2 parts | **−70°** · 14° · 30° | **0.50** | 0.66 | the lifted lid's knob top → 16 px under the header | solid + ghost | none | 0.6 |
| K3 glass | +20° · 38° · 30° | 2.0 | 0.30 | the rim's far edge → 24 px under the header | solid, **lid lifted out of frame** | DOF + AO | 0 |
| K4 handle | handle − 115° (≈ −55°) · 6° · 30° | 1.8 | 0.70 | midpoint of the valve (33.0 mm) and the handle's centre → the stage middle | solid | DOF + AO | 0 |
| K5 spec | handle − 90° (≈ −30°, Blender's front view) · 0° · **0.5°** | 0.62 | 0.27 | z 87.2 mm (the turn-axis centre) → the stage middle | line art + dimensions | none | 0 |

Notes on the table:
- **K1 az.** The AD writes "≈ 0°" and "printed lines facing the camera". The lines face the camera at −20° *(model)*. The motion spec uses −20°. [open: creative-director to confirm]
- **K2 az.** The AD writes "+70°", and its own critic proxy says the handle points "away to the right". In `camera.ts`'s convention, +70° points the handle *at* the camera (cos 10° = 0.98 towards the lens), and −70° points it away to the right (sin 130° = 0.77 right, cos 130° = −0.64 away). The motion spec follows the checkable proxy: −70°. This also keeps the handle out of the way of the part labels, which run left. Either sign passes the framing rule (K1 → K2: 50°; K2 → K3: 90°). [open: creative-director to confirm]
- **K2 scale.** 0.52 makes the lifted stack 0.915 × 900 = 824 px tall, in the 836 px under the header, which crops the contact shadow. 0.50 is inside the AD's ± 5% and leaves 792 px for the stack and its shadow. [recommendation]
- **K3 lid.** "Looking down into the chamber" at 38° and the rim dimensions need the rim exposed. In chapter 04a the basket, seal plate and upper close, but **the lid stays lifted** (out of frame above). It returns in chapter 05, during the K4 → K5 move. [recommendation; it follows from the AD's K3 row]
- **K5 fov.** At the AD's ceiling of 8°, the base circle still projects as a 13 px ellipse and the rim as an 8 px one (camera ≈ 2.0 m away, the base 87 mm below the eye). That fails checklist #14 ("the rim and the base are straight horizontal lines"). At 1.0° (≈ 16 m) the base ellipse is 1.6 px, so its dashed far half peeks out above the 2 px solid line. At **0.5°** (≈ 32 m) the base is 0.8 px and the rim 0.5 px: each far half lies under its near half, and the drawing reads as a true elevation. [recommendation, derived]
- **Positions at 1440.** At S 2.0 the rim is 867 px wide. X 0.30 puts its right edge 22 px *into* column 8, so `besideText` will settle near X 0.27, with a 5% left bleed (the AD allows 15%). At K4, the spout and boiler reach x ≈ 580 against the words' edge at 597 + 24, so expect X ≈ 0.73. Both are inside ± 0.03. [derived]

### Tracks and progress (desktop and phones, same svh)
Each chapter's progress is `p = (line − top) ÷ height` of its track, from `getBoundingClientRect()` in one passive scroll listener (as built, `RiserCanvas.tsx:240-266`). By default, `line` is the stage middle, `header + (innerHeight − header) ÷ 2` (482 px at 900). The hero uses `line = header`. The rise track uses the sticky readout's top. Every range below is eased by smootherstep unless marked linear. [confirmed method; ranges: recommendation]

| Chapter · track (min length) | p range → what happens |
|---|---|
| **01 Hero** · from the film root's top: the hold, then a **100svh** move (≈ 200svh at 1440 × 900) | **Hold K0** until the hero's last control has scrolled above the header line (desktop) or under the band (phones). This boundary, `holdEnd`, is measured on layout, not a fixed fraction (it was 0.40 as built), so the controls never go dead while still on screen. The arrival plays during the hold; drag, Turn and Take it apart work. **Then K0 → K1 over the next 100svh** (call it the move's m, 0 → 1): the object moves right (axis 0.57 → 0.81; the handle leaves across the right edge), scales × 1.51 and lowers 6°. Its left extent never comes nearer than x ≈ 640, the K0 spout and boiler, so chapter 02's words in columns 1–5 may arrive from below during the move. [derived] Over m 0–0.10 the 174.4 mm line fades out. Over m 0–0.33 the contact shadow fades out. Over m 0–0.50 any turn or explode from chapter 01 damps back to 0. Over m 0.75–1 DOF and AO ramp in. Over m 0.85–1 the four line labels fade in: they are true only once K1 has arrived. |
| **02 Watch it rise** · intro + steps 01–03 (3 × 70svh) | **hold K1** while the steps scroll past in columns 1–5, with the four line labels already shown (they faded in at the end of the move; as built they faded in over the steps' p 0.6–1.0, while the camera was still descending). |
| **02 Watch it rise** · step 04, `#rise-track` (`--size-rise-track` 140svh) | **hold K1**; **0–1: V = 150 × p ml (linear)**, the readout riding the surface (§ Watch it rise). At p = 1, 150.0 ml holds until chapter 03 starts. |
| **03 Five parts** · `#parts` (200svh, `sunken` band) | **0–0.35 K1 → K2**: the object passes over the band's top edge, half on page, half on sunken, for ≈ 0.66 of a viewport of scroll. **0–0.10** DOF and AO ramp out. **0–0.20** the coffee drains, V → 0. **0–0.15** the line labels fade out. **0.15–0.35** the contact shadow fades in. Part *i* (0 lid … 3 basket) lifts over [0.15 + 0.12 i, 0.45 + 0.12 i], top-first (as built). Each part's label fades in once its part has lifted 30–70% (as built). **0.48–0.58** the ghost fades in. **0.81–1 hold K2**. |
| **04a Glass up close** · `#glass` (150svh) | **0–0.60 K2 → K3**. **0–0.08** the ghost fades out. **0–0.15** the part labels fade out. **0–0.20** the contact shadow fades out. Over 0–0.25 the basket, seal plate and upper close, bottom-first (basket over 0–0.13, upper by 0.25); the lid stays lifted. **0.45–0.60** DOF (focus: the near rim) and AO ramp in. **0.60–0.68** the two rim dimensions draw. **0.60–1 hold K3**. |
| **04b Handle up close** · `#handle` (200svh) | **0–0.08** the rim dimensions fade out. **0–0.50 K3 → K4**; DOF focus travels rim → ferrule with the camera. **0.50–0.58** the "10°" arc and the two labels draw. **0.50–1 hold K4**; the compact finish radios work here. |
| **05 Specification** · `#specification` (**160svh**, new) | **0–0.08** the handle labels fade out. **0–0.12** DOF and AO ramp out. **0–0.40 K4 → K5**: the fov flattens 30° → 0.5° while the distance grows (≈ 0.18 m → 32 m) to keep S continuous (1.8 → 0.62, log); the object swings 25° to exact profile. **0–0.30** the lid lowers onto the rim. **0.40–0.62 the cut sweeps knob → base** (§ The specification). **0.60–0.64** the centre line draws. **0.62–0.82** the dimensions draw. **0.82–1 hold K5**. **At p = 1 the stage releases.** The AD's boundaries (0.35 / 0.60 / 0.80) are moved by ≤ 0.05, inside its ± 0.1, to give the strongest move of the film 64svh instead of 56. |
| Closing band, footer | off the stage; the drawing has scrolled away with the page |

- **The hand-over rule (every move).** Words never cross the object. The outgoing chapter's words leave before the object moves into their columns; the incoming chapter's words enter only into columns the object has already left, with its silhouette + 24 px. The design-engineer builds this with section padding, as already done for chapter 03 (`globals.css:309`, `padding-block-start: calc(var(--film-half) + 0.35 * 200svh)`). It is checked by the overlap test (`knowledge/motion/3d-scroll-sites.md` § How to VERIFY, step 3) at 10 scroll positions per hand-over. [confirmed: AD § Motion appetite, "never passes over body text"; method: recommendation]
- **Move lengths.** The scroll-film recipe asks ≥ 100svh per camera move. K0 → K1 (100svh) and K3 → K4 (100svh) meet it. K2 → K3 (90svh), K1 → K2 (70svh, as built) and K4 → K5 (64svh) are shorter, and λ 5 damping stretches each into a glide. If the motion strip or a real-browser recording shows any of them hurried, lengthen that chapter's track, not the damping. [recommendation]
- The framing rule still passes with K1 mirrored and K2 at −70°: K0 → K1 is centre → right and × 1.51 (2 axes); K1 → K2 is × 2.24 and 50° (2 axes; both are right); K2 → K3 is right → left, × 4.0 and 90° (3 axes). [derived]

### Holds, for capture
A hold is a progress value inside a chapter's hold range, where every target is constant. The page computes each hold's scroll position by inverting the progress function above. It exposes them as `window.deosHolds()`, which returns `{ K0, 'rise-50', 'rise-100', K1, K2, K3, K4, K5 }` in CSS px, as integers, recomputed on resize. [recommendation]

| Hold | Progress | The critic should see |
|---|---|---|
| K0 | hero p 0 (scrollY 0), after the arrival | solid object over the h1, the 174.4 mm line |
| rise-50 · rise-100 | rise track p 1/3 · 2/3 | readout 50.0 · 100.0 level with that printed line |
| K1 | rise track p 1.0 | 150.0 ml, four labels, DOF |
| K2 | parts p 0.90 | stack lifted, ghost, five labels, the boiler row active |
| K3 | glass p 0.80 | rim from above, "2.2 mm", "Ø 84.0 mm", DOF |
| K4 | handle p 0.75 | handle, ferrule, valve, "10°", the two labels, DOF |
| K5 | spec p 0.91 | the elevation, every dimension, the centre line |

## The hero arrival: drawing → object (on load, once per page view)
Times run from the first frame that shows the drawing. All of it happens while the hero holds (before `holdEnd`). [confirmed: AD timeline]

| t (ms) | What happens |
|---|---|
| 0–900 | **Visible edges draw on from the base upward.** The reveal key is the vertex's height in the *assembled* brewer. The front `h_v` = smootherstep(t ÷ 900) × 174.4 mm. Lines below the front are drawn; the newest 6% of the height behind the front is the 2.5 px leading edge, thinning linearly to 1.5 px at 6% behind it. |
| 300–900 | **Hidden edges draw on** with their own front, `h_h` = smootherstep((t − 300) ÷ 600) × 174.4 mm. |
| 900–1060 | The leading band, now at the knob, thins 2.5 → 1.5 px. |
| 900–1300 | **The 174.4 mm dimension line** extends base → top (smootherstep, 400 ms). Its extension lines are drawn with it. Its number fades in over 140 ms when the line arrives (1300–1440). |
| 1300–2700 | **The cut rises base → knob**: c = smootherstep(u), with u = (t − 1300) ÷ 1400. Below the cut: solid steel, glass and wood. Above it: the drawing. At the cut: the **2 px cobalt seam**, the outer contour of the section (an ellipse at K0, el 10°). The contact shadow's opacity is 0.6 × smootherstep(u ÷ 0.2). The h1 behind the glass is seen through real glass below the cut and between lines above it. |
| 2700 | **Settled: solid**, with no lines but the 174.4 mm dimension. `deosSettled()` can turn true. |

- **The cut is measured in the assembled brewer's height.** A part is solid where its *assembled* height is below the cut, so a part lifted by "Take it apart" during the arrival keeps its own section. At c = 1 the clipping is off (all solid); at c = 0 the solid is not drawn. [recommendation]
- **Below the cut, no hole.** A clipped closed solid (handle, knob, valve) must not show the page through it. The spike shows a page-coloured gap in the handle (`mixed-cut-045.png`). Shells (boiler, glass) show their real inner surface. [recommendation; the cap's colour is open, below]
- **Skip on input.** A pointer down on the stage, a control, any key, or a scroll of more than 8 px from where the arrival started completes the rest in 240 ms (`--duration-complete`, `--ease-out`). Every unfinished channel (h_v, h_h, the dimension, c, the shadow) goes from its current value to its end value. The input's own action starts at once: a turn turns, the explode lifts, the scroll scrolls. [confirmed: AD; mapping: recommendation]
- **Three paths** (the AD's 2D fallback, made exact). [recommendation]
  - **A, live:** the lines are ready ≤ 1200 ms after first paint, and the solid is ready by t 1300. Everything plays as above. If the solid is ready later than t 1300 but before t 2400, the drawing holds with its dimension and the cut starts when it is ready.
  - **B, live lines, 2D cut:** the solid is not ready by t 2400 (1500 ms after the draw-on ends; AD). The cut plays in 2D over `--duration-cut` on `--ease-cut`. The poster is revealed upward, and the canvas (lines only) is hidden downward, along **one straight screen line**. Both are compositor-only counter-translated clips. The seam is a 2 px cobalt bar masked by the poster's own alpha (`mask-image`), so it shows only across the object. When the live solid is ready, the canvas switches to solid under the full poster, and the poster fades out over 600 ms. K0 is the poster's framing, so nothing moves.
  - **C, 2D:** the lines are not ready 1200 ms after first paint. `drawing-hero.svg` (same K0 framing, same weights; asset-director) draws on in 2D over `--duration-draw` on `--ease-cut`, with a straight front and a duplicated 2.5 px band. Its hidden-line group starts `--duration-draw-hidden-delay` late. Then the cut plays as in B. The canvas joins later at the solid state, as in B.
  - **Never** solid → drawing → solid. Once the poster or the solid has been seen, the arrival never restarts.
- **No arrival** when: the page loads scrolled past `holdEnd` (restored scroll, a hash link); `?hold=` is set; or the still path is active.
- **Reduced motion, Save-Data, no WebGL:** no drawing, no cut. The solid alpha poster sits over the h1, with the 174.4 mm line. [confirmed: AD]

## Watch it rise (the signature, chapter 02)
- K1 holds for the whole chapter. Over the rise track the coffee climbs `V = 150 × p` ml (linear), damped at λ 9. It is computed from 4.881 ml per mm *(model)*: the surface height is `z = 70.5 + V ÷ 4.881` mm, which puts 50 / 100 / 150 ml on the printed lines at 80.74 / 90.99 / 101.23 mm *(model)*. It stops at 150.0 ml (AD). [confirmed]
- **The readout rides the surface.** Its baseline is the projected y of the surface's point on the inner glass wall at the printed lines' azimuth (the point where the surface meets the printed line), so at 50.0 / 100.0 / 150.0 the baseline sits on that printed line (± 4 px, checklist #22). Its y moves by `transform` from the render loop, in the same frame as the coffee. Martian Mono 500, `tabular-nums`, so the width never jitters. [recommendation]
- **The four line labels** sit at the glass's **left** wall − 12 px, right-aligned, level with their projected printed lines (± 2 px). Each is marked "passed" once the surface reaches it (as built). The readout and its unit sit left of the labels, 16 px clear, in the lane between the steps column + 24 px and the glass. [confirmed: lead decision 2026-11-16; AD 02 row being updated]
- **The live region** hears the value once the scroll has stopped for 300 ms (as built). [confirmed]
- **The handle conflict, resolved by the mirror.** The ticks and the handle are 80° apart *(model)*, so wherever the printed lines face the camera, the handle points right. At the AD's original X 0.19 it reached 184 px into the steps column and lay under the readout below ≈ 66 ml. At X 0.81 it bleeds off the right edge (tip ≈ x 1919; the glass's right wall is at x 1409). The lane runs from 621 (columns 1–5 + 24 px) to the glass's left wall at 924, 303 px. The readout (56 px), its unit, the 16 px gap, the labels and the 12 px gap need ≈ 291 px. The spout and boiler (x ≥ 876) stay below the lane (z < 60 mm against the 0 ml level at 70.5). [resolved: lead decision 2026-11-16; numbers derived from `riser.py:37-91`, ± a few px]

## The ghost (chapter 03)
- The assembled brewer's outer silhouette only: `muted`, 1 px, dashes 5 / 4, at the assembled position. It fades in over parts p 0.48–0.58, once the mean lift reaches 50%, and out over glass p 0–0.08. [confirmed: AD; ranges derived]
- It is depth-tested against the solid parts, so it shows only in the empty space the parts have left. It never draws over steel, and it never doubles the boiler's own outline. [recommendation]
- It never covers a label. At K2 the label boxes end ≈ 100 px left of the ghost's box (labels from x ≈ 621, the ghost from x ≈ 830). [derived]
- Its silhouettes are computed once at K2 (the camera holds while it shows) and recomputed per frame only during its fade-out, while the camera moves. [recommendation]

## The specification: object → drawing (chapter 05, scroll-driven, reversible)
- **p 0–0.40:** the camera moves K4 → K5 (above) and the lid lowers onto the rim over 0–0.30. The object is solid throughout, and DOF and AO are gone by 0.12. [recommendation, inside the AD's ± 0.1]
- **p 0.40–0.62: the cut sweeps knob → base.** c goes 1 → 0, eased by smootherstep and damped at λ 6. Above the cut the drawing (visible solid, hidden dashed, silhouettes); below it the solid. The seam is a straight 2 px cobalt line, since el is 0. At both ends c snaps exactly to 0 or 1, so no seam shows at a hold (AD § Accent area). [confirmed: AD]
- **p 0.60–0.64:** the centre line draws base → 12 px past the knob, with its "℄" mark (`muted` 1 px, dash-dot 16 / 4 / 2 / 4).
- **p 0.62–0.82: the dimensions draw in order.** Each extends from its first end to its second, with its extension lines (smootherstep over its slot). Its number then fades in over the next 0.02 of p.

  | Slot (p) | Dimensions |
  |---|---|
  | 0.62–0.67 | height **174.4** (left) |
  | 0.66–0.74 | ordinates from the base datum, bottom to top: valve **33.0**; **80.7 — 50 ml**, **91.0 — 100 ml**, **101.2 — 150 ml**, **111.5 — 200 ml** (0.016 apart); glass height **71.6** |
  | 0.73–0.80 | widths and diameters: **183.2** (spout tip → handle tip), **Ø 92.0**, **Ø 84.0** |
  | 0.78–0.82 | the handle's tilt **10°** (arc) |

- **p 0.82–1: hold.** The caption "Drawing — front elevation, dimensions in mm." is in the DOM from the start (not animated). [confirmed: AD]
- **Reversible:** scrolling up undraws the dimensions, raises the cut, unflattens the camera and lifts the lid, frame for frame. [confirmed]
- **Line widths are CSS px at any DPR:** `LineMaterial.resolution` is set to the canvas's CSS size (`LineMaterial.js:241-245`: the offset is divided by `resolution.y`). Dashes are in world units (`instanceDistanceStart × dashScale`, `LineMaterial.js:106`). So `dashScale` is set from the hold's px per mm, giving 5 / 4 px (± 1 px) at each hold. [verified in three 0.187.0; dash approach: recommendation]

## Post-processing (DOF and AO, close-ups only)
- **Where:** K1, K3 and K4 only, never on line art or at K0, K2 or K5 (AD). A weight `w` (0–1) per chapter ramps with the camera, using the ranges in the track table. `w` scales the DOF's blur and the AO's intensity. At `w = 0` the passes are removed from the chain and the scene renders direct, so there are no extra passes at the other holds. [confirmed: AD; ramps: recommendation]
- **Focus:** K1, the front wall at the printed lines; K3, the near rim; K4, the ferrule. Between K3 and K4 the focus point travels with the camera (λ 5). [confirmed: AD]
- **Drop order** if the perf floors fail: AO first, then DOF. The contact shadow and the light stay (AD). This is a **build-time** decision from a real-device trace by the performance-engineer. There is no runtime frame-time monitor: the loop idles on demand, and SwiftShader captures would trip one. [recommendation]
- **Phones:** no DOF and no AO. [recommendation, per `knowledge/layout/3d-composition.md` § Mobile composition]
- **Transparent canvas:** the composer must keep alpha. At K1, K3 and K4 the canvas pixels outside the object must equal the page (#eef0f3) on a capture, and AO must draw nothing on empty pixels (AD). [open: UNVERIFIED with `postprocessing` on an alpha canvas; not installed in any site]

## Capture parameters (for the critic and QA)
| Parameter | What it does |
|---|---|
| `?hold=<id>` | `id` ∈ K0, rise-50, rise-100, K1, K2, K3, K4, K5. After the stage is ready (or at once on the still path), it sets `history.scrollRestoration = 'manual'` and scrolls instantly to `deosHolds()[id]`. The arrival is skipped. The damped values start at their targets ("loaded mid-page: start there", `RiserCanvas.tsx:341`), so the first frame is the hold. On the still path, `deosHolds()` returns the positions that put each chapter's still in the middle of the viewport below the header (rise-50 and rise-100 equal K1), and `?hold` scrolls there. |
| `?arrival=<c>` | `c` ∈ [0, 1] is the **cut height** as a fraction of 174.4 mm. It freezes the arrival there, with the draw-on and the dimension complete. `?arrival=0.5` gives the cut at 87.2 mm with its seam (checklist #13); `?arrival=0` gives the whole drawing with its dimension; `?arrival=1` gives the settled solid. The shadow follows u = smootherstep⁻¹(c). The freeze **forces path A** (it waits for the live solid; there is no 2D fallback) and **ignores skip-on-input**, so capture's scroll-through cannot unfreeze it. It applies only while the hero holds (before `holdEnd`); past it the film's own style shows. Ignored on the still path. |
| `?draw=<d>` | `d` ∈ [0, 1] freezes the draw-on with the visible front at d × 174.4 mm and the hidden front at its matching time (d = 0.5 → hidden at 25%); no dimension, no cut. Same rules as `?arrival`. |
| `window.deosHolds()` | returns the hold scroll positions (above) |
| `window.deosSettled()` | below |

- **The engine shoots the holds.** On any page that exposes `window.deosHolds()`, `bin/deos capture` and `bin/deos verify` take one settled shot per hold at desktop and mobile: `<vp>/holds/hold-<id>.png`, plus `holds-<vp>.jpg` side by side. No flag is needed. [confirmed: `capture.ts:145-160, 265`; engine npm test 90/90 per the lead, 2026-11-16]
- **`?hold=` stays** for the Playwright MCP and for humans: navigate to `/?hold=K3`, poll `deosSettled()`, then take a viewport screenshot. `bin/deos capture riser --url 'http://localhost:3002/?arrival=0.5'` freezes the arrival for the first fold. [confirmed]
- **Motion strips** cover at most 6 viewports of scroll (`capture.ts:136`): with a ≈ 200svh hero, that is chapter 01, the K0 → K1 move and the start of chapter 02. Later hand-overs need the holds above and the Playwright MCP. [confirmed: `capture.ts:136`]

## The settle contract: `window.deosSettled()`
Returns `true` if, and only if, one of these holds:
1. **The still path is active** (reduced motion, Save-Data, no WebGL2, a 3D error, a lost context).
2. **The live stage has arrived**, which means all of the following:
   - **Ready:** the film is on (`.is-film`). The solid programs are compiled and the model has drawn. Route 1's scene h1, if used, has finished its text layout.
   - **No arrival in progress:** it is completed, skipped, or frozen by `?arrival` / `?draw` with the frozen frame drawn. Path B's or C's poster → canvas crossfade has ended. The wait for the lines (an empty stage) also counts as "in progress".
   - **No timed tween is running:** finish (240 ms), explode (900 ms), skip-on-input completion (240 ms), a number's fade (140 ms). **No drag is in progress.**
   - **Every damped channel is within its ε of its target and has snapped to it** (table below).
   - **The frame that applied those values has rendered**, and no frame was requested after it. The overlays (labels, dimensions, readout) were written in that frame. If a line layer is visible, its silhouettes were rebuilt for that frame's camera.

| Channel | ε (snap below it) | Why (≤ 0.25 CSS px at 1440 × 900 where it matters most) |
|---|---|---|
| az, el, drag turn | 0.01° | the handle tip, 132.3 mm from the axis at K4 (9.3 px/mm): 0.21 px |
| S | 1e-4 relative (`|ln S − ln S*|`) | ≤ 1000 px from the frame's centre: 0.1 px |
| X; datum y | 1e-4 of the width / height | 0.14 px / 0.09 px |
| fov | 1e-4 relative (`ln tan(fov/2)`) | perspective only; S is held separately |
| coffee V | 0.05 ml, **and** the readout's text equals the target's text | 0.01 mm of surface: 0.06 px at K1 |
| part lifts | 1e-4 of each offset | ≤ 0.013 mm |
| cut c | 1e-4 of 174.4 mm; exact 0 or 1 at holds | 0.07 px at K0; no seam at a hold |
| draw fractions (arrival, dimensions, centre line) | 2.5e-4 | the 174.4 line at K5 is 558 px: 0.14 px |
| opacities (contact shadow, ghost, labels, numbers, post weights, the phone band's sunken layer) | 1e-3 | below one 8-bit step (1/255) |
| DOF focus distance | 1e-4 relative | — |

- **Settle time** for a one-viewport jump: ≤ 2 s of damped time (az 90° at λ 5: ln(9000) ÷ 5 = 1.8 s; S × 4: 1.9 s; coffee 150 ml at λ 9: 0.9 s; the cut at λ 6: 1.5 s). These epsilons are looser than the built 1e-4° / 1e-6 m, which saves about 0.9 s per move and keeps SwiftShader captures under the 6 s cap. [derived; SwiftShader frame times are UNVERIFIED, so read `scene.maxMs` in the capture manifest]
- `dt` stays capped at 0.1 s (`RiserCanvas.tsx:308`), so the first frame after idle never jumps. [confirmed]

## Micro-interactions by component
**Viewer (chapter 01 only, while the hero holds)** [confirmed as built, unless marked]
- **Drag to turn:** horizontal only, 0.5° per CSS px, damped λ 7, no limit. `touch-action: pan-y`: a gesture that moves 8 px vertically before 8 px horizontally belongs to the browser. `grab` / `grabbing` cursor on fine pointers, only while chapter 01 holds.
- **Turn left / Turn right** (44 × 44 px): ± 45° per press, damped. While either has focus, ← → do the same and Home returns to 0°. The angle readout updates; the live region says "Turned to {angle}°" once the turn settles.
- **Take it apart** (`aria-pressed`): the parts lift to `explode_offsets_mm` *(model)* over 900 ms (`--ease-out-expo`). The frame eases in the same 900 ms to S 0.50, with the lifted knob 24 px under the header and the axis unchanged, so the stack never reaches the deck. The h1 may pass behind the lifted parts (AD). The 174.4 mm line hides, since it is not true of a stack. Label: "Put it together". When the film takes over (past `holdEnd`), the toggle resets without an announcement. [frame: recommendation]
- **Finish radios** (Body: Steel, Graphite; Handle and knob: Walnut, Ash): 28 px swatches; the material values interpolate over 240 ms; `history.replaceState`; every still's `src` and alt swap; the live region says "Graphite and ash". The compact repeat at K4 (chapter 04b) shares the same state.
- **Hover:** no motion on the model. Buttons change fill in 140 ms.

**Page** [confirmed as built]
- Links: the underline thickens 1 → 2 px (140 ms).
- Primary button: `--color-accent-default` → `--color-accent-press` on hover and active; active nudges 1 px down. Focus: 2 px `--color-focus` ring, 3 px offset.
- Parts list: the row whose part is moving (or last arrived) shows its number in the accent.
- Menu (phones): the sheet fades in and slides 12 px (240 ms); focus moves to the first link; Escape closes it and returns focus.
- Register form: errors appear without animation; the success message replaces the form and takes focus.

**Chapter headings:** no reveal (the 2026-11-09 `text-reveal` on the h2s is dropped). The words arrive by native scroll onto a settled object, and the AD's appetite allows only the camera, the signature and the device. [recommendation]

## Pointer response
None beyond drag to turn at K0: no tilt, no parallax, no cursor effects. [confirmed: AD § Still excluded]

## Phones (< 1024 px; frames at 390 × 844)
- **The sticky band:** from the header's bottom edge to 50svh (`--size-stage-band`, ≈ 358 px at 844). Its ground is opaque CSS; the transparent canvas is inside it. Copy scrolls in the lower half and slides under the band's lower edge. The band releases at the end of chapter 05, like the desktop stage. [confirmed: AD § Phones]
- **The sunken ground in the band:** while `#parts` passes under the band, a `sunken` layer inside the band follows that section's top and bottom edges (a `transform` from the same scroll read; a CSS view timeline where supported). The band's ground continues the page's edge instead of switching colour. [recommendation]
- **Frames:** az, el and fov as desktop; S relative to 844; one `besideText`-style fit to the band.

  | K | X · S | datum |
  |---|---|---|
  | K0 | 0.36 · 0.38 | knob top → 16 px under the header |
  | K1 | 0.62 · 0.75 | the 0 ml level (z 70.5 mm) → 24 px above the band's bottom edge, so all four printed lines and the empty glass are in the band (the knob is cropped by the band's top) |
  | K2 | 0.50 · **0.23** | the lifted knob top → 8 px under the header |
  | K3 · K4 | 0.36 · 1.3 · 0.64 · 1.2 | as desktop |
  | K5 | 0.34 · 0.33 | z 87.2 mm → the band's middle |

  For K1, the AD's "knob 16 px under the header" at S 0.75 puts the 50 ml line 2 px from the band's bottom edge [derived]. For K2, the AD's S 0.26 makes the lifted stack 386 px tall, more than the 358 px band; 0.23 fits it with its margins [derived; open].
- **Simplified:**
  - the h1 sits under the object, never behind it;
  - the arrival is unchanged;
  - K1: the labels go on the glass's left wall, and the readout sits fixed at the band's top-left (32 px), updating but not riding;
  - K2: number-only labels; the ghost stays;
  - K3 / K4: one label each ("2.2 mm" / "10°");
  - K5: only 174.4, 183.2 and the four ordinates;
  - no DOF or AO;
  - drag only in chapter 01;
  - `gl.transmissionResolutionScale = 0.75` on coarse pointers (as built).
  
  [confirmed: AD; post: recommendation]

## Page transitions
None: plain navigation between the four routes. The finish is carried in the query string. Inner pages (/brew/, /care/, /register/) are unchanged this round. [confirmed; inner pages: open per AD]

## Reduced-motion plan (each moment → its alternative)
Identical under `prefers-reduced-motion: reduce`, Save-Data, without WebGL2 or after a 3D error. A change of preference mid-session unmounts the canvas and shows the stills at once (as built).

| Moment | Alternative |
|---|---|
| Live stage and film | never mounted: no canvas, no `.glb` or HDRI request, no pin; chapters in normal flow, each with its still at its K framing (AD's last column) |
| Hero arrival (draw-on, dimension, cut) | none: `poster-{body}-{wood}` over the DOM h1, with the 174.4 mm line, from first paint |
| K0 → K1 move | none |
| Watch it rise | `brew-150` with the four line labels and "150.0 ml"; the four steps in normal flow |
| Parts lift, labels, ghost | `exploded-{body}-{wood}` on the `sunken` band, with `ghost-exploded` SVG over it, beside the numbered list |
| Glass / handle close-ups (DOF, AO) | `detail-glass` with "2.2 mm" and "Ø 84.0 mm"; `detail-handle` with "10°" and its two labels (DOF is in the stills) |
| Specification: cut, centre line, dimension draw | `drawing-elevation` SVG with every dimension, beside the table, no cut |
| Take it apart | swaps to `exploded-{body}-{wood}` instantly, and back |
| Turn buttons, drag | not rendered |
| Finish swap | instant (0 ms); stills swap their `src` |
| Skip-on-input, crossfades | n/a |
| Menu sheet | appears without slide or fade |
| Hovers | colour changes stay (they are not motion) |
| `?hold` | scrolls to the chapter's still; `?arrival` and `?draw` are ignored |

## Performance budget
- **First load (home):** fonts ≤ 110 KB (Schibsted 800 + 400 preloaded); first-load JS ≤ 130 KB gzip; LCP ≤ 2.5 s (Lighthouse mobile); CLS ≤ 0.05. The poster stays ≤ 200 KB AVIF (still path and arrival paths B and C). `drawing-hero.svg` loads at low priority after first paint, and only path C uses it. [confirmed, except the SVG: recommendation]
- **Deferred 3D:** the R3F chunk (291 KB gzip, recipe measurement), `riser.glb` 0.65 MB *(model: 654,608 bytes, 15,644 triangles)*, and the studio light. The line art and the film add no assets. [confirmed]
- **One canvas, one renderer, one loop.** `frameloop="demand"`: a frame only while a channel is outside its ε, a tween runs, or a drag moves. **0 draw calls when idle.** Paused when the released stage is off-screen and on `visibilitychange`. [confirmed]
- **DPR `[1, 1.5]`** (transmission + post). Line widths stay CSS px at any DPR (§ The specification). [confirmed]
- **Line art:** **≤ 60k segments** across all line layers (the spike: 6,651 at a 30° crease; the AD's 12° crease adds more, UNVERIFIED, so log the count in dev and assert it in a unit test over the GLB). Silhouettes are recomputed (≤ 6 ms, spike) only on a camera change while a line layer is visible: the arrival (static camera, except a drag), the ghost's fade-out, and chapter 05 from p 0.40 (camera static). Line buffers are preallocated (no `setPositions` per update). The depth pre-pass and line passes are skipped entirely when no line layer is visible. [budget: confirmed AD; scheduling: recommendation]
- **Post:** ≤ 2 effect passes + output on desktop at K1, K3 and K4; 0 elsewhere and on phones. [recommendation]
- **Long tasks:** none over 50 ms while scrolling the film, nor at load (the edge build is chunked). Measure with a Performance trace on a real browser; SwiftShader timings do not count. [UNVERIFIED until traced]
- **No frame sequences** on this site. [confirmed]

## Open
1. **[resolved: lead, 2026-11-16, K1 mirrored to X ≈ 0.81; the AD's 02 row is being updated] K1 vs the handle.** Wherever the printed lines face the camera, the handle points right. At X 0.19 and S 1.12 it reaches 184 px into columns 8–12 (O2), and its top edge lies under the readout lane below ≈ 66 ml (O3, checklist #22 at 50.0). Motion's recommendation is to **mirror K1 to the right: X ≈ 0.81**, with the steps in columns 1–5, the labels and readout on the glass's left wall (as phones already do), and the handle bleeding off the right edge. The lane is then 621 → 924 px (303 px). Wall gap, labels, gap, the 56 px readout and the unit need ≈ 291 px. The framing rule still passes: K0 → K1 centre → right, × 1.51; K1 → K2 × 2.24, 50°. The 01 → 02 move then crosses the gutter left to right.
2. **[open, creative-director] Signs and angles:** K2 az −70° (the proxy) vs +70° (the number); K1 az −20° vs "≈ 0°"; K5 fov 0.5° (needed by checklist #14) vs "≤ 8°"; K2 scale 0.50 (desktop) and 0.23 (phone); the phone K1 datum.
3. **[open, creative-director] The section face below the cut** on closed solids: motion recommends a flat, unlit `sunken`-colour cap (no hatching, no shading). It reads as a cut, not as a hole.
4. **[open, design-engineer] Route 1's scroll sync.** A scene h1 must track the DOM h1 1:1 while the hero scrolls. The canvas renders on the main thread, a frame or more behind compositor scrolling, so during the 01 → 02 hand-over the refracted h1 may swim against the deck. Route 2 has no such risk. Whichever route is picked must also pass a real-browser screen recording at ≈ 2000 px/s, not only a settled capture.
5. **[open, design-engineer] `postprocessing` on an alpha canvas** (§ Post-processing), and the arrival's wait cap (1200 ms) and path rates, for the performance-engineer to tune from real traces.
6. **[resolved: the engine shoots every hold exposed by `deosHolds()`]** ~~`capture --holds`~~.
