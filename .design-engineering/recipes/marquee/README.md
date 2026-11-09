---
title: Accessible infinite marquee
id: recipes/marquee
brand_fit: [hospitality announcements, fashion and editorial, studios and agencies (client or press strips), events and festivals, restaurant specials]
avoid_when: [the content is essential and must be read (prices, legal, hours), more than one marquee per viewport, the brand voice is calm and still (a marquee always adds energy), logo walls of stock "trusted by" brands (a template tell)]
deps: [none]
perf_budget: "One compositor animation per group (translate), no JS per frame. Paused off-screen via IntersectionObserver. Duplicate content is one clone of one group."
reduced_motion: "No clone, no animation, no pause control: the items wrap into a static, complete list and decorative separators (.marquee__sep) are hidden."
---

# Marquee

Two identical groups sit side by side in a clipped flex track. Each group is at least as wide as the track
and translates by −(100% + gap), so the loop has no seam. Speed is constant in **px/s**, so long and short
contents move at the same pace. The second group is an `aria-hidden`, `inert` clone.

| File | What it is |
|---|---|
| `marquee.css` | Track and group layout, `marquee-x` keyframes, pause states (hover, button, off-screen, focus), no-JS and reduced-motion static list. |
| `marquee.js` | `mountMarquee(root, { speed, reverse, toggle })`: clone, duration from width ÷ speed, pause button, off-screen pause, focus mode. |
| `Marquee.tsx` | React / Next.js. React renders the clone itself (`aria-hidden`, `inert`, `data-marquee-clone`), and the module reuses it. |
| `demo.html` | "Casa Alba": a big type band at 70 px/s and a reversed press strip of focusable links at 36 px/s. |

## When to use

- One energetic band per page: booking news, a city list, a manifesto line, a press strip.
- The same content must also exist somewhere static if it matters. A marquee is atmosphere, not
  information architecture.

## Anatomy

```html
<section class="marquee" aria-label="Press coverage">
  <div class="marquee__track">                        <!-- overflow: clip; soft edge mask -->
    <ul class="marquee__group">                        <!-- min-width: 100%; animates translate -->
      <li><a href="/press/harbour-review">Harbour Review</a></li>
      <li class="marquee__sep" aria-hidden="true">✶</li>
    </ul>
    <!-- JS appends: <ul class="marquee__group" aria-hidden="true" inert data-marquee-clone> -->
  </div>
  <button class="marquee__toggle" type="button"><span data-label>Pause</span></button>
</section>
```

### Accessibility

- **Read once.** The clone is `aria-hidden="true"` plus `inert`, so assistive tech and the Tab key meet
  each item exactly once. `inert` has been Baseline since 2023-04-11 per modern-web-guidance 0.0.194.
- **WCAG 2.2.2 (Pause, Stop, Hide).** Motion that lasts more than 5 s needs a mechanism to stop it. Hover
  doesn't count for touch or keyboard users, so a **visible button** is required. Its label changes
  between Pause and Play, so it carries no `aria-pressed` (that would double-announce). Use
  `aria-controls` when the button sits outside the region.
- **Focus mode.** When keyboard focus enters the track, the animation stops and the track becomes
  natively scrollable (`overflow-x: auto`), and the focused item scrolls into view. A focused link is
  never translated off-screen.
- **Off-screen.** An IntersectionObserver pauses the animation off-screen, which saves battery.

## Integration

### Vanilla

```html
<link rel="stylesheet" href="marquee.css">
<script type="module">
  import { mountMarquee } from './marquee.js';
  mountMarquee(document.querySelector('.marquee'), { speed: 48 });
  // Button outside the region: mountMarquee(root, { toggle: document.querySelector('#pause-press') })
</script>
```

### React / Next.js

```tsx
import { Marquee } from '@/components/marquee/Marquee';
<Marquee label="Press coverage" speed={36} reverse items={press.map((p) => <a href={p.url}>{p.name}</a>)} />
```

## Tuning knobs

| Knob | Default | Notes |
|---|---|---|
| `speed` | `48` px/s | 30–60 calm; 70 for big display type; above 90 reads frantic. |
| `--marquee-gap` | `clamp(2rem, 4vw, 4rem)` | Also the seam spacing; keep it equal to the in-group gap. |
| `--marquee-fade` | `6%` | Edge mask width. Use 0 for a hard, editorial crop. |
| `reverse` | `false` | Alternate direction between stacked rows. |

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| A jump at the loop point | Groups narrower than the track, or a gap that differs between and within groups | `min-width: 100%` on groups; one gap token |
| Screen reader reads the list twice; Tab visits duplicates | Clone not hidden or inert | `aria-hidden` plus `inert` (built in) |
| Focused link invisible | Focus lands on a translated, clipped item | Focus mode (built in) |
| Fails WCAG 2.2.2 | Hover-only pause | Visible Pause button (built in) |
| Static list overflows under reduced motion | Group is a non-shrinking flex item at max-content width | `flex: 1 1 100%` in static states (found during verification) |
| Speed differs between rows | Fixed duration with different content widths | Duration = width ÷ px/s (built in) |
| Wobble on Safari | Animating `left`/`margin` | `translate` only |

## Critic checks

- [ ] One marquee per viewport, with a visible pause control.
- [ ] Tab through the region: each link is focused once, visibly and fully on-screen.
- [ ] No seam or jump at the loop point (watch one full cycle in a motion strip).
- [ ] Reduced motion: a complete, wrapped static list with no separators dangling.
- [ ] Contrast of the moving text meets 4.5:1 (3:1 for display sizes).

## Verification (2026-11-08)

- `demo.html` passed in Playwright Chromium 158 at 1440×900 and 390×844, with and without reduced motion:
  0 console errors, 0 network requests, no overflow, no focus off-screen or in hidden content.
- Probe results:
  - Pause click turns `animationPlayState` from `running` to `paused` and the label to "Play".
  - The clone has `aria-hidden="true"` and `inert`.
  - Focusing the 5th press link sets focus mode, with the link fully on-screen.
  - Duration is derived as 42.40 s at 36 px/s.
- First run failed on mobile with reduced motion (static list did not wrap); fixed.
- `Marquee.tsx` is code only, not type-checked here.
