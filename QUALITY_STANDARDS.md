# Quality standards

How DEOS scores a site, what fails a round regardless of score, and what "done" means. Everything here is read from
`.design-engineering/evaluations/rubric.json`, `scripts/lib/score.ts` and `scripts/lib/findings.ts`. If you change
a weight or a floor there, change it here.

Scores describe observable quality, never commercial value. `rubric.json` says: "A score cannot certify a site as
premium; human visual judgement is required above 85."

## The 100 points

Two sources. **Critic** criteria are scored 0-10 by the `visual-critic` from screenshots and the live page, then
weighted: `points = weight × score / 10`. **Deterministic** criteria are computed by `bin/deos score` from
measurements: `points` runs from 0 to `weight`.

| Category | Points | Criterion id | Weight | Source | Floor |
|---|---|---|---|---|---|
| Visual quality | 35 | `art_direction` | 8 | critic | 6 |
| | | `originality` | 7 | critic | 6 |
| | | `typography` | 6 | critic | 6 |
| | | `composition` | 7 | critic | 5 |
| | | `color_light` | 4 | critic | none |
| | | `imagery` | 3 | critic | none |
| UX and usability | 25 | `message_ia` | 7 | critic | none |
| | | `readability` | 4 | deterministic | none |
| | | `interaction` | 6 | critic | none |
| | | `responsive` | 5 | deterministic | none |
| | | `conversion` | 3 | critic | none |
| Engineering quality | 20 | `semantics` | 4 | deterministic | none |
| | | `token_adherence` | 5 | deterministic | none |
| | | `runtime_health` | 5 | deterministic | 3 (on the 0-10 scale) |
| | | `build_quality` | 6 | deterministic | none |
| Accessibility | 10 | `accessibility` | 10 | deterministic | none |
| Performance | 10 | `performance` | 10 | deterministic | none |

Critic criteria carry 51 points (the six visual criteria, 35, plus `message_ia` 7, `interaction` 6 and `conversion` 3);
deterministic criteria carry 49. Floors may be overridden per
site through `floors` in `design/state.json` (`score.ts` reads `a.floors?.[id] ?? c.floor`).

Rubric wording avoids style words on purpose (`rubric.json`: criteria wording steers aesthetics).

### Bands

Applied only when every criterion is scored and no floor failed.

| Total at least | Band |
|---|---|
| 93 | Exceptional candidate — requires human sign-off |
| 85 | Excellent — human review recommended |
| 75 | Strong |
| 60 | Competent — not yet premium |
| 0 | Not shippable |

Otherwise the band is `Incomplete — N% of criteria scored` (coverage under 100%) or `Fails floors — not shippable`.

### Coverage and SKIP

A criterion with no data is SKIP, contributes no points, and lowers `coverage` (scored weight / 100). The total is
the sum over scored criteria only, and `projected` shows the total scaled to the scored weight. The ship gate
requires coverage of exactly 1.

| SKIP when | Run |
|---|---|
| any critic criterion has no review | `/design-review`, then `bin/deos score` |
| `performance`: no Lighthouse result | `bin/deos verify <site> --perf` (or `bin/deos perf`) |
| `build_quality`: build and lint both skipped | `bin/deos verify <site> --build` |
| `token_adherence`: no `tokens.json`, or no census data | `bin/deos tokens …`; run capture with audit |

`score` also reuses a `perf-*.json` report if it is no more than one hour older than the run's manifest.

## Hard floors

Any floor failure fails the round whatever the total, and `bin/deos score` exits 2.

