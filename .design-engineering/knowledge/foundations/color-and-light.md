---
title: Colour and Light
id: foundations/color-and-light
load_when: choosing or extracting a palette, colour tokens, OKLCH ramps, dark vs light theme, contrast failures, shadows and elevation, rim light, glow, glass, paper/metal/stone/fabric materials, grain or noise, gradients, atmosphere and depth, "make it feel premium / lit / tactile / 3D"
rubric: [color_light, art_direction, originality, imagery, accessibility, token_adherence, performance]
sources: [.design-engineering/research/06-premium-techniques.md §4.1–4.8, §5.1, §5.3, §8.2 (keys L1–L10, B2, B6, U1, U2), https://www.joshwcomeau.com/css/designing-shadows/ (via research 06 [L1]), https://css-tricks.com/grainy-gradients/ (via research 06 [L9], snippet only), https://www.w3.org/TR/WCAG22/ (1.4.1, 1.4.3, 1.4.11; fetched 2026-11-08), modern-web-guidance guides/visual-design/{color,visual-effects,visually-texture-content,dark-mode,contrast-color}.md (Apache-2.0), .design-engineering/scripts/lib/color.ts (WCAG 2 contrast), .design-engineering/scripts/checks/inpage.ts (template tells), knowledge/engineering/design-tokens.md, Anthropic frontend-design SKILL.md (Apache-2.0; ideas adapted), XIAS taste/design-taste.md (MIT, © 2026 Thientan Soparat; ideas adapted)]
---
# Colour and Light

"MWG" = modern-web-guidance guides under `~/.claude/plugins/cache/claude-plugins-official/modern-web-guidance/0.0.194/skills/modern-web-guidance/guides/visual-design/` (Apache-2.0). Every contrast ratio and hex value below was **computed on 2026-11-08** with an OKLCH → sRGB → WCAG 2 script (same formula as `scripts/lib/color.ts`); every CSS recipe was parsed, its computed values checked, and screenshotted in headless Chromium 158 (Playwright 1.65) the same day; Safari/Firefox rendering is not tested. Light-physics claims are practitioner craft, labelled DERIVED.

## Why it matters
- Colour sets mood before a word is read; light makes a flat page feel made. Mixed light directions are the most common "cheap" tell after typography (research 06 §4.1, UNVERIFIED as a ranking).
- The critic flags the defaults (`scripts/checks/inpage.ts`): `indigo-violet-gradient` (gradients wholly in the 220°–300° hue band, line 269), `pure-black-text` (> 50% of text #000, 270), `color-noise` (≥ 8 saturated boxes over ≥ 4 hue families, 285). Anthropic's skill lists cream #F4F1EA + terracotta #D97757 and near-black + one acid accent as generated-design convergence points: legitimate when the brief asks, never as the default.

## Principles
1. **The palette comes from the subject**, ideally from the brand's own photography, not from a palette generator.
2. **Neutrals carry the page; the accent is rare.** One accent, used where action or meaning lives (Mercury keeps cobalt for the primary "Open account" action, research 06 §4.6 [B6]).
3. **Build in OKLCH.** Equal L steps look equal; changing hue at fixed L keeps lightness roughly stable (contrast still varies by hue: check).
4. **One light, one temperature, one material.** Every shadow, highlight, gradient and photo agrees on where the light is and how warm it is. One primary material per brand (research 06 §4.4 [B2]).
5. **WCAG 2.2 AA is the gate, not a style.** No effect (glow, glass, grain, gradient) may be the thing that makes text pass or the thing that makes it fail.
6. **Design dark mode; do not invert.** Dark UI shows elevation by lightness, not shadow (research 06 §4.2 [L4]; XIAS).

## Decisions & defaults

### OKLCH ramps
- `oklch(L C H)`: L 0–1 perceptual lightness, C chroma (0 = grey; sRGB tops out near 0.09–0.29 depending on hue and L), H hue angle.
- Primitive ramp (neutral): fixed hue, low chroma 0.006–0.02 towards the scene temperature, L ladder:

| Step | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| L | .975 | .94 | .88 | .80 | .71 | .62 | .53 | .45 | .36 | .27 | .19 |
| vs 50 | 1.0 | 1.11 | 1.34 | 1.74 | 2.40 | 3.39 | **4.91** | 6.93 | 10.1 | 14.0 | 17.2 |
| hex (H 70, C .012) | #fcf6ee | #f1eae3 | #ddd6cf | #c3bdb6 | #a6a09a | #8b857f | #706b64 | #5a544e | #413c36 | #2a2520 | #17130e |

- **Contrast by ΔL (neutrals, computed):** 3:1 needs ΔL ≈ 0.32; 4.5:1 needs ΔL ≈ 0.43 (text L ≤ 0.55 on L .975; text L ≥ 0.59 on L .17); 7:1 needs ΔL ≈ 0.53. Chromatic colours drift: at L .55 C .15 on L .975 paper, H 25 red gives 4.86:1 but H 200 cyan only 3.89:1. Always measure.
- **Chroma:** taper at both ends of a ramp (peaks around L .55–.75). Max in-gamut sRGB chroma at L .55: H 25 ≈ .22, H 60 ≈ .125, H 90 ≈ .11, H 145 ≈ .17, H 200 ≈ .09, H 250 ≈ .155, H 300 ≈ .29. Beyond that the colour is P3-only: gate it with `@media (color-gamut: p3)`.
- **Tints at runtime:** MWG color.md warns that relative-colour lightness changes are not gamut-mapped; prefer predefined ramp tokens, else `color-mix(in oklab, …)` with white/black (≤ 30% lightness shift).
- **Gradients:** interpolate `in oklab` (stays in gamut) or `in oklch` (keeps chroma, may clip); never `in srgb` (MWG visual-effects.md).

### Palette from brand imagery
1. Run the extractor (Recipe 1) on 3–5 of the brand's own photos (food, rooms, product, people), not stock.
2. Assign roles: **dominant** (largest area, usually a neutral → the page), **anchor** (darkest cluster with real area → text/ink, dark sections), **accent** (highest chroma, small area → action), **quiet neutrals** (dominant hue, C ÷ 3 → surfaces, borders).
3. Snap each to the L ladder above, keep its hue, cap chroma for large areas (≤ 0.04 on surfaces > 30% of the viewport).
4. Grade photos to the same temperature; tint neutrals and shadows with the scene hue (research 06 §4.5).
5. Check every text pair (gate below), then write `design/tokens.json` once.

### Semantic roles (names per `engineering/design-tokens`)
| Role | Token | Light default | Dark default |
|---|---|---|---|
| Page | `--color-surface-page` | L .975 | L .17 |
| Sunken (wells, code) | `--color-surface-sunken` | L .945 | L .145 |
| Raised (cards) | `--color-surface-raised` | L .995 | L .205 |
| Overlay (popover, sticky nav, modal) | `--color-surface-overlay` | L .995 + shadow-3 | L .24 |
| Primary text | `--color-text-primary` | L .25 (14.9:1 on page) | L .94 (13.8:1 on overlay) |
| Secondary text | `--color-text-secondary` | L .50 (5.1:1 on sunken) | L .68 (5.7:1 on overlay) |
| UI boundary (inputs, toggles) | `--color-border-strong` | L ≤ .65 (3:1, WCAG 1.4.11) | L ≥ .49 |
| Decorative hairline | `--color-border-subtle` | L .88 | L .30 (not a component boundary, so no 3:1 needed) |
| Accent / action | `--color-accent`, `--color-accent-contrast` | e.g. oklch(.55 .16 25) #bd413f + white text 5.0:1 | lighten ~.1 L, reduce C ~20% |
| Focus | `--color-focus` | ≥ 3:1 against both page and the focused component | |
| Status | `--color-status-{success,warning,danger}` | text-level contrast + an icon/word (WCAG 1.4.1) | |
- Check secondary text against the **highest** surface it sits on: dark L .64 text passes on page (5.7:1) but fails on L .275 (4.41:1).
- Pure #000/#fff: avoid for large areas (critic `pure-black-text`); pure white text on near-black causes glare; L .92–.96 reads better.

### 60-30-10 and its limits
- Meaning: by **area** of the viewport, 60% dominant (page/neutral), 30% secondary (surfaces, imagery, dark band), 10% accent. Photography counts as colour mass.
- Limits: dark luxury runs nearer 90/9/1 (accent only on the CTA); editorial monochrome 95/5 with type doing the work; maximal brands invert it (the brand colour is the 60). It says nothing about contrast or hue harmony. The real rule: **one dominant, one anchor, one accent, neutrals for the rest**; accent area shrinks as price point rises.

### Temperature and mood (Kelvin values UNVERIFIED, general photography knowledge)
| Mood | Scene light | Neutral hue (OKLCH H) | Neutral C | Accent strategy |
|---|---|---|---|---|
| Intimate, evening, hospitality | warm 2700–3000 K | 50–85 | .012–.025 | ember, oxblood, brass |
| Calm craft, heritage | soft daylight | 80–100 | .008–.015 | one earthy or ink accent |
| Clinical, precise, fintech, health | cool 5500–6500 K | 230–260 | .006–.015 | one saturated mid-L blue/green |
| Night, tech, devtools | screen glow | 250–280 | .01–.02 | luminous accent, used as light |
| Natural, outdoors | overcast/daylight | 110–160 | .01–.03 | sky or foliage accent |
Avoid defaulting to the 220–300 band for gradients (critic tell) and to cream + terracotta for "warm".

### Dark vs light luxury (research 06 §4.7)
| | Dark | Light |
|---|---|---|
| Use for | night venues, bars, fashion, jewellery, devtools, fintech | cafés, spas, architecture, beauty, publishing |
| Base | L .14–.20 tinted (never #000) | L .96–.985 off-white, tinted |
| Text | L .92–.96 ivory, not #fff | L .20–.28 ink, not #000 |
| Depth | lighter surfaces + rim light; shadows barely read | layered tinted shadows, hairlines |
| Metallics | matte gold oklch(.72 .11 85) ≈ #c49f4d on L .17 = **7.66:1**, passes as text | same gold on cream = **2.25:1**, fails: darken to L .55 (#8f6b09, 4.42:1) and use only ≥ 24px |
| Risk | harsh contrast, glows everywhere | "empty minimalism reads as thin"; cream convergence |
A hybrid (light sections, one deliberate dark band) is valid when the switch marks a change of content.

### The WCAG 2.2 AA gate (w3.org/TR/WCAG22, fetched 2026-11-08)
- **1.4.3** text ≥ 4.5:1; large text ≥ 3:1 (large = ≥ 18pt ≈ 24px, or ≥ 14pt ≈ 18.67px bold). Logotypes and pure decoration exempt.
- **1.4.11** UI component boundaries and states, focus indicators, and meaningful graphics ≥ 3:1 against adjacent colours.
- **1.4.1** colour is never the only signal (pair with icon, text, shape).
- Measured as WCAG 2 ratio, translucent foreground composited over the background (`scripts/lib/color.ts:107`); pairs declared in `tokens.json` `$extensions["deos.contrast"]`, light and dark (design-tokens.md). APCA is not the gate.
- Text on photos/video: measure against the lightest/darkest region behind the text, or guarantee it with a scrim. Text on glass must pass with and without the blur.
- Forced colours strip `box-shadow` and `background-image` (MWG color.md): no boundary or state may exist only as a shadow, glow or gradient. A `border: 1px solid transparent` becomes visible there.

## THE LIGHTING MODEL
One rig for the whole site, set once in tokens and obeyed by every component, image and render.

| Element | Rule |
|---|---|
| Key light | Above, slightly left (default). Shadows fall down-right with x = y ÷ 2 (Comeau, research 06 [L1]). Photos, 3D renders, icons and tilt effects match it. |
| Shadows | 2–8 layers per level; as elevation rises offset and blur grow, per-layer opacity falls; colour = background hue at low L and C, never pure black ([L1], [L2]). |
| Rim | 1px highlight on the lit (top) edge: alpha .03–.08 on dark cards, .15–.30 on buttons ([L3]). |
| Dark UI | Elevation = lighter surface (+.035 L per level) + rim; shadow only separates overlays. |
| Glow | Emitted light, one focal element, dark grounds only. |
| Material | One per brand: paper, glass, metal, stone or fabric. |
| Grain | Dithers gradients, adds tooth; opacity ≤ .4 (> .5 reads as static, [L9]). |
| Atmosphere | Far = lighter, cooler, less contrast, softer; near = saturated, sharp. |

## Recipes

### 1. Palette extractor (tested 2026-11-08, Pillow 12.1.1; run with `python3 -I palette.py photo.jpg 8`)
```python
import sys, math
from PIL import Image
def to_oklch(r, g, b):
    lin = [((c/255 + .055)/1.055)**2.4 if c/255 > .04045 else c/255/12.92 for c in (r, g, b)]
    l = .4122214708*lin[0] + .5363325363*lin[1] + .0514459929*lin[2]
    m = .2119034982*lin[0] + .6806995451*lin[1] + .1073969566*lin[2]
    s = .0883024619*lin[0] + .2817188376*lin[1] + .6299787005*lin[2]
    l, m, s = (math.copysign(abs(x)**(1/3), x) for x in (l, m, s))
    L = .2104542553*l + .7936177850*m - .0040720468*s
    a = 1.9779984951*l - 2.4285922050*m + .4505937099*s
    b2 = .0259040371*l + .7827717662*m - .8086757660*s
    return L, math.hypot(a, b2), math.degrees(math.atan2(b2, a)) % 360
im = Image.open(sys.argv[1]).convert("RGB"); im.thumbnail((256, 256))
q = im.quantize(colors=int(sys.argv[2]) if len(sys.argv) > 2 else 8, method=Image.Quantize.MEDIANCUT)
pal, total = q.getpalette(), im.width * im.height
rows = [(n/total, *to_oklch(*pal[i*3:i*3+3]), "#%02x%02x%02x" % tuple(pal[i*3:i*3+3])) for n, i in sorted(q.getcolors(), reverse=True)]
big = [x for x in rows if x[0] >= .05] or rows
roles = {rows[0][4]: "dominant", min(big, key=lambda x: x[1])[4]: "anchor",
         max((x for x in rows[1:] if x[0] >= .01), key=lambda x: x[2], default=rows[0])[4]: "accent"}
for share, L, C, H, hx in rows: print(f"{hx}  oklch({L:.3f} {C:.3f} {H:.0f})  {share:5.1%}  {roles.get(hx, '')}")
```
Roles are guesses; a human/agent decision follows. Material Color Utilities (quantize → score) is the heavier alternative (research 06 [L6]).

### 2. Ramp + semantic tokens with a P3 accent
```css
:root {
  --color-ink-950: oklch(0.19 0.012 70);  --color-ink-500: oklch(0.62 0.012 70);  --color-paper-50: oklch(0.975 0.008 70);
  --color-accent: oklch(0.55 0.16 25);                       /* #bd413f, white text 5.04:1 */
  --color-accent-contrast: oklch(0.985 0 0);
  --color-surface-page: var(--color-paper-50);
  --color-surface-raised: oklch(0.995 0.004 70);
  --color-text-primary: oklch(0.25 0.012 70);
  color-scheme: light dark;
}
@media (color-gamut: p3) { :root { --color-accent: oklch(0.55 0.21 25); } } /* recheck contrast for the P3 value */
[data-theme="dark"] { --color-surface-page: oklch(0.17 0.012 260); --color-text-primary: oklch(0.94 0.01 260); }
```

### 3. One light source → layered, hue-tinted elevation tokens
```css
:root {
  --shadow-dx: 0.5px;                      /* key light above-left: x = y / 2 */
  --shadow-dy: 1px;
  --shadow-strength: 1;                    /* dark theme: 2.5 */
  --color-shadow: oklch(0.32 0.04 70);     /* page hue, low L, low C: #402f1c, never black */
}
:root, [data-theme], [data-surface] {      /* re-declare wherever --color-shadow/strength change: var() resolves where declared */
  --shadow-1:
    var(--shadow-dx) var(--shadow-dy) 1px color-mix(in oklab, var(--color-shadow) calc(10% * var(--shadow-strength)), transparent),
    calc(var(--shadow-dx) * 2) calc(var(--shadow-dy) * 2) 4px color-mix(in oklab, var(--color-shadow) calc(8% * var(--shadow-strength)), transparent),
    calc(var(--shadow-dx) * 4) calc(var(--shadow-dy) * 4) 8px color-mix(in oklab, var(--color-shadow) calc(6% * var(--shadow-strength)), transparent);
  --shadow-2: /* + 8 and 16 */
    var(--shadow-1),
    calc(var(--shadow-dx) * 8) calc(var(--shadow-dy) * 8) 16px color-mix(in oklab, var(--color-shadow) calc(6% * var(--shadow-strength)), transparent),
    calc(var(--shadow-dx) * 16) calc(var(--shadow-dy) * 16) 32px color-mix(in oklab, var(--color-shadow) calc(5% * var(--shadow-strength)), transparent);
  --shadow-3: /* modal: + 32 */
    var(--shadow-2),
    calc(var(--shadow-dx) * 32) calc(var(--shadow-dy) * 32) 64px -8px color-mix(in oklab, var(--color-shadow) calc(5% * var(--shadow-strength)), transparent);
  --shadow-inset: inset var(--shadow-dx) var(--shadow-dy) 2px color-mix(in oklab, var(--color-shadow) calc(14% * var(--shadow-strength)), transparent);
}
[data-surface="clay"] { --color-shadow: oklch(0.30 0.06 40); }  /* shadow follows the surface hue */
.card { box-shadow: var(--shadow-1); border: 1px solid transparent; } /* border shows in forced colours */
/* Lift without animating box-shadow ([L1]): fade a pre-rendered higher shadow */
.card { position: relative; }
.card::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: var(--shadow-2);
  opacity: 0; transition: opacity var(--duration-fast) var(--ease-out-expo); pointer-events: none; }
.card:hover::after { opacity: 1; }
.cutout { filter: drop-shadow(var(--shadow-dx) calc(var(--shadow-dy) * 4) 6px color-mix(in oklab, var(--color-shadow) 25%, transparent)); } /* non-rectangular */
```
- tokens.json: the engine converts shadow-layer colours to hex (design-tokens.md), so static tinted layers can live there; the `calc`/`color-mix` rig above belongs in the hand-written `design/theme.css`.
- Flip the light (light from the right in the brand photos) by setting `--shadow-dx: -0.5px`. Keep `--shadow-dy` positive.

### 4. Rim / edge highlight
```css
.surface-lit {
  background: linear-gradient(180deg, color-mix(in oklab, var(--color-surface-raised), white 3%), var(--color-surface-raised));
  box-shadow: inset 0 1px 0 oklch(1 0 0 / 0.06), var(--shadow-1);       /* dark card: .03–.08 */
}
.button-lit { box-shadow: inset 0 1px 0 oklch(1 0 0 / 0.25), inset 0 -1px 0 oklch(0 0 0 / 0.15); } /* .15–.30 */
.edge-gradient { /* lit top edge fading out: gradient border via padding-box/border-box */
  border: 1px solid transparent;
  background: linear-gradient(var(--color-surface-raised) 0 0) padding-box,
              linear-gradient(180deg, oklch(1 0 0 / 0.18), oklch(1 0 0 / 0.02) 60%) border-box;
}
```

### 5. Elevation by lightness on dark UI
```css
[data-theme="dark"] {
  --color-surface-sunken: oklch(0.145 0.012 260);
  --color-surface-page:   oklch(0.17 0.012 260);    /* #0c1015 */
  --color-surface-raised: oklch(0.205 0.012 260);   /* #14171d */
  --color-surface-overlay: oklch(0.24 0.012 260);   /* #1c1f25 */
  --color-text-primary: oklch(0.94 0.01 260);       /* 13.8:1 on overlay */
  --color-text-secondary: oklch(0.68 0.01 260);     /* 5.7:1 on overlay */
  --color-shadow: oklch(0.08 0.01 260);
  --shadow-strength: 2.5;
}
[data-theme="dark"] .card { background: var(--color-surface-raised); box-shadow: inset 0 1px 0 oklch(1 0 0 / 0.05); }
[data-theme="dark"] .popover { background: var(--color-surface-overlay); box-shadow: inset 0 1px 0 oklch(1 0 0 / 0.07), var(--shadow-2); }
```

### 6. Glow (one focal element, dark ground)
```css
.cta-glow {
  --color-glow: var(--color-accent);
  background: var(--color-accent); color: var(--color-accent-contrast); position: relative; isolation: isolate;
  box-shadow: inset 0 1px 0 oklch(1 0 0 / 0.28),
              0 0 24px color-mix(in oklab, var(--color-glow) 45%, transparent),
              0 0 72px color-mix(in oklab, var(--color-glow) 20%, transparent);
}
.cta-glow::before { /* breathing halo: animate opacity only */
  content: ""; position: absolute; inset: -30%; z-index: -1; border-radius: inherit; pointer-events: none;
  background: radial-gradient(closest-side, color-mix(in oklab, var(--color-glow) 35%, transparent), transparent);
  opacity: 0.6; transition: opacity var(--duration-base) ease;
}
.cta-glow:hover::before { opacity: 1; }
@media (prefers-contrast: more), (forced-colors: active) { .cta-glow { box-shadow: none; } .cta-glow::before { display: none; } }
```
Glow never replaces the focus ring; text contrast is measured without it.

### 7. Materials (one per brand)
```css
/* PAPER: warm off-white, tooth, hairlines, short soft shadow (thin object) */
.paper { background-color: oklch(0.965 0.014 85); border-block-end: 1px solid oklch(0.88 0.012 85);
         box-shadow: var(--shadow-dx) var(--shadow-dy) 1px color-mix(in oklab, var(--color-shadow) 10%, transparent),
                     calc(var(--shadow-dx) * 2) calc(var(--shadow-dy) * 2) 6px -2px color-mix(in oklab, var(--color-shadow) 12%, transparent); }
/* GLASS: needs a busy-but-readable backdrop; fill alpha >= .7 behind text, blur 8–15px, not >= 20 (research 06 §5.3) */
.glass { background: var(--color-surface-raised); border: 1px solid oklch(1 0 0 / 0.14); box-shadow: inset 0 1px 0 oklch(1 0 0 / 0.18), var(--shadow-2); }
@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
  .glass { background: color-mix(in oklab, var(--color-surface-raised) 72%, transparent);
           -webkit-backdrop-filter: blur(12px) saturate(1.4); backdrop-filter: blur(12px) saturate(1.4); }
}
@media (prefers-reduced-transparency: reduce) { .glass { background: var(--color-surface-raised); backdrop-filter: none; } } /* Chromium only (research 06 [U2]) */
/* METAL (DERIVED): base gradient with a sharp specular band + anisotropic noise for brushing; small objects only */
.metal { background:
  url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='b'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.004 0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23b)' opacity='0.35'/%3E%3C/svg%3E"),
  linear-gradient(180deg in oklab, oklch(0.88 0.01 250), oklch(0.66 0.01 250) 46%, oklch(0.93 0.005 250) 50%, oklch(0.58 0.01 250));
  background-blend-mode: overlay, normal; }
.metal--gold { background-color: oklch(0.72 0.11 85); } /* matte gold #c49f4d reads better than shiny gradients ([L7]) */
/* STONE (DERIVED): low-frequency mottling; for marble or real stone use a CC0 photo texture (research 06 §8.2) */
.stone { background-color: oklch(0.80 0.012 80); background-image:
  url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Cfilter id='s'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.012' numOctaves='5' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23s)' opacity='0.25'/%3E%3C/svg%3E");
  background-blend-mode: multiply; }
/* FABRIC / LINEN (DERIVED): two fine crossed rhythms + grain */
.linen { background-color: oklch(0.93 0.02 85); background-image:
  repeating-linear-gradient(0deg, oklch(0 0 0 / 0.035) 0 1px, transparent 1px 3px),
  repeating-linear-gradient(90deg, oklch(0 0 0 / 0.03) 0 1px, transparent 1px 4px); }
```
For textured type or edges (letterpress, worn print), mask the content itself with a texture (`mask-image`, Baseline since 2023-12-07, MWG visually-texture-content.md).

### 8. Grain / noise (research 06 §4.8 [L9])
```css
.grain { position: relative; isolation: isolate; }
.grain::after {
  content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 1;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E") 0 0 / 240px;
  mix-blend-mode: soft-light;    /* overlay = stronger; multiply on light paper */
  opacity: 0.3;                  /* .15–.4; > .5 reads as TV static */
}
```
- Scope grain to the hero/sections that need it; a full-page `position: fixed` blended layer costs compositing on every scroll frame on low-end phones (UNVERIFIED: confirm with a performance trace, `engineering/performance`). A pre-rendered 240px PNG/AVIF tile is cheaper than the SVG filter if the trace shows paint cost.
- Desaturate (`feColorMatrix saturate 0`) unless coloured specks are intended.

### 9. Atmospheric depth and stage light
```css
.stage { /* key-light pool top-left (matches the shadow rig) + floor falloff */
  --color-light-key: oklch(0.95 0.04 80);
  background:
    radial-gradient(120% 80% at 25% 0% in oklab, color-mix(in oklab, var(--color-light-key) 30%, transparent), transparent 60%),
    radial-gradient(150% 100% at 50% 120% in oklab, oklch(0 0 0 / 0.35), transparent 70%),
    var(--color-surface-page);
}
.depth-layer { /* --depth: 0 near … 1 far */
  --color-atmosphere: oklch(0.86 0.03 240);       /* haze: lighter and cooler than the scene */
  filter: blur(calc(var(--depth, 0) * 4px)) saturate(calc(1 - var(--depth, 0) * 0.5)) contrast(calc(1 - var(--depth, 0) * 0.3));
  position: relative;
}
.depth-layer::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: color-mix(in oklab, var(--color-atmosphere) calc(var(--depth, 0) * 55%), transparent); }
```
- Aerial perspective (DERIVED from landscape painting practice): each step back loses contrast and saturation, shifts toward the haze colour, and softens. Apply it to illustration/photo layers, never to text. Pairs with recipes `layered-parallax`, `scenery-waves`, `scenery-contours`, `light-and-depth`.
- Static `filter` on a few layers is fine; animated blur on large layers is not (`engineering/performance`).
- Signature gradient: build it from the palette's dominant + accent with stacked radial gradients `in oklab`; copying Stripe's mesh is a tell (research 06 §4.8 [L10]).

## Failure modes → fixes
| Failure | Fix |
|---|---|
| Palette from a generator, unrelated to the business | extract from the brand's photos (Recipe 1), assign roles, snap to the L ladder |
| Indigo→violet hero gradient (`indigo-violet-gradient`) | derive gradient from brand hues; interpolate in oklab |
| Five saturated accents (`color-noise`) | one accent; status colours only for status |
| #000 on #fff, or #fff on #000 | tinted ink L .20–.28 on L .96–.985; ivory L .92–.96 on L .14–.20 |
| Secondary text passes on page, fails on cards/modals | check against the highest surface; dark secondary L ≥ .66 |
| Grey `rgba(0,0,0,.1)` shadow under every card | tinted layered ladder; most surfaces flat; shadows for things that float |
| Shadows pointing different ways, photo lit from the right | one `--shadow-dx/dy`; flip it to match the photography |
| Animated `box-shadow` on hover (jank) | fade a pseudo-element carrying the higher shadow |
| Heavy shadows on dark UI that don't read | elevation by lightness + rim; shadow only on overlays |
| Glow on everything, purple glow on white | one emitted-light element, dark ground, removed under `prefers-contrast: more` |
| Glass over a flat colour; text failing behind blur | glass only over imagery; fill ≥ .7 alpha; opaque fallback and reduced-transparency fallback |
| Glass + paper + metal on one page | one material; others become flat |
| Grain at 0.6 opacity "TV static", or a fixed full-page blended layer janks | 0.15–0.4; scope to sections; PNG tile if paint cost shows |
| Gold body text on cream | gold only on dark (7.66:1), or darken to L .55 and use ≥ 24px |
| State shown only by shadow/glow (vanishes in forced colours) | borders/outlines with transparent default colour; icon + text for status |
| Hard-coded colours in components | semantic `--color-*` tokens only; contrast pairs declared in tokens.json |

## Critic checks
- [color_light] One dominant neutral, one anchor, one accent are identifiable in the screenshot; the accent covers ≤ ~10% of any viewport and marks action or meaning.
- [color_light] All visible shadows, highlights, light pools and photos agree on one light direction (shadows fall the same way on every card, image and cut-out).
- [color_light] Shadows are tinted toward the surface hue (no neutral grey/black halo on coloured or warm surfaces); resting cards use a low level, only floating UI uses high levels.
- [color_light] Dark theme: raised surfaces are visibly lighter than the page; no large pure-black areas; text is not pure white.
- [color_light] Glow, glass, grain and metal effects each appear on at most one element type, and grain is invisible at 100% zoom on body text.
- [originality] The palette traces to the brand's imagery or brief words; no indigo-violet default gradient; no cream + terracotta unless the brief asks (critic tells absent).
- [accessibility] Every text/background pair in `deos.contrast` passes (4.5:1 text, 3:1 large text); spot-check secondary text on the highest surface and text over imagery at its worst region.
- [accessibility] Input borders, toggles, focus rings ≥ 3:1 (1.4.11); status uses icon or text as well as colour (1.4.1); in forced-colours emulation cards and buttons keep visible boundaries.
- [token_adherence] Components use semantic `--color-*` and `--shadow-*` tokens; no raw hex or rgba in component CSS.
- [performance] No animated box-shadow, blur or backdrop-filter on large areas in a trace; ≤ 2 glass surfaces visible at once.
