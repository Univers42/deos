# verre — Acceptance criteria (definition of done)
> Approved by the human. `bin/deos gate verre ship` checks the machine-verifiable ones.
> Drafted by the ux-architect (played by claude, delegated by dlesieur, 2026-11-09). Each criterion names how it is checked. A check that could not run is SKIP, never PASS.

- [ ] `bin/deos verify verre --build` clean (all deterministic floors met) after the last UI change
- [ ] Visual critic review valid; art direction, originality, typography ≥ 6/10; no open P0
- [ ] Lighthouse mobile performance ≥ 0.85 on a production build
- [ ] All copy real (no placeholders) or explicitly signed off
- [ ] Human visual sign-off on desktop and mobile
- [ ] Project-specific criteria (below)

## A. Art direction (ART_DIRECTION, "Checklist for the critic"; checked on the 1440 and 390 folds)
- [ ] A1–A12: the twelve checklist rules hold on every page. In short:
  - Bodoni roman h1 (≥ 112 px at 1440, ≥ 52 px at 390, ≤ 3 lines);
  - hero text on the wall only, with the tall render on phones;
  - no resting shadows; one translucent surface;
  - one counter line per section;
  - `flame` only as the dot; italics only for wine and dish names;
  - the list runs 01 → 18 with its drops and tabular prices;
  - one sequence with a glass-by-glass readout;
  - "Render —" captions and the footer disclosure;
  - no card rows, no caps labels except the wordmark, no mono;
  - a `room` ground and ivory text (never `#000` or `#fff`);
  - section padding ≥ 112 px on desktop; body measure 56–68ch.
- [ ] A13: at most two image ratios on any page (16:10 and 2:3). The 390 px captures show the tall renders, not crops of the wide ones.

## B. Honesty (PROJECT_BRIEF; the lead's brief)
- [ ] B1: the disclosure appears verbatim in the footer of all five pages: "VERRE is a fictional wine bar, made to demonstrate DEOS. The list, prices and hours are a sample, nothing can be booked, and every image is a Blender render or a computed graphic." Check: `grep -c "VERRE is a fictional wine bar" site/**/*.html` gives 1 per page.
- [ ] B2: no reviews, press quotes, awards, ratings, stars or visitor counts anywhere. Check: `grep -riE "review|award|rated|★|stars|guests served|customers" site/**/*.html` finds nothing that makes such a claim.
- [ ] B3: the words "sample" (the list, the kitchen, the hours) and "Demonstration site: nothing is sent." (the form) are visible where PAGE_SPECIFICATIONS puts them.
- [ ] B4: the only `[PLACEHOLDER: …]` marks are:
  - the street address;
  - the phone number;
  - "Getting here";
  - the group bookings contact.

  Each is a visible `mark.placeholder`. Check: `grep -o "\[PLACEHOLDER: [^]]*\]" -r site | sort | uniq -c`. "All copy real" is satisfied by explicit sign-off on these four, which only the client can supply.
- [ ] B5: every number about glass, pours, light and colour matches `assets/facts.json` (the table in ASSET_PLAN, "Numbers the copy quotes"):
  - 206, 84, 63 mm (height, bowl, rim);
  - 25 and 37 mm (the 6 cl and 12 cl pours);
  - 460 ml (brim volume);
  - 71 mm (wine across a 12 cl glass);
  - 1 850 K and 2 700 K (candle, pendant);
  - 19 mm (the counter slab);
  - the readout percentages 93 / 79 / 68 / 64 / 37 / 8.

  No copy contradicts an image. The window shows silvered letters, and the counter renders show a glass slab over oak.

