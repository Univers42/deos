# riser — Art direction
> Owner: creative-director (played by claude, delegated by dlesieur, 2026-11-09) · Every rule must be checkable on a screenshot.
> **Approved concept tile: `concepts/a-graduated.html`**, with one layer adopted from `concepts/c-blue-flame.html`: its signature moment, *the coffee rising in the glass to the printed lines*, moved onto A's light page.
> Rejected: `concepts/b-counter.html` and C's dark page (reasons below). Tile captures: `concepts/shots/<tile>/contact-sheet.png` and `…/desktop/fold-01.png`.

## Why A (the choice, in writing)
1. **A shows the object as an object.** Its first fold is the product large on the studio ground, the h1 beside it, and one dimension line that is true (174.4 mm). Nothing competes with the model. B puts the product inside a still life; C puts it in the dark.
2. **A's language comes from this product, not from a category.** The graduations on the glass, the measured volumes and the part numbers are facts of the model; a competitor's name swapped in breaks the page (swap test below).
3. **A is the furthest from both sibling sites.** atelier-north is warm paper, a light Garamond and low sun; verre is a dark candlelit room, Bodoni and glass. A is a cool, light studio, a heavy grotesk and steel (6 of 6 axes differ from each, below). B lands next to atelier-north (warm ground, soft serif, warm low sun) and on convergence cluster B; C lands next to verre (dark warm-lit page) and on cluster C (near-black, one luminous accent, mono labels).
4. **C's best idea is the moment, not the page.** "Watch it rise" is the one thing only a glass-topped brewer called Riser can do, and it explains how the brewer works. It is adopted as the signature, on A's light page, with A's numbers.

