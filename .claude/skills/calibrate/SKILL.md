---
name: calibrate
description: Calibrate the visual critic with human judgement — the human scores a reviewed run on the rubric, disagreements become few-shot anchors in .design-engineering/evaluations/calibration/ that every future review reads. Use when the human disagrees with a scorecard.
argument-hint: <site> [runId]
---

# /calibrate $ARGUMENTS

Anthropic's finding: an evaluator becomes reliable when its prompt is tuned against cases where it diverged from a human.

1. Show the human the run's contact sheet, the folds and the critic's scores.
2. Ask for their score (0–10) and one sentence of reasoning per critic criterion they disagree with.
3. Write `.design-engineering/evaluations/calibration/<site>-<runId>.md` with:
   - the screenshot paths;
   - the critic's score vs the human's score, with both rationales;
   - the lesson, as a rule the critic can apply (e.g. "Uniform 3-card grids cap originality at 5 even when well-executed").
4. Keep the anchors short and concrete. The visual-critic reads every file in that folder before scoring.
