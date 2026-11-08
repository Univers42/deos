---
name: design-loop
description: Autonomous generator–evaluator loop for a site (Anthropic harness pattern) — repeat verify → isolated critic review → refine (or pivot) until all floors are met and the score plateaus, max N rounds, keeping every round's screenshots so the human can pick a middle iteration.
argument-hint: <site> [max-rounds=5]
---

# /design-loop $ARGUMENTS

For each round r = 1…N (default 5):
1. Run `bin/deos verify <site>`, fix the deterministic blockers, then verify again.
2. Run `/design-review` with the isolated visual-critic and get a scorecard.
3. Decide, and write the decision into `design/reports/loop.md`:
   - **Stop** when all floors are met AND (the score rose by < 2 points over the last two rounds OR the verdict is ship-candidate).
   - **Pivot** when the critic says the direction fails. Go back to the creative-director with the concept tiles. This is the human's call, unless delegated.
   - **Refine** otherwise: run `/visual-refinement` on the P0 and P1 findings.
4. Checkpoint each round: `bin/deos checkpoint <site> "loop round r: <score>"`.

Keep every run directory. Progress is often non-linear, so the final report lists each round's score and contact sheet and lets the human prefer an earlier round. Never declare the site "premium" or "10K quality" from a number.
