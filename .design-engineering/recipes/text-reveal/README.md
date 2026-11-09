---
title: Masked line-by-line text reveal (zero-dep, plus a GSAP SplitText variant)
id: recipes/text-reveal
brand_fit: [editorial and publishing, luxury and fashion, architecture, hospitality, studios and portfolios, any brand with a display serif or strong grotesk]
avoid_when: [body copy longer than about 3 lines in one block, every heading on the page (one hero plus 2–4 statements), UI labels, buttons, navigation, text containing links or buttons (it is left unsplit by design), fast utilitarian products where waiting for text costs trust]
deps: [none]
deps_variant: [gsap@3.15.1 (text-reveal.gsap.js), "@gsap/react@2.1.2 (optional, React)"]
perf_budget: "One split per element after fonts are ready, then only translate transitions (compositor). Re-split only on width change. Under 1 ms per heading on split; no scroll listeners (IntersectionObserver)."
reduced_motion: "No split, no hidden state: the text renders exactly as authored. The CSS also forces translate: none under the media query."
---

# Text reveal

Each **line** rises out of its own clip mask, staggered. The headline appears the way it is read, which
looks premium where a whole-block fade does not. Lines come from real layout: the browser's own wrap,
measured after fonts load. Lines are not guessed from character counts.

| File | What it is |
|---|---|
| `text-reveal.js` | `splitLines(el)` and `mountTextReveal(root, options)`. Zero dependencies. |
| `text-reveal.css` | Masks, hidden state (only after a split), timing tokens, reduced motion. |
| `text-reveal.gsap.js` | `revealLines(el, options)` with SplitText (`mask: 'lines'`, `autoSplit`, `aria`), ScrollTrigger `once`, inside `gsap.matchMedia` for reduced motion. |
| `TextReveal.tsx` | React / Next.js component for the zero-dependency variant. |
| `demo.html` | An editorial page for a furniture-repair workshop: a load-revealed hero, scroll-revealed statement, headings and quote. |

## When to use

- The hero headline (`data-reveal="load"`) and 2–4 scroll statements per page.
- Display sizes. Below about 28px the motion reads as flicker, not craft.
- Not on links, buttons or nav. Elements containing interactive descendants are deliberately **not
  split**, because the lines are `aria-hidden`.

## Anatomy

After `splitLines(h1)`:

```html
<h1 data-reveal="load" class="tr-split is-revealed" aria-label="The quiet work of making things last.">
  <span class="tr-line" aria-hidden="true" style="--i:0"><span class="tr-line__inner">
    <span class="tr-word">The</span> <span class="tr-word">quiet</span> <span class="tr-word">work</span></span></span>
  <span class="tr-line" aria-hidden="true" style="--i:1"><span class="tr-line__inner">
    <span class="tr-word">of</span> <span class="tr-word"><em>making</em></span></span></span> …
</h1>
```

- **Measuring.** Each word becomes an inline span, the engine reads `offsetTop` and groups words by row,
  then rebuilds one block per line. Inline formatting (`em`, `strong`, `span`, `mark`…) is cloned around
  each word, so an italic word stays italic. `<br>` is kept.
- **Accessibility.**
  - Headings, or elements with a `role`, get `aria-label` with the original sentence.
  - Other elements (`p`, `blockquote`) get a visually hidden copy (`.tr-sr`). ARIA prohibits naming
    generic and paragraph roles, so `aria-label` on a `<p>` may be ignored (UNVERIFIED per screen reader;
    the hidden copy is safe everywhere).
  - Visual lines are `aria-hidden`, so the sentence is read once.
- **Mask.** `.tr-line { overflow: clip; padding: .12em .08em; margin: -.12em -.08em }`. The padding keeps
  ascenders, descenders and italic overhangs inside the mask, and the negative margin cancels its layout
  effect. Hidden state: `translate: 0 calc(100% + .3em)`.
- **Safety.**
  - Text is hidden only after a successful split (`.tr-split`), so a JS error never leaves text invisible.
  - `beforeprint` reveals everything.
  - The split waits for `document.fonts.ready`, because breaks change when web fonts swap in.
  - A ResizeObserver re-splits on width change and keeps the revealed state.

## Integration

### Vanilla

```html
<link rel="stylesheet" href="text-reveal.css">
<h1 data-reveal="load">The quiet work of <em>making</em> things last.</h1>
<p data-reveal>We repair, restore and re-make furniture…</p>
<script type="module">
  import { mountTextReveal } from './text-reveal.js';
  mountTextReveal(); // all [data-reveal] in the document
</script>
```

