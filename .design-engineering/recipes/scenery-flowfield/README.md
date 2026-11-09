---
title: Scenery flow field — a token-bound streamline drawing (curl noise, canvas 2D) that draws itself, then holds
id: recipes/scenery-flowfield
brand_fit: [engineering and environmental consultancies (wind, water, energy), architecture and urbanism studios, research labs, data and mapping products, editorial covers for abstract topics]
avoid_when: [the business sells something you can photograph (food, rooms, people, products), the copy over it is long body text, a busy page already has motion, the brand voice is loud or playful (this is a quiet, drawn look)]
deps: [none]
perf_budget: "Canvas 2D, DPR ≤ 1.5, ~0.5 particles per 1000 CSS px² (648 at 1440×900, 165 on a 390×844 phone), two stroke() calls per step batch, ≤ 30 fps while drawing, then zero work once complete (~26 s with 1100ms × 24). Paused off-screen and in hidden tabs. Measured in software Chromium: ~330 ms per third of the drawing in renderFrame."
reduced_motion: "The finished drawing appears at once (no build-up). The ground token is the poster before JS and in print."
---

# Scenery flow field

Thin, faint streamlines follow the curl of a seeded noise field and accumulate like a pen-plotter drawing in the
brand's ink. It **draws itself once**, over a time derived from a duration token, and then holds still. That is
calmer than an endless particle screensaver, and it is cheap: after the drawing completes, nothing runs.

| File | What it is |
|---|---|
| `scenery-flowfield.js` | `mountFlowfield(canvas, options) → { mode, renderFrame(i, n), destroy }`. It also exports `perlin2` and the shared scenery helpers. |
| `scenery-flowfield.css` | `.scenery` host: the ground-token poster and the canvas under the content. |
| `demo.html` | "Halden Wind": a wind-comfort consultancy hero over its own streamlines, with the `deosRenderFrame` hook. |

## When to use

When flow is literally the business (wind, water, traffic, energy, data movement), or as a quiet drawn texture
for an architecture or research brand. Tie it to the business in one sentence, or do not use it.

## Anatomy

- **Field.**
  - The potential is ψ = Perlin(x, y) + ½ Perlin at 2.1× frequency, seeded.
  - Velocity is its **curl**, (∂ψ/∂y, −∂ψ/∂x), normalised. A curl field has no divergence, so streamlines
    swirl into eddies and never collapse into sinks or bunch into blobs, which plain angle-from-noise fields do.
- **Particles.**
  - About 0.5 per 1000 CSS px², spawned by mulberry32(seed), each with a seeded lifetime of 60–280 steps.
  - A particle that dies or leaves the box respawns at a seeded position, so density stays even.
  - 4% use the accent token (alpha ×3); the rest use the line token at alpha 0.08.
  - Density comes only from accumulation: there is no blur and no glow.
- **Drawing.**
  - Each step batch is one `beginPath`, with `moveTo`/`lineTo` per particle, and one `stroke()` per colour.
  - The live loop maps elapsed time to a step count, `steps × elapsed / (duration × cycles)`, and stops itself
    at the last step.
- **Determinism.**
  - `renderFrame(i, n)` brings the drawing to exactly `round((i + 1)/n × steps)` steps.
  - Called in order it continues; called backwards it resets and replays.
  - No clock and no `Math.random`. Same seed and same size give the same pixels; verified by re-rendering a frame.
- **Tokens.**
  - `readColors` resolves `--color-scenery-ground/line/accent` (any CSS colour, including `var()` aliases)
    through a 1×1 canvas.
  - `readDurationMs` reads `--duration-slow`.
  - A missing token throws with its name.
- **Resize.** Debounced 150 ms; the drawing is replayed to the same step count at the new size.

## Integration

```html
<link rel="stylesheet" href="/scenery/scenery-flowfield.css">
<header class="hero scenery">
  <canvas class="scenery__canvas" aria-hidden="true"></canvas>
  …
</header>
<script type="module">
  import { mountFlowfield } from '/scenery/scenery-flowfield.js';
  mountFlowfield(document.querySelector('.scenery__canvas'), { seed: 7 });
</script>
```

