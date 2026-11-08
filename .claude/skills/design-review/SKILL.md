---
name: design-review
description: Critically evaluate a site's rendered screenshots and live page against its art direction with the isolated, calibrated visual-critic — scores with screenshot evidence, prioritized findings, preserve list, refine/pivot verdict, then the 100-point scorecard. Use after every build or refinement round.
argument-hint: <site>
---

# /design-review $ARGUMENTS

Status: !`bin/deos status $ARGUMENTS 2>&1 | head -12 || true`

1. Make sure a **fresh** verification exists: `bin/deos verify <site>`. It must be newer than the last UI edit, and the status line above shows that. Add `--perf` against a production build when performance matters for this round.
2. Delegate to the **visual-critic** agent, in its own context. Give it only:
   - the site and the runId;
   - the paths to the run directory, the receipt, ART_DIRECTION.md, the concept tiles and the rubric.

   Don't summarise the engineer's opinion of the work. Isolation is the point.
3. The critic writes `design/reviews/review-<runId>.json`, validates it with `bin/deos critique validate`, and runs `bin/deos score <site>`.
4. Show the human `design/reports/scorecard-<runId>.md`: the scores, the delta from last round, floors, P0/P1 findings and the preserve list. Add the critic's verdict (refine / pivot / ship-candidate).
5. A high score is not a sign-off. Above 85 the scorecard itself asks for human visual judgement.
