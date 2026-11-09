# Contract — Home (`/`), sections 00–07
> Written by the design-engineer (claude, delegated by dlesieur, 2026-11-09) BEFORE coding. QA and the critic hold the page to it.

**Spec source:** PAGE_SPECIFICATIONS.md § Home · SITEMAP.md · ART_DIRECTION.md (checklist 1–12) · DESIGN_SYSTEM.md · INTERACTIONS.md · TECHNICAL_SPEC.md § The viewer
**Applies to every section:** tokens only (design lint clean); copy verbatim from PAGE_SPECIFICATIONS.md; every number imported from `riser.model.json` through `src/lib/model.ts`; only the placeholders listed in PAGE_SPECIFICATIONS.md may appear, rendered as `[PLACEHOLDER: …]` in `text-secondary` mono.

## 00 Shell (skip link, header, menu sheet, footer — shared by every page)
1. **Composition:** skip link "Skip to content" is the first tab stop, visible on focus. Header: sticky, `--size-header` 64 px, `surface-page`, 1 px `line-rule` bottom; "RISER" wordmark (display 800, `--tracking-wordmark`, caps) left → `/`; right: How to brew · Care and parts · Specification · Register interest (text links; Register interest carries `?body=&wood=` of the current finish).
2. **Tablet 768–1023:** "Care and parts" reads "Care". **Phone < 768:** wordmark + "Menu" button (≥ 44 × 44, `aria-expanded`, `aria-controls`) opening a full-height `surface-page` sheet: four links at `--text-h2`, disclosure line at the bottom; Escape, a link or the close button closes it; focus trapped while open, returned to the toggle on close.
3. **Footer:** wordmark, "A stovetop brewer you can see into.", the four links, the **disclosure** verbatim from SITEMAP.md § Footer, the Blender/type credit line, "© 2026 Riser (demo)."
4. **States:** links underline 1 → 2 px on hover (140 ms); `aria-current="page"` on the active route (not on Specification).

## 00b The scroll film (wraps sections 01–04) — direction change 2026-11-09
> INTERACTIONS.md § The scroll film is the spec. ART_DIRECTION checklist #8, #9 and #13 are the checks.
1. **Structure:** one film root wraps sections 01–04 in the markup (each keeps its own `<section>`, heading and text). A single full-bleed canvas (100vw × (100svh − `--size-header`)) is `position: sticky; top: var(--size-header)` inside it; the sections' text scrolls over it in their columns. Section 05 starts after the film root.
2. **Camera:** keyframes K0–K4 with frame offsets via `camera.setViewOffset` (no FOV change), smootherstep between keyframes, damped toward the target (λ values in INTERACTIONS.md), `invalidate()` only while a value settles. The camera is a pure function of scroll position (reversible).
3. **Text on the film:** chapter text sits in its column (01, 02: 8–12; 03: 1–5; 04: 1–5 then 8–12) with no panel at desktop, because the object is framed on the other side. Phone: text scrolls through the bottom half on an opaque `surface-page` panel; the object is framed in the top half.
4. **Projected labels:** rise ticks, part labels and the dimension line are written to CSS custom properties from the render loop (no React state per frame), are `aria-hidden`, and are hidden whenever their point is behind the object or out of frame.
5. **Before Ready and without the film:** each chapter shows its still in flow (01 poster, 02 `brew-150`, 03 `exploded-*` on `sunken`, 04 `detail-glass` then `detail-handle`), nothing pinned and nothing hidden. `.is-film` on the root switches the layout only after the first frame with the model is drawn.
6. **Checks:** for each chapter, at p = 0, 0.1 … 1.0 at 1440 × 900 and 390 × 844, the object's projected box doesn't overlap the text column's box (a QA script can read both: the box from the projection, the text from the DOM). There are no console errors, and no long task over 50 ms in a Performance trace while scrolling through the film at 1440.