```css
:root {
  --color-scenery-ground: var(--color-paper);
  --color-scenery-line: var(--color-graphite);
  --color-scenery-accent: var(--color-signal);
}
```

For React / Next.js, use the same `'use client'` wrapper as `scenery-waves` (README), calling `mountFlowfield`.

For offline frames, the page sets `window.deosRenderFrame = (i, n) => scene.renderFrame(i, n)` and
`window.deosSceneReady = true`; then run `bin/deos frames render <url> --frames 72`. The frames show the drawing
building up. Use the last one as a still poster.

## Tuning knobs

| Option | Default | Notes |
|---|---|---|
| `cycles` × `durationToken` | 24 × `--duration-slow` | 20–40 s to draw. Faster turns it into an effect. |
| `noiseScale` | 0.0016 | Broad currents. Above 0.004 it gets nervous. |
| `density` / `alpha` | 0.5 / 0.08 | Together these set the tone. Keep the finished drawing's darkest areas at ≤ 30% ink, so copy stays readable. |
| `steps` / `stepPx` | 420 / 1.2 | Streamline length; longer reads more "fluid". |
| `lineWidth` | 0.7 | 0.5–1 CSS px. Thicker reads as a screensaver. |
| `accentShare` | 0.04 | ≤ 5%. The accent marks the flow; it does not colour it. |
| `seed` | 7 | Pick with art direction and keep it; review 3–5 seeds as a contact sheet. |

## The "generic shader demo" anti-pattern (canvas edition)

What makes a flow field look like a CodePen:

- glowing additive particles on black;
- rainbow hue by angle;
- an endless, fast loop;
- trails that fade with a translucent black rect (smearing);
- mouse repulsion;
- thick lines;
- the field that ships with the tutorial (every particle snaking left to right).

The recipe uses ink on the brand ground, token colours only, curl eddies, a drawing that completes and holds, no
interaction, and lines under 1 px.

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| Lines bunch into dark blobs | Angle-from-noise field with sinks | Curl field (built in) |
| Looks like a screensaver | Endless loop, glow, thick lines | Draw once, then hold; alpha accumulation; ≤ 1 px (built in) |
| Copy hard to read | Dense ink behind text | Lower `density`/`alpha`; a paper panel behind the copy (demo `.copy`) |
| Different drawing on resize | Particles re-seeded from a different count | Expected, since count follows area; the seed keeps it stable per size. Fix the box size for art-directed stills |
| CPU busy forever | Loop never stops | The loop stops at the last step (built in) |
| Reduced-motion users see it build | Live path started | The finished drawing is drawn at once (built in) |

## Critic checks

- [ ] One sentence ties the flow to the business.
- [ ] Colours: ground, line and accent are tokens; the accent covers < 5% of strokes.
- [ ] After the build time, nothing moves (Performance panel: idle).
- [ ] Copy over it passes 4.5:1 on the finished drawing.
- [ ] Reduced motion: the finished drawing, immediately.
- [ ] It does not read as a screensaver: no glow, no rainbow, no endless motion.

## Verification (2026-11-09)

The test ran in Playwright Chromium 158 (software rendering). `demo.html` results:

- **Modes:** desktop 1440×900, mobile 390×844 at 3×, reduced motion, and the WebGL-disabled run (not used by
  this recipe) all passed: 0 console errors, 0 external requests, no overflow.
- **Canvas backing store:** 1440×900 on desktop; 585×1266 on the 3× phone (DPR capped to 1.5).
- **Frame hook:** `deosRenderFrame(i, 3)` for i = 0, 1, 2 gave three different screenshots, and frame 1
  rendered again was identical. Timings: 33, 327 and 325 ms.
- **Looked at:** the finished desktop drawing reads as graphite streamlines with a few red lines; the copy
  panel keeps the text clean.
- **Not measured:** real-device frame time while drawing.
