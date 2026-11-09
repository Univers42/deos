---
title: Scenery contours — token-bound topographic lines (marching squares over seeded noise), slowly morphing or still
id: recipes/scenery-contours
brand_fit: [landscape architecture, architecture and urbanism, surveying and geospatial, outdoor and mountain brands, editorial covers about place, research institutes]
avoid_when: [the business sells something you can photograph and the photo exists, the page already uses a map (two map languages fight), long body text sits on it without a ground panel, the brand is playful or loud]
deps: [none]
perf_budget: "Canvas 2D, DPR ≤ 2 (lines must stay crisp), a 7 CSS px marching-squares grid (~26k cells at 1440×900), 16 levels, one stroke() per level. A redraw measured 74–78 ms in software Chromium at 1440×900; live redraws are capped at 12 per second, and paused off-screen and in hidden tabs. Use animate: false (one still) on weak devices or long pages."
reduced_motion: "One still (phase 0); no loop. animate: false does the same for everyone. The ground token is the poster before JS and in print."
---

# Scenery contours

A survey sheet as a backdrop:

- contour lines extracted with marching squares from a seeded fbm heightmap;
- an **index contour** every 4th level (heavier, as on real topographic maps);
- one **datum** line in the accent token.

The terrain morphs over a seamless loop of about a minute, or stays still. Colours come only from tokens.

| File | What it is |
|---|---|
| `scenery-contours.js` | `mountContours(canvas, options) → { mode, renderFrame(i, n), destroy }`. It also exports `perlin2` and the shared scenery helpers. |
| `scenery-contours.css` | `.scenery` host: the ground-token poster and the canvas under the content. |
| `demo.html` | "Terrain Office": a landscape-architecture hero with a map legend, and the `deosRenderFrame` hook. |

## When to use

For practices whose work begins with ground and place (landscape, urbanism, surveying, outdoor brands), or as a
quiet editorial texture for a story about a place. The legend in the demo makes the motif literal: it reads as a
map, not as decoration.

## Anatomy

- **Heightmap.** On a grid every `cell` CSS px, `h = 0.68·fbm₁(p + c(φ)) + 0.32·fbm₂(1.7p + 40 − 0.7·c(φ))`, where
  `c(φ) = 0.35·(cos 2πφ, sin 2πφ)` and each fbm has 3 octaves of seeded Perlin noise. The two layers travel on
  **opposite** circles, so the terrain changes shape (not a pan), and phase 1 equals phase 0.
- **Marching squares.**
  - 16 cases; segment ends are linearly interpolated along the cell edges.
  - Saddles (cases 5 and 10) are resolved with the cell-centre average. Both table entries assume the centre
    is above the level; when it is not, the other pair is used. A review found that condition inverted and
    fixed it before the first render.
- **Fixed levels.** The levels are spaced over a fixed range [−0.5, 0.5], not the min/max of each frame, so the
  number of lines never flickers as the terrain moves.
- **Hierarchy.**
  - Contours are `lineWidth` 0.7 at alpha 0.42.
  - Index contours (every `indexEvery`) are 1.3 at alpha ×1.4.
  - The datum (the middle level by default) uses the accent token.
  - One `stroke()` per level.
- **Determinism and tokens.**
  - `renderFrame(i, n)` draws phase `i/n`, a pure function of the seed, the phase and the size.
  - Colours come through `readColors` (any CSS colour, including `var()` aliases), time from `readDurationMs`.
  - A missing token throws with its name.
- **Budget.**
  - DPR ≤ 2.
  - At most 12 redraws per second (the motion is slow, so more buys nothing).
  - `createLoop` pauses off-screen and in hidden tabs.
  - Resize is debounced 120 ms.

## Integration

