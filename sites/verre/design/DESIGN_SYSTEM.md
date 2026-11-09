# verre — Design system
> Owner: visual-designer (played by claude, delegated by dlesieur, 2026-11-09) · Source of values: `tokens.json` (build: `bin/deos tokens build verre` → `design/build/tokens.css`, `theme.css`; copied to `site/styles/` once that folder exists). Specimen: `concepts/specimen.html`.
> `bin/deos tokens check verre` (2026-11-09): **113 tokens, 0 errors, 0 warnings, 17 of 17 contrast pairs passing.**

## Principles
1. **The room is the page; light is the only colour.** The UI is umber and ivory. Saturated colour appears only where it is *content* (the 18 wine colours) or *light* (the flame dot).
2. **Hierarchy by size, not weight.** Bodoni Moda 400 at up to 10.5× the smallest size carries the hierarchy. Bodoni is never bold and never below 22 px.
3. **Everything stands on the counter line.** One `border.counter` hairline per section; content rests on it (`spacing.rest`, 28 px), meta sits under it.
4. **Elevation by lightness.** Raised surfaces are +0.04 L. The single translucent surface is the header (`surface.glass`). Shadows exist only for overlays.
5. **Every number is true.** Pours, glass, light and colour come from `assets/facts.json`; prices and hours are labelled samples. Prices are tabular figures.

## Type roles & usage
| Role | Tokens | Element |
|---|---|---|
| Display | `--font-display` 400, `--text-h1`, `--leading-display`, `--tracking-display` | one `h1` per page, roman, ≤ 3 lines at 1440 |
| Heading | `--font-display` 400, `--text-h2`, `--leading-heading`, `--tracking-heading` | `h2`, ≤ 20ch |
| Name | `--font-display` 400 italic, `--text-name`, `--leading-name` | wine and dish names in rows (`<cite>` or a styled `span`), h3 in the kitchen list |
| Lead | `--font-text` 400, `--text-lead`, `--leading-lead` | the sentence under an h1 or h2 |
| Body | `--font-text` 400, `--text-body`, `--leading-body` | `p`, max `--size-measure` |
| UI | `--font-text` 500, `--text-ui`, `--tracking-ui` | nav, buttons, labels |
| Meta / caption / price | `--font-text` 400, `--text-meta` or `--text-caption`, `--tracking-caption`, `--color-text-secondary`; `font-variant-numeric: tabular-nums lining-nums` | figcaptions ("Render — …"), hours, prices' units, the readout |
| Wordmark | `--font-display` 500, 20–22 px (`--text-name` lower bound), `--tracking-wordmark`, uppercase | header and footer only |

- **Fonts:** self-hosted WOFF2, OFL 1.1. The licence files are in `concepts/fonts/LICENSE-*.txt` (from `@fontsource-variable/bodoni-moda` and `@fontsource-variable/commissioner` 5.3.0, `npm pack`). Use the **standard** variable files (wght + opsz for Bodoni) with `font-optical-sizing: auto`, so 136 px headings get the high-contrast display cut. `font-display: swap`.
- **Preload:** Bodoni Moda roman and Commissioner. The italic is not preloaded.
- **Scale:** h1 121 px at 1440 ÷ body 18.2 px = 6.6×; at 390: 56 ÷ 17 = 3.3×.

## Colour roles & contrast pairs
| Role | Token | Allowed on | Measured (`tokens check`) |
|---|---|---|---|
| Page | `--color-surface-page` (umber 850) | — | — |
| Raised | `--color-surface-raised` (umber 800) | header (opaque), sheet, fields, closing band, row hover | — |
| Deep | `--color-surface-deep` (umber 900) | footer, sequence stage | — |
| Glass | `--color-surface-glass` (page @ 78%) | sticky header only, with `backdrop-filter: blur(12px)` | text is checked on the opaque fallback |
| Text | `--color-text-primary` (ivory) | page / raised / deep | 15.61 / 14.48 / 16.39 |
| Secondary text | `--color-text-secondary` | page / raised / deep | 7.70 / 7.15 / 8.09 |
| Primary action | `--color-action-fg` on `--color-action-bg` (hover `-bg-hover`) | — | 15.61 (hover 12.52) |
| Focus ring | `--color-focus` | page / raised | 15.61 / 14.48 (min 3) |
| Field boundary | `--color-border-control` | raised | 4.86 (min 3) |
| Counter line | `--color-border-counter` | page | 7.43 (graphic, min 3) |
| Row rules | `--color-border-hair` | page | decorative |
| Open / closed dot | `--color-mark-open` / `--color-mark-closed`, always beside the words | page | 7.81 / 5.24 (min 3) |
| Error | `--color-signal-error`, prefixed "Error:" | page / raised | 9.17 / 8.51 |
| Placeholder mark | `--color-text-primary` on `--color-surface-placeholder` | — | 11.11 |
| Wine colours | `--color-wine-01` … `-18` | drops, the spectrum; never text, never UI | content |

