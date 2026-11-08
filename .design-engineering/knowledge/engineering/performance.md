---
title: Performance Budgets for Art-Directed Sites
id: engineering/performance
load_when: adding images, video, fonts, frame sequences, WebGL/Three.js, third-party scripts, heavy animation, or when LCP/CLS/INP or `deos perf` fails
rubric: [performance, runtime_health, build_quality, imagery, responsive]
sources: [research/06-premium-techniques.md (sections 2.6-2.8 frame sequences, R3F recipe), research/05-tooling.md (Lighthouse 13.6.0, Apache-2.0), ARCHITECTURE.md (deos perf / verify), scripts/checks/inpage.ts (LCP/CLS observers), https://web.dev/articles/vitals, https://web.dev/articles/optimize-lcp, https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#srcset]
---
# Performance Budgets for Art-Directed Sites

Targets and thresholds from web.dev Core Web Vitals (the "good" band at the 75th percentile) are cited from training memory and are UNVERIFIED in this session; recheck at https://web.dev/articles/vitals. Budgets marked DERIVED come from `research/06-premium-techniques.md` and are proposals, not measurements. The brief's own words win over any number here.

## Why it matters
Art-directed sites are heavy by nature: full-bleed imagery, display fonts, scroll choreography, WebGL. Performance is what separates "agency-grade" from "slow template". The failure is rarely the effect itself; it is where its weight lands (on the LCP path, on the main thread, or on mobile). The rule: **spend weight on the hero's first paint last, and defer everything else.**

## Principles
- Weight is a budget, spent deliberately. Every heavy asset gets an owner, a tier (desktop/mobile) and a deferral point.
- The LCP element is known in advance: it is the hero image/poster or the hero headline. Make it discoverable in HTML, correctly sized, high priority, and never lazy.
- Never block first paint on motion: poster first, enhancement after `load`/idle/in view.
- Animate only on the compositor; keep main-thread work short so INP stays low.
- Mobile gets its own encodes and its own (smaller) effect, not a scaled-down desktop.
- Measure with the engine, not by feel: `deos perf` and `deos capture` (below).

## Decisions & defaults

### Core Web Vitals targets (mobile, p75)
| Metric | Pass (default) | Stretch for award-level work | Note |
|---|---|---|---|
| LCP | <= 2.5 s | < 1.5 s (DERIVED, research 06 [Q3]) | hero poster `<img>` or text |
| INP | <= 200 ms | < 100 ms (DERIVED) | lab runs measure TBT instead |
| CLS | <= 0.1 | < 0.05 (DERIVED) | reserve space for every image/embed/font swap |
| Page weight (initial) | <= 3 MB | | frame sequences are deferred weight on top |

### Images
- Formats: AVIF first, WebP fallback, JPEG last resort. Generate with `sharp` at build (`sharp(src).resize(w).avif({ quality: 50 })`, `.webp({ quality: 75 })`); keep widths at 480/768/1080/1600/2400 as needed.
- Always set `width`/`height` (or `aspect-ratio`) to reserve space; always `sizes` truthfully (`sizes="(min-width: 64rem) 50vw, 100vw"`), otherwise the browser downloads the largest candidate.
- Hero/LCP image: `fetchpriority="high"`, `loading="eager"` (or omit), `decoding="async"`, preloaded only if discovered late (CSS background or JS-injected; better: make it a real `<img>`).
- Everything below the fold: `loading="lazy"`. Never lazy-load the LCP image (UNVERIFIED claim from training: it delays LCP; check with `deos capture` `lcpElement`).
- CSS background heroes hide the LCP from the preload scanner: prefer `<img>` + `object-fit: cover`.
- Poster for a frame sequence or video: <= 200 KB, AVIF/WebP, 1920 wide max (DERIVED, research 06).
- SVG for logos/line art; inline only if < ~2 KB; otherwise file.
- In Next.js use `next/image` with `priority` on the hero and a custom `sizes`; the same rules apply (see `engineering/react-next`).

### Fonts
- Self-host WOFF2; never link a third-party stylesheet in the critical path. Subset to the Latin range actually used (`unicode-range`), and to the weights/axes actually used; prefer one variable file over four statics.
- `font-display: swap` for body; `optional` for decorative display fonts where a swap would shift the hero; never `block` longer than the default.
- Preload only the 1-2 files needed for the first viewport: `<link rel="preload" as="font" type="font/woff2" href="..." crossorigin>` (crossorigin is mandatory even same-origin).
- Fallback matching to kill CLS: declare an adjusted local fallback face so the swap does not reflow.
```css
@font-face { font-family: "Fraunces Fallback"; src: local("Georgia");
  size-adjust: 104%; ascent-override: 92%; descent-override: 24%; line-gap-override: 0%; }
:root { --font-display: "Fraunces", "Fraunces Fallback", Georgia, serif; }
```
  Numbers above are illustrative: compute real values per font (Fontaine, `next/font`, or capsize do it automatically; `next/font` applies `size-adjust` itself, UNVERIFIED for current Next, check the generated CSS).
- Max 2 families, <= 4 files in the first viewport; total font payload <= 150 KB WOFF2 (DERIVED).

### JavaScript
- Initial JS (gzip, route-level): <= 170 KB for content pages (DERIVED); the animation stack (GSAP core + ScrollTrigger ~ 60-70 KB gz, UNVERIFIED; Lenis ~ 4 KB, UNVERIFIED) is the usual biggest item. Three.js is >= 150 KB gz: dynamic-import it only on pages with a canvas, after the poster paints.
- Split by route and by "heavy hero": `const Hero3D = dynamic(() => import('./Hero3D'), { ssr: false })` (Next) or `import()` on intersection.
- Keep long tasks < 50 ms: chunk loops, `scheduler.yield()` where available (UNVERIFIED support; fall back to `setTimeout`), move parsing/geometry to a Worker.
- Event handlers do the minimum and defer the rest (INP): update state, paint, then work.
- Prefer CSS (scroll-driven animations, `view()`, transitions) over JS listeners; see `engineering/modern-css`.
- Passive listeners for scroll/touch; `ResizeObserver`/`IntersectionObserver` over polling.

### Third-party scripts
- Default: none. Each one needs a reason, an owner, and a budget (<= 50 KB, async, not on the LCP path).
- Load after interaction or idle (`requestIdleCallback`, or `next/script strategy="lazyOnload"`); analytics via a single tag, self-hosted proxy where privacy matters.
- Embeds (YouTube, maps): click-to-load facade with a fixed aspect-ratio box (no CLS).
- Cookie banners and chat widgets are frequent CLS/LCP offenders: reserve space or position fixed.

### Animation performance
- Compositor-only: `transform`, `opacity`, `filter`, `clip-path` (and individual `translate`/`scale`/`rotate`). No animation of `width/height/top/left/margin`, large `box-shadow` or `backdrop-filter` blur radii on big areas.
- `will-change` hygiene: set it just before an animation starts (class or GSAP `force3D`), remove it after; never on `*`, never on more than a handful of elements; each promoted layer costs GPU memory (a 1920x1080 layer is ~8 MB at 4 bytes/px).
- Do not stack `backdrop-filter`, mix-blend-mode and large SVG filters on the same scrolling region; check the layer count in DevTools Layers.
- One rAF loop per page (GSAP ticker / Lenis `raf`), not one per component. Pause when the tab is hidden.
- Read layout (`getBoundingClientRect`) and write (`style`) in separate phases; no layout reads inside scroll handlers.
- Count budget: <= ~30 simultaneously animating elements on mobile (DERIVED, no source).

### Frame sequences (scroll-driven image sequences)
Budget table (DERIVED, research 06 section 2.6):
| Tier | Frames | Width | Format | Total |
|---|---|---|---|---|
| Desktop | <= 150 | <= 1920 (1600 if not full-bleed) | WebP q75-82 | <= 8 MB; first stride-8 pass <= 1.2 MB |
| Mobile | <= 72 | 720-960, DPR <= 2 | WebP q72-78 | <= 3 MB |
| Poster (LCP) | 1 | 1920 | AVIF/WebP | <= 200 KB |
- **Hard cap ~10 MB total** across tiers actually loaded; desktop and mobile are separate encodes, chosen once at load from container width x capped DPR and kept for the page's lifetime (research 06 section 2.7).
- Load the poster first (it is the LCP element), then a coarse stride pass (every 8th frame), then fill the rest during idle; seek to the nearest loaded frame while loading.
- Split long stories into **lazy chapters**: each chapter's frames start loading when the previous chapter is ~1 viewport away, and are released (`img.src = ''`, canvas cleared) when far behind.
- Draw to `<canvas>` with `drawImage` at device pixels, DPR capped at 2 for sequences (research 06 snippet); decode with `createImageBitmap` off the main thread where supported.
- Reduced motion: no pin, no preload; show the key frame (research 06 section 2.8).
- If weight grows: cut frames before quality; under ~100 frames use images, over that consider scrubbed video.
- Recipe: `scroll-sequence`.

### WebGL / Three.js
- **DPR cap <= 1.5** (`renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))`; R3F: `dpr={[1, 1.5]}`); mobile 1-1.25 with postprocessing off.
- Pause when offscreen or tab hidden: IntersectionObserver toggles the loop (`frameloop="demand"` in R3F + `invalidate()`), `document.visibilitychange` stops the clock.
- Draw calls: "a few hundred or less, 1000 at most" (R3F docs via research 06); share geometries/materials, `instancedMesh` for repeats.
- Assets: glTF with Draco/Meshopt + KTX2 textures (UNVERIFIED this session); model <= 1 MB mobile, <= 3 MB desktop (DERIVED).
- Adaptive quality: `PerformanceMonitor` lowers DPR on decline.
- Mobile/reduced motion: swap in the poster or one rendered frame; do not run the full scene (research 06 [T8]).
- Recipes: `three-hero`, `blender-turntable`, `scenery-*`.

### How DEOS measures it
| Signal | Command | What it gives | Where to read |
|---|---|---|---|
| Lighthouse 13.6 (Apache-2.0) on the Playwright Chromium, mobile and desktop profiles | `deos perf <site\|url>` | scores, LCP, CLS, TBT, weight, opportunities | `reports/` perf output; ARCHITECTURE.md line ~231 |
| LCP (ms) + LCP element tag/id, CLS (summed, excluding input-driven shifts) | `deos capture` | `perf: { lcp, cls, lcpElement }` via `PerformanceObserver` (`largest-contentful-paint`, `layout-shift`, `buffered: true`) installed before page scripts | `scripts/checks/inpage.ts` ~lines 310-320 |
| Everything together | `deos verify <site>` | capture + audit + interact (+perf) receipt used by gates | `deos gate ship` |

Notes: capture's LCP is the last LCP candidate at capture time (lab, no real throttling unless configured; check the profile used). INP is not measurable in lab: use TBT as the proxy and interaction runs; real INP needs field data (UNVERIFIED availability, none in DEOS).

## Recipes
```html
<!-- LCP hero: real <img>, sized, high priority, AVIF/WebP -->
<picture>
  <source type="image/avif" srcset="/img/hero-800.avif 800w, /img/hero-1600.avif 1600w, /img/hero-2400.avif 2400w" sizes="100vw">
  <source type="image/webp" srcset="/img/hero-800.webp 800w, /img/hero-1600.webp 1600w, /img/hero-2400.webp 2400w" sizes="100vw">
  <img src="/img/hero-1600.jpg" width="1600" height="900" alt="..." fetchpriority="high" decoding="async"
       style="inline-size:100%;block-size:auto;aspect-ratio:16/9;object-fit:cover">
</picture>
```
```ts
// build/images.ts (sharp)
import sharp from 'sharp';
for (const w of [800, 1600, 2400]) {
  await sharp('src/hero.png').resize({ width: w }).avif({ quality: 50 }).toFile(`public/img/hero-${w}.avif`);
  await sharp('src/hero.png').resize({ width: w }).webp({ quality: 75 }).toFile(`public/img/hero-${w}.webp`);
}
```
```js
// Pause WebGL offscreen + capped DPR
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
let visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
renderer.setAnimationLoop(() => { if (visible && !document.hidden) renderer.render(scene, camera); });
```
```js
// will-change hygiene
el.style.willChange = 'transform';
anim.then(() => { el.style.willChange = 'auto'; });
```
```js
// Choose a sequence tier once
const tier = (innerWidth * Math.min(devicePixelRatio, 2) > 1400 && innerWidth >= 900) ? 'desktop' : 'mobile';
```

## Failure modes -> fixes
| Symptom | Fix |
|---|---|
| LCP > 2.5 s, LCP element is a CSS background or JS-injected | Make it an `<img>` in HTML with `fetchpriority="high"`; preload if unavoidable |
| LCP image has `loading="lazy"` | Remove it |
| Hero poster 1+ MB PNG/JPEG | AVIF/WebP via sharp, <= 200 KB |
| CLS from images popping in | `width`/`height` or `aspect-ratio` on all media |
| CLS on font swap | `size-adjust` fallback face, `optional` for display, preload critical file |
| Frame sequence blocks first paint | Poster first; frames after `load`/idle; stride pass then fill |
| 25 MB of frames on phones | Separate mobile encode (<= 3 MB), lazy chapters, cut frames |
| WebGL 100% GPU on a page you scrolled away from | IntersectionObserver pause, `frameloop="demand"` |
| Retina laptop runs hot | DPR cap 1.5 |
| Jank during scroll reveals | Compositor properties only; remove scroll listeners; one rAF loop |
| `will-change` everywhere | Apply per animation, remove after |
| Third-party tag in `<head>` | Defer/lazyOnload, facade embeds, drop if no owner |
| Long task on click (INP) | Yield, defer work, split handler |
| Giant `sizes` mismatch (downloads 2400w on mobile) | Write true `sizes` |

## Critic checks
| Check | Verified by | Rubric |
|---|---|---|
| `deos perf` mobile: LCP <= 2.5 s, CLS <= 0.1, TBT within Lighthouse "good"; numbers quoted in the report | `deos perf` output | performance |
| `deos capture` `perf.lcpElement` is the hero image/heading, not a late lazy element; `perf.cls` <= 0.1 | capture JSON | performance, runtime_health |
| No layout shift visible between first and later screenshots (fonts, images, banners) | screenshot comparison | performance |
| Hero is visible in the first screenshot with no blank/placeholder box at load | first-paint capture | runtime_health |
| Network list: hero <= 200 KB, no un-modernised PNG/JPEG over 300 KB, total initial <= 3 MB excl. deferred sequences | network log / Lighthouse | performance, imagery |
| Frame sequence: separate mobile tier requested at 390 px width; total <= ~10 MB | network log at both viewports | performance, responsive |
| Reduced-motion run loads no sequence/WebGL beyond poster | capture with reduced motion | performance, accessibility |
| Canvas stops rendering offscreen (frame counter flat when scrolled away) | interaction probe | performance |
| Fonts: <= 2 families, WOFF2 self-hosted, no third-party font CSS in the network log | network log | performance, typography |
