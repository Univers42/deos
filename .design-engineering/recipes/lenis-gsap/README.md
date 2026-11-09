---
title: Lenis + GSAP ScrollTrigger on one clock — smooth wheel scrolling that keeps native scroll, anchors, focus and reduced motion
id: recipes/lenis-gsap
brand_fit: [calm or cinematic profiles where gliding scroll is part of the brand (luxury, hospitality, fashion, architecture, film and studio portfolios), long scroll-choreographed stories built with ScrollTrigger]
avoid_when: [the site is for reading, scanning or buying (docs, e-commerce lists, dashboards, news), the only reason is "it feels premium" (jurors read a default Lenis as a trope, research 06 [Q2]), there is no scroll-linked choreography that benefits from eased input, nested scroll areas dominate (maps, chat, code panes)]
deps: ["lenis@1.3.27 (MIT, package.json)", "gsap@3.15.1 (\"Standard 'no charge' license: https://gsap.com/standard-license\", package.json)", "@gsap/react@2.1.2 (same licence; only for useGSAP in components)", "next@16.4.5 / React 19 for the provider (not type-checked here)"]
perf_budget: "lenis.min.js 18.4 KB (5.4 KB gzip, knowledge/motion/scroll-and-3d.md); gsap core plus ScrollTrigger are loaded anyway if the page uses ScrollTrigger. One rAF loop (GSAP's ticker). Scrolling stays on the main thread while Lenis is active: keep scroll handlers to ScrollTrigger."
reduced_motion: "Lenis is never created under prefers-reduced-motion, and the preference is followed live (destroy and re-create). Lenis's own respectReducedMotion (default true) only forces lerp 1 and keeps intercepting the wheel (dist/lenis.d.ts:259-263)."
---

# Lenis + GSAP

Wheel and trackpad scrolling, eased by Lenis and driven by GSAP's ticker, so ScrollTrigger scrubs read
the same position on the same frame. The page still scrolls natively. Keyboard, scrollbar, find-in-page
and focus moves are native, and Lenis follows them.

| File | What it is |
|---|---|
| `smooth-scroll.js` | `mountSmoothScroll({ lenis?, onChange? }) → { lenis, destroy }`: framework-free, JSDoc-typed. |
| `SmoothScrollProvider.tsx` | `'use client'` provider for Next.js / React, plus `useSmoothScroll()` → `Lenis \| null`. |
| `demo.html` | The native baseline the recipe must preserve, and what reduced-motion visitors get: sticky header, `scroll-padding-top` anchors, skip link. It loads no library: the DEOS repo installs neither gsap nor lenis. |

The live behaviour was verified in Chromium against the published tarballs, loaded from /tmp (see Verification).

## When to use

Only when eased scrolling is part of the art direction **and** the page has scroll choreography
(ScrollTrigger pins, scrubs, scroll sequences) that looks better with smoothed input. Never by default:
"a default Lenis scroll" is on the jurors' list of template tells (research 06 [Q2]). One studio in 07 §3.1
turned it off on mobile; this recipe leaves touch native by default (`syncTouch: false`, `lenis.mjs:434`).

## Anatomy

- **One clock.** The recipe constructs Lenis with `autoRaf: false`, then:
  - `gsap.ticker.add(t => lenis.raf(t * 1000))` (the GSAP ticker time is in seconds,
    `types/gsap-core.d.ts:31`; Lenis wants ms, `dist/lenis.d.ts:425`);
  - `lenis.on('scroll', ScrollTrigger.update)`;
  - `gsap.ticker.lagSmoothing(0)` while active. GSAP's catch-up jump after a long frame would make scrubs
    leap. `destroy()` restores GSAP's defaults, 500/33 (`gsap-core.js:1271-1272`).
- **Native scroll stays the truth.** Lenis sets `window.scrollTo({behavior: "instant"})` itself
  (`lenis.mjs:541-544`). Native scrolls that Lenis did not start are adopted in `onNativeScroll`
  (`lenis.mjs:655`). Position: sticky, `scroll-padding` and the URL all keep working, because there is no
  transformed wrapper.
- **Reduced motion: no Lenis.** `matchMedia('(prefers-reduced-motion: reduce)')` decides at mount and on
  every `change` event. `onChange` reports the instance (or `null`) to React.
- **Anchors** (`anchors: false` in Lenis; the recipe handles them). Lenis's own anchor handling calls
  `scrollTo` but neither prevents the default nor moves focus (`lenis.mjs:546-557`). The recipe's click
  handler, for same-page `#hash` links only (no modifier keys, no `target`, no `download`):
  - smooth-scrolls to the target. `scrollTo` honours the target's `scroll-margin-top` and the root's
    `scroll-padding-top`, like native anchors (`lenis.mjs:787-790`);
  - `history.pushState`s the hash;
  - focuses the target (adding `tabindex="-1"` if needed) with `preventScroll`, so skip links work and the
    next Tab continues from there;
  - scrolls `#top` (with no such id) to 0. An unknown id falls through to the browser.
- **Leaving the page.** `stopInertiaOnNavigate: true` kills leftover inertia when a link goes to another
  path (`lenis.mjs:558-563`). Next's scroll-to-top is native, so Lenis adopts it.

## Integration

```bash
# in the SITE's package.json, never in the DEOS repo
npm i lenis@1.3.27 gsap@3.15.1 @gsap/react@2.1.2
```

### Next.js (App Router)

```tsx
// app/layout.tsx (server component)
import { SmoothScrollProvider } from '@/components/smooth-scroll/SmoothScrollProvider';
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><SmoothScrollProvider>{children}</SmoothScrollProvider></body></html>;
}
```

