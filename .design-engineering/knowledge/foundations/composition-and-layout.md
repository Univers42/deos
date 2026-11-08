---
title: Composition and Layout (hierarchy, grids, balance, pacing, depth, cropping)
id: foundations/composition-and-layout
load_when: page or section layout, hero composition, grid choice, "make it less templated", asymmetric or editorial layouts, bento, overlap or breaking the grid, section sequencing and pacing, cropping and art-directed images, reviewing composition in captures
rubric: [composition, art_direction, originality, responsive, readability, imagery]
sources: [.design-engineering/research/06-premium-techniques.md (§5.1–5.2 z-depth and overlap, §7 pacing table, keys L1 L2 Q1–Q3), .design-engineering/research/02-design-harness-and-review.md:130 ("Do Not Build": no balance or symmetry score), .design-engineering/scripts/checks/inpage.ts:272-290 (template tells), ARCHITECTURE.md §9 (composition = 7 of the 35 visual points), modern-web-guidance guides/css/css-layout.md (grid, subgrid, grid lanes; Apache-2.0), /tmp/deos-research/skills/skills/frontend-design/SKILL.md:59 (Anthropic, Apache-2.0; short quote attributed), /tmp/deos-research/ux-ui-agent-skills/taste/design-taste.md "Variance Mandate" and "Spatial Rhythm" (MIT, © 2026 Thientan Soparat; ideas adapted), knowledge/foundations/spacing-and-rhythm.md, knowledge/foundations/art-mathematics.md]
---
# Composition and Layout

## Why it matters
Layout and composition is worth 7 of the 35 critic-scored visual points (ARCHITECTURE.md §9), and composition is where most template tells live: everything centred, three identical cards, every section the same height and the same fade-up. DEOS already flags three of these from the DOM, as signals for the critic rather than verdicts: `centered-everything` (≥ 70 % of headings and paragraphs centred on desktop, `inpage.ts:274`), `repetitive-grid` (≥ 6 same-tag siblings whose areas vary by ≤ 18 %, `inpage.ts:290`) and `weak-scale-contrast` (largest heading < 2.5× body on desktop, `inpage.ts:272`). Everything else in this file is judged from screenshots: a focal point, a grid you can feel, and pacing across the scroll.

## Principles
1. **One focal point per fold.** Every 1440×900 and 390×844 fold has one element that wins on size, contrast or isolation, and the rest support it. Anthropic's frontend-design skill puts it as "Spend your boldness in one place" (SKILL.md:59).
2. **Hierarchy has three levels per fold:** primary (the focal element), secondary (the headline or claim that supports it), and tertiary (meta, captions, navigation). A fourth level that competes is noise.
3. **Hierarchy comes from scale contrast first,** then weight, then colour, then position. Two elements of similar size never fight for attention; let one win by 2× or more.
4. **The grid is what makes a break readable.** A deliberate break only reads as deliberate against a disciplined grid. Break once per section, by a whole column or all the way to the viewport edge.
5. **Proximity carries meaning.** Space inside a group is smaller than space between groups, and section padding is the largest space of all. Never invert this (see `foundations/spacing-and-rhythm`).
6. **Whitespace is a budget.** Luxury spends it, information products ration it. Whitespace placed asymmetrically to frame the focal point is active. The same padding on every side of every block is passive, and passive whitespace reads as a template.
7. **Balance or tension is a brand choice,** not a quality level. Symmetry reads as calm, formal and institutional. Asymmetry reads as energetic, editorial and authored. Pick one dominant mode per site; the brief's own words win.
8. **Vary composition, keep the vocabulary.** Adjacent sections change their layout archetype but keep the same tokens, type scale and materials (adapted from the taste docs, "Block Coherence").

## Decisions & defaults

### Hierarchy and scale contrast
| Brand register | Display ÷ body | Example at 16–18 px body | Notes |
|---|---|---|---|
| Product, SaaS, docs | 2.5–4× | 48–64 px H1 | DEOS warns below 2.5× (`inpage.ts:272`; `tokens.ts:148` warns on token span) |
| Editorial, studio, hospitality | 4–7× | 72–112 px | needs `text-wrap: balance` and tight leading (1.0–1.1) |
| Poster, fashion, luxury hero | 7–12× | 120–200 px, often one word | the type is the image; check the 390 crop |
These are DEOS defaults (DERIVED from the research/06 §7 "size jumps of 3× or more" row), not measured optima. Hierarchy test: blur the fold (recipe 7). The first shape you can still read must be the intended focal point. If two shapes tie, demote one by size or by contrast.

