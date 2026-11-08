---
title: Art Mathematics (what is measured, judged, optional, or myth)
id: foundations/art-mathematics
load_when: choosing a type or spacing scale ratio, "golden ratio", OKLCH ramps and gamut, colour harmony, balance or symmetry claims, shadow and light direction, easing curves and springs, column and gutter maths, deciding whether a rule should become a check
rubric: [typography, composition, color_light, token_adherence, interaction]
sources: [Green C D 1995 "All that glitters: a review of psychological research on the aesthetics of the golden section", Perception 24:937-968, https://www.yorku.ca/christo/papers/Green.golden.Perception-1995.pdf (read 2026-11-08; quotes p.960 and p.966), Boselie F 1992 "The golden section has no special aesthetic attractivity!", Empirical Studies of the Arts 10:1-18 (SECONDARY, cited via Green 1995 p.960; not read), https://bottosson.github.io/posts/oklab/ (Ottosson 2020, read), https://bottosson.github.io/posts/gamutclipping/ (Ottosson 2021, read), https://www.w3.org/TR/css-color-4/ (gamut mapping in OkLCh, read partially), https://www.w3.org/TR/css-easing-1/ (keyword curves, read), .design-engineering/research/02-design-harness-and-review.md:130 (Do Not Build), .design-engineering/research/06-premium-techniques.md §4.1-4.2 (light, shadows; key L1), .design-engineering/scripts/lib/tokens.ts, scripts/lib/lint.ts, scripts/checks/inpage.ts, scripts/lib/color.ts (all read 2026-11-08), motion-dom 12.38.0 dist/es/animation/generators/spring.mjs (MIT; read in a local pnpm cache, 2026-11-08), modern-web-guidance guides/ui-behaviors/physics-based-easing.md (Apache-2.0)]
---
# Art Mathematics

## Why it matters
Agents love numerology ("use the golden ratio for everything") and love scoring the unscorable ("balance: 7.3/10"). Both waste rounds and make critics confidently wrong. This file sorts every maths-flavoured design rule into one of six statuses, so an agent knows whether to compute it, judge it, choose it, or drop it.

## Principles
- **MEASURED**: DEOS code computes it today (`file:line` given). Fix what it reports.
- **CHECKABLE**: it is deterministic, but no DEOS check exists yet. Run the recipe and cite its output.
- **CRITIC**: a judgement made from a named screenshot. Never turn it into a number.
- **STYLE**: a valid option chosen by the brief. Never scored, never "wrong" in itself.
- **MYTH**: the evidence does not support the claim. Don't cite it as a reason.
- **DO NOT BUILD**: research shows scoring it is unreliable (research/02:130).
- Measure **consistency**, not "which ratio". A scale is good when it is applied consistently and creates enough contrast. Whether the ratio is 1.25 or 1.618 is taste.

## Decisions & defaults

### Status of every rule
| # | Rule | Status | Evidence |
|---|---|---|---|
| 1 | Type tokens span ≥ 2.5× from smallest to largest | MEASURED (warn) | `tokens.ts:148` |
| 2 | Largest rendered heading ≥ 2.5× body size (desktop) | MEASURED (tell) | `inpage.ts:272` |
| 3 | Type sizes follow one ratio: successive ratios within ±5 % after rounding, except one deliberate display jump | CHECKABLE | recipe 1; rendered sizes in `census.fontSizes` (`inpage.ts:300`) |
| 4 | The ratio is 1.2, 1.25, 1.333, 1.5 or 1.618 | STYLE | the brief's register decides |
| 5 | The golden section is uniquely the most beautiful proportion | MYTH (strong form) | Boselie 1992 via Green 1995 p.960; Green p.966: effects "may well be real, but … fragile" |
| 6 | φ layouts raise conversion or perceived premium | MYTH until shown | no study in research/02 or 06; UNVERIFIED that none exists |
| 7 | Fibonacci spacing (8, 13, 21, 34) | STYLE, but 13 and 21 trip the 2 px-grid warning | `tokens.ts:152` |
| 8 | Spacing tokens sit on a 2 px grid | MEASURED (warn) | `tokens.ts:152` |
| 9 | Rendered spacing comes from the scale | MEASURED as a census only, with no adherence ratio | `inpage.ts:233`, `:300-301` |
| 10 | Rendered colours are tokens (ΣΔRGB ≤ 9) | MEASURED | `inpage.ts:243-253`; lint `hardcoded-color` `lint.ts:39` |
| 11 | Radii are tokens (±1 px), and not one uniform radius | MEASURED | `inpage.ts:256`, `:266` |
| 12 | Declared text/background pairs meet their contrast minimum | MEASURED (error) | `tokens.ts` contrast pairs; `color.ts` `contrast()` |
| 13 | OKLCH ramp lightness is monotonic, with ΔL ≥ 0.04 between steps | CHECKABLE | recipe 2 |
| 14 | Ramp steps sit inside sRGB; extra P3 chroma only behind `@media (color-gamut: p3)` | CHECKABLE | recipe 2; Ottosson 2021 |
| 15 | Hue harmony schemes (complementary, triadic, analogous) | STYLE; scoring them is DO NOT BUILD | research/02:130 |
| 16 | Colour noise: ≥ 8 saturated boxes across ≥ 4 hue families | MEASURED (tell) | `inpage.ts:280` |
| 17 | An indigo-to-violet gradient (all stops between 220° and 300°) | MEASURED (tell, lint) | `inpage.ts:268`; `lint.ts:59` |
| 18 | Symmetry or centre-of-mass balance | CRITIC; scoring it is DO NOT BUILD | research/02:130 |
| 19 | One light direction: every shadow offset shares its x and y signs and its y:x ratio | CHECKABLE (census lists the shadows) | `inpage.ts:231`, `:300` |
| 20 | Photo key light matches the UI shadows | CRITIC | research/06 §4.1 |
| 21 | Warm light with cool shadows; shadows tinted rather than black | STYLE | research/06 §4.2, §4.5 |
| 22 | Rhythm and pacing (density alternation, intensity peaks) | CRITIC heuristic | `foundations/composition-and-layout`; `repetitive-grid` `inpage.ts:290` and `fade-up-everywhere` `lint.ts:62` are the only signals |
| 23 | Line length ≤ 95 characters per line; short lines < 28 characters flagged | MEASURED | `inpage.ts:132-133` |
| 24 | Linear easing only for progress, scrub and constant loops | MEASURED (lint, info) | `lint.ts:52`, surfaced by `.claude/hooks/post-edit.ts:23` |
| 25 | Spring stiffness, damping and mass set the motion's character | STYLE choice, exact physics | motion-dom `spring.mjs:182` |
| 26 | A reduced-motion path exists | lint (info) + capture option, judged by the critic | `lint.ts:63`; `capture.ts:25` |
| 27 | Columns and gutters stay the same across sections | CHECKABLE (not built) | grid maths below |
| 28 | Strict baseline-grid lock | STYLE (use a rhythm unit instead) | `foundations/spacing-and-rhythm` |
| 29 | Rule of thirds or golden-spiral overlays to place focal points | STYLE (convention; no evidence checked) | — |

### Proportion and scales
- Green's 1995 review concludes the golden section's aesthetic effects "may well be real, but that if they are, they are fragile as well" (Perception 24, p.966). Its abstract calls them "relatively sensitive to careless methodological practices".
- Boselie 1992 (SECONDARY, quoted in Green p.960) concluded "the golden section has no special perceptual aesthetic attractivity". In one of its experiments, 30 subjects preferred a 1.5:1 rectangle over the golden rectangle in 106 of 180 comparisons (Green p.960).
- Decision rule: pick the ratio from the register (tight 1.125–1.2 for dense product UI, 1.25–1.333 for editorial, 1.5–1.618 or a single jump for poster type), then check consistency and span. Never justify a layout with "it's golden".
- Steps needed above body to pass the 2.5× floor (`tokens.ts:148`): 6 steps at 1.2 (1.2⁵ = 2.49 still fails), 5 at 1.25, 4 at 1.333, 2 at 1.618. A common premium pattern is STYLE: a tight UI scale (1.2) plus one display jump of 2–4×.
- Reference values for a 16 px base: ×1.25 → 20, 25, 31.25, 39.06, 48.83, 61.04, 76.29; ×1.333 → 21.33, 28.43, 37.9, 50.52, 67.34, 89.76; ×1.618 → 25.89, 41.89, 67.77, 109.66. Round to whole or even px and keep successive ratios within ±5 % of the target.

### OKLCH maths
- Oklab aims at "predicting perceived lightness, chroma and hue", and those three "should be perceived as orthogonal" (Ottosson 2020). So L is the dial for steps and contrast; change C and H without moving L.
- **Monotonic L per ramp:** 50 → 900 strictly decreasing in L (or increasing on dark themes). Default ΔL ≥ 0.04 between adjacent steps. Monotonic L is necessary but not sufficient: WCAG contrast uses relative luminance, so still declare pairs in `deos.contrast` (`tokens.ts`).
- **Chroma limits depend on hue and lightness.** The sRGB maximum chroma ("cusp") computed with Ottosson's matrices (recipe 2 maths, DERIVED 2026-11-08):

  | Hue (°) | Cusp L | Max C at cusp | Max C at L 0.2 / 0.5 / 0.9 |
  |---|---|---|---|
  | 29 red | 0.625 | 0.256 | 0.082 / 0.205 / 0.052 |
  | 70 orange | 0.790 | 0.171 | 0.043 / 0.108 / 0.076 |
  | 110 yellow | 0.965 | 0.211 | 0.044 / 0.109 / 0.196 |
  | 142 green | 0.865 | 0.291 | 0.067 / 0.168 / 0.205 |
  | 195 cyan | 0.900 | 0.154 | 0.034 / 0.085 / 0.154 |
  | 264 blue | ≈ 0.45–0.50 | ≈ 0.28–0.31 | 0.116 / 0.281 / 0.048 |
  | 300 violet | 0.550 | 0.294 | 0.107 / 0.267 / 0.057 |

  Consequences: chroma must arch, peaking near the hue's cusp lightness and tapering toward both ends. A "yellow-900" or "blue-50" with high chroma is out of gamut. Near pure blue the boundary is slightly non-convex (the constant-hue line to `#0000ff` dips out by < 0.001 in linear RGB), consistent with Ottosson's note that blues "folded in on themselves slightly".
- **Gamut clipping:** per-channel RGB clamping distorts hue ("Hues are heavily distorted", Ottosson 2021). CSS Color 4's gamut mapping works in OkLCh and reduces chroma at constant lightness and hue (its Ray Trace and EdgeSeeker methods). Whether each browser maps or clips when displaying out-of-gamut `oklch()` is UNVERIFIED. DEOS's own converter clamps per channel (`color.ts:87`), so contrast for an out-of-gamut token is computed on a clipped colour. Rule: keep the sRGB value in gamut, and add P3 chroma only inside `@media (color-gamut: p3)`.

### DO NOT BUILD (research/02:130)
- **Hue-harmony scoring.** research/02 reports 52 % inter-rater agreement (O'Donovan 2011). Harmony schemes stay a STYLE input to the palette, never a score.
- **Symmetry or centre-of-mass balance scores** (Silvia & Barona 2009). Balance is a CRITIC judgement that cites a screenshot (`foundations/composition-and-layout`).
- Aesthetic metrics explain only about 30–50 % of the variance in ratings (Reinecke 2013; Miniukovich & De Angeli 2015). research/02 itself marks these numbers UNVERIFIED because the papers were not opened. Taken together: count tells, don't compute beauty.

### Light
- One global light source. Every `box-shadow` offset shares the sign of x and y and one y:x ratio; Comeau's example uses y = 2x (research/06 §4.1, [L1]). Elevation raises offset and blur and lowers opacity (§4.2). It is CHECKABLE: read `census.shadows` (top 6 values, `inpage.ts:300`) and compare the signs and ratios.
- The image's key light must agree. A dish lit from the right needs UI shadows that fall left (research/06 §4.1). That is a CRITIC call.
- STYLE options: warm key light with cool shadows; shadows tinted with the background hue (`--shadow-color`, research/06 §4.2); on dark UI, show elevation with lighter surfaces instead of shadows (§4.2, [L4]).

### Rhythm and pacing
A CRITIC heuristic, with no score. Use the pacing map and the density alternation rules in `foundations/composition-and-layout`. The only deterministic signals are `repetitive-grid` (`inpage.ts:290`), `fade-up-everywhere` (`lint.ts:62`) and section heights read from the full-page capture.

### Motion maths
- **Keyword curves** (CSS Easing 1 §2.2): `ease` (0.25, 0.1, 0.25, 1), `ease-in` (0.42, 0, 1, 1), `ease-out` (0, 0, 0.58, 1), `ease-in-out` (0.42, 0, 0.58, 1). The DEOS entrance default is `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)` (`engineering/design-tokens`). Use ease-out for entrances, ease-in for exits, and ease-in-out for in-place changes.
- **Linear is wrong for UI motion:** real objects accelerate and decelerate, so a constant-velocity start and stop reads mechanical. There are three exceptions. Progress bars map value to time. Scroll-scrubbed motion takes its easing from the finger, so the timeline stays linear (`scroll-sequence`, `text-reveal`). Constant loops such as spinners and `marquee` have no start or stop. The lint skips these cases (`lint.ts:52`).
- **Spring physics** (motion-dom 12.38.0 `spring.mjs`): damping ratio ζ = c / (2√(k·m)) (line 182); natural frequency ω₀ = √(k/m); damped frequency ω_d = ω₀√(1−ζ²) (lines 31-32). Overshoot = e^(−ζπ/√(1−ζ²)) (the standard second-order step response; recipe 3 reproduces it).
  - Raising stiffness k makes the spring faster, and bouncier at fixed c. Raising damping c reduces bounce without changing ω₀. Raising mass m makes it slower and bouncier (ζ ∝ 1/√m).
  - Motion's time-based API: `bounce` = 1 − ζ (line 50). `visualDuration` sets k = (2π / (1.2·visualDuration))² and c = 2(1 − bounce)√k (lines 137-141). The defaults k 100, c 10, m 1 (lines 8-10) give ζ = 0.5, which is playful rather than neutral.

| Character | k / c / m | ζ | Overshoot | Settles (0.5 %) | Use |
|---|---|---|---|---|---|
| Precise, fastest | 300 / 30 / 1 | 0.87 | 0.4 % | 282 ms | menus, toggles, layout (FLIP) |
| Critical, no overshoot | 300 / 34.64 / 1 | 1.00 | 0 % | 428 ms | when any overshoot is wrong (finance, medical) |
| Confident | 200 / 20 / 1 | 0.71 | 4.3 % | 496 ms | cards, sheets, drag release |
| Heavy, luxurious | 120 / 22 / 1.5 | 0.82 | 1.1 % | 798 ms | hero objects, large media |
| Playful (Motion default) | 100 / 10 / 1 | 0.50 | 16.3 % | 916 ms | celebratory moments only |
Values from recipe 3 (DERIVED). A slightly underdamped spring (ζ 0.85–0.9) settles faster than a critically damped one at the same k (282 ms vs 428 ms). Never bounce `opacity`: it overshoots past 0 or 1 (physics-based-easing.md).

### Grid maths
- Column width = (W − 2·margin − (n−1)·gutter) / n. Span width for s columns = s·col + (s−1)·gutter. At a 1360 px max width with a 24 px gutter and 12 columns: col = (1360 − 264) / 12 = 91.33 px, and a 4-column span is 437.33 px. Use `fr`, never hard-coded px.
- Choose n by its divisors: 12 gives 1, 2, 3, 4, 6, 12; 10 gives 2 and 5; 8 gives 2 and 4. Odd or uneven named tracks (2fr/7fr/3fr) suit asymmetric editorial layouts.
- Margin ≥ gutter, typically 2–4× on desktop (DEOS default). A margin smaller than the gutter makes the page feel wider than its content.
- Baseline: unit u = body line height in px. Vertical spaces are multiples of u/2. Images can't be forced onto u without distorting their crops, so use rhythm, not lock.

## Recipes

### 1. Type-scale consistency from tokens (run from the repo root; uses the DEOS engine)
```bash
node --input-type=module -e '
import fs from "node:fs";
import { flatten, resolve } from "./.design-engineering/scripts/lib/tokens.ts";
const px = (v) => { const m = String(v?.fontSize ?? v).match(/^([\d.]+)(rem|em|px)?$/); return m ? +m[1] * (m[2] === "px" ? 1 : 16) : null; };
const s = resolve(flatten(JSON.parse(fs.readFileSync(process.argv[1], "utf8"))))
  .filter((t) => t.path[0] === "text").map((t) => px(t.value)).filter(Boolean).sort((a, b) => a - b);
console.log("sizes", s.join(" "), "| ratios", s.slice(1).map((x, i) => (x / s[i]).toFixed(3)).join(" "), "| span", (s.at(-1) / s[0]).toFixed(2));
' sites/<site>/design/tokens.json
```
Tested 2026-11-08 on a fixture; it printed `ratios 1.143 1.250 1.250 1.250 2.048 | span 4.57`. That is consistent: 1.25 with one display jump. `clamp()` sizes are skipped, so keep their max sizes as static tokens.

### 2. OKLCH ramp check: monotonic L, minimum ΔL, sRGB gamut (standalone, Node ≥ 22)
```js
// ramp-check.mjs — usage: node ramp-check.mjs path/to/tokens.json
import fs from 'node:fs';
const toLin = (L, C, H) => { const h = H * Math.PI / 180, a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]; };
const parse = (v) => { const m = typeof v === 'string' && v.match(/^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)/i); return m && { L: m[2] ? m[1] / 100 : +m[1], C: +m[3], H: +m[4] }; };
const walk = (node, path) => {
  const steps = Object.entries(node).filter(([k, v]) => /^\d+$/.test(k) && parse(v?.$value)).map(([k, v]) => ({ k: +k, ...parse(v.$value) })).sort((a, b) => a.k - b.k);
  if (steps.length >= 3) {
    const d = steps.slice(1).map((s, i) => s.L - steps[i].L);
    const mono = d.every((x) => x < 0) || d.every((x) => x > 0);
    const out = steps.filter((s) => toLin(s.L, s.C, s.H).some((c) => c < -1e-4 || c > 1 + 1e-4)).map((s) => s.k);
    console.log(`${path}: L ${mono ? 'monotonic' : 'NOT monotonic'}; min |ΔL| ${Math.min(...d.map(Math.abs)).toFixed(3)}; outside sRGB: ${out.join(', ') || 'none'}`);
  }
  for (const [k, v] of Object.entries(node)) if (v && typeof v === 'object' && !('$value' in v) && !k.startsWith('$')) walk(v, `${path}.${k}`);
};
walk(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).color ?? {}, 'color');
```
The matrix constants are the same ones `color.ts:75-89` uses. Tested 2026-11-08: it flagged a ramp whose 700 step was lighter than its 500, and an `oklch(0.55 0.30 264)` step outside sRGB. Aliases (`{…}`) and literal values that aren't `oklch()` are skipped.

### 3. Spring → CSS `linear()` token (no library; `linear()` is Baseline since 2023-12-11, physics-based-easing.md:70)
```js
// spring.mjs — usage: node spring.mjs <stiffness> <damping> [mass]
const [k, c, m = 1] = process.argv.slice(2).map(Number);
const w0 = Math.sqrt(k / m), z = c / (2 * Math.sqrt(k * m)), wd = w0 * Math.sqrt(Math.abs(1 - z * z));
const x = (t) => z < 1 ? 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + (z * w0 / wd) * Math.sin(wd * t))
  : z === 1 ? 1 - (1 + w0 * t) * Math.exp(-w0 * t)
  : 1 - Math.exp(-z * w0 * t) * (Math.cosh(wd * t) + (z * w0 / wd) * Math.sinh(wd * t));
let T = 0.01; for (let t = 0, last = 0; t < 10; t += 0.001) { if (Math.abs(1 - x(t)) > 0.005) last = t; T = last; }
const stops = Array.from({ length: 41 }, (_, i) => +x((T * i) / 40).toFixed(3));
console.log(`--ease-spring: linear(${stops.join(', ')});\n--duration-spring: ${Math.round(T * 1000)}ms;`);
```
Store the output as `ease` and `duration` tokens, and always pair the curve with its duration (`linear()` does not compute one). Put a `cubic-bezier` fallback first, and use a plain fade or no transition under `prefers-reduced-motion`.

## Failure modes → fixes
| Failure | Fix |
|---|---|
| "Golden ratio" given as the reason for a layout | state the real reason (hierarchy, measure, grid divisors); φ is STYLE at best |
| Type scale with ratios of 1.2, 1.5, 1.1 and 1.33 | recompute from one ratio plus one deliberate display jump; check with recipe 1 |
| A ramp where 700 is lighter than 500 | re-space L monotonically, with ΔL ≥ 0.04 between steps |
| A vivid "blue-50" or "yellow-900" | taper chroma toward the ends; check against the cusp table and recipe 2 |
| A balance or harmony score in a review | delete the number; write a CRITIC judgement that cites the screenshot |
| Shadows going both ways on one page | one `--shadow-*` family generated from a single offset direction |
| `transition: transform 300ms linear` on a card | an easing token (`--ease-out-expo`) or a spring from recipe 3 |
| A bouncy default spring on every element | precise or confident springs for UI; keep playful ones for single moments |

## Critic checks
- [typography] Recipe 1 output is cited, with one consistent ratio (±5 %) plus at most one display jump, and a span ≥ 2.5×.
- [color_light] Recipe 2 reports every ramp monotonic with no out-of-gamut steps, or the P3-only steps sit behind `@media (color-gamut: p3)`.
- [color_light] All shadows in `census.shadows` and in the section captures fall the same way, and agree with the hero image's light.
- [composition] No review contains a numeric balance, symmetry or harmony score; balance is judged in words against a named capture.
- [interaction] No `linear-ease` lint notes remain, except on progress, scrub or loop motion.
- [interaction] Every spring in INTERACTIONS.md lists its k, c, m, ζ and settle time, and ζ < 0.7 appears only on celebratory moments.
- [token_adherence] Ease and duration tokens are named `--ease-*` and `--duration-*`, and no raw `cubic-bezier()` or `linear()` appears outside the token file.
