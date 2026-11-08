---
title: Responsive Design, Mobile as Its Own Composition
id: ux/responsive
load_when: layout work at any breakpoint, mobile composition, navigation on mobile, hero full-height, images per viewport, type scaling, touch and hover, review of 390 and 375 captures
rubric: [responsive, composition, readability, interaction, performance]
sources: [modern-web-guidance guides/css/responsive-design.md, modern-web-guidance guides/css/css-layout.md, modern-web-guidance guides/css/size-aware-styling.md, modern-web-guidance guides/css/fluid-scaling.md, modern-web-guidance guides/ui-components/navigation-drawer.md, https://developer.mozilla.org/en-US/docs/Web/CSS/length#viewport-percentage_lengths, https://developer.mozilla.org/en-US/docs/Web/CSS/env, https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture, https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries#hover]
---
# Responsive Design, Mobile as Its Own Composition

## Why it matters
Over half of web traffic is mobile, and agency-grade sites are judged at 390 px as much as at 1440 px. A shrunk desktop layout is the most common tell of an AI-built site. DEOS captures five viewports and scores `responsive` (5 points) with a hard floor: no horizontal overflow at any viewport.

## Principles
- Mobile is composed, not collapsed: choose what each fold says at 390x844, what is cut, reordered, re-cropped, or replaced; do not just stack columns.
- Content-first breakpoints: add a breakpoint where the design breaks, not at device names. Use container queries for components, media queries for page-level layout.
- Fluid between breakpoints (`clamp()`, `minmax()`, `auto-fit`), discrete at breakpoints (layout changes).
- Touch and hover are capabilities, not sizes. Query them (`hover`, `pointer`) rather than infer from width.
- Performance is part of responsive: serve smaller media to small screens.

## Decisions & defaults

### The 5 DEOS viewports
| Viewport | Class | What to verify |
|---|---|---|
| 1440x900 | Large desktop | Max content width (about 1200-1360 px container), hero composition, wide-screen whitespace, line length 45-75 ch (95 chars is the audit ceiling) |
| 1280x800 | Common laptop | Fold contents at 800 px height; no critical content under 800 px fold; sticky UI not oversized |
| 768x1024 | Tablet portrait | Often the worst: neither mobile nor desktop. Decide explicitly: 2-column grids, touch targets, nav mode (desktop bar vs menu) |
| 390x844 | Modern phone | Primary mobile composition; thumb zone; safe areas; 1-column; fold message test |
| 375x812 | Small/older phone | Catches overflow and wrapping the 390 design hides; no clipped buttons; 320 px reflow is checked separately (WCAG 1.4.10) |
Also check landscape phone (844x390) for full-height heroes and fixed bars, and 320 px width for reflow. Tablet landscape 1024x768 follows desktop rules.

### Breakpoints
- Defaults (Tailwind v4-compatible names): `sm 40rem (640)`, `md 48rem (768)`, `lg 64rem (1024)`, `xl 80rem (1280)`, `2xl 96rem (1536)`. Use `rem` so user zoom/text size adjusts breakpoints. Declare them as `breakpoint` tokens (see `engineering/design-tokens`).
- Media queries for: nav mode, page grid columns, section composition swaps, hero crop/video choice.
- Container queries for: cards, pricing tiles, sidebar widgets, anything reused in different-width slots. Define `container-type: inline-size` on the wrapper (MANDATORY per modern-web-guidance size-aware-styling.md). Container query units `cqi` fall back to small viewport units when no container exists (css-layout.md).
- Never `max-width: 767px` plus `min-width: 768px` overlap bugs; write mobile-first `min-width` and use ranges (`@media (48rem <= width < 64rem)`) only where genuinely needed. Range syntax is Baseline 2023 (MDN; UNVERIFIED exact date).

### Mobile composition patterns
| Desktop pattern | Mobile re-composition |
|---|---|
| Hero text left + large visual right | Visual first or as background with scrim, headline + one CTA within first 600 px; shorter headline variant if needed |
| 3-column feature grid | Stacked cards or horizontal scroll-snap rail with visible next card (affordance) |
| Multi-column pricing | Stacked with recommended plan first, or tabs for billing period; comparison table scrolls horizontally with sticky first column |
| Mega-menu | Full-height menu dialog with grouped accordions, CTA at bottom |
| Hover reveals (project previews) | Always-visible caption or tap-to-expand |
| Large scroll-scrubbed frame sequence | Fewer frames, lower resolution, or poster + short loop (see `engineering/performance`) |
| Wide table | Card-per-row or scrollable region (`tabindex="0"`, labelled) |
| Side-by-side compare slider | Keep; ensure drag alternative (2.5.7) |
| 12-column asymmetric editorial layout | Maintain asymmetry through scale and offset, not columns: staggered indents, one oversized element per fold |
- Cut content for mobile by importance, not by hiding with `display:none` (still downloads). Use `<picture>` or conditional rendering for heavy assets.
- Thumb zone: primary actions in lower half; avoid placing key controls in the top corners; sticky bottom CTA <= 64 px plus `env(safe-area-inset-bottom)`.
- Sections: vertical rhythm scales with viewport (`clamp(3rem, 8vw, 8rem)`), do not keep desktop 160 px paddings on phones.

### Viewport units, safe areas, dynamic UI
- `vh` on mobile ignores browser chrome; use `svh` (smallest, no clipping), `lvh` (largest), `dvh` (dynamic). Defaults: hero `min-block-size: 100svh` (stable, no jump); full-screen app panels `100dvh`; avoid animating `dvh` heights (layout thrash). Source: modern-web-guidance responsive-design.md, css-layout.md; navigation-drawer.md deliberately chooses `svh`.
- Safe areas: add `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">` (Next: `export const viewport = { viewportFit: 'cover' }`, UNVERIFIED key, check `generate-viewport` docs) and pad fixed bars with `env(safe-area-inset-*)`. Never rely on it without `viewport-fit=cover`; the insets are 0 otherwise.
- Do not set `user-scalable=no` or `maximum-scale=1` (WCAG 1.4.4).
- Keyboard: `interactive-widget=resizes-content` meta changes how the on-screen keyboard resizes the layout (Chrome-led; UNVERIFIED support); test sticky bars with keyboard open.
- `overscroll-behavior: contain` on modals/drawers; `scrollbar-gutter: stable` to avoid layout shift on desktop.

### Touch vs hover
```css
@media (hover: hover) and (pointer: fine) { /* hover effects, custom cursors */ }
@media (pointer: coarse) { /* bigger targets, no hover-only UI */ }
@media (any-pointer: coarse) and (hover: none) { /* phone-like */ }
```
- Custom cursors, magnetic buttons, hover-parallax: fine pointers only, disabled for touch and reduced motion.
- No hover-only disclosures. Press-and-hold and edge-swipe gestures conflict with OS gestures; keep them optional.
- Tap highlight: leave default or style `-webkit-tap-highlight-color`; do not hide feedback entirely.

### Type scaling
- Fluid scale via `clamp()` mixing rem and vw (responsive-design.md): `font-size: clamp(2.25rem, 1.2rem + 4.5vw, 5.5rem)`. Always include rem so text zoom still works (1.4.4). Check at 200% zoom and 320 px.
- Body 16-18 px on mobile (never < 16), 17-20 px on desktop; line height 1.45-1.6; measure 45-75 ch; headings 1.0-1.15 line-height for display sizes.
- Display type: set mobile minimum so the longest word fits 375 px minus gutters (typically <= 2.5rem for 12-char words); use `text-wrap: balance`, `overflow-wrap: anywhere`/`hyphens: auto` as safety net, and shorten copy before shrinking.
- Scale ratio shrinks on mobile (1.333 desktop, 1.2 mobile) via tokens, not ad hoc media queries.
- `text-size-adjust: 100%` to stop iOS landscape inflation.

### Image art direction (`<picture>`)
```html
<picture>
  <source media="(min-width: 48rem)" srcset="/img/hero-wide.avif 1600w, /img/hero-wide-2x.avif 2400w" sizes="100vw" type="image/avif">
  <source media="(min-width: 48rem)" srcset="/img/hero-wide.webp 1600w, /img/hero-wide-2x.webp 2400w" sizes="100vw" type="image/webp">
  <source srcset="/img/hero-tall.avif 780w, /img/hero-tall-2x.avif 1170w" sizes="100vw" type="image/avif">
  <img src="/img/hero-tall.jpg" width="780" height="1040" alt="Founder at the workbench, hands in sawdust"
       fetchpriority="high" decoding="async">
</picture>
```
- Art direction = different crop (subject recomposed for portrait), not only different size. Use `<picture>` with `media`; use `srcset/sizes` for resolution switching of the same crop.
- Reserve space: set `width/height` or `aspect-ratio` per source (modern-web-guidance responsive-design.md: prevents CLS). Use `object-fit` + `object-position` to steer the focal point.
- In Next.js use `next/image` for resolution switching; use `<picture>` or two `Image` components toggled by CSS (`hidden md:block`) only when the crop differs. Do not render both for LCP images because both download unless `loading="lazy"` hidden (UNVERIFIED for hidden-by-CSS images); prefer `<picture>` for LCP.
- Video: `<source media>` to serve a lighter mobile encode; `preload="none"` + poster for non-hero.

### Layout recipes
- Page grid: `display:grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr))` for intrinsic card grids, no breakpoints needed.
- Container: `width: min(100% - 2*var(--gutter), var(--container-max))` with `margin-inline: auto`; gutter `clamp(1rem, 4vw, 2.5rem)`.
- Sticky sidebar only >= lg; on smaller, becomes in-flow section.

## Recipes

### Mobile-first section with container query
```css
.plan { container-type: inline-size; }
.plan__inner { display: grid; gap: 1rem; }
@container (min-width: 28rem) { .plan__inner { grid-template-columns: 1fr auto; align-items: center; } }
.hero { min-block-size: 100svh; padding-block-end: max(2rem, env(safe-area-inset-bottom)); }
.sticky-cta { position: fixed; inset-inline: 0; inset-block-end: 0;
  padding: .75rem max(1rem, env(safe-area-inset-right)) max(.75rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left)); }
```

### Playwright viewport matrix (what `deos capture` does)
```ts
const viewports = [[1440,900],[1280,800],[768,1024],[390,844],[375,812]];
```
Mobile contexts: `isMobile: true, hasTouch: true, deviceScaleFactor: 2`.

## Failure modes → fixes

| Symptom | Fix |
|---|---|
| Horizontal scroll at 375 | Find the element wider than viewport (negative margins, 100vw with scrollbar, fixed-width children, long words); `min-width:0` on flex/grid children; `overflow-x: clip` only as last resort on a wrapper, not on `body`, which can break `position: sticky` |
| `100vw` sections cause overflow with scrollbar | Use `100%` or `100dvw` carefully; `width: 100%` inside the container |
| Hero jumps when address bar hides | `svh` for min height; do not animate `dvh` |
| Fixed bar overlaps home indicator | `viewport-fit=cover` + `env(safe-area-inset-bottom)` |
| Display heading overflows or breaks mid-word at 375 | Lower clamp minimum, `text-wrap: balance`, shorten copy, `overflow-wrap: anywhere` as a net |
| Tablet 768 shows cramped desktop layout | Add a 2-column mid layout or switch nav earlier; test explicitly |
| Hover cards unusable on phone | Show details by default or on tap |
| Same 2400 px hero on 390 px phones | `<picture>`/`srcset` with 780 w mobile crop |
| `display:none` image still downloaded | Conditional render or `<picture>` |
| Tap targets 32 px apart | >= 44 px with spacing |
| Viewport meta disables zoom | Remove `maximum-scale`, `user-scalable=no` |

## Checks

| Check | Automated by | Rubric |
|---|---|---|
| Horizontal overflow at each of 5 viewports (scrollWidth > viewport + 2) | `deos audit` horizontal-overflow (hard floor) | responsive |
| Text/element clipping; fixed-width risk at <= 480 | `deos audit` text-clipping, fixed-width-risk | responsive |
| Tap target size, sticky obstruction (>= 22% height, >= 50% width) | `deos audit` tap-target-risk, sticky-obstruction-risk | interaction, responsive |
| Line length > 95 chars | `deos audit` excessive-line-length | readability |
| Mobile menu opens, links reachable, focus managed | `deos interact` | interaction |
| Images served at appropriate size (no 2400 px on 390 view), no layout shift | `deos perf` (Lighthouse image/CLS audits) | performance |
| Mobile is a real composition (reordered, recropped, not shrunk) | Critic comparing 1440 and 390 fold captures | responsive, composition |
| Hover-only UI, gesture-only controls | Critic + `deos interact` on a touch context | interaction |
| Landscape phone and 320 px reflow | QA manual capture (not in default 5) | responsive, accessibility |