### Grid systems: pick one per site, record it in DESIGN_SYSTEM.md
| System | Structure | Choose when | Defaults |
|---|---|---|---|
| 12-column | 12 equal tracks; spans of 12/6/4/3 | product, SaaS, multi-template sites | gutter 24 px desktop, 16 px mobile; outer margin `clamp(1rem, 5vw, 5rem)`; content max 1200–1360 px (`ux/responsive`) |
| Editorial asymmetric | uneven named tracks such as 2fr/7fr/3fr, 5/7, 4/8; a narrow margin column for metadata | magazines, studios, architecture, culture, luxury | text column 60–75 ch; images span text plus margin, or bleed |
| Modular | columns × rows of equal modules; tiles span whole modules | bento, catalogues, portfolios, feature overviews | rows are equal (`grid-auto-rows`); no dead cells; tiles vary in size in 1×1 / 2×1 / 2×2 steps |
| Baseline | a vertical unit equal to the body line height; every vertical space is a multiple of it | type-led editorial, long reads | 24 px or 28 px unit; see `foundations/spacing-and-rhythm` |
| Manuscript | one measured column; media breaks out to wide or full | essays, case studies, menus | 60–75 ch column; break-outs at 2 widths only |
| Hierarchical | placement by content weight, not by columns; 2–3 strong alignment axes | posters, heroes, launches | name the axes; everything snaps to one of them |
Decision rule: the brief's register picks the system (calm and institutional → 12-column or manuscript; authored and editorial → asymmetric; catalogue → modular). Never mix more than two systems on a page: for example, a hierarchical hero over a 12-column body.

### Breaking the grid deliberately
- Break by **at least one full column**, or bleed to the viewport edge. A 10–40 px misalignment reads as a bug.
- The breaking element is the section's focal point. If it isn't, it shouldn't break.
- One edge breaks, and the other edge still lands on a grid line (`grid-column: content-start / full-end`).
- Overlaps align to grid lines on both axes. "Overlaps that look accidental, i.e. not aligned to the grid" is the cheap tell (research/06 §5.2). The bar is "a confident grid that breaks at exactly the right moments" (research/06 §5.2, quoting [Q1]).
- At most one break per section, and no more than every other section. Check that it still reads as intended at 390 px.

### Alignment and proximity
- **Few axes:** a fold reads as designed when its left edges share 2–4 vertical axes. Every extra axis needs a reason. This is a critic heuristic; DEOS doesn't measure it.
- **Proximity ratio:** the gap between groups is at least 2× the gap inside a group (for example a 12 px label-to-title gap and a 32 px gap between groups). Below about 1.5× the groups merge visually. This is a DEOS default.
- **Centring:** valid for short statements, symmetric brands, single CTAs and closing sections. Centred body paragraphs longer than 3 lines are a readability failure, and centring everything is a tell (`inpage.ts:274`).
- **Optical before metric:** play icons, round shapes, quotes and display-size side bearings need nudging (see `foundations/spacing-and-rhythm`, "Optical adjustments").

### Whitespace, balance and tension
| Mode | Looks like | Fits | Risk |
|---|---|---|---|
| Symmetric, centred axis | centred hero, mirrored columns | maisons, hotels, institutions, ceremonies | static and template-like when the content isn't strong |
| Asymmetric balance | a large mass offset by a small, high-contrast counterweight | editorial, studios, premium product | arbitrary when it isn't anchored to grid lines |
| Tension | elements near or across the edge, tight crops, overlap, extreme scale gaps | fashion, music, launches, creative tech | fatiguing if every section does it |
Whitespace budget per fold (DEOS defaults): airy register ≤ 5 distinct elements per fold, editorial 5–9, compact 9 or more but grouped into ≤ 4 visible groups. Balance is a **critic judgement backed by a screenshot**. DEOS deliberately builds no symmetry or centre-of-mass score (research/02:130, "Do Not Build"; `foundations/art-mathematics`).

### Rhythm and pacing across sections
- Write a **pacing map** in PAGE_SPECIFICATIONS.md before building: one row per section with its archetype, density (1 airy, 2 editorial, 3 compact), intensity (quiet or loud), approximate height in viewports, and its motion.
- **Alternate density.** Dense sections sit between sparse ones, and two dense sections never sit side by side. A sudden dense block after airy bands reads as bolted on, unless a full-width band marks the change.
- **No two adjacent sections share both column structure and alignment** (taste docs, "Variance Mandate"). Section archetypes to rotate through: full-bleed statement, asymmetric split (7/5, 8/4), modular or bento, editorial stack, offset or overlap, full-width band (colour, media or marquee), and index or list.
- **The intensity curve** has peaks: a loud hero, one signature moment around 40–70 % of the page, and a decisive close. A flat line (all loud or all quiet) is the failure. Equal section heights and identical entrances are the pacing tell (research/06 §7). The post-edit lint flags 3 or more `opacity: 0` + translate entrances in one file (`fade-up-everywhere`, `scripts/lib/lint.ts:62`).
- Section heights vary. In a page of 6 or more sections, no more than 2 consecutive sections should sit within ±10 % of each other's height (DEOS default; read it from the full-page capture).

