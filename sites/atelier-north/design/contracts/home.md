# Contract — Home (`/`), sections 00–10
> Written by the design-engineer (claude, delegated) BEFORE coding. QA and the critic hold the page to it.

**Spec source:** PAGE_SPECIFICATIONS.md § Home · ART_DIRECTION.md (all) · DESIGN_SYSTEM.md · INTERACTIONS.md

## 00 Shell (header, skip link, footer: shared by every page)
1. **Composition:**
   - The skip link is the first tab stop and becomes visible on focus.
   - The header is sticky, `--size-header` (56 px) tall, on paper, with a 1 px rule. It shows the wordmark (caps, tracked) on the left and Work · Approach · Studio · Start a project on the right.
   - The footer is on paper-deep: wordmark, line, studio, links, and the **disclosure**.
2. **Mobile:** a "Menu" button (≥ 44 px, `aria-expanded`, `aria-controls`) opens a full-height paper sheet. It closes on Escape, a link or the button, and focus returns to the toggle.
3. **Tokens only.** The design lint is clean.

## 01 Hero (#6 framed image)
1. **Composition:**
   - The image fills the viewport inside a `--spacing-mat` paper mat: 100svh minus the header.
   - The h1 sits on sky only: in columns 7–12 and the top 8–40% on desktop, the top 35% on mobile.
   - The caption runs along the bottom-left over a scrim.
2. **Content:** h1 "We draw the sun *before* the walls." (italic on "before"); a sub line; the caption from the spec.
3. **Responsive:** `pavilion-wide` at ≥ 768 px and `pavilion-tall` below, through `<picture>` art direction. The h1 ≥ 96 px at 1440 and ≥ 48 px at 390.
4. **Performance:** the hero image is the LCP element: `fetchpriority="high"`, no lazy loading, AVIF/WebP srcset.
5. **A11y:** the image has alt text from ASSET_PLAN, and the h1 contrasts with the sky (checked on render).

## 02 Statement
- h2 "Most buildings are drawn at noon." in columns 1–6, with a lead in italic display.
- An ordered list of three claims (mono "01–03" plus body text) in columns 8–12, separated by 1 px rules.
- No images, no cards.

## 03 Signature: One day at Hald (live 3D sun study; direction change 2026-11-09)
1. **Composition:**
   - A pinned 100svh stage over a 300svh track (`section[data-seq]`, the recipe's pin CSS), full-bleed on every screen. One canvas, `aria-hidden`.
   - A paper caption plate holds the kicker "One day at Hald", the h2, the three captions (morning / noon / dusk, cross-faded by `data-seq-from/to`) and the mono readout. Desktop: top left, in the sky, max 34ch. Phones: below the model inside the pin (the model is framed in the top 60%).
   - A 1 px `--color-lamp` progress line runs along the bottom.
2. **The scene** (INTERACTIONS.md § One day at Hald): the white model from `public/models/hald.json` (Blender axes → three.js: x → x, z → y, y → −z). The sun is a `DirectionalLight` from `sequenceSun(u)` with soft shadows. The background colour follows the sun's elevation. The room glows below 14° in the evening. The sun path is a 1 px ink arc with a `lamp` sun disc. The camera arcs 165° → 195°, damped λ 5. All colours come from tokens (read the CSS custom properties at mount); no raw hex in the module.
3. **Readout:** `readout(u)` from `src/lib/sun.ts`, the same `u` that sets the light, written to the DOM only when its text changes.
4. **Truth check (test):** at u = 0.5 the shadow of a column points due north (the light direction's horizontal component points south, ± 0.5°). A unit test computes this from `sequenceSun` and the conversion the module uses.
5. **Gate and fallback:** no 3D under reduced motion, Save-Data, no WebGL2, or after an error. The morning still is the poster until the first frame; the reduced-motion layout is the triptych (`sunstudy-morning`, `-noon`, `-dusk`), each still above its caption and readout value. Nothing is stuck hidden.
6. **No console errors.** Renderer, geometries, materials and listeners are disposed on unmount; 0 draw calls when idle.

## 04–06 Spreads (Hald, Lysø, Saltholm)
- **Layout:** the image spans 7 columns and the text 4. The sides alternate: image left, then right, then left.
- **Alignment:** the text aligns to the image bottom.
- **Image:** reveals once (clip from the bottom, 800 ms `--ease-out`), and only when JS is present. There is no reveal under reduced motion.
- **Caption:** each figure has a "Study — …" caption.
- **Link:** each spread ends with an arrow link to its project page.

## 07 Index
- h2 "All work" followed by an `ol` of rows (name in display h3 · place · year · programme), with 1 px rules. Each row links to its project.
- "View all work →" links to `/work/`.

## 08 Approach (`#approach`)
- h2, then three steps (`ol`, mono numerals), then the sun-path SVG.
- The SVG is computed at build time from `sunPath(56.1, 0)` and `sunPath(56.1, 23.44)`. It has `role="img"` and an `aria-label`, and its noon values are labelled (33.9°, 57.3°).

## 09 Studio (`#studio`)
- A split layout: the study render (wide on desktop, tall on mobile) on one side, h2 and text on the other.
- Caption: "Study — board-marked concrete under raking light · 35 boards of 120 mm".

## 10 Closing band
- On paper-deep: h2 "Tell us about your site.", the body, and a primary button linking to `/contact/`.

## Non-goals
Testimonials, client logos, statistics, newsletter signup, cookie banner (no cookies are set), carousel.
