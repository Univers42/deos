---
title: Layered parallax with a cut-out subject between headline layers
id: recipes/layered-parallax
brand_fit: [hotels and resorts, outdoor and travel, architecture and interiors, wellness, editorial storytelling, fashion campaigns with a cut-out model, spirits and perfume with a cut-out bottle]
avoid_when: [every section would get it (use it on one hero and at most one mid-page composition), drift on body text, the planes are not one coherent scene (random floating blobs), the cut-out has halos or a different colour temperature from the plate]
deps: [none]
perf_budget: "3–6 planes per scene, transform/translate only, one compositor layer each. Full-bleed 2× plates ≤300 KB each (AVIF/WebP); cut-out subject ≤300 KB with alpha. No JS on the scroll path where view() is supported; fallback is one rAF read per frame, only while the scene intersects."
reduced_motion: "The static composition is the design: no drift, no pointer tilt. The CSS animation sits behind (prefers-reduced-motion: no-preference) and the module returns without listeners."
---

# Layered parallax

The planes of one scene drift at different rates as it scrolls through the viewport, which creates depth.
The headline sits **between** planes, so the cut-out subject (here, a summit) overlaps the lower part of the
letters ("text behind subject"). On desktop an optional pointer tilt moves the stack around its middle
plane.

| File | What it is |
|---|---|
| `layered-parallax.css` | The technique. Named view timeline on `.lp-scene`; planes animate `translate` with `animation-range: cover`. Over-scan, mobile halving, reduced motion, JS-fallback hook. |
| `layered-parallax.js` | `mountLayeredParallax(scene, { mode, pointer, ease })`. Pointer tilt everywhere; scroll fallback (IntersectionObserver + rAF → `--lp-progress`) where `view()` is unsupported. |
| `LayeredParallax.tsx` | `<ParallaxScene>` and `<Plane depth>` for React / Next.js. |
| `demo.html` | A dusk alpine hero with six planes, plus a mid-page "trail journal" composition. Add `?fallback` to force the JS path. |

## When to use

- One scene per page with a real spatial story: a landscape, an interior, a person or product cut out over
  its own background.
- A mid-page composition where overlapping cards (map, photo, label) share one grid and one light.
- Do not use it on text blocks, on every section, or with planes that do not share lighting and grain. That
  produces a collage look.

## Anatomy

```html
<section class="lp-scene" aria-labelledby="t">           <!-- view-timeline: --lp-scene; overflow: clip -->
  <div class="lp-plane" style="--lp-depth:-1"   aria-hidden="true">sky plate</div>
  <div class="lp-plane" style="--lp-depth:-.55" aria-hidden="true">far range</div>
  <div class="lp-plane" style="--lp-depth:-.3"><h1 id="t">High Country</h1></div>  <!-- text BEHIND… -->
  <div class="lp-plane" style="--lp-depth:.15"  aria-hidden="true">cut-out subject</div> <!-- …the subject -->
  <div class="lp-plane" style="--lp-depth:.7"   aria-hidden="true">foreground</div>
  <div class="hero__meta">real copy + CTA, not a plane</div>
</section>
```

- **Depth.** `--lp-depth` runs from −1 (far: lags the scroll, almost fixed) through 0 (moves with the page)
  to +1 (near: leads the scroll). One keyframe serves every plane:
  `translate: 0 calc(depth × drift)` → `calc(depth × drift × −1)` over `cover`. At load a top-of-page hero
  sits at 50% of `cover`, so every plane is at `translate: 0` and the composition is exactly as designed.
- **Named timeline.** Planes use `animation-timeline: --lp-scene`, declared on the scene. They never use
  their own `view()`: a plane's own box moves, so it would feed back into its own timeline.
- **Composition of two motions.** Scroll animates the individual `translate` property. Pointer tilt writes
  `transform` through `--lp-px`/`--lp-py`. The two compose, so neither overwrites the other.
- **Over-scan.** Each plane's inset is `−drift` vertically and `−tilt` horizontally, so no edge is exposed
  while drifting. In the demo, SVG ridges close their paths far below the viewBox (`overflow: visible`), so
  the fill always reaches the scene bottom.
- **Layer order** (back → front): plate → far range → headline → subject → mist → foreground → UI copy.
  DOM order sets the stacking. `isolation: isolate` keeps it local.

## Integration

### Vanilla

