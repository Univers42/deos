# riser — Design system
> Owner: visual-designer (played by claude, delegated by dlesieur, 2026-11-09) · Source of values: `tokens.json` (build: `bin/deos tokens build riser` → `design/build/tokens.css` + `theme.css`; 94 tokens, 0 errors, 0 warnings on 2026-11-09). Specimen: `concepts/specimen.html` (rendered to `concepts/shots/specimen/`).

## Principles
1. **The object is the only image.** The UI is flat: one ground, ink, one accent. No UI shadows, gradients, textures, glass panels or cards. Depth belongs to the renders and the live model.
2. **Lines are measurements.** A 1 px `--color-line-measure` line always dimensions the object or leads to a part and carries its number. Table rows use `--color-line-rule`. Nothing else draws a line.
3. **Numbers are set in mono, words in grotesk.** Martian Mono carries values and units only (`tabular-nums`); Schibsted Grotesk carries everything else.
4. **One accent, used for action and selection.** Cobalt (the seal) marks the primary button, focus, the selected finish and the active part number. Never text paragraphs, never large fields.
5. **Tokens are the only raw values.** Anything missing comes back here.

## Type roles & usage
| Role | Token(s) | Family / weight | Use | Don't |
|---|---|---|---|---|
| Display | `--text-h1`, `--leading-display` 0.94, `--tracking-display` −0.035em | `--font-display` 800 | one h1 per page, ≤ 3 lines at 1440 | italic, caps, accented words |
| Heading | `--text-h2`, `--leading-heading` 1.0, `--tracking-heading` −0.03em | 800 | section headings, ≤ 2 lines | more than one per section |
| Subhead | `--text-h3`, `--leading-h3` 1.25 | 500 | part names, step names, form legends | for sentences longer than 8 words |
| Body | `--text-body`, `--leading-body` 1.55 | `--font-text` 400 | paragraphs, `max-inline-size: var(--size-measure)` (64ch) | justified text, measure over 68ch |
| UI | `--text-ui`, `--leading-ui` | 500 | buttons, nav, radio labels | caps |
| Data | `--text-data` 14 px, `--leading-data` 1.5, `--tracking-mono` | `--font-mono` 400 | specification values, part sizes | headings, sentences |
| Caption / unit | `--text-caption` 12 px, `--text-meta` 13 px | mono 400 | render captions ("Render — …"), dimension labels, placeholders | body copy |
| Readout | `--text-readout` | mono 500, `tabular-nums` | the live "{ml} ml" in Watch it rise, the angle readout | static numbers |
| Wordmark | `--tracking-wordmark` 0.14em | display 800, caps, 20–22 px | "RISER" | any other caps |

**Scale:** 12 px → 104 px (8.7×). h1 ÷ body: 5.1 at 1440, 2.7 at 390. **Fonts:** self-hosted WOFF2, latin subset: Schibsted Grotesk 400/500/800 (OFL) and Martian Mono 400/500 (OFL); licence files in `concepts/fonts/` travel with them.

## Colour roles & contrast pairs
| Role | Token | Value | Contrast (measured by `tokens check`) |
|---|---|---|---|
| Page | `--color-surface-page` | oklch(0.955 0.004 250) | — |
| Parts band | `--color-surface-sunken` | oklch(0.925 0.006 250) | — |
| Text | `--color-text-primary` | oklch(0.24 0.02 255) | 14.43 on page · 13.18 on sunken |
| Secondary text | `--color-text-secondary` | oklch(0.47 0.015 255) | 5.98 on page · 5.47 on sunken |
| Button label | `--color-text-on-accent` | oklch(0.985 0.002 250) | 6.98 on accent · 9.02 on press |
| Dimension lines | `--color-line-measure` | = text primary | 14.43 (graphics ≥ 3) |
| Table rows, header underline | `--color-line-rule` | oklch(0.84 0.008 250) | decorative, never a boundary |
| Control boundaries | `--color-line-control` | oklch(0.62 0.012 255) | 3.19 on page (≥ 3, WCAG 1.4.11) — **page only**: on sunken it is 2.92, so no controls sit on the sunken band |
| Accent | `--color-accent-default` / `--color-accent-press` | oklch(0.46 0.15 260) / oklch(0.40 0.14 260) | 6.39 on page · 5.84 on sunken |
| Focus | `--color-focus` | = accent | 6.39 on page |
| Error | `--color-status-danger` | oklch(0.50 0.17 27) | 5.75 on page; icon and border only, the message is `text-primary` |

**Area rule:** accent ≤ 5% of any viewport; page ≥ 60%; the product render counts as image mass.

## Light & elevation model
- **No UI elevation.** There is no `shadow` token group on purpose: the art direction forbids UI shadows (ART_DIRECTION.md, Light and elevation). The header separates by a 1 px `--color-line-rule` line; the mobile menu sheet covers the page fully (no floating layer); focus is a ring, not a glow.
- **The product's light** is defined once, in the asset pipeline, and shared by the renders and the live model: the cool studio HDRI (key above-left-front), Khronos PBR Neutral tone mapping, the page colour behind and through the glass, and one soft contact shadow directly under the object (render pass at 0.6 opacity; live `ContactShadows` matched, TECHNICAL_SPEC.md).
- **Forced colours:** every boundary is a real border (buttons have `border: 1px solid transparent`, so they keep an outline), and focus uses `outline`.

