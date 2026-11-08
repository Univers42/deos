---
title: Design Tokens (W3C DTCG) and the DEOS Token Engine
id: engineering/design-tokens
load_when: creating or editing design/tokens.json, running `deos tokens build|check`, naming CSS variables, theming (light/dark, brand variants), wiring Tailwind v4 `@theme`, auditing hard-coded values
rubric: [token_adherence, build_quality, color_light, typography, accessibility]
sources: [scripts/lib/tokens.ts (engine, read 2026-11-08), scripts/lib/color.ts (colour parsing, contrast), https://www.designtokens.org/tr/drafts/format/ (DTCG format; field names from training memory, UNVERIFIED this session), https://tailwindcss.com/docs/theme (Tailwind v4 theme namespaces, UNVERIFIED this session)]
---
# Design Tokens (W3C DTCG) and the DEOS Token Engine

The engine behaviour below is read from `scripts/lib/tokens.ts` and `scripts/lib/color.ts`; the example file at the end was run through `checkTokens` and `buildCss` on 2026-11-08 with zero issues and all five contrast pairs passing. DTCG spec details are from training memory (UNVERIFIED): the engine is the authority for what DEOS accepts.

## Why it matters
Tokens are the single source of a brand's look. When agents hand-write hex values and `px` sizes, the style census shows dozens of near-duplicate colours and the site stops reading as one brand. When tokens are the only source, a rebrand is a data change, contrast is verifiable before any pixel exists, and the design lint can flag every off-token value.

## Principles
- One file, `design/tokens.json`, is the source; `design/build/tokens.css` and `theme.css` are generated, never hand-edited.
- Three tiers: **primitive** (raw brand values, named by scale position) -> **semantic** (named by role, aliases to primitives) -> **component** (optional, aliases to semantic, only when a component needs its own knob). Components and pages consume semantic tokens only.
- Name by role, not appearance: `color.text.secondary`, not `color.grey-ish`. Primitives may name by appearance/scale (`ink.700`), semantic never.
- The palette comes from the brief: pick hue, chroma and lightness steps for this brand. The example's paper/ink/vermilion is one option, not a default (cream + terracotta is a convergence tell).
- Declare contrast pairs for every text/background combination you intend to use; the check fails the build on a miss.

## Decisions & defaults

### DTCG format (what the engine reads)
- A **token** is an object with `$value`; optional `$type`, `$description`, `$extensions`.
- A **group** is an object without `$value`; it may carry `$type`, inherited by all descendants unless overridden (engine: `groupType` passed down in `flatten`). Keys starting with `$` are metadata, not tokens. Nesting depth is free.
- **Aliases** are `{group.path.to.token}` in a `$value`, either the whole string or embedded (`"1px solid {color.border.subtle}"`), also inside arrays and objects (shadow layers, typography composites). Resolution is recursive; a missing target or a cycle throws and `deos tokens check` reports an error. Alias paths use the keys exactly as written in the file (including original group names such as `colors`), not the normalised CSS group.
- `$extensions` at the root is where DEOS reads `"deos.contrast"`. Elsewhere it is ignored (use for tool metadata, e.g. a Figma id).
- Avoid dots, spaces or slashes inside keys (`"2.5"` would collide with the alias separator); use `2-5` or named steps.

### Group names and CSS variables
- CSS variable = `--<group>-<path>`, each segment kebab-cased (camelCase -> `camel-case`, spaces/underscores/dots -> `-`).
- Top-level group aliases are normalised to the canonical group:
| Written in tokens.json | Becomes |
|---|---|
| colors, colour, colours | `color` |
| fonts, fontFamily, fontFamilies | `font` |
| fontSize, fontSizes, type, typography | `text` |
| space, spaces | `spacing` |
| radii, borderRadius | `radius` |
| shadows, elevation | `shadow` |
| easing, easings | `ease` |
| durations, motion | `duration` |
| breakpoints, screens | `breakpoint` |
| zIndex, layers | `z` |
Write the canonical names; aliases exist for imported files. Careful: `motion` maps to `duration`, so putting easings under `motion` yields `--duration-*` names. Any other top-level group becomes its own prefix (`--opacity-...`), but the core ten groups are what the checks and Tailwind expect.
- Examples: `--color-ink-900`, `--font-display`, `--text-display-xl`, `--spacing-6`, `--radius-md`, `--shadow-ink-soft`, `--ease-out-expo`, `--duration-fast`, `--breakpoint-lg`, `--z-overlay`.

### Supported `$type`s and their CSS output
| `$type` | `$value` accepted | Output |
|---|---|---|
| `color` | hex; `rgb()`, `hsl()`, `oklch()` strings (with `/ alpha`); DTCG objects `{ colorSpace: srgb|oklch|hsl, components, alpha }` or `{ hex, alpha }` | A non-hex string is emitted as written (keeps the author's colour space, e.g. `oklch(...)`). A hex string or a DTCG object is emitted as hex (8-digit if alpha < 1). `light-dark()`, `color-mix()`, named colours other than black/white/transparent are NOT parseable and fail the check |
| `dimension` | string (`"1.5rem"`), number (px), or `{ value, unit }` | `--x: 1.5rem`; `clamp(...)` strings pass through |
| `duration` | `"280ms"` or `{ value, unit }` | `ms` value |
| `fontFamily` | array or string | comma list, names with spaces auto-quoted |
| `cubicBezier` | `[x1, y1, x2, y2]` | `cubic-bezier(...)` |
| `shadow` | one layer or an array of layers `{ offsetX, offsetY, blur, spread, color, inset? }`; bare numbers are px | comma-joined layers; **layer colours are converted to hex** (alpha kept as 8-digit hex) |
| `typography` | `{ fontSize, lineHeight, letterSpacing, fontWeight, fontFamily }` | `--text-x`, `--text-x--line-height`, `--text-x--letter-spacing`, `--text-x--font-weight`, `--text-x--font-family` (only for fields present) |
| anything else (`number`, `string`, ...) | stringified | `--x: value` (objects become JSON) |
A token without any `$type` (own or inherited) only warns, and is emitted as a string.

### Outputs
- `deos tokens build` -> `design/build/tokens.css`: `:root { ... }` with every variable. Import it first in the global stylesheet.
- `deos tokens build` -> `design/build/theme.css`: the same declarations inside Tailwind v4 `@theme { ... }`, so the variables also generate utilities (Tailwind v4 theme namespaces `--color-*`, `--font-*`, `--text-*`, `--spacing-*`, `--radius-*`, `--shadow-*`, `--ease-*`, `--breakpoint-*` drive `bg-*`, `font-*`, `text-*`, `rounded-*`, `shadow-*` etc.; namespace behaviour UNVERIFIED this session, check https://tailwindcss.com/docs/theme). `--text-x--line-height` is the companion form Tailwind v4 reads for `text-x` utilities (UNVERIFIED).
- Each output has a "do not edit" header; the build is deterministic, so commit it or regenerate in CI.

### What `deos tokens check` verifies
| Check | Level | Detail |
|---|---|---|
| Alias resolution | error | missing target or cycle |
| No tokens at all | error | empty file |
| Colour parseable | error | every `color` token after alias resolution |
| `$type` present | warn | on the token or an ancestor group |
| Core groups present | warn | `color`, `font`, `text`, `spacing` each need at least one token |
| Type-scale span | warn | smallest -> largest `text` size must be >= 2.5x (message recommends >= 3x); only sizes in px/rem/em are counted, so `clamp()` sizes are skipped silently. Keep enough static sizes (or fixed max sizes) so the check still sees a >= 3x span |
| Spacing on a 2px grid | warn | any px/rem/em value > 0 that is odd in px (rem x 16); `clamp()` values skipped |
| Contrast pairs | error | each `{ fg, bg, min?, use? }` in root `$extensions["deos.contrast"]`: both refs must resolve to colour tokens (brace-wrapped path as written in the file), ratio is WCAG 2 with translucent fg composited over bg; default `min` 4.5. A missing pairs list is a warning |
Use `min: 7` for body copy on key surfaces, 4.5 for normal text, 3 for large text/graphics only (and say so in `use`). Always reference colour tokens that resolve to plain colours (not `light-dark()` strings).

### Tiers and naming
| Tier | Group path example | Rule |
|---|---|---|
| Primitive | `color.ink.900`, `color.paper.50` | scale steps (50..900 or named), values only; never used in components directly |
| Semantic | `color.text.primary`, `color.surface.page`, `color.border.subtle` | alias primitives; what components and pages use |
| Component (optional) | `color.button.bg` -> `{color.vermilion.700}` | only for knobs a component truly varies; keep short |
Non-colour tokens are mostly flat: spacing steps `1,2,3,4,6,8,12,16,24` (4px grid, multiples of 0.25rem) plus named layout tokens (`section`), radius `none/sm/md/pill`, durations `fast/base/slow`, `z` by role (`header`, `overlay`, `toast`).
- Scales: type scale ratio 1.2-1.333 for UI, up to 1.5-2 for display jumps; use `clamp()` for the display steps (see `engineering/modern-css`). Spacing steps are chosen, not computed: add only steps the design uses.
- Radius is a brand decision (sharp 0-2px editorial, 6-10px product, pill for chips): do not give every element the same radius.

### Theming
The engine emits one `:root` block; it has no built-in mode or brand variants. Options, in order of preference:
1. **Hand-written override layer** over generated semantic variables: `design/theme.css` with `[data-theme="dark"] { --color-surface-page: var(--color-ink-900); --color-text-primary: var(--color-paper-50); ... }` (and `@media (prefers-color-scheme: dark)` for the default). Only semantic tokens are re-pointed; primitives stay. Declare dark contrast pairs by adding the dark primitives pair to `deos.contrast` (e.g. `{color.paper.50}` on `{color.ink.900}`), because the check only sees the `:root` values.
2. **Separate token files per brand** (`tokens.brand-b.json`) built to a different output, imported conditionally; same semantic names, different primitives.
3. `light-dark()` inside semantic values: works in CSS (`color-scheme: light dark`, see `engineering/modern-css`) but cannot be a `color` token (not parseable by the check), so it cannot take contrast pairs. Only use in hand-written CSS.
Brand variants must keep the same semantic token names so components never change.

## Recipes

### Wiring
```css
/* app/globals.css (Tailwind v4) */
@import "tailwindcss";
@import "../design/build/theme.css";   /* @theme: variables + utilities */
@import "../design/theme.css";         /* hand-written dark / brand overrides */
```
```css
.card { background: var(--color-surface-raised); color: var(--color-text-primary);
  border: 1px solid var(--color-border-subtle); border-radius: var(--radius-md);
  box-shadow: var(--shadow-ink-soft); padding: var(--spacing-6);
  transition: box-shadow var(--duration-base) var(--ease-out-expo), transform var(--duration-base) var(--ease-out-expo); }
.card:hover { box-shadow: var(--shadow-ink-lift); transform: translateY(-2px); }
h1 { font: var(--text-display-xl--font-weight) var(--text-display-xl)/var(--text-display-xl--line-height) var(--font-display);
     letter-spacing: var(--text-display-xl--letter-spacing); }
```
```css
/* design/theme.css */
[data-theme="dark"] {
  --color-surface-page: var(--color-ink-900);
  --color-surface-raised: var(--color-ink-700);
  --color-text-primary: var(--color-paper-50);
  --color-text-secondary: var(--color-paper-300);
  --color-border-subtle: var(--color-ink-500);
}
```

### Complete example: `design/tokens.json` (fictional brand "Marlowe & Finch")
OKLCH colours, fluid display scale, 4px spacing grid, sharp radii, layered shadows, expo easing, durations and contrast pairs. Verified: `checkTokens` returned no issues; contrast ratios 16.5, 10.64, 6.07, 16.5, 3.69 against minima 7, 4.5, 4.5, 7, 3. Note `text.display-*` use `clamp()`, so the type-scale check counts only `xs..2xl` (13px -> 44px, 3.4x). The `z` group has `$type: number` because it is not a DTCG core type for the engine; it is emitted as plain numbers.
```json
{
  "$description": "Marlowe & Finch, a fictional letterpress-and-ink stationery studio",
  "color": {
    "$type": "color",
    "paper": {
      "50":  { "$value": "oklch(97.5% 0.012 85)" },
      "100": { "$value": "oklch(94% 0.018 85)" },
      "300": { "$value": "oklch(84% 0.03 80)" }
    },
    "ink": {
      "500": { "$value": "oklch(48% 0.03 255)" },
      "700": { "$value": "oklch(32% 0.04 258)" },
      "900": { "$value": "oklch(21% 0.035 262)" }
    },
    "vermilion": {
      "500": { "$value": "oklch(62% 0.19 35)", "$description": "Single accent. Decorative and large text only on paper." },
      "700": { "$value": "oklch(50% 0.17 33)" }
    },
    "surface": {
      "page":   { "$value": "{color.paper.50}" },
      "raised": { "$value": "{color.paper.100}" },
      "inverse":{ "$value": "{color.ink.900}" }
    },
    "text": {
      "primary":   { "$value": "{color.ink.900}" },
      "secondary": { "$value": "{color.ink.700}" },
      "inverse":   { "$value": "{color.paper.50}" },
      "accent":    { "$value": "{color.vermilion.700}" }
    },
    "border": { "subtle": { "$value": "{color.paper.300}" } }
  },
  "font": {
    "$type": "fontFamily",
    "display": { "$value": ["Fraunces", "Fraunces Fallback", "Georgia", "serif"] },
    "body":    { "$value": ["Instrument Sans", "Instrument Sans Fallback", "system-ui", "sans-serif"] },
    "mono":    { "$value": ["JetBrains Mono", "ui-monospace", "monospace"] }
  },
  "text": {
    "$type": "typography",
    "xs":   { "$value": { "fontSize": "0.8125rem", "lineHeight": 1.5, "letterSpacing": "0.02em" } },
    "sm":   { "$value": { "fontSize": "0.9375rem", "lineHeight": 1.55 } },
    "base": { "$value": { "fontSize": "1.0625rem", "lineHeight": 1.6 } },
    "lg":   { "$value": { "fontSize": "1.375rem",  "lineHeight": 1.4, "letterSpacing": "-0.005em" } },
    "xl":   { "$value": { "fontSize": "2rem",      "lineHeight": 1.2, "letterSpacing": "-0.015em", "fontWeight": 500 } },
    "2xl":  { "$value": { "fontSize": "2.75rem",   "lineHeight": 1.1, "letterSpacing": "-0.02em",  "fontWeight": 500 } },
    "display-lg": { "$value": { "fontSize": "clamp(3rem, 1.6rem + 5.6vw, 6.5rem)", "lineHeight": 1.0, "letterSpacing": "-0.03em", "fontWeight": 400 } },
    "display-xl": { "$value": { "fontSize": "clamp(3.75rem, 1.4rem + 9.4vw, 11rem)", "lineHeight": 0.92, "letterSpacing": "-0.04em", "fontWeight": 400 } }
  },
  "spacing": {
    "$type": "dimension",
    "1": { "$value": "0.25rem" }, "2": { "$value": "0.5rem" }, "3": { "$value": "0.75rem" },
    "4": { "$value": "1rem" },    "6": { "$value": "1.5rem" }, "8": { "$value": "2rem" },
    "12": { "$value": "3rem" },   "16": { "$value": "4rem" }, "24": { "$value": "6rem" },
    "section": { "$value": "clamp(5rem, 3rem + 8vw, 11rem)" }
  },
  "radius": {
    "$type": "dimension",
    "none": { "$value": "0px" }, "sm": { "$value": "2px" }, "md": { "$value": "6px" }, "pill": { "$value": "999px" }
  },
  "shadow": {
    "$type": "shadow",
    "ink-soft": { "$value": [
      { "offsetX": 0, "offsetY": 1,  "blur": 2,  "spread": 0,  "color": "oklch(21% 0.035 262 / 0.10)" },
      { "offsetX": 0, "offsetY": 8,  "blur": 24, "spread": -8, "color": "oklch(21% 0.035 262 / 0.14)" } ] },
    "ink-lift": { "$value": [
      { "offsetX": 0, "offsetY": 2,  "blur": 4,  "spread": 0,  "color": "oklch(21% 0.035 262 / 0.08)" },
      { "offsetX": 0, "offsetY": 16, "blur": 40, "spread": -12, "color": "oklch(21% 0.035 262 / 0.22)" } ] }
  },
  "ease": {
    "$type": "cubicBezier",
    "out-expo": { "$value": [0.16, 1, 0.3, 1] },
    "in-out-quart": { "$value": [0.76, 0, 0.24, 1] }
  },
  "duration": {
    "$type": "duration",
    "fast": { "$value": "150ms" }, "base": { "$value": "280ms" }, "slow": { "$value": "640ms" }
  },
  "breakpoint": {
    "$type": "dimension",
    "md": { "$value": "48rem" }, "lg": { "$value": "64rem" }, "xl": { "$value": "90rem" }
  },
  "z": {
    "$type": "number",
    "header": { "$value": 50 }, "overlay": { "$value": 80 }, "toast": { "$value": 100 }
  },
  "$extensions": {
    "deos.contrast": [
      { "fg": "{color.text.primary}",   "bg": "{color.surface.page}",    "min": 7,   "use": "body copy" },
      { "fg": "{color.text.secondary}", "bg": "{color.surface.raised}",  "min": 4.5, "use": "captions on cards" },
      { "fg": "{color.text.accent}",    "bg": "{color.surface.page}",    "min": 4.5, "use": "links" },
      { "fg": "{color.text.inverse}",   "bg": "{color.surface.inverse}", "min": 7,   "use": "footer text" },
      { "fg": "{color.vermilion.500}",  "bg": "{color.surface.page}",    "min": 3,   "use": "large display text / UI graphics only" }
    ]
  }
}
```
Build output excerpt (`design/build/tokens.css`):
```css
:root {
  --color-ink-900: oklch(21% 0.035 262);
  --color-text-primary: oklch(21% 0.035 262);
  --font-display: Fraunces, "Fraunces Fallback", Georgia, serif;
  --text-display-xl: clamp(3.75rem, 1.4rem + 9.4vw, 11rem);
  --text-display-xl--line-height: 0.92;
  --spacing-6: 1.5rem;
  --shadow-ink-soft: 0px 1px 2px 0px #0f18281a, 0px 8px 24px -8px #0f182824;
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --duration-fast: 150ms;
}
```

## Failure modes -> fixes
| Symptom | Fix |
|---|---|
| `token X references missing token {a.b}` | Alias uses the path as written in the file; fix typo or add the target |
| `alias cycle through {a.b}` | Break the loop: a semantic token must point down to a primitive |
| `not a parseable colour` | Use hex, `rgb()/hsl()/oklch()` or a DTCG object; remove `light-dark()`, `color-mix()`, named colours |
| Warning: no `$type` | Put `$type` on the group |
| Type scale spans only N x | Add a larger and smaller static size, or widen the ratio; remember clamp sizes are not counted |
| Spacing off a 2px grid | Use multiples of 0.125rem (2px); odd px only if deliberate |
| Contrast pair unknown token | Pair refs are `{path}` exactly as in the file; `deos.contrast` sits at the root `$extensions` |
| Dark mode contrast untested | Add dark primitive pairs to `deos.contrast`; semantic dark overrides are not read by the check |
| Variable name not what you expected | Check the alias table (`motion` -> `duration`, `type` -> `text`) |
| Shadow colour differs from the OKLCH source | Engine converts layer colours to hex; accept, or write the shadow in hand CSS |
| Components use hex / raw px | Replace with `var(--...)`; the style census reports off-token values |
| Every radius or shadow identical | Differentiate by role (`sm` for inputs, `md` for cards, `pill` for chips) |
| Tokens edited in `design/build/*.css` | Edit `tokens.json` and rebuild |

## Critic checks
| Check | Verified by | Rubric |
|---|---|---|
| `deos tokens check` reports zero errors; warnings explained or fixed | command output | token_adherence, build_quality |
| All declared contrast pairs pass, including dark-mode pairs if a dark theme ships | check output | accessibility, color_light |
| Style census: distinct colours, font sizes, spacing and radii on the page map to tokens (few off-token values) | `deos audit` style census | token_adherence |
| Screenshot shows a coherent palette: <= ~3 hues, one accent used with intent, neutrals tinted toward the brand | screenshot | color_light |
| Type scale gives clear hierarchy: display vs body size ratio >= 3x visible in the first viewport | screenshot | typography |
| Radii and shadows vary by component role rather than one value everywhere | screenshot | art_direction |
| Dark theme (if present) re-points semantic tokens only and keeps text legible | screenshot at dark scheme | color_light, accessibility |
