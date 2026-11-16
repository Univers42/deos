# riser — Acceptance criteria (definition of done)
> Approved by the human (here: claude, delegated by dlesieur, 2026-11-09). `bin/deos gate riser ship` checks the machine-verifiable ones. A check that could not run is SKIP, never PASS.
>
> **Delta 2026-11-16** (ux-architect, to match ART_DIRECTION.md "Graduated, drawn" [confirmed: approved, delegated, 2026-11-16]): criteria that assumed a boxed stage (AC-V4, V5, V11, V12, V13, S2) now use the persistent transparent stage and the AD's clearances; AC-C4 and AC-C5 gain the drawing's numbers and caption; AC-V15 is new; AC-AD points at the rewritten 26-item checklist. Everything else is unchanged.

## Engine floors
- [ ] `bin/deos verify riser --build` clean (all deterministic floors met) after the last UI change
- [ ] Visual critic review valid (`bin/deos critique validate`); art direction, originality, typography ≥ 6/10; no open P0
- [ ] Lighthouse mobile performance ≥ 0.85 on a production build (`verify --perf`)
- [ ] `npm test` and `npm run lint:types` green in `sites/riser`
- [ ] Human visual sign-off on desktop and mobile

## Content and honesty
- [ ] AC-C1 · Every page carries the demo disclosure in the footer (SITEMAP.md § Footer, verbatim).
- [ ] AC-C2 · Placeholders: only the ten listed in PAGE_SPECIFICATIONS.md (price, availability date, hob compatibility, weight, warranty, dishwasher guidance, seal replacement interval, yield of a full boiler, recommended dose, spare-part prices) may remain at ship, rendered as `[PLACEHOLDER: …]`. These are **explicitly signed off** for this demo; any other placeholder fails.
- [ ] AC-C3 · No reviews, ratings, awards, press, sales counts, people or logos anywhere.
- [ ] AC-C4 · Every number on screen equals `public/models/riser.model.json` (unit test + spot-check: 174.4 mm, 183.2 mm, 92.1 mm, Ø 92.0 mm, Ø 84.0 mm, 2.2 mm, 71.6 mm, 180.0 ml, 96.6 ml, 236.7 ml, 50/100/150/200 ml; since 2026-11-16 also 33.0 mm, 80.7 / 91.0 / 101.2 / 111.5 mm and 10°).
- [ ] AC-C5 · Every render caption begins "Render —" and every drawing caption "Drawing —" (the specification's: "Drawing — front elevation, dimensions in mm."); every image has the alt text from ASSET_PLAN.md.

## The viewer (home, section 01)
- [ ] AC-V1 · With JS off, the poster, h1, deck, button and the radio groups are visible at first paint; LCP element is the poster.
- [ ] AC-V2 · With WebGL2, the canvas mounts after the poster; drag turns the model horizontally (0.5°/px) without moving the page horizontally; a vertical swipe on the stage scrolls the page (phone).
- [ ] AC-V3 · Turn left / Turn right: ±45° per press; ←/→/Home work while a turn button has focus; the readout and the live region report the settled angle.
- [ ] AC-V4 · Take it apart separates five parts along the axis in 900 ms; at 1440 × 900 the whole exploded stack stays inside the viewport, below the header, and never passes in front of the deck or the controls (it may pass in front of the h1); at 390 × 844 it stays inside the sticky stage band; "Put it together" reverses it.
- [ ] AC-V5 · Poster/live parity: at 1440 × 900 a screenshot before and after the crossfade differs by ≤ 3% of the object's height in silhouette position (top of knob, base) — measured with `bin/deos diff` on a crop of the object's box at K0 (the stage has no box of its own since 2026-11-16).
- [ ] AC-V6 · The four finish combinations each change the model and the poster; the URL query reflects the choice and survives a reload; Register interest links carry it.
- [ ] AC-V7 · The glass shows the page colour through it (no black or white halo, no visible canvas edge against the page).
- [ ] AC-V8 · Idle: 0 draw calls in a 1 s window after any movement settles (demand frameloop).
- [ ] AC-V9 · Under `prefers-reduced-motion: reduce`, with Save-Data, and with WebGL disabled: no canvas, no request for `riser.glb` or the HDRI (network log), turn buttons hidden, Take it apart and finish radios swap stills instantly.
- [ ] AC-V10 · No request to any third-party origin from any page (fonts, HDRI, model all self-hosted; `useGLTF(url, false)`).
- [ ] AC-V11 · The scroll film (2026-11-16): scrolling 01 → 05 moves only the camera, the parts, the coffee level and the cut, along K0 → K5 (chapter 05 ends as the front-elevation drawing); scrolling back up reverses it exactly (a screenshot at the same scroll position matches within 1% of the object's height after settling).
- [ ] AC-V12 · At p = 0, 0.1 … 1.0 of every chapter, at 1440 × 900 and 390 × 844, the object's silhouette doesn't overlap any visible body-text block, list, table, control or label box, or the header, and at each chapter's hold it is ≥ 24 px clear of them. The one exception is the home h1, which passes behind the glass at ≥ 1024. Every projected label sits within 4 px of its point.
- [ ] AC-V13 · During "Five parts" the four upper parts lift top-first to `explode_offsets_mm`; at p ≥ 0.81 the whole stack, its five labels and the ghost are inside the viewport at 1440 × 900 (on the `sunken` band) and inside the sticky stage band at 390 × 844. At 1440 every label's 1 px leader runs left, toward the list, and ends ≥ 24 px before the list's box; at 390 the labels show the number only.
- [ ] AC-V14 · While scrolling through the film at 1440 there is no long task over 50 ms in a Performance trace, and there are 0 draw calls 1 s after scrolling stops.
- [ ] AC-V15 · Projected labels and drawings are `aria-hidden`, and the chapter's text carries every fact they show: chapter 03's part labels → the numbered list (same numbers and names); chapter 05's front-elevation drawing → the specification table, which contains every number on the drawing (174.4, 183.2, 10°, Ø 92.0, Ø 84.0, 71.6, 33.0, and 80.7 / 91.0 / 101.2 / 111.5 with 50 / 100 / 150 / 200 ml). Checked in the accessibility tree at 1440 and 390, and by a unit test that compares the drawing's label list with the table rows.

## The signature (home, section 02)
- [ ] AC-S1 · Scrolling the 140svh track fills the glass from 0 to 150.0 ml monotonically; the readout matches the printed line the coffee reaches (50 / 100 / 150) within ± 1 ml at 1440 and 390.
- [ ] AC-S2 · Reverse scroll empties it; no jump when entering or leaving the track; the object is never covered by the header.
- [ ] AC-S3 · Reduced motion: no pin, `brew-150` still with its four labels, readout "150.0 ml", all four steps readable in flow.

## Accessibility
- [ ] AC-A1 · axe (via `verify`) shows 0 serious/critical issues on all four routes.
- [ ] AC-A2 · Full keyboard path on home: skip link → nav → turn buttons → Take it apart → Body radios → Handle radios → Register interest → How to brew → … → footer (the markup order of contracts/home.md § 01), with a visible focus ring everywhere.
- [ ] AC-A3 · Every control ≥ 44 × 44 px on phones; text contrast pairs as declared in tokens.json (`tokens check` 0 errors).
- [ ] AC-A4 · Register form: error announced and focused; success replaces the form and takes focus; no network request on submit.

## Performance budgets (TECHNICAL_SPEC.md § Performance budget)
- [ ] AC-P1 · Poster 1440 w AVIF ≤ 200 KB; fonts preloaded ≤ 110 KB; first-load JS ≤ 130 KB gzip.
- [ ] AC-P2 · `riser.glb` ≤ 1.0 MB; HDRI ≤ 150 KB; both fetched only after the gate allows 3D.
- [ ] AC-P3 · LCP ≤ 2.5 s, CLS ≤ 0.05 (Lighthouse mobile, production build).

## Art direction
- [ ] AC-AD · The 26 items of ART_DIRECTION.md § Checklist for the critic (rewritten 2026-11-16) pass on desktop and mobile renders.
