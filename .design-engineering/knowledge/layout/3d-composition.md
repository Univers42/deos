---
title: 3D composition — one stage, DOM anchors, layered type, and framing that changes every chapter
id: layout/3d-composition
load_when: composing a page around a 3D object, persistent stage, fixed full-viewport canvas, data-stage-anchor, "3D in a box", "not enough 3D", "the layout is not dynamic", object overlapping type, text behind the 3D object, object crossing sections, framing between chapters, line art or wireframe 3D ("wirefont"), technical drawing, white model, toon, point cloud, Lightformer, tone mapping, AgX, ambient occlusion, DOF, pointer tilt, 3D on mobile, deosSettled, scene-not-settled
rubric: [composition, art_direction, originality, color_light, imagery, interaction, responsive, readability, performance]
sources: [docs/superpowers/specs/2026-11-13-deos-3d-composition-design.md (Diagnosis, D1, D2, D4), sites/riser/src/lib/film.ts (Pose, keyframes K0–K4, smootherstep), sites/riser/src/lib/camera.ts (fitDistance, project), sites/riser/src/lib/stage.ts (STAGE_ZOOM 1.05, overlayVars), sites/riser/src/components/motion/RiserCanvas.tsx:45-52,396 (frameloop demand, dpr [1,1.5], NeutralToneMapping, manual camera, setViewOffset), sites/riser/public/models/riser.model.json (camera), .design-engineering/scripts/lib/capture.ts:104-138, .design-engineering/scripts/checks/inpage.ts:399-412, .design-engineering/scripts/lib/findings.ts:34, three 0.187.0 (src/constants.js:455,473,483; src/renderers/shaders/ShaderChunk/tonemapping_pars_fragment.glsl.js:91-113; src/renderers/WebGLRenderer.js:2015-2089; src/geometries/EdgesGeometry.js:32-35; examples/jsm/lines/*; examples/jsm/postprocessing/*), @react-three/drei 10.7.9 (.d.ts of View, ScrollControls, Edges, Outlines, Wireframe, Lightformer, Environment, MeshTransmissionMaterial, AccumulativeShadows, ContactShadows, Text; web/ScrollControls.js:72-79), Blender 5.2.2 `--factory-startup` view_transform = AgX (command run 2026-11-16), knowledge/layout/ui-shells.md (z scale), knowledge/layout/hero-compositions.md (archetypes 9, 10), knowledge/craft/anti-patterns.md (E2, E3), research/07-creator-forensics.md §4 #7, research/06-premium-techniques.md §3.2 §4.8; all read 2026-11-16]
---
# 3D composition

## Why it matters
The three demo sites had real 3D and still read as flat: "not enough 3D, the layout composition is not dynamic"
(user, 2026-11-13). The cause was composition, not rendering (spec, Diagnosis): the object lives in a box, every
page is a stack of full-width bands, the object never overlaps type or crosses a section, and consecutive chapters
keep the same shot.

Agency 3D sites treat the object and the layout as **one choreography**: one stage for the whole story, type that
sits behind and in front of the object, an object that leaves its section, and a new shot every chapter. This module
is that grammar. It assumes the technique is already chosen (`motion/scroll-and-3d.md`, `motion/3d-scroll-sites.md`:
camera maths, one source of truth, budgets) and the hero archetype is picked (`layout/hero-compositions.md`
archetypes 9 and 10). It does not repeat them.

## Principles
1. **One object, one stage, one story.** The object is persistent: one fixed canvas, one scene, and the sections
   *hand it over* to each other. A canvas per section makes N boxes with N copies of the object.
2. **The DOM composes, the scene obeys.** CSS places an anchor cell per chapter and breakpoint; the scene frames the
   camera into those rects. A layout change never means retuning keyframes by hand.
3. **Depth is made of type.** The object reads as 3D when a display word passes behind it and a label line passes
   in front. Without both planes it is a picture in a frame.
4. **Every chapter is a new shot.** Consecutive chapters differ on at least two of scale, side, angle and style (the
   framing-change rule, below). Same shot twice = the page stops moving even while the camera does.
5. **The style is an argument.** Line art says "measured", a white model says "geometry and light", glass says
   "the colour is physical". Pick the stylisation from the brief's own claim, never for looks (spec anti-goals).
6. **Only settled frames are evidence.** A damped camera shot mid-move is not the design: implement `deosSettled()`.

## Decisions & defaults

### Persistent stage or per-section canvas
| Use | When | Notes |
|---|---|---|
| **Persistent stage** (default for a 3D story) | one object (or one assembly) carries ≥ 2 chapters; the object should cross sections; type should layer with it | one `position: fixed; inset: 0` canvas for the whole film; chapters declare anchors; one render loop |
| Per-section canvas | 3D appears in exactly one chapter ≤ 1.5 viewports long, and nothing crosses its edges | still give it bleed: the canvas is larger than the section's content box, never a bordered card |
| drei `View` (one canvas, many scissored views; `web/View.d.ts`: `track`, `index`, `frames`) | several *different* objects in a grid or catalogue (product cards, a materials library) | it is 3D-in-boxes by design: right for catalogues, wrong for a story |
| Not drei `ScrollControls` | content sites | it scrolls its own overflow element (`web/ScrollControls.js:72-79`), not the document, so document scroll listeners and capture's `window.scrollTo` scroll-through (`inpage.ts:414-436`) see nothing move |

Rules that flip the choice:
- Two unrelated objects in a story → two chapters of one stage with a scene swap at a hand-over (the outgoing object
  leaves the frame, the incoming one enters from the opposite side); never two live canvases on screen.
- A static site with no bundler keeps the same pattern in vanilla three.js (VERRE vendors three; `3d-scroll-sites`).

### The stage contract: DOM anchors
Each chapter places an **anchor**: an empty, `aria-hidden` element that reserves a grid cell for the object. Its rect
says *where and how big*; the chapter's pose (azimuth, elevation, style) lives in the typed film module, keyed by the
anchor's name, because poses need unit tests and CSS cannot hold them.
- `data-stage-anchor="<chapter>"` on the cell; optional `data-stage-fill` (share of the short side the turn sphere
  fills; Riser's manifest: 0.92) and `data-stage-bleed` (share of the rect the object may overflow; default 0).
- The rect maps to framing exactly as Riser maps `ox, oy` (`RiserCanvas.tsx:396`): a square frame of side
  `s = min(rect.w, rect.h)` centred on the rect's centre `(cx, cy)` →
  `camera.setViewOffset(s, s, s/2 − cx, s/2 − cy, W, H)` with `camera.aspect = 1`, `manual = true` under R3F, and
  the distance from `fitDistance(radius, fov, 1, fill)` (`camera.ts`). Scale is the rect's size; `radius` only sets
  perspective (how close the lens is), so a close-up is a bigger anchor *and* a smaller radius.
- Between anchors, interpolate `cx, cy, s` and the pose with smootherstep by the hand-over progress (last 25–35% of
  the outgoing chapter); damp the drawn values (λ 4–5, `dt` ≤ 0.1 s; `3d-scroll-sites`).
- Read rects in the scroll handler, all reads before any write, and only for the 2 live anchors (current, next).
  An anchor in normal flow scrolls, so the object rides with its section and crosses boundaries for free; an anchor
  inside a `position: sticky` box holds the object while the words scroll past.
- Responsive composition is CSS (the phone grid puts the anchor above the copy); phones keep only angle and radius limits.

### Layering type and object
The stage is a sandwich. From back to front:

| Plane | Holds | z (site tokens, below `--z-sticky` 20) | `pointer-events` |
|---|---|---|---|
| Ground | page colour on the stage root (painted in CSS, never in WebGL, so chapter colour shifts have one source) | root | — |
| Display type | chapter display words (real `<h2>`) that the object may pass in front of | `--z-stage-type: 0` | auto |
| Stage | the fixed transparent canvas (`alpha: true`, `scene.background = null`) | `--z-stage: 1` | `none` |
| Front | body copy, CTAs, controls, labels, leader lines, dimension numbers | `--z-stage-front: 2` | auto |
| Chrome | header, docks (ui-shells z scale) | `--z-header` 50 … | auto |

`ui-shells.md`'s `--z-backdrop` (−1) is for a canvas behind *everything* (atmosphere); the sandwich needs the three
stage tokens. CSS facts that break it:
- **Non-positioned content paints under any positioned layer with z ≥ 0.** Every front block needs
  `position: relative; z-index: var(--z-stage-front)`, or the canvas covers the body copy.
- **A chapter section must not form a stacking context** (`transform`, `opacity < 1`, `filter`, `isolation`,
  `will-change`, `contain: paint`, or a z-index on the section): its children then paint as one unit and cannot
  straddle the canvas. Animate the leaves (heading, copy block), never the section. Put `isolation: isolate` on the
  stage root instead (this overrides `composition-and-layout`'s "isolate each overlapping section" for stage chapters).
- **No `transform`, `filter`, `perspective` or `contain` on any ancestor of the fixed canvas**: it becomes the canvas's
  containing block and the stage scrolls away (CSS spec behaviour).
- The canvas never takes input. Hero controls (drag, explode) use a DOM hit area at `--z-stage-front` sized to the
  object, so scroll, text selection and links keep working everywhere else.

What the object may cover:
- **Display words only**: one word or one short line at ≥ 8vw. Occlusion ≤ 30–40% of the glyph area, the first
  letter or the word's identifying letters left clear (hero-compositions archetype 9's limit). Beyond it, the front
  copy carries the meaning and the back word is `aria-hidden` decoration.
- **Never** body text, numbers the copy relies on, form fields, buttons, links, the nav. The anchor cell keeps the
  front column clear with a ≥ 24 px gap (Riser's `besideText` gap), measured on the projected object, not its rect.
- **Glass over type**: three's transmission pass samples only the scene's opaque objects (`WebGLRenderer.js:2015-2089`),
  so DOM type behind a transmissive object is hidden, not refracted. A word that must refract goes into the scene
  (drei `Text`, `core/Text.d.ts`) or stays off the glass.

Labels and leader lines in front:
- Positioned from the **damped** pose each frame with the same `project()` the scene uses (Riser `overlayVars`), so a
  label never lags its point. Updated in the render callback, written as CSS custom properties (`--tick-50-x`).
- Leader line: a 1 px hairline (or the token line width) from the point to the label; it ends on a 3–4 px dot on the
  object; labels 13–15 px, tabular figures, ≤ 5 per frame.
- Legibility: a label that crosses the object sits on a **contrast plate**: an opaque token surface
  (`--color-surface-*` at ≥ 0.9 alpha, radius from tokens) or a 2–3 px `text-shadow` halo in the ground
  colour. 4.5:1 at the worst pixel under 18 px text. No `backdrop-filter` over a live canvas: it re-blurs every
  frame the scene draws.

### Scale contrast
Measure the object's **height share** = projected object height ÷ viewport height, on settled captures.

| Chapter role | Desktop height share | Phone (in its stage band) | Typical anchor |
|---|---|---|---|
| Hero / reveal | 0.55–0.75 (Riser checklist: ≥ 55% and ≥ 250 px) | 0.6–0.8 of the band | 6–7 of 12 columns |
| Context / wide (object in its world, or small beside a monumental word) | 0.2–0.35 | 0.4–0.5 | 3–4 columns |
| Detail / close-up (cropped by the frame on purpose) | 1.2–2.5 (the object overflows; crop at a meaningful edge) | 1.0–1.5 | full bleed or 8+ columns |
| Exploded / specification | 0.6–0.85 of the width of its half | 0.7–0.9 of the band width | 6 columns + labels |

Type against it:
- Display words behind the object: `clamp(4.5rem, 14vw, 18rem)` (10–20vw band; 202 px at 1440), leading 0.85–0.95,
  tracking −0.02 to −0.04em, one or two words. Body and UI stay 15–19 px. The 10–13× ratio is beyond the poster
  register in `composition-and-layout` on purpose: the type is a plane, not a heading.
- A wide chapter pairs a *small* object with the *largest* type; a close-up pairs a huge object with small type.
  Scale contrast is between the two, not just between chapters.
- On phones display words go to 18–24vw (70–94 px at 390), one word per line, and only one chapter in three keeps type behind.

### The framing-change rule (the anti-"same shot" rule)
Consecutive chapters (each with its own anchor and copy; holds inside a chapter don't count) differ in **at least
two** of:

| Axis | Changed when | Read it from |
|---|---|---|
| Scale | height share ratio ≥ 1.5× either way | settled captures; in a Riser-style film, `radius_a ÷ radius_b` (the frame fits the turn sphere, so on-screen size scales with it) |
| Side | the object's centre moves between thirds: left < 0.4 W, centre 0.4–0.6, right > 0.6 | anchor `cx ÷ W` (Riser `ox`) |
| Angle | ≥ 30° of azimuth or of elevation | pose `az`, `el` |
| Style | line art ↔ solid ↔ mixed (a cut: drawing above, material below) | the chapter's style in the film table |

Worked check, Riser's film as built (`film.ts` keyframes, `riser.model.json` camera: R = 0.133 m, exploded 0.160 m = 1.2R):
- K1 → K2 (printed lines → exploded): 0.62R vs 1.2R = 1.9× ✓, left 0.32 → right 0.68 ✓, az 0 → 70 ✓, solid → solid ✗. **3 axes, pass.**
- K2 → K3 (exploded → glass rim): 2.7× ✓, right → right ✗, az 70 → 20 = 50° ✓, style ✗. **2 axes, pass.**
- K3 → K4 (rim → handle): 0.45R vs 0.5R = 1.1× ✗, right → left ✓, angle `handleAzDeg − 115` vs 20 (the test fixture's 60° gives 75° ✓; the live value is read from the GLB, `RiserCanvas.tsx:131`), style ✗. **2 axes at best, and only if that angle holds.** This is the slot where a line-art beat or a scale jump earns its place.

Exceptions:
- **One locked-off shot per page** when the change *is* the content (the sun crossing a fixed white model, coffee
  rising to a printed line). The DOM must then change instead: the copy switches side and the display word changes
  scale.
- A chapter that only *transforms* the style in place (drawing → object at the same framing) counts as the style
  axis plus the transformation itself; the next chapter must then move on scale or side.

### Crossing boundaries and hand-over
- The object belongs to the page, not to a section. At every hand-over its projected box straddles the edge between
  the two chapters for at least 20–30% of a viewport of scroll. A page where no capture shows the object across a
  section edge is "3D in a box", whatever the canvas size.
- Chapters over the stage are **transparent**: section colour comes from the ground plane (below), never from a
  section `background`. A chapter that must be opaque (a long text page, a form, the footer) is an *occluding
  chapter*: the object exits before it (leaves the frame or shrinks into the outgoing anchor) and re-enters after,
  and the loop pauses while it is covered. Never let a hard section edge slice the object.
- Choreography: the outgoing copy leaves (progress 0.6–0.8), the object moves (outgoing 0.7 → incoming 0.15), the
  incoming words arrive on a settled object (Riser's handle half: swing over 0–0.5, then hold).
- **One copy on screen:** the live object and a still of it never share a viewport (poster out at the first frame).
- Bleed: detail chapters may crop the object by 15–40% at the stage edge; crop through a straight run, never through
  the feature the copy names or a dimension line's end.

### Stylisation by brand
Decide from the brief's claim, then confirm against ART_DIRECTION's words. The brief's own words always win.

| Style | It argues | Fits when the brief sells… | Built with (verified 2026-11-16) | Cheap when |
|---|---|---|---|---|
| Photoreal PBR | "touch this material" | steel, glass, walnut, leather, finishes, colourways | glTF + HDRI or Lightformers; drei `MeshTransmissionMaterial`, `ContactShadows` | grey default material, no environment, plastic highlights, no contact shadow |
| **Line art / technical drawing** | "we measured this" | precision objects, tools, instruments, engineering, architecture, furniture joinery | three `EdgesGeometry` → `LineSegmentsGeometry` → `LineSegments2` + `LineMaterial` (`examples/jsm/lines`; `linewidth`, `dashed`, `dashScale`, `dashOffset`, `worldUnits`); drei `Edges` for visible edges only | all lines one weight, no hidden lines, no numbers, triangulated wireframe |
| White / architectural model | "geometry and light" | buildings, urbanism, landscape, interiors, form studies | matte white + AO + one real key (recipe `sun-study`) | flat white with no AO or contact: reads as a paper cut-out (Atelier North folds 3–4) |
| Glass and liquid | "the colour is physical" | wine, spirits, perfume, glassware, optics | `MeshPhysicalMaterial` transmission + Beer–Lambert (recipe `light-through-liquid`) | glass with nothing behind it to bend; uniform colour |
| Toon / ink | "made by hand, with a voice" | illustration-led, editorial, games, children's, playful food | `MeshToonMaterial` + stepped gradient map; drei `Outlines` (`thickness`, `screenspace`, `angle`) | default 3-band toon with no inked outline; clashes with the flat 2D illustrations beside it |
| Point cloud | "we sense and scan" | lidar, surveying, heritage scans, geospatial, biotech imaging | `Points` from real scan data, size attenuation | random particles that morph into a logo; no data source |

Line art means something when **≥ 2** hold, otherwise pick another style:
1. the copy states numbers a drawing can carry (dimensions, volumes, tolerances), and they come from the model's
   manifest, never retyped (`3d-scroll-sites` principle 2);
2. the audience reads drawings (architects, engineers, makers, buyers of tools);
3. the drawing turns into the object (plan → product, elevation → building), and that turn is the story;
4. the direction's words say drawn, measured, engineered, plan, section.

Line-art defaults (technical-drawing convention: continuous wide visible lines, dashed narrow hidden lines; numbers
DERIVED, tune on settled captures). Edge threshold 15–30° (`EdgesGeometry` defaults to 1°, `EdgesGeometry.js:32-35`,
which draws every facet of a lathed part). Visible 1.25–1.75 px solid ink, silhouette +0.5 px. Hidden: a second pass
behind a depth-only pre-pass (`colorWrite: false`), 0.75–1 px, dashed 4–6 on / 3 off, 35–50% opacity. Dimension
lines 0.75–1 px with arrowheads; numbers in DOM, 12–14 px tabular, placed by projection. Draw-on: a per-vertex
reveal key + `uReveal` (spec D1) over 0.8–1.6 s or 40–60% of a chapter, leading edge 1.5–2× heavier. Drawing →
object: a height cut with an accent seam, reversible. ≤ 60k segments; `toneMapped: false` so the ink equals its
token. Recipe `line-art-3d` is planned (spec D1), not yet in `recipes/`. Triangulated wireframe (drei `Wireframe`,
three `WireframeGeometry2`) shows the mesh, not the object: only when the mesh *is* the product (3D tools, scanning).

### Light and lens for live scenes
Translate ART_DIRECTION's written light into formers, not an HDRI picked for looks: drei `Environment` (`frames`,
`resolution`) with `Lightformer` children (`form` circle/ring/rect/plane/box, `intensity`, `target`); `frames={1}`
when formers don't move (rendered once), `resolution` 256 (512 for chrome or glass close-ups). Intensities are not
physical units: the numbers below are starting points, UNVERIFIED as general values.

| Written light | Key | Fill / rim |
|---|---|---|
| "soft north light", studio daylight | one large rect (4–8 units), 40–60° elevation, one side, neutral-cool | opposite fill at 0.25–0.4× the key; no rim |
| "low sun", late afternoon | small circle, 10–25° elevation, warm tint | fill ≤ 0.15×: long shadows (for a real site, use `sun-study`'s real sun) |
| object on a dark ground, gallery | low front key at 0.5× | two strip rects behind at about ±120° azimuth, 1.5–3× the key: on a dark ground the rims draw the silhouette |
| metal and glass | — | the formers *are* the highlights: place one strip along the object's long edge |

- **Tone mapping** (three 0.187: `ACESFilmicToneMapping` 4, `AgXToneMapping` 6, `NeutralToneMapping` 7,
  `src/constants.js:455,473,483`), in this order: (1) **match the stills**: Blender 5.2.2's factory view transform
  is AgX (`--factory-startup`, checked 2026-11-16), so AgX stills → `AgXToneMapping`; three's AgX is the Filament
  approximation (`tonemapping_pars_fragment.glsl.js:108`), not Blender's OCIO one, so diff poster vs first live
  frame; (2) a **brand or product colour must hold** (packaging, paint, upholstery) → Khronos PBR Neutral in Blender
  and `NeutralToneMapping` live, as Riser (`RiserCanvas.tsx:47`); (3) **ACES Filmic** only for a cinematic,
  high-contrast direction with no brand colour on the object (it shifts and desaturates bright saturated colours:
  training knowledge, UNVERIFIED here). Exposure 0.9–1.1; a dull scene needs light, not exposure.
- **Ambient occlusion** (matte and white objects float without it). Prefer zero per-frame cost when the object
  doesn't move on its ground: AO baked in Blender, drei `AccumulativeShadows`, or `ContactShadows` (Riser: blur 2.4,
  opacity 0.6). Otherwise screen-space: N8AO via `@react-three/postprocessing` 3.2.2 (MIT) + `postprocessing` 6.39.6
  (Zlib, peer three ≥ 0.168 < 0.188; spec D3, `npm view` 2026-11-13), **not installed in any site** (checked
  2026-11-16), so its export and props are UNVERIFIED: read its `.d.ts` after install. three ships `GTAOPass`,
  `SAOPass`, `SSAOPass`. Radius ≈ the smallest meaningful gap (a seam, exploded parts); half resolution on phones.
- **Depth of field** only on close-ups (height share ≥ 1.0) with geometry in front of or behind the focus, focused on
  the feature the copy names. Never on line-art or labelled chapters (a soft edge under a sharp leader line); off on
  phones. three has `BokehPass`.
- **Grain** only if ART_DIRECTION names grain, film or print: static CSS over the stage (research 06 §4.8
  `feTurbulence`, opacity 0.04–0.08). Animated grain in WebGL draws every tick and kills the 0-draw idle.
- **Lens:** products 20–35° vertical fov (Riser 30°); interiors and walk-throughs 35–50°; > 60° only as deliberate
  distortion. Never widen the fov to make room for text: move the frame (`setViewOffset`).

### Colour and ground shifts across chapters
- Use them when chapters are **states** (day → dusk, raw → roasted, paper drawing → studio object). Not when the
  brand owns one ground (most luxury, minimal editorial): there it is a scroll gimmick.
- ≤ 3 grounds per page, all tokens, shifting only inside a hand-over window, never while a body is read.
- One source: the progress code writes `--stage-mix` (0–1); the ground is
  `color-mix(in oklch, var(--color-ground-a), var(--color-ground-b) calc(var(--stage-mix) * 100%))` under the
  transparent canvas. Drive the Lightformer intensities from the same mix (dark ground: rims up; light ground:
  contact shadow), or the object looks pasted on.
- When lightness moves > 0.4 L, flip the type colour at the midpoint, check contrast on both grounds, and plate any
  front text on screen during the shift.

### Pointer response
Tilt the object group, not the camera (anchors stay exact): yaw ≤ 3° by default, 5° at most, pitch 0.6× the yaw;
DOM display type ≤ 8–12 px of parallax (hero-compositions 9); damp λ 3–4; rest on `pointerleave`. Only under
`(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`. No orbit controls, no wheel zoom
(`3d-scroll-sites` principle 1). Pointer moves invalidate; the scene idles again within epsilon.

### Mobile composition
- The object lives in a sticky band of **55–70svh** above (or after) the text block, never under body text; the
  copy scrolls beneath on an opaque panel (no blur). `svh`, not `vh`, so the URL bar doesn't resize it.
- Side collapses to centre, so phones vary scale, angle and style; band position counts as side only if the copy
  swaps too.
- Camera range: azimuth sweep ≤ 60% of desktop, radius × 1.2–1.4 (Atelier North 1.3×), crops ≤ 25% of the object's
  height except the one detail chapter.
- One display word behind the object at 18–24vw, otherwise above the band. DPR ≤ 1.25–1.5, no DOF, AO half-res or
  baked.

### Reduced motion: every framing as a still
- No canvas, no 3D request. Each chapter shows its *final* framing as an `<img>` in the same anchor cell, in normal
  flow, rendered from the same scene (Blender stills, or settled screenshots of the live scene as Atelier North's
  `posters.mjs` does). Cells, type behind and copy in front survive.
- Labels and dimension numbers sit over each still by the same projection (Riser `overlayVars`); line-art chapters
  use a Grease Pencil Line Art still (spec D1). Alt says what the framing shows ("the four parts lifted top-first"),
  never "3D render".
- Nothing lost: the `--reduced-motion` capture holds every heading, label and number the motion capture shows.

### Performance
- One canvas, renderer and loop; `frameloop="demand"`, invalidating only while a damped value is outside epsilon (0
  draws idle); paused while an occluding chapter covers the stage and on `visibilitychange`.
- DPR `[1, 1.5]` with transmission or post (Riser); line-only scenes may take 2, since screen-space lines soften at
  DPR 1 on 2× screens (DERIVED; measure).
- The poster `<img>` is LCP; the 3D chunk imports when the stage is 0.5–1.5 viewports away (IO); model ≤ ~1 MB
  (Riser 0.65 MB GLB). ≤ 2 effect passes + output on desktop, 0–1 on phones; ≤ 60k line segments.

### Verification: only settled frames count
- Per shot after a scroll, capture waits two rAFs, then polls `window.deosSettled()` every 50 ms up to
  `--settle-cap` (default 6000 ms; 2500 ms in scroll-through steps) (`inpage.ts:399-412`, `capture.ts:104-138`). A
  timeout is recorded and raised as `scene-not-settled` (runtime_health, major; `findings.ts:34`). Pages without the
  hook get the fixed 380 ms wait, which shot Riser's damped camera mid-move (spec Diagnosis).
- Every damped scene implements the hook: true only when the model has drawn *and* every damped channel is within
  epsilon, or when the still path is active (reduced motion, no WebGL, error); false while loading. No site
  implements it yet (grep of `sites/*/src`, 2026-11-16).
- Then judge chapter-end captures at 1440 and 390: the framing table from settled shots, plus `3d-scroll-sites`'
  overlap check (How to VERIFY, step 3).

## Recipes
Existing: `scroll-film` (keyframes, damping), `three-hero` (gate, poster, demand loop), `sun-study`,
`light-through-liquid`, `layered-parallax`, `light-and-depth`. Planned (spec D1/D2): `stage-anchors`, `line-art-3d`.

**1. The stage sandwich (HTML + CSS).** The stage and the chapters share one isolated root, so their z-indices interleave.
```html
<div class="stage-root">
  <div class="stage" aria-hidden="true"><canvas></canvas></div>          <!-- or R3F <Canvas> -->
  <section class="chapter" id="parts" aria-labelledby="parts-h">
    <h2 class="chapter__display" id="parts-h">Parts</h2>
    <div class="chapter__anchor" data-stage-anchor="parts" aria-hidden="true"></div>
    <div class="chapter__copy">…</div>
  </section>
</div>
```
```css
/* tokens.json z group: --z-stage-type 0, --z-stage 1, --z-stage-front 2 (all below --z-sticky) */
.stage-root { isolation: isolate; background: var(--stage-ground, var(--color-surface-page)); }
.stage { position: fixed; inset: 0; z-index: var(--z-stage); pointer-events: none; }
.chapter { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); min-height: 160svh; } /* no transform, opacity, filter, isolation */
.chapter__display { position: relative; z-index: var(--z-stage-type); grid-area: 1 / 1 / 2 / -1;
  font-family: var(--font-display); font-size: var(--text-display-stage); line-height: .9; } /* token: clamp(4.5rem, 14vw, 18rem) */
.chapter__anchor { grid-area: 1 / 6 / 3 / -1; min-block-size: 70svh; }
.chapter__copy { position: relative; z-index: var(--z-stage-front); grid-area: 2 / 1 / 3 / 6; }
@media (max-width: 47.99rem) { /* = --breakpoint-md; custom properties can't sit in media queries */
  .chapter__anchor { grid-area: 1 / 1 / 2 / -1; position: sticky; top: 0; block-size: 62svh; }
  .chapter__copy { grid-area: 2 / 1 / 3 / -1; background: var(--color-surface-page); }
}
```

**2. Anchor → frame.** The same maths as Riser's `ox, oy` offset (`RiserCanvas.tsx:396`). `setViewOffset` calls
`updateProjectionMatrix` itself (`PerspectiveCamera.js`).
```ts
export type Frame = { cx: number; cy: number; s: number };
export function anchorFrame(el: Element): Frame {
  const r = el.getBoundingClientRect();                       // read phase: all anchors before any write
  return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, s: Math.min(r.width, r.height) };
}
export const mixFrame = (a: Frame, b: Frame, t: number): Frame =>
  ({ cx: a.cx + (b.cx - a.cx) * t, cy: a.cy + (b.cy - a.cy) * t, s: a.s + (b.s - a.s) * t });
