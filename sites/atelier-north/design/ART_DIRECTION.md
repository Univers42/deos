# atelier-north — Art direction
> Owner: creative-director (played by claude, delegated by dlesieur, 2026-11-08) · Every rule must be checkable on a screenshot.
> **Approved concept tile: `concepts/a-hours.html`**, with one layer adopted from `concepts/b-section.html`: the computed sun-angle readout and diagrams.
> Rejected: `concepts/c-nocturne.html`. It loses the morning half of the signature (brief #142) and leans on the dark-luxury cliché.
> Tile captures: `concepts/shots/<tile>/contact-sheet.png`.

## Concept — name & one-sentence thesis
**Hours.** *The day is the material: every page shows a building at a named hour, set on warm paper in a light Garamond, and the home page walks one pavilion from morning to dusk.*

## Mood (3 words, each defined)
- **Patient.** Slow, eased motion (600–1200 ms), generous vertical space (section padding ≥ 120 px desktop), and short paragraphs (≤ 4 sentences).
- **Lit.** The only saturated colour on any page is *light*: the lamp amber of a lit room or the blue of a dusk sky. The UI itself is paper and ink.
- **Exact.** Every image carries a caption with place · year · material. Sun angles and dimensions are written as numbers with units, and they are computed, never decorative.

## Type voice (families, roles, scale contrast, tracking/leading rules)
| Role | Family (OFL, self-hosted) | Size | Leading / tracking | Rules |
|---|---|---|---|---|
| Display (h1) | Cormorant Garamond 300 | `clamp(52px, 7.4vw, 128px)` (128 at 1728 px wide) | 0.98 / −1.5% | ≤ 13ch, ≤ 3 lines, sentence case, never caps. One phrase may be italic 300. |
| h2 | Cormorant Garamond 300 | `clamp(36px, 3.8vw, 60px)` | 1.04 / −1% | ≤ 18ch |
| h3 / lead | Cormorant Garamond 300 italic | 24–30 px | 1.2 / 0 | optional |
| Body | Hanken Grotesk 400 | `clamp(17px, 0.95rem + 0.25vw, 19px)` | 1.6 / 0 | measure 56–68ch |
| UI, buttons, nav | Hanken Grotesk 500 | 15 px | 1 / +1% | — |
| Captions, meta, readouts | IBM Plex Mono 400 | 12–13 px | 1.5 / +3% | format "Study — Place, Region · Year · material, material" |
| Wordmark | Cormorant Garamond 500 | 18–20 px | 1 / +18% caps | "ATELIER NORTH" |

**Scale contrast:** h1 ÷ body ≥ 5 on desktop (≥ 2.8 at 390 px). The token check enforces a type scale ≥ 2.5×, and the audit's `weak-scale-contrast` tell must not fire.

## Colour & light (palette from imagery in OKLCH, light direction, elevation, materials, grain)
Palette sampled from the final renders with the R3 method (`craft/brand-languages.md`). Each source value below is a measured hex from `assets/raw/stills`. Contrast was measured with `lib/color.ts`.

| Token | OKLCH | Hex | Source in the renders | Use | Contrast on paper |
|---|---|---|---|---|---|
| paper | 0.955 0.012 85 | #f4f0e7 | terraces dusk highlight #f2e5d7, desaturated | page ground | — |
| ink | 0.25 0.012 60 | #26201c | chapel warm darks #292a2a / #21201e | text, primary button | 14.06 |
| muted | 0.47 0.014 60 | #615953 | terraces mid #686b6f, warmed | captions, meta | 6.01 |
| rule | 0.86 0.012 80 | — | — | 1 px rules only | decorative |
| lamp-ink | 0.52 0.11 60 | #965719 | the lit-wall hue (#b7a795, sampled), darkened | text accents, hover | 5.00 |
| lamp | 0.68 0.12 65 | #cb8740 | the lit-wall hue at higher chroma | non-text light marks only (sun dot, progress) | 2.60, never text |
| dusk | 0.70 0.035 240 | #8ba2b2 | pavilion sky #93a7b7 | decorative sky bands only | 2.33, never text |

**Light and elevation:**
- **No drop shadows** anywhere in the UI. Depth comes from image overlap, 1 px `rule` lines and the paper/image edge.
- **No gradients**, except a scrim under text on images: `ink` at ≤ 0.55 alpha, and only where needed for 4.5:1.
- **No grain and no vignette.**
- **Light in imagery:** exteriors are lit by a low sun (≤ 12°) from the side or behind, or at blue hour with the rooms lit. Interiors are lit by a single slot or skylight. No midday top light in any still (the noon frames of the sequence are the exception).
- **Materials named in captions:** board-marked concrete, limewash, oak, stone, glass.

## Composition signature (grid, asymmetry, whitespace profile, pacing)
- **Grid:**
  - desktop: 12 columns, 24 px gutters, outer margin `clamp(20px, 4vw, 64px)`;
  - tablet: 8 columns;
  - mobile: 4 columns.
- **The spread** (the signature layout):
  - The image spans 7 columns and the text 4. The text starts at column 9 (or mirrored to columns 1–4 with the image at 6–12).
  - The text block aligns to the **bottom** of the image.
  - Consecutive spreads alternate sides.
- **Never** three or more equal cards in a row (the brief's "white grid of identical thumbnails"). Indexes are typographic lists with 1 px rules, as in the Snøhetta take.
- **Whitespace:** section padding 120–160 px on desktop and 72–96 px on mobile. At most one full-bleed image section per page.
- **Pacing (home):**
  1. framed hero;
  2. statement;
  3. **the live sun study** (full-bleed);
  4. 3 spreads;
  5. project index list;
  6. approach with the sun diagram;
  7. studio;
  8. contact.

## Imagery strategy (source ladder choice, shot list summary, treatment/grade) → ASSET_PLAN.md
- **Source ladder:** rung 3, **local 3D renders** (Blender 5.2.2, Cycles CPU) from `design/assets/blender/scenes.py`. They are deterministic, seeded and licence-clean. Every image is captioned **"Study — …"**, never presented as a photograph of a built work (brief: fictional demo brand).
- **Shot list:**
  - pavilion: blue hour, room lit; wide 1920×1200 and tall 1080×1620;
  - terraces: dusk on the lake; wide and tall;
  - chapel: a blade of sun through a slot; wide and tall;
  - study: board-marked concrete under raking light; wide and tall;
  - **sun study (live, 2026-11-09):** no frames. The pavilion scene's own geometry is exported by `scenes.py --export-model` (`public/models/hald.json`) and drawn live as a white model. The reduced-motion triptych (morning, noon, dusk) is rendered from that live scene.
  - **detail (second camera per project):** pavilion inside the glass room at dusk; terraces along the steps toward the lake; chapel from the west wall back to the slot and its blade. A page never shows the same render twice.
- **Treatment:** AgX view, "AgX - Medium High Contrast" look, no added grain, no vignette, no colour grade beyond the render.
- **Crop rule (checkable):** a headline over an image must sit **entirely on sky or on a flat wall**, never across the building.
  - On the pavilion wide crop, the headline goes in columns 6–12, within the top 8–45% of the frame, in two balanced lines. [confirmed, round 2: review F13]
  - On the tall crop, it goes in the top 35%.

## Motion appetite & the ONE signature moment
- **Appetite: low.** Clip/mask reveals take 700–900 ms with `cubic-bezier(0.22, 1, 0.36, 1)`, and run once per element on entering the viewport. There is no fade-up on every section, no bounce, no scroll-jacking and no smooth-scroll library (brief #58).
- **Signature (brief #142): "One day at Hald"**, now **a live 3D sun study [confirmed: dlesieur, 2026-11-09, "Atelier North: live 3D sun"]**.
  - **Mechanics:** a pinned stage over a 300svh track. The pavilion is shown as an architect's white model on its site cut, rendered live with three.js. As you scroll, the real equinox sun crosses it from 6° after sunrise to 1° before sunset, and the shadows of the 28 columns and the roof sweep across the plinth and the pool. The camera arcs slowly from SSE to SSW. INTERACTIONS.md § One day at Hald is the spec.
  - **Why a white model, not a photoreal scene:** it is what an architect actually draws a sun study on, it fits the h1 ("We draw the sun before the walls"), and it plays to what real-time does well (crisp light and shadow on matte form). The photoreal Cycles renders stay everywhere else on the site.
  - **Captions:** three are keyed to contiguous progress ranges: morning (0–0.33), noon (0.33–0.67) and dusk (0.67–1).
  - **Live readout (from B):** in mono, "sun 6.0° · E" at the start, "sun 33.9° · S" at noon, "sun 1.0° · W" at the end. It is the same sun that lights the model: `src/lib/sun.ts` drives both, and its test still checks it against `blender/seq-sun.json`.
  - **Drawing over light:** the day's sun path is drawn as a 1 px ink arc over the model, with the sun as a small lamp disc on it, which links the scene to the sun-path diagram further down the page.
  - **Layout:** full-bleed stage on every screen. On desktop the caption plate sits top left in the sky and never covers the model. On phones the model is framed in the top 60% and the plate sits below it inside the pin.
- **Reduced motion (and no WebGL2, Save-Data, or a WebGL error):** no pin and no track. A triptych of the same white model at morning, noon and dusk, each still above its caption and readout value.

## Hero archetype (from knowledge/layout/hero-compositions.md) and why
- **#6 Framed image (passe-partout).**
  - Layout: the blue-hour pavilion still sits inside a paper mat (inset `clamp(16px, 3vw, 48px)`) at 100svh. The headline sits on the sky in columns 7–12, and the caption in mono runs along the mat's bottom edge.
  - Why: the frame signals curation (the editorial brief), and the image is strong enough to invite scrutiny. A single image is also a fast LCP (≤ 200 KB AVIF/WebP at 1920 px).
- **Runners-up:**
  - #11's mechanics (a pinned, scroll-driven stage), now live 3D, used as section 3, not as the hero, so the first view loads instantly;
  - #2, manifesto statement, used as section 2.

## Template tells kept on purpose (with reason) / anti-references
- **Warm off-white ground.** The "cream + terracotta" tell is avoided: there is no terracotta, and the paper hue is sampled from the renders' dusk light.
- **Serif display with a grotesque text face.** This is a common pairing, but the brief mandates it (#42: magazine-grade serif). Distinctiveness comes from scale (≥ 5×), the light 300 weight, and the mono caption layer.
- **Mono captions.** These carry the brand's "Exact" trait, a deliberate take from Henning Larsen's place/date captions.
- **Anti-references:**
  - black-and-gold luxury;
  - glossy noon renders with blue skies and cut-out people;
  - service-icon grids;
  - any carousel;
  - indigo/violet gradients;
  - centre-aligned everything.

## Checklist for the critic (observable rules)
1. The h1 is Cormorant Garamond Light, ≥ 96 px at 1440 px wide and ≥ 48 px at 390 px; ≤ 3 lines; sentence case.
2. The h1 never overlaps the building in the hero image; it sits on sky only (desktop and mobile folds).
3. No drop shadows, no gradients except image scrims, no rounded corners above 2 px.
4. Every image has a mono caption beginning "Study —" with place · year · material.
5. No row of ≥ 3 equal cards; indexes are lists with 1 px rules.
6. Spreads are asymmetric (7 + 4 columns), alternate sides, and their text aligns to the image bottom.
7. Lamp amber `#cb8740` never colours text; text accents use lamp-ink `#965719`.
8. Exactly one scroll-driven moment on the home page, the live sun study: the shadows move with scroll and stop when scrolling stops; the readout matches the light (at noon the column shadows point due north); the model is never behind the caption plate.
9. Under reduced motion, the sun-study section shows the morning/noon/dusk triptych with all three captions, and nothing is pinned.
10. Section rhythm: ≥ 120 px of padding between sections on desktop; no fade-up on more than one element type.
11. Body measure is 56–68ch; captions 12–13 px mono in `muted`.
12. The mobile hero uses the tall render, not a squeezed wide crop.