Example pacing map (restaurant, editorial register):
| # | Section | Archetype | Density | Intensity | Height | Motion |
|---|---|---|---|---|---|---|
| 1 | Hero | full-bleed photo, hierarchical type | 1 | loud | 1.0 svh | one load sequence |
| 2 | Kitchen story | editorial asymmetric 2/7/3 | 2 | quiet | 1.2 vh | none |
| 3 | Menu index | index or list | 3 | quiet | 1.5 vh | hover only |
| 4 | Signature dish | overlap, cut-out over plate | 1 | loud | 1.0 vh | sticky-stack or layered-parallax |
| 5 | Visit | 8/4 split, map + hours | 2 | quiet | 0.8 vh | none |

### Z-depth and layering
- Three planes at most: atmosphere (background texture or gradient), content, and one foreground element (a cut-out, an overlapping card, sticky UI).
- One ladder couples z-index, shadow, surface lightness and blur (research/06 §5.1). Tokens by role: `--z-base`, `--z-raised`, `--z-overlay`, `--z-modal`, `--z-toast`. Never write a raw `z-index: 9999`; the post-edit lint flags 3-digit z-indexes that bypass `var(--z-…)` (`z-index-magic`, `scripts/lib/lint.ts:54`).
- Wrap each overlapping section in `isolation: isolate` so its z-index stays local.
- Shadows on layered elements share one light direction (`foundations/art-mathematics`, "Light"; recipe `light-and-depth`).

### Cropping and art direction of images
- **Tight crops** (a face, a texture, a gesture) give intimacy and energy. **Wide crops** give context and calm. Alternate them along the page as you alternate density.
- **Bleed** an image off one edge to suggest continuation. Pair it with a hard grid edge on the other side.
- Never trust the default centre crop of `object-fit: cover`. Set the focal point per image (`object-position`) and per breakpoint (`<picture>` with its own mobile crop). The subject must survive both 1440×900 and 390×844.
- Photographic convention: avoid crops that cut at a joint (wrist, knee, neck) or that put the horizon through a head. Crop the subject so it reads intentional, with room in the direction of gaze or motion.

## Recipes

### 1. Page grid with named lines: content, full bleed and one-sided break-outs
```css
.page {
  --margin: clamp(1rem, 5vw, 5rem);
  --max: 85rem; /* 1360px */
  display: grid;
  grid-template-columns:
    [full-start] minmax(var(--margin), 1fr)
    [content-start] min(100% - 2 * var(--margin), var(--max))
    [content-end] minmax(var(--margin), 1fr) [full-end];
}
.page > *        { grid-column: content; }
.page > .bleed   { grid-column: full; }
.page > .break-r { grid-column: content-start / full-end; } /* one edge on the grid, one bleeding */
.grid-12 {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr)); /* minmax(0,…) stops long words blowing tracks */
  column-gap: var(--spacing-4);
}
@media (width >= 64rem) { .grid-12 { column-gap: var(--spacing-6); } }
```

### 2. Editorial asymmetric layout with named areas (mobile first)
```css
.story {
  display: grid;
  gap: var(--spacing-6);
  grid-template-areas: "title" "meta" "body" "media" "aside";
}
@media (width >= 64rem) {
  .story {
    grid-template-columns: minmax(8rem, 2fr) minmax(0, 7fr) minmax(0, 3fr); /* 12 parts, uneven on purpose */
    grid-template-areas:
      "meta   title  ."
      "meta   body   aside"
      "media  media  media";
    column-gap: var(--spacing-8);
  }
}
.story__title { grid-area: title; } .story__meta  { grid-area: meta; }
.story__body  { grid-area: body; max-inline-size: 68ch; }
.story__media { grid-area: media; } .story__aside { grid-area: aside; align-self: end; }
```
Keep DOM order equal to reading order; `grid-template-areas` changes only the visual placement.

### 3. Subgrid so card internals line up across siblings
Subgrid is Baseline Widely available since 2023-09-15 (modern-web-guidance css-layout.md:90).
```css
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr)); gap: var(--spacing-6); }
.card  {
  display: grid;
  grid-row: span 3;
  grid-template-rows: auto 1fr auto; /* same-cascade fallback */
  grid-template-rows: subgrid;       /* title / body / CTA align across the row */
}
```
Use subgrid on one axis only when the child count varies (css-layout.md "Do not").

