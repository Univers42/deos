---
paths:
  - "sites/*/design/reviews/**"
  - ".design-engineering/evaluations/**"
---
# Rules for reviews and evaluation (DEOS)

- Only the **visual-critic** writes reviews, and only about a run it has LOOKED at. Shots are referenced relative to the run directory.
- A review must pass `bin/deos critique validate <site> <file>` before scoring. The validator requires:
  - evidence for every score;
  - a ceiling for scores ≥ 8;
  - findings behind scores ≤ 4;
  - no score above 6 on a criterion with a P0;
  - ≥ 3 findings;
  - a preserve list;
  - every flagged template tell addressed.
- **Scores describe observable quality, never commercial value.** Never write "10K quality" or claim a site is premium because a number is high.
- Calibration anchors in `evaluations/calibration/` come from human disagreement (see /calibrate). Don't write them from the critic's own opinion.
