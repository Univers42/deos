# Contract — Home (`/`), sections 00–08
> Written for the design-engineer BEFORE coding (claude, delegated by dlesieur, 2026-11-09). QA and the critic hold the page to it.

**Spec source:** PAGE_SPECIFICATIONS.md § Home and the shared data · ART_DIRECTION.md (all, incl. the crop rule and the critic checklist) · DESIGN_SYSTEM.md · INTERACTIONS.md · ASSET_PLAN.md (asset ids, alt text) · ACCEPTANCE_CRITERIA.md

## 00 Shell (skip link, header, menu sheet, bottom bar, footer: shared by every page)
1. **Composition:**
   - "Skip to content" is the first tab stop, visible on focus, and targets `main`.
   - **Header** (`--size-header`, 64 px):
     - the wordmark "VERRE" on the left (Bodoni 500, 20–22 px, uppercase, `--tracking-wordmark`; links to `/`);
     - from 900 px: The list · Visit · Story, the status line, and **Book a table** (primary, pill).
   - On Home it starts **transparent over the hero**. It turns to `--color-surface-glass` plus `backdrop-filter: blur(12px)` plus a 1 px bottom rule (`color-mix(in oklab, var(--color-text-primary) 8%, transparent)`) once a sentinel at the hero's bottom leaves the viewport (280 ms). On the other pages it is glass from the start.
   - Under 900 px the bar shows the wordmark, the dot plus "Open"/"Closed", and a **Menu** text button. The button is ≥ 44 × 44 px, with `aria-expanded` and `aria-controls`.
   - **Menu sheet:**
     - full height on `--color-surface-raised` with `--shadow-overlay`;
     - holds The list · Visit · Story at `--text-h2`, the full status line, and Book a table full width;
     - focus trap; Escape, a link or Close closes it, and focus returns to the toggle;
     - opens with a fade plus 12 px over 280 ms (instant under reduced motion).
   - **Bottom booking bar** (< 768 px, Home and List only): 56 px, `--color-surface-raised`, `--shadow-overlay`, one full-width primary button. It appears after the hero (same sentinel) and is hidden while the menu is open.
   - **Footer** on `--color-surface-deep`, with exactly what SITEMAP "Footer contents" lists:
     - the wordmark and the line;
     - sample hours;
     - the address and phone placeholders and `bonsoir@verre.example`;
     - the links;
     - **the disclosure, verbatim**;
     - © 2026 VERRE (demo).
2. **Status line:**
   - The static HTML is "Tuesday to Saturday, 18:00–00:30".
   - `ui/status.js` replaces it with "Open tonight · 18:00–00:30" / "Open now · until 00:30" / "Closed tonight · back Tuesday 18:00", following the rules and test times in ACCEPTANCE_CRITERIA D1.
   - The dot (`--size-dot`, `--color-mark-open` / `--color-mark-closed`) always sits beside the words. The line keeps a fixed `min-width` in `ch`: no layout shift.
3. **Tokens only;** the design lint is clean. `aria-current="page"` on the current link, shown as a 1 px `--color-border-counter` underline.

## 01 Hero (#5 full-bleed render)
1. **Composition, ≥ 768 px:**
   - `counter-wide` fills the first viewport (100svh) with `object-fit: cover`.
   - The h1, lead and two buttons sit in columns 1–6, inside the measured text zone: the left 45% of the frame, between 36% and 95% of its height (ART_DIRECTION crop rule). The block is bottom-aligned, with its last line `--spacing-3xl` above the frame's bottom.
   - Nothing crosses the glass (right of 55%) or the shelf of bottles (above 36%).
2. **Composition, < 768 px:**
   - `counter-tall` is shown full width at its own 2:3 ratio (390 × 585 at 390 px), not cover-cropped to 100svh.
   - The header overlays its top. The h1 (2 lines at 56 px) sits in the image's **top 35%**, under the header and above the glass rim (crop rule).
   - The lead and the two buttons follow **below the image**, on `--color-surface-page`, so both buttons are in the first 844 px fold.
3. **Content:**
   - h1 "Pale to dark, by the glass." in Bodoni roman, never italic;
   - lead "A wine bar and kitchen in an old glazier's shop in Marseille. Eighteen natural wines, poured from the palest to the darkest.";
   - **Book a table** → `/visit/#book` (primary) and **See the list** → `/list/` (secondary).
4. **Counter line and caption:** the section's counter line runs under the image, full width inside the margins, with the caption under it: "Render — the counter at 21:00 · float glass over oak · candles at 1 850 K" (`--text-caption`, `--color-text-secondary`).
5. **Responsive:** `<picture>`, with AVIF and WebP `srcset` and `media="(min-width: 768px)"` for wide, tall otherwise. The h1 is ≥ 112 px at 1440 (it computes to 121 px) and ≥ 52 px at 390.
6. **Performance:** the hero `<img>` is the LCP element: `fetchpriority="high"`, never lazy, ≤ 200 KB at the served width, with `width`/`height` from `images.json`.
7. **A11y:** alt text from `licences.json`. On the 1440 capture, every pixel under the text measures ≥ 4.5:1 (the zone measures ≥ 6:1, so no scrim is expected).

## 02 Tonight (§1 editorial split)
- h2 "Walk in, or book a table." and the body from the spec in columns 1–6, with the text link **Book a table** → `/visit/#book`.
- Columns 8–12 hold a `dl` resting on the counter line:
  - Tuesday to Saturday · 18:00–00:30;
  - Kitchen · 18:30–23:00;
  - Sunday, Monday · closed.

  Tabular figures. Under it, in `--color-text-secondary`: "Sample hours."
