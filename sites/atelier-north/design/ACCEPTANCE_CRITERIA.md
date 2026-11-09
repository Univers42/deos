# atelier-north — Acceptance criteria (definition of done)
> Approved by the human, or under the recorded delegation. `bin/deos gate atelier-north ship` checks the machine-verifiable ones.

- [ ] `bin/deos verify atelier-north --build` is clean (all deterministic floors met) after the last UI change.
- [ ] The visual critic's review is valid (`bin/deos critique validate`). Art direction, originality and typography are each ≥ 6/10, and no P0 is open.
- [ ] Lighthouse mobile performance ≥ 0.85 on the production build (`bin/deos verify --perf`).
- [ ] All copy is real (fictional-brand content as specified); no `[PLACEHOLDER: …]` remains visible on any page.
- [ ] Human visual sign-off on desktop and mobile. **Open:** under delegation this becomes the critic's review plus the lead's review of the captures; the human signs off on return.
- [ ] **Project-specific criteria:**
  - [ ] The ART_DIRECTION critic checklist (12 rules) holds on the desktop and mobile folds.
  - [ ] The live sun study (2026-11-09) runs both ways with scroll with no console errors; the shadows stop moving within 1 s of scrolling stopping (0 draw calls). Under reduced motion it shows the morning/noon/dusk triptych and all three captions, with no content stuck hidden.
  - [ ] The sun readout and the light come from the same `sequenceSun(u)`: "sun 6.0° · E" at u = 0, "sun 33.9° · S" at noon, "sun 1.0° · W" at u = 1 (unit-tested, and still cross-checked against `seq-sun.json`); at noon the column shadows point due north.
  - [ ] 3D budget: the deferred 3D chunk plus `hald.json` ≤ 200 KB gzip; no long task over 50 ms while scrolling the sun study at 1440 (Performance trace).
  - [ ] Every image has a "Study —" caption, and the footer disclosure is present on every page.
  - [ ] The mobile menu opens, traps focus, closes on Escape and returns focus (`bin/deos interact`).
  - [ ] The contact form validates required fields, shows inline errors and shows the honest demo success state.
  - [ ] No `box-shadow` and no raw colours in the app source (design lint clean).