```css
/* globals.css — the sticky header height, used by native anchors AND by Lenis.scrollTo */
html { scroll-padding-top: 5rem; }
```

```tsx
'use client';
// Any scroll-linked component: plain ScrollTrigger through useGSAP (@gsap/react types/index.d.ts:33).
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Rule() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.rule__line', { scaleX: 0, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'top 30%', scrub: true } });
    });
  }, { scope: ref });
  return <div ref={ref} className="rule"><div className="rule__line" /></div>;
}
```

A modal dialog stops the page from scrolling behind it:

```tsx
const lenis = useSmoothScroll();
useEffect(() => { if (!open) return; lenis?.stop(); return () => lenis?.start(); }, [open, lenis]);
// scrollable panels inside: <div data-lenis-prevent> (lenis.mjs:613; lenis.css adds overscroll containment)
```

### Vanilla

```html
<link rel="stylesheet" href="/node_modules/lenis/dist/lenis.css">   <!-- or import it through the bundler -->
<script type="module">
  import { mountSmoothScroll } from './smooth-scroll.js';
  const smooth = mountSmoothScroll();          // smooth.lenis is null under reduced motion
</script>
```

## Tuning knobs

| Option | Default here | Notes |
|---|---|---|
| `lerp` | `0.1` | 0.08–0.12. Lower is floatier; under 0.06 the page feels drunk. |
| `duration` + `easing` | unset | Alternative to `lerp` for fixed-time glides (`dist/lenis.d.ts:171-176`). |
| `wheelMultiplier` | `1` | Never above 1.2. Users tune their own wheel. |
| `syncTouch` | `false` (Lenis default) | Leave touch native. `true` adds inertia emulation on phones (`syncTouchLerp`), which is often where complaints start. |
| `prevent(node)` / `data-lenis-prevent*` | — | Nested scrollers: modals, code blocks, maps, carousels. |
| `html { scroll-padding-top }` | — | Anchor offset for a sticky header, shared by native and Lenis paths. |
| `autoResize` | `true` (Lenis default) | Content height changes are picked up; call `ScrollTrigger.refresh()` after big layout changes. |

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| Scrubbed animations stutter or lag the page | Two clocks (`autoRaf` or a separate rAF) | GSAP ticker only, `autoRaf: false`, `lagSmoothing(0)` (built in) |
| ScrollTrigger positions are wrong after Lenis starts | `scrollerProxy` or `normalizeScroll` copied from ScrollSmoother or Locomotive guides | Neither is needed: Lenis scrolls the window natively. `ScrollTrigger.update` on scroll is enough |
| A skip link scrolls but the next Tab jumps back to the top | Lenis's built-in `anchors` moves no focus | Use the recipe's anchor handling (`anchors: false`) |
| Anchors land under the sticky header | Offset hard-coded in JS | `scroll-padding-top` on `html`, or `scroll-margin-top` on targets |
| Page still glides for reduced-motion users | Relying on `respectReducedMotion` (lerp 1, wheel still intercepted) | No instance under reduce (built in), followed live |
| Two instances after hot reload or StrictMode | Effect without cleanup | `destroy()` in the effect cleanup (built in); verified that create → destroy → create leaves one clean instance |
| Wheel inside a modal scrolls the page | Lenis captures the wheel | `lenis.stop()` while open; `data-lenis-prevent` on inner scrollers |
| Iframes (maps, video) ignore the wheel while scrolling | `lenis.css` sets `iframe { pointer-events: none }` during smooth scroll | Expected; it stops iframes from swallowing the wheel mid-glide |

## Critic checks

- [ ] There is a stated reason for smooth scroll in `CREATIVE_DIRECTION.md`; otherwise remove it.
- [ ] With reduced motion emulated, `html` has no `lenis` class and the wheel moves the page 1:1.
- [ ] Tab → skip link → Enter: focus is on `main` and the next Tab continues inside it.
- [ ] Anchor targets land below the sticky header.
- [ ] Phones scroll natively (no inertia emulation) unless the brief asks otherwise.
- [ ] Scrubbed elements track the scroll exactly at rest (no drift after stopping).

## Verification (2026-11-08)

The test page was served from /tmp, with an import map onto the unpacked npm tarballs
(lenis 1.3.27, gsap 3.15.1) and `smooth-scroll.js` from this folder. It ran in Playwright Chromium 158 at
1440×900. All 12 checks passed, with 0 console errors or warnings and 0 external requests:

- **Wheel 800px:** 39 intermediate positions, then exactly 800.
- **ScrollTrigger sync:** progress `0.2564` equalled `(scrollY − start)/(end − start)`.
- **Anchor click:** 48 animation steps, landing at the 80px `scroll-padding-top`; `location.hash` updated
  and focus on the target.
- **PageDown:** native, and `lenis.scroll === scrollY`.
- **`#top`:** scrolled to 0.
- **Skip link by keyboard:** focus moved to `main`.
- **Reduced motion:** emulated at runtime, it destroyed Lenis, and anchors became instant and native;
  switched back, it re-created Lenis. `destroy()` removed every `lenis*` class and the wheel was native
  again. Reduced motion from page load: no Lenis.
- **Server import:** `import('./smooth-scroll.js')` in plain Node 24 (no `window`) succeeded. Next's
  bundler was not run.
- **Not run:**
  - `SmoothScrollProvider.tsx` was neither type-checked nor rendered (React, Next and TypeScript are not
    installed here);
  - touch devices were not tested.
