# riser — Interactions & motion
> Owner: motion-designer (played by claude, delegated by dlesieur, 2026-11-09) · Recipes: `.design-engineering/recipes/three-hero` (adapted; its README was read in full), `text-reveal` (chapter headings only), `light-and-depth` (contact shadow only).
> **Direction change, 2026-11-09 (dlesieur's decision):** Riser is the portfolio's **3D flagship**. The quiet M2 direction (one pinned moment, everything else still) is replaced by **the scroll film**: one live model and one camera that scroll through the first four sections as a single continuous shot. Copy, sections, finishes and the viewer controls are unchanged.
> Numbers marked *(model)* come from `public/models/riser.model.json`.

## Motion principles for this brand
- **The camera tells the story; the object never performs.** The brewer never spins by itself, bounces or floats. Only the camera moves, and only because the visitor scrolled. Parts move only because the film takes the brewer apart.
- **Scroll is the timeline, never hijacked.** Native scrolling throughout, with no smooth-scroll library, no snapping and no change to scroll speed. The glide comes from damping the camera toward the scroll's target in the render loop (λ below), so a flick of the wheel turns into a slow, continuous move.
- **Every frame of the film is a true view of the object.** Labels, leader lines and readouts are projected from the model's own numbers through the live camera on every rendered frame. A measurement that is only true at one angle (the 174.4 mm dimension line) shows only at that angle.
- **The static frame is still the design.** With JS off, under reduced motion, without WebGL2, with Save-Data or after a 3D error, every chapter shows its own still in normal flow and nothing is hidden.
- **Never:** idle autorotation, orbit controls, wheel or pinch zoom on the stage, scroll-jacking or snapping, smooth-scroll libraries, fade-up on body text, cursor effects, bounce or overshoot, the object passing behind text.

## Easing & duration (token → use)
| Token | Value (tokens.json) | Use |
|---|---|---|
| `--duration-fast` · `--ease-out` | 140 ms · cubic-bezier(0.2, 0, 0, 1) | link and button colour, focus ring appearance |
| `--duration-base` · `--ease-out` | 240 ms | finish swap (material values interpolate), menu sheet, poster ↔ still swaps without WebGL (opacity) |
| `--duration-slow` · `--ease-out-expo` | 600 ms · cubic-bezier(0.16, 1, 0.3, 1) | poster → live canvas crossfade; chapter heading line reveal (`text-reveal`) |
| `--duration-explode` · `--ease-out-expo` | 900 ms | "Take it apart" / "Put it together" (chapter 01 only) |
| damping λ (in code, not CSS) | 5 (camera: azimuth, elevation, radius, target, frame offset), 7 (drag turn), 9 (coffee level), 6 (part offsets) | `MathUtils.damp(current, target, λ, dt)` every rendered frame, as in the recipe's Turntable |
| segment easing (in code) | smootherstep `t³(6t² − 15t + 10)` | between camera keyframes and for each part's lift, so every move starts and ends at rest |

## Load sequence
1. **HTML first, nothing hidden.** The poster `img` (`poster-steel-walnut`, or the finish in the query string) is the LCP element: `fetchpriority="high"`, explicit width and height, no lazy loading. The h1, deck, controls and every chapter's text are server-rendered and visible at first paint. Only the four chapter h2s have an entrance (the line reveal, once, when 30% in view).
2. **Fonts.** Schibsted Grotesk 800 and 400 are preloaded (two files); Martian Mono loads with `font-display: swap` (not in the LCP path).
3. **The 3D gate** (recipe, unchanged): no 3D under `prefers-reduced-motion: reduce`, `navigator.connection.saveData`, or without WebGL2. Otherwise an IntersectionObserver (`rootMargin: 50%`) plus 200 ms mounts the canvas through `next/dynamic(…, { ssr: false })`.
4. **Ready.** When the first frame with the model is drawn, the canvas crossfades over the poster in 600 ms. The poster stays in the DOM (it carries the alt text). Nothing moves when it does: the hero keyframe is the poster's framing (TECHNICAL_SPEC.md § Camera).
5. **Film on.** Only after Ready do the chapters switch from their stills to the film (the `.is-film` class on the film root). Until then, and forever when the gate says no, chapters 02–04 show their stills.

## The scroll film (signature): one stage, one camera, four chapters
**Stage.** One canvas, full-bleed (100vw × (100svh − `--size-header`)), `position: sticky; top: var(--size-header)` inside a film root that wraps sections 01–04. The canvas clear colour is the page colour; with no frame and one contact shadow, the full-bleed canvas reads exactly like the hero's square stage. Section 05 (Specification) starts after the film root, so the stage scrolls away with the page there.
**Framing.** Each keyframe sets a *frame offset*: where the turn sphere's centre sits in the viewport, as a fraction of the canvas width and height, applied with `camera.setViewOffset` (no change to the field of view, so the projection stays true). The object always sits on the opposite side from the chapter's text column and never behind it.
**Progress.** Each chapter's progress `p` (0 → 1) comes from its track's `getBoundingClientRect()` (passive scroll listener, one rAF per frame). The film's target is the keyframe pair the progress falls between, eased by smootherstep. Rendered values damp toward the target, and the canvas calls `invalidate()` until every value is within 1e-4 of its target (then 0 draw calls).

| Chapter (section, track) | Text column | Keyframe at the end of the chapter: azimuth · elevation · radius · target · frame offset (desktop / phone) | What moves |
|---|---|---|---|
| **01 The stage** (hero, 100svh) | 8–12 | **K0 hero**: 0° · 10° · `camera.radius_m` · `camera.target_y_m` · x 0.30 (the centre of columns 1–7) / y 0.30 *(model)* | Nothing scrolls the camera during the first 40% (the hero holds). Drag to turn, Turn left/right and Take it apart work here only. From p 0.4, the dimension line's opacity goes 1 → 0 by p 0.7 (it is only true at K0). |
| **02 Watch it rise** (steps 01–03: 3 × 70svh; step 04: `--size-rise-track` 140svh) | 8–12 | **K1 glass**, reached by the end of step 03: 0° · 4° · 0.62 × radius · the middle of the four printed lines (mean of `measurements.graduations`, 96.1 mm) · x 0.32 / y 0.28 | Steps 01–03: the camera comes down and in until the printed lines fill the stage, and any drag offset and explode from chapter 01 damp back to 0. Step 04 holds K1 while the coffee climbs `V = 150 × p` ml (unchanged from the previous spec: readout, four leader labels, ±1 ml). |
| **03 Five parts** (200svh) | 1–5 | **K2 exploded**: +70° · 14° · `camera.exploded_radius_m` · `camera.exploded_target_y_m` · x 0.68 / y 0.30 *(model)* | The camera swings round to the other side and pulls back over p 0 → 0.35. The coffee drains (V → 0 over p 0 → 0.2). The parts lift top-first along the axis to `explode_offsets_mm` (lid, upper, seal plate, basket; the boiler stays): part *i* (0–3) lifts over p ∈ [0.15 + 0.12 i, 0.45 + 0.12 i], smootherstep. Each part carries a mono label on a 1 px leader line from its projected right edge ("01 Lid and knob" … "05 Boiler", numbers and names from the list). The list row whose part is moving (or last arrived) shows its number in `accent-default`. Hold from p 0.81. |
| **04 Materials up close** (2 × 100svh: glass, then handle) | 1–5, then 8–12 | **K3 rim**: +20° · 22° · 0.45 × radius · the top of the glass (from `measurements`) · x 0.66 / y 0.30; then **K4 handle**: the azimuth that puts the handle's ferrule at three-quarters to the camera (computed from the handle direction in the GLB, ≈ −55°) · 6° · 0.5 × radius · the handle's height · x 0.34 / y 0.30 | The parts close back up over p 0 → 0.25 of the glass half (reverse order, boiler first). The camera rises over the rim until you look down into the chamber and along the printed column, then glides down and round to the walnut handle, the ferrule and the brass valve. The finish radios (chapter 01) are repeated here as a compact row, so the visitor can change the wood while looking at it (both groups stay in sync). |

**Exit.** After chapter 04 the film root ends and the stage scrolls away with the page (no fade, no last move). Scrolling back up plays the film in reverse, frame-for-frame: the film is a function of scroll position, not a sequence of triggered animations.

**Readouts and labels.** Every projected label (rise ticks, part labels, the dimension line) is written to CSS custom properties from the render loop, with no React re-render per frame. Labels are `aria-hidden`; the same facts are in the chapter's text (the list, the steps, the table).

## Micro-interactions by component
**Viewer (chapter 01 only)**
- **Drag to turn** (pointer: mouse, pen, touch). Horizontal drag only: 0.5° per CSS pixel, damped (λ 7), no limit (it wraps). The stage has `touch-action: pan-y`, so vertical swipes scroll the page; a gesture that moves more than 8 px vertically before 8 px horizontally is left to the browser. The cursor is `grab` / `grabbing` on fine pointers, and only while chapter 01 is in view.
- **Turn left / Turn right** (buttons, 44 × 44 px): ±45° per press, damped. While either button has focus, ← and → do the same and Home returns to 0°. The angle readout updates; the live region says "Turned to {angle}°" (once per settled turn).
- **Take it apart** (toggle, `aria-pressed`): the five parts move to their exploded offsets *(model)* over 900 ms and the camera eases to the exploded framing; label "Put it together". When the visitor scrolls past chapter 01, the film takes over: the toggle resets to "Take it apart" (no announcement) and the parts follow the film.
- **Finish radios** ("Body": Steel, Graphite; "Handle and knob": Walnut, Ash): native radios styled as 28 px material swatches with a text label. Changing one interpolates the material values over 240 ms *(model: `materials`)*; the URL query updates with `history.replaceState`; every still's `src` and alt switch to the matching finish; live region: "Graphite and ash". The compact repeat in chapter 04 is the same control state.
- **Hover** (fine pointers only): no motion on the model. Buttons change fill in 140 ms.

**Chapter headings.** The h2 of chapters 02, 03 and 04 uses `text-reveal` (masked lines, translate only, `--duration-slow`, once). The text exists unsplit in the HTML first; the split happens after fonts load. Body text never animates.

**Page**
- Links: underline thickens from 1 to 2 px and the colour stays `--color-text-primary` (140 ms).
- Primary button: fill `--color-accent-default` → `--color-accent-press` on hover and active; active nudges 1 px down. Focus: 2 px `--color-focus` ring, 3 px offset.
- Menu (mobile): the sheet fades in and slides 12 px (240 ms); focus moves to the first link; Escape closes and returns focus to the toggle.
- Register form: errors appear without animation; the success message replaces the form in place and takes focus.

## Phone (< 768)
The same film. The stage is the same sticky full-bleed canvas; every keyframe's phone frame offset puts the turn sphere in the top half (y ≈ 0.28–0.30), and the chapter text scrolls up through the bottom half on a `surface-page` panel (opaque, no blur) with 24 px top padding. The radius is scaled so the object's height fits 46% of the stage height at every keyframe (`fill` computed from the turn sphere, as for the poster). No drag outside chapter 01; the explode stack is framed to fit at K2.

## Page transitions
None: plain navigation between the four routes. Same-document state (finish) is carried in the query string.

## Reduced-motion plan (each moment → its alternative)
| Moment | Under `prefers-reduced-motion: reduce` (and identical without WebGL2, with Save-Data, or after a 3D error) |
|---|---|
| Live model and the film | never mounted; no canvas, no `.glb` or `.hdr` request, no pin; chapters in normal flow, each with its still |
| 01 | `poster-{body}-{wood}` with the dimension line; Turn buttons and the hint are not rendered; Take it apart swaps to `exploded-{body}-{wood}` instantly and back |
| 02 Watch it rise | `brew-150` with its four line labels, the four steps, readout "150.0 ml" |
| 03 Five parts | `exploded-{body}-{wood}` on the `sunken` band beside the numbered list |
| 04 Materials | `detail-glass`, then `detail-handle`, with their captions |
| Chapter heading reveal | none: headings as authored |
| Explode / finish / crossfade durations | 0 ms |
| Menu sheet | appears without slide or fade |
| Hovers | colour changes stay (they are not motion) |

## Performance budget (frames MB, WebGL DPR, JS)
- **First load (home):** poster ≤ 200 KB (AVIF, 1080 w on phones, 1440 w on desktop); fonts ≤ 110 KB; first-load JS ≤ 130 KB gzip (Next runtime included). LCP ≤ 2.5 s (Lighthouse mobile), CLS ≤ 0.05.
- **Deferred 3D:** the R3F chunk (recipe measurement: 291 KB gzip for three + R3F + the drei used) + `riser.glb` *(model: 0.65 MB, ~15.6 k triangles; check `glb.bytes`)* + `riser-studio-1k.hdr` (≈ 72 KB), fetched only near the viewport and only when the gate allows. The film adds no assets.
- **WebGL:** `frameloop="demand"`; render only while a damped value is settling or the visitor drags; 0 draw calls when scrolling stops; `dpr={[1, 1.5]}`; `gl.transmissionResolutionScale = 0.75` on coarse pointers; no post-processing; no `PerformanceMonitor`. Target: no long task over 50 ms while scrolling the film on a mid-range laptop (measure with a Performance trace; UNVERIFIED on phones and GPUs until measured).
- **No frame sequences** on this site.
