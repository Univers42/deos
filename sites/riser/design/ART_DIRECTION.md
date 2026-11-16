# riser — Art direction
> Owner: creative-director (played by claude, delegated by dlesieur, 2026-11-09) · Every rule must be checkable on a screenshot.
> **Approved concept tile: `concepts/a-graduated.html`**, with one layer adopted from `concepts/c-blue-flame.html`: its signature moment, *the coffee rising in the glass to the printed lines*, moved onto A's light page.
> Rejected: `concepts/b-counter.html` and C's dark page (reasons below). Tile captures: `concepts/shots/<tile>/contact-sheet.png` and `…/desktop/fold-01.png`.
>
> **Delta 2026-11-16: "Graduated, drawn"** (creative-director, delegated by dlesieur; brief: `docs/superpowers/specs/2026-11-13-deos-3d-composition-design.md` D1, D2, D5; the user on 2026-11-13: "not enough 3D", the layout "not ultra dynamic", wireframe / line-art 3D). The concept, the brand rule, the palette roles, both families, the measured numbers, the signature and the honesty rules are **unchanged**. What changes:
> - the brewer arrives as its own technical drawing and becomes the object;
> - one persistent stage carries it from the hero to the end of the specification, re-framed per chapter by a rule;
> - the h1 sits behind the glass;
> - the specification is a front-elevation drawing.
>
> Evidence for the change: `runs/20261110-011329Z/desktop/fold-01…04.png`. In all four folds the object is on the left, at the same azimuth, the same elevation (10° → 4°) and nearly the same size, boxed in columns 1–7 beside a text column. This capture predates the settle contract, so mid-move frames are possible, but the keyframes in `src/lib/film.ts` (K0 left, K1 left, both az 0°) confirm the sameness.
> **Sections changed:** Mood (Tactile), Type voice, Colour & light, Composition signature, Imagery strategy, Motion appetite, Hero archetype and Template tells. **New sections:** "3D composition: stage, layers, chapters", "Line-art language", Phones, and Token requests. **Rewritten:** the critic's checklist.

## Why A (the choice, in writing; 2026-11-09, still valid)
1. **A shows the object as an object.** Its first fold is the product large on the studio ground and one dimension line that is true (174.4 mm). Nothing competes with the model. B puts the product inside a still life; C puts it in the dark.
2. **A's language comes from this product, not from a category.** The graduations on the glass, the measured volumes and the part numbers are facts of the model; put a competitor's name in and the page breaks (swap test below).
3. **A is the furthest from both sibling sites.** atelier-north is warm paper, a light Garamond and low sun; verre is a dark candlelit room, Bodoni and glass. A is a cool, light studio, a heavy grotesk and steel (6 of 6 axes differ from each, below).
4. **C's best idea is the moment, not the page.** "Watch it rise" is the one thing only a glass-topped brewer called Riser can do, and it explains how the brewer works. It stays the signature.
5. **(2026-11-16) A's rule becomes literal, which is why line art belongs here and nowhere else in the portfolio.** "Lines are measurements" was a page rule; now the object itself is first shown as lines: a drawing with its numbers, which then rises into steel and glass. atelier-north uses line only as the pavilion's construction drawing on paper (warm, Garamond); Riser's drawing is a cool ink elevation with millimetres. They do not converge.

## Brand language (R2 record)
- **Category row:** 15, e-commerce / DTC product (traits of 12: a configurable object in a studio). **Deviations:** no reviews and no add-to-cart (pre-launch, honesty); the type pairing comes from outside the row.
- **Tension:** *"measured but tactile"*. **Brand fact:** the upper chamber is glass, and its four printed lines sit where 50, 100, 150 and 200 ml really are (80.7 / 91.0 / 101.2 / 111.5 mm above the base, `riser.model.json`).
- **Type voice:** Schibsted Grotesk (GF, OFL) + Martian Mono (GF, OFL). Sentence: *"a newsroom grotesk set heavy and tight, beside a wide technical mono that only ever carries numbers."*
- **Light:** a cool studio: a soft key above-left-front, a bright ceiling, a dark horizon band and a tall strip right. The steel shows a light top, a dark waist and a vertical highlight. One soft contact shadow sits directly under the object. **Material:** brushed and polished stainless steel. Glass is the product's second material, never the UI's.
- **Palette roles:**
  - dominant `page` oklch(0.955 0.004 250);
  - anchor `ink` oklch(0.24 0.02 255);
  - neutrals `sunken` oklch(0.925 0.006 250), `muted` oklch(0.47 0.015 255) and `rule` oklch(0.84 0.008 250);
  - accent `cobalt` oklch(0.46 0.15 260), sampled from the seal in the hero render.
- **Layout rule:** *"Lines are measurements: every ink line on the page dimensions the object or rules a measured table, and carries its number."* **(2026-11-16) Corollary:** the edges of the line drawing *are* the object, so they need no number. The dimension lines drawn around it carry the numbers. No other line art exists on the site.
- **Signature moment:** "Watch it rise", the coffee climbing the glass to the printed lines as you scroll. **Second device (2026-11-16):** the height cut that turns the drawing into the object (hero, on load) and the object back into its drawing (specification, on scroll). It uses the same verb as the signature: things rise from the base. Reduced-motion state: the stills listed per chapter below.
- **Hero archetype:** #10 object on pedestal, live, with #9's layering (the h1 behind the subject) and #22's configurator controls.
- **Divergence:**
  - **Swap test passes.** Put Fellow's kettle in and the graduations, the 180.0 ml valve line, the five-part list and the elevation's dimensions no longer describe anything.
  - **vs atelier-north, 6/6 axes differ:** display family; anchor hue and lightness (255 cool vs 60 warm); light temperature; material (steel vs concrete and paper); layout rule; signature.
  - **vs verre, 6/6 axes differ:**
    - Schibsted vs Bodoni;
    - a light page (L .955) vs a dark one (L .17);
    - a cool studio vs 1850 K candles;
    - steel vs glass as the primary material;
    - drawing-sheet lines vs the counter line;
    - a live fill vs a camera track.
  - **Clusters:**
    - **D (hairlines)** is hit and justified: lines exist only as measurements or as the object's own drawing, never as decoration, and there are no newspaper columns.
    - **E** is avoided: no eyebrows, no `→` on every link, and numbers only where they are a real sequence.

## Concept — name & one-sentence thesis
**Graduated** (2026-11-16 delta: *drawn*). *Every line on the page is a measurement of the object: the brewer arrives as its own technical drawing, rises into steel and glass in front of its headline, and as you scroll the coffee climbs past the lines printed where 50, 100 and 150 ml really are, until the brewer returns to a drawing for its specification.*