// per frame, on the damped frame f: the camera distance comes from fitDistance(radius, fov, 1, fill)
export function applyFrame(camera: THREE.PerspectiveCamera, f: Frame, W: number, H: number) {
  camera.aspect = 1;
  camera.setViewOffset(f.s, f.s, f.s / 2 - f.cx, f.s / 2 - f.cy, W, H);
}
```

**3. The framing rule as a unit test** (`node --test` over the film table, no GPU).
```ts
export type Shot = { share: number; cx: number; az: number; el: number; style: 'line' | 'solid' | 'mixed' };
const third = (cx: number) => (cx < 0.4 ? 0 : cx > 0.6 ? 2 : 1);   // cx as a fraction of W
const dAz = (a: number, b: number) => Math.abs(((((a - b) % 360) + 540) % 360) - 180);
export function framingAxes(a: Shot, b: Shot) {
  const axes = {
    scale: Math.max(a.share, b.share) / Math.min(a.share, b.share) >= 1.5,
    side: third(a.cx) !== third(b.cx),
    angle: dAz(a.az, b.az) >= 30 || Math.abs(a.el - b.el) >= 30,
    style: a.style !== b.style,
  };
  return { axes, count: Object.values(axes).filter(Boolean).length };
}
// test: every consecutive pair has count ≥ 2, except the one pair the film table marks `lockedOff: true`
```

**4. The settle hook** (one registry of damped channels; Riser's epsilons are 1e-4 for the pose, 1e-6 for fine values).
```ts
const rig = { loaded: false, still: false, pending: 1 };
(window as Window & { deosSettled?: () => boolean }).deosSettled = () => rig.still || (rig.loaded && rig.pending === 0);
// in the frame callback, after damping each channel toward its target:
rig.pending = channels.reduce((n, c) => n + (Math.abs(c.value - c.target) > c.eps ? 1 : 0), 0);
if (rig.pending > 0) invalidate();
```

**5. Pointer tilt, gated.**
```ts
const tilt = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const MAX = (3 * Math.PI) / 180;                                      // 3°; never above 5°
addEventListener('pointermove', (e) => {
  if (!tilt.matches) return;
  target.yaw = ((e.clientX / innerWidth) * 2 - 1) * MAX;
  target.pitch = ((e.clientY / innerHeight) * 2 - 1) * MAX * 0.6;
  invalidate();                                                       // the group damps toward it, then idles
}, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { target.yaw = target.pitch = 0; invalidate(); });
```

## Failure modes → fixes
| Symptom | Cause | Fix |
|---|---|---|
| 3D in a box: the object sits mid-band, margins all round, never meets type | a canvas per section; the object owned by a section | the persistent stage; anchors; display word behind; one boundary crossing per hand-over |
| The same framing on consecutive folds | keyframes changed only the radius slightly, or only the copy moved | the framing rule as a unit test; change ≥ 2 axes; spend the weak pair on a line-art or a scale beat |
| Generic shader blobs or random floating shapes (anti-patterns E2, E3) | 3D used as atmosphere with no subject | the business's object or a motif with a stated meaning; otherwise no 3D (`scroll-and-3d`) |
| Registry trope effects as the design (07 §4 #7) | a 3D card, a globe or a particle field installed and left as-is | ≤ 1–2 registry effects per page, restyled to the tokens, serving the object's story |
| The object behind body text at some widths | text and object positioned independently; offsets tuned at one viewport | anchor cells reserve the space; front blocks positioned at `--z-stage-front`; `besideText` gap ≥ 24 px |
| The canvas covers the copy, or the type can't straddle it | non-positioned copy; a chapter with `transform`/`opacity`/`isolation` | position the front blocks; keep chapters free of stacking contexts; isolate the stage root |
| The stage scrolls away or jumps | `transform`/`filter` on an ancestor of the fixed canvas | move it under the stage root; animate leaves only |
| A line-art chapter as decoration | wireframe for looks: one weight, no hidden lines, no numbers | pass the ≥ 2 test or choose another style; weight hierarchy; real dimensions |
| White model reads as a paper cut-out | no AO, no contact, flat even light | baked or accumulated AO, one key from the written light, a contact shadow |
| Glass hides the word it should bend | DOM type behind transmission (not in the scene) | the word in the scene (`Text`), or keep the glass off the type |
| A heavy scene that never idles | continuous loop, animated grain, a `PerformanceMonitor` reading idle as low fps | demand loop; static CSS grain; 0 draws in 2 s idle |
| The camera never arrives in captures | no `deosSettled`, or damping stretched by slow SwiftShader frames | implement the hook; cap `dt` at 0.1 s; fix any `scene-not-settled` finding before review |
| A ground shift makes the type vanish mid-scroll | type colour fixed while the ground crosses its lightness | flip at the midpoint; plates on the front text during the shift |

## Critic checks
Judge only settled captures (manifest without `scene-not-settled`) at the end of every chapter, 1440 and 390.
- [composition] Fill in the framing table for every consecutive pair of chapters: each pair changes ≥ 2 of scale (≥ 1.5×), side (third), angle (≥ 30°) and style, except one declared locked-off shot.
- [composition] At least one capture per hand-over shows the object across a section edge, and at least one chapter puts a display word behind the object. No chapter frames the object as a boxed band with margins on all sides (catalogues built with `View` excepted).
- [readability] No body text, number, link or control has object pixels under it. Display-word occlusion ≤ 30–40% of the glyph area, the word still identifiable. Labels over the object sit on a plate and reach 4.5:1.
- [art_direction] The stylisation matches the direction's words. A line-art chapter passes the ≥ 2 test, shows a weight hierarchy (visible > hidden dashed > dimension) and its numbers match the copy.
- [imagery] The 3D is the business's object or a motif with a stated meaning. No blob, random primitive or stock registry scene.
- [originality] Registry 3D effects ≤ 1–2 per page and restyled. The composition would look wrong on a competitor's site.
- [color_light] The highlights and shadows agree with the written light (key side, softness, warmth). The tone mapping matches the posters (no jump at the crossfade). Ground shifts keep type contrast on both sides.
- [interaction] Labels and leader lines track their points with no lag. Pointer tilt ≤ 5°, absent on touch and with reduced motion. Scrolling back replays the same frames.
- [responsive] On 390 the object sits in a 55–70svh band above or below the copy, never under body text. The phone chapters still vary scale, angle or style.
- [performance] One canvas on the page. 0 draws after 2 s idle. DPR clamped. The 3D chunk loads after the poster LCP. Reduced motion requests no 3D bytes, and every chapter has its still with all labels.
