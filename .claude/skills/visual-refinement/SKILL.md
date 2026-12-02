---
name: visual-refinement
description: Fix the prioritized findings of the latest design review (P0 → P1 → P2) without arbitrary redesign — preserve list respected, before/after diffs prove no collateral damage, then re-capture and re-review. Use after /design-review returns "refine".
argument-hint: <site>
---

# /visual-refinement $ARGUMENTS

Latest scorecard: !`ls -t sites/$ARGUMENTS/design/reports/scorecard-*.md 2>/dev/null | head -1 || true`

Delegate to the **design-engineer**. The specialists step in when a finding is in their domain: tokens go to the visual-designer, motion to the motion-designer, imagery to the asset-director.
1. Read the review JSON: findings, the `preserve` list, and the verdict.
2. If the verdict is **pivot**, stop. That decision goes back to the creative-director and the human.
3. Note the baseline runId. Fix the findings in severity order. When a finding asks for a better part (a generic section, a weak effect), go through `/ui-sources` rather than hand-rolling. If a fix needs a design decision the docs don't contain, ask the owning agent; don't improvise.
4. After each group of fixes:
   - `bin/deos capture <site>`;
   - `bin/deos diff <site> <baselineRun> <newRun> --target <section>`;
   - investigate any collateral change.
5. Run `bin/deos verify <site>`, then `/design-review` again. Report the score delta per criterion. If the score didn't move, say so; never claim an improvement the scorecard doesn't show.