### React / Next.js (zero-dependency variant)

```tsx
import { TextReveal } from '@/components/text-reveal/TextReveal';
<TextReveal as="h1" trigger="load">The quiet work of <em>making</em> things last.</TextReveal>
```

The split rewrites the element's children, which React does not expect. Keep the children **static**. If
the text changes, give the component a `key` derived from the text so it remounts.

### GSAP sites

```bash
npm i gsap@3.15.1 @gsap/react@2.1.2
```

```js
import { revealLines } from './text-reveal.gsap.js';
const cleanup = revealLines(document.querySelector('h2'), { stagger: 0.09, ease: 'expo.out' });
```

These APIs were checked in the installed tarballs:
- `SplitText.create` (`types/split-text.d.ts:62`);
- `mask`, `aria`, `autoSplit` and `onSplit` (`:77–92`);
- `aria: "auto"` writes `aria-label` from `textContent` and `aria-hidden` on the pieces
  (`src/SplitText.js:217, :49`);
- the tween returned from `onSplit` is kept across re-splits and reverted with the split
  (`src/SplitText.js:289–290, 305–316`);
- `gsap.matchMedia` (`types/gsap-core.d.ts:450`);
- ScrollTrigger `once` (`types/scroll-trigger.d.ts:735`);
- `useGSAP(func, config)` (`@gsap/react@2.1.2 types/index.d.ts:33`).

Caveat: SplitText's `aria: "auto"` labels the element itself, so use it on headings. For paragraphs pass
`aria: 'none'` and add your own visually hidden copy.

## Tuning knobs

| Knob | Default | Notes |
|---|---|---|
| `--tr-duration` | `1.05s` | 0.8–1.3 s for display type. Shorter reads as UI, longer as luxury. |
| `--tr-stagger` | `90ms` | Per line, 60–140 ms. Keep the total under about 1.6 s. |
| `--tr-ease` | `cubic-bezier(.16,.84,.24,1)` | Expo-like out. Map it to the site's `--ease-out-expo` token. |
| `--tr-delay` | `0ms` | Hero only: let the hero image settle first (150–300 ms). |
| `rootMargin` / `threshold` | `0 0 -10% 0` / `0.15` | Reveal once the element is slightly inside the viewport. |
| `data-reveal="load"` | — | Reveal immediately, for above-the-fold text. |

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| Descenders or italic tails cut off at rest | Mask without padding | `.12em .08em` padding plus negative margin (built in) |
| Lines break differently after reveal | Split before the web font loaded | Wait for `document.fonts.ready` (built in); re-split on resize (built in) |
| Text invisible after a JS error, or in print | Hidden by default in CSS | Hide only under `.tr-split`; `beforeprint` reveals |
| Screen reader reads every line twice or word by word | Lines not `aria-hidden`, or no label | Built in (heading `aria-label` or a `.tr-sr` copy) |
| Focusable link trapped in `aria-hidden` | Splitting text that contains links | Not split (built in); animate the block another way |
| "Template motion" | The same reveal on every heading and paragraph | One hero plus 2–4 statements; vary by meaning |
| React hydration or DOM errors | React re-renders children that were split | Static children; `key` on text change |

## Critic checks

- [ ] The hero headline is fully visible at rest in the first-fold capture (no stuck-hidden lines).
- [ ] After scrolling to the end, every `[data-reveal]` has `.is-revealed`.
- [ ] Line breaks after the reveal match the unsplit layout at 1440 and 390 widths.
- [ ] The accessible name of each split heading equals its visible sentence; paragraphs have one hidden copy.
- [ ] Reduced motion: no `.tr-split` in the DOM.
- [ ] Used on at most about 5 elements per page.

## Verification (2026-11-08)

- `demo.html` passed in Playwright Chromium 158 at 1440×900 and 390×844, with and without reduced motion:
  0 console errors, 0 network requests, no overflow.
- 7 elements split; 0 stuck hidden after a scroll-through. The h1 accessible name was "The quiet work of
  making things last." with 3 `aria-hidden` lines, and the paragraph carries a `.tr-sr` copy.
- Mid-reveal frames at 150 ms and 450 ms show staggered lines rising out of their masks. At rest,
  descenders are intact.
- Reduced motion: 0 splits.
- `text-reveal.gsap.js` and `TextReveal.tsx` are code only: GSAP and React are not installed here. The
  GSAP API was checked against the 3.15.1 tarball, as cited above.
