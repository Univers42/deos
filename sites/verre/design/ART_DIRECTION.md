# verre — Art direction
> Owner: creative-director (played by claude, delegated by dlesieur, 2026-11-09) · Every rule must be checkable on a screenshot.
> **Approved concept tile: `concepts/a-comptoir.html`**, with two layers adopted from `concepts/b-spectre.html`: the **computed wine colours** (`assets/generative/spectrum.py`) as the List page's spine, and the **"light through the glass" readout**.
> Rejected: `concepts/c-vitrerie.html` (its brand fact, the silvered window lettering, survives as the Story page image, not as the layout).
> Tile captures: `concepts/shots/<tile>/contact-sheet.png` and `desktop/fold-01.png`.

## Why A (the decision, with what the captures showed)
- **A shows the artefact first.** The first fold (`shots/a-comptoir/desktop/fold-01.png`) is glasses of wine on the counter at night, the business's real product in its room (`craft/brand-languages.md` principle "the business's real artefact is the hero"). B opens on a headline and a single glass on a muddy mid-brown (L 0.30 read as brown, not night, in `shots/b-spectre/desktop/fold-01.png`). C's window render is too weak to carry a hero: dark, flat, a diorama, half hidden by its own copy box (`shots/c-vitrerie/contact-sheet.png`).
- **A is furthest from atelier-north on every axis** (below), while B and C each brought a register that fights the brief: B reads like a data product; C's condensed capitals and 14 px window bars read like a craft-beer hall.
- **B's best idea is information, not a layout.** The 18 computed colours make the List page legible at a glance, and they are true of the model. They are adopted there.

