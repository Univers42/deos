# riser — Design system
> Owner: visual-designer (played by claude, delegated by dlesieur, 2026-11-09) · Source of values: `tokens.json` (build: `bin/deos tokens build riser` → `design/build/tokens.css` + `theme.css`, copied to `src/styles/`; 118 tokens, 0 errors, 0 warnings on 2026-11-16). Specimen: `concepts/specimen.html` (rendered to `concepts/shots/specimen/`).
>
> **Delta 2026-11-16 "Graduated, drawn"** (follows ART_DIRECTION.md's delta and its token requests T1–T8). New: the home display size (`--text-display`), a larger readout, the line-art colours, weights, dash patterns and geometry, the arrival durations and the cut easing, the layer stack in `z`, and the phone stage band. Nothing existing changed value except `--text-readout` (T2). Sections touched: Principles 2, Type roles, Colour roles, Light, Line art (new), Spacing, Layers (new), Components, Motion, Do/don't.

## Principles
1. **The object is the only image.** The UI is flat: one ground, ink, one accent. No UI shadows, gradients, textures, glass panels or cards. Depth belongs to the renders and the live model.
2. **Lines are measurements.** A 1 px `--color-line-measure` line always dimensions the object or leads to a part and carries its number. Table rows use `--color-line-rule`. **(2026-11-16)** The only other lines are the object's own drawing, in three places (the hero arrival, the K2 ghost, the K5 elevation), drawn with the `line.edge`, `line.hidden` and `line.seam` roles below. Its edges are the object, so they carry no number. Nothing else draws a line [confirmed: ART_DIRECTION.md, Line-art language].
3. **Numbers are set in mono, words in grotesk.** Martian Mono carries values and units only (`tabular-nums`); Schibsted Grotesk carries everything else.
4. **One accent, used for action and selection.** Cobalt (the seal) marks the primary button, focus, the selected finish and the active part number. Never text paragraphs, never large fields.
5. **Tokens are the only raw values.** Anything missing comes back here.

## Type roles & usage
| Role | Token(s) | Family / weight | Use | Don't |
|---|---|---|---|---|
| Display, home h1 (2026-11-16) | `--text-display` (48 px at 390 → 136 px at 1440, linear; `clamp(48px, 0.957rem + 8.381vw, 136px)`), `--leading-display` 0.94, `--tracking-display` −0.035em, `--z-backtype` | `--font-display` 800, solid `--color-text-primary` | the home h1 only, behind the glass: **exactly 2 lines at ≥ 1024** ("A stovetop brewer / you can see into."), **≤ 3 lines at 390** ("A stovetop / brewer you can / see into."), sentence case, full stop | outlined (stroke-only) or tinted type; any other text behind the object; shrinking it to fit the object (raise the object's scale instead, ≤ 0.80) |
| Display, inner pages | `--text-h1` (44 → 104 px, `clamp(44px, 1.8rem + 4.4vw, 104px)`, 92 px at 1440), same leading and tracking | `--font-display` 800 | one h1 per inner page, ≤ 3 lines at 1440 (unchanged this round [open]) | italic, caps, accented words |
| Heading | `--text-h2`, `--leading-heading` 1.0, `--tracking-heading` −0.03em | 800 | section headings, ≤ 2 lines | more than one per section |
| Subhead | `--text-h3`, `--leading-h3` 1.25 | 500 | part names, step names, form legends | for sentences longer than 8 words |
| Body | `--text-body`, `--leading-body` 1.55 | `--font-text` 400 | paragraphs, `max-inline-size: var(--size-measure)` (64ch) | justified text, measure over 68ch |
| UI | `--text-ui`, `--leading-ui` | 500 | buttons, nav, radio labels | caps |
| Data | `--text-data` 14 px, `--leading-data` 1.5, `--tracking-mono` | `--font-mono` 400 | specification values, part sizes | headings, sentences |
| Caption / unit | `--text-caption` 12 px, `--text-meta` 13 px | mono 400 | render captions ("Render — …"), dimension labels, placeholders | body copy |
| Readout (2026-11-16) | `--text-readout` (32 px at 390 → 56 px at 1440, linear; `clamp(32px, 1.443rem + 2.286vw, 56px)`), `--leading-ui` 1 | mono 500, `tabular-nums` | the live figure in Watch it rise, **the number only** ("150.0"), its baseline on the coffee surface; the unit "ml" follows in `--text-caption` mono | static numbers; the unit at readout size; the angle readout (that one is `--text-caption`) |
| Wordmark | `--tracking-wordmark` 0.14em | display 800, caps, 20–22 px | "RISER" | any other caps |

**Scale (2026-11-16):** 12 px → 136 px (11.3×). h1 ÷ body: **7.5 at 1440** (`--text-body` computes to 18.1 px there; it reaches 19 px only at 1900 px, so ART_DIRECTION's 136 ÷ 19 = 7.2 is the conservative figure) and **2.8 at 390** (48 ÷ 17). Both clear the direction's floors (≥ 7 and ≥ 2.8) [confirmed by arithmetic on the clamp() values]. **Fonts:** self-hosted WOFF2, latin subset: Schibsted Grotesk 400/500/800 (OFL) and Martian Mono 400/500 (OFL); licence files in `concepts/fonts/` travel with them.

**The home h1 across widths** [confirmed: measured by the ux-architect at this token in Playwright's Chromium with the site's WOFF2, `PAGE_SPECIFICATIONS.md:32-42`]. Line 1 plus its 0.5 em indent, against the width inside `--spacing-margin`:

| Width | `--text-display` | Lines | Line 1 + indent | Room | Spare |
|---|---|---|---|---|---|
| 1024 | 101.1 px | 2 | 920 px | 942 px | 22 px |
| 1280 | 122.6 px | 2 | 1120 px | 1178 px | 58 px |
| 1440 | 136 px | 2 | 1236 px | 1325 px | 89 px |
| 390 | 48 px | 3 ("A stovetop / brewer you can / see into.") | — | — | 2 px on line 2 |

- [open] 1024 is the tight width; with a classic scrollbar the spare drops to ≈ 7 px (the ux-architect's computation). A settled capture at 1024 decides.
- [recommendation] Set the two lines as explicit line boxes (two spans, `display: block`), not `text-wrap: balance`. The break is part of the composition: the word spaces stand on the column. If line 1 wraps at 1024 in a capture, the indent shrinks first (to 0 at 1024); the size does not, because the direction never shrinks the h1.
- **Readout widths:** "150.0" is 195 px at 56 px (ART_DIRECTION, measured), so ≈ 162 px at 1024 (46.5 px) and ≈ 111 px at 390 (32 px). If the lane at a width cannot hold labels, readout and unit, the direction's fallback is 48 px at most, then moving the axis left. That needs a token: ask the visual designer, never hard-code [open].

## Colour roles & contrast pairs
| Role | Token | Value | Contrast (measured by `tokens check`) |
|---|---|---|---|
| Page | `--color-surface-page` | oklch(0.955 0.004 250) | — |
| Parts band | `--color-surface-sunken` | oklch(0.925 0.006 250) | — |
| Text | `--color-text-primary` | oklch(0.24 0.02 255) | 14.43 on page · 13.18 on sunken · also declared at **min 7** on page for the home h1 behind the glass (O1). The flat pair passes; what the glass does to it is measured on a settled capture, not here |
| Secondary text | `--color-text-secondary` | oklch(0.47 0.015 255) | 5.98 on page · 5.47 on sunken |
| Button label | `--color-text-on-accent` | oklch(0.985 0.002 250) | 6.98 on accent · 9.02 on press |
| Dimension lines, part leaders | `--color-line-measure` | = text primary | 14.43 on page · 13.18 on sunken (graphics ≥ 3) |
| Drawing: silhouettes, visible edges (2026-11-16) | `--color-line-edge` | = `steel.900` (ink) | 14.43 on page (graphics ≥ 3) |
| Drawing: hidden edges, extension lines, centre line, ghost | `--color-line-hidden` | = `steel.700` (muted) | 5.98 on page · 5.47 on sunken (graphics ≥ 3) |
| Drawing: the seam at the cut | `--color-line-seam` | = `cobalt.500` (accent) | 6.39 on page (graphics ≥ 3). Against the steel the seam crosses, contrast is not a token pair (the steel is a render) [open: check on the arrival frozen at 0.5] |
| Table rows, header underline | `--color-line-rule` | oklch(0.84 0.008 250) | decorative, never a boundary |
| Control boundaries | `--color-line-control` | oklch(0.62 0.012 255) | 3.19 on page (≥ 3, WCAG 1.4.11) — **page only**: on sunken it is 2.92, so no controls sit on the sunken band |
| Accent | `--color-accent-default` / `--color-accent-press` | oklch(0.46 0.15 260) / oklch(0.40 0.14 260) | 6.39 on page · 5.84 on sunken |
| Focus | `--color-focus` | = accent | 6.39 on page |
| Error | `--color-status-danger` | oklch(0.50 0.17 27) | 5.75 on page; icon and border only, the message is `text-primary` |

**Area rule:** accent ≤ 5% of any viewport; page ≥ 60%; the product render counts as image mass. The seam (2 px) is the accent's only new use, and it shows only while the cut moves, never at a settled hold.

**Why the line colours are their own roles and not `text-*`:** they alias the same primitives, but a drawing is not text. If the ink of the text ever moves, the drawing keeps the measured `#192029` that the critic checks at the line's core pixels (lines are not tone-mapped) [recommendation].

## Light & elevation model
- **No UI elevation.** There is no `shadow` token group on purpose: the art direction forbids UI shadows (ART_DIRECTION.md, Light and elevation). The header separates by a 1 px `--color-line-rule` line; the mobile menu sheet covers the page fully (no floating layer); focus is a ring, not a glow.
- **The product's light** is defined once, in the asset pipeline, and shared by the renders and the live model: the cool studio HDRI (key above-left-front), Khronos PBR Neutral tone mapping, the page colour behind and through the glass, and one soft contact shadow directly under the object (render pass at 0.6 opacity; live `ContactShadows` matched, TECHNICAL_SPEC.md).
- **(2026-11-16)** The contact shadow shows at K0 and K2 only and fades in with the cut's first 20%. **The drawing casts no shadow**, and no line has a glow, blur or fill [confirmed: ART_DIRECTION.md, Colour & light]. The stage canvas is transparent, so the page and the `sunken` band are the grounds seen around and through the glass; no colour token describes the glass.
- **Forced colours:** every boundary is a real border (buttons have `border: 1px solid transparent`, so they keep an outline), and focus uses `outline`.

## Line art (new, 2026-11-16)
The brewer's own drawing, in exactly three places on the home page: the hero arrival, the ghost behind the exploded parts (K2) and the specification's front elevation (K5) [confirmed: ART_DIRECTION.md]. Every line takes its colour, weight and pattern from this table; the build hard-codes none of them.

| Line | Colour | Weight | Pattern | Geometry | Draws |
|---|---|---|---|---|---|
| Silhouette | `--color-line-edge` | `--border-silhouette` 2 px | solid | — | the outline of every surface against the ground, smooth lathed sides included (view-dependent) |
| Visible edge | `--color-line-edge` | `--border-edge` 1.5 px | solid | — | creases ≥ 12°; the four printed lines; anything behind glass (the column through the chamber) |
| Leading edge (draw-on only) | `--color-line-edge` | `--border-edge-lead` 2.5 px → `--border-edge` over `--duration-edge-lead` 160 ms | solid | — | the newest 6% of the reveal |
| Hidden edge | `--color-line-hidden` | `--border-hair` 1 px | `--stroke-hidden` 5 on / 4 off | — | anything behind steel, wood or silicone (the basket inside the boiler, the column below the collar, the far half of the base) |
| Centre line (K5 only) | `--color-line-hidden` | `--border-hair` 1 px | `--stroke-centre` 16 / 4 / 2 / 4 | runs `--size-centre-overrun` 12 px past the knob and the base; marked "℄" in `--text-caption` mono `--color-text-secondary` | the turn axis |
| Dimension line | `--color-line-measure` | `--border-hair` 1 px | solid | end ticks `--size-tick` 13 px; number in `--text-caption` mono `--color-text-primary` | one number + unit from `riser.model.json` |
| Extension line | `--color-line-hidden` | `--border-hair` 1 px | solid | `--size-extension-gap` 4 px from the object; `--size-extension-overrun` 6 px past the dimension line | — |
| Seam | `--color-line-seam` | `--border-seam` 2 px | solid | a full ellipse at K0, a straight line at K5 | the section contour at the cut height, only while the cut moves |
| Ghost (K2) | `--color-line-hidden` | `--border-hair` 1 px | `--stroke-hidden` 5 / 4 | at the assembled position | the assembled brewer's outer silhouette only, no inner edges |

**Rules**
- **Weights are CSS px at any DPR** [confirmed]. In SVG, set `vector-effect: non-scaling-stroke` so a scaled drawing keeps them. In WebGL the line material must be screen-space, at token × `devicePixelRatio` device pixels; plain `GL_LINES` cannot do it, because most WebGL implementations cap the line width at 1 (training memory, UNVERIFIED here). TECHNICAL_SPEC.md owns the material choice.
- **Dashes are CSS px in screen space**, written as `stroke-dasharray` values [confirmed: `--stroke-hidden: 5px 4px`, `--stroke-centre: 16px 4px 2px 4px` in `build/tokens.css`]. Use butt caps [recommendation]: round or square caps add half the weight to each dash end and shorten the gaps (to 3 px for a 1 px hidden line with square caps).
- **Reading tokens from JS** (the scene's uniforms): `getComputedStyle(document.documentElement).getPropertyValue('--border-edge')` → `"1.5px"`. Durations read as `"900ms"`; a dash pattern splits on spaces. Parse once, at mount [recommendation].
- **Line colours are not tone-mapped** (`toneMapped: false`), so an edge line's core pixels measure `#192029` on a screenshot [confirmed: ART_DIRECTION.md].
- **Hierarchy on one screenshot:** silhouette 2 > visible edge 1.5 > hidden, centre, dimension, extension 1. Weight carries the order: the hidden lines are dashed **and** lighter, and the solid lines are ink. A drawing that shows creases without its silhouettes is wrong.
- **Labels:** ≥ `--spacing-xs` 8 px apart, never overlapping an object line. Leaders end ≥ `--spacing-lg` 24 px before the list. The 174.4 mm line stands `--spacing-xl` 32 px right of the handle's tip at K0.
- **Captions:** "Drawing — front elevation, dimensions in mm." in `--text-caption` mono `--color-text-secondary`, just as renders are captioned "Render — …".
- **Never:** fills, hatching, shading, a grid, glow, pulsing or "scan" lines, crosshairs, corner brackets, coordinates, "FIG." numbers, a scale claim, a title block, or line art anywhere but the three places above.

## Spacing & density
- 4 px base, 2 px grid: `--spacing-2xs` 4 → `--spacing-5xl` 128.
- Section padding `--spacing-section` (72 px at 390 → 160 px at ≥ 1440); never less than 120 px at 1440.
- Outer margin `--spacing-margin`; gutter `--spacing-gutter` 24 px; 12 / 8 / 4 columns at ≥ 1024 / 768–1023 / < 768 (`--breakpoint-*`).
- Rows in tables and lists: `--spacing-md` vertical padding, 1 px rule between.
- Density is low on the home page (one idea per viewport) and medium in the specification and spare-parts tables.
- **Clearances around the object (2026-11-16):** the silhouette stays ≥ `--spacing-lg` 24 px clear of every body-text block, list, table, control, label box and the header, at every hold. The knob sits 24 px (`--spacing-lg`) under the header at K0 and K1 on desktop, 16 px (`--spacing-md`) on phones. The deck under the h1 starts ≥ 24 px below the lowest point the turned handle reaches [confirmed: ART_DIRECTION.md].
- **Phone stage band:** `--size-stage-band` = `calc(50svh - var(--size-header))`, ≈ 358 px at 390 × 844, sticky under the header for chapters 01–05, opaque ground (`page`, or `sunken` while chapter 03 holds). It supersedes `--size-stage-phone` (46svh, Watch it rise only), which stays in the file until the build has moved over, then is removed [open].

## Layers (new, 2026-11-16)
One stack for the whole home film, back to front. Section grounds (page, the `sunken` band) are in the normal flow, under everything [confirmed: ART_DIRECTION.md, Layer order].

| Layer | Token | Value | Holds |
|---|---|---|---|
| 2 | `--z-backtype` | = `--z-base` 0 | the home h1 (DOM, real text) |
| 3 | `--z-stage` | 1 | the transparent stage canvas: the object, its contact shadow, the line art |
| 4 | `--z-overlay` | 2 | projected labels, dimension lines, the readout (`aria-hidden`) |
| 5 | `--z-content` | 3 | body text, lists, the table and controls |
| 5½, phones only | `--z-band` | 4 | the sticky stage band (its ground, canvas and labels), in front of the copy that slides under its lower edge |
| 6 | `--z-header` | 50 | the header |
| — | `--z-sheet`, `--z-skip` | 80, 100 | the phone menu sheet, the skip link |

## Radius, borders, shadows
- `--radius-none` everywhere except: buttons and inputs `--radius-hair` (2 px); finish swatches `--radius-swatch` (circles: they show a material sample).
- Borders: `--border-hair` 1 px; focus ring `--border-focus` 2 px at `--border-focus-offset` 3 px. Line-art weights `--border-silhouette` 2, `--border-edge` 1.5, `--border-edge-lead` 2.5 and `--border-seam` 2 px are for the drawing only, never for UI boxes (see Line art).
- **Token representation (2026-11-16):** ART_DIRECTION's T6 and T7 asked for DTCG border widths and `strokeStyle`. The DEOS engine (`.design-engineering/scripts/lib/tokens.ts:76-104`) serialises `dimension` but has no `strokeStyle` case: an object value falls to the default branch and becomes a JSON string, which no CSS property accepts. So the weights are `dimension` tokens in the existing `border` group, and the dash patterns are `$type: "string"` tokens in a new `stroke` group, holding the CSS `stroke-dasharray` value. The DTCG form is kept in each token's `$description` [confirmed].
- Shadows: none in the UI (see above).

## Components (variants × states: default / hover / focus-visible / active / disabled / loading / error)
| Component | Variants | Default | Hover | Focus-visible | Active | Disabled | Loading / error |
|---|---|---|---|---|---|---|---|
| Button | primary (accent fill), secondary (1 px `text-primary` border, transparent) | primary: accent fill, on-accent label, 2 px radius, 52 px tall desktop / 48 px phone | primary → `accent-press`; secondary → fill `text-primary`, label `surface-page` | 2 px `focus` outline, 3 px offset | translateY(1 px) | `surface-sunken` fill, `text-secondary` label, `line-rule` border, `cursor: not-allowed` | register form: label "Registering…" + `aria-busy`, ≤ 1 s in the demo |
| Text link | inline, standalone | `text-primary`, 1 px underline at 5 px offset | 2 px underline | outline as button | — | — | — |
| Icon button (turn left/right) | — | 44 × 44 px, 1 px `line-control` border, 2 px radius, line icon 20 px in `text-primary`, visually hidden label | border `text-primary` | outline | translateY(1 px) | hidden when there is no live model (not greyed) | — |
| Toggle button (take apart) | — | as secondary button, `aria-pressed="false"` | as secondary | outline | — | — | pressed: fill `text-primary`, label `surface-page`, text "Put it together" |
| Finish swatch radio | Body (Steel, Graphite), Handle and knob (Walnut, Ash) | 28 px circle filled with `--color-material-{steel|graphite|walnut|ash}` (sampled from the renders), 1 px `line-control` ring, text label beside it (never colour alone) | ring `text-primary` | outline around swatch + label | — | — | checked: 2 px `accent-default` ring at 2 px gap, label 500 |
| Text input (email) | — | 48 px tall, 1 px `line-control` border, 2 px radius, `surface-page` fill, label above in `text-ui` 500 | border `text-primary` | outline | — | `surface-sunken` | error: border `status-danger`, icon + message below in `text-primary`, `aria-invalid`, `aria-describedby` |
| Dimension line | vertical (height), leader (to a part or a printed line), arc (K4's "10°", K5's tilt), ordinate (K5, from the base datum) | 1 px `line-measure`, 13 px end ticks, label in mono `text-caption`; extension lines per Line art | — | — | — | — | K5: draws in order (height, ordinates bottom to top, widths and diameters) over p 0.60–0.80 of the track |
| Readout | angle, ml | ml: mono 500 `text-readout`, the number only, unit "ml" after it in `text-caption`; angle: `text-caption`; both `tabular-nums` | — | — | — | — | live region (polite) announces settled values only; reduced motion: the static "150.0 ml" at K1 |
| Home h1 (2026-11-16) | — | `text-display` 800, solid `text-primary`, two explicit lines at ≥ 1024, `z-backtype` behind the stage | — | — | — | — | live stage with the in-scene glyph route: the DOM h1 stays the real, selectable text with `color: transparent`; still path: visible (ART_DIRECTION.md, Stage [open: route 1 or 2]) |
| Line drawing (2026-11-16) | arrival (K0), ghost (K2), elevation (K5) | per the Line art table | — | — | — | — | **drawing-on:** visible edges base → top over `duration-draw`, hidden edges from `duration-draw-hidden-delay`, leading edge `border-edge-lead`; **cutting:** solid below the cut, drawing above, `line-seam` at the cut; **settled:** solid with the 174.4 mm line only (K0), or the full drawing (K5); **completed by input:** the rest in `duration-complete`; **fallback:** the 2D poster clip with `ease-cut` and a straight seam; **reduced motion / no WebGL:** no drawing, no cut, the solid poster (K0), `ghost-exploded` SVG (K2), `drawing-elevation` SVG (K5) |
| Spec / parts row | — | label in grotesk 500, value in mono `text-data`, 1 px `line-rule` below | — | — | — | — | placeholder values: `[PLACEHOLDER: …]` in `text-secondary` mono |
| Part number | — | mono `text-meta` in `text-secondary` | — | — | — | — | active (hovered or focused row, or the part under the pointer in the exploded still): `accent-default` |
| Header | — | 64 px, `surface-page`, 1 px `line-rule` bottom | — | — | — | — | — |
| Menu sheet (phone) | — | full-height `surface-page`, links at `text-h2` | — | first link focused on open | — | — | — |

## Motion tokens
| Token | Value | Use |
|---|---|---|
| `--duration-fast` | 140 ms | colour and underline changes |
| `--duration-base` | 240 ms | finish swap, menu sheet, still swaps |
| `--duration-slow` | 600 ms | poster → live canvas crossfade |
| `--duration-explode` | 900 ms | take apart / put together |
| `--ease-out` | cubic-bezier(0.2, 0, 0, 1) | UI; the 240 ms completion on input [recommendation] |
| `--ease-out-expo` | cubic-bezier(0.16, 1, 0.3, 1) | crossfade, explode |
| `--ease-cut` (2026-11-16) | cubic-bezier(0.5, 0, 0.5, 1) | the 2D fallback of the cut only (a CSS clip). It stands in for smootherstep 6t⁵ − 15t⁴ + 10t³: max error 0.0087 of the travel, at x 0.39 (≈ 6 px over the 666 px object at K0), and exact at 0, 0.5 and 1, so a freeze at 0.5 matches the live cut [confirmed: numeric fit, 2026-11-16]. The live cut computes smootherstep itself |

**The hero arrival (2026-11-16, on load, once per page view).** The tokens sum to the direction's timeline: draw 900 + dimension 400 + cut 1400 = settled at 2700 ms [confirmed: ART_DIRECTION.md].

| Token | Value | t (ms) | Use |
|---|---|---|---|
| `--duration-draw` | 900 ms | 0–900 | visible edges draw on, base upward (the reveal key is height) |
| `--duration-draw-hidden-delay` | 300 ms | 300–900 | hidden edges start this late and end with the visible ones |
| `--duration-edge-lead` | 160 ms | rolling | the leading edge thins 2.5 → 1.5 px |
| `--duration-dimension` | 400 ms | 900–1300 | the 174.4 mm line extends base → top; its number fades in over `--duration-fast` 140 ms when the line arrives |
| `--duration-cut` | 1400 ms | 1300–2700 | the cut rises base → knob (smootherstep); the contact shadow fades in over its first 20% |
| `--duration-complete` | 240 ms | on input | pointer down on the stage, a control, a key or > 8 px of scroll completes the rest |

- The 1500 ms wait before the 2D fallback is a timeout, not a motion value, so it is not a token; INTERACTIONS.md owns it [recommendation].
- The specification's return to the drawing (K5) is scroll-driven, so it uses track fractions from INTERACTIONS.md, not durations.

Under `prefers-reduced-motion: reduce` every duration is 0, there is no drawing and no cut, and the live model is not mounted (INTERACTIONS.md).

## Do / don't
| Do | Don't |
|---|---|
| Put the object on the page colour with nothing around it | Frame renders in boxes, cards or rounded panels |
| Draw a line only when it measures something, and label it | Use rules as decoration or section dividers |
| Set every number in Martian Mono with its unit | Mix proportional and mono digits in a table |
| Keep cobalt for the one primary action, focus and selection | Colour headings, links or icons cobalt |
| Show placeholders as `[PLACEHOLDER: …]` in `text-secondary` mono | Hide unknowns or invent a price |
| Use the four finish stills as the no-WebGL fallback | Grey out the viewer when WebGL is missing |
| Set the home h1 in solid ink at `--text-display`, behind the glass | Outline it, tint it, shrink it to fit, or put any other text behind the object |
| Draw silhouettes 2 px, creases 1.5 px, hidden lines 1 px dashed, all from tokens | Draw creases without silhouettes, or one weight for every line |
| Show the seam only while the cut moves | Leave a cobalt line on a settled hold |
| Caption a drawing "Drawing — …" | Add crosshairs, FIG. numbers, grids or a title block |
