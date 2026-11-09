---
title: Clip-path image reveals on scroll, with passe-partout editorial frames
id: recipes/clip-reveal
brand_fit: [galleries and photographers, architecture, hospitality and restaurants (real photography), fashion editorial, museums and cultural, luxury product]
avoid_when: [every image on the page (pick the 3–7 that carry the story), product grids and shop listings (people scan, they do not wait), images that must be visible for comprehension right away (maps, diagrams), the brand voice is utilitarian]
deps: [none]
perf_budget: "Scroll-driven clip-path + scale on the image only; no JS where view() is supported. clip-path repaints the element (UNVERIFIED whether Chromium composites it), so keep ≤ 4 revealing at once and the media ≤ 2× its displayed size."
reduced_motion: "No clip, no zoom: images are shown as hung. The hidden state only exists inside @supports + (prefers-reduced-motion: no-preference) or the JS fallback mode, and the JS returns early."
---

# Clip reveal

An image rises into its window as it enters the viewport. A `clip-path` opens from one edge (up, down,
left, right, centre or iris) while the image inside settles from 1.14× to 1×. It is wrapped in a
**passe-partout**: frame moulding → bottom-weighted mat → a bevelled window lit from above. The frame never
moves; only the picture arrives.

| File | What it is |
|---|---|
| `clip-reveal.css` | `.clip` (own view timeline, direction variants, zoom, JS-mode states) and the `.frame` passe-partout component. |
| `clip-reveal.js` | `mountClipReveal(root, { mode })`. Nothing to do where `view()` works; otherwise an IntersectionObserver fallback (reveal once). |
| `ClipReveal.tsx` | React / Next.js wrapper. |
| `demo.html` | "Galerie Marée": seven procedural seascape prints in four rooms. Add `?fallback` to force the JS path. |

## Support

- Scroll-driven animations: modern-web-guidance 0.0.194 lists "Limited availability" (Chrome/Edge 115,
  Safari 26, no Firefox) in `guides/ui-behaviors/parallax-scroll-effects.md`. Research 06 [I7] reports
  Baseline since Oct 2026 with Firefox 159. Either way, the `@supports` gate plus the JS fallback covers
  every browser.
- Individual `scale` property: Baseline since 2022-08-05 (same guide set).

## Anatomy

```html
<figure class="frame">
  <div class="frame__box">                 <!-- moulding (border) + mat (padding 9% / 12% bottom) -->
    <div class="frame__window">            <!-- bevel: shaded top edge, lit bottom edge -->
      <div class="clip" data-clip="left">  <!-- view-timeline: --clip; clip-path animates -->
        <img class="clip__media" src="…" alt="…" width="1600" height="2000">  <!-- scale 1.14 → 1 -->
      </div>
    </div>
  </div>
  <figcaption>Title · year · medium</figcaption>
</figure>
```

- **Range: `entry 5% → entry 95%`.** The reveal completes while the element is still entering. That is
  always reachable, even for the last image on the page. A `cover 50%` end is not: an element near the
  document end may never reach it (progress tops out at h/(V+h)), and it stays half-clipped forever.
- **Own timeline.** Each `.clip` declares `view-timeline: --clip` and both it and its media use it. The
  media's `scale` does not move the clip's box, so there is no feedback.
- **Directions.** `inset()` to `inset()` interpolates; `iris` uses `circle()` at both ends (`inset` ↔
  `circle` cannot interpolate).
- **Passe-partout.** The mat padding is a percentage of the frame width, so mats scale with the print. The
  bottom is weighted (12% vs 9%), as hung prints are. One light from above: the frame's layered shadow
  falls down, and the window bevel is dark on top and light at the bottom. Colours come from
  `--color-frame-wood`, `--color-frame-mat` and `--shadow-frame` tokens when the site defines them.

## Integration

### Vanilla

```html
<link rel="stylesheet" href="clip-reveal.css">
<script type="module">
  import { mountClipReveal } from './clip-reveal.js';
  mountClipReveal(); // no-op where view() works
</script>
```

### React / Next.js

```tsx
import Image from 'next/image';
import { ClipReveal } from '@/components/clip-reveal/ClipReveal';

<figure className="frame"><div className="frame__box"><div className="frame__window">
  <ClipReveal from="left" ratio="4 / 5">
    <Image className="clip__media" src="/prints/north-sea.avif" alt="Grey fog where sea and sky meet" fill sizes="(min-width: 768px) 35vw, 90vw" />
  </ClipReveal>
</div></div><figcaption>North Sea, fog · 2025</figcaption></figure>
```

## Tuning knobs

| Knob | Default | Notes |
|---|---|---|
| `data-clip` | (up) | `down`, `left`, `right`, `center`, `iris`. Vary by layout position (wipe away from the gutter), not at random. |
| `--clip-range` | `entry 5% entry 95%` | `entry 20% entry 100%` for a later, snappier open. Never end beyond `entry 100%` near the page end. |
| `--clip-zoom` | `1.14` | 1.05–1.2. Use 1 for documentary photography where cropping changes meaning. |
| `--clip-ease` | expo-like out | Fallback transition only. On the scroll path, the scroll is the easing. |
| `--frame-mat-side` / `--frame-mat-bottom` | `9%` / `12%` | Wider mats read more luxurious; under 5% reads as a border, not a mat. |
| `--frame-width` | `clamp(6px, .75vw, 12px)` | Use `.frame--bare` for unframed full-bleed reveals. |

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| Last images stay half-clipped | Range ends at `cover 50%`, unreachable near the page end | `entry`-based range (built in); the critic scrolls to the bottom |
| JS fallback never reveals | IntersectionObserver applies the target's **own** clip-path: a fully clipped element reports `intersectionRatio` 0 | Observe the unclipped parent (built in; found during verification) |
| Image looks soft at the end of the zoom | Media decoded at 1× its box but drawn at 1.14× | Serve about 1.2× the displayed width in `srcset`/`sizes` |
| Every image animates the same | One recipe stamped on all media | 3–7 reveals per page; vary direction by composition |
| Frames look like UI cards | Rounded corners, heavy drop shadows, light from mixed directions | Square moulding; one top light; bevel lit at the bottom |
| Text inside the clipped region | Captions placed in the media | Captions outside the window (`figcaption`) |

## Critic checks

- [ ] At the bottom of the page, every image is fully open (the harness checks computed `clip-path`).
- [ ] Wipe directions follow the layout: away from the gutter or toward the reading direction.
- [ ] Mats are bottom-weighted; frame shadows fall downward on every frame.
- [ ] Images keep their aspect ratio and crop; no distortion during the zoom.
- [ ] Reduced motion: all images visible as hung, no clip, no scale.

## Verification (2026-11-08)

- `demo.html` passed in Playwright Chromium 158 at 1440×900 and 390×844, with and without reduced motion:
  0 console errors, 0 network requests, no overflow. All 7 frames were fully open after being scrolled
  into view.
- The forced fallback (`?fallback`) first revealed nothing: IntersectionObserver reported ratio 0 on the
  clipped target. It now observes the parent; frames in view get `.is-in` (3 of 7 at 35% scroll, as
  expected).
- The prints in the demo are procedural stand-ins for photographs (gradients, swell lines, SVG grain).
  Their colours are image data, which is why the lint's hard-coded-colour warnings on them were left as
  they are.
- `ClipReveal.tsx` is code only, not type-checked here.