## Brand language (R2 record, `craft/brand-languages.md`)
- **Category row:** 1, Restaurant / fine dining. **Deviations:**
  - glass as the material, where the row says "no glass": glass is the brand fact (the glazier's shop, the glass-topped counter, everything by the glass);
  - a dark theme: the bar opens only at night (#124);
  - renders instead of photography: the brand is fictional and the brief asks for maths-made images (#62, #213).
- **Tension:** *"clear but warm"*: clear as glass and as an honest list, warm as candlelight and a room.
- **Brand fact:** a former glazier's and mirror-maker's shop; the glazier's oak cutting table, topped with 19 mm float glass, is the counter; everything is poured by the glass and listed from pale to dark (#1, #6).
- **Type voice:** Bodoni Moda (GF, OFL) + Commissioner (GF, OFL). Sentence: *"the glint on a glass rim over a warm, plain voice."*
- **Light:** practicals only. Candles at 1 850 K, one tungsten pendant at 2 700 K, a tungsten strip washing the back wall; the camera is white-balanced at 3 800 K. **Material:** glass.
- **Palette roles:** dominant `room` oklch(0.17 0.024 50); anchor `room-deep` oklch(0.13 0.02 50); text `ivory` oklch(0.93 0.022 85); hairline `edge` oklch(0.70 0.08 153); a non-text mark `flame` oklch(0.738 0.183 54.7); content colours: the 18 wines. Sources below.
- **Layout rule:** *"Everything stands on the counter line: one float-glass hairline per section, and the section's content rests on it."*
- **Signature moment:** "Pale to dark", the camera tracking along a flight of six glasses as you scroll → recipe `scroll-sequence`. Reduced-motion state: one still of the flight and all six captions in normal flow.
- **Hero archetype:** #5 full-bleed cinematic photo (here a render); runners-up: #8 split asymmetric (tile B), #12 portal (tile C).
- **Divergence:**
  - **Swap test: fails, as it should.** Put another bar's name on it and the headline ("pale to dark"), the list order, the glass-topped counter and the glazier's lettering no longer make sense.
  - **Axes vs `atelier-north`: 6/6 differ, one with a caveat.**
    1. Display family: Bodoni Moda vs Cormorant Garamond.
    2. Lightness family: dark L 0.17 vs paper L 0.955.
    3. Light temperature: 1 850–2 700 K practicals vs daylight and blue hour.
    4. Material: glass vs paper and concrete.
    5. Layout rule: the counter line vs the 7 + 4 spread.
    6. Signature: a track past six glasses vs a building through one day. Caveat: both use the same `scroll-sequence` recipe.
  - **Clusters hit, with evidence** (`craft/anti-patterns.md`):
    - **C, dark + one acid accent:** avoided. The ground is a tinted room colour, never `#0b0b0b`; there is no acid accent (the action is ivory); there are no mono labels.
    - **B, warm editorial:** not hit. The ground is dark, and there is no terracotta.
    - **E, template chrome:** no eyebrows above headings, no fake 01/02/03 (the list numbers are the real list order).

## Concept — name & one-sentence thesis
**Comptoir de nuit (Counter at night).** *The site is the view from a stool at nine in the evening: one dark room, candle and tungsten, and eighteen wines poured by the glass from the palest to the darkest.*

## Mood (3 words, each defined)
- **Candlelit.** Light in every image comes from a visible or motivated practical: candle flames, one pendant, the shelf wash. The UI has no glow, except the single "open tonight" flame dot.
- **Clear.** One material, glass, in every render. Every number is exact and true of the model: the glass, the pours, the light, the colours. The menu is a full text list with prices.
- **Unhurried.** Section padding ≥ 112 px on desktop. One display line per section. Motion only in the signature, plus state feedback of 160–280 ms.

## Type voice (families, roles, scale contrast, tracking/leading rules)
| Role | Family (OFL, self-hosted) | Size | Leading / tracking | Rules |
|---|---|---|---|---|
| Display (h1) | Bodoni Moda 400, roman, `font-optical-sizing: auto` | `clamp(56px, 8.4vw, 136px)` (121 px at 1440) | 0.94 / −2% | ≤ 3 lines at 1440, ≤ 4 at 390; sentence case; **roman only** |
| h2 | Bodoni Moda 400 | `clamp(40px, 4.4vw, 68px)` | 1.0 / −1.5% | ≤ 20ch |
| Names (wines, dishes) | Bodoni Moda 400 **italic** | 24–30 px | 1.1 / 0 | italic marks a *name* (grape, place or dish), never emphasis |
| Body | Commissioner 400 | `clamp(17px, 1rem + 0.15vw, 19px)` | 1.6 / 0 | measure 56–68ch |
| UI, buttons, nav | Commissioner 500 | 15–16 px | 1 / +0.5% | sentence case |
| Meta, captions, prices | Commissioner 400, `tabular-nums lining-nums` | 13–15 px | 1.5 / +2% | `muted`; captions start "Render —" |
| Wordmark | Bodoni Moda 500, caps | 20–22 px | 1 / +32% | "VERRE"; the only tracked capitals on the site |

- **Scale contrast:** h1 ÷ body ≥ 6.5 at 1440 (121 ÷ 18.2 ≈ 6.6) and ≥ 3 at 390 (56 ÷ 17 ≈ 3.3).
- **Bodoni Moda never below 22 px:** its hairlines vanish under 20 px (`foundations/typography.md`). Everything under 22 px is Commissioner.
- **No monospace, no all-caps labels** (cluster C/E tells), except the wordmark.

## Colour & light (palette from imagery in OKLCH, light direction, elevation, materials, grain)
Sources: R3 quantisation of the draft renders (`assets/generative/palette.py` on `assets/raw/draft/counter-wide.png`: wall clusters oklch(0.231–0.25, 0.06, 46–48), 32% of the area), plus values computed from the model (`assets/facts.json`). Contrast was measured with `assets/generative/colour.py` (WCAG 2).

| Token | OKLCH | Hex | Source | Use | Contrast on `room` |
|---|---|---|---|---|---|
| room | 0.17 0.024 50 | #180c06 | wall cluster, L lowered to the shadow side, chroma halved for a large surface | page ground | — |
| room-raised | 0.21 0.026 50 | #22150d | +0.04 L (dark-UI elevation) | header, menu sheet, form fields | — |
| room-deep | 0.13 0.02 50 | #0e0502 | darkest render cluster, tinted | footer; the sequence stage (measured against the frames' edge in ASSET_PLAN; kept: frames cover it on desktop, the phone plate is framed on it) | — |
| ivory | 0.93 0.022 85 | #efe7d8 | the pendant's light on paper, desaturated | all text; the primary button fill | 15.6 |
| muted | 0.72 0.03 70 | #b1a291 | — | meta, captions, prices' units | 7.7 |
| edge | 0.70 0.08 153 | — | hue of the counter's float-glass edge, computed: T = exp(−σ·0.68 m), σ = (2.2, 0.55, 1.6)/m → oklch(0.813 0.119 153) | **the counter line only** (1 px) | 7.4 (decorative) |
| flame | 0.738 0.183 54.7 | #ff8400 | the 1 850 K candle, computed blackbody (CIE 1931 fit) | the "open tonight" dot only, ≤ 8 px; never text | non-text |
| wine 01–18 | 18 values | `#faf7da` … `#7c1227` | 60 mm of each wine against white light, from the renders' absorption coefficients | list drops, the spectrum band; content only | content |

**Light and elevation:**
- **Dark UI elevation by lightness:** raised = +0.04 L. No drop shadows on resting elements.
- **One glass layer:** the sticky header over the hero render is glass. Its fill is `room` at ≥ 72% alpha, with `backdrop-filter: blur(12px)` and a 1 px rim of ivory at 8% on its bottom edge. Under `prefers-reduced-transparency` and without `backdrop-filter`, it is opaque `room-raised`. This is the only translucent surface.
- **No gradients in the UI,** except a local scrim of `room` (≤ 0.6 alpha) behind hero text where a measurement needs it.
- **No grain, no vignette** added in CSS.
- **Light in imagery:** key from a pendant above and left of the subject; candles behind the glasses at wine height; the back wall washed by a strip under the lowest shelf. Shadows in renders fall toward the camera-right; the UI has none to contradict them.

## Composition signature (grid, asymmetry, whitespace profile, pacing)
- **Grid:**
  - desktop: 12 columns, 24 px gutters, outer margin `clamp(20px, 4vw, 64px)`;
  - tablet: 8 columns;
  - mobile: 4 columns.
- **The counter line** (the signature layout):
  - Each section has **exactly one** full-content-width 1 px rule in `edge`.
  - The section's main content **stands on it**: the heading block or the row set ends 24–32 px above it (bottom-aligned, never vertically centred).
  - Captions and meta sit **below** it.
  - In lists, the counter line is the top border of the first row; the other rows use `hair`.
- **Asymmetry:** text in columns 1–6 (or 1–7), imagery or lists in 7–12 or bleeding to the right edge. No centred section text anywhere except the 404.
- **Never** three or more equal cards in a row. Wines and dishes are typographic rows, not cards.
- **Whitespace:** section padding 112–160 px on desktop, 72–96 px on mobile. At most one full-bleed render plus the full-bleed sequence per page.
- **Pacing (home):**
  1. full-bleed hero;
  2. tonight (hours, walk-ins, book), a short band;
  3. **the signature sequence**;
  4. the list, first six rows plus the spectrum;
  5. the kitchen, text only;
  6. the room, a split with the window render;
  7. the closing booking band;
  8. footer.

## Imagery strategy (source ladder choice, shot list summary, treatment/grade) → ASSET_PLAN.md
- **Source ladder:**
  - **rung 3**, local Blender 5.2.2 renders from `assets/blender/verre.py`: deterministic, licence-clean;
  - **rung 6-style computed graphics**, but as *information*, not scenery: the spectrum of the 18 wines and a section drawing of the house glass with its pour lines, both generated from the same numbers as the renders.
- **Never rendered:** food and people (rung 3 "never for food and people"). The kitchen is words.
- **Shot list:**
  - the counter (hero), wide and tall;
  - the flight of six (sequence), wide and tall;
  - the shopfront window with the silvered lettering, wide and tall.
- **Treatment:**
  - Cycles, AgX view with the "AgX - Medium High Contrast" look, white balance 3 800 K, OpenImageDenoise;
  - level camera with lens shift; camera height 11–16 cm above the counter, as from a stool;
  - f/2 depth of field: one glass sharp, the room soft;
  - no added grain, vignette or LUT.
- **Honesty (checkable):** every render has a caption that begins "Render —", and the footer states that the bar and its images are fictional and generated.
- **Crop rule (checkable):** text over a render sits only on the quiet wall and counter, never across a glass, a flame or a bottle highlight. Measured on the final renders (2026-11-09, `assets/generative/textzones.py`: ivory against the 95th-percentile pixel of each cell): on `counter-wide`, the left 45% between 36% and 95% of the height (the shelf of bottles is above 36%; worst cell 6:1); on `counter-tall`, the top 35% (the glass rim starts at 37%; every cell ≥ 9:1). This supersedes the draft-render zones (left 45% × top 60%, top 40%).

## Motion appetite & the ONE signature moment
- **Appetite: M1** (`craft/brand-languages.md`): state feedback of 160–280 ms plus **one** signature. No fade-up on sections, no parallax, no smooth-scroll library, no cursor effects, no bounce.
- **Signature: "Pale to dark"**, now **live 3D [confirmed: dlesieur, 2026-11-09, "VERRE: 3D glass moment"]**.
  - **Mechanics:** a pinned 100svh stage; as you scroll, the camera tracks level along six glasses, Nos. 01, 06, 08, 10, 13 and 18 of the list, each with a candle in a smoked tumbler behind it. It is rendered live with three.js on the render's own camera path, and the bottle wall is a Cycles plate behind.
  - **Light through wine:** each wine's colour is the candle's light after the wine's own absorption (Beer–Lambert with `facts.json` `sigma_per_m`), so the row goes from almost clear to nearly black-red because of physics, not paint. Each glass casts a small pool of its coloured light on the counter, and the flames breathe only while you scroll.
  - **Captions:** six, one per glass, keyed to the glass nearest the frame's centre.
  - **Readout:** "No. 08 · Grenache gris, Roussillon · 68% of the candle comes through". It is computed with the same easing (`e = ½ − ½cos(πu)`) and absorption values (`facts.json`, `candle_through_12cl`).
  - **Parity:** frame 30 of the Cycles flight is the poster, and the live frame at u = 0.5 overlaps it (same lens, height and glasses).
- **Reduced motion (and no WebGL2, Save-Data, or a WebGL error):** no pin, no track, no 3D fetch. One still of the flight (frame 30) and the six captions as a list in normal flow.

## Hero archetype (from knowledge/layout/hero-compositions.md) and why
- **#5 Full-bleed cinematic photo (render).**
  - **Layout:** the counter render fills the first viewport. The h1, deck and two actions sit on the dark back wall, columns 1–6. The tonight status ("Open tonight · 18:00–00:30") sits in the header. The counter line crosses the frame at the counter's edge.
  - **Why:** the decision table's restaurant row starts with #9 layered depth, but #9 is ruled out for glass ("Not: … glass edges you cannot matte cleanly"). #8 split asymmetric was tile B, and it showed less of the room. #5 shows the artefact in its room at full size, and it is one LCP image (≤ 200 KB AVIF at 1920 w).
- **Runners-up:**
  - #11 scroll-scrubbed sequence, used as section 3, not as the hero, so the first view is instant;
  - #12 portal (the window), used on the Story page.

## Template tells kept on purpose (with reason) / anti-references
- **Dark theme:** justified by night opening and candlelit imagery (#124). Mitigations: a tinted room colour, ivory text, no glow except one dot.
- **High-contrast serif display (Didone):** the hairlines echo glass rims. It is the "nocturnal" voice in `foundations/typography.md`. Distinctiveness comes from optical sizing at 121 px, roman h1s, and italics reserved for names.
- **Pill buttons:** controls only (`radius.pill`). Everything else is square: images, rows, panels.
- **A status dot:** it carries real information (open or closed now, computed from the hours). It is not decoration.
- **Anti-references:**
  - black and gold;
  - script or handwritten type;
  - chalkboard pastiche;
  - neon;
  - splash or pour photography;
  - glowing UI everywhere;
  - indigo or violet gradients;
  - a full-screen autoplay video with the hours buried;
  - PDF menus.

## Checklist for the critic (observable rules)
1. The h1 is Bodoni Moda roman, ≥ 112 px at 1440 and ≥ 52 px at 390; ≤ 3 lines on desktop; sentence case; no italic in any h1.
2. Hero text sits on the dark back wall only, never across a glass, flame or bottle highlight (desktop and mobile folds). The mobile hero uses the tall render, not a crop of the wide one.
3. No drop shadows on resting elements and no UI gradients except a hero scrim; exactly one translucent surface type (the header).
4. Every section shows exactly one 1 px `edge` (green-grey) counter line, with the section's content resting on it.
5. No text in `flame`; `flame` appears only as the open/closed dot.
6. Wine names and dish names are Bodoni italic; nothing else is italic.
7. The list is ordered 01 → 18 from pale to dark, and each row shows its computed colour drop. Prices are tabular, and the list says "sample".
8. Exactly one scroll-driven moment on the home page, the live 3D flight: the wine colours go from almost clear to dark red and match the list's colour drops; the readout changes glass by glass; nothing moves once scrolling stops (after the 1.5 s settle). Under reduced motion and without WebGL it shows one still and all six captions.
9. Every render carries a caption beginning "Render —"; the footer disclosure is present on every page.
10. No row of ≥ 3 equal cards; no all-caps labels except the wordmark; no monospace.
11. The ground is `room` (#180c06), never `#000`; text is ivory, never `#fff`.
12. Section padding ≥ 112 px on desktop; body measure 56–68ch.
