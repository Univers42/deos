# Contract — Story (`/story/`), sections 00–06
> Written for the design-engineer BEFORE coding (claude, delegated by dlesieur, 2026-11-09). QA and the critic hold the page to it.

**Spec source:** PAGE_SPECIFICATIONS.md § Story · ART_DIRECTION.md (hero runner-up #12 portal, crop rule) · ASSET_PLAN.md (`window-*`, `counter-wide`, `spectrum`; "Text in images") · ACCEPTANCE_CRITERIA.md A, B

## 00 Shell
As in `contracts/home.md` §00, with `aria-current="page"` on "Story". The header is transparent over the hero and turns to glass after it, as on Home.

## 01 Hero (#12 portal: the window)
1. **≥ 768 px:**
   - `window-wide` fills 100svh (`object-fit: cover`).
   - The h1 **The glazier left the sign.** and the deck sit on the stone facade: the right third of the frame (x ≥ 78%, where the render shows no window, light or letter), bottom-aligned.
   - The h1 is at `--text-h1`, within at most 3 lines in that column. If it needs more, the column widens over the dark frame post, never over the lit pane.
2. **< 768 px:**
   - `window-tall` at its own 2:3 ratio, full width, with the header over its top.
   - The h1 and deck sit **below the image** on `--color-surface-page`. Exception: if the tall render shows a quiet facade zone of at least 35% of its height, the h1 may sit there; measure it with `assets/generative/textzones.py` after the render.
3. **Content:** the deck verbatim. The caption under the counter line: "Render — the shopfront at night".
4. **The word VERRE in the render** is in-scene signage (ASSET_PLAN, "Text in images"). The h1 never repeats or replaces it, and no copy depends on reading it from the image.
5. **Performance:** this is the LCP image of the page: `fetchpriority="high"`, ≤ 200 KB at the served width.

## 02 The sign (§1 split)
h2 **One word on the window.** and the body verbatim, with *Verre* in italic: it is a word quoted as a word, the one allowed non-name italic. This is noted for the critic's checklist rule 6. Text in columns 1–7; no image.

## 03 The counter (§1 split, reversed)
- `counter-edge` (wide ≥ 768 px, tall below; ASSET_PLAN) in columns 1–7, `loading="lazy"`. If that render is not delivered, use a 7-column crop of `counter-wide` (`aspect-ratio: 16 / 10`, so the page keeps two ratios).
- Text in columns 9–12: h2 **A cutting table, under glass.** and the body verbatim (19 mm, the green edge). Caption: "Render — the counter at 21:00" (with `counter-edge`: "Render — the edge of the counter: 19 mm of float glass over oak").
- The copy says the edge looks green. With `counter-edge`, the slab's face must read green-grey on the capture (the float material absorbs along the long path; the `glass.edge` token). With the fallback crop the edge is not in the frame, and the copy still holds: it tells a visitor where to look in the room, not in the picture. Never change the copy to fit.

## 04 Pale to dark (§4 statement band + `spectrum`)
h2 **Why the list runs pale to dark.** and the body verbatim, then the `spectrum` band on the counter line.

## 05 About these pictures (§4 statement band, muted)
h2 **About these pictures.** and the body verbatim, in `--color-text-secondary` for the body only (the h2 stays primary). This is the page's honesty statement and complements the footer disclosure.

## 06 Closing
As Home §07.

## Non-goals
- No founders, staff, dates, history claims or photographs of people. The shop is fictional, and the page says so.