## Mood (3 words, each defined)
- **Exact.** Numbers carry one decimal and a unit (174.4 mm, 180.0 ml). Every number on screen traces to `riser.model.json` or is a `[PLACEHOLDER: …]`. A drawing is never out of focus, shaded or textured.
- **Clear.** One light, one ground, one accent. No texture, grain, gradient, bloom, vignette or chromatic aberration. The only shadow on the page is the product's own contact shadow, and the line drawing casts none.
- **Tactile.** The object fills ≥ 70% of the first viewport's height at 1440 × 900 and ≥ 36% at 390 × 844 (target 38%). It was 55% and 30%. The close-ups crop it larger than the viewport, so the steel's grain, the 2.2 mm glass wall and the walnut's figure read.

## Type voice (families, roles, scale contrast, tracking/leading rules)
| Role | Family (OFL, self-hosted WOFF2) | Size | Leading / tracking | Rules |
|---|---|---|---|---|
| Display (h1, home) | Schibsted Grotesk 800 | **136 px at 1440, 48 px at 390** (was 92 / 46; token request T1) | 0.94 / −3.5% | **2 lines at ≥ 1024**, broken "A stovetop brewer / you can see into."; ≤ 3 lines at 390 ("A stovetop / brewer you can / see into."); sentence case; full stop. It sits behind the object (Composition). |
| h1, inner pages | Schibsted Grotesk 800 | the previous `clamp(44px, 1.8rem + 4.4vw, 104px)` | 0.94 / −3.5% | ≤ 3 lines at 1440 (inner pages are unchanged this round [open]) |
| h2 | Schibsted Grotesk 800 | `clamp(32px, 1.2rem + 2.6vw, 64px)` | 1.0 / −3% | ≤ 2 lines at 1440; always beside the object, never behind it |
| h3 | Schibsted Grotesk 500 | 22–26 px | 1.25 / −0.5% | part and step names |
| Body | Schibsted Grotesk 400 | `clamp(17px, 0.95rem + 0.2vw, 19px)` | 1.55 / 0 | measure 52–68ch; always in front of the stage, never over the object |
| UI, buttons, nav | Schibsted Grotesk 500 | 15–16 px | 1 / 0 | sentence case, never caps |
| Measurements, captions, dimension numbers | Martian Mono 400 | 12–14 px | 1.5 / +2% | numbers and units only, `tabular-nums`; never a sentence longer than 8 words |
| Live readout (Watch it rise) | Martian Mono 500 | **56 px at 1440, 32 px at 390** (was ≈ 45 / 28; token request T2) | 1 / 0 | the number only ("150.0"), with its unit "ml" in 12 px caption mono after it |
| Wordmark | Schibsted Grotesk 800 | 20–22 px | 1 / +14%, caps | "RISER" |

**Scale contrast:** h1 ÷ body ≥ 7 at 1440 (136 ÷ 19 = 7.2) and ≥ 2.8 at 390 (48 ÷ 17). **Never** italic, never all-caps outside the wordmark, never Martian Mono for a heading. Never an outlined (stroke-only) or tinted h1: the type behind the glass is solid `ink`.

## Colour & light (palette from imagery in OKLCH, light direction, elevation, materials, grain)
Sampled with the R3 method from the `assets/raw` draft renders (2026-11-09). Contrast is WCAG 2, measured with the sRGB conversions in `tokens.json`.

| Token | OKLCH | Hex | Source in the renders | Use | Contrast on page |
|---|---|---|---|---|---|
| page | 0.955 0.004 250 | #eef0f3 | the studio ground the renders are composed on | page ground; what the glass shows behind it | — |
| sunken | 0.925 0.006 250 | #e3e7ea | the shadowed ground under the object | the parts band (chapter 03) only | — |
| ink | 0.24 0.02 255 | #192029 | the studio's cool hue at the darkest steel reflections | text; dimension lines; **visible edges of the drawing** | 14.43 |
| muted | 0.47 0.015 255 | #555b63 | the satin steel in shade, cooled and darkened | captions, mono labels; **hidden edges, extension lines, the centre line, the ghost** | 5.98 (5.47 on sunken) |
| rule | 0.84 0.008 250 | #c7cbd0 | — | 1 px table rows only, decorative | 1.43, never a boundary |
| line | 0.62 0.012 255 | #81878d | — | input and control borders (≥ 3:1) | 3.19 |
| cobalt | 0.46 0.15 260 | #1f53aa | the silicone seal | primary button, focus ring, selected finish, active part number, **the seam at the cut** | 6.39; white on it 7.08 |

**Accent area:** cobalt covers < 5% of any viewport. The seam is the only new use. It shows only while the cut is between the base and the knob, never at a settled chapter hold.

**Light and elevation (UI):** no UI shadows, gradients, glass panels or grain. Depth comes from the object, its contact shadow, the overlap with the h1, and the 1 px lines.

**The live scene's light (written so the engineer can match it):**
- **One studio for the stills and the live model.** It is the room `build_studio_room("cool")` in `design/assets/blender/riser.py:637-644`, which bakes `riser-studio-{1k,2k}.hdr`.
- The live scene may keep the baked 1k HDRI or rebuild the same room with drei `<Environment>` + `<Lightformer>` [recommendation: Lightformers, for crisper strip highlights on the polished rim and lid at the close-ups]. Either way it must reproduce this table and the signature below.
- Positions are in metres, with the product at the origin. They are converted from Blender (x, y, z) to three.js (x, z, −y), with three's +z toward the K0 camera's side of the room. Panels face the origin. The intensities are the Blender emission strengths. Use them as ratios, and calibrate the absolute scale until the first live frame matches `poster-steel-walnut`.

| Former | Shape, size (m) | three.js position | Colour (linear RGB) | Strength |
|---|---|---|---|---|
| key | rect 2.6 × 1.9 | (−2.4, 2.7, 2.6) above-left-front | (1.00, 0.97, 0.92) | 9.0 |
| strip right | rect 0.55 × 3.2 (tall) | (3.3, 0.5, 1.3) | (1.0, 1.0, 1.0) | 6.0 |
| rim left (behind) | rect 0.5 × 2.8 | (−2.6, 1.2, −2.8) | (0.92, 0.96, 1.00) | 5.0 |
| flag left | rect 0.9 × 3.6, black | (−3.4, 0.2, 0.6) | (0.01, 0.01, 0.012) | 1.0 |
| flag right | rect 0.9 × 3.6, black | (2.6, 0.2, −2.4) | (0.01, 0.01, 0.012) | 1.0 |
| room | 16 m cube, floor 4 m below | walls / floor / ceiling | (0.92, 0.93, 0.95) / 0.95 grey / (0.95, 0.96, 0.98) | 0.10 / 0.55 / 0.80 |