```html
<link rel="stylesheet" href="layered-parallax.css">
<script type="module">
  import { mountLayeredParallax } from './layered-parallax.js';
  mountLayeredParallax(document.querySelector('.lp-scene'));                    // tilt + fallback
  mountLayeredParallax(document.querySelector('#journal'), { pointer: false }); // mid-page, no tilt
</script>
```

The CSS works alone where `animation-timeline` is supported. The JS adds pointer tilt and the fallback.

### React / Next.js

```tsx
import { ParallaxScene, Plane } from '@/components/layered-parallax/LayeredParallax';

<ParallaxScene className="hero" aria-labelledby="t">
  <Plane depth={-1} className="sky" />
  <Plane depth={-0.3} decorative={false}><h1 id="t">High Country</h1></Plane>
  <Plane depth={0.15}><Image src="/hero/summit-cutout.avif" alt="" fill sizes="100vw" priority /></Plane>
  <Plane depth={0.7}><Foreground /></Plane>
</ParallaxScene>
```

`ParallaxScene` is a client component. It mounts in `useEffect` and calls `destroy()` on unmount.

### Producing a cut-out subject

Use local tooling only (research §3.3). Run `pip install "rembg[cpu,cli]"`, then
`rembg i -m birefnet-general -a in.jpg out.png` (`-a` = alpha matting, which avoids halos). Encode to
AVIF/WebP with alpha. Add `filter: drop-shadow()` in the direction of the plate's light.

## Tuning knobs

| Knob | Default | Notes |
|---|---|---|
| `--lp-drift` | `18vh` (`9vh` < 768px) | Max travel of a depth ±1 plane, each way. 6–26vh is the usable range. |
| `--lp-depth` | `0` | Per plane, −1…+1. Keep 3–6 distinct values. |
| `--lp-tilt-x` / `--lp-tilt-y` | `26px` / `14px` (0 on phones) | Pointer travel. Above about 40px it feels like a toy. |
| `ease` (JS) | `0.08` | Pointer smoothing; 0.05–0.1. |
| `animation-range` | `cover` | Use `exit` for a hero that should only move as it leaves. |
| `mode` | `auto` | `'js'` forces the fallback (the demo's `?fallback`). |

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| A plane's edge or a hard band appears while scrolling | Plane not over-scanned, or a shape that stops above the scene bottom | Inset `−drift`; close shapes far below (`overflow: visible`) |
| Headline unreadable on phones | The subject covers too much of the letters | Cover ≤ about 35% of the cap height; re-centre the subject per breakpoint (`--focus` in the demo) |
| Subject lost on phones | Wide art centred on a narrow screen | Per-breakpoint focus (`translateX(-33%)` puts the summit at centre) |
| Collage look | Planes with different light, grain or colour temperature | One light (here a low sun at 63% across), one haze colour, rim light on the sun side only |
| Jank | Animating `top` or `background-position` | Only `translate`/`transform`/`opacity` |
| Nothing moves | `overflow: hidden/auto` on an ancestor makes it the scroller; or `animation-timeline` placed before the shorthand | Use `overflow: clip`; put `animation-timeline` after `animation` |
| Feedback wobble | A plane using its own `view()` | Use the scene's named timeline |
| Tilt on touch devices | No hover gating | Gate on `(hover: hover) and (pointer: fine)` (built in) |

## Critic checks

- [ ] At rest (0% scroll) the composition is exactly the designed frame, and the headline is fully legible.
- [ ] The subject overlaps the headline on purpose, at most about a third of the cap height, at 1440×900 and 390×844.
- [ ] All planes share one light direction; rim light and drop-shadow fall on the correct side.
- [ ] No exposed plane edges at any scroll position (check the 15/30/45% strips).
- [ ] Drift is never applied to body copy or CTAs.
- [ ] Reduced motion: identical static composition, no listeners.
- [ ] At most one hero scene and one mid-page scene per page.

## Verification (2026-11-08)

- `demo.html` passed in Playwright Chromium 158 at 1440×900 and 390×844, with and without reduced motion:
  0 console errors, 0 network requests, no horizontal overflow. Screenshots were reviewed. The first build
  had an exposed band under the far ridge and lost the summit on mobile; both are fixed.
- CSS and JS paths agree. At 30% scroll, the foreground plane `translate` was −38.05 px (CSS) and
  −38.06 px (`?fallback`), and the sky plane 54.36 / 54.37 px.
- `LayeredParallax.tsx` is code only, not type-checked here.