**Art-direction names → tokens.** ART_DIRECTION and SITEMAP name colours as the room does; code uses only the token. The hexes are the sRGB encodings of the OKLCH values (`assets/generative/colour.py`).

| ART_DIRECTION name | Token | Value |
|---|---|---|
| `room` | `--color-surface-page` | umber 850, #180c06 |
| `room-raised` | `--color-surface-raised` | umber 800, #22150d |
| `room-deep` | `--color-surface-deep` | umber 900, #0e0502 |
| `ivory` | `--color-text-primary`, `--color-action-bg`, `--color-focus` | umber 100, #efe7d8 |
| `ivory-dim` | `--color-action-bg-hover` | umber 200 |
| `muted` | `--color-text-secondary` | umber 300, #b1a291 |
| `edge` | `--color-border-counter` | glass.edge, #77ad87 |
| `flame` | `--color-mark-open` | #ff8402 |

## Light & elevation model
- **One plane per surface step:** page (0.17 L) → raised (0.21) → overlay (raised + `--shadow-overlay`). Deep (0.13) is for the footer and the sequence stage, which sit "behind" the counter.
- **The header** is transparent over the hero render. After the hero it becomes `surface-glass` with `backdrop-filter: blur(12px)` and a 1 px bottom rule of `text-primary` at 8% alpha (written as `color-mix(in oklab, var(--color-text-primary) 8%, transparent)`). Without `backdrop-filter`, or under `prefers-reduced-transparency: reduce`, it is opaque `surface-raised`.
- **Shadows:** only `--shadow-overlay` (the menu sheet, the phone's bottom booking bar). Two layers, tinted umber, falling down-right (key light above-left, like the pendant in the renders: x = y ÷ 2). No shadow on cards, rows, buttons or images.
- **Scrim:** `--color-surface-scrim`, a local gradient behind hero text only where a measurement needs it (worst pixel under the text < 4.5:1).
- **Forced colours:** every boundary exists as a border (transparent by default where invisible), never only as a shadow or background.

## Spacing & density
- **Scale (px):** 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128, as `--spacing-2xs` … `--spacing-5xl`; plus `--spacing-rest` (28 px, content to its counter line).
- **Layout:**
  - `--spacing-section`: 72 px at 390, ≥ 112 px from 1245 px, 144 px max;
  - `--spacing-margin` (20–64 px) outer margin;
  - `--spacing-gutter` (16–24 px).
- **Grid:** 12 columns from 1200 px (`--breakpoint-xl`), 8 from 768 (`--breakpoint-md`), 4 below. Navigation switches to the full bar at 900 (`--breakpoint-lg`).
- **Density:** low. At most 3 sentences per paragraph on Home; list rows 56–64 px tall on desktop.

## Radius, borders, shadows
- **Radius:**
  - `--radius-none` everywhere: images, rows, panels, the sheet;
  - `--radius-hair` (2 px): form fields only;
  - `--radius-pill`: buttons and the status dot only.
- **Borders:** 1 px (`--size-hairline`).
  - `--color-border-counter`: the one counter line per section, and the current-page underline;
  - `--color-border-hair`: row separators;
  - `--color-border-control`: field outlines.
- **Shadows:** `--shadow-overlay` only (see above).

## Components (variants × states: default / hover / focus-visible / active / disabled / loading / error)
| Component | Variants | States |
|---|---|---|
| **Button** | **primary**: pill, `action-bg` fill, `action-fg` label, `--text-ui`/500 (15 px), padding 0 `--spacing-lg`, min height `--spacing-2xl` (48 px; ≥ `--size-tap`). **secondary**: pill, 1 px `text-primary` outline, transparent | hover: primary `action-bg-hover`, secondary fill `surface-raised` (160 ms) · focus-visible: 2 px `focus` outline, 3 px offset · active: translateY(1px) · disabled: `text-secondary` label, `border-hair` outline, no fill, `cursor: not-allowed`, `aria-disabled` · loading: label "Sending…", `aria-busy="true"` |
| **Text link** | inline (1 px underline, offset 3 px) · arrow-free action link ("See the whole list") | hover: colour `text-secondary`, underline 2 px · focus-visible: as button · current page (nav): 1 px `border-counter` underline, `aria-current="page"` |
| **Status** | header line ("Open tonight · 18:00–00:30" / "Open now · until 00:30" / "Closed tonight · back Tuesday 18:00") · phone bar (dot + "Open" / "Closed") | static. The dot is `mark-open` / `mark-closed`, never alone. No JS: "Tuesday to Saturday, 18:00–00:30" |
| **Header** | over hero (transparent) · sticky (glass, 64 px) | the change is a class toggle (280 ms, instant under reduced motion) |
| **Menu toggle** | "Menu" / "Close" text button | ≥ 44 × 44 px, `aria-expanded`, `aria-controls` |
| **Menu sheet** | full height, `surface-raised`, `shadow-overlay`; links at `--text-h2` | opens 280 ms (fade + 12 px); focus trap; Escape closes |
| **Bottom booking bar** (phones, Home and List) | 56 px, `surface-raised`, one primary button full width | hidden while the menu is open; appears after the hero |
| **Wine row** | list (desktop: no. · drop · *name* · method · 6 cl · 12 cl) · compact (phone: name + prices, method below) | hover (pointer): `surface-raised` background, the drop scales 14 → 18 px · no focus (not interactive) |
| **Dish row** | *name* · line · price · mark (word "vegetarian" / "vegan") | as wine row |
| **Colour drop** | `--size-drop` circle, `--color-wine-nn`, 1 px inset ring of `text-primary` at 12% | — |
| **Spectrum band** | 18 equal swatches (computed SVG), height 48–72 px | `role="img"` with a text alternative |
| **Field** | text, email, tel, date, select, textarea | default: `surface-raised` fill, 1 px `border-control`, `radius-hair`, label above (`--text-ui`/500), min height `--size-tap`, help below (`text-secondary`) · focus-visible: 2 px `focus` outline · error: message below in `signal-error`, prefixed "Error:", `aria-invalid`, `aria-describedby` · disabled: `text-secondary`, `border-hair` |
| **Figure** | full-bleed (hero) · split (7 columns) | `figcaption` 13 px `text-secondary`, beginning "Render —" |
| **Placeholder mark** | inline `<mark class="placeholder">` | `surface-placeholder` fill, `text-primary`, 1 px dashed `border-control` outline; always visible |
| **Sequence stage** | desktop full bleed on `surface-deep` · phone 2:3 plate (`--size-plate` max) | caption cross-fade (`--duration-slow`, `--ease-in-out`), readout, a 1 px `border-counter` progress line |

## Motion tokens
| Token | Value | Use |
|---|---|---|
| `--ease-out` | cubic-bezier(0.22, 1, 0.36, 1) | sheet, header, focus |
| `--ease-in-out` | cubic-bezier(0.65, 0, 0.35, 1) | sequence captions |
| `--duration-fast` | 160 ms | hover colour, row hover |
| `--duration-base` | 280 ms | sheet, header state |
| `--duration-slow` | 600 ms | sequence caption cross-fade |

## Do / don't
- **Do:**
  - set h1s in Bodoni roman at full scale, and wine and dish names in Bodoni italic;
  - put exactly one counter line in each section and rest the content on it;
  - caption every render "Render — …";
  - use tabular figures for prices and hours;
  - keep the hours and the booking one click away.
- **Don't:**
  - use Bodoni below 22 px, bold, or in capitals (except the wordmark);
  - colour text or UI with `flame` or a wine colour;
  - add shadows to resting elements, gradients (except the hero scrim) or more translucent surfaces;
  - set three or more equal cards in a row;
  - use monospace or tracked-capital labels;
  - animate sections in.
