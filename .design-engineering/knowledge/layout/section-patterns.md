---
title: Section Patterns Catalogue (below the fold, section transitions, pacing)
id: layout/section-patterns
load_when: building or critiquing sections below the hero, choosing a section layout, "make the page less templated", editorial split, staggered grid, bento, manifesto, index list, horizontal scroll, sticky cards, scrollytelling, marquee, timeline, case study page, process, pricing, testimonials, logo wall, FAQ, CTA band, contact, footer, section transitions, colour shift, overlap, clip reveal, pinned sections, pacing map
rubric: [composition, originality, art_direction, message_ia, readability, interaction, responsive, conversion, accessibility, performance, semantics]
sources: [research/06-premium-techniques.md §3.1, §5.1–§5.5, §6.3, §7 (keys U3 stacking cards, Q1–Q4 quality bar, B2 bento with real UI), research/07-creator-forensics.md §3.1 (Codrops 2025–2026 techniques: SVG-mask and blind transitions, sticky-grid scroll, velocity galleries), knowledge/foundations/composition-and-layout.md (grid systems, pacing map), knowledge/foundations/spacing-and-rhythm.md (section tokens), knowledge/ux/ia-navigation-conversion.md (page anatomy, trust signals), knowledge/craft/anti-patterns.md (M3 marquee, I4 fake proof), knowledge/layout/hero-compositions.md (legend, pin budget), modern-web-guidance 0.0.194 (Apache-2.0) guides ui-behaviors/scrollytelling.md, ui-behaviors/scroll-entry-exit-effects.md, ui-atoms/responsive-table.md, html/html.md:266 (details name), css/overflow-clipping-control.md:104-108, XIAS taste/design-taste.md "Variance Mandate" and bento density, taste/motion-choreography.md (MIT, © 2026 Thientan Soparat; ideas adapted), WCAG 2.2 SC 1.4.10, 2.2.2, 2.4.11 https://www.w3.org/TR/WCAG22/]
---
# Section Patterns Catalogue

## Why it matters
- Visitors judge the hero first, but the sections below it carry the content, the proof and the conversion. They are also where the loudest template tell lives: the fixed order intro → features → social proof → pricing → FAQ, three equal icon cards, and the same fade-up on every block [06 §5.5 Q4]. DEOS flags `repetitive-grid` and `centered-everything` from the DOM (`foundations/composition-and-layout`).
- Agents fall back to the default when they have no named alternative. This catalogue names 30 patterns (26 sections and 4 seam treatments). The creative director picks from it and writes the pacing map. The visual critic names what was built. QA knows which motion, accessibility and fallback rules apply.

## Principles
1. **The question picks the pattern.** Each section answers one audience question (what is it, does it work, who says so, what does it cost, how do I start). If you can't name the question, cut the section. Order the sections by the audience's biggest doubt, not by the template (`ux/ia-navigation-conversion`).
2. **Neighbours differ.** Two adjacent sections never share both column structure and alignment (XIAS Variance Mandate). Keep the vocabulary the same: tokens, type scale, materials.
3. **One signature moment.** One loud scroll moment (pin, horizontal travel, zoom-through, stack) per page, placed at 40–70 % of the scroll. Everything around it stays quiet. "Not 20 effects; one unforgettable one" [06 §2.2 Q3].
4. **The static frame is the design.** Every section must read as finished with JS off, with no scroll-driven support and under `prefers-reduced-motion: reduce`. Motion enhances; it never completes.
5. **Native scroll stays the user's.** Pins are bounded, never trap the scroll, and keep every link reachable by keyboard. No scroll-jacking (taste motion-choreography).
6. **Real content or no section.** Quotes, logos, numbers and team photos are real and permitted, or the section waits behind a `[PLACEHOLDER: …]` (`craft/anti-patterns` I4).
7. **Seams are designed sparingly.** Most section boundaries are plain cuts with whitespace. Treat 2–3 seams per page (colour shift, overlap, clip, handoff), not every one.
8. **The brief's own words win.** If the brief asks for a bento or a centred CTA, build the best version of it.

## Decisions & defaults (every pattern)
| Decision | Default | Rule |
|---|---|---|
| Section padding | `--spacing-section`; `--spacing-section-tight` for index, list and dense bands | outer > inner; never padding on top of a `100svh` height (`foundations/spacing-and-rhythm`) |
| Landmark | `<section aria-labelledby>` with a visible h2 | headings in order; a section with no heading is a band (`<div>`), not a section |
| Heading placement | on a grid axis, left-aligned; centred only for ≤ 3-line statements | eyebrow labels only when they carry information (a number, a category); "SECTION 01" filler is a tell (XIAS) |
| Text measure | 60–75 ch | media spans content, content plus margin, or full bleed: two widths at most |
| Entrance motion | none, or one entrance style for the whole page | mask/clip or 8–16 px translate; 40–80 ms stagger, ≤ 400 ms total (taste motion-choreography) |
| Pins | ≤ 2 per page including the hero, never adjacent; 150–400 svh each | static layout under reduced motion; `--z-*` tokens, no raw z-index |
| Scroll-driven CSS | `@supports ((animation-timeline: view()) and (animation-range: 0% 100%))` | the range check filters partial support (mwg scrollytelling.md); Limited availability in mwg 0.0.194 data, Baseline Oct 2026 per [06 §2.3 I7] |
| Sticky | no `overflow: hidden` on any ancestor (it kills sticky [06 §5.4 U3]) | stop horizontal overflow with `overflow-x: clip` on the page wrapper (Baseline 2022-09-12, mwg overflow-clipping-control.md:108). It creates no scroll container, so sticky still pins to the viewport (standard CSS; check MDN `overflow`, not fetched this session) |
| Auto-moving content | anything moving > 5 s beside other content | visible pause control (WCAG 2.2.2); still under reduced motion |
| Covered content | sticky or curtain layers that end up under another layer | no focusable element hidden under another layer (WCAG 2.4.11); scroll it into view on `focusin` (R8) |

## Catalogue
Wireframes show desktop 1440 on the left and phone 390 on the right. Legend (shared with `layout/hero-compositions`): `▓` main media, `░` secondary media, CAPS display type, `t` body, `[CTA]` primary action, `#` product UI, `▒` pinned or sticky element, `→` horizontal travel, `01` numbering. Named recipes live in `recipes/<name>/`; R1–R8 are snippets at the end of this doc. Groups: editorial and grid 1–7, scroll-driven 8–13, story and proof 14–20, conversion and close 21–26, seams 27–30. A plain cut with whitespace is the default seam; treat 2–3 seams per page, where the story changes chapter.

### 1. Editorial split
```text
+-------------------------------------+  +----------------+
| TITLE ON TWO       | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓ |  | TITLE ON TWO   |
| LINES              | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓ |  | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓ |
| t t t t t t t      | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓ |  | t t t t t t    |
| caption ░          |  caption       |  | caption        |
+-------------------------------------+  +----------------+
```
- **Use:** one idea with one image: the kitchen, the founder, a material. **Not:** three of them in a row (the alternating left/right row is the "monotonous rhythm" tell, XIAS).
- **Technique:** uneven tracks (5/7, 4/8, 2/7/3) with named areas (`composition-and-layout` R2); the image bleeds off one edge with `grid-column: content-start / full-end`; the caption sits in the margin column.
- **Motion:** none, or one clip reveal on the image (R6). **Responsive:** recompose: title, then image, then text; the image gets its own portrait crop (`<picture>`).
- **Cheap when:** a 6/6 split with the text vertically centred against a stock image; the same split repeated with the sides swapped.

### 2. Offset / staggered grid
```text
+-------------------------------------+  +----------------+
| ▓▓▓▓▓▓▓            ░░░░░░░          |  | ▓▓▓▓▓▓▓▓▓      |
| ▓▓▓▓▓▓▓   ▓▓▓▓▓▓   ░░░░░░░          |  |      ░░░░░░░░░ |
| caption   ▓▓▓▓▓▓   caption          |  | ▓▓▓▓▓▓▓▓▓      |
|           caption                   |  |      ░░░░░░░░░ |
+-------------------------------------+  +----------------+
```
- **Use:** a set of 5–12 images with different aspect ratios: projects, a lookbook, an atmosphere board. **Not:** product listings that need comparison (use 7).
- **Technique:** 12-column grid, each item placed by explicit `grid-column` and `grid-row` spans, with column offsets of one whole row unit (never 10–40 px nudges). Keep native aspect ratios; a single alignment axis per column.
- **Motion:** recipe `layered-parallax` with 2 speeds (±5–10 %), or none; velocity skew only if the brand is kinetic [07 §3.1]. **Responsive:** one column with alternating insets (left, right) instead of the stagger.
- **Cheap when:** the offsets look random, items overlap captions, or every image is cropped to the same 4:3.

### 3. Bento (modular)
```text
+-------------------------------------+  +----------------+
| ######## ######## | ####            |  | ######## ##### |
| ######## ######## | ####            |  | ######## ##### |
| ####  | ######  | ##############    |  | ############## |
| ####  | ######  | ##############    |  | ####### ###### |
+-------------------------------------+  +----------------+
```
- **Use:** 4–7 capabilities that each have a real artefact: UI, data, a demo, a photograph. Size is hierarchy: one 2×2 lead tile [06 §5.5 B2, Linear and Ramp].
- **Template tell when:** tiles hold an icon, a title and two lines; tiles are mostly empty (XIAS: "the slop default wearing a trendy name"); every tile has the same radius and shadow; dead cells. Decision rule: if a tile can't show a real artefact, the content is a list: use 5 or 15.
- **Technique:** modular grid with spans planned to fill the columns exactly (`composition-and-layout` R5); no `grid-auto-flow: dense` on interactive tiles; subgrid for tile internals.
- **Motion:** each tile's artefact moves itself (a live counter, a looping 4 s UI clip with a pause control); no tile entrance stagger. **Responsive:** 2 columns at 768, 1–2 at 390 with the lead tile first; tiles keep their content density.
- **Cheap when:** gradient borders, glass on every tile, `rounded-2xl shadow-lg` everywhere.

### 4. Manifesto / statement band
```text
+-------------------------------------+  +----------------+
|                                     |  | We pick every  |
|  We pick every grape by hand and    |  | grape by hand  |
|  press within the hour.             |  | and press      |
|                        — Signature  |  | within the hour|
+-------------------------------------+  +----------------+
```
- **Use:** a calm reset after a dense section; a belief or method stated in one sentence that only this brand could say. **Not:** generic claims ("We craft experiences"); twice on one page.
- **Technique:** 3–6 vw display text, left or optically centred, 18–28 words, `text-wrap: balance`; one inline image chip at most (hero catalogue #2).
- **Motion:** recipe `text-reveal`: word opacity scrub .2 → 1 that finishes by mid-viewport; static at full opacity without support. **Responsive:** 1.75–2.5rem at 390; keep the line breaks readable, not justified.
- **Cheap when:** centred serif in cream and terracotta by default; dimmed words that fail contrast in the static state.

### 5. Numbered index list
```text
+-------------------------------------+  +----------------+
| 01  Harbour Baths   Oslo     2025 → |  | 01 Harbour Ba. |
| 02  Kiln House      Arles  ░░ 2024  |  | ░░ Oslo · 2025 |
| 03  Salt Library    Porto    2023   |  | 02 Kiln House  |
| 04  Field Station   Bodø     2022   |  | ░░ Arles · 2024|
+-------------------------------------+  +----------------+
```
- **Use:** many items of the same kind where the names carry weight: projects, menu courses, episodes, services, jobs. The best replacement for an identical card grid.
- **Technique:** an `<ol>` of full-row links; tabular columns (number, name, meta, year) on the 12-column grid with `font-variant-numeric: tabular-nums`; a hover preview image that follows the pointer only under `@media (hover: hover) and (pointer: fine)`.
- **Motion:** hover only: the row's rule draws, the name shifts 4–8 px, the preview fades in (≤ 200 ms). **Responsive:** thumbnails inline per row; meta wraps under the name; rows ≥ 44 px tall.
- **Cheap when:** the preview image is the only way to see the work; the list is 3 items long (too short to be an index).

### 6. Full-bleed media interlude
```text
+-------------------------------------+  +----------------+
|▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|  |▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|  |▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|  |▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
| caption, place, year          [II]  |  | caption   [II] |
+-------------------------------------+  +----------------+
```
- **Use:** a breath between dense sections; the place, the material, the people at work. **Not:** a stock image with no caption; back to back with the hero's own full-bleed image.
- **Technique:** `grid-column: full`; aspect 21:9 or `min-block-size: 80svh`; art-directed `object-position`; captions outside the image. Video: muted, `playsinline`, poster, lazy-loaded, pause button.
- **Motion:** recipe `layered-parallax` (one plate, ≤ 10 % drift) or a slow scale 1.06 → 1 across the view; nothing under reduced motion. **Responsive:** a separate 4:5 crop; the caption stays below.
- **Cheap when:** a dark overlay at 50 % to make it "moody"; text placed over a busy area without a local scrim.

### 7. Collection grid (work, products, rooms)
```text
+-------------------------------------+  +----------------+
| filters: All  Hotels  Homes   sort ▾|  | Filter ▾  Sort▾|
| ▓▓▓▓▓▓  ▓▓▓▓▓▓  ▓▓▓▓▓▓  ▓▓▓▓▓▓      |  | ▓▓▓▓▓▓  ▓▓▓▓▓▓ |
| Name    Name    Name    Name        |  | Name    Name   |
| Place   Place   Place   Place       |  | Place   Place  |
+-------------------------------------+  +----------------+
```
- **Use:** browse and compare many items with equal status: product listings, a full portfolio, rooms. Comparison needs regularity, so this is the one place an even grid is right.
- **Technique:** `repeat(auto-fill, minmax(min(16rem, 100%), 1fr))`; one aspect ratio per collection; labels name + one fact (SOM: name and location [06 §6.2]); filters as real controls that update the URL; second image on hover for products.
- **Motion:** hover image swap or 1.03 scale inside a clipped frame; filter changes with view transitions (recipe `view-transitions`) only if reduced motion falls back to a cut. **Responsive:** 2 columns at 390 for products, 1 for portfolio work; filters in a sheet (see `layout/ui-shells`).
- **Cheap when:** the cards carry badges, ratings and buttons that compete with the image; inconsistent photo lighting.

### 8. Horizontal scroll gallery
```text
+-------------------------------------+  +----------------+
| ROOMS & SUITES             03 / 06  |  | ROOMS     ●○○○ |
|▒▓▓▓▓▓▓▓▓▓▓ ▓▓▓▓▓▓▓▓▓▓ ▓▓▓▓▓▓▓▓▓▓ ▓▓ →|  | ▓▓▓▓▓▓▓▓▓▓▓ ▓▓ |
|▒Name ·size Name ·size Name ·size    |  | Name · size  → |
|▒ (pinned while vertical scroll      |  | (native swipe, |
|▒  drives the row sideways)          |  |  scroll-snap)  |
+-------------------------------------+  +----------------+
```
- **Use:** a sequence with a direction: rooms, a collection, chapters, a process. Two forms: a native snap row (default, any device), and a pinned row driven by vertical scroll (the signature form, desktop only). **Not:** content people must compare side by side; more than 8 panels.
- **Technique:** R2. Panels at 60–80 vw; a progress indicator (`03 / 06` or a bar); scroll hint by showing a sliver of the next panel. Tabbing into an off-screen panel must move the scroll (R2 note).
- **Motion:** the travel itself; inner images drift 5–8 % against the travel (layered-parallax). Reduced motion: the native row. **Responsive:** native snap row at < 64rem; never pin on phones.
- **Cheap when:** the pin lasts longer than the content (empty travel), panels are identical cards, or there's no indication that the row continues.

### 9. Sticky stacked cards
```text
+-------------------------------------+  +----------------+
|   ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░   |  |  ░░░░░░░░░░░░  |
|  ░▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒░  |  | ░▒▒▒▒▒▒▒▒▒▒▒▒░ |
|  ▓ 02 Approach   t t t   ▓▓▓▓▓▓▓▓▓  |  | ▓ 02 Approach  |
|  ▓ t t t t t t           ▓▓▓▓▓▓▓▓▓  |  | ▓ ▓▓▓▓▓▓▓▓▓▓▓▓ |
+-------------------------------------+  +----------------+
```
- **Use:** 3–6 chapters of equal rank: case studies, suites, courses of a menu, feature chapters [06 §5.4]. **Not:** more than ~6 cards (scroll fatigue); content that people must compare (they can't see two at once).
- **Technique:** recipe `sticky-stack`: `position: sticky` with stepped `top` (base + i × 12 px), each card's inner element recedes on `animation-range: exit-crossing` [06 §5.4 U3]. Cards differ in colour or image so the stack reads as layers.
- **Motion:** recede to `scale(.94)` and brightness .8 (subtle) or `scale(.85)` (dramatic) [U3]; never blur text. **Responsive:** keep the stack on phones only if each card fits `100svh` minus the header and offsets; otherwise a plain list of cards.
- **Cheap when:** cards are identical white boxes, the stack covers a heading the reader still needs, or the recede uses blur.

### 10. Sticky media + scrolling text (scrollytelling)
```text
+-------------------------------------+  +----------------+
| ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒  | 1 Harvest      |  |▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒|
| ▒ media for the  ▒ |   t t t t t    |  |▒ media 40svh  ▒|
| ▒ active step    ▒ | 2 Press        |  | 1 Harvest t t  |
| ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒  |   t t t t t    |  | 2 Press t t t  |
+-------------------------------------+  +----------------+
```
- **Use:** a method, a product walkthrough, a data story: 3–7 steps that change one picture. Strong for SaaS walkthroughs [06 §6.1 Ramp] and craft processes. **Not:** steps without their own visual state (then use 15).
- **Technique:** R3: a two-column grid, the media column `position: sticky` below the header, steps at 60–90 svh each, the active step chosen by IntersectionObserver at the viewport midline. Native alternative: named `view-timeline` per step plus `timeline-scope` (mwg scrollytelling.md).
- **Motion:** media cross-fades or clips between states (200–400 ms) on step change, or scrubs (recipe `scroll-sequence`) when the media is a frame sequence. **Responsive:** media becomes a sticky band of ~40 svh at the top with the steps scrolling under it; past 5 steps, put an image inline in each step instead.
- **Cheap when:** the text column is long body copy nobody reads while the media loops; the media changes with no visible link to the step.

### 11. Marquee band
```text
+-------------------------------------+  +----------------+
| ← NOMA · KADEAU · ALCHEMIST · GERANI|  | ← NOMA · KADEA |
|   UM · NOMA · KADEAU · ALCHEMIST [II]|  |           [II] |
+-------------------------------------+  +----------------+
```
- **Use:** one band of real names (clients, dishes, cities, press) or a typographic interlude that resets rhythm. One per page at most (`craft/anti-patterns` M3). **Not:** filler between every section; the only place proof appears.
- **Technique:** recipe `marquee`: the content duplicated once with the copy `aria-hidden="true"`, a CSS transform loop at a constant speed, a visible pause button, hover pause on pointer devices.
- **Motion:** 30–60 s per loop at desktop width (DEOS default; slower for luxury), optionally scroll-velocity coupled. Reduced motion: a static line. **Responsive:** same band, text 2–3rem; never a second row on phones.
- **Cheap when:** generic words ("Design · Strategy · Growth"), two marquees in opposite directions, logos of non-clients.

### 12. Timeline
```text
+-------------------------------------+  +----------------+
| 1962  ●── Founded in a garage       |  | ● 1962         |
|       │   t t t  ░░░                |  | │ Founded in a |
| 1988  ●── First export     ░░░      |  | │ garage ░░░   |
| 2026  ●── t t t t                   |  | ● 1988 ...     |
+-------------------------------------+  +----------------+
```
- **Use:** history, a roadmap, a project schedule, an itinerary. **Not:** a fake "Our journey" with three vague milestones.
- **Technique:** an `<ol>` with `<time datetime>`; dates in a margin column with tabular figures; one image per 2–3 entries, not every entry. Long timelines get a sticky year or decade marker.
- **Motion:** the spine draws with scroll (`scale: 1 0` → `1 1`, `transform-origin: top`, view timeline); entries static. **Responsive:** the spine moves to the left edge; dates above titles.
- **Cheap when:** an alternating left/right zigzag of identical cards; dots and lines with no real dates.

### 13. Zoom-through (inset to full bleed)
```text
+-------------------------------------+  +----------------+
|            ┌──────────┐             |  |   ┌────────┐   |
|  WORD      │▓▓▓▓▓▓▓▓▓▓│      WORD   |  |   │▓▓▓▓▓▓▓▓│   |
|            └──────────┘             |  |   └────────┘   |
|  scroll → the frame opens to bleed  |  | (opens, short) |
+-------------------------------------+  +----------------+
```
- **Use:** the page's signature moment when one image or film deserves the whole screen: the room, the landscape, the product in use. Counts as a pin. **Not:** a second pin next to a pinned hero.
- **Technique:** a sticky stage of `100svh` inside a 200–250 svh section; the media's `clip-path: inset(…)` opens to `inset(0)` across the section's view timeline. Prefer clip to `scale` so the image stays sharp; flanking words part as the frame opens.
- **Motion:** the opening is the motion (≤ 1.5 viewports of scroll); a caption fades in at the end. **Responsive:** shorter pin (150 svh) and a portrait crop; reduced motion shows the full-bleed end state.
- **Cheap when:** the image under the clip is low resolution or stock; the zoom ends on nothing (no caption, no next step).

### 14. Case-study layout
```text
+-------------------------------------+  +----------------+
| PROJECT TITLE         Client · 2026 |  | PROJECT TITLE  |
| Role  Scope  Outcome: +38 % bookings|  | Client · 2026  |
|▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|  | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓ |
|  Challenge t t t     ░░░░   ░░░░    |  | Challenge t t  |
|                 NEXT PROJECT →      |  | NEXT →         |
+-------------------------------------+  +----------------+
```
- **Use:** portfolio, agency and B2B pages that prove competence. Order: cover → facts strip → challenge → approach (media-heavy) → outcome → credits → next project.
- **Technique:** manuscript grid, text column 60–75 ch, media at two break-out widths (wide, full) plus pairs and detail crops; facts as a `<dl>`; outcome numbers with source and period (`ux/ia-navigation-conversion`); the next-project teaser is big enough to pull the reader on.
- **Motion:** media clip reveals (R6) at most every other block; the next-project teaser can carry a page transition (recipe `view-transitions`). **Responsive:** facts strip becomes a 2-column `<dl>`; pairs stack; captions under media.
- **Cheap when:** a wall of mockups without a story; "Challenge / Solution / Result" headings with no numbers; no next link (dead end).

### 15. Process steps
```text
+-------------------------------------+  +----------------+
| 01 ───────── 02 ───────── 03 ────── |  | 01 Brief       |
| Brief        Prototype    Build     |  |  t t t t t     |
| t t t t      t t t t      t t t t   |  | 02 Prototype   |
|  2 days       1 week       4 weeks  |  |  t t t · 1 wk  |
+-------------------------------------+  +----------------+
```
- **Use:** "how it works", onboarding, a service method; 3–5 steps with a concrete output or duration each. Reassures before pricing.
- **Technique:** an `<ol>` on a horizontal rail with a connecting rule, or a staircase (each step one row lower); each step states what the client gets and when. Vary it from feature grids: no icon circles.
- **Motion:** the rule draws as the section crosses the viewport; nothing else. **Responsive:** a vertical list with the rule on the left.
- **Cheap when:** three equal cards with centred icons and verbs ("Discover, Design, Deliver").

### 16. Feature tour (tabs with real UI)
```text
+-------------------------------------+  +----------------+
| [Plan] Track  Ship  Report          |  | Plan ▾         |
| ################################### |  | ############## |
| ################################### |  | ############## |
| t t t one line about this view      |  | t t t t t t    |
+-------------------------------------+  +----------------+
```
- **Use:** a product with 3–6 distinct views; shows the real UI instead of describing it [06 §5.5 Linear, Attio]. **Not:** marketing sites without a product UI.
- **Technique:** the ARIA tabs pattern (roving tabindex, arrow keys) or real links per view; panels hold live components or crisp screenshots at 2× with `width`/`height`; the active tab marked by more than colour.
- **Motion:** panel cross-fade 200 ms; auto-advance only with a visible pause and a stop on any interaction (WCAG 2.2.2). **Responsive:** tabs become a select-style disclosure or a swipe row; screenshots get a cropped mobile view, not a shrunken desktop.
- **Cheap when:** blurry screenshots, fake dashboards with lorem data, a browser frame drawn around everything.

### 17. Stats / proof numbers band
```text
+-------------------------------------+  +----------------+
| 41 %            2.3 M         12    |  | 41 %           |
| fewer no-shows  covers/year   cities|  | fewer no-shows |
| source, period  source        2026  |  | 2.3 M covers   |
+-------------------------------------+  +----------------+
```
- **Use:** 2–4 numbers that are real, sourced and dated. **Not:** round-number guesses ("10,000+ happy customers") (`craft/anti-patterns` I4).
- **Technique:** display-size numerals with `tabular-nums`; the unit and the label in body size; source and period in small text; uneven widths are fine (one dominant number).
- **Motion:** count-up once on first view, ≤ 1.2 s, final value in the DOM from the start (screen readers get the real number); none under reduced motion. **Responsive:** stack, the dominant number first.
- **Cheap when:** four equal numbers with icons; counters that restart on every scroll.

### 18. Testimonials (real quotes only)
```text
+-------------------------------------+  +----------------+
| "The only kitchen that called us    |  | "The only      |
|  back about the allergy before we   |  |  kitchen that  |
|  booked."                     ░     |  |  called back…" |
|  — Ana Ruiz, booked for 12, 2026    |  | — Ana Ruiz ░   |
+-------------------------------------+  +----------------+
```
- **Use:** 1–3 quotes that are specific, named, permitted and recorded in discovery. One strong quote at display size beats a carousel of ten. **Not:** invented quotes, stock faces, unsourced star rows (`craft/anti-patterns` I4).
- **Technique:** `<figure><blockquote><p>` with `<figcaption>`; hanging punctuation (`hanging-punctuation: first`, Safari only, UNVERIFIED support elsewhere) or a negative indent on the opening quote; a real photo or none.
- **Motion:** none; a carousel only with prev/next buttons and no autoplay. **Responsive:** quote at 1.5–2rem, attribution below.
- **Cheap when:** five-star rows, "Sarah K., Marketing Director", a 3-card testimonial grid with avatars.

### 19. Logo wall
```text
+-------------------------------------+  +----------------+
| Clients since 2019                  |  | Clients        |
|  LOGO   LOGO   LOGO   LOGO   LOGO   |  |  LOGO   LOGO   |
|  LOGO   LOGO   LOGO   LOGO   LOGO   |  |  LOGO   LOGO   |
+-------------------------------------+  +----------------+
```
- **Use:** real clients or partners with permission; a proof strip right after the hero on B2B pages. **Not:** companies that aren't clients; tool logos ("built with").
- **Technique:** one-colour SVGs in the ink colour (not a CSS grayscale filter on colour logos); equal optical area, not equal width: for a target area A and aspect r = w/h, use w = √(A·r) and h = √(A/r); a grid with generous gutters; each logo links to its case study when one exists.
- **Motion:** none, or the single page marquee (11). **Responsive:** 2–3 per row; cap at 6–9 logos on phones.
- **Cheap when:** mixed colours and sizes, logos of the client's tools, 30 logos at 24 px.

### 20. Team / people
```text
+-------------------------------------+  +----------------+
| ▓▓▓▓▓▓   ░░░░░░        ▓▓▓▓▓▓       |  | ▓▓▓▓▓▓  ░░░░░░ |
| Name     Name   ░░░░░░ Name         |  | Name    Name   |
| Role     Role   Name   Role         |  | Role    Role   |
+-------------------------------------+  +----------------+
```
- **Use:** studios, clinics, restaurants, firms where people are the product. **Not:** a single founder (use an editorial split, 1).
- **Technique:** real photos under one lighting setup and crop; name and role as text; one human fact on hover or focus; an offset grid (2) rather than a uniform circle grid.
- **Motion:** hover swaps to a candid shot; nothing else. **Responsive:** 2 columns; the fact shows inline (no hover on touch).
- **Cheap when:** circular avatars in identical cards, AI-generated faces, "Ninja / Rockstar" titles.

### 21. Pricing (and comparison)
```text
+-------------------------------------+  +----------------+
| Monthly (o) Annual ( )   −2 months  |  | (o)Mon ( )Year |
| Solo      ▒ Studio  ▒   Agency      |  | ▒ Studio  €48  |
| €19       ▒ €48     ▒   Talk to us  |  | t t t [Start]  |
| t t t     ▒ t t t   ▒   t t t       |  | Solo  €19      |
| [Start]   ▒ [Start] ▒   [Book call] |  | Compare plans ▾|
+-------------------------------------+  +----------------+
```
- **Use:** 2–4 plans; the recommended plan marked by a label and position, not only colour. A comparison table follows for > 6 differing features.
- **Technique:** billing switch as a real radio group (`:has(:checked)` swaps prices with no JS); prices in `tabular-nums` with the currency and period in text; the table is a `<table>` with sticky header row and first column (mwg responsive-table.md), stacked per plan on phones.
- **Motion:** price change cross-fades ≤ 150 ms; nothing else. **Responsive:** the recommended plan first only if the order stays honest; comparison collapses to per-plan `<details>`.
- **Cheap when:** three equal cards with the middle one scaled 1.05 and a gradient border; "Most popular" without data; hidden fees revealed later.

### 22. FAQ
```text
+-------------------------------------+  +----------------+
| Questions          | ▸ Can I cancel? |  | Questions      |
| Still unsure?      | ▾ Do you ship…  |  | ▸ Can I cancel?|
| [Write to us]      |   t t t t t t   |  | ▾ Do you ship… |
|                    | ▸ Is it safe…   |  |   t t t t t    |
+-------------------------------------+  +----------------+
```
- **Use:** real objections from sales, support or reviews (price, time, security, cancellation, support), 5–10 items. **Not:** questions nobody asked ("Why are you the best?").
- **Technique:** `<details name="faq">` exclusive accordion (R7; mwg html.md:266); a 4/8 split with a contact prompt in the narrow column; FAQ structured data only if the answers are visible.
- **Motion:** the disclosure itself; height animation via `interpolate-size` is Chromium-only (Limited availability, mwg) and optional. **Responsive:** one column, the contact prompt after the list.
- **Cheap when:** centred accordion with chevron icons and padding cards; answers that dodge the question.

### 23. CTA band
```text
+-------------------------------------+  +----------------+
|▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|  |▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|▓ BOOK THE TASTING MENU →           ▓|  |▓ BOOK THE     ▓|
|▓ Tables open 30 days ahead.        ▓|  |▓ TASTING →    ▓|
|▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|  |▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
+-------------------------------------+  +----------------+
```
- **Use:** after proof or pricing and before the footer; the same action label as the hero (`ux/ia-navigation-conversion`). **Not:** more than 2 per page; a band that interrupts a story mid-chapter.
- **Technique:** an inverted colour band or a display-size link ("Book the tasting menu →") whose underline draws on hover; one true reassurance line (time, cost, privacy).
- **Motion:** hover and focus states only; a magnetic button is a cliché unless the brand is playful. **Responsive:** full-width button ≥ 48 px tall; safe-area padding if it docks.
- **Cheap when:** "Ready to get started?" over a purple gradient; two equal buttons.

### 24. Contact
```text
+-------------------------------------+  +----------------+
| Say hello           | Name  [     ] |  | hello@studio.co|
| hello@studio.co     | Email [     ] |  | +33 1 23 45 67 |
| +33 1 23 45 67 89   | About [     ] |  | Name  [      ] |
| Replies within 1 day| [Send]        |  | [Send]         |
+-------------------------------------+  +----------------+
```
- **Use:** lead capture or enquiries. **Not:** a form as the only route when a phone or email exists.
- **Technique:** direct details as selectable text and `tel:`/`mailto:` links; a form of ≤ 5 fields with visible labels and autocomplete (`ux/forms-and-states`); the response time stated if true.
- **Motion:** none; the success state replaces the form in place and moves focus to its message. **Responsive:** direct details first (tap to call), then the form.
- **Cheap when:** a giant map embed with no address text; a CAPTCHA before anything else.

### 25. Visit / location
```text
+-------------------------------------+  +----------------+
| ░░░░░░░░░ map ░░░░░ | Rue de l'Arc 4 |  | Rue de l'Arc 4 |
| ░░░░░░░░░░░░░░░░░░░ | Tue–Sat 18–23  |  | Open now ·  23h|
| ░░░░░ ●  ░░░░░░░░░░ | Today: 18–23 ● |  | [Directions]   |
|                     | [Directions]   |  | ░░░ map ░░░░░░ |
+-------------------------------------+  +----------------+
```
- **Use:** restaurants, hotels, shops, clinics, venues: anything with a door. **Not:** online-only businesses.
- **Technique:** `<address>` and hours as a `<table>` or `<dl>` with `<time>`; today's row highlighted; a static map image linking to a maps app, with the interactive embed loaded only on click (a facade).
- **Motion:** none. **Responsive:** address, today's hours and Directions above the map.
- **Cheap when:** the hours live only in a PDF or an image; the map embed loads third-party scripts on page load.

### 26. Footer as finale
```text
+-------------------------------------+  +----------------+
| Visit · Book · Gift cards   [Book]  |  | [Book a table] |
| Rue de l'Arc 4   Tue–Sat   Instagram|  | Rue de l'Arc 4 |
| WORDMARK AT FULL MEASURE            |  | WORDMARK       |
| © 2026 · Privacy · Legal  ↑ Top     |  | © · Privacy ↑  |
+-------------------------------------+  +----------------+
```
- **Use:** every site. The footer is the last impression and the second navigation: repeat the primary action, the sitemap groups, contact, hours, legal. Brand sites may give it 60–100 svh.
- **Technique:** `<footer>` with labelled `<nav>` groups; an oversized wordmark sized in container units to its letter count so it never overflows (about `18cqi` for 6 letters); optional reveal (R8: sticky under `<main>`) with the focus fix.
- **Motion:** the reveal or the wordmark rising once; nothing looping. **Responsive:** groups become 2 columns or `<details>`; the action first; the wordmark still fits at 320 px (WCAG 1.4.10).
- **Cheap when:** 4 equal link columns plus a copyright line as an afterthought; a row of 8 social icons; a cropped wordmark at 390.

### 27. Colour shift (seam)
```text
+-------------------------------------+  +----------------+
| paper section ......................|  | paper .........|
|~~~~~~ midline crossed: bg → ink ~~~~|  |~~~ bg → ink ~~~|
| ink section, text inverts ..........|  | ink ...........|
+-------------------------------------+  +----------------+
```
- **Use:** chapter changes (day → night, kitchen → dining room, product → pricing); ≤ 3 tones per page from the palette. **Technique:** R4: a wrapper background that transitions when a section crosses the viewport midline; every tone is a checked fg/bg contrast pair. **Motion:** 400–700 ms on `--ease-out-expo`; a hard cut under reduced motion. **Responsive:** same. **Cheap when:** a rainbow of tones; text contrast failing mid-transition; gradients between every section.

### 28. Overlap sheet (seam)
```text
+-------------------------------------+  +----------------+
| previous section ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ |  | previous ▓▓▓▓▓ |
|   ╭─────────────────────────────╮   |  | ╭────────────╮ |
|   │ next section rides up over  │   |  | │ next rides │ |
+-------------------------------------+  +----------------+
```
- **Use:** to say "this belongs to what came before": details after a hero image, a booking sheet after rooms. **Technique:** R5: negative block margin of one spacing step, a top radius, a hairline and a soft upward shadow from the page's one light direction (recipe `light-and-depth`); overlap aligned to a grid row. **Motion:** none, or the sheet rises 24–40 px over the view. **Responsive:** smaller radius and overlap. **Cheap when:** every section is a rounded sheet; random overlap depths.

### 29. Clip reveal (seam)
```text
+-------------------------------------+  +----------------+
|        ┌─────────┐                  |  |    ┌─────┐     |
|        │▓▓▓▓▓▓▓▓▓│ → opens to edges |  |    │▓▓▓▓▓│ →   |
|        └─────────┘                  |  |    └─────┘     |
+-------------------------------------+  +----------------+
```
- **Use:** the entry of a major media block or a new chapter; masks and clips read as physical where opacity fades read as default [07 §3.1]. **Technique:** recipe `clip-reveal` or R6: `clip-path: inset()` or `circle()` on the view timeline (`entry 0% cover 40%`); SVG masks and blinds for brand shapes [07 §3.1]. **Motion:** one direction for the whole page. **Responsive:** smaller insets. **Cheap when:** every image clips in; clip directions vary per block.

### 30. Pinned handoff: curtain or carried element (seam)
```text
+-------------------------------------+  +----------------+
| ▒ section A holds still (sticky)  ▒ |  | ▒ A holds    ▒ |
| ▓▓▓ section B scrolls up over it ▓▓ |  | ▓▓ B covers ▓▓ |
|   or: ◇ object stays pinned while   |  | ◇ object stays |
|   the backgrounds change behind it  |  |                |
+-------------------------------------+  +----------------+
```
- **Use:** a chapter change with weight; or one object (bottle, device, garment) carried across 2–3 sections while the context changes. Counts as a pin. **Technique:** curtain: A `position: sticky` at `top: 0` (or at its bottom edge if taller than the viewport), B above it on the z ladder (R5). Carried element: a sticky layer spanning the sections; page-to-page handoffs use recipe `view-transitions`. **Motion:** the cover itself; A may dim to brightness .7. **Responsive:** curtain fine on phones; the carried element becomes inline images. **Cheap when:** A holds focusable links that end up hidden under B (WCAG 2.4.11); several curtains in a row.

## Pacing: sequencing sections for rhythm
| Class | Patterns | Rule |
|---|---|---|
| Calm (reset) | 4 manifesto, 6 interlude, 11 marquee, 18 single quote, 23 CTA band | place one after every dense or loud section |
| Editorial (medium) | 1 split, 2 offset grid, 12 timeline, 14 case study, 15 process, 20 team, 24 contact | the default fabric of the page |
| Dense (scan) | 3 bento, 5 index, 7 collection, 16 feature tour, 17 stats, 19 logos, 21 pricing, 22 FAQ, 25 visit | never two adjacent; use `--spacing-section-tight` |
| Loud (signature) | 8 pinned horizontal, 9 stack, 10 scrolly, 13 zoom-through, 30 handoff | one after the hero, at 40–70 % of the scroll; a second only on long brand pages with an unpinned hero, ≥ 3 sections apart (≤ 2 pins in total) |

- **Alternate and peak:** dense → calm → editorial → loud → calm; two calm sections in a row only before the close. Peaks are the hero, one signature moment and a decisive close (CTA band → footer finale); a flat line is the failure (`composition-and-layout`).
- **Seams:** 2–3 treated seams, on the chapter change next to the signature, not at random.
- **Reorder by doubt:** a sceptical B2B audience gets proof (19, 17) before features; a hotel guest gets the place (6, 8) before rooms and prices; a portfolio leads with work (5 or 7), not a mission statement.

Example sequences after the hero (DEOS defaults; adapt to the brief):
| Brief | Sequence after the hero |
|---|---|
| SaaS, sceptical buyers | 19 logos (tight) → 4 manifesto → **10 scrolly walkthrough** → 3 bento of real UI → 18 one quote → 21 pricing → 23 CTA → 22 FAQ → 26 footer |
| Hotel, slow luxury | 4 manifesto → 6 interlude → **8 pinned rooms** (27 colour shift into it) → 1 split "rituals" → 18 one guest quote → 25 visit → 23 booking CTA → 26 footer |
| Studio portfolio | 5 index of work → 4 manifesto → **9 stacked case cards** → 20 team → 11 client marquee → 24 contact → 26 footer finale (R8) |
| Restaurant | 1 split "kitchen" → 5 menu index → **13 zoom-through on the signature dish** → 18 quote → 25 visit → 23 book → 26 footer |

## Recipes

### R1. Section shell with density, tone and local layering
```css
.page { overflow-x: clip; } /* not hidden: sticky keeps working */
section { padding-block: var(--spacing-section); container-type: inline-size; isolation: isolate; }
section[data-density="tight"] { padding-block: var(--spacing-section-tight); }
```

### R2. Horizontal gallery: native snap row, pinned travel as an enhancement
```html
<section class="hscroll" style="--panels: 5" aria-labelledby="rooms-h"><div class="hscroll__pin">
  <h2 id="rooms-h">Rooms and suites</h2>
  <ol class="hscroll__track" role="list"><li class="hscroll__panel">…</li></ol>
</div></section>
```
```css
.hscroll__pin   { overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; }
.hscroll__track { display: flex; gap: var(--spacing-6); inline-size: max-content; padding-inline: var(--spacing-margin); }
.hscroll__panel { inline-size: min(80vw, 56rem); scroll-snap-align: start; }
@supports ((animation-timeline: view()) and (animation-range: 0% 100%)) {
  @media (prefers-reduced-motion: no-preference) and (width >= 64rem) {
    .hscroll        { view-timeline: --hscroll block; block-size: calc(var(--panels) * 70svh); }
    .hscroll__pin   { position: sticky; top: 0; block-size: 100svh; overflow: clip;
                      container-type: inline-size; display: grid; align-content: center; }
    .hscroll__track { animation: hscroll-travel linear both; animation-timeline: --hscroll;
                      animation-range: contain 0% contain 100%; } /* after the shorthand */
  }
}
@keyframes hscroll-travel { to { translate: calc(-100% + 100cqi) 0; } }
```
Keyboard: in the pinned form, focusing a link in an off-screen panel doesn't scroll it into view. On `focusin`, compute the panel's share of the track and `scrollTo` the matching vertical offset of `.hscroll` (test in every engine; behaviour UNVERIFIED across browsers).

### R3. Sticky media + steps (works everywhere; IntersectionObserver)
```css
.scrolly { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); column-gap: var(--spacing-12); }
.scrolly__media { position: sticky; top: calc(var(--header-h, 4rem) + var(--spacing-6)); align-self: start;
                  display: grid; block-size: min(80svh, 48rem); }
.scrolly__media > * { grid-area: 1 / 1; opacity: 0; transition: opacity var(--duration-base) var(--ease-out-expo); }
.scrolly__media > [data-on] { opacity: 1; }
.scrolly__steps > li { min-block-size: 70svh; display: grid; align-content: center; }
@media (width < 64rem) {
  .scrolly { grid-template-columns: 1fr; }
  .scrolly__media { top: var(--header-h, 4rem); block-size: 40svh; z-index: var(--z-sticky); }
}
```
```js
const root = document.querySelector('.scrolly');
const media = root.querySelectorAll('.scrolly__media > [data-step]');
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting)
    media.forEach((m) => m.toggleAttribute('data-on', m.dataset.step === e.target.dataset.step));
}, { rootMargin: '-50% 0px -50% 0px' }); // a 0-px band at the viewport midline
root.querySelectorAll('.scrolly__steps > li[data-step]').forEach((li) => io.observe(li));
```
Mark the first media `data-on` in the HTML so the static state is complete without JS.

### R4. Colour shift between chapters
```css
.chapters { background: var(--tone-bg, var(--color-surface-page)); color: var(--tone-fg, var(--color-text-primary));
            transition: background-color var(--duration-slow) var(--ease-out-expo), color var(--duration-slow) var(--ease-out-expo); }
.chapters[data-tone="ink"] { --tone-bg: var(--color-ink-900); --tone-fg: var(--color-paper-50); }
@media (prefers-reduced-motion: reduce) { .chapters { transition: none; } }
```
```js
const wrap = document.querySelector('.chapters');
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) wrap.dataset.tone = e.target.dataset.tone ?? 'paper';
}), { rootMargin: '-50% 0px -50% 0px' });
wrap.querySelectorAll('section[data-tone]').forEach((s) => io.observe(s));
```
Sections inside `.chapters` keep transparent backgrounds. Without JS the page stays in the default tone, so check that each section also reads on it.

### R5. Overlap sheet and curtain
```css
.curtain { position: sticky; top: 0; z-index: 0; } /* block-size ≤ 100svh; taller: top = 100svh − its height (ResizeObserver) */
.sheet   { position: relative; z-index: 1; margin-block-start: calc(-1 * var(--spacing-16));
           border-radius: var(--radius-sheet) var(--radius-sheet) 0 0; background: var(--color-surface-raised);
           box-shadow: 0 -1px 0 var(--color-line), var(--shadow-sheet); }
```

### R6. Clip reveal on the view timeline
```css
@supports ((animation-timeline: view()) and (animation-range: 0% 100%)) {
  @media (prefers-reduced-motion: no-preference) {
    .clip-reveal { animation: clip-open linear both; animation-timeline: view(); animation-range: entry 0% cover 40%; }
  }
}
@keyframes clip-open { from { clip-path: inset(14% 10% round var(--radius-md)); } to { clip-path: inset(0 round 0); } }
```
Animate one large clip per viewport and check the trace (`engineering/performance`): `clip-path` animation may not run on the compositor in every engine (UNVERIFIED).

### R7. Exclusive FAQ accordion
```html
<details name="faq"><summary>Can I cancel any time?</summary><p>Yes. Cancel from Settings; you keep access until the period ends.</p></details>
<details name="faq"><summary>Do you ship outside the EU?</summary><p>…</p></details>
```
Browsers without the `name` attribute let several open at once, which is harmless (support date UNVERIFIED; recommended by mwg html.md:266).

### R8. Footer reveal with the focus fix
```css
main         { position: relative; z-index: 1; background: var(--color-surface-page); }
.site-footer { position: sticky; bottom: 0; z-index: 0; } /* only if the footer fits in 100svh */
```
```js
// The footer sits inside the viewport under <main>, so the browser won't scroll to a focused footer link.
document.querySelector('.site-footer').addEventListener('focusin', () =>
  window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
```

## Failure modes → fixes
| Failure | Seen as | Fix |
|---|---|---|
| Template order | intro → features → proof → pricing → FAQ, unchanged | reorder by the audience's biggest doubt; replace one block with an index, scrolly or case study |
| Card-grid monotony | `repetitive-grid` tell; three equal cards per section | index list (5), process rail (15), bento with real artefacts (3), or one feature at display size |
| Effect stacking | two pins adjacent; every section animates; every seam rounded, coloured or clipped | the pacing table: one signature, calm neighbours, one entrance style, 2–3 treated seams |
| Hollow bento | large tiles with an icon and two lines | fill with real UI or data, or convert to a list |
| Broken sticky | pin or stack doesn't stick | remove `overflow: hidden` up the tree; `overflow-x: clip` on the page |
| Trapped or empty pin | long travel with nothing changing; can't tab out | pin length = content (≈ 70 svh per panel); R2 focus handler; native fallback |
| Hidden focus | footer or curtain links focused under another layer | R8 focus handler, or no links in covered layers (WCAG 2.4.11) |
| Fake proof | round numbers, avatar testimonials, non-client logos | sourced numbers, named permitted quotes, or a `[PLACEHOLDER: …]` |
| Marquee filler | several marquees, no pause button | one band with real names, a pause control, static under reduced motion |
| Afterthought footer | 4 link columns and a copyright line | footer finale (26): action, sitemap, contact, wordmark |

## Critic checks
- [composition] In the full-page capture, no two adjacent sections share both column structure and alignment; name the pattern number of each section.
- [composition] The page has one signature section (two only on long brand pages with an unpinned hero, ≥ 3 sections apart; ≤ 2 pins in total), and the sections on either side of it are calm or editorial.
- [originality] No section is three or more identical cards with icon, title and two lines, unless the critic records why that is right here.
- [message_ia] Each section's heading answers a question the audience has; the section order matches the doubt order in the brief.
- [conversion] Testimonials, stats and logos are real and sourced (discovery record) or absent; the closing CTA repeats the hero's action label.
- [interaction] Every pinned or horizontal section can be passed with the keyboard alone, and every link inside it receives visible focus on screen.
- [accessibility] Auto-moving content (marquee, auto-advancing tabs, video) has a visible pause control; with reduced motion emulated, all sections show their complete static state.
- [accessibility] No focused element is hidden under a sticky, curtain or footer-reveal layer (WCAG 2.4.11).
- [responsive] At 390, pinned horizontal sections are native swipe rows, scrolly media is a band or inline, and nothing overflows horizontally at 320 (WCAG 1.4.10).
- [performance] Each scroll-driven effect is behind an `@supports` guard, animates transform, opacity or one clip-path, and the trace shows no long frames while scrolling through it.
- [semantics] Lists of items are `<ol>`/`<ul>`, quotes are `<figure>/<blockquote>`, pricing comparisons are `<table>`, the FAQ is `<details>`, the footer is `<footer>` with labelled `<nav>`.