## Brand language (R2 record)
- **Category row:** 15, e-commerce / DTC product (traits of 12: a configurable object in a studio). **Deviations:** no reviews and no add-to-cart (pre-launch, honesty); the type pairing comes from outside the row.
- **Tension:** *"measured but tactile"*. **Brand fact:** the upper chamber is glass, and its four printed lines sit where 50, 100, 150 and 200 ml really are (80.7 / 91.0 / 101.2 / 111.5 mm above the base, `riser.model.json`).
- **Type voice:** Schibsted Grotesk (GF, OFL) + Martian Mono (GF, OFL). Sentence: *"a newsroom grotesk set heavy and tight, beside a wide technical mono that only ever carries numbers."*
- **Light:** a cool studio; soft key above-left-front, bright ceiling, a dark horizon band and a tall strip right (the steel shows a light top, a dark waist and a vertical highlight); one soft contact shadow directly under the object. **Material:** brushed and polished stainless steel (glass is the second material of the product, never of the UI).
- **Palette roles:** dominant `page` oklch(0.955 0.004 250); anchor `ink` oklch(0.24 0.02 255); neutrals `sunken` oklch(0.925 0.006 250), `muted` oklch(0.47 0.015 255), `rule` oklch(0.84 0.008 250); accent `cobalt` oklch(0.46 0.15 260) (sampled from the seal in the hero render).
- **Layout rule:** *"Lines are measurements: every ink line on the page dimensions the object or rules a measured table, and carries its number."*
- **Signature moment:** "Watch it rise", the coffee climbing the glass to the printed lines as you scroll → recipe `three-hero` (same canvas, adapted: scroll drives the coffee level, not the turn); reduced-motion state: the 150 ml still with the four steps in normal flow.
- **Hero archetype:** #10 object on pedestal, live (`three-hero`), with the controls of #22 product configurator under it; runners-up #22, #8.
- **Divergence:** swap test **passes** (put Fellow's kettle in: the graduations, the 180.0 ml valve line and the five-part list no longer describe anything); axes differing vs atelier-north **6/6** (display family, anchor hue/lightness 255 cool vs 60 warm, light temperature, material steel vs concrete/paper, layout rule, signature); vs verre **6/6** (Schibsted vs Bodoni, light page L .955 vs dark L .17, cool studio vs 1850 K candles, steel vs glass as primary material, drawing-sheet lines vs the counter line, live fill vs camera track). Clusters hit: **D (hairlines)**, justified: lines exist only as measurements, never as decoration, and there are no newspaper columns; **E** avoided: no eyebrows, no `→` on every link, numbers only where they are a real sequence (the five parts, the four brew steps).

## Concept — name & one-sentence thesis
**Graduated.** *Every line on the page is a measurement of the object: the brewer stands large on a cool studio ground, its dimensions drawn beside it, and as you scroll the coffee climbs the glass past the lines printed where 50, 100 and 150 ml really are.*

## Mood (3 words, each defined)
- **Exact.** Numbers carry one decimal and a unit (174.4 mm, 180.0 ml). Every number on screen traces to `riser.model.json` or is a `[PLACEHOLDER: …]`.
- **Clear.** One light, one ground, one accent. No texture, no grain, no gradient in the UI. The only shadow on the page is the product's own contact shadow.
- **Tactile.** The object fills ≥ 55% of the first viewport's height on desktop and ≥ 40% on mobile; materials (steel, glass, walnut or ash, cobalt silicone, brass) are legible at that size.

## Type voice (families, roles, scale contrast, tracking/leading rules)
| Role | Family (OFL, self-hosted WOFF2) | Size | Leading / tracking | Rules |
|---|---|---|---|---|
| Display (h1) | Schibsted Grotesk 800 | `clamp(44px, 1.8rem + 4.4vw, 104px)` (≈ 92 px at 1440, 46 px at 390) | 0.94 / −3.5% | ≤ 3 lines at 1440, ≤ 4 at 390; sentence case; ends with a full stop |
| h2 | Schibsted Grotesk 800 | `clamp(32px, 1.2rem + 2.6vw, 64px)` | 1.0 / −3% | ≤ 2 lines at 1440 |
| h3 | Schibsted Grotesk 500 | 22–26 px | 1.25 / −0.5% | part and step names |
| Body | Schibsted Grotesk 400 | `clamp(17px, 0.95rem + 0.2vw, 19px)` | 1.55 / 0 | measure 52–68ch |
| UI, buttons, nav | Schibsted Grotesk 500 | 15–16 px | 1 / 0 | sentence case, never caps |
| Measurements, readouts, captions | Martian Mono 400 (500 for the live readout) | 12–14 px; live readout `clamp(28px, 1rem + 2vw, 48px)` | 1.5 / +2% | numbers and units only, `tabular-nums`; never a sentence longer than 8 words |
| Wordmark | Schibsted Grotesk 800 | 20–22 px | 1 / +14%, caps | "RISER" |

**Scale contrast:** h1 ÷ body ≥ 4.5 at 1440 (92.2 ÷ 18.1 = 5.1), ≥ 2.6 at 390 (46.0 ÷ 17 = 2.7). **Never** italic, never all-caps outside the wordmark, never Martian Mono for a heading.

## Colour & light (palette from imagery in OKLCH, light direction, elevation, materials, grain)
Sampled with the R3 method from `assets/raw` draft renders (2026-11-09; final renders keep the same HDRI and page colour). Contrast is WCAG 2, measured with the sRGB conversions in `tokens.json`.

| Token | OKLCH | Hex | Source in the renders | Use | Contrast on page |
|---|---|---|---|---|---|
| page | 0.955 0.004 250 | #eef0f3 | the studio ground the renders are composed on (#eef0f3 measured) | page ground, the live canvas background, the colour seen through the glass | — |
| sunken | 0.925 0.006 250 | #e3e7ea | the shadowed ground under the object (#e3e5e8 cluster) | the parts and specification bands | — |
| ink | 0.24 0.02 255 | #192029 | the cool hue of the studio at the darkest steel reflections | text, dimension lines, secondary buttons | 14.43 |
| muted | 0.47 0.015 255 | #555b63 | the satin steel in shade (#6d6c6c), cooled and darkened for text | captions, meta, mono labels | 5.98 (5.47 on sunken) |
| rule | 0.84 0.008 250 | #c7cbd0 | — | 1 px table rows only, decorative | 1.43, never a boundary |
| line | 0.62 0.012 255 | #81878d | — | input and control borders (≥ 3:1) | 3.19 |
| cobalt | 0.46 0.15 260 | #1f53aa | the silicone seal (#1a4e9d average, #2457ae brightest) | primary button, focus ring, selected finish, active part number | 6.39; white on it 7.08 |

**Light and elevation:**
- **No UI shadows**, no gradients, no glass panels, no grain. Depth is the product's render and the 1 px lines.
- **One contact shadow**, under the product only: in renders, the occlusion pass composited at 0.6–0.7 opacity; on the live canvas, drei `ContactShadows` matched to it (TECHNICAL_SPEC.md).
- **Product light** (renders and live model): the same studio HDRI (`public/hdri/riser-studio-1k.hdr`, rendered from the same scene as the 2k used by Cycles), Khronos PBR Neutral tone mapping in both, the page colour behind and through the glass.
- **Materials named in captions and the parts list:** stainless steel, borosilicate glass, silicone, brass, walnut, ash.

## Composition signature (grid, asymmetry, whitespace profile, pacing)
- **Grid:** 12 columns at ≥ 1024 px, 24 px gutters, outer margin `clamp(20px, 4vw, 64px)`; 8 columns at 768–1023; 4 at < 768.
- **The stage** (the signature layout): the live model sits in a square stage that runs from the page's left edge to the end of column 7 at desktop (it bleeds through the outer margin; it has no frame, so the bleed is invisible), never taller than the viewport minus the header and the 56 px controls row under it; the words sit in columns 8–12. On phones the stage is a full-width square above the words. *Why the bleed:* the object spans 0.65 of the stage side (measured on the three.js render of `riser.glb` with the poster camera, 2026-11-09) because the handle reaches 133 mm from the turning axis and must stay in frame at every angle; columns 1–7 alone (755 px at 1440) would give 54% of the viewport height; with the bleed the square is limited by the height instead (900 − 64 − 56 = 780 px), which gives 56%.
- **Dimension lines:** one vertical 1 px `ink` line at the stage's right edge, from the projected base to the projected top of the knob, with end ticks of 13 px and the label "174.4 mm" in mono to its left, level with the top tick (clear of the handle, which sits near mid-height). It is computed from the model (projections in each still's JSON and, live, from the camera).
- **No cards, no boxes, no rounded panels.** Lists are rows ruled by 1 px `rule` lines. Never three or more equal tiles in a row.
- **Whitespace:** section padding 120–160 px desktop, 72–96 px mobile. One full-bleed tonal change per page at most (the `sunken` parts band).
- **Pacing (home):**
  1–4 are **the scroll film**: one full-bleed sticky stage, with the chapters' text scrolling past on alternating sides.
  1. the stage (hero, live, with turn and take-apart controls under the object, finish choice beside it);
  2. **Watch it rise** (the camera comes down to the printed lines; the coffee climbs to 150 ml);
  3. five parts (the camera swings round and the parts lift apart live, each labelled; the numbered list beside it; the `sunken` band and the exploded still only without the film);
  4. materials up close (the camera rises over the glass rim, then glides down to the handle; the two detail renders only without the film);
  5. specification (measured table);
  6. register interest (closing band).

