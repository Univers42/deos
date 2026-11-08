---
title: Modern CSS for Design Engineers (2026)
id: engineering/modern-css
load_when: writing or reviewing any CSS, Tailwind v4 theme, animation, scroll effects, theming, overlays, typography polish, choosing between CSS and JS for an effect
rubric: [build_quality, token_adherence, typography, color_light, interaction, performance, responsive]
sources: [modern-web-guidance guides/css/css-layout.md, modern-web-guidance guides/css/size-aware-styling.md, modern-web-guidance guides/css/atrule-support-conditionals.md, modern-web-guidance guides/css/animate-to-intrinsic-sizes.md, modern-web-guidance guides/visual-design/color.md, modern-web-guidance guides/visual-design/equal-width-text-lines.md, modern-web-guidance guides/visual-design/improve-text-layout-and-legibility.md, modern-web-guidance guides/ui-behaviors/animate-element-entry-exit.md, modern-web-guidance guides/ui-behaviors/same-document-transitions.md, modern-web-guidance guides/ui-behaviors/cross-document-transitions.md, modern-web-guidance guides/ui-atoms/scroll-progress-indicator.md, modern-web-guidance guides/ui-atoms/position-aware-tooltips.md, modern-web-guidance guides/forms/form-fields-automatically-fit-contents.md, modern-web-guidance guides/ui-atoms/component-specific-light-dark-theme.md, https://developer.mozilla.org/en-US/docs/Web/CSS, https://caniuse.com]
---
# Modern CSS for Design Engineers (2026)

All "modern-web-guidance" paths are under `~/.claude/plugins/cache/claude-plugins-official/modern-web-guidance/0.0.194/skills/modern-web-guidance/` (Apache-2.0). Support figures labelled "MWG" come from those guides' own Baseline lines; "UNVERIFIED (training)" means from model memory and must be confirmed on MDN/caniuse before relying on it for a fallback decision. Recheck dates: this was written 2026-11-08.

## Why it matters
Native CSS now replaces most JS for layout, theming, scroll effects, and transitions: less JS (INP, bundle), fewer hydration flashes, and effects that survive reduced-motion and keyboard use. Agents default to 2019 CSS (media queries only, `transition: all`, hex everywhere, JS scroll listeners). The design lint flags the worst.

## Principles
- Progressive enhancement: the design must hold without the newest feature; the feature adds polish. Gate with `@supports`.
- Compositor-only animation: animate `transform`, `opacity`, `filter`, `clip-path` (and individual `translate/scale/rotate`); never width/height/top/left/margin (layout) or box-shadow blur on large areas.
- Tokens are CSS variables (`--color-*`, `--spacing-*`; see `engineering/design-tokens`); components consume semantic tokens, not hex.
- Prefer one clear mechanism per job: container queries for components, media queries for page shell, `clamp()` for fluid type.

## Decisions & defaults

### Support matrix (as of 2026-11-08)
| Feature | Status | Source |
|---|---|---|
| Cascade layers `@layer` | Baseline widely available (2022) | UNVERIFIED (training); MDN `@layer` |
| CSS nesting | Baseline (2023, relaxed `&` rules later) | UNVERIFIED (training); MDN nesting |
| Container queries (size) | Baseline since 2023 | MWG size-aware-styling.md (no Baseline line; Chrome 105/Safari 16/Firefox 110 from training, UNVERIFIED) |
| Container style queries | Baseline since 2026-05-19 (Chrome 111, Firefox 151, Safari 18) | MWG selector-atrule-combinations.md |
| Container scroll-state queries | Chrome/Edge 133 only | MWG scroll-position-aware-elements.md |
| `:has()` | Baseline (late 2023) | UNVERIFIED (training); see MWG style-parent-with-has.md |
| Subgrid | Baseline widely available since 2023-09-15 | MWG css-layout.md |
| `clamp()`, logical properties | Baseline widely available | UNVERIFIED (training) |
| `oklch()`, `color-mix()` | Baseline (2023) | UNVERIFIED (training) |
| Relative colour syntax `oklch(from …)` | Baseline (2024-25), but gamut-mapping gaps | MWG color.md warns against lightness tweaks; support UNVERIFIED |
| `light-dark()` | Baseline since 2024-05-13 | MWG component-specific-light-dark-theme.md |
| `text-wrap: balance` | Baseline since 2024-05-13 | MWG equal-width-text-lines.md |
| `text-wrap: pretty` | Chrome/Safari yes, Firefox: UNVERIFIED; harmless progressive enhancement | MWG improve-text-layout-and-legibility.md |
| `field-sizing: content` | Baseline since 2026-06-16 | MWG form-fields-automatically-fit-contents.md |
| Scroll-driven animations (`animation-timeline: scroll()/view()`) | Chrome/Edge 115, Safari 26; not Firefox | MWG scroll-progress-indicator.md |
| View Transitions, same-document | Baseline since 2025-10-14 (Chrome 111, Firefox 144, Safari 18) | MWG same-document-transitions.md |
| View Transitions, cross-document (`@view-transition`) | Chrome/Edge 126, Safari 18.2; not Firefox | MWG cross-document-transitions.md |
| Anchor positioning | Listed as limited (Safari 27 only) in MWG hovercard.md while Chrome ships it since 2024: contradictory, treat as UNVERIFIED and use `@supports (anchor-name: --a)` + fallback; anchored container queries Chrome 143 only | MWG hovercard.md, position-aware-tooltips.md; MDN anchor positioning |
| Popover | Baseline since 2025-01-27 | MWG resilient-context-menus-and-nested-dropdowns.md |
| Invoker Commands | Baseline since 2025-12-12 | MWG declarative-dialog-popover-control.md |
| `@starting-style` | Baseline since 2024-08-06 | MWG animate-to-from-top-layer.md |
| `transition-behavior: allow-discrete`, `overlay` | Exit animations need both; unsupported in Firefox/Safari at time of MWG text | MWG animate-to-from-top-layer.md (line ~146) |
| `interpolate-size`, `calc-size()` | Chrome/Edge 129 only | MWG animate-to-intrinsic-sizes.md |
| `@property` | Widely supported; detect with `@supports at-rule(@property)` | MWG atrule-support-conditionals.md |
| `sibling-index()/sibling-count()` | Baseline since 2026-08-18 | MWG dynamic-sibling-styling.md |

### Cascade layers
Order: `@layer reset, tokens, base, components, utilities, overrides;` (Tailwind v4 already uses layers `theme, base, components, utilities`). Unlayered CSS beats layered; third-party CSS goes in a low layer. Do not use `!important` to fight order.

### Nesting
Nest state and child rules; keep depth <= 3; use `&` for compound. Do not nest media queries ad infinitum; one `@media` inside the rule is fine.

### Container queries
Wrapper `container-type: inline-size` (+ optional `container-name`). Query with `@container (min-width: 28rem)`; use `cqi` units for fluid sizes inside. Cannot query the container itself, only descendants. Do not set `container-type: size` without explicit block size.

### `:has()`
Parent/state styling without JS: `.field:has(:user-invalid)`, `body:has(dialog[open]) {overflow:hidden}`, `.card:has(img)`. Avoid expensive broad selectors like `:has(*)` on large DOMs (UNVERIFIED perf; measure with INP).

### Subgrid
Align inner rows of cards across a grid: child `grid-template-rows: subgrid; grid-row: span 3;`. Fallback: same-cascade fallback ignored when subgrid is supported (css-layout.md line ~162).

### Fluid scales with `clamp()`
Mix rem and vw/cqi so zoom still works: `clamp(min, rem + slope*vw, max)`. Generate steps from tokens (`--text-display-xl`). Check slope so max reached around 1440 and min at 375.

### Logical properties
`margin-inline`, `padding-block`, `inset-inline-start`, `inline-size`, `border-start-start-radius`. Use them everywhere for RTL readiness; physical properties only for true screen-relative effects (parallax translate).

### Colour: oklch, color-mix, relative colour, light-dark
- Author palettes in `oklch(L C H)`: perceptually even lightness makes contrast predictable. Keep tokens as the source of truth; derive hovers with `color-mix(in oklab, var(--c) 88%, black)`.
- Do not generate tints by editing only lightness with relative colour (`oklch(from var(--c) .9 c h)`): browsers lack gamut mapping so results are unpredictable (MWG color.md). Use predefined tokens, or `color-mix` with white/black in oklab (<= 30% lightness shift when combined).
- `light-dark(#fff, #111)` requires `color-scheme: light dark` on the element or root; per-component theming via `color-scheme` on the component (MWG component-specific-light-dark-theme.md).
- `prefers-contrast: more` and `forced-colors: active`: reinforce low-contrast accents; do not rely on shadow or background-image for borders (MWG color.md).

### Text: balance, pretty, field-sizing
`h1,h2,h3,blockquote { text-wrap: balance }` (short blocks, <= ~6 lines); `p, li { text-wrap: pretty }`. Both are progressive enhancement, no fallback needed. `textarea, select, input { field-sizing: content }` with `@supports not (field-sizing: content)` JS/`min-height` fallback (MWG form-fields-automatically-fit-contents.md).

### Scroll-driven animations
`animation-timeline: scroll(root)` for progress bars; `view()` for entry/exit reveals; wrap in `@supports (animation-timeline: scroll())` and `@media (prefers-reduced-motion: no-preference)`. Not in Firefox (MWG): ship the end state as default, or fall back to IntersectionObserver class toggles or GSAP ScrollTrigger (see recipes library). Scroll-driven animations run off-main-thread only for compositor properties.

### View Transitions
- Same-document: `document.startViewTransition(() => update())` with `view-transition-name` on shared elements; give unique names (`style={{ viewTransitionName: `card-${id}` }}`); feature-detect (`if (!document.startViewTransition) return update()`).
- Cross-document (MPA): `@view-transition { navigation: auto }` in both pages' CSS, inside `prefers-reduced-motion: no-preference`; same-origin only; Firefox falls back to instant navigation (acceptable).
- Next.js App Router: `experimental.viewTransition` and React `<ViewTransition>` exist; UNVERIFIED for Next 16.4, verify at nextjs.org and with the `react-view-transitions` skill before use.
- Keep durations 250-500 ms; animate `::view-transition-old/new(root)` with opacity/transform only.

### Anchor positioning and popover
Popover for the top layer, anchor positioning for placement: `anchor-name: --trigger` on the button; `position-anchor: --trigger; position-area: bottom span-right; position-try-fallbacks: flip-block;` on the popover. Always `@supports (anchor-name: --a)` with a fixed/absolute fallback or the `@oddbird/css-anchor-positioning` polyfill (MWG resilient-context-menus-and-nested-dropdowns.md; polyfill lacks implicit anchors).

### `@starting-style` and discrete transitions
Entry from `display:none`/top layer: `@starting-style` + `transition-behavior: allow-discrete` + `display` in the transition list (MWG animate-element-entry-exit.md). Exit of top-layer items also needs `overlay` transition; where unsupported use a class driven by JS (MWG animate-to-from-top-layer.md).

### `@property`
Registered custom properties make gradients/angles animatable and type-checked: `@property --angle { syntax: "<angle>"; inherits: false; initial-value: 0deg }`. Detect with `@supports at-rule(@property)` only for dependent rules (MWG atrule-support-conditionals.md); do not use it to wrap the at-rule itself.

## Recipes

```css
@layer reset, tokens, base, components, utilities;
@layer base {
  :root { color-scheme: light dark; --ink: light-dark(oklch(22% .02 260), oklch(96% .01 260)); }
  html { scroll-padding-block-start: var(--header-h, 5rem); text-size-adjust: 100%; }
  h1, h2, h3 { text-wrap: balance; }
  p { text-wrap: pretty; max-inline-size: 68ch; }
}
```
```css
/* Fluid type + container-aware card */
.hero h1 { font-size: clamp(2.5rem, 1.2rem + 5.2vw, 6rem); line-height: 1.02; letter-spacing: -.02em; }
.card-wrap { container: card / inline-size; }
.card { display: grid; gap: var(--spacing-4); }
@container card (min-width: 30rem) { .card { grid-template-columns: 12rem 1fr; } }
```
```css
/* Scroll progress with graceful fallback */
.progress { position: fixed; inset: 0 0 auto 0; block-size: 3px; background: var(--color-accent-500); transform-origin: 0 50%; transform: scaleX(0); }
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .progress { animation: grow linear both; animation-timeline: scroll(root); }
    @keyframes grow { to { transform: scaleX(1); } }
  }
}
```
```css
/* Reveal on enter (view timeline) */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% cover 30%; }
    @keyframes rise { from { opacity: 0; translate: 0 2rem; } }
  }
}
```
```css
/* Dialog entry/exit */
dialog { opacity: 0; translate: 0 1rem; transition: opacity .25s, translate .25s, overlay .25s allow-discrete, display .25s allow-discrete; }
dialog[open] { opacity: 1; translate: 0; }
@starting-style { dialog[open] { opacity: 0; translate: 0 1rem; } }
dialog::backdrop { background: color-mix(in oklab, black 55%, transparent); transition: background-color .25s; }
```
```css
/* MPA page transition */
@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }
```

## Failure modes → fixes

| Symptom | Fix |
|---|---|
| `transition: all` | List properties; use tokens `--duration-*`, `--ease-*` |
| Animating `height/top/left/box-shadow` | `transform`/`opacity`/`clip-path`; for height use `grid-template-rows: 0fr to 1fr` or `interpolate-size` as enhancement |
| Scroll JS listeners for reveals | `view()` timeline or IntersectionObserver |
| Hard-coded hex everywhere | Semantic tokens; style census flags it |
| `100vh` hero jumps on mobile | `100svh`/`dvh` (see `ux/responsive`) |
| Scroll-driven effect invisible in Firefox | Default state must be the final visible state; effect is enhancement |
| `:invalid` styling on load | `:user-invalid` |
| Fixed-height text containers clip | Remove `height`; use `min-block-size` |
| `!important` wars | Layers + specificity discipline |
| Relative-colour tints look off | Use predefined token or `color-mix` in oklab |
| Cross-document transition without reduced-motion guard | Wrap `@view-transition` in the media query |

## Checks

| Check | Automated by | Rubric |
|---|---|---|
| `transition: all`, layout-property animation, off-token colours, `outline:none` | PostToolUse design lint | build_quality, token_adherence |
| Style census: distinct colours, font sizes, spacing, radii vs tokens | `deos audit` style census | token_adherence |
| Content stuck hidden (reveal never fires, e.g. no scroll-timeline support) | `deos audit` content-stuck-hidden + `deos capture` (scrolls to trigger lazy content) | runtime_health |
| Reduced-motion run shows final states | `deos capture` with emulated reduced motion | accessibility |
| Animation jank, long frames, CLS | `deos perf` (Lighthouse CLS/TBT) + motion strips | performance |
| Support claims and fallbacks present (`@supports`) | Code review by design-engineer; critic does not judge | build_quality |
| Fade-only motion lint | PostToolUse design lint | interaction |
| Visual quality of transitions and colour mixing | Critic on motion strips | color_light, interaction |
