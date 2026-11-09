# atelier-north — Design system
> Owner: visual-designer (played by claude, delegated by dlesieur, 2026-11-08) · Source of values: `tokens.json` (build: `bin/deos tokens build atelier-north` → `design/build/tokens.css`, `theme.css`). Specimen: `concepts/a-hours.html`.
> `bin/deos tokens check atelier-north`: 62 tokens, 0 errors, 0 warnings, 8 of 8 contrast pairs passing (2026-11-08).

## Principles
1. **Paper and ink; light is the only colour.** The UI is `paper` and `ink`. `lamp` and `dusk` appear only where they stand for light.
2. **Hierarchy by size, not weight.** Cormorant Garamond 300 at ≥ 5× the body size carries the hierarchy. There is no bold display.
3. **Flat and exact.** No shadows, no rounded cards. Depth comes from overlap, the mat and 1 px rules.
4. **Every number has a unit,** and every image has a caption.

## Type roles & usage
| Role | Tokens | Element |
|---|---|---|
| Display | `--font-display` 300, `--text-h1`, `--leading-display`, `--tracking-display` | one `h1` per page, ≤ 13ch |
| Heading | `--font-display` 300, `--text-h2`, `--leading-heading`, `--tracking-heading` | `h2`, ≤ 18ch |
| Lead | `--font-display` 300 italic, `--text-lead`, `--leading-lead` | the intro sentence under a heading |
| Body | `--font-text` 400, `--text-body`, `--leading-body` | `p`, max width `--size-measure` |
| UI | `--font-text` 500, `--text-ui`, `--tracking-ui` | nav, buttons, form labels |
| Caption / meta | `--font-mono` 400, `--text-caption` / `--text-meta`, `--leading-caption`, `--tracking-caption`, `--color-muted` | `figcaption`, facts `dl`, readouts |
| Wordmark | `--font-display` 500, 18–20 px, `--tracking-wordmark`, caps | header and footer |

Fonts are self-hosted WOFF2 (OFL 1.1, licences in `public/fonts/`) with `font-display: swap`. The preloads are Cormorant Garamond 300 and Hanken Grotesk.

## Colour roles & contrast pairs
| Role | Token | Allowed on | Measured |
|---|---|---|---|
| Ground | `--color-paper` | — | — |
| Alternate ground | `--color-paper-deep` | closing band, footer | — |
| Text | `--color-ink` | paper / paper-deep | 14.06 / 12.84 |
| Secondary text | `--color-muted` | paper / paper-deep | 6.01 / 5.49 |
| Accent text, hover | `--color-lamp-ink` | paper / paper-deep | 5.00 / 4.56 |
| Inverse (button label) | `--color-paper` on `--color-ink` | — | 14.06 |
| Light mark (non-text) | `--color-lamp` | dots, progress line | never text |
| Sky band (non-text) | `--color-dusk` | decorative | never text |
| Text on image | `--color-on-image` over `--color-scrim` | image captions | 14.7 on full ink; verified on render |
| Focus ring | `--color-focus` (= lamp-ink) | everywhere | 5.00 on paper |

## Light & elevation model
- **One plane.** Paper is the page; images sit *in* it, framed by the mat.
- **No `box-shadow` anywhere.** Separation comes from 1 px `--color-rule` lines and spacing.
- Header over content (sticky after the hero): paper background plus a 1 px bottom rule.
- The mobile menu sheet: full-height paper at `--z-sheet`.
- **Scrim:** a gradient from transparent to `--color-scrim`, only under text that sits on an image, and only on the 40% of the image nearest the text.

## Spacing & density
- **Scale (px):** 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128, as `--spacing-2xs` … `--spacing-5xl`.
- **Layout:**
  - `--spacing-section` (72–160 px) between sections;
  - `--spacing-margin` (20–64 px) for the outer margin;
  - `--spacing-gutter` (16–24 px) between columns;
  - `--spacing-mat` (16–48 px) for the hero and image mat.
- **Grid:** 12 columns on desktop (≥ 1024 px), 8 on tablet (768–1023 px), 4 on mobile.
- **Density:** low. At most 4 sentences per paragraph and at most 3 paragraphs per text column.

## Radius, borders, shadows
- Radius `--radius-none` everywhere. `--radius-hair` (2 px) applies only to buttons and form fields.
- Borders: 1 px `--color-rule` for rules, list separators and field outlines (`--color-muted` when focused).
- Shadows: **none** (no shadow tokens are defined, on purpose).

## Components (variants × states: default / hover / focus-visible / active / disabled / loading / error)
| Component | Variants | States |
|---|---|---|
| **Button** | primary: ink fill, paper label, hair radius, 15 px/500, padding 15 × 22, min height 44 · secondary: 1 px ink outline | hover: fill `--color-lamp-ink` (primary) or label `--color-lamp-ink` (secondary) · focus-visible: 2 px `--color-focus` outline, 4 px offset · active: translateY(1px) · disabled: muted label, rule border, `cursor: not-allowed` · loading: label "Sending…", `aria-busy` |
| **Text link** | inline (underline, 1 px) · arrow link "Read the project →" | hover: `--color-lamp-ink` with a thicker 2 px underline · focus-visible: as button · visited: unchanged |
| **Nav item** | desktop text · mobile sheet h2-sized | current: `aria-current="page"` plus a 1 px underline · hover / focus as text link |
| **Menu toggle** | text "Menu" / "Close" | 44 × 44 px minimum, `aria-expanded` |
| **Field** | text, email, select, textarea | default: 1 px rule bottom border, label above (15 px/500) · focus-visible: 2 px focus outline · error: message below in `--color-lamp-ink`, prefixed "Error:", `aria-invalid`, `aria-describedby` · disabled: muted |
| **Figure** | framed (mat) · inline | `figcaption` mono 12 px muted, starting "Study —" |
| **Facts list** | `dl` in a 2-column grid of mono `dt` / body `dd` | — |
| **Project row** (index) | name (h3 display) · place · year · programme | hover (desktop pointer): a thumbnail appears beside the row, and the name turns `--color-lamp-ink` · focus-visible as link |
| **Sun readout** | mono "sun 6.0° · E" | live text; `aria-live="off"` (decorative duplicate of the captions) |

## Motion tokens
| Token | Value | Use |
|---|---|---|
| `--ease-out` | cubic-bezier(0.22, 1, 0.36, 1) | reveals, menu sheet, hovers |
| `--ease-in-out` | cubic-bezier(0.65, 0, 0.35, 1) | sequence caption cross-fades |
| `--duration-fast` | 160 ms | hover colour |
| `--duration-base` | 280 ms | menu sheet, focus transitions |
| `--duration-reveal` | 800 ms | clip/mask reveals (brief: < 900 ms) |
| `--duration-slow` | 1100 ms | sequence caption fades |

## Do / don't
- **Do:**
  - set headlines in Cormorant 300 at full scale;
  - caption every image;
  - let images meet the paper with no border;
  - align a spread's text to the image bottom.
- **Don't:**
  - add shadows, gradients (except the scrim) or rounded cards;
  - colour text with `--color-lamp` or `--color-dusk`;
  - set a row of three or more equal cards;
  - use any font other than the three families;
  - use bold weights in the display face.