## Spacing & density
- 4 px base, 2 px grid: `--spacing-2xs` 4 → `--spacing-5xl` 128.
- Section padding `--spacing-section` (72 px at 390 → 160 px at ≥ 1440); never less than 120 px at 1440.
- Outer margin `--spacing-margin`; gutter `--spacing-gutter` 24 px; 12 / 8 / 4 columns at ≥ 1024 / 768–1023 / < 768 (`--breakpoint-*`).
- Rows in tables and lists: `--spacing-md` vertical padding, 1 px rule between.
- Density is low on the home page (one idea per viewport) and medium in the specification and spare-parts tables.

## Radius, borders, shadows
- `--radius-none` everywhere except: buttons and inputs `--radius-hair` (2 px); finish swatches `--radius-swatch` (circles: they show a material sample).
- Borders: `--border-hair` 1 px; focus ring `--border-focus` 2 px at `--border-focus-offset` 3 px.
- Shadows: none in the UI (see above).

## Components (variants × states: default / hover / focus-visible / active / disabled / loading / error)
| Component | Variants | Default | Hover | Focus-visible | Active | Disabled | Loading / error |
|---|---|---|---|---|---|---|---|
| Button | primary (accent fill), secondary (1 px `text-primary` border, transparent) | primary: accent fill, on-accent label, 2 px radius, 52 px tall desktop / 48 px phone | primary → `accent-press`; secondary → fill `text-primary`, label `surface-page` | 2 px `focus` outline, 3 px offset | translateY(1 px) | `surface-sunken` fill, `text-secondary` label, `line-rule` border, `cursor: not-allowed` | register form: label "Registering…" + `aria-busy`, ≤ 1 s in the demo |
| Text link | inline, standalone | `text-primary`, 1 px underline at 5 px offset | 2 px underline | outline as button | — | — | — |
| Icon button (turn left/right) | — | 44 × 44 px, 1 px `line-control` border, 2 px radius, line icon 20 px in `text-primary`, visually hidden label | border `text-primary` | outline | translateY(1 px) | hidden when there is no live model (not greyed) | — |
| Toggle button (take apart) | — | as secondary button, `aria-pressed="false"` | as secondary | outline | — | — | pressed: fill `text-primary`, label `surface-page`, text "Put it together" |
| Finish swatch radio | Body (Steel, Graphite), Handle and knob (Walnut, Ash) | 28 px circle filled with `--color-material-{steel|graphite|walnut|ash}` (sampled from the renders), 1 px `line-control` ring, text label beside it (never colour alone) | ring `text-primary` | outline around swatch + label | — | — | checked: 2 px `accent-default` ring at 2 px gap, label 500 |
| Text input (email) | — | 48 px tall, 1 px `line-control` border, 2 px radius, `surface-page` fill, label above in `text-ui` 500 | border `text-primary` | outline | — | `surface-sunken` | error: border `status-danger`, icon + message below in `text-primary`, `aria-invalid`, `aria-describedby` |
| Dimension line | vertical (height), leader (to a part or a printed line) | 1 px `line-measure`, 13 px end ticks, label in mono `text-caption` | — | — | — | — | — |
| Readout | angle, ml | mono 500 `text-readout` (ml) or `text-caption` (angle), `tabular-nums` | — | — | — | — | live region (polite) announces settled values only |
| Spec / parts row | — | label in grotesk 500, value in mono `text-data`, 1 px `line-rule` below | — | — | — | — | placeholder values: `[PLACEHOLDER: …]` in `text-secondary` mono |
| Part number | — | mono `text-meta` in `text-secondary` | — | — | — | — | active (hovered or focused row, or the part under the pointer in the exploded still): `accent-default` |
| Header | — | 64 px, `surface-page`, 1 px `line-rule` bottom | — | — | — | — | — |
| Menu sheet (phone) | — | full-height `surface-page`, links at `text-h2` | — | first link focused on open | — | — | — |

## Motion tokens
| Token | Value | Use |
|---|---|---|
| `--duration-fast` | 140 ms | colour and underline changes |
| `--duration-base` | 240 ms | finish swap, menu sheet, still swaps |
| `--duration-slow` | 600 ms | poster → live canvas crossfade |
| `--duration-explode` | 900 ms | take apart / put together |
| `--ease-out` | cubic-bezier(0.2, 0, 0, 1) | UI |
| `--ease-out-expo` | cubic-bezier(0.16, 1, 0.3, 1) | crossfade, explode |
Under `prefers-reduced-motion: reduce` every duration is 0 and the live model is not mounted (INTERACTIONS.md).

## Do / don't
| Do | Don't |
|---|---|
| Put the object on the page colour with nothing around it | Frame renders in boxes, cards or rounded panels |
| Draw a line only when it measures something, and label it | Use rules as decoration or section dividers |
| Set every number in Martian Mono with its unit | Mix proportional and mono digits in a table |
| Keep cobalt for the one primary action, focus and selection | Colour headings, links or icons cobalt |
| Show placeholders as `[PLACEHOLDER: …]` in `text-secondary` mono | Hide unknowns or invent a price |
| Use the four finish stills as the no-WebGL fallback | Grey out the viewer when WebGL is missing |