- **Signature of this light, checkable at K0 on the steel body:**
  - a light top band on the boiler's shoulder and the lid (the ceiling);
  - a dark waist band (the walls at 0.10);
  - one tall vertical highlight right of the axis (strip right);
  - two thin dark vertical reflections (the flags);
  - a cool bright edge on the left silhouette of the glass (rim left).
- **Tone mapping:** Khronos PBR Neutral (`NeutralToneMapping`), in the stills and live. **This deliberately deviates from spec D2's AgX.** The Cycles stills are graded in Khronos PBR Neutral (ASSET_PLAN.md), and the first live frame must land on the poster. AgX desaturates the walnut and greys the polished highlights against the stills.
- **Contact shadow:** at K0 and K2 only, under the boiler (drei `ContactShadows`, opacity 0.6 as now). It fades with the cut: the drawing has no shadow.
- **Ambient occlusion and depth of field: on the close-ups only (K1, K3, K4), never on line art.** [recommendation: `@react-three/postprocessing` N8AO + DepthOfField, spec D3]
  - AO darkens the collar–boiler joint, the lid's underside and the ferrule by ≤ ΔL 0.08, and draws nothing on empty canvas pixels.
  - DOF focus: K1, the front wall where the lines are printed; K3, the near rim; K4, the ferrule.
  - In focus (edge blur ≤ 1 px at 1440): the printed ticks, the near rim and the ferrule's front edge.
  - Defocused (≤ 4 px blur): the far glass wall and the column.
  - If the perf floors fail, drop AO first, then DOF. The contact shadow and the light stay.
- **Grain: off** ("Clear").
- **Materials named in captions and the parts list:** stainless steel, borosilicate glass, silicone, brass, walnut, ash.

## 3D composition: stage, layers, chapters (new, 2026-11-16)
### The stage
- **One persistent stage.** A fixed, full-viewport, **transparent** canvas runs from the top of the hero to the end of the specification (chapters 01–05). The object never has a box, square, frame or band of its own.
- **The page's own backgrounds show around and through the glass:** the page, and the `sunken` parts band. Through the glass you see whatever is behind it on the page (the h1 in chapter 01, the band's colour in chapter 03), never black and never a grey that differs from the ground beside the glass.
  - **The trap (verified in three 0.187, 2026-11-16).** With a transparent canvas, the transmission pass clears its target to white at alpha 0.5 (`WebGLRenderer.js` ≈ l. 2069: `if ( _currentClearAlpha < 1 ) _this.setClearColor( 0xffffff, 0.5 )`). The glass takes that alpha (`transmission_fragment.glsl.js:31`, `opaque_fragment.glsl.js:7`). Out of the box, the DOM h1 behind a transmissive glass reads through a ≈ 50% white veil, which fails O1's 7:1.
  - **Two routes; the engineer picks with a settled capture as proof:**
    1. [recommendation] **The h1's glyphs also go into the scene**, on a plane behind the object that coincides with the DOM h1's rect, for example drei `Text` with the same Schibsted 800 file. The glass then refracts them, bending them slightly at its silhouette, as real glass does. While the live stage shows them, the DOM h1 stays the real, selectable, read text with `color: transparent`. On the still path it is visible. This is the knowledge's rule for "a word that must refract" (`layout/3d-composition.md` § Layering).
    2. **Glass without transmission** (a transparent physical material with environment reflections). The DOM h1 shows through by plain alpha blending, crisp, with no refraction. For a 2.2 mm wall the difference is mostly at the silhouette edges.
  - This reverses TECHNICAL_SPEC.md's opaque-canvas decision. That document's owner must re-solve it, keeping the observable result above.
- **Layer order (back to front):**
  1. section backgrounds (page, sunken band);
  2. the home h1 (DOM, real text);
  3. the stage canvas (the object, its contact shadow, the line art);
  4. projected labels, dimension lines and the readout (DOM/SVG, `aria-hidden`);
  5. body text, lists, the table and controls (always opaque enough to read, never over the object);
  6. the header.
  
  This is hero-compositions.md's layer stack ("plate 0 → back-type 1 → subject 2 → front copy 3 → UI 4", l. 34) stretched over the whole home film.
- **Anchors.** Each chapter's section declares its frame from the table below through a DOM anchor, and the scene derives the camera from the anchor's rect. `besideText` in `film.ts` keeps working for the text columns.
  - **New for chapter 01:** the camera is also fitted to the h1's rect. The glass band frames the two lines (rule O1).
- **The object crosses boundaries.** The `sunken` band is ground: CSS, painted in the page's flow behind the display-type plane, never in WebGL. Its edges therefore pass *behind* the object and never slice it. During the 02 → 03 move the object passes over the band's top edge: half on page, half on sunken, with no seam, box or colour step around it, for ≥ 20% of a viewport of scroll. During 01 → 02 it travels across the column gutter from left to right, out to the right edge.