## 01 The stage (hero) with 1a controls, 1b finish, 1c price line
1. **Composition (1440 × 900):** 12 columns. The stage is a square with no frame, on the page colour, running from the page's left edge to the end of column 7 (it may bleed through the outer margin), with side `min(<that width>, 100svh − var(--size-header) − 56px)` — 780 px at 1440 × 900 — and the 1a row directly under it; square and row are sticky together (`top: var(--size-header)`) through section 02. The object fills ≥ 55% of the first viewport's height (ART #2; expected ≈ 56%: the object spans 0.65 of the stage side, measured on the three.js render). The words column 8–12, vertically centred: h1 "A stovetop brewer you can see into." (≤ 3 lines), the deck, the finish radios (1b), the price line (1c), the cobalt **Register interest** button and the text link "How to brew".
2. **Dimension line:** 1 px `line-measure`, 13 px end ticks, at the stage's right edge, from the projected base to the projected top of the knob (± 4 px, ART #6); label "174.4 mm" in mono caption to its left, level with the top tick (never over the handle). On the poster its ends come from `design/assets/raw/stills/poster-*.json` → `projections_xy_fraction`; on the canvas from projecting the same model points through the live camera.
3. **1a Controls row** directly under the square (56 px tall, outside the canvas, so the exploded stack never sits behind a control): Turn left / Turn right icon buttons (44 × 44, visually hidden labels), the angle readout "{angle}°", the hint "Drag to turn" (fine pointers only), the **Take it apart** toggle (`aria-pressed`; label "Put it together" when pressed). One row, mono, no wrapping at ≥ 768.
4. **1b Finish:** two native radio groups in fieldsets with visible legends, **Body** (Steel, Graphite) and **Handle and knob** (Walnut, Ash), styled as 28 px swatches (`--color-material-*`) with text labels; checked state per DESIGN_SYSTEM.md. **1c** price line verbatim (placeholders in `text-secondary` mono).
5. **DOM and focus order:** h1 + deck → stage (poster/canvas, then the 1a row) → 1b radios → 1c → button → link. Desktop places the stage in columns 1–7 spanning the whole words column with CSS grid; the order of the markup is the order above.
6. **Poster first:** `poster-{body}-{wood}` (from the query, default steel-walnut) is the LCP: `fetchpriority="high"`, eager, explicit width/height, AVIF/WebP srcset, `sizes` = the stage width; alt from ASSET_PLAN.md. The live canvas (TECHNICAL_SPEC.md § The viewer) crossfades over it in `--duration-slow` once the first frame with the model is drawn; the poster stays in the DOM. No layout shift when it does (CLS ≤ 0.05), and the object does not jump (AC-V5).
7. **Behaviour:** drag 0.5°/px horizontal, `touch-action: pan-y`, 8 px direction lock; buttons ±45° and ←/→/Home while a turn button has focus; explode 900 ms to `explode_offsets_mm`, camera eases to the exploded framing; finish change interpolates in 240 ms, updates the query with `replaceState`, swaps the poster `src` and alt; live region (polite): "Turned to {angle}°", "Taken apart: five parts" / "Put together", "{Finish in words}".
8. **Responsive:** 768–1023: the stage is a full-width square (max `80svh`), the words below it in two columns (h1 + deck | 1b + 1c + button). 390 × 844: h1 (≥ 44 px, ≤ 4 lines) and deck, then the full-width square stage (object ≥ 250 px tall, ART #2) with the 1a row under it (wrapping allowed, every control ≥ 44 px), then 1b, 1c, the button (full width, 48 px) and the link.
9. **Reduced motion / no WebGL2 / Save-Data / 3D error:** no canvas, no `.glb`/`.hdr` request; turn buttons and hint not rendered; Take it apart swaps to `exploded-{body}-{wood}` instantly; finish radios swap the still instantly.
10. **A11y:** the stage region has `aria-label="Riser, live 3D model"` (or the poster alt when there is no canvas); the canvas element itself is `aria-hidden`; focus ring 2 px `--color-focus` at 3 px offset on every control.

## 02 Watch it rise (signature)
1. **Composition:** the film's stage stays pinned; in steps 01–03 the camera comes down to K1 (the printed lines), and the text column scrolls four steps (mono "01"–"04" + h3 + body, verbatim), h2 "Watch it rise." Step 04 owns a `--size-rise-track` (140svh) track. Beside the glass: the readout "{V} ml" (mono 500, `--text-readout`, tabular) and four leader lines to the printed lines labelled "50 ml"…"200 ml"; a label turns `text-secondary` → `text-primary` once the level passes it. Note 2a under step 04, verbatim (the placeholder yield included).
2. **Behaviour:** steps 01–03 return the model to 0° and reassemble it (900 ms) if needed; on the track, `V = 150 × p` (0 → 150.0 ml, never above 150), coffee `scale.y = V/150`, damped λ 9; readout equals the line the coffee reaches within ± 1 ml (ART #8). Phone: stage sticky in the top `--size-stage-phone` (46svh), steps scroll under it.
3. **Reduced motion / no WebGL:** no pin, no track: `brew-150` still with the four labels positioned from its projections, readout "150.0 ml", the four steps in normal flow, nothing hidden (ART #9).
4. **Performance:** scroll listener passive, one rAF per frame; tick positions written as CSS custom properties, no React state per frame; 0 draw calls once scrolling stops.

## 03 Parts (`#parts`)
- **With the film:** no band and no still. The text (h2, lead, list, caption, link) is in columns 1–5, and the live stack is on the right: the camera swings to K2 and the parts lift top-first, each labelled, with the active part's list number in `accent-default` (INTERACTIONS.md, chapter 03). The 200svh track makes room for it.
- **Without the film:** `surface-sunken` band (the only one on the page), split: `exploded-{body}-{wood}` still (lazy) in columns 1–7, h2 "Five parts. Every one unscrews.", the lead sentence and the numbered list 01–05 in columns 8–12 with 1 px `line-rule` rows; part names `text-ui` 500, materials and sizes mono `text-secondary`; the hovered/focused row's number turns `accent-default`. Caption "Render — the five parts, lifted apart along the axis." Text link "Care and spare parts" → `/care/`. **No controls on the sunken band** (control boundary contrast is 2.92 there, DESIGN_SYSTEM.md).
- Phone: still above, list below, full width.

## 04 Materials up close
- **With the film:** two 100svh halves. Glass: text in 1–5, and the camera rises over the rim to K3. Handle: text in 8–12, and the camera glides to K4. The compact finish row (the same radios' state) sits under the handle half's text. No stills.
- **Without the film:** h2 "Glass where you look. Steel where it's hot." + body (verbatim). Two stills, asymmetric 7 + 5 then 5 + 7 columns, no frames, captions verbatim beginning "Render —" (ART #12): `detail-glass`, `detail-handle`. Lazy, srcset, explicit sizes. Phone: stacked, full width.

## 05 Specification (`#specification`)
- Heading "Specification." + "Measured from the model this page shows." in columns 1–4; the table in columns 6–12: a real `<table>` (or `<dl>`) with label (grotesk 500) → value (mono `--text-data`, tabular, unit always). Rows and values verbatim; values from `src/lib/model.ts`; the three placeholders (hob, weight, warranty) as specified. Phone: one column, label above value.

## 06 Closing band
- h2 "Tell me when it's ready." + the demo sentence + the cobalt **Register interest** button (`?body=&wood=` of the current finish). One filled button in the viewport.

## 07 Footer — see 00.

## Page-level checks
- One `h1`; headings h1 → h2 → h3 without skips; landmarks `header`, `main`, `footer`.
- Section padding `--spacing-section` (≥ 120 px at 1440, ART #11); body measure ≤ 64ch.
- No console errors or warnings; no request to any third-party origin (fonts, HDRI, model, decoder self-hosted).
- "rise" appears only in section 02's heading; no exclamation marks.

## Non-goals
Orbit/zoom/tilt controls on the model, autorotation, AR/Quick Look, a cart or price logic, reviews or testimonials, a scroll-driven moment outside the film, smooth-scroll libraries or snapping, dark mode.