```html
<link rel="stylesheet" href="/scenery/scenery-contours.css">
<header class="hero scenery">
  <canvas class="scenery__canvas" aria-hidden="true"></canvas>
  …
</header>
<script type="module">
  import { mountContours } from '/scenery/scenery-contours.js';
  mountContours(document.querySelector('.scenery__canvas'), { seed: 3 });   // { animate: false } for a still
</script>
```

```css
:root {
  --color-scenery-ground: var(--color-sheet);
  --color-scenery-line: var(--color-survey);
  --color-scenery-accent: var(--color-datum);
}
```

For React / Next.js, use the same `'use client'` wrapper as `scenery-waves` (README), calling `mountContours`.
For offline frames, use `window.deosRenderFrame` + `window.deosSceneReady` and `bin/deos frames render <url> --frames 96`;
the n frames form a seamless loop.

## Tuning knobs

| Option | Default | Notes |
|---|---|---|
| `levels` / `indexEvery` | 16 / 4 | 10–20 levels. More reads as a fingerprint (busy). |
| `noiseScale` | 0.0021 | Terrain size: lower = broad hills; above 0.004 = noise. |
| `cell` | 7 | 5–9 CSS px. Smaller is smoother and costs ~(7/cell)². |
| `alpha` / `lineWidth` / `indexWidth` | 0.42 / 0.7 / 1.3 | Keep plain contours faint; the index lines carry the structure. |
| `datum` | middle level | -1 for none. One accent line, never several. |
| `cycles` × `durationToken` | 60 × `--duration-slow` | 45–120 s. Faster and the ground "boils". |
| `animate` | true | false = one still, the cheapest and often the most editorial. |
| `seed` | 3 | Choose with art direction: leave quiet terrain where the headline sits. |

## The "generic shader demo" anti-pattern (contour edition)

The look a juror discounts:

- neon or rainbow contours on black;
- elevation-coloured bands (hypsometric tints) not tied to the brand;
- fast, boiling terrain;
- dense fingerprint lines;
- lines drawn at full contrast behind body text.

The recipe uses ink on the sheet token, a faint/index/datum hierarchy, fixed levels, a loop of about a minute (or
none), and a ground panel behind the copy.

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| Lines pop in and out while animating | Levels from per-frame min/max | Fixed level range (built in) |
| Broken or crossing lines at saddles | Inverted or unresolved saddle cases | Centre-average resolution (built in; verified visually) |
| Looks like a fingerprint | Too many levels, too high a frequency | `levels` ≤ 20, `noiseScale` ≤ 0.003 |
| Jank on phones | Redrawing at 60 fps | 12 fps cap (built in); `animate: false` |
| The terrain only slides | A single noise layer offset in time | Two layers on opposite circles (built in) |
| Headline sits on a dense knot of lines | An unlucky seed or a panel-less layout | Choose the seed; add a ground panel (demo `.title`) |

## Critic checks

- [ ] It reads as a map (a hierarchy of contour, index and datum), and the business has a reason to show ground.
- [ ] Colours: ground, line and accent are tokens; the accent marks one level only.
- [ ] Watching for 10 s: the change is noticeable only on a second look.
- [ ] Copy sits on a ground panel or on quiet terrain; 4.5:1 holds.
- [ ] Reduced motion: one still.
- [ ] No hypsometric rainbow, no glow, no neon.

## Verification (2026-11-09)

The test ran in Playwright Chromium 158 (software rendering). `demo.html` results:

- **Modes:** desktop 1440×900, mobile 390×844 at 3× (backing store 780×1688, DPR capped to 2), reduced motion,
  and the WebGL-disabled run (unused here) all passed: 0 console errors, 0 external requests, no overflow.
- **Frame hook:** `deosRenderFrame(i, 3)` for i = 0, 1, 2 gave three different screenshots, and frame 1
  rendered again was identical. Timings: 74–78 ms.
- **Looked at:** on desktop and mobile the hierarchy reads, the datum is a single terracotta level, and the
  title and legend sit on paper panels.
- **Not measured:** real-device redraw time.