**Deterministic floors** (`deterministicFloors()` in `findings.ts`; these also set `verify`'s exit code):

| Floor message | Triggered by finding |
|---|---|
| page blocked by bot protection — capture is not evidence | `page-blocked` |
| console errors present | `console-errors` or `interaction-errors` |
| uncaught page errors | `page-errors` |
| horizontal overflow | `horizontal-overflow` |
| content stuck hidden | `hidden-content` |
| critical/serious axe violations | any `axe:*` finding with severity blocker |
| mobile navigation broken | `mobile-nav-broken` |

**Criterion floors** (from `rubric.json`): `art_direction` ≥ 6, `originality` ≥ 6, `typography` ≥ 6, `composition` ≥ 5,
and `runtime_health` ≥ 3 on its 0-10 scale. A failure reads, for example, `originality 5 < floor 6`.

`rubric.json` `hardFloors.deterministic` lists five items (console errors, page errors, horizontal overflow, content
stuck hidden, critical or serious axe). The code adds `page-blocked` and `mobile-nav-broken`; the code is what runs.

## Deterministic findings

`deriveFindings()` makes one finding per check id across viewports, so a repeat never stacks ("max per criterion").
Severity is `blocker`, `major`, `minor` or `advisory`. axe impact maps critical and serious to blocker, moderate to
major, minor to minor.

| Criterion | Finding ids (severity) |
|---|---|
| `runtime_health` | `page-blocked` (blocker), `console-errors` (blocker), `page-errors` (blocker), `hidden-content` (blocker), `interaction-errors` (blocker), `failed-requests`, `http-errors`, `placeholder-text`, `placeholder-images`, `broken-images`, `broken-links` (major) |
| `responsive` | `horizontal-overflow` (blocker), `mobile-nav-broken` (blocker), `tap-targets`, `sticky-obstruction` (major) |
| `readability` | `clipped-text`, `upscaled-images` (major), `long-lines` (minor), `short-lines` (advisory) |
| `semantics` | `missing-title`, `missing-lang`, `missing-viewport-meta`, `main-landmark`, `fake-controls` (major); `missing-description`, `h1-count`, `heading-skips`, `favicon-missing` (minor) |
| `accessibility` | `axe:<rule>` (by impact), `missing-alt`, `focus-invisible`, `focus-hidden-element`, `reduced-motion` (major); `mobile-nav-escape` (minor) |
| `token_adherence` | `off-token-colors` (major above 10% of colour uses, minor above 3%), `off-token-radii` (minor) |
| `performance` | `load-timeout` (major), `cls` (major, CLS above 0.1), `oversized-images`, `image-dimensions` (minor) |
| `originality` | `tell:<id>` (advisory) |
| `message_ia` | `broken-anchors` (minor) |
| `interaction` | `form-validation` (major) |

Template tells (`checks/inpage.ts`): `default-typography`, `default-display-font`, `uniform-radius`,
`indigo-violet-gradient`, `pure-black-text`, `weak-scale-contrast`, `centered-everything`, `eyebrow-labels`,
`emoji-icons`, `color-noise`, `repetitive-grid`. They are signals for the critic, not verdicts: the review must mark
each one present in the receipt as `intentional` or `defect`.

### How each deterministic criterion is scored (`deterministicScore`)

| Criterion | Starts at | Deductions |
|---|---|---|
| `readability` (4) | 4 | `axe:color-contrast` -2, `clipped-text` -1, `long-lines` -0.5, `upscaled-images` -0.5, mobile body text under 15.5 px -1 |
| `responsive` (5) | 5 | `horizontal-overflow` -3, `tap-targets` -1.5, `sticky-obstruction` -1, `mobile-nav-broken` -3 |
| `semantics` (4) | 4 | `main-landmark` -1, `missing-lang` -1, `missing-title` -1, `missing-viewport-meta` -1, `fake-controls` -1, `h1-count` -0.5, `heading-skips` -0.5, `missing-description` -0.25 |
| `token_adherence` (5) | 5 × (1 - worst off-token colour ratio / 0.25), floor 0 | more than 14 distinct font sizes on desktop -1, `off-token-radii` -0.5 |
| `runtime_health` (5) | 5 | `console-errors` -3, `page-errors` -3, `interaction-errors` -2, `hidden-content` -2, `placeholder-text` -2, `placeholder-images` -2, `failed-requests` -1, `http-errors` -1, `broken-images` -1, `broken-links` -1 |
| `build_quality` (6) | 0 | +4 build passes, +2 lint passes, scaled to the weight |
| `accessibility` (10) | 10 | per axe rule: critical -4, serious -2.5, moderate -1, minor -0.5 (the axe total is capped at the weight); `focus-invisible` -2, `focus-hidden-element` -1, `reduced-motion` -1.5, `missing-alt` -1 |
| `performance` (10) | none | `10 × (0.6 × mobile + 0.4 × desktop)` Lighthouse performance score (0-1); one mode alone is used as is |

Every result is clamped to 0..weight.

## Critic review validation

`bin/deos critique validate <site> <review.json>` (and `bin/deos score`, before scoring) reject a review unless:

- it has a score for every critic criterion, 0-10 in steps of 0.5;
- each score has at least one evidence entry whose `shot` exists in the run folder and whose `observation` is at
  least 15 characters;
- scores of 8 or more state a `ceiling` of at least 15 characters;
- scores of 4 or less are backed by at least one finding on that criterion;
- a criterion with a P0 finding does not score above 6;
- there are at least 3 findings, each with severity P0-P3, a known criterion, `title`, `observed`, `expected`,
  `recommendation` of at least 8 characters, and evidence;
- `preserve` is non-empty;
- `verdict` is `refine`, `pivot` or `ship-candidate`, and `ship-candidate` has no P0;
- every template tell recorded in the verify receipt appears in `templateTells`.

The shape is in `.design-engineering/templates/review.example.json`. Calibration anchors the critic reads first are in
`.design-engineering/evaluations/calibration/README.md` (seven seed anchors, for example: uniform card grids cap
originality at 5; a gradient blob standing in for imagery caps imagery at 3; fade-up-only motion caps interaction at 5;
a mobile layout that is only the desktop layout stacked caps composition at 6). They are the author's starting
calibration and are meant to be replaced by real human judgements through `/calibrate`.

## What "done" means

From `AGENTS.md` (non-negotiable 7): **`npm test` is green and the site's gates pass, with the output shown.**

| Claim | Evidence required |
|---|---|
| Engine or hook change is done | `npm test` output, green. Every new check needs a planted defect in `scripts/fixtures/defects/` and an assertion that it fires (`.claude/rules/engine.md`). |
| A UI change looks right | a render you looked at (`bin/deos capture`), not a claim |
| A site is ready to ship | `bin/deos gate <site> ship` OPEN, a scorecard at 100% coverage with no floor failure, and the human's sign-off |
| A phase is complete | `bin/deos gate <site> <phase>` OPEN |

SKIP is not PASS. A check that could not run (browser missing, Lighthouse not run, build script absent, dev server
down) is reported as SKIP with the reason, lowers coverage, and never counts toward a score or a gate.

Not covered by anything: whether the design is good for the client. The scorecard measures what is observable on the
render; above 85 it asks for a human.

## What goes wrong

| Symptom | Cause | Fix |
|---|---|---|
| `review … is invalid — fix it before scoring` | the review failed validation | read the listed errors; common: thin observation, missing ceiling, evidence shot path not relative to the run |
| `Incomplete — 87% of criteria scored` | performance or build criteria SKIP | `verify --perf --build` |
| `Fails floors — not shippable` with a good total | a floor failed (see lists above) | fix the named floor; total does not matter |
| `page-blocked` | the capture shows a challenge page | the capture is not evidence; use another source or capture manually |
| `hidden-content` on a scroll-driven page | text never became visible during the scroll-through | make the text visible at some scroll position, or fix the reveal. Text shown for less than 0.7 viewport of scroll still counts as stuck. |
