---
title: Three hero — a real product model turned by scroll in React Three Fiber, poster first
id: recipes/three-hero
brand_fit: [products with a real glTF model where "it is live 3D" is part of the pitch (hardware, design objects, footwear, instruments), configurators' landing heroes, architecture models]
avoid_when: [there is no real model (never fake a product), the turn is a fixed path that a pre-rendered sequence tells as well (blender-turntable + scroll-sequence is lighter and path-traced), the page's LCP budget cannot afford a 291 KB gzip chunk even lazily, orbit controls on a marketing hero (people scroll, they do not drag), "a boilerplate WebGL plane" (research 06 [Q2])]
deps: ["three@0.187.0 (MIT)", "@react-three/fiber@9.8.2 (MIT; peer react >=19 <19.4, so pin React; next@16.4.5 in sites/atelier-north runs react 19.3.1)", "@react-three/drei@10.7.9 (MIT)", "@types/three@0.187.0 (dev)", "next@16.4.5 (next/dynamic)"]
perf_budget: "First load: the poster only (it is the LCP). The 3D chunk (three + R3F + used drei parts) measured 1.07 MB minified / 291 KB gzip with esbuild, and React + ReactDOM 66 KB gzip. It is fetched near the viewport, after the poster. Model ≤ 2 MB (Draco/Meshopt), HDRI 1k ≤ 1.5 MB. frameloop demand: 0 draw calls while idle (measured); DPR ≤ 1.75."
reduced_motion: "Poster only: no tall track, no canvas, and the 3D chunk, model and HDRI are never requested (measured). Switching to reduced motion while the 3D is live unmounts it. Save-Data and no-WebGL2 get the same poster."
---

# Three hero

A real model, lit by a self-hosted HDRI and grounded by a contact shadow, turns as the visitor scrolls through a
tall section. It renders **only** while the turn changes. A poster that matches the 3D's first frame is the LCP
element and every fallback.

| File | What it is |
|---|---|
| `ProductHero.tsx` | `'use client'` section. Poster, gating (reduced motion, Save-Data, WebGL2), lazy mount near the viewport, `next/dynamic` with `ssr: false`, error boundary, crossfade. |
| `ProductCanvas.tsx` | The R3F scene (default export): demand frameloop, DPR clamp, Neutral tone mapping, `Environment files`, short-side camera fit, damped scroll turntable, `ContactShadows`. |
| `product-hero.css` | Tall section, sticky stage, poster/canvas stacking, crossfade, reduced-motion layout. |
| `demo.html` | Dependency-free: the poster path (what reduced-motion, Save-Data and no-WebGL visitors get, and what everyone sees first). The live 3D needs the npm packages, which DEOS does not install; it was verified in /tmp (below). |

## When to use

Use it when the brand has a real model and being able to turn it live is the point. If the camera path is fixed
(a turn, an exploded view), prefer `blender-turntable` → `scroll-sequence`: it is path-traced, needs no WebGL
and drops the ~291 KB gzip chunk. One 3D scene per page (knowledge/motion/scroll-and-3d.md).

## Anatomy

1. **Poster first.** A plain `img` with `fetchPriority="high"` and explicit size: the LCP, the alt text and the
   reduced-motion view. Make it from the same camera as the 3D at progress 0 (a Blender frame, or a canvas capture
   of this scene). It stays in the DOM and only fades, so its alt text is still read; the canvas is
   `aria-hidden`.
2. **Gate.** The 3D is never mounted when any of these hold:
   - `prefers-reduced-motion: reduce`;
   - `navigator.connection.saveData` (Chromium only; elsewhere it is undefined and ignored);
   - no WebGL2 (a probe context, released at once with `WEBGL_lose_context`).
3. **Lazy.** An IntersectionObserver (`rootMargin: 50%`) plus a 200 ms delay sets `state='loading'`, and
   `next/dynamic(() => import('./ProductCanvas'), { ssr: false })` fetches the chunk. In this test, nothing 3D
   was requested before then.
4. **Suspense in two places:**
   - inside `<Canvas>`, around the environment and the model;
   - **outside** it, in ProductHero.

   R3F re-throws a suspension from inside the Canvas into the outer React tree
   (`Block` sets a never-resolving promise; `events-e51d7528.esm.js:85-93`, thrown at
   `react-three-fiber.esm.js:58-59`). Without the outer boundary, loading the model would suspend the page's
   nearest boundary.
5. **Errors.** R3F re-throws renderer and loader errors out of `<Canvas>` (`react-three-fiber.esm.js:61`).
   `WebGLBoundary` catches them and returns to the poster. R3F's own root also passes caught errors to
   `reportError` (`events-e51d7528.esm.js:17263-17290`), so a missing model still appears once as a window error
   event. Leave it: a 404 model is a deploy bug that error tracking should see.
6. **Rendering on demand:**
   - `frameloop="demand"`;
   - scroll and resize listeners compute progress through the track and call `invalidate()` only when the
     target angle changes;
   - `useFrame` damps the rotation (`MathUtils.damp`, λ 7, delta capped at 0.1 s) and keeps invalidating
     until it is within 1e-3 rad.

   Measured: 0 draw calls in an idle second, 77 while turning, 0 after it settles.
7. **Framing.** R3F's `fov` is vertical. `Framing` sets the camera distance so the model's bounding sphere fills
   78% of the **short** viewport side. With a fixed distance, a 390×844 phone cropped the model left and right
   (found in verification).
8. **Model.**
   - `useGLTF(url, draco ?? false)`. drei defaults `useDraco` to true with a `gstatic.com` decoder path
     (`core/Gltf.js:8`); `false` keeps the page offline, and a self-hosted `'/draco/'` (copied from
     `three/examples/jsm/libs/draco/gltf/`) serves Draco models.
   - The model is scaled so its largest side is 1.6 units, whatever the CAD units.
   - It is centred with drei `Center`, whose `onCentered` gives the height (for the shadow plane) and the
     bounding sphere (for framing).
9. **Light and colour.**
   - `Environment files={hdri}` (self-hosted). drei's `preset` names download from `raw.githack.com`
     (`core/useEnvironment.js:8`, `helpers/environment-assets.js`), so never use them.
   - `gl={{ toneMapping: NeutralToneMapping }}`: R3F keeps a `toneMapping` you pass, instead of ACES
     (`events-e51d7528.esm.js:1752,1758`).
   - `ContactShadows` (blur 2.4, opacity 0.42) re-renders with each frame, so it follows the silhouette.
   - The canvas is transparent (R3F default `alpha: true`), so the page colour shows through.
10. **DPR.** `dpr={[1, 1.75]}`. Measured on a 3× phone: 682 px backing for 390 CSS px (1.75).

## Integration (Next.js App Router)

```bash
# in the SITE, never in the DEOS repo
npm i three@0.187.0 @react-three/fiber@9.8.2 @react-three/drei@10.7.9
npm i -D @types/three@0.187.0
# self-host what drei would otherwise fetch from CDNs
cp node_modules/three/examples/jsm/libs/draco/gltf/* public/draco/      # only for Draco-compressed models
# public/hdri/studio_small_03_1k.hdr  ← downloaded by hand from Poly Haven (CC0, https://polyhaven.com/license)
```

```tsx
// app/page.tsx (server component): ProductHero is a client component
import { ProductHero } from '@/components/three-hero/ProductHero';
import '@/components/three-hero/product-hero.css';

<ProductHero
  label="The R1 kettle, all sides"
  poster={{ src: '/hero/r1-front.avif', width: 1920, height: 1080, alt: 'R1 kettle in brushed steel, front view' }}
  model="/models/r1.glb"
  hdri="/hdri/studio_small_03_1k.hdr"
  turns={0.5}
  background="#efe9df"
>
  <h1 className="hero-title">R1. Boils in silence.</h1>
</ProductHero>
```

Outside Next.js, replace `next/dynamic` with `React.lazy(() => import('./ProductCanvas'))`. The verification
bundle did exactly that; ProductHero already wraps it in Suspense.

## Tuning knobs

| Knob | Default | Notes |
|---|---|---|
| `turns` | 0.5 | Front to back over the track. 1 = a full turn; more than 1 reads as a spinner. |
| `--hero-track` | 120svh | Extra scroll that drives the turn: 80–160svh. |
| `dpr` | `[1, 1.75]` | `[1, 1.5]` for heavy materials (transmission, clearcoat). |
| `Framing fill` | 0.78 | Share of the short side the bounding sphere fills. |
| damping λ | 7 | 4–10: lower is floatier; higher tracks the scroll tightly. |
| `fov` | 30 | 25–35 keeps product proportions; wide angles distort. |
| `ContactShadows` | blur 2.4, opacity 0.42, far = model size | Matches the page's light: soft, directly under. |
| tone mapping | Neutral | `AgXToneMapping` for a filmic look; never ACES for brand colours (it shifts saturated hues). |

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| The whole page blanks or shows its loading UI while the model loads | Suspension inside `<Canvas>` re-thrown into the page | Outer `<Suspense>` around ProductCanvas (built in) |
| Requests to gstatic.com or githack.com, or a CSP violation | drei's Draco default, `Environment preset` | `useGLTF(url, false)` or a self-hosted decoder; `Environment files` (built in) |
| A false "slow device" that drops quality | drei `PerformanceMonitor` counts `useFrame` calls per 250 ms window (`core/PerformanceMonitor.js`); on demand, idle windows read as low fps | Static DPR clamp; do not combine `PerformanceMonitor` with `frameloop="demand"` |
| Battery drain, a fan, a hot phone | `frameloop="always"` | Demand plus invalidate on scroll (built in; 0 idle draws measured) |
| Model cropped on phones | Fixed camera distance with a vertical fov | `Framing` (built in) |
| The turn keeps rendering for seconds on slow GPUs | Delta capped too low, so the damping runs in slow motion | Cap at 0.1 s and settle at 1e-3 rad (built in; a 1/30 s cap failed the idle check under SwiftShader) |
| Model jumps on the first scroll after a pause | On demand, `delta` spans the idle time | Delta cap (built in) |
| Poster and first 3D frame do not match, a visible "pop" | Poster from another angle or framing | Render the poster from this camera at progress 0 |
| Grey, flat product | No environment map | An HDRI is required (the `hdri` prop) |
| Page with WebGL off is broken | No fallback | Poster + gate + error boundary (built in; verified with WebGL2 disabled and with a 404 model) |

## Critic checks

- [ ] The LCP element is the poster `img`, not the canvas; the 3D chunk is not requested before the poster paints.
- [ ] Under reduced motion: no canvas, no tall track, no `.glb`/`.hdr` requests.
- [ ] No request leaves the site's origin (DevTools Network: no gstatic, githack or jsdelivr).
- [ ] Idle for 2 s: no frames rendered (Performance panel or a draw-call counter).
- [ ] Phone capture: the whole product is in frame; the canvas backing store is ≤ 1.75× CSS pixels.
- [ ] Light and shadow agree with the page's light (`light-and-depth`); colours match the brand swatch.
- [ ] The model is real and licensed; the source is recorded in the asset manifest.

## Verification (2026-11-08/09)

The test environment was in /tmp, never the repo:

- pinned packages installed with `npm i --ignore-scripts` into `/tmp/deos-recipes-test/typecheck`;
- `tsc --strict` (with `checkJs`) on every recipe TSX/JS: exit 0;
- a test app bundled with esbuild 0.28.2, with `next/dynamic` shimmed to `React.lazy` because there is no Next
  runtime outside Next;
- assets: a torus `.glb` and a synthetic `.hdr` made by local Blender. The `.glb` contained a camera and a light.

It ran in Playwright Chromium 158. WebGL2 ran on **SwiftShader** (software: "ANGLE … SwiftShader driver"), not a
GPU. All 9 checks passed:

- **Mount:** poster → 3D, reaching `ready`.
- **Idle:** 0 draws in an idle second.
- **Turning:** 77 draws while turning, 0 after settling.
- **Accessibility:** the canvas is aria-hidden and the poster keeps its alt text.
- **Offline:** 0 external requests, 0 errors.
- **3× phone:** DPR 1.75, model fully framed (after the Framing fix).
- **Reduced motion:** poster only, nothing 3D fetched, section 630 px tall in a 900 px viewport.
- **WebGL2 disabled:** poster only, nothing fetched.
- **Model 404:** the boundary returned to the poster, the page stayed alive, and the only error reported was the
  404 itself.

Console warnings seen in that run:

- `THREE.Clock: This module has been deprecated` comes from R3F 9.8.2 on three 0.187.
- SwiftShader "GPU stall due to ReadPixels" comes from the software GL path.

Not tested: a real GPU, Safari and Firefox, and a Next.js build (`next/dynamic` itself).
