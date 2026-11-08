---
title: Typography as Brand Voice
id: foundations/typography
load_when: choosing typefaces or a font pairing, setting a type scale or fluid type, headline/hero type treatment, body text and measure, numerals and OpenType, uppercase labels, "looks generic / Inter look / template", reviewing typography in a critique
rubric: [typography, originality, art_direction, readability, accessibility, token_adherence, performance]
sources: [~/.claude/plugins/cache/ui-ux-pro-max-skill/ui-ux-pro-max/2.6.2/src/ui-ux-pro-max/data/google-fonts.csv (family names, axes list, popularity rank; read 2026-11-08), https://github.com/google/fonts (licence folder ofl/ and METADATA.pb axis ranges, fetched 2026-11-08), https://api.fontshare.com/v2/fonts (Fontshare names, license_type, axes; fetched 2026-11-08), https://www.fontshare.com/licenses/itf-ffl (JS-rendered, terms NOT read), https://www.w3.org/TR/WCAG22/ (1.4.3, 1.4.12; fetched 2026-11-08), modern-web-guidance guides/visual-design/{typography,improve-text-layout-and-legibility,visually-stable-font-fallbacks,visually-stable-mixed-fonts,precise-text-alignment}.md (Apache-2.0), .design-engineering/scripts/checks/inpage.ts (template tells), .design-engineering/research/07-creator-forensics.md §4, Anthropic frontend-design SKILL.md (Apache-2.0; ideas adapted, short quotes attributed), XIAS taste/design-taste.md (MIT, © 2026 Thientan Soparat; ideas adapted), https://utopia.fyi (fluid-scale method; not fetched, UNVERIFIED)]
---
# Typography as Brand Voice

"MWG" = modern-web-guidance guides under `~/.claude/plugins/cache/claude-plugins-official/modern-web-guidance/0.0.194/skills/modern-web-guidance/guides/visual-design/` (Apache-2.0). "CSV" = the Google Fonts CSV in `sources`. "Pop #" = that CSV's Popularity Rank (1 = most used). Written 2026-11-08; the CSS recipes were parsed and their computed values checked in headless Chromium 158 (Playwright 1.65) that day (`hanging-punctuation` is ignored there: Safari only).

## Why it matters
- Type is the first brand signal a visitor reads and the cheapest to get right. Anthropic's skill: "Typography carries the personality of the page" (frontend-design SKILL.md).
- The defaults are measurable. CSV ranks: Roboto #2, Open Sans #3, Inter #7, Montserrat #8, Poppins #9, Lato #10, Oswald #18, Raleway #22, Playfair Display #25, DM Sans #26. Pick from the top 50 and the page looks like every other page.
- The DEOS critic already flags it (`scripts/checks/inpage.ts`): `default-typography` when only default families are used (list at line 14: inter, roboto, arial, helvetica, system-ui, open sans, poppins, montserrat, lato…); `default-display-font` when h1/h2 use one (263); `weak-scale-contrast` when the largest heading is < 2.5× body on desktop (272); `eyebrow-labels` when ≥ 4 small tracked uppercase labels sit above headings (274); long lines > 95 characters and short lines < 28 characters (131–132).

## Principles
1. **Voice first, family second.** Write the brand's three adjectives from the brief, translate them into structural traits (stress, contrast, width, aperture, terminals, x-height), and only then pick a family. The brief's own words win: if it names a typeface, use it.
2. **Pair by contrast of structure, not by "serif + sans".** Two faces should differ on one or two axes (construction, width, weight, contrast, era) and agree on the rest (x-height, proportion, mood). Playfair Display + Montserrat is serif + sans and still a template.
3. **One family with range beats two weak ones.** Variable width/optical-size families (Mona Sans, Bricolage Grotesque, Fraunces, Newsreader) give display/body contrast inside one voice. Maximum two families; a mono is a third only when the content has data or code.
4. **Display is an image; body is a tool.** Display type is set by eye: tight leading, negative tracking, high optical size, set as a composition. Body type is set for reading: 60–75ch, 1.5+ leading, no tricks.
5. **Spend boldness once.** One typographic gesture per page (an oversized serif, an ultra-condensed stack, a width shift on scroll). Everything else stays quiet (adapted from SKILL.md "spend your boldness in one place").
6. **Accessibility is the floor:** rem units, zoom to 200%, WCAG 2.2 text spacing (1.4.12: line-height 1.5, paragraph spacing 2×, letter-spacing 0.12em, word-spacing 0.16em must not break the layout), contrast per `foundations/color-and-light`.

## Decisions & defaults

### Voice → structure → candidates
| Brand voice (brief words) | Structural traits | Start from |
|---|---|---|
| Literary, heritage, considered | old-style or transitional serif, diagonal stress, moderate contrast | Libre Caslon, Newsreader, Source Serif 4, Brygada 1918 |
| Fashion, luxury, nocturnal | Didone: vertical stress, hairline contrast at high optical size | Bodoni Moda, Playfair (opsz 5–1200), Gloock, Zodiak |
| Warm, crafted, food, hospitality | soft old-style, ball terminals, quirky | Fraunces (SOFT/WONK axes), Young Serif, Gambetta |
| Precise, engineered, Swiss | neo-grotesk, closed apertures, even stroke | Switzer, Schibsted Grotesk, Hanken Grotesk, General Sans |
| Candid, human, approachable | humanist sans, open apertures, calligraphic stress | Commissioner, Alegreya Sans, Source Sans 3 |
| Loud, cultural, poster, sport | extreme width (condensed or extended), heavy weight | Big Shoulders, Anybody, Six Caps, Clash Display, Panchang |
| Technical, archival, data | monospace or grotesk-mono | Martian Mono, Fragment Mono, JetBrains Mono |
| Playful, irreverent | odd proportions, variable "gimmick" axes | Recursive (CASL), Climate Crisis (YEAR), Cabinet Grotesk |

### Pairing patterns (contrast axis → shared trait)
| Pattern | Example | Contrast | Shared |
|---|---|---|---|
| Didone display + neo-grotesk body | Bodoni Moda opsz 96 / Switzer | stroke contrast, construction | vertical stress, rational skeleton |
| Condensed display + book serif body | Big Shoulders 800 / Literata | width, construction | large x-height |
| Soft serif display + grotesk UI | Fraunces SOFT 100 opsz 144 / Hanken Grotesk | warmth vs neutrality | moderate x-height |
| One family, width contrast | Mona Sans wdth 125 wght 900 / wdth 100 wght 400 | width, weight | everything else |
| One family, optical contrast | Newsreader opsz 72 display / opsz 16 body + mono for data | optical size | design DNA |
| Designed siblings | Instrument Serif (display only, 400 + italic) / Instrument Sans | construction | same designers (CSV: Fuenzalida, Egstad) |
| Casual / mono switch | Recursive CASL 1 headings / MONO 1 code | formality | skeleton |
- Test: set both at the same size, "Hamburgefonstiv 0123", side by side. If x-heights differ by > 10%, normalise with `font-size-adjust` (MWG visually-stable-mixed-fonts.md) or choose again.
- Never pair two faces from the same category that differ only slightly (two geometric sans, two Garamonds): it reads as a mistake, not a choice.

### Curated shortlist (free, verified 2026-11-08)
Licence: **GF** = Google Fonts, every family below sits in google/fonts `ofl/` = SIL OFL 1.1 (checked by HTTP 200 on `ofl/<family>/METADATA.pb`). **FS** = Fontshare, `license_type: itf_ffl` (ITF Free Font License) from the Fontshare API; the FFL terms page is JS-only and was not read, so commercial/web terms are UNVERIFIED: read https://www.fontshare.com/licenses/itf-ffl before shipping and self-host. Axis ranges come from METADATA.pb (GF) or the API (FS). Visual descriptions are from training memory: open the specimen before committing.

**Editorial serif**
| Family | Src | Axes | Voice / best use | Watch |
|---|---|---|---|---|
| Fraunces | GF | opsz 9–144, wght 100–900, SOFT 0–100, WONK 0–1 | warm "soft old-style"; hospitality, food, craft display | pop #215; SOFT 100 + WONK 1 together reads cute, use one |
| Newsreader | GF | opsz 6–72, wght 200–800 | news/long-read serif (Production Type); one-family editorial | needs real italics loaded |
| Source Serif 4 | GF | opsz 8–60, wght 200–900 | sober transitional; docs, research, institutions | neutral: put the voice in scale |
| Literata | GF | opsz 7–72, wght 200–900 | book serif; long-form reading body | heavy for UI labels |
| Bodoni Moda | GF | opsz 6–96, wght 400–900 | Didone; fashion, jewellery, nightlife | hairlines vanish < 20px; never body |
| Playfair | GF | opsz 5–1200, wdth 87.5–112.5, wght 300–900 | the 2023 variable family, extreme hairlines at huge opsz | not Playfair Display (pop #25, the default "luxury") |
| Libre Caslon Display / Text | GF | static | literary, publishing, heritage law/finance | Display is one weight |
| Brygada 1918 | GF | wght 400–700 | revived 1918 face; heritage, institutions, Cyrillic/Greek | less known, check italics |
| Zodiak | FS | wght | high-contrast serif with display presence | look from memory: check specimen |
| Gambetta | FS | wght (roman + italic) | text serif with sharp, calligraphic details | look from memory: check specimen |

**Grotesk / neo-grotesk**
| Family | Src | Axes | Voice / best use | Watch |
|---|---|---|---|---|
| Schibsted Grotesk | GF | wght 400–900 | newsroom grotesk (Henrik Kongsvoll); editorial UI | pop #88 |
| Hanken Grotesk | GF | wght 100–900 + italics | warm-neutral Inter replacement for UI and body | quiet: needs a display partner |
| Familjen Grotesk | GF | wght 400–700 | idiosyncratic Scandinavian grotesk; studios, culture | quirks show at body size |
| Bricolage Grotesque | GF | opsz 12–96, wdth 75–100, wght 200–800 | ink-trap character at display opsz, calm at text | pop #81, trend #370: becoming a default |
| Mona Sans (+ Hubot Sans) | GF | wdth 75–125, wght 200–900 | one-family width contrast; tech with personality | GitHub association |
| Instrument Sans | GF | wdth 75–100, wght 400–700 | crisp product sans; pairs with Instrument Serif | the pair is a 2024–25 startup look (UNVERIFIED trend) |
| Switzer | FS | wght | rational neo-grotesk; architecture, finance | neutral by design |
| General Sans | FS | wght | clean neo-grotesk, slightly rounder | Fontshare's most-copied look (UNVERIFIED) |
| Cabinet Grotesk | FS | wght | quirky display grotesk; agencies, culture | display only |

**Humanist**
| Family | Src | Axes | Voice / best use | Watch |
|---|---|---|---|---|
| Commissioner | GF | wght 100–900, slnt −12–0, FLAR 0–100, VOLM 0–100 | FLAR moves sans → flared/glyphic: one family from UI to display | custom axes need `font-variation-settings` |
| Alegreya Sans | GF | static, 14 styles | calligraphic humanist; pairs with Alegreya serif | |
| Source Sans 3 | GF | wght 200–900 | dependable humanist workhorse | pop #61 |
| Atkinson Hyperlegible Next | GF | wght 200–800 | legibility-first letterforms; health, public sector, accessibility-led brands | |
| Recursive | GF | wght 300–1000, slnt −15–0, CASL 0–1, MONO 0–1, CRSV 0–1 | linear → casual → mono in one file | playful: wrong for sober briefs |

**Mono**
| Family | Src | Axes | Voice / best use | Watch |
|---|---|---|---|---|
| Martian Mono | GF | wdth 75–112.5, wght 100–800 | wide technical mono that holds display sizes | |
| Fragment Mono | GF | static (400 + italic) | grotesk-flavoured mono (URW Design Studio) | one weight |
| JetBrains Mono | GF | wght 100–800 | code blocks; ligatures | pop #136, dev-tool cliché for display |
| IBM Plex Mono | GF | static, 14 styles | corporate-technical | strong IBM association |
| Azeret Mono | GF | wght 100–900 | widest weight range; data-dense UI | |

**Display**
| Family | Src | Axes | Voice / best use | Watch |
|---|---|---|---|---|
| Gloock | GF | static | high-contrast display serif; editorial covers | one style |
| Big Shoulders | GF | opsz 10–72, wght 100–900 | condensed civic grotesk; sport, events, signage | the 2025 family; "Big Shoulders Display" is not in the CSV |
| Anybody | GF | wdth 50–150, wght 100–900 | extreme width range; scroll-driven width shifts | |
| Six Caps | GF | static | ultra-condensed caps; poster stacks | caps only, ≥ 64px |
| Syne | GF | wght 400–800 | art-world voice; width grows with weight | pop #245 |
| Climate Crisis | GF | YEAR 1979–2050 | weight "melts" along the axis; activism, data stories | concept font: one use |
| Clash Display | FS | wght | sharp display grotesk; fashion-tech, launches | widely used on Fontshare sites (UNVERIFIED) |
| Panchang | FS | wght | extended grotesk; headlines with presence | wide: short words only |
| Tanker | FS | single style | heavy condensed; posters, music | no weights |

### The "new defaults" list (legitimate, but not neutral)
Popular alternatives that now read as a look of their own: Space Grotesk (#93), DM Sans (#26), Manrope (#38), Outfit (#44), Figtree (#45), Plus Jakarta Sans (#69), Urbanist (#121), Cormorant Garamond (#113), Instrument Serif (#147), Unbounded (#183), Geist (#192), Satoshi (FS). Use them when the brief points there, not as the escape from Inter.

### Type scale: ratio by brand
| Ratio | Name | Use |
|---|---|---|
| 1.125–1.2 | major second → minor third | dense product UI, dashboards, docs |
| 1.25 | major third | general marketing, SaaS |
| 1.333 | perfect fourth | editorial, portfolio |
| 1.5–1.618 | fifth → golden | poster, fashion, campaign pages (few steps) |
- Use a **smaller ratio at the minimum viewport and a larger one at the maximum** (the Utopia method, utopia.fyi, UNVERIFIED this session): headings grow faster than body.
- **Extreme contrast is the premium lever.** Desktop heading/body ≥ 2.5× is the critic floor; ≈ 4× is the premium default (`craft/premium-principles`); poster pages 6–9× with a single display line.
- **Weight contrast:** pair far weights (800–900 with 300–400). Adjacent weights (500 next to 600) look like an error. Light weights (≤ 300) only at ≥ 32px on high-contrast ground.
- Keep the max/min ratio of any one `clamp()` ≤ 2.5 so 200% zoom still reaches 2× (rule of thumb from Maxwell Barvian, Smashing Magazine 2023, UNVERIFIED this session). The scale below obeys it.

### Tracking and leading by size (house defaults, tune by eye)
| Size band | line-height | letter-spacing | Notes |
|---|---|---|---|
| ≤ 13px captions, labels | 1.4–1.5 | +0.01em | +0.06–0.12em if uppercase |
| 15–20px body | 1.5–1.7 | 0 | serif body +0.05 leading vs sans; never negative |
| 20–32px subheads | 1.25–1.35 | 0 to −0.01em | |
| 40–72px headlines | 1.05–1.15 | −0.01 to −0.025em | XIAS: display 1.05–1.15 |
| 80–200px display | 0.88–1.0 | −0.02 to −0.05em (grotesk); −0.01 to −0.02em (serif) | high-opsz Didones need none |
- Track in `em` so it scales with fluid size. Dark backgrounds: add +0.01em and drop one weight step (light text on dark looks bolder).

### Measure
- Body 60–75ch (`max-inline-size: 65ch`); MWG caps at 80ch; serif can run slightly longer than sans with more leading (SKILL.md).
- `ch` is the width of "0"; most proportional faces fit more than 65 real characters into `65ch`. Confirm in the screenshot: the critic counts characters per line (> 95 fails).
- Headlines: 10–20ch per line; never more than 3 lines on desktop (XIAS). If it wraps to 5, shorten the copy or widen the box.

### Wrapping
- `text-wrap: balance` on h1–h4, pull quotes, captions: Baseline since 2024-05-13; limited to ~6 lines in Chromium, 10 in Firefox (MWG improve-text-layout).
- `text-wrap: pretty` on `p, li, blockquote`: Chrome 117+, Safari 26+, not Firefox (MWG). Harmless fallback.
- Never on `*` (cost) and not `balance` on boxes with a visible background (leaves an empty right edge).

### Optical size, variable axes
- `font-optical-sizing: auto` (default) maps `opsz` to the font size, so Newsreader at 72px gets display cuts automatically.
- Override deliberately: high `opsz` at moderate sizes for sharper, more fashion contrast; lower `opsz` for small light-on-dark text (sturdier strokes).
- Registered axes use their properties: `font-weight` (wght), `font-stretch` (wdth, %), `font-style: oblique −12deg` (slnt). Custom axes (SOFT, WONK, FLAR, CASL, YEAR) need `font-variation-settings`, which does not cascade per axis: setting one resets the others. Drive each axis from its own custom property (Recipe 4).

### OpenType and numerals
| Content | Setting |
|---|---|
| Prices, tables, timers, stats | `font-variant-numeric: tabular-nums lining-nums` |
| Numbers inside serif prose | `oldstyle-nums proportional-nums` (if the font has `onum`) |
| Codes, IDs | `slashed-zero` |
| Fractions in recipes or specs | `diagonal-fractions` |
| Acronyms in running text | `font-variant-caps: all-small-caps` + `font-synthesis: none` (no fake small caps) |
| Uppercase lines | `font-feature-settings: "case"` (raises hyphens, brackets, @ to cap height) |
| Stylistic sets | `font-feature-settings: "ss01"`: check the font's feature list first (Fontshare API `features`; for GF, wakamaifondue.com, UNVERIFIED) |
- Prefer `font-variant-*` over `font-feature-settings`: the latter also resets unrelated features when overridden.

### Uppercase rules
- Uppercase only for ≤ 4 words: nav, buttons in a deliberate system, a single display line. Never body, never long headings.
- Track uppercase +0.05–0.12em; switch on `case`. Write source text in sentence case and apply `text-transform: uppercase` so copy, translation and assistive tech get normal text.
- A tracked all-caps eyebrow above every heading is a top generated-page tell (SKILL.md; critic `eyebrow-labels`). Use one only where it carries real information.
- MWG: do not use all-caps for emphasis; use weight, and `<em>`/`<strong>` when semantic.

### Escaping the Inter/Roboto look
1. Do not open with the default. Build the voice table above, pick 3 candidates from the shortlist, set the real headline in each, choose with screenshots.
2. Product UI may legitimately need a neutral sans (Inter is excellent at UI sizes). Then the voice goes into the display face, the scale ratio, extreme weight contrast, tracking and numerals, and Inter stays below 20px.
3. Swaps by role: Inter/Roboto UI → Hanken Grotesk, Schibsted Grotesk, Switzer, Mona Sans. Montserrat/Poppins headline → Bricolage Grotesque, Familjen Grotesk, Cabinet Grotesk, or a serif. Lato/Open Sans body → Source Sans 3, Commissioner. Playfair Display/Cormorant "luxury" → Bodoni Moda, Playfair (opsz), Libre Caslon, Gloock.
4. A distinctive family set timidly still looks templated: scale contrast < 2.5×, all weights at 400–600, default tracking on display, no italics. Fix the setting, not only the family.
5. One typographic signature that the brand can own: a width shift, a cut-in italic, a stacked condensed lockup, a numeric style. Repeat it on every page.

## Recipes

### 1. Tokens (tokens.json → CSS variables; engine in `engineering/design-tokens`)
```json
{
  "font": {
    "display": { "$type": "fontFamily", "$value": ["Fraunces", "Fraunces Fallback", "Georgia", "serif"] },
    "body":    { "$type": "fontFamily", "$value": ["Hanken Grotesk", "Hanken Grotesk Fallback", "system-ui", "sans-serif"] },
    "mono":    { "$type": "fontFamily", "$value": ["Martian Mono", "ui-monospace", "monospace"] }
  },
  "text": {
    "body":       { "$type": "typography", "$value": { "fontSize": "clamp(1rem, 0.958rem + 0.185vw, 1.125rem)", "lineHeight": "1.6", "letterSpacing": "0em", "fontWeight": "400" } },
    "h1":         { "$type": "typography", "$value": { "fontSize": "clamp(2.488rem, 1.739rem + 3.329vw, 4.735rem)", "lineHeight": "1.05", "letterSpacing": "-0.02em", "fontWeight": "700" } },
    "display-xl": { "$type": "typography", "$value": { "fontSize": "clamp(3.5rem, 1.75rem + 7.778vw, 8.75rem)", "lineHeight": "0.92", "letterSpacing": "-0.035em", "fontWeight": "800" } }
  }
}
```
Emits `--text-h1`, `--text-h1--line-height`, `--text-h1--letter-spacing`, `--text-h1--font-weight` (design-tokens.md). The engine's type-scale span check skips `clamp()` sizes, so a fully fluid scale triggers its span warning: expected; verify the span in the screenshot instead (critic `weak-scale-contrast`).

### 2. Fluid scale: body 16→18px, ratio 1.2→1.333, viewport 360→1440px (computed 2026-11-08)
```css
:root {
  --text-xs: 0.75rem;                                           /* 12px fixed: never smaller */
  --text-sm: 0.875rem;                                          /* 14px fixed */
  --text-body: clamp(1rem, 0.958rem + 0.185vw, 1.125rem);       /* 16 → 18 */
  --text-lg: clamp(1.2rem, 1.1rem + 0.444vw, 1.5rem);           /* 19.2 → 24 */
  --text-h4: clamp(1.44rem, 1.254rem + 0.828vw, 2rem);          /* 23 → 32 */
  --text-h3: clamp(1.728rem, 1.416rem + 1.387vw, 2.664rem);     /* 27.6 → 42.6 */
  --text-h2: clamp(2.074rem, 1.581rem + 2.19vw, 3.552rem);      /* 33.2 → 56.8 */
  --text-h1: clamp(2.488rem, 1.739rem + 3.329vw, 4.735rem);     /* 39.8 → 75.8: 4.2× body */
  --text-display: clamp(2.986rem, 1.878rem + 4.926vw, 6.311rem);/* 47.8 → 101 */
  --text-display-xl: clamp(3.5rem, 1.75rem + 7.778vw, 8.75rem); /* 56 → 140, max/min = 2.5 */
}
/* slope = (max − min) / (1440 − 360); intercept = min − slope × 360; vw term = slope × 100.
   Product UI variant: body 15→16px, ratio 1.125→1.2. Always rem + vw, never vw alone (MWG). */
```

### 3. Base setting
```css
body { font: var(--text-body)/1.6 var(--font-body); font-kerning: normal; font-size-adjust: from-font; }
h1, h2, h3, h4 { font-family: var(--font-display); text-wrap: balance; }
h1 { font-size: var(--text-h1); line-height: var(--text-h1--line-height); letter-spacing: var(--text-h1--letter-spacing);
     font-weight: var(--text-h1--font-weight); max-inline-size: 18ch; }
.prose { max-inline-size: 65ch; }
.prose :is(p, li, blockquote) { text-wrap: pretty; hanging-punctuation: first; } /* hanging-punctuation: Safari only (UNVERIFIED) */
.prose p + p { margin-block-start: 1em; }
.figures, table, .price { font-variant-numeric: tabular-nums lining-nums; }
.label-caps { text-transform: uppercase; letter-spacing: 0.08em; font-feature-settings: "case"; font-size: var(--text-xs); }
abbr { font-variant-caps: all-small-caps; letter-spacing: 0.04em; font-synthesis: none; }
```

### 4. Variable axes through custom properties
```css
.display {
  --font-soft: 100; --font-wonk: 0;                   /* Fraunces custom axes */
  font-family: var(--font-display);
  font-weight: 800; font-optical-sizing: auto;
  font-variation-settings: "SOFT" var(--font-soft), "WONK" var(--font-wonk);
}
.display--sharp { --font-soft: 0; }                    /* changes one axis, keeps the other */
.wide-hero { font-family: "Mona Sans"; font-stretch: 125%; font-weight: 900; }
```
Axis changes reflow text; animate width/weight only on short display lines, never body, and gate with `prefers-reduced-motion`.

### 5. Loading without layout shift (details: `engineering/react-next`, `engineering/performance`)
```css
@font-face {
  font-family: "Fraunces";
  src: url("/fonts/fraunces-var-latin.woff2") format("woff2");
  font-weight: 100 900; font-style: normal; font-display: swap;
}
```
```html
<link rel="preload" href="/fonts/fraunces-var-latin.woff2" as="font" type="font/woff2" crossorigin>
```
- Preload only the face that paints the LCP headline. ≤ 2 families; subset to used scripts.
- Next.js: `next/font` with `axes: ['opsz', 'SOFT']` self-hosts and generates fallback metrics (`adjustFontFallback`). Do not link Google Fonts CSS in production (react-next.md).
- Elsewhere: `font-size-adjust: from-font` (Baseline 2024-07-25, MWG visually-stable-font-fallbacks) or `@font-face` `size-adjust`/`ascent-override` computed by a tool. Never hand-guess override percentages.

### 6. Optical alignment for buttons, badges, hero tops
```css
.button__label, .badge { text-box: trim-both cap alphabetic; } /* Chrome 133, Safari 18.2, not Firefox (MWG precise-text-alignment) */
.hero h1 { text-box: trim-start cap alphabetic; }              /* cap height flush with the image top */
```

## Failure modes → fixes
| Failure | Fix |
|---|---|
| Inter/Roboto/Poppins everywhere (critic `default-typography`) | voice table → shortlist → set the real headline in 3 candidates → choose by screenshot |
| "Serif + sans" pair that still looks stock (Playfair Display + Montserrat) | pair by structure: one contrast axis, shared x-height |
| Display only 1.5–2× body (`weak-scale-contrast`) | ratio ≥ 1.333 at desktop; h1 ≈ 4× body; one display-xl moment |
| Headline wraps to 5–6 lines | shorten copy; `max-inline-size: 14–20ch`; `text-wrap: balance`; larger container |
| Loose default tracking on 120px grotesk | −0.03 to −0.05em, line-height 0.9–1.0 |
| Negative tracking on body text | 0 for body; reserve negative tracking for ≥ 40px |
| Hairline Didone at 16px | use the text cut (opsz low) or a text face for body |
| Tracked all-caps eyebrows above every section (`eyebrow-labels`) | delete them, or keep one where it carries information |
| Proportional digits jumping in counters and tables | `tabular-nums lining-nums` |
| Faux bold/italic from a missing file | load the real styles or `font-synthesis: none` and design without them |
| CLS on font swap | preload LCP face; `next/font` fallback metrics or `font-size-adjust: from-font` |
| `font-variation-settings` override wiping other axes | one custom property per axis (Recipe 4) |
| Three or more families "for variety" | two families; get variety from width, weight, size, italics |
| Fluid type in `vw` only, breaks zoom (WCAG 1.4.4) | `clamp(rem, rem + vw, rem)`, max/min ≤ 2.5 |

## Critic checks
- [typography] Families in use are named in the brief or the token file; the h1/h2 family is not in the critic's default list (`default-display-font` absent).
- [typography] On desktop the largest heading is ≥ 2.5× the body size (target ≈ 4×); weights in use include at least one pair ≥ 300 apart.
- [originality] The page has one identifiable typographic signature (width, italic, stack, numerals) and it recurs; the pairing is not a "new default" without a brief reason.
- [typography] Display text ≥ 80px has visibly tight tracking and leading ≤ 1.0; no headline exceeds 3 lines at 1440px.
- [readability] Body measure 45–95 characters per line at 1440px and ≥ 28 at 390px; line-height ≥ 1.5; no justified text without `hyphens: auto`.
- [readability] Headlines show balanced lines (no single-word last line on h1/h2 in Chromium screenshots).
- [typography] Tables, prices and counters use tabular lining figures (digits align vertically in the screenshot).
- [typography] Uppercase appears only on short labels, tracked ≥ 0.05em; fewer than 4 eyebrow labels on the page.
- [accessibility] Body text ≥ 16px at 390px; text uses rem; at 200% zoom nothing clips or overlaps; WCAG 1.4.12 spacing override does not break layout.
- [performance] ≤ 2 font families loaded (plus an optional mono); the LCP face is preloaded; no visible font-swap jump in the filmstrip (CLS from fonts ≈ 0).
- [token_adherence] Every `font-family`, `font-size` and `letter-spacing` resolves to a `--font-*` / `--text-*` token.
