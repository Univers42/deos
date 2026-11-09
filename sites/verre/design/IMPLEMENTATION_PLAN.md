# verre — Implementation plan
> Owner: design-engineer · One contract per section in `contracts/`, built and rendered one at a time.
> Seeded by the design team (claude, delegated by dlesieur, 2026-11-09). Order: the shell first, then Home top to bottom, then List, Visit, Story and 404. The signature (Home 03) became live 3D on 2026-11-09 (dlesieur); it was built last, after the rest of the site and the first-capture fixes.

| # | Section | Contract | Status | Last capture |
|---|---|---|---|---|
| 1 | Shell: tokens link, fonts, header, status, menu sheet, footer, skip link | `contracts/home.md` §00 | built | `20261109-123804Z-verify` |
| 2 | Home 01 Hero | `contracts/home.md` §01 | built | `20261109-123804Z-verify` |
| 3 | Home 02 Tonight | `contracts/home.md` §02 | built | `20261109-123804Z-verify` |
| 4 | Home 04 List teaser | `contracts/home.md` §04 | built | `20261109-123804Z-verify` |
| 5 | Home 05 Kitchen | `contracts/home.md` §05 | built | `20261109-123804Z-verify` |
| 6 | Home 06 The room | `contracts/home.md` §06 | built (window-wide on phones: window-tall not delivered) | `20261109-123804Z-verify` |
| 7 | Home 07 Closing + bottom booking bar | `contracts/home.md` §07, §00 | built | `20261109-123804Z-verify` |
| 8 | Home 03 Signature: Pale to dark, live 3D (`motion/flight.js` gate, `motion/flight-3d.js`, `vendor/three*`, `data/flight-scene.json`) | `contracts/home.md` §03 | built. Still layout in the engine's captures (SwiftShader is gated out); live checked on the GPU with scratch captures | `20261109-123804Z-verify` (still) |
| 9 | The list 01–06 | `contracts/list.md` | built | `20261109-123804Z-verify` |
| 10 | Visit 01–05 (form and states) | `contracts/visit.md` | built (01 and 02 merged, see below) | `20261109-123804Z-verify` |
| 11 | Story 01–06 | `contracts/story.md` | built (hero deviation, see below) | `20261109-123804Z-verify` |
| 12 | 404 | `contracts/404.md` | built | /tmp capture only (verify does not visit it) |

## Gates the site runs itself
- `cd site && npm test`: 7 tests, every computed or quoted figure against its source (`tests/computed.test.mjs`).
- `cd site && npm run lint`: `scripts/check.mjs`, also run by `bin/deos verify verre --build`.

## Deviations from the record, and why
- **[open] Story 01 hero:** the h1 and deck sit below the full-bleed `window-wide` image at every width, not over its facade. Measured in Chromium at the 121 px display size: "glazier" alone is 359 px, so the two lines need 642 px, and the facade leaves about 300 px. A columns 1–6 / 7–12 split was offered to the lead; no ruling yet.
- **[confirmed] Visit 01 + 02 merged** into one section, so the hours and the address land in the first fold, still with one counter line per section.
- **[confirmed] `window-tall` was not delivered.** `window-wide` stands in on Home 06 (phones), Visit (a 16:10 figure, not 2:3) and Story (phones), where the image sits below the header (`.portal__media` margin) until the tall crop exists.
- **[confirmed] `counter-edge` was not delivered.** Story 3 uses the `counter-wide` fallback the asset plan names.
- **[confirmed] `theme.css` is not linked:** it is a Tailwind `@theme` block, which browsers ignore; `tokens.css` carries the same properties.
- **[confirmed] Wordmark** at `--text-lead` (20–23.4 px), against the spec's 20–22 px: no token matches 22 px exactly.
- **[confirmed] og:image** is `/img/counter-wide-1080.webp`, a relative URL (there is no 1200 px variant, and no production origin).
- **[open] The kitchen's "Not drinking" h3** is roman, not italic: DESIGN_SYSTEM (italic for names) and the ART_DIRECTION checklist (roman for headings) disagree. Roman follows the checklist.
- **[confirmed]** ***Verre*** in Story's sign is a synthesized italic of Commissioner: there is no Commissioner italic file.
- **[confirmed] The status short label** on phones is "Open" / "Closed".
- **[confirmed] Signature, live:** the wine in the middle of the flight reads lighter than in frame 30 (TECHNICAL_SPEC "Constraints"). Software WebGL gets the still.
- **[open] Home 01 on a portrait tablet** (768×1024, DPR 2; verify MAJOR `upscaled-images`): `counter-wide`, cover-fitted to 100svh as the contract says, needs 3277 px and the largest variant is 1920. The crop also cuts the glass at the right edge. `counter-tall` would fit (1440 ≥ 0.9 × 1536), but glass 01 sits lower left in it, under the ≥ 768 copy block. This needs an art-direction ruling (a portrait layout, or a larger or 3:4 asset), so the contract stands as written.
- **[open] ACCEPTANCE_CRITERIA C1 and C3 still describe frames** (60 frames, a manifest, frames covering the stage). They need restating for the live scene by their owner; this plan does not edit them.
