---
title: Scenery waves — a token-bound WebGL backdrop (fbm + domain warp) for fog, swell or aurora
id: recipes/scenery-waves
brand_fit: [abstract, data, climate, infrastructure and deep-tech brands; architecture and engineering studios as a quiet backdrop; SaaS/fintech hero backgrounds (research 06 §8.6: "Backgrounds OK")]
avoid_when: [the business sells something you can photograph (food, rooms, people, products: research 06 §8.5, "not a substitute"), the backdrop would be the hero subject rather than behind real copy, the palette has no tokens yet, a page already has another moving layer (one ambient motion per view)]
deps: [none]
perf_budget: "One full-screen triangle, 5-octave fbm × 3 (two warp levels) per pixel, drawn at 0.6 × CSS × min(DPR, 1.5) and stretched; ≤ 30 fps; 0 work off-screen or in hidden tabs. Measured under SwiftShader (software GL): renderFrame ≤ 2 ms to submit at 864×540."
reduced_motion: "One still frame (posterPhase), no loop. Without WebGL, or after a context loss, the host shows a CSS gradient poster built from the same four tokens."
---

# Scenery waves

A slow field of fog, swell or aurora, coloured **only** by the brand's tokens. It sits behind real copy as
weather, not as a demo. The same seed always gives the same scene, and `renderFrame(i, n)` renders a seamless
loop offline for `bin/deos frames render`.

| File | What it is |
|---|---|
| `scenery-waves.js` | `mountWaves(canvas, options) → { mode, renderFrame(i, n), destroy }`. It also exports the shared helpers `readColors`, `readDurationMs`, `mulberry32` and `createLoop`. |
| `scenery-waves.css` | `.scenery` host: the token gradient poster, the canvas under the content, `.is-fallback`, print. |
| `demo.html` | "Northlight": a climate-data hero over fog banks, with the `deosRenderFrame` hook. |

## When to use

Use it as the backdrop for a brand whose product is abstract (data, infrastructure, research), behind a headline
that says something specific. The motif should mean something for the business: fog for weather data, swell for
maritime, aurora for a night-sky or energy brand. Never use it in place of a venue's real photography
(knowledge/craft/imagery-and-art-direction.md, rung 6).

## Anatomy

- **Shader.**
  - Value-noise fbm, 5 octaves, rotated per octave, then two levels of domain warp (`q`, then `r`).
  - The noise domain is stretched horizontally (`stretch`, default 2.2). Isotropic noise reads as generic
    clouds; stretched, it reads as banks of fog or swell lines.
  - Colour is `mix(deep, mid, f)`, then the light token in a soft band (≤ 55%), then the accent at ≤ 30% where
    `r.x` peaks. The accent stays rare.
  - A gentle vignette, plus a **static** dither (`hash(gl_FragCoord)`): it removes 8-bit banding without the
    "boiling" of animated grain.
- **Loop.** Time enters as a point on a circle in noise space, `(cos 2πφ, sin 2πφ) × 0.55`, so phase 1 equals
  phase 0. `renderFrame(i, n)` draws phase `i/n`: n frames loop seamlessly.
- **Tokens.**
  - `readColors` resolves each token through a 1×1 2D canvas, so `oklch()`, hex or `var()` aliases all become sRGB.
  - `readDurationMs` parses `--duration-slow` (`1100ms` or `1.1s`). One loop lasts duration × `cycles`: 1100 ms
    × 48 ≈ 53 s.
  - A missing token throws with its name. There is no silent default colour.
- **Determinism.** `seed` → mulberry32 → the noise offset. `renderFrame` uses no clock and no `Math.random`, and
  calls `gl.finish()`. Verified: three frames differ, and rendering frame 1 again gives an identical screenshot.
- **Budget.**
  - The drawing buffer is `resolution` (0.6) × CSS size × min(DPR, 1.5); the soft image hides the upscale.
  - An fps cap of 30.
  - `createLoop` runs only while an IntersectionObserver reports the canvas on screen **and**
    `document.hidden` is false. Paused time does not advance the phase.
- **Fallbacks.**
  - No WebGL, or a shader that fails to compile: `.is-fallback` on the host, the CSS gradient poster (same
    tokens) and a `console.warn`.
  - `webglcontextlost` shows the same poster.

## Integration

### Vanilla

```html
<link rel="stylesheet" href="/scenery/scenery-waves.css">
<header class="hero scenery">
  <canvas class="scenery__canvas" aria-hidden="true"></canvas>
  <h1>…</h1>
</header>
<script type="module">
  import { mountWaves } from '/scenery/scenery-waves.js';
  mountWaves(document.querySelector('.scenery__canvas'), { seed: 11 });
</script>
```

```css
/* map the scenery aliases onto brand tokens (design/build/tokens.css) */
:root {
  --color-scenery-1: var(--color-night);  /* deep   */
  --color-scenery-2: var(--color-deep);   /* mid    */
  --color-scenery-3: var(--color-mist);   /* light  */
  --color-scenery-4: var(--color-signal); /* accent */
}
```