### Chapters (desktop, 1440 × 900; the framing at each chapter's hold)
**Units:**
- *Scale* is the projected height of the assembled brewer (174.4 mm) ÷ the viewport height. Above 1 means the object is cropped.
- *Position* is the turn axis's x ÷ the viewport width.
- *Camera* is the azimuth relative to K0 (K0 = the poster's yaw: the handle to the right, three-quarter), the elevation, and the vertical fov.

The numbers are targets for the builder to fit within ± 0.03 (position) and ± 5% (scale). The **framing rule** below is the hard floor.

| # | Chapter · anchor | Position | Scale | Camera | Style at the hold | Type relation | Background | Reduced-motion still |
|---|---|---|---|---|---|---|---|---|
| 01 | **Hero + configurator** `#stage` | **centre third, 0.57**: the object's body stands right of centre, on the word space "see \| into."; knob top 24 px under the header | **0.74** (the builder may raise it to 0.80 to satisfy O1; never shrink the h1), whole | K0: 0° · 10° · 30° (= poster) | arrives as a **drawing**, then the cut rises base → knob (on load); **settled: solid** | **h1 behind the object**: both lines pass behind the glass, between the rim and the handle (O1). The deck, finish radios, price line and actions are in cols 1–5 under the h1. "174.4 mm" dimension 32 px right of the handle tip. Control row under the object. | page | `poster-{body}-{wood}` alpha render at K0 framing, over the same DOM h1, with the 174.4 mm line |
| 02 | **Watch it rise** `#rise` | **right, ≈ 0.81**. Mirrored, because with the printed lines facing the camera the handle always points right on this model (INTERACTIONS.md:291). The handle bleeds off the right edge. Cropped by the bottom edge (boiler out of frame); knob ≤ 24 px from the header. | **1.12–1.15**, cropped (≥ 1.11 keeps ×1.5 over K0) | K1: printed lines facing the camera (≈ 0°) · 4° · 30° | solid; the coffee climbs 0 → 150 ml; DOF | **labels in front**: the four line labels form a ruler on the glass's **left** wall, and the readout rides the coffee surface to their left. The steps are beside, in **cols 1–5**. | page | `brew-150` alpha at K1 framing, the four labels, readout "150.0 ml" |
| 03 | **Five parts** `#parts` | **right, 0.66** | **0.52** (the lifted stack spans 0.92), whole | K2: 70° (the sign that sends the handle away to the right; −70° in the film's convention per INTERACTIONS.md) · 14° · 30° | solid parts + **the ghost**: the assembled brewer's silhouette in hidden-line dashes, where the parts return to | **labels in front**: number + name on 1 px leaders running left, ending ≥ 24 px before the list. The list is beside, in cols 1–5. | **sunken** band, full bleed; the object enters across its top edge | `exploded-{body}-{wood}` alpha at K2 framing + `ghost-exploded` SVG |
| 04a | **Glass up close** `#glass` | **left, 0.30**; the rim may bleed past the left edge by ≤ 15% of its width | **2.0**, cropped: rim, glass and column top only | K3: +20° · **38°** (looking down into the chamber) · 30° | solid; DOF | **beside**: words in cols 8–12. **In front**: two dimensions on the rim, "2.2 mm" across the glass wall and "Ø 84.0 mm" across the rim's ellipse. | page | `detail-glass` alpha at K3 framing, with the two dimensions |
| 04b | **Handle up close** `#handle` | **right, 0.70**; the handle's end may bleed past the right edge | **1.8**, cropped: handle, ferrule, collar, valve; lid out of frame | K4: the handle at 115° to the view axis (≈ −55°) · 6° · 30° | solid; DOF | **beside**: words + the compact finish radios in cols 1–5. **In front**: a "10°" arc dimension on the handle's tilt, and the labels "Walnut, 86.0 mm" and "Brass valve, 33.0 mm above the base". | page | `detail-handle` alpha at K4 framing, with the labels |
| 05 | **Specification** `#specification` | **left, 0.27** | **0.62**, whole | K5: **Blender's front view** (the handle in profile pointing right, the printed lines facing the viewer: `riser.py:40` A_HANDLE 0°, A_TICKS −80°) · **0°** · **≤ 8°** (flattened to an elevation; the radius grows so the size stays continuous) | **line art**: on scroll, the cut sweeps knob → base (solid → drawing), then the dimensions draw | **dimensions in front**, as part of the drawing. "Specification." and the table are beside, in cols 8–12. | page | `drawing-elevation` SVG with every dimension, beside the table |
| — | Closing band, footer | the stage releases at the end of 05: the drawing scrolls away with the page | — | — | — | — | page | — |

**Framing rule (hard).** Consecutive chapters differ in at least two of these:
- **scale**: ≥ 1.5× either way;
- **side**: the axis moves between thirds: left < 0.4 w, centre 0.4–0.6 w, right > 0.6 w (as in `knowledge/layout/3d-composition.md`);
- **angle**: ≥ 30° of azimuth or elevation;
- **style**: solid vs line, the ghost not counting.

Pairs as specified:

| Pair | Scale | Side | Angle | Style | Count |
|---|---|---|---|---|---|
| 01 → 02 | 0.74 → 1.12 (×1.51) ✓ | centre → right ✓ | Δel 6° ✗ | solid → solid ✗ | 2 |
| 02 → 03 | 1.15 → 0.52 (÷2.2) ✓ | right → right ✗ | Δaz 70° (K2 at 70°, the sign that sends the handle away to the right; −70° in the film's convention per INTERACTIONS.md) ✓ | ✗ | 2 |
| 03 → 04a | 0.52 → 2.0 (×3.8) ✓ | right → left ✓ | Δaz 50° or 90°, depending on K3's +20° in the film's convention; Δel 24°; ≥ 30° either way ✓ | ✗ | 3 |
| 04a → 04b | ✗ | left → right ✓ | Δaz ≈ 75°, Δel 32° ✓ | ✗ | 2 |
| 04b → 05 | 1.8 → 0.62 (÷2.9) ✓ | right → left ✓ | Δel 6°, fov 30° → 8° | solid → line ✓ | 3 |

**Observable proxies for the critic.**
- **Side:** which third holds the turn axis. On a screenshot, read it from the knob and the column, which sit on the axis.
- **Scale:** "whole, X% of height" vs "cropped".
- **Elevation:** read from the ellipse of a circular edge, where minor ÷ major ≈ sin(elevation):
  - K0's rim ≈ 0.17;
  - K1 ≈ 0.07;
  - K2 ≈ 0.24;
  - K3 ≈ 0.62;
  - K5 = 0, a straight line.
- **Azimuth:** read from the handle's direction:
  - K0: right, three-quarter;
  - K2: away to the right;
  - K4: along the view;
  - K5: in exact profile.

## Line-art language (new, 2026-11-16)
Line art is the brand rule made literal: the brewer is first shown as its own measured drawing. It appears in **exactly three places on the home page**, and nowhere else (no wireframe ornaments, line icons or drawn backgrounds):
1. the hero arrival;
2. the ghost behind the exploded parts (chapter 03);
3. the specification's front elevation (chapter 05).

Inner pages are unchanged this round [open].

### The lines (observable rules)
| Line | Colour | Weight (CSS px, at any DPR) | Pattern | What it draws |
|---|---|---|---|---|
| Silhouette | `ink` | **2** | solid | the outline of every surface against the ground, including the smooth lathed sides of the boiler, glass and knob (view-dependent) |
| Visible edge | `ink` | **1.5** | solid | creases ≥ 12° (the collar's 24 facets at 15° each, profile corners); the four printed lines on the glass. 12° rather than the knowledge's 15–30° default, so the collar's facets draw. |
| Leading edge (draw-on only) | `ink` | **2.5**, thinning to 1.5 within 160 ms | solid | the newest 6% of the reveal |
| Hidden edge | `muted` | **1** | dashes **5 on / 4 off** | edges behind steel, wood or silicone: the funnel basket inside the boiler, the column below the collar, the far half of the base's ellipse |
| Centre line | `muted` | 1 | dash-dot **16 / 4 / 2 / 4** | the turn axis, at K5 only, running 12 px past the knob and the base, marked "℄" in 12 px mono |
| Dimension line | `ink` (`line-measure`) | 1 | solid, 13 px end ticks (`size.tick`) | one number from `riser.model.json`, in 12 px Martian Mono, never overlapping an object line. On the drawing (K5, the ghost) lengths are **bare numbers** ("174.4", "Ø 92.0"), and the caption states "dimensions in mm". Units stay on angles ("10°") and volumes ("50 ml"). The hero's standalone dimension keeps its unit, "174.4 mm", because it has no drawing caption. |
| Extension line | `muted` | 1 | solid; 4 px gap from the object; 6 px past the dimension line | — |
| Seam | `cobalt` | **2** | solid | the section contour at the cut height (a full ellipse at K0, a straight line at K5) |
| Ghost (K2) | `muted` | 1 | dashes 5 / 4 | the assembled brewer's outer silhouette only, no inner edges, at the assembled position |

- **Glass hides nothing.** Anything behind glass is drawn as a visible edge, solid: the column, through the chamber. Anything behind steel is hidden, dashed: the basket, through the boiler. On a screenshot, the column is solid and the basket is dashed. This is the drawing's version of "a brewer you can see into".
- **Silhouettes are mandatory.** A drawing that shows only crease edges (the boiler without its left and right outlines) is wrong. Note for the engineer: `EdgesGeometry` alone gives creases, not view-dependent silhouettes of smooth surfaces. Add them, for example with conditional edges or an outline pass.
- **Line colours equal their tokens.** Lines are not tone-mapped (`toneMapped: false`), so an `ink` line's core pixels measure #192029 on a screenshot.
- **No fills, shading, hatching, texture or grid.** The drawing casts no shadow.
- **No fake drafting ornaments:**
  - crosshairs, registration marks or corner brackets;
  - coordinates, "FIG." numbers, sheet or revision numbers;
  - a scale claim ("1:2") or a title block with invented data.
  
  The caption is "Drawing — front elevation, dimensions in mm." (mono 12 px), just as renders are captioned "Render — …".

### The hero arrival: drawing → object (on load, once per page view)
Times run from the first paint of the drawing.

| t (ms) | What happens |
|---|---|
| 0–900 | The visible edges draw on **from the base upward**: the reveal key is height, with the 2.5 px leading edge. |
| 300–900 | The hidden edges draw on, in the same direction. |
| 900–1300 | The 174.4 mm dimension line extends base → top, and its number fades in over 140 ms when the line arrives. |
| 1300–2700 | **The cut rises base → knob** (smootherstep): solid steel, glass and wood below the cut; the drawing above it; the 2 px cobalt seam at the cut, as the object's section contour. The contact shadow fades in over the cut's first 20%. As the glass solidifies, the h1 behind it is seen through real glass instead of through lines. |
| 2700 | Settled: solid, with no lines but the 174.4 mm dimension. `deosSettled()` turns true. |

- Any input completes the rest in 240 ms: pointer down on the stage, a control, a key, or a scroll of more than 8 px. The controls work from the first frame.
- If the live model is not ready 1500 ms after the draw-on ends, the cut plays in 2D: the solid poster is clipped upward over the drawing, with a straight 2 px cobalt seam. The canvas then joins later, at the solid state. Never solid → drawing → solid.
- **For the critic:** the build must offer a way to freeze the arrival at a fraction for capture. INTERACTIONS.md names it (a query parameter, for example).
- **Reduced motion, Save-Data, no WebGL:** no drawing, no cut. The solid alpha poster sits over the h1, with the 174.4 mm line.

### The specification: object → drawing (scroll-driven, reversible)
Over chapter 05's track:
- p 0–0.35: the camera moves K4 → K5 and the fov flattens to ≤ 8°;
- p 0.35–0.60: the cut sweeps knob → base, with the cobalt seam as a straight line;
- p 0.60–0.80: the dimensions draw in order: the height; the ordinates from the base datum, bottom to top; then the widths and diameters;
- p 0.80–1: hold.

The motion-designer may move these boundaries by ± 0.1. Scrolling up plays the sequence in reverse.

**The elevation's dimension set at 1440.** Lengths are bare numbers, set exactly as below. The caption "Drawing — front elevation, dimensions in mm." carries the unit; angles and volumes keep theirs.
- **Overall:** height **174.4** (left, a full dimension line) and width with the handle **183.2** (below the base, from the spout's tip to the handle's tip).
- **Diameters:** boiler **Ø 92.0** (below, inside the width) and glass **Ø 84.0** (above the rim).
- **Glass:** height **71.6**, on the right of the glass above the handle.
- **Ordinates from the base datum:** the valve **33.0** (left); the four printed lines **80.7 · 91.0 · 101.2 · 111.5**, each labelled with its volume ("80.7 — 50 ml"), on the right of the glass. Labels ≥ 8 px apart (they are 33 px apart at this scale).
- **Angle:** the handle's tilt **10°**, as an arc.

The table beside it repeats every number (the drawing is `aria-hidden`; the table is the accessible source).

### The ghost (chapter 03)
- It fades in (0 → 1 over 0.1 of the track) once the parts have lifted 50%, and fades out with the close-up.
- It never covers a label.
- It shows where each part screws back: the lid's ghost sits 132.6 mm below the lifted lid (`explode_offsets_mm.lid`).

## Composition signature (grid, asymmetry, whitespace profile, pacing)
- **Grid:** 12 columns at ≥ 1024 px, 24 px gutters, outer margin `clamp(20px, 4vw, 64px)`; 8 columns at 768–1023; 4 at < 768. **The composition with the type behind the object applies at ≥ 1024.** Below 1024 the phone composition applies, at a larger scale.
- **The stage is the signature** (replaces the square stage of 2026-11-09):
  - one transparent stage for chapters 01–05, with no box;
  - the object re-framed per chapter by the table above: side, scale, angle and style;
  - crops at the viewport edges in the close-ups;
  - the h1 behind the glass in the hero.
  
  **Never** a stack of full-width bands with the object boxed on one side.
- **Overlap rules:**
  - The object may be in front of the home h1 only.
  - It is never over body text, a list, the table, a label, a control or the header: ≥ 24 px clear of each one's box, at every hold.
  - Labels and dimension numbers sit in front of the object, on glass or on the page only, never on steel, wood or coffee.
- **Dimension lines** (unchanged in principle): 1 px `ink`, 13 px end ticks, a number in mono. At K0: one vertical line 32 px right of the handle's tip, from the projected base to the top of the knob, labelled "174.4 mm" to its left, level with the top tick.
- **No cards, boxes or rounded panels.** Lists are rows ruled by 1 px `rule` lines. Never three or more equal tiles in a row.
- **Whitespace:** section padding 120–160 px desktop, 72–96 px mobile. One full-bleed tonal change per page (the `sunken` parts band).
- **Pacing (home):** chapters 01–05 on the stage (table above), then the closing band "Tell me when it's ready." and the footer, off the stage. Every chapter's words scroll natively past the held object. The rhythm of scale is whole → crop → whole → crop → crop → whole. The side changes at every hand-over except 02 → 03, which stays right and changes scale (÷2.2) and angle (70°) instead. The angle climbs to 38° at the rim, then flattens to 0° for the drawing.

## Imagery strategy (source ladder choice, shot list summary, treatment/grade) → ASSET_PLAN.md
- **Source ladder:** rung 3, local 3D renders (Blender 5.2.2, Cycles CPU) from `design/assets/blender/riser.py`, plus the live GLB from the same script. Licence-clean and deterministic. Every still is captioned "Render — …"; every drawing "Drawing — …". Nothing is presented as a photograph.
- **New this round (requests to the asset-director, who owns ASSET_PLAN.md):**
  1. **Alpha stills at each keyframe's framing.** So the still path keeps the composition and the framing rule:
     - `poster-{body}-{wood}` (K0);
     - `brew-150` (K1);
     - `exploded-{body}-{wood}` (K2);
     - `detail-glass` (K3);
     - `detail-handle` (K4).
     
     Render them with Cycles Film → Transparent + Transparent Glass, so the h1 and the band show through the glass, and with the contact-shadow pass kept as alpha.
  2. **Line-art stills, as SVG** with `vector-effect: non-scaling-stroke` at the weights above:
     - `drawing-hero` (K0 camera; Grease Pencil Line Art, `GreasePencilLineartModifier`, checked in Blender 5.2.2 on 2026-11-13 per the spec);
     - `ghost-exploded` (K2 camera, silhouette only);
     - `drawing-elevation`, written directly from the lathe profiles in `riser.py:43-90`, which makes it exact.
- **Treatment:** the cool studio only, Khronos PBR Neutral, OpenImageDenoise. No added grain, vignette or LUT. DOF only on the K1, K3 and K4 stills, matching the live focus.
- **Framing rule (checkable):** each still matches its keyframe's position, scale and camera from the chapter table at 1440 × 900 (± 0.03 position, ± 5% scale). The K0 poster and the first live frame overlap exactly.

## Motion appetite & the ONE signature moment
- **Appetite: M4, cinematic [confirmed: dlesieur, 2026-11-09, "Riser as the 3D flagship"; the user on 2026-11-13: "more 3D"].** One signature, "Watch it rise", plus **one device used twice**: the height cut between the drawing and the object (the hero arrival on load; the specification's return to the drawing on scroll). Everything else is the camera moving with scroll between the chapter frames.
- UI feedback stays at 120–240 ms. The finish swap is a 240 ms crossfade of the material values.
- **Still excluded:**
  - idle autorotation, orbit or zoom controls;
  - scroll-jacking, snapping or a smooth-scroll library (the glide is damping in the render loop);
  - fade-up on body text, parallax layers, cursor effects, bounce;
  - the object performing on its own;
  - lines that wiggle, glow, pulse or "scan".
- **The film's frame rule (checkable):** at every hold, the object matches its row of the chapter table. Between holds it moves only with scroll, and it never passes over body text, labels or controls. It may pass in front of the h1 and across the parts band's edge.
- **Signature: "Watch it rise"** (chapter 02).
  - **Mechanics:**
    - The stage holds K1 while four steps scroll past (fill, level, heat, it rises).
    - Over the last step's track (≈ 140svh) the coffee climbs 0 → 150 ml with scroll progress.
    - It stops at 150, not 200: the boiler holds 180.0 ml of water and the grounds keep some of it. The measured yield of a real brew is `[PLACEHOLDER: yield from a full boiler; owner: client]`.
  - **Readout:**
    - a live mono figure, "0.0" → "150.0" with "ml" after it, computed from the model's rule (4.881 ml per mm of height);
    - **its baseline rides the coffee surface** (± 4 px), to the left of the line labels;
    - the four line labels (50 / 100 / 150 / 200 ml) sit at the glass's left wall, level with the projected printed lines (± 2 px).
    - **The lane (measured):** "150.0" at 56 px Martian Mono 500 is 195 px, and "200 ml" at 12 px is 48 px. At 1440, the lane runs from 24 px after the steps column (cols 1–5) to the glass's left wall: x ≈ 621 → 923 with the axis at 0.81 and scale 1.12. It holds, right to left, the labels (12 px from the wall), then the readout and its unit (16 px before the labels).
    - If a width cannot hold them, the readout may drop to 48 px. Below that, move the axis left (the glass may cross the margin) before shrinking the readout further.
  - **Reduced motion and no WebGL:** no pin, no scrub. The 150 ml still at K1 framing with its four labels and "150.0 ml", and the four steps in normal flow.

## Hero archetype (from knowledge/layout/hero-compositions.md) and why
- **#10 Object on pedestal (3D)**, live, **layered as #9 (text behind the subject)**, with **#22's configurator controls**.
- **Layout at 1440 × 900.** Measured on 2026-11-16 with the site's WOFF2 files in Playwright's Chromium, at 136 px and −3.5%:
  - line 1 "A stovetop brewer" is 1168 px wide;
  - line 2 "you can see into." is 1043 px;
  - a word space is 21 px;
  - the cap height is 96 px;
  - the two-line block (line 1's cap top → line 2's baseline) is 224 px.
  
  The layout:
  - **The h1**, 136 px, two lines, runs behind the object from the left margin. Line 1 is indented ≈ 0.5 em (66 px), so that its word space "stovetop | brewer" stands over line 2's "see | into.".
  - **The object:** axis at 0.57 w (x ≈ 818, on those two word spaces), 0.74 of the height, knob 24 px under the header.
  - **The glass frames the h1.** Line 1's cap top is ≥ 8 px below the rim's lower edge (z 144.5 mm), and line 2's baseline is ≥ 8 px above the handle's upper edge (z ≈ 80 mm), wherever they share x. At scale 0.74 that band is ≈ 246 px for the 224 px block. If it does not fit at a width, raise the scale (≤ 0.80); never shrink the h1.
  - **You read "see into" through the glass.** The glass (Ø 84 mm ≈ 320 px) stands over "…ee int…" of line 2 and "…op br…" of line 1.
  - **The column stands on the word spaces.** The steel column (Ø 11 mm ≈ 42 px; the cap above it Ø 14 mm) is wider than a word space (21 px), so its centre line falls in the space of each line it crosses, and no glyph loses more than 12 px of its width to steel. At other widths, no glyph loses more than half its width.
  - **Under the h1, in cols 1–5:** the deck, the two finish radio groups, the price line, the primary action and the text link. They start ≥ 24 px below the lowest point the handle reaches over cols 1–5 when the model is turned (≈ y 584 at 1440 × 900). If the stack runs past the fold, the actions may sit ≤ 48 px below it. The object and the h1 never shrink to make room.
  - **Under the object:** the turn buttons, the angle readout and "Take it apart", in one row.
  - **Turned or taken apart** (a visitor's action): the handle or the lifted parts may pass in front of the h1, never in front of the deck or controls.
- **Why:**
  - The brief's object must be turnable: the decision table's "configurable product" → #22, "one physical hero product" → #10.
  - The h1's claim, *"you can see into"*, is demonstrated by the h1 itself: you read "see into" through the glass. That is the only reason the type sits behind the object, and the reason it happens once.
  - The poster is a fast LCP, and the h1 (text) is the LCP candidate besides it.
- **Runners-up:** #22 product configurator (its controls are kept; its price column is not, since the price is a placeholder); #8 split asymmetric (the specification uses it, with the drawing as the image).

## Phones (390 × 844; the composition below 1024)
- **The stage band:**
  - the same persistent scene for chapters 01–05, held in a **sticky band** from the header's bottom edge to 50svh (≈ 358 px at 844);
  - the band's ground is opaque CSS: `page`, or `sunken` while chapter 03 holds;
  - the canvas inside the band is transparent over that ground;
  - **the text scrolls in the lower half and slides under the band's lower edge.** The band is in front of the copy, so the copy is cut by the band's edge and the object never is (the knowledge's "never let a hard section edge slice the object").
  
  Nothing is ever drawn over the object except labels on glass or page. The band releases at the end of chapter 05 and scrolls away.
- **Side** uses the same thirds as on desktop. The framing rule is unchanged.

| # | Phone frame (axis x ÷ w · scale ÷ 844) | Simplified |
|---|---|---|
| 01 | 0.36 · **0.38** whole (≈ 320 px), knob 16 px under the header; the handle (three-quarter) ends ≥ 16 px inside the right edge at K0 and may bleed when turned | **No type behind the object**: the h1 (48 px, 3 lines) starts ≥ 16 px under the contact shadow. A 145 px-wide glass would cut 3 lines of 48 px type into fragments. The 174.4 mm line stays. The arrival is unchanged. |
| 02 | 0.62 · 0.75, cropped (boiler out), glass right of centre | The line labels sit on the glass's **left** wall, as on desktop. The readout does not ride: it sits fixed at the band's top-left, 32 px. |
| 03 | 0.50 · 0.26, the stack fits the band | Part labels show the number only ("01"–"05"); the names stay in the list. The ghost stays. |
| 04a / 04b | 0.36 · 1.3 / 0.64 · 1.2, cropped (left → right) | One in-front label each: "2.2 mm" / "10°". |
| 05 | 0.34 · 0.33, the drawing fits the width | Dimensions reduced to 174.4, 183.2 and the four line ordinates. The table panel scrolls over the drawing. |

## Template tells kept on purpose (with reason) / anti-references
- **Hairlines (cluster D):** kept, because each line is a measurement, a table row, or the object's own edge. There are no decorative rules and no newspaper columns.
- **Mono labels:** kept for numbers only (cluster C's mono labels without its dark page and glow).
- **A blue accent:** it is the product's silicone, sampled from the render. It never appears as a gradient, glow or large field (< 5% of any viewport). The seam is 2 px.
- **(new) The big word behind the product** (the sneaker-site trope): kept, once. It is the real h1, solid ink, behind *glass*, so the glass's transparency is the point. It is never an outlined word, a word that isn't the h1, or a second instance on the page. This deliberately exceeds `layout/3d-composition.md`'s limit of "one word or one short line" behind the object. Two lines are allowed here because what stands over them is glass, which hides no glyph, and the steel takes ≤ 12 px of any glyph (rule 7).
- **(new) The sticky 3D product film** (the Apple-page trope): kept, because every frame is a measured view with its numbers, and the framing changes by rule rather than a slow orbit.
- **(new) The zig-zag of sides:** the side changes at every hand-over except 02 → 03, which stays right and changes scale (÷2.2) and angle (70°) instead. Scale, crop and angle change with the side (pairs table), so it never reads as a left/right ping-pong of the same view.
- **Anti-references:**
  - a store template (promo bar, carousels, pill buttons, email modal: Fellow's shell);
  - a grey default 3D model spinning on a gradient;
  - black spotlight staging;
  - pale grey with orange accents and technical icons (teenage engineering's territory);
  - coffee-shop browns, beans, latte art and steam clichés;
  - an Italian-flag palette;
  - **(new)** "blueprint" styling: white lines on blue, cyan or neon wireframes on black, graph-paper grids, laser "scan" lines, glitch, holographic shaders, and drafting ornaments with invented data.

## Checklist for the critic (observable on settled screenshots)
Capture each chapter at its hold, at 1440 × 900, 1280 × 800, 1024 × 768 and 390 × 844, after `window.deosSettled()`. INTERACTIONS.md gives each hold's scroll position and the arrival-freeze parameter. "K0…K5" refer to the chapter table.

**Framing and composition**
1. Each hold matches its row of the chapter table: the side (the third holding the turn axis, read from the knob and the column); the scale (whole and its height share ± 5%, or cropped as written); the elevation proxy (a circular edge's minor ÷ major ≈ sin of the elevation, ± 0.05); and the style.
2. Every consecutive pair of holds differs in ≥ 2 of: scale ≥ 1.5×, side (a move between thirds), angle ≥ 30°, style. The same applies on phones.
3. At no hold is the object inside a box, square, frame or band of its own. There is no visible canvas edge. Across the top edge of the parts band, the object shows over both grounds with no colour step around it.
4. The first fold at 1440 × 900 shows the object at ≥ 0.70 of the height. At 390 × 844, ≥ 0.36 (≥ 300 px).

**Type and layering**

5. The home h1 is Schibsted Grotesk 800, 136 px (± 4) at 1440 and 48 px (± 2) at 390, in 2 lines at ≥ 1024 and ≤ 3 lines at 390, in sentence case and ending with a full stop. It is real text (selectable), not an image.
6. **O1.** At K0 at ≥ 1024, both h1 lines pass behind the glass. Line 1's cap top is ≥ 8 px below the rim's lower edge, and line 2's baseline is ≥ 8 px above the handle's upper edge, where they share x. Letters behind the glass read through it at ≥ 7:1 against the ground seen through the glass.
7. At 1440, the column's centre line falls in a word space of each h1 line it crosses ("stovetop | brewer", "see | into."), and no glyph loses more than 12 px of its width to steel. At 1280 and 1024, no glyph loses more than half its width. Every word of the h1 can be read on the screenshot.
8. **O2.** At every hold, the object's silhouette is ≥ 24 px clear of every body-text block, list, table, control and label box, and of the header. Turned 90°, 180° and 270° (Turn right × 2, 4, 6) at K0, it is still clear of the deck and controls.
9. **O3.** Labels and dimension numbers in front of the object sit on glass or page only (never on steel, wood or coffee), at ≥ 4.5:1 against their worst background pixel.
10. The only type behind the object anywhere on the site is the home h1 at ≥ 1024.

**Line art**

11. Line art appears only at: the arrival (frozen at 0.5), K2's ghost and K5. Nowhere else.
12. Line-weight hierarchy: silhouettes are 2 px and visible creases 1.5 px (± 0.5), both solid `ink` (#192029 at the line's core pixels). The outlines of the boiler, glass and knob are drawn. Hidden edges are `muted`, 1 px, dashed 5 / 4. The column behind the glass is solid; the basket inside the boiler is dashed.
13. Arrival frozen at 0.5: solid below a cut at 87.2 mm (half of 174.4, ± 4 px), drawing above it, a 2 px cobalt seam on the section contour. The h1 shows through both halves.
14. K5 is an elevation: the rim and the base are straight horizontal lines; the boiler's sides are straight within 1° of the specified profile; the handle's tilt measures 10° (± 1°); the drawing's height ÷ its width with the handle = 174.4 ÷ 183.2 = 0.952 (± 0.02).
15. Every dimension line is 1 px `ink` with 13 px end ticks, and carries a number that matches `riser.model.json`.
    - On the drawing (K5 and the ghost), lengths are bare numbers, with "dimensions in mm" in the drawing's caption. Angles carry "°" and volumes "ml". Spot-check: 174.4, 183.2, Ø 92.0, Ø 84.0, 71.6, 33.0, "80.7 — 50 ml" / "91.0 — 100 ml" / "101.2 — 150 ml" / "111.5 — 200 ml", and 10°.
    - The hero's standalone line reads "174.4 mm", with its unit.
    - Numbers never overlap an object line, and labels are ≥ 8 px apart.
16. No fills, shading, hatching, grid, glow, crosshairs, coordinates, "FIG." numbers or invented title-block data. The drawing has no shadow. Its caption begins "Drawing —".

**Light, colour, honesty**

17. On the steel at K0: a light top band, a dark waist, one tall highlight right of the axis, two thin dark reflections. The first live frame matches the poster (no jump on the crossfade).
18. DOF and AO only at K1, K3 and K4. In focus there: the printed ticks, the near rim, the ferrule's front edge. No grain, bloom or vignette anywhere.
19. Exactly one accent hue (cobalt #1f53aa) appears, only on the primary button, focus rings, the selected finish, the active part number and the seam (never at a settled hold). It covers < 5% of any viewport.
20. No UI box-shadows, gradients, or border-radius above 2 px (the finish swatches excepted: 28 px circles that show the material).
21. Martian Mono appears only on numbers, units and short readouts. No heading uses it.
22. "Watch it rise": the readout's baseline is level with the coffee surface (± 4 px). It reads 50.0 / 100.0 / 150.0 when the surface is at the matching printed line, and the line labels are level with the printed lines (± 2 px).
23. The footer on every page carries the demo disclosure. Every render caption begins "Render —", every drawing caption "Drawing —". No reviews, ratings or invented numbers. Unknowns are shown as `[PLACEHOLDER: …]`.

**Still path and phones**

24. Under reduced motion (and without WebGL), every chapter shows its still from the table's last column: same side and scale as its live hold, every caption and all text, no pin, no hidden content. The hero still shows the h1 through the poster's glass.
25. At 390: the object stays inside the sticky band (header → 50svh) at every hold, and the band's ground is opaque. Body copy slides under the band's lower edge and never crosses the object. No text is drawn over the object except labels on glass or page. The h1 sits ≥ 16 px under the contact shadow in the first fold.
26. No cards, carousel, promo bar, modal, or row of ≥ 3 equal tiles. Section padding ≥ 120 px at desktop. Body measure 52–68ch.

## Changes this direction forces in other documents (for the lead to route)
- **INTERACTIONS.md (motion-designer):**
  - the film table re-keyed to K0–K5, with the new positions and scales, K5 and its track (≈ 160svh), and the arrival timeline;
  - the arrival-freeze parameter for capture;
  - hold positions per chapter;
  - the readout riding the surface;
  - "no post-processing" replaced by DOF/AO at K1, K3 and K4;
  - the stage extended through 05.
- **TECHNICAL_SPEC.md:**
  - a transparent canvas, with the glass solved under it;
  - Lightformers, or the HDRI with the same room;
  - line-art passes (depth pre-pass, visible / hidden, silhouettes, reveal and cut uniforms);
  - post-processing on the close-ups;
  - the budgets from spec D1 (≤ 60k segments).
- **ASSET_PLAN.md (asset-director):** the alpha stills at keyframe framing and the three SVG drawings (Imagery strategy).
- **PAGE_SPECIFICATIONS.md (ux-architect):** chapter 03's labels run left; chapter 05 gains the drawing and its caption. Copy is unchanged.

## Token requests for the visual designer
| # | Token | Value | Why |
|---|---|---|---|
| T1 | `text.h1` (home) or a new `text.display` | 48 px at 390 → 136 px at 1440 (linear, e.g. `clamp(48px, 0.956rem + 8.38vw, 136px)`) | the h1 behind the glass; inner pages may keep the current `text.h1` |
| T2 | `text.readout` | 32 px at 390 → 56 px at 1440 | the readout rides the coffee surface as the chapter's display figure |
| T3 | `color.line.edge` | `{color.steel.900}` | visible edges of the drawing |
| T4 | `color.line.hidden` | `{color.steel.700}` | hidden edges, extension lines, the centre line, the ghost |
| T5 | `color.line.seam` | `{color.cobalt.500}` | the cut's seam (an accent use, area < 5%) |
| T6 | `border.silhouette` / `border.edge` / `border.edge-lead` / `border.seam` | 2px / 1.5px / 2.5px / 2px | line weights (hidden and dimension lines use `border.hair` 1px) |
| T7 | `stroke.hidden` / `stroke.centre` | DTCG strokeStyle dashArray [5px, 4px] / [16px, 4px, 2px, 4px] | hidden lines, ghost / the axis |
| T8 | `duration.draw` / `duration.dimension` / `duration.cut` / `duration.complete` | 900ms / 400ms / 1400ms / 240ms | the arrival timeline; the skip on input |

## Open
- [open] Route 1 or route 2 for the h1 behind the glass (Stage). The default transparent-canvas transmission fails O1, as verified above. Route 1 also needs the font to load in the scene: whether drei/troika `Text` takes the site's WOFF2 is UNVERIFIED (check `troika-three-text` in `node_modules`). The fallback is a TTF/WOFF build of the same OFL family.
- [open] The alpha stills (Imagery strategy). Whether Cycles' Film → Transparent Glass is available in Blender 5.2.2 is for the asset-director to verify (`scene.cycles.film_transparent_glass`; UNVERIFIED here).
- [open] Whether N8AO and DOF hold the perf floors on the transparent canvas. The drop order is written above.
- [open] Inner pages (/brew/, /care/, /register/) keep the 2026-11-09 direction this round.
