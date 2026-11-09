---
title: View Transitions — gallery → detail morph (same-document), plus cross-document notes
id: recipes/view-transitions
brand_fit: [galleries and portfolios, product catalogues, menus with dish detail, rooms → room detail, case-study index → case study, any list → detail flow]
avoid_when: [morphing things that are not the same object (a thumbnail morphing into an unrelated hero reads as a glitch), long durations on frequent navigation (keep ≤ 600 ms), pages where a transition delays task completion (checkout, forms)]
deps: [none]
perf_budget: "≤ 600 ms per transition; 1–3 shared elements per transition; the rest cross-fades. Snapshots are GPU textures of the named elements and the root: avoid naming dozens of elements."
reduced_motion: "No animation: the JS calls the update directly (no startViewTransition), and the CSS sets animation: none on every ::view-transition pseudo-element as a second guard. Focus and history behave the same."
---

# View transitions

Clicking a tile morphs that vessel into the large artwork on the detail view, and its name into the
heading. The rest of the page cross-fades with a slight directional drift. Back, Escape and the button
reverse the morph to the exact tile and return focus to it. Previous and Next morph between pieces.

| File | What it is |
|---|---|
| `view-transitions.js` | `morph(update, { shared, types })`: names shared elements only during the transition, falls back to a plain update, handles aborted transitions. |
| `view-transitions.css` | Duration and ease tokens, root cross-fade with `forward`/`back` types, artwork and title choreography, reduced motion. |
| `demo.html` | "Studio Ōse": six stoneware pieces (procedural SVG) → detail, with history (`#piece/<id>`), Escape, focus return and prev/next. |

## Support (cited)

The source is modern-web-guidance 0.0.194, `guides/ui-behaviors/cross-document-transitions.md`:

- **Same-document View Transitions:** Baseline since 2025-10-14. Chrome/Edge 111, Firefox 144, Safari 18.
- **Cross-document view transitions:** limited availability. Chrome/Edge 126, Safari 18.2; unsupported in
  Firefox. Detect with `'onpagereveal' in window`. Without support, navigation is instant, so this is
  progressive enhancement.
- **Transition types** (`startViewTransition({ update, types })`, `:active-view-transition-type()`): the
  module feature-detects `'types' in ViewTransition.prototype`. Without them, the default cross-fade runs.
  Exact versions are UNVERIFIED here.

## Anatomy

```js
await morph(() => { /* swap DOM, move focus */ }, {
  shared: [
    { name: 'vt-art',   from: tile.querySelector('.art'),       to: () => detailArt },
    { name: 'vt-title', from: tile.querySelector('.tile__name'), to: () => detailTitle },
  ],
  types: ['forward'],            // or 'back' when closing
});
```

1. `from` elements get `view-transition-name` before the old snapshot.
2. Inside the update, the names come off the old elements **first**, the DOM changes, then `to()` elements
   get the names. Two live elements with one name abort the transition.
3. Names are cleared after `finished`, so the next transition starts clean.
4. `vt.ready` rejection is handled. A transition aborted by a viewport resize (the mobile URL bar), a
   hidden tab or a newer transition would otherwise surface as an unhandled rejection. The update still
   runs.
5. Shared boxes keep **one aspect ratio** on both sides (4:5 here), so the snapshot scales without
   distortion. `object-fit: cover` on `::view-transition-old/new(vt-art)` covers small mismatches.
6. Text morphs as a bitmap, so the old title fades out within 35% of the duration and the crisp new one
   fades in early.
7. Focus moves **inside** the update: the detail heading (`tabindex="-1"`) when opening, the originating
   tile when closing. Scroll position is saved and restored in the same callback.

## Integration

### Vanilla

```html
<link rel="stylesheet" href="view-transitions.css">
<script type="module">
  import { morph } from './view-transitions.js';
  link.addEventListener('click', (e) => {
    e.preventDefault();
    history.pushState({ id }, '', link.href);
    morph(() => render(id), { shared: [{ name: 'vt-art', from: link.querySelector('img'), to: () => document.querySelector('#hero-img') }] });
  });
  addEventListener('popstate', () => morph(() => render(idFromURL()), { types: ['back'] }));
</script>
```