- On phones it stacks: text, then hours.

## 03 Signature: Pale to dark (live 3D; direction change 2026-11-09)
1. **Markup** (the recipe's pin structure, no frames):
   - `section[data-seq]` holds `[data-seq-stage]`;
   - inside it, `img[data-seq-poster]` (frame 30, wide ≥ 768 px / tall, lazy, with the alt), `canvas[aria-hidden="true"]` (created by `motion/flight-3d.js`), and six `p[data-seq-from][data-seq-to]` captions;
   - h2 "Six glasses, pale to dark." and the note sit **outside** the pinned stage, before it.
2. **Captions:** the six from PAGE_SPECIFICATIONS, keyed by u-ranges (0–0.241: 01; 0.241–0.382: 06; 0.382–0.501: 08; 0.501–0.619: 10; 0.619–0.76: 13; 0.76–1: 18), the exact nearest-glass switch points of the camera path. Each carries its readout line.
3. **Readout:** updates one `aria-live="off"` line only when the nearest glass k changes. Values 93, 79, 68, 64, 37, 8 (ACCEPTANCE_CRITERIA C2).
4. **Progress line:** 1 px `--color-border-counter` along the stage bottom, `scaleX(var(--seq-progress))`.
5. **The live scene** (INTERACTIONS.md § Home 3; `motion/flight-3d.js`, three.js self-hosted under `site/vendor/`):
   - six glasses from `verre.py`'s profile at x = −0.60 + 0.24k m, each with 12 cl of wine coloured by Beer–Lambert (`attenuationColor = exp(−sigma_per_m · path)`, `attenuationDistance = path`, path = `wine.path_m` (0.0711 m); the per-metre form exp(−σ) underflows for the dark wines (σ up to 85/m)), one candle (emissive flame and a 1 850 K point light) behind each, and the `flight-backdrop` plate behind;
   - the camera follows the render's path and lens, damped λ 4. At u = 0.5 the live frame overlaps the frame-30 poster (same glasses within ± 2% of the stage width);
   - per-glass light pool on the counter tinted by the transmitted colour; flame intensity ±6% from scroll-position noise plus a 1.5 s settle;
   - on-demand rendering; 0 draw calls 2 s after scrolling stops.
6. **Gate:** no 3D under `prefers-reduced-motion: reduce`, with Save-Data, without WebGL2, or after a WebGL error (the poster stays and the section falls back to the reduced layout). The module loads only when the section is within 150% of the viewport. The canvas crossfades over the poster (`--duration-slow`) after its first frame.
7. **Phones:** the stage is full width and 62svh, with the caption and readout under it inside the pin; the camera is the tall flight camera as rendered (22.5% closer than the wide one), so the live frame registers with the tall poster.
8. **Reduced motion, no JS and no WebGL:** no pin, no canvas, no 3D fetch. The frame-30 poster and all six captions with readouts show as an ordered list in normal flow.
9. **No console errors.** No `overflow` or `transform` on any ancestor of `[data-seq]`. Caption "Render — six glasses from the sample list, 12 cl each · live" under the stage.

## 04 The list (teaser) (§5 numbered index list)
- h2 "Tonight's list, pale to dark" and the body from the spec. The `spectrum` band (`<img>`, 48–72 px tall, full width) rests on the counter line.
- The label "Five of the eighteen" over rows 01, 05, 09, 13 and 18. Each row is the Wine row from DESIGN_SYSTEM: No. · drop (`--color-wine-NN`) · *grape, place* · how it was made · 6 cl · 12 cl, using the shared table's values exactly.
- The link **See the whole list** → `/list/`.

## 05 The kitchen (§1 split, reversed)
- Rows in columns 1–7: Panisse, aïoli 6 € · Poutargue, butter, toast 9 € · Sardines, grilled lemon, fennel 11 € · Daube, polenta 16 €. Dish names in Bodoni italic; prices tabular. The label "Sample menu".
- Text in columns 9–12: h2 "Something to eat with it." and the body. The link **See the kitchen** → `/list/#kitchen`.
- No image (renders cannot show food honestly).

## 06 The room (§1 split)
- `window-wide` (≥ 768 px) or `window-tall` (< 768 px) in columns 1–7, `loading="lazy"`.
- Text in columns 9–12, bottom-aligned on the counter line:
  - h2 "The glazier left the sign.";
  - the body from the spec, quoting the 19 mm slab;
  - **Read the story** → `/story/`.
- Caption: "Render — the shopfront at night · silvered letters on the inside of the glass".

## 07 Closing (§23 CTA band)
- A band on `--color-surface-raised`, full width: h2 "Book a table, or just come in.", the body from the spec, and **Book a table** (primary).
- The only band with a raised surface on the page.

## 08 Footer
As 00. The disclosure is present and verbatim.

## Responsive and rhythm (all sections)
- Section padding `--spacing-section` (≥ 112 px from 1245 px; 72 px at 390). A 12-column grid from 1200 px, 8 from 768, 4 below. Body measure ≤ `--size-measure`.
- One counter line per section (00 excluded): hero under the image, 02 under the hours, 03 the progress line, 04 under the spectrum, 05 under the rows, 06 under the text, 07 at the band's top edge.

## Non-goals
- No reviews, press, ratings, counts or people.
- No second sequence, no parallax, no section fade-ins.
- No food imagery, no map, no newsletter.