### 4. Overlap through grid placement (no negative margins, aligned to lines)
```css
.overlap {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  grid-template-rows: auto var(--spacing-16) auto;
  isolation: isolate;
}
.overlap__media { grid-column: 1 / -1; grid-row: 1 / 3; }
.overlap__card  { grid-column: 2 / -2; grid-row: 2 / 4; z-index: 1; }
@media (width >= 64rem) {
  .overlap__media { grid-column: 1 / 9; }
  .overlap__card  { grid-column: 7 / 13; } /* overlaps columns 7–8 and the middle row exactly */
}
```

### 5. Modular bento with no dead cells
```css
.bento { display: grid; gap: var(--spacing-3); grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: minmax(12rem, auto); }
.bento > .lg { grid-column: span 2; grid-row: span 2; }
.bento > .w  { grid-column: span 2; }
/* Plan the tiles so the spans fill 4 columns exactly. Don't use grid-auto-flow: dense on
   interactive content: it reorders tiles visually and breaks keyboard tab order (css-layout.md). */
```
Native masonry ("grid lanes") has Limited availability (Safari 26.4 only, css-layout.md:289-290). Don't depend on it.

### 6. Art-directed crop per breakpoint
```html
<picture>
  <source media="(width >= 48rem)" srcset="/img/chef-wide.avif" width="1600" height="900">
  <img src="/img/chef-tall.avif" width="900" height="1200" alt="Chef plating the langoustine course"
       style="object-fit: cover; object-position: var(--focus-x, 50%) var(--focus-y, 35%)">
</picture>
```

### 7. Squint test for the critic (run from the repo root; sharp is a DEOS devDependency, package.json; tested 2026-11-08)
```bash
node --input-type=module -e "import sharp from 'sharp'; await sharp(process.argv[1]).blur(12).toFile(process.argv[2]);" \
  sites/<site>/design/runs/<run>/desktop/fold-01.png /tmp/fold-01-blur.png
```
Look at the blurred fold. The first readable mass should be the intended focal point, and the 2–3 masses after it should follow the intended reading order.

## Failure modes → fixes
| Failure | Seen as | Fix |
|---|---|---|
| No focal point | blurred fold shows 3 or more equal masses | enlarge one element 2× or more, or drop the competing element's contrast; cut elements to the fold budget |
| Everything centred | `centered-everything` tell; one axis down the middle | left-align body copy; move to an asymmetric split; keep centring for one statement section |
| Identical card row | `repetitive-grid` tell | vary the spans (bento), make one card the feature, or turn the list into an index |
| Accidental-looking break | element 1–40 px off the grid | snap it to a line, or break by a full column or to the edge |
| Flat pacing | equal section heights, same layout repeated, the same entrance everywhere | write the pacing map; alternate density; one signature section |
| Passive whitespace | equal padding on every side of every block | concentrate whitespace on one side of the focal point; tighten groups to a 2:1 proximity ratio |
| Depth soup | 4 or more planes, mixed shadow directions, z-index 9999 | 3 planes at most; a z ladder in tokens; one light direction |
| Mobile collapse | the desktop asymmetry is just stacked, and the hero image is cropped through the subject | re-compose for 390 (`ux/responsive`); give the image its own mobile crop; keep one oversized element per fold |
| Grid mixing | 3 or more grid systems on one page; gutters differ between sections | one system plus at most one hero exception; one gutter token |

## Critic checks
- [composition] At 1440 and at 390, the blurred fold (recipe 7) shows exactly one dominant mass, and it is the element the art direction names as the focal point.
- [composition] Every grid break visible in the captures lands on a grid line or the viewport edge, and none is off by less than one column.
- [composition] No two adjacent sections in the full-page capture share both column structure and alignment.
- [composition] Inside each section, the gaps between groups are visibly at least 2× the gaps inside groups. Name one offending section if not.
- [art_direction] The balance mode (symmetric, asymmetric or tension) matches the brief's register and holds across the page. Cite the brief line and one screenshot.
- [originality] No `repetitive-grid` or `centered-everything` tell, or the critic notes why the pattern is deliberate here.
- [readability] Centred text blocks run to 3 lines or fewer. Body columns stay within 60–75 ch; DEOS flags lines over 95 characters (`inpage.ts:132`).
- [imagery] At 1440 and at 390, no image crop cuts through the subject's face or through the product.
- [responsive] The 390 captures show a re-composed layout (re-ordered, re-cropped or re-scaled), not just the desktop columns stacked.
- [composition] Overlapping elements share one shadow direction, and nothing in them overlaps text in a way that hurts its contrast.