### React / Next.js

Wrap the state change in `flushSync` so the DOM is final when the browser takes the new snapshot:

```tsx
'use client';
import { flushSync } from 'react-dom';
import { morph } from '@/components/view-transitions/view-transitions.js';

const open = (id: string, from: HTMLElement) =>
  morph(() => flushSync(() => setSelected(id)), {
    shared: [{ name: 'vt-art', from, to: () => document.getElementById(`art-${id}`) }],
  });
```

React 19 also has a `<ViewTransition>` component (canary/experimental at the time of writing), and Next.js
has an experimental `viewTransition` flag. Their status in next@16.4.5 is UNVERIFIED. Prefer this explicit
`morph()` until the site's versions are checked. The `vercel-react-view-transitions` skill covers that API.

### Cross-document (MPA, or Next.js full navigations)

Both pages opt in, and the shared element carries the **same unique name** on both pages:

```css
@media (prefers-reduced-motion: no-preference) {
  @view-transition { navigation: auto; }                  /* same-origin navigations only */
}
/* list page */  .piece[data-id="moon-jar"] .art { view-transition-name: piece-moon-jar; }
/* detail page */ .detail .art { view-transition-name: piece-moon-jar; }   /* set per page */
```

```js
// Optional: direction types from the Navigation API (Baseline since 2026-01-13 per the same guide).
addEventListener('pagereveal', (e) => {
  if (!e.viewTransition || !navigation?.activation) return;
  const back = navigation.activation.navigationType === 'traverse';
  e.viewTransition.types.add(back ? 'back' : 'forward');
});
// pageswap fires on the old page: set names there when they depend on what was clicked.
```

Rules: names must be unique per page. Keep the new page's LCP fast: the browser holds the old frame until
the new page renders, so a slow server turns the transition into a freeze.

## Tuning knobs

| Knob | Default | Notes |
|---|---|---|
| `--vt-duration` | `560ms` | 350–600 ms. Above that, frequent navigation feels sluggish. |
| `--vt-ease` | `cubic-bezier(.22,.8,.18,1)` | Map it to the site's `--ease-out-*` token. |
| `--vt-drift` | `14px` | Root drift direction per type. 0 gives a pure cross-fade. |
| shared elements | art + title | Add price or category chips sparingly; every name is a snapshot. |

## Failure modes

| Symptom | Cause | Fix |
|---|---|---|
| Transition silently skipped, console error | Duplicate `view-transition-name` | Tag only during the transition; clear old before new (built in) |
| `Unhandled rejection: Transition was aborted… Viewport size changed` | Mobile URL bar or resize during a transition | `vt.ready.catch()` (built in, found during verification) |
| Stretched or squashed morph | Different aspect ratios on the two sides | Same `aspect-ratio`; `object-fit: cover` on the pseudo-elements |
| Blurry text mid-morph | Bitmap scaling of text snapshots | Short title choreography (built in) or don't share text |
| Focus lost after close | Focus not restored | Restore it to the originating tile inside the update |
| Back button breaks | DOM changes without history | `pushState` on open; `popstate` drives the reverse morph |
| Choppy morph | Huge snapshots (full-bleed video, 30 named cards) | 1–3 shared elements; let the root cross-fade |

## Critic checks

- [ ] The mid-transition frame (about 200 ms) shows the clicked artwork travelling, not a cut.
- [ ] The detail art and the tile art have the same aspect ratio.
- [ ] After Escape or Back, focus is on the tile that was opened, and the gallery scroll position is restored.
- [ ] No console errors on open, close or prev/next at 1440×900 and 390×844.
- [ ] Reduced motion: an instant swap with identical focus behaviour.

## Verification (2026-11-08)

- `demo.html` passed in Playwright Chromium 158 at 1440×900 and 390×844, with and without reduced motion:
  0 console errors, 0 network requests, no overflow.
- Interaction: Enter on tile 2 opens the detail with focus on `#d-title`; Escape returns focus to tile 2.
- A mid-morph frame at 200 ms showed the bowl travelling from tile to detail.
- Two bugs were found and fixed during the run: the unhandled `ready` rejection on mobile, and a
  shrink-to-fit detail artwork collapsing to SVG's default 300 px.
