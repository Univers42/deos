---
title: Light and depth — one light source, layered tinted shadows, rims, lightness elevation, grain, glass
id: recipes/light-and-depth
brand_fit: [every brand (it is a token system, not an effect), especially luxury, hospitality, fintech and SaaS dark UIs, editorial print-like sites]
avoid_when: [the art direction is deliberately flat (brutalist, Swiss, pure print) — then use only the single-light rule and drop the elevation ladder, glow on more than one control per view, glass over a flat colour (nothing to blur)]
deps: [none]
perf_budget: "Static box-shadows are cheap; never animate layered shadows (fade a pseudo-element that carries the next level). backdrop-filter is one of the most GPU-heavy properties: ≤ 2 glass surfaces visible at once, blur < 20px. Grain is one 200px tiled SVG."
reduced_motion: "The only motion is the hover lift (opacity fade of a shadow pseudo-element); it is instant under reduced motion. prefers-reduced-transparency and prefers-contrast: more make glass opaque."
---

# Light and depth

A lighting system as tokens. **One** angle, `--shadow-light-angle`, drives every drop shadow, rim
highlight, inset well and bevel. Turning it in the demo rotates the light for the whole page, in both
themes. Mixed light directions are the most common cheap tell after typography (research 06 §4.1).

| File | What it is |
|---|---|
| `light-and-depth.css` | Tokens (`--shadow-*`, `--color-surface-*`, `--color-glass-*`, `--color-accent-*`) plus utilities: `.surface[data-elevation]`, `.surface--lift`, `.lit-button`, `.grain`, `.glass`. |
| `demo.html` | A specimen: a light dial (keyboard range), a light-theme elevation ladder, dark-theme lightness ladder with overlapping layers, a lit control, grain vs banding, glass vs solid fallback. |

There is no JS module and no React component: import the CSS, then use the tokens and classes.

## When to use

Always, as the depth layer of a site's token system. Map the tokens to the brand: the shadow hue comes
from the page's background hue, the accent glow from the brand's one accent. Elevations follow the
z-ladder (base → raised → overlay → modal → toast) in research 06 §5.1.

## Anatomy

- **Light vector.** The angle is where light comes **from**, clockwise from up (−38° is top-left, a bit
  above 45°).
  - `--shadow-dx = −sin(a)` and `--shadow-dy = cos(a)` are computed in CSS. CSS trig functions are needed:
    widely supported since 2023, UNVERIFIED here.
  - Every shadow layer is `calc(dx × n) calc(dy × 2n) blur colour`. The x:y ratio is 1:2, as in Comeau's
    example: a high key light.
- **Rim.** `inset (dx, dy) 0 0 var(--color-rim)` is the same vector as the drop shadow. An inset shadow
  offset toward the shadow side reveals a 1px band on the **lit** edge. Pair it with an elevation.
- **Elevation, light theme:**
  - 1 → 4 have 2, 4, 6 and 7 layers;
  - each layer doubles offset and blur, and per-layer opacity falls as the surface rises;
  - surfaces get lighter as they rise, from oklch 95% to 100%;
  - level 0 is a well (`--shadow-inset`).
- **Elevation, dark theme** (`[data-theme="dark"]`). Shadows barely read, so height is **lightness**: about
  +3% OKLCH L per level, from 17% to 30%, plus a faint rim (alpha 0.075). This follows Material's
  overlay idea (research 06 §4.2 [L4]).
- **Tinting.** `--color-shadow` is a dark, low-chroma version of the page hue, mixed down with
  `color-mix(in oklch, …, transparent)`. Black shadows desaturate the page.
- **Scoping.** Custom properties resolve where they are declared. The derived tokens are therefore
  declared on `:root, [data-light], [data-theme]`, so a section can carry its own light
  (`<section data-light style="--shadow-light-angle: 60deg">`) or theme and the tokens recompute inside it.
- **Grain.** SVG `feTurbulence` (fractalNoise, baseFrequency 0.65, 3 octaves, stitched), desaturated, in
  `soft-light` at 0.4 opacity. It dithers gradient banding. Above about 0.5 it reads as static (research
  06 §4.8 [L9]).