### React / Next.js

```tsx
'use client';
import { useEffect, useRef } from 'react';
import { mountWaves } from './scenery-waves.js';

export function WavesBackdrop({ seed = 1 }: { seed?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const scene = mountWaves(ref.current!, { seed });
    return () => scene.destroy();
  }, [seed]);
  return <canvas ref={ref} className="scenery__canvas" aria-hidden="true" />;
}
```

### Offline frames (`bin/deos frames render`)

The page sets `window.deosRenderFrame = (i, n) => scene.renderFrame(i, n)` and `window.deosSceneReady = true`
(the engine contract, `scripts/lib/media.ts:79-95`). Then render a loop and encode it:

```bash
bin/deos frames render http://localhost:5173/scenery.html --out renders/fog --frames 96 --size 1920x1080
bin/deos frames encode renders/fog --out public/seq/fog --width 1920 --mobile-width 900
```

## Tuning knobs

| Option | Default | Notes |
|---|---|---|
| `palette` | `--color-scenery-1…4` | Deep, mid, light, accent. Keep deep and mid close in lightness (Δ L ≤ 12%), or it reads as a lava lamp. |
| `cycles` × `durationToken` | 48 × `--duration-slow` | A loop of 40–90 s. Under 20 s the movement becomes the subject. |
| `stretch` | 2.2 | 1 = clouds; 2–3 = fog or swell; > 4 = streaks. |
| `scale` | 1.3 | Feature size. Above 2.5 it gets busy. |
| `warp` | 1.5 | 0.8–2. Above 2.5 it marbles (the "shader demo" look). |
| `grain` | 0.012 | 0.008–0.02: dithering, not texture. |
| `resolution` / `dprCap` / `fps` | 0.6 / 1.5 / 30 | Lower `resolution` first on weak GPUs; the image is soft anyway. |
| `seed` | 1 | Choose a seed with art direction, then keep it fixed. |

## The "generic shader demo" anti-pattern

This is what jurors and the critic discount (research 06 [Q2]; research/10, critic anti-pattern):

- saturated rainbow or neon palettes that come from no token;
- fast motion, where the backdrop is the show;
- high-frequency marbling (warp > 2.5, scale > 2.5);
- full-contrast colour cycling, or a purple–blue gradient on any brand;
- no copy over it, or copy that fights it for contrast;
- the same shader on a bakery and a bank.

The recipe's defaults avoid each of these: palette from tokens, a loop of 40–90 s, low contrast, a rare accent,
a stretched field with a meaning (fog, swell), and a scrim under the copy.

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| "Looks like a CodePen" | Demo palette, fast loop, heavy warp | Tokens only; `cycles` ≥ 40; `warp` ≤ 2; a motif tied to the business |
| Copy unreadable in places | The light band passes behind the text | A token scrim under the copy (demo: `.hero::after`); test the worst frame |
| Banding in dark gradients | 8-bit output | Static dither `grain` (built in) |
| Fan spins, battery drains | Full-res, uncapped, running off-screen | `resolution` 0.6, DPR ≤ 1.5, 30 fps, IO and visibility pause (built in) |
| Black box when WebGL is off | No poster | The CSS gradient poster from the same tokens (built in; verified with WebGL disabled) |
| Frames do not loop | Time used as a linear offset | Phase on a circle (built in) |
| Different output on each render | Clock or `Math.random` in the frame path | `renderFrame` is a pure function of the seed, i/n and size (verified) |

## Critic checks

- [ ] Every colour on the backdrop comes from a token (compare with `tokens.json`); the accent covers < 5% of the area.
- [ ] Watch for 10 s: is the motion barely perceptible? If you can describe the motion, it is too fast.
- [ ] Copy over the backdrop passes 4.5:1 on the worst frame.
- [ ] The motif is tied to the business (state it in one sentence), not "nice gradients".
- [ ] Reduced motion: one still frame. WebGL disabled: the token gradient poster, no error.
- [ ] Off-screen: no frames (Performance panel).

## Verification (2026-11-09)

The test ran in Playwright Chromium 158. WebGL ran on **SwiftShader**, a software renderer
(`ANGLE … SwiftShader driver`), not a GPU. `demo.html` results:

- **Modes:** desktop 1440×900, mobile 390×844 at 3×, reduced motion and WebGL disabled all passed: 0 console
  errors, 0 external requests, no overflow.
- **Drawing buffer:** 864×540 at desktop (0.6 × 1440 × DPR 1); 351×760 on the 3× phone (0.6 × 390 × 1.5).
- **Frame hook:** `deosRenderFrame(i, 3)` for i = 0, 1, 2 gave three different screenshots, and frame 1
  rendered again was identical. Each call took ≤ 2 ms.
- **WebGL disabled:** `.is-fallback`, the gradient poster, and one `console.warn` (no error).
- **Changed after looking:** isotropic noise read as generic clouds, so `stretch` was added (default 2.2) and
  now reads as fog banks.
- **Not measured:** frame time on a real GPU or a phone.