## C. Signature: Pale to dark (INTERACTIONS; CONTRACT home §03)
- [ ] C1: 60 frames. The desktop set is ≤ 6 MB, and its every-8th-frame first pass ≤ 1.2 MB. The phone set is ≤ 3 MB. Each poster is ≤ 200 KB. Check: `site/seq/flight/manifest.json` `sets.*.bytes`, and `ls -l` for the posters.
- [ ] C2: the readout names the glass nearest the camera. With u = scroll progress, e = ½ − ½ cos(π u) and x = −0.66 + 1.32 e, the glass is k = round((x + 0.60) ÷ 0.24), clamped to 0–5. Expected:
  - u = 0.05 → No. 01 · 93%;
  - u = 0.30 → No. 06 · 79%;
  - u = 0.45 → No. 08 · 68%;
  - u = 0.56 → No. 10 · 64%;
  - u = 0.70 → No. 13 · 37%;
  - u = 0.95 → No. 18 · 8%.

  Checked in the browser by setting the scroll position.
- [ ] C3: at 1440 the frames cover the whole stage, with no strip of stage background beside a frame, in the `--motion` capture. At 390 the 2:3 plate sits centred on `--color-surface-deep` as a framed picture (ASSET_PLAN, "Edge colour").
- [ ] C4: under `prefers-reduced-motion: reduce`, there is no pin, no canvas and no frame request (network log). The frame-30 still and all six captions with their readouts are visible in normal flow.
- [ ] C5: with JS off, the section shows the poster and the six captions. There is no blank stage.
- [ ] C6: the canvas is `aria-hidden="true"`; the captions are real HTML text; no console errors.

## D. Tonight status (SITEMAP, "Navigation model")
- [ ] D1: computed in `Europe/Paris` time from the sample hours (Tuesday to Saturday, 18:00–00:30). Expected strings at these Paris times:
  - Tuesday 17:00 → "Open tonight · 18:00–00:30";
  - Thursday 20:00 → "Open now · until 00:30";
  - Sunday 00:15, Saturday's session → "Open now · until 00:30";
  - Sunday 20:00 → "Closed tonight · back Tuesday 18:00";
  - Monday 23:00 → "Closed tonight · back Tuesday 18:00";
  - Wednesday 01:00 → "Open tonight · 18:00–00:30".

  Checked with the browser clock set to each time (Playwright `page.clock`).
- [ ] D2: the dot is always beside its word, and the line does not shift the layout when the script replaces the static text (CLS ≤ 0.05).

## E. Booking request (PAGE_SPECIFICATIONS § Visit 3–4; USER_FLOWS flow 2)
- [ ] E1: every field has a visible label, `autocomplete` where the spec gives one, and required marks in text.
- [ ] E2: submitting empty moves focus to the first invalid field. Each invalid field shows its "Error: …" message with `aria-invalid` and `aria-describedby`. A Sunday or Monday date gives "Error: we are closed on Sundays and Mondays. Choose Tuesday to Saturday."
- [ ] E3: a valid submit shows "Sending…" with `aria-busy` for ≤ 600 ms, then the success text with the name, which takes focus.
- [ ] E4: nothing leaves the browser. The network log shows no request on submit, and the form has no `action` to a third party.
- [ ] E5: the whole flow works with the keyboard alone, at 390 and 1440.

## F. Accessibility and semantics
- [ ] F1: one `h1` per page; no skipped levels; landmarks; a skip link as the first tab stop.
- [ ] F2: every interactive element has a visible `:focus-visible` style (`--color-focus`, 2 px). Primary controls are ≥ 44 px tall; others ≥ 24 px.
- [ ] F3: every informative image uses the alt text from `assets/licences.json`. Each `<img>` has `width` and `height`.
- [ ] F4: the 17 declared contrast pairs pass (`bin/deos tokens check verre`). Hero text on a render is measured on the capture, and its worst pixel is ≥ 4.5:1 (the scrim is used only if needed).
- [ ] F5: the menu sheet traps focus, closes on Escape, and returns focus to the toggle.

## G. Performance and build
- [ ] G1: the LCP element is the hero `<img>` (AVIF/WebP, ≤ 200 KB at the served width, `fetchpriority="high"`). LCP ≤ 2.5 s and CLS ≤ 0.05 in Lighthouse mobile.
- [ ] G2: JS on Home ≤ 30 KB gzip in total. No framework, no third-party request (fonts are self-hosted).
- [ ] G3: the design lint is clean, and only tokens are used (no raw colours or sizes in site CSS outside `styles/tokens.css`).