## Imagery strategy (source ladder choice, shot list summary, treatment/grade) → ASSET_PLAN.md
- **Source ladder:** rung 3, local 3D renders (Blender 5.2.2, Cycles CPU) from `design/assets/blender/riser.py`, plus the live GLB from the same script. Licence-clean, deterministic. Every still is captioned "Render — …", never presented as a photograph.
- **Shot list:** hero posters (four finishes, square), the exploded view, the 150 ml brew still, a cutaway section, two detail stills (the glass chamber and column with the printed lines; the handle, ferrule and valve). Details in ASSET_PLAN.md.
- **Treatment:** the cool studio HDRI only, Khronos PBR Neutral, OpenImageDenoise; no added grain, vignette, LUT or depth of field; every still composed on `page` (#eef0f3) with the contact-shadow pass.
- **Framing rule (checkable):** posters are square, the turn sphere fills 92% of the short side, elevation 10°, vertical field of view 30° (the live camera's numbers), so the poster and the first live frame overlap exactly.

## Motion appetite & the ONE signature moment
- **Appetite: M4, cinematic [confirmed: dlesieur, 2026-11-09, "Riser as the 3D flagship"].** It replaces M2. The first four sections are **one continuous scroll-driven shot** of the live model, called "the scroll film" (INTERACTIONS.md § The scroll film). The camera moves only with scroll: it comes down to the printed lines, swings round while the five parts lift apart, then rises over the glass rim and glides down to the handle. UI feedback stays at 120–240 ms; the finish swap is a 240 ms crossfade of the material values. Still excluded: idle autorotation, orbit/zoom controls, scroll-jacking or snapping, a smooth-scroll library (the glide is damping in the render loop), fade-up on body text, parallax layers, cursor effects, bounce.
- **The film's frame rule (checkable):** at every scroll position the object sits on the side opposite the chapter's text column (desktop) or in the top half (phone), and never behind text. The hero frame is the poster's framing exactly.
- **Signature: "Watch it rise"** (adopted from concept C). It is now chapter 02 of the film; its mechanics are unchanged.
  - **Mechanics:** the stage stays pinned while four steps scroll past (fill, level, heat, it rises). Over the last step's track (≈ 140svh) the coffee in the glass climbs 0 → 150 ml with scroll progress (150, not 200: the boiler holds 180.0 ml of water and the grounds keep some of it, so the animation stops below what a full boiler could send; the measured yield of a real brew is `[PLACEHOLDER: yield from a full boiler; owner: client]`); the model eases to the hero angle so the printed lines face the viewer.
  - **Readout:** a live mono figure "0.0 ml" → "150.0 ml", computed from the same rule as the model (4.881 ml per mm of height); the four line labels (50 / 100 / 150 / 200 ml) sit beside the projected lines on the glass.
  - **Reduced motion and no WebGL:** no pin, no scrub; the 150 ml still with its four line labels, and the four steps in normal flow.

## Hero archetype (from knowledge/layout/hero-compositions.md) and why
- **#10 Object on pedestal (3D)**, live via `three-hero`, with #22's controls: turn and take apart under the object, the finish choice beside it.
  - Layout: the square stage from the page edge to the end of column 7 (at most 100svh minus the 64 px header and the 56 px controls row); h1, deck, the two finish radio groups, the price line, the primary action and a text link in columns 8–12, vertically centred (the action that carries the finish sits next to the choice, as in a configurator); the turn buttons, angle readout and Take it apart in a single mono row directly under the square (outside it, so the exploded stack never sits behind a control).
  - Why: the brief's object must be turnable (the decision table's "configurable product" → #22, "one physical hero product" → #10); the object is the artefact; the poster is a fast LCP.
- **Runners-up:** #22 product configurator (its controls are kept, its price column is not: price is a placeholder); #8 split asymmetric (the specification section uses it).

## Template tells kept on purpose (with reason) / anti-references
- **Hairlines (cluster D):** kept, because each line is a measurement or a table row (the layout rule); there are no decorative rules and no newspaper columns.
- **Mono labels:** kept for numbers only (cluster C's mono labels without its dark page and glow).
- **A blue accent:** it is the product's silicone, sampled from the render; it never appears as a gradient, glow or large field (< 5% of any viewport).
- **Anti-references:** a store template (promo bar, carousels, pill buttons, email modal: Fellow's shell); a grey default 3D model spinning on a gradient; black spotlight staging; pale grey with orange accents and technical icons (teenage engineering's territory); coffee-shop browns, beans, latte art, steam clichés; an Italian-flag palette.

## Checklist for the critic (observable rules)
1. The h1 is Schibsted Grotesk 800, ≥ 88 px at 1440 and ≥ 44 px at 390, ≤ 3 lines at 1440, sentence case, ending with a full stop.
2. The product fills ≥ 55% of the first viewport's height at 1440 × 900 and is ≥ 250 px tall at 390 × 844 (≈ 30%: on a full-width phone stage the handle's 133 mm reach from the axis caps it), on the page colour, with one soft contact shadow and no visible image edge.
3. Exactly one accent hue (cobalt #1f53aa) appears in the UI, only on the primary button, focus rings, the selected finish and the active part number; it covers < 5% of any viewport.
4. No UI box-shadows, no gradients, no border-radius above 2 px (finish swatches excepted: 28 px circles that show the material).
5. Every number on screen has a unit and matches `riser.model.json` (spot-check: 174.4 mm height, 180.0 ml to the valve, 236.7 ml to the column).
6. The dimension line beside the hero object starts at its base and ends at the top of its knob (± 4 px at 1440).
7. Martian Mono appears only on numbers, units and short readouts; no heading uses it.
8. The home page has one scroll film across sections 01–04, and the camera moves only while scrolling. Scrolling back up plays it in reverse. During "Watch it rise" the readout matches the printed line the coffee reaches (50 / 100 / 150 ml). During "Five parts" the parts lift top-first, each with its label, until the whole stack is visible inside the stage.
9. Under reduced motion (and without WebGL), every chapter shows its still (poster, 150 ml brew, exploded, the two details) and all its text, with no pin and no hidden content.
10. No cards, no carousel, no promo bar, no modal, no row of ≥ 3 equal tiles.
11. Section padding ≥ 120 px at desktop; body measure 52–68ch.
12. The footer on every page carries the demo disclosure, and every render caption begins "Render —".
13. The object never sits behind text at any scroll position (check the film at 10 points per chapter at 1440 and at 390).
