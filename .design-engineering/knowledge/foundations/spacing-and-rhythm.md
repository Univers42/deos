---
title: Spacing and Rhythm (base units, scales, vertical rhythm, density profiles, optical adjustments)
id: foundations/spacing-and-rhythm
load_when: creating spacing tokens, section padding, component padding and gaps, vertical rhythm or baseline, density ("airy", "editorial", "compact", "too cramped", "too empty"), optical alignment, reviewing the spacing census
rubric: [composition, token_adherence, readability, responsive, typography, accessibility]
sources: [.design-engineering/scripts/lib/tokens.ts:150-153 (2px-grid warning), .design-engineering/scripts/checks/inpage.ts:100-109 (tap targets), :232-233 and :300-301 (spacing census), :243-256 (token adherence covers colours and radii only), .design-engineering/research/02-design-harness-and-review.md:174 (2-value scale lesson), knowledge/engineering/design-tokens.md:86 (default spacing steps), knowledge/ux/responsive.md (section rhythm per viewport), modern-web-guidance guides/visual-design/precise-text-alignment.md (text-box; Apache-2.0), /tmp/deos-research/ux-ui-agent-skills/taste/design-taste.md "Spatial Rhythm" (MIT, © 2026 Thientan Soparat; ideas adapted), https://utopia.fyi/ (fluid space pairs idea, research/06 [Q6], SNIPPET)]
---
# Spacing and Rhythm

## Why it matters
Spacing sends the strongest silent signal of quality. Cramped sections read as cheap, padding that is the same everywhere reads as a template, and values that drift (13, 18, 22, 27 px) read as hand-tweaked. DEOS measures this: the in-page audit tallies every rendered padding, margin and gap at each viewport (`inpage.ts:232-233`) and reports the 20 most used values plus a distinct-value count (`census.spacing`, `census.unique.spacing`, `inpage.ts:300-301`). The token check warns on spacing tokens that fall off a 2 px grid (`tokens.ts:152`). There is **no spacing adherence ratio yet**: adherence is computed only for colours and radii (`inpage.ts:243-256`), so the critic compares the census against the scale by hand.

## Principles
1. **One base unit, one scale, chosen rather than computed.** Add a step only when the design uses it (`engineering/design-tokens`, line 86).
2. **Outer > inner, always.** Section padding > the gap between groups > the gap between items > component padding. An inversion (a card padded more than the gap around it) breaks the grouping (adapted from the taste docs, "Spatial Rhythm").
3. **Proximity is meaning.** A heading sits closer to the text it introduces than to the text above it. A label sits closer to its field than to the next label.
4. **Rhythm, not lock.** Vertical spaces are multiples of the rhythm unit (the body line height or half of it). Don't force every glyph onto a strict baseline grid: images, UI controls and mixed fonts break it, and the effort shows nowhere.
5. **Density is a brand decision.** Pick one profile (airy, editorial or compact) for the site, and allow one step tighter for sections that are dense on purpose. Never set ad-hoc values per section.
6. **Optical beats metric** when they disagree: the eye judges ink, not boxes.
7. **The same relationship always gets the same token.** Label-to-field, icon-to-text and title-to-meta gaps are each one token across every component.

## Decisions & defaults

### Base unit
| Unit | Choose when | Notes |
|---|---|---|
| 4 px | product UI, dashboards, compact sites, component internals | finest control; the DEOS default scale steps are 4 px multiples (`engineering/design-tokens`) |
| 8 px with 4 px half-steps | most marketing sites | layout spaces in 8s, component internals may use 4 and 12 |
| Rhythm unit = body line height (24 or 28 px) | type-led editorial, long reads | layout spaces are multiples of the unit; component internals use half or quarter units |
Engine floor: any spacing token that is odd in px warns (`tokens.ts:152`). `clamp()` tokens are skipped by that check (`tokens.ts:151`).

### Scale
- DEOS default steps (`--spacing-N` = N × 0.25 rem): `1 2 3 4 6 8 12 16 24` → 4, 8, 12, 16, 24, 32, 48, 64, 96 px. Add `32` (128 px) and `40` (160 px) only for static airy layouts. The scale roughly doubles every two steps, so adjacent steps stay distinguishable.
- Alternatives: a pure ×2 scale (4, 8, 16, 32, 64, 128) for minimal, stark systems; avoid ×1.5 (it reaches 27 px and 40.5 px, which are off the 2 px grid).
- Size: about 8–12 steps. Too small a scale fails in practice: design-harness documents that a 2-value scale leaves 79–91 % of real values off-scale (research/02:174).
- Semantic tokens on top: `--spacing-section`, `--spacing-section-tight`, `--spacing-gutter`, `--spacing-margin`, `--spacing-stack`. Components use these or numbered steps, never raw px.

### Section padding by density profile
DEOS defaults (DERIVED: linear interpolation from 390 to 1440 px, both ends on the scale):
| Profile | Registers | Section padding-block 390 → 1440 | Token value | Group gap (mobile / desktop) | Item gap | Heading → body |
|---|---|---|---|---|---|---|
| Airy | luxury, hospitality, fashion, architecture | 96 → 224 px | `clamp(6rem, 3.03rem + 12.19vw, 14rem)` | 48 / 96 px | 16–24 px | 24–32 px |
| Editorial | studios, culture, premium product, restaurants | 72 → 144 px | `clamp(4.5rem, 2.83rem + 6.86vw, 9rem)` | 32 / 64 px | 12–16 px | 16–24 px |
| Compact | SaaS, docs, dashboards, e-commerce listings | 48 → 96 px | `clamp(3rem, 1.886rem + 4.571vw, 6rem)` | 24 / 48 px | 8–12 px | 12–16 px |
- Ratio rule: section padding ≥ 2× the largest group gap inside it, and group gap ≥ 2× item gap, at every viewport. The table satisfies both ratios at both ends.
- `--spacing-section-tight` is the next profile down. Use it for an index, a list or a dense band within the pacing map (`foundations/composition-and-layout`).
- Don't keep desktop paddings on phones (`ux/responsive`). Don't let full-height sections (`100svh`) carry section padding on top of their height.
- Elements per fold, by profile: airy ≤ 5, editorial 5–9, compact grouped into ≤ 4 visible groups.

### Vertical rhythm
- **Rhythm unit = body font-size × line-height, resolved to an even px value:** 16 × 1.5 = 24; for an 18 px body, use `line-height: calc(28 / 18)` (28 px) rather than 1.5 (27 px, odd).
- **Line heights:** body 1.5–1.65; long-read serif 1.6–1.75; UI labels 1.2–1.3; display 0.95–1.15 (tight, so multi-line headlines hold together).
- **Headings:** space above ≥ 2× space below (for example 48–64 px above an h2 and 16–24 px below it), so each heading belongs to its section.
- **Paragraph spacing** = one rhythm unit, or 1 em for prose. Never both a first-line indent and paragraph spacing.
- **Margins in `lh`/`rlh` units** keep spacing on the rhythm automatically (`margin-block: 1rlh`). Browser support for `lh`/`rlh` is UNVERIFIED this session, so give a rem fallback (recipe 4).

### Component internals
| Component | Size steps | Internals (DEOS defaults) |
|---|---|---|
| Button | sm 36 / md 44 / lg 52 px tall | padding-inline ≈ 2–2.5× padding-block (md: 12 / 24 px with a 20 px line); icon gap `--spacing-2` |
| Input / select | the same heights as buttons | padding-inline 12–16 px; label → field `--spacing-2`; field → helper `--spacing-1`; field → next label `--spacing-6` |
| Card | — | padding 24 (compact), 32 (editorial), 40–48 px (airy); title → meta `--spacing-2`; block gap `--spacing-4` |
| Chip / tag | 24–28 px | padding-inline 8–12 px; trim the text box (recipe 5) |
| Nav bar | 64–80 px desktop, 56–64 px mobile | item gap 24–40 px; must not grow on scroll-up |
- Touch targets: DEOS fails targets smaller than 24 px and counts targets under 44 px as advisory (`inpage.ts:108-109`). Aim for 44 px on anything touched often.
- **Concentric radii:** inner radius = outer radius − padding, with a minimum of 0. A 24 px card with 16 px padding gets an 8 px radius on the image inside it.

### Optical adjustments (apply them, then check by eye in the capture)
- **Text box trim:** `text-box: trim-both cap alphabetic` makes padding hug the glyphs in buttons, badges and headings next to images. It has Limited availability: Chrome 133, Edge 133 and Safari 18.2, but not Firefox (precise-text-alignment.md:90-92). Firefox keeps the half-leading, so use `line-height: 1–1.25` on these elements to keep the fallback close.
- **Play triangles and arrows:** a right-pointing triangle's centroid sits 1/3 of its width from its base, so centring the box looks off. Shift it toward the point by up to 1/6 of its width (DERIVED from that geometry) and judge between 1/10 and 1/6 by eye.
- **Round versus square:** a circle at the same nominal size as a square looks smaller. Use an icon set drawn on a keyline grid (it already compensates), and don't scale individual icons by hand.
- **Display side bearings:** large headings appear indented relative to body text below them. Pull them left with `margin-inline-start: -0.02em` to `-0.05em`, measured per font and size.
- **Hanging punctuation:** opening quotes and bullets hang outside the text edge. Use `text-indent: -0.4em` on pull quotes (tune it per font); `hanging-punctuation` is Safari-only (UNVERIFIED this session).
- **Optical centre:** content centred in a box often looks low, so designers nudge it up a few px. This is a convention; it is UNVERIFIED as a measured perceptual effect.
- **Icon + label:** align the icon to the label's cap height, not to the line box. Use an icon size of 1–1.25 em and a gap of 0.4–0.5 em.

## Recipes

### 1. Spacing tokens (DTCG, read by `deos tokens build`)
```json
{
  "spacing": {
    "$type": "dimension",
    "1": { "$value": "0.25rem" }, "2": { "$value": "0.5rem" }, "3": { "$value": "0.75rem" },
    "4": { "$value": "1rem" },    "6": { "$value": "1.5rem" }, "8": { "$value": "2rem" },
    "12": { "$value": "3rem" },   "16": { "$value": "4rem" },  "24": { "$value": "6rem" },
    "section":       { "$value": "clamp(4.5rem, 2.83rem + 6.86vw, 9rem)", "$description": "editorial profile, 72→144px" },
    "section-tight": { "$value": "clamp(3rem, 1.886rem + 4.571vw, 6rem)", "$description": "compact, for index and list bands" },
    "margin":        { "$value": "clamp(1rem, 5vw, 5rem)" }
  }
}
```
These emit `--spacing-4`, `--spacing-section`, `--spacing-margin` and so on (`cssVarName`, `tokens.ts`).

### 2. Fluid space between two viewports (the Utopia-style pair)
```text
slope     = (max − min) / (vwMax − vwMin)              e.g. (96 − 48) / (1440 − 390) = 0.045714
intercept = min − slope × vwMin                        e.g. 48 − 0.045714 × 390 = 30.17px = 1.886rem
token     = clamp(min, intercept + slope×100 vw, max)  → clamp(3rem, 1.886rem + 4.571vw, 6rem)
```
Check both ends: at 390 px it gives 30.17 + 17.83 = 48 px, and at 1440 px 30.17 + 65.83 = 96 px.

### 3. Section padding and flow spacing
```css
section { padding-block: var(--spacing-section); }
section[data-density="tight"] { padding-block: var(--spacing-section-tight); }

.flow > * + * { margin-block-start: var(--flow-space, var(--spacing-4)); }
.flow > :is(h2, h3) { --flow-space: var(--spacing-12); }        /* more space above a heading … */
.flow > :is(h2, h3) + * { --flow-space: var(--spacing-4); }     /* … less below it */
h1, h2, h3, p, ul, ol, figure { margin: 0; }                   /* kill UA margins that pollute the census */
```

### 4. Rhythm in line-height units, with a fallback
```css
:root { font-size: 100%; line-height: 1.5; }            /* 24px rhythm unit */
.prose > * + * { margin-block-start: 1.5rem; }           /* fallback */
@supports (margin-block-start: 1rlh) {
  .prose > * + * { margin-block-start: 1rlh; }
  .prose > h2 { margin-block-start: 2rlh; }
}
```

### 5. Button and badge with trimmed text
```css
.button {
  display: inline-flex; align-items: center; gap: var(--spacing-2);
  min-block-size: 2.75rem;                 /* 44px */
  padding: var(--spacing-3) var(--spacing-6);
  line-height: 1.25;
}
@supports (text-box: trim-both cap alphabetic) {
  .badge { text-box: trim-both cap alphabetic; padding: var(--spacing-2) var(--spacing-3); }
}
```

### 6. Concentric radius
```css
.card { --pad: var(--spacing-4); --r: var(--radius-md); padding: var(--pad); border-radius: var(--r); }
.card > img { border-radius: max(0px, calc(var(--r) - var(--pad))); }
```

## Failure modes → fixes
| Failure | Seen as | Fix |
|---|---|---|
| Hand-tweaked values | the census shows 13, 18, 22, 27 px; `census.unique.spacing` is far above the token count | snap every value to the scale; make semantic tokens for repeated needs |
| Inverted grouping | card padding larger than the gap between cards; the heading closer to the previous section | apply outer > inner; space above a heading ≥ 2× space below it |
| Uniform padding | every section has identical padding and the same height | density profile plus `section-tight` for the dense bands; vary content height, not just padding |
| Desktop padding on mobile | 160 px or more of section padding at 390 | fluid `clamp()` tokens from recipe 2 |
| Cramped hero | headline, sub, CTA and badge stacked with 8–12 px gaps | heading → body gap from the profile; a CTA group gap ≥ 2× item gap |
| UA margin noise | 16 px, 21.44 px or 0.67 em values in the census | reset margins and use flow spacing |
| Off-centre glyphs | play icon looks left-shifted; button text sits high | optical shifts; text-box trim with a line-height fallback |
| Mismatched nested corners | image radius equals card radius inside padding | concentric radius |
| Odd rhythm unit | 18 px × 1.5 = 27 px rhythm, so every multiple is odd | `line-height: calc(28 / 18)` |

## Critic checks
- [token_adherence] Every value in the census top 20 (`census.spacing`, `inpage.ts:300`) at 1440 and 390 is within ±1 px of a spacing token, a known `clamp()` resolution, or 0. List the strays with their counts.
- [token_adherence] `deos tokens check` reports no spacing tokens off the 2 px grid (`tokens.ts:152`).
- [composition] In every section capture, gap between groups ≥ 2× gap inside groups, and section padding ≥ 2× gap between groups. Name the first section that violates either.
- [composition] Section padding visibly follows one density profile, with `tight` used only where the pacing map says so. No section has padding that belongs to no profile.
- [readability] Headings sit visibly closer to their own text than to the block above (space above ≥ 2× space below) in the full-page capture.
- [typography] The body line height resolves to an even px value. Paragraph spacing is one rhythm unit, or 1 em for prose.
- [responsive] At 390, section padding is ≤ 96 px (airy) or ≤ 72 px (editorial and compact), and no element touches the viewport edge unless it is a deliberate bleed.
- [composition] Button labels, badges and play or arrow icons look optically centred in a zoomed crop of the 1440 capture.
- [accessibility] No interactive target is under 24 px (`inpage.ts:108`), and the primary actions are at least 44 px tall.
