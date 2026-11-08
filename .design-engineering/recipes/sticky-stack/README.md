---
title: Sticky stacked cards that recede as the next one covers them
id: recipes/sticky-stack
brand_fit: [architecture and studio case studies, hotel rooms and suites, tasting-menu courses, product chapters, process steps, SaaS feature chapters]
avoid_when: [more than about 6 cards (scroll fatigue), cards whose content cannot fit the sticky window on a phone, cards that need to be compared side by side, blur used as the recede on text]
deps: [none]
perf_budget: "CSS path: two compositor-only animations per card (scale on the card, opacity on a ::after shade), no JS on scroll. Fallback: one getBoundingClientRect per frame while scrolling. Max 6 cards; no box-shadow or filter animation."
reduced_motion: "Cards still stack (sticky positioning is layout, not motion) but never scale or dim. The CSS animation sits behind (prefers-reduced-motion: no-preference) and the JS fallback is not started."
---

# Sticky stack

Cards stick at stepped offsets (`top: stack-top + i × step`). Each new card slides over the previous one,
and the covered cards scale down and dim, deeper ones more. The result is a physical deck with a visible
lip for each card. The baseline is plain sticky with **opaque** cards and an upward shadow, so it already
reads correctly in any browser. Scroll-driven animations add the recede.

| File | What it is |
|---|---|
| `sticky-stack.css` | Sticky layout and the pure-CSS recede on a named view timeline (`--stack`, `exit-crossing` slices). Fallback hooks, flatten state. |
| `sticky-stack.js` | `mountStickyStack(list, { mode })`. Fallback (`--stack-p`), focus-not-obscured fix, flattens if a card is too tall. |
| `StickyStack.tsx` | React / Next.js component. |
| `demo.html` | "Studio Halde": four houses with SVG floor plans. Add `?fallback` to force the JS path. |

## When to use

- A chapter sequence where each item deserves the full stage in turn: projects, rooms, courses, steps.
- 3–6 cards. Each card must fit inside `100svh − stack-top − (n − 1) × step` on the smallest phone.
  Otherwise its bottom stays hidden while it is stuck. The module detects this and flattens the stack.
- Not for content people compare: prices, specs tables, plans side by side.

## Anatomy

```html
<ol class="stack" style="--stack-n: 4" aria-label="Selected houses">
  <li class="stack__item" style="--i: 0">          <!-- position: sticky; top: stack-top + i × step -->
    <article class="stack__card" style="--card-bg: var(--color-stone)">…</article>  <!-- opaque -->
  </li>
  …
</ol>
```

- **One timeline for the whole deck.** The list declares `view-timeline: --stack block`. Card *i* animates
  over `exit-crossing (i/n × 100%) → exit-crossing 100%`. That starts when it sticks, roughly *i/n* of the
  way through the list, and continues while later cards stack on top. The final scale is
  `1 − shrink × (n − 1 − i)`, so deeper cards end smaller and the deck fans out. The last card never
  recedes. This is Bramus' pattern (research 06 §5.4 [U3]).
- **Why not each card's own `view()`.** A stuck element does not move, so its own view progress freezes
  while it is stuck.
- **Dim with opacity, not filter.** A `::after` shade animates `opacity`, which stays on the compositor.
  `filter: brightness()` repaints the whole card every frame.
- **Individual `scale` property.** The card's `transform` stays free for hover effects.

## Integration

### Vanilla

```html
<link rel="stylesheet" href="sticky-stack.css">
<script type="module">
  import { mountStickyStack } from './sticky-stack.js';
  mountStickyStack(document.querySelector('.stack')); // sets --stack-n and --i too
</script>
```

### React / Next.js

```tsx
import { StickyStack } from '@/components/sticky-stack/StickyStack';

<StickyStack label="Selected houses" top="4.5rem" step="1rem"
  cardStyles={[{ '--card-bg': 'var(--color-stone)' }, { '--card-bg': 'var(--color-clay)' }] as React.CSSProperties[]}>
  <HouseCard house={a} />
  <HouseCard house={b} />
</StickyStack>
```

The component is `'use client'`. The CSS works server-rendered; the effect only adds the enhancements.

## Tuning knobs

| Knob | Default | Notes |
|---|---|---|
| `--stack-top` | `clamp(1rem, 7vh, 4.5rem)` | Clear the sticky header: header height plus about 1rem. |
| `--stack-step` | `1rem` (`0.7rem` on phones in the demo) | The visible lip per covered card. |
| `--stack-shrink` | `0.045` | Subtle: 0.03–0.05. Dramatic: 0.08 (Bramus' "dramatic" ends near scale .85). |
| `--stack-dim` | `0.14` | Shade per card in front. Above about 0.2 per card the deck turns muddy. |
| `--stack-gap` | `8vh` | Scroll distance between arrivals. Larger means slower pacing. |
| `--shadow-stack-edge` | neutral upward shadow | Map it to the site's elevation token, tinted to the page hue. |
| `--color-stack-shade` | `black` | Tint it toward the shadow hue on warm themes (the demo uses `#2a2118`). |

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| Cards don't stick | `overflow: hidden/auto` on an ancestor ("it kills sticky AND hijacks view()" [U3]) | Use `overflow: clip` if clipping is needed; never a scroll container between the stack and the viewport |
| Covered text shows through | Translucent or glass cards | Opaque `--card-bg`, always |
| The bottom of a card is never visible on phones | Card taller than the sticky window | Trim content per breakpoint (the demo hides the body paragraph under 768px); the module flattens as a last resort |
| Tabbing lands on a link hidden under the next card | Sticky overlap (WCAG 2.4.11) | Built in: on `focusin` the page scrolls back to that card's natural position, instantly when more than one viewport away |
| Fallback values double up | A forced JS mode while the CSS animation still runs | The JS-mode rule sets `animation: none` (fixed during verification) |
| Janky recede | Animating `filter` or `box-shadow` | `scale` plus `::after` opacity only |
| Fatigue | 8–10 cards | Max 6; or group them |

## Critic checks

- [ ] At 45% and 75% of the stack, the lips of covered cards are visible, evenly stepped and progressively smaller.
- [ ] No covered content shows through any card.
- [ ] Every card's last line (CTA) is visible while it is the top card, at 390×844.
- [ ] Tabbing through every card link never leaves focus under another card.
- [ ] Reduced motion: stacking still works, with no scale and no dim.
- [ ] The stack releases cleanly into the next section.

## Verification (2026-11-08)

- `demo.html` passed in Playwright Chromium 158 at 1440×900 and 390×844, with and without reduced motion.
  It showed 0 console errors, 0 network requests and no overflow. Focus was never obscured; the harness
  checks `elementFromPoint` at each focused link.
- Before the instant-jump rule, the wrap-around tab (bottom → first card) failed: the smooth scroll was
  still running.
- CSS and JS paths agree at 62% scroll: card 0 scale 0.94027 / 0.94028, shade 0.186 / 0.186.
- `StickyStack.tsx` is code only, not type-checked here.