- **Glass, done right:**
  - `.glass` is **solid by default** (`--color-glass-solid`);
  - it turns translucent (alpha ≥ 0.55, `blur(14px) saturate(140%)`) only inside
    `@supports (backdrop-filter)`;
  - it gets a 1px light edge and a rim;
  - it falls back to opaque under `prefers-reduced-transparency: reduce` or `prefers-contrast: more`.
    `prefers-reduced-transparency` is Chromium-only (research 06 §5.3 [U2]), so the solid default is what
    most fallbacks get anyway. It must look intentional.

## Integration

### Vanilla, or React / Next.js

```css
/* app/globals.css */
@import "./light-and-depth.css";
:root { --shadow-light-angle: -38deg; --color-shadow: oklch(30% 0.035 60); }   /* brand hue */
```

```html
<article class="surface" data-elevation="2">…</article>
<div class="surface surface--lift" data-elevation="3">…</div>   <!-- hover/focus lifts to 4 -->
<html data-theme="dark"> … </html>                                <!-- elevation by lightness -->
<div class="glass">…</div>                                        <!-- needs a busy-but-readable backdrop -->
<section class="grain">…</section>
```

With Tailwind v4, expose the tokens with `@theme inline { --shadow-card: var(--shadow-elevation-2); }`
(UNVERIFIED against tailwindcss@4.3.5; check the generated utilities), or apply `.surface` classes directly.

To match imagery: if the hero photo's key light comes from the right, set `--shadow-light-angle: 60deg`
for the whole page. UI shadows must agree with the photograph.

## Tuning knobs

| Token | Default | Notes |
|---|---|---|
| `--shadow-light-angle` | `-38deg` | Match the key light of the brand imagery. |
| `--color-shadow` | `oklch(30% .035 60)` / dark `oklch(8% .02 60)` | Page hue, low chroma. Never pure black. |
| `--color-rim` | white 0.55 / dark 0.075 | Dark cards 0.03–0.08, buttons 0.15–0.3 (research 06 §4.3 [L3]). |
| `--color-surface-0…4` | L 95→100% / dark 17→30% | Dark: keep steps ≥ 2.5% L or levels merge. |
| `--color-glass-tint` | alpha 0.58 / 0.55 | Text panels ≥ 0.55–0.7; check contrast **without** the blur. |
| `--grain-opacity` | `0.4` | 0.25–0.45. |
| `--color-accent-glow` | warm amber | One lit control per view. |

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| Shadows point different ways | Hand-written offsets per component | Every shadow from `--shadow-elevation-*` (one angle) |
| A section with its own light shows the root light | Tokens resolved at `:root` | Put `data-light` on the section (re-declares the derived tokens) |
| Muddy, grey page | Black shadows | Hue-tinted `--color-shadow` |
| Dark UI looks flat | Relying on shadows on near-black | Lightness ladder plus rim |
| Hover jank | Transitioning a 7-layer `box-shadow` | `.surface--lift` fades a pseudo-element |
| Glass unreadable, or "AI template" | Low alpha, big blur, glass over flat colour, glass stacked 3 deep | Alpha ≥ 0.55, blur < 20px, a busy backdrop, ≤ 2 visible |
| Glass fallback looks broken | No solid design | Solid is the default and is designed (demo shows both) |
| Purple or blue glow on white | Glow as decoration | One warm, brand-derived glow on one control, on dark |
| Banding in big gradients | 8-bit gradient steps | `.grain` |

## Critic checks

- [ ] All drop shadows on a capture fall the same way, and it matches the hero image's light.
- [ ] Rim highlights are on the edge facing the light, never all around.
- [ ] Dark sections step surfaces by lightness, and each level is distinguishable.
- [ ] Glass text passes 4.5:1 against the solid fallback colour (the worst case).
- [ ] At most one glowing control per viewport.
- [ ] No transition on `box-shadow` in the stylesheet.

## Verification (2026-11-08)

- `demo.html` passed in Playwright Chromium 158 at 1440×900 and 390×844, with and without reduced motion:
  0 console errors, 0 network requests, no overflow. The light slider was operated by keyboard
  (ArrowRight).
- Probe of the level-4 card's computed `box-shadow`:
  - At −38° the last layer is `14.78px 37.82px 64px`, with the rim inset at `0.62px 0.79px` (top-left lit).
  - At 90° it is `-24px 0px 64px`, with the rim inset at `-1px 0`.
  - At 180° it is `0 -48px 64px`.
  - The dark-theme card's rim follows the same token.
