# Anthropic — "Harness design for long-running application development" (24 Mar 2026)

Source: https://www.anthropic.com/research/harness-design-long-running-apps
Read: 2026-11-08 via WebFetch. The extraction went through a summarising model, so treat paraphrases as approximate. Quoted phrases came back verbatim in the extraction.

## Architecture
- **Frontend experiment:** a GAN-inspired pair. A **generator** writes the HTML/CSS/JS, and an **evaluator** critiques the live page.
- **Full-stack harness:**
  - The **planner** expands a 1–4 sentence prompt into a product spec. It stays high-level, so spec errors don't cascade into implementation, and it uses the frontend-design skill to define a visual language.
  - The **generator** works feature by feature, self-checks at the end of each sprint, and uses git.
  - The **evaluator** uses Playwright MCP to click through the running app like a user.
- Agents communicate through **files**: contract proposals and responses.

## Frontend design: what worked
- **The problem:** left alone, Claude defaults to "safe, predictable" layouts and grades its own work too generously.
- **Four criteria:**
  - **Design quality:** colours, type, layout, imagery and details form a coherent whole with a distinct mood.
  - **Originality:** evidence of custom decisions vs. templates, library defaults, or "AI slop" such as purple gradients over white cards.
  - **Craft:** hierarchy, spacing, colour harmony, contrast. A competence check.
  - **Functionality:** users can understand the interface, find the primary actions and complete tasks.
- **Weights:** design quality and originality were weighted ABOVE craft and functionality, because the model already handles the latter two well. No numbers were published.
- **Calibration:** the evaluator got **few-shot examples with detailed score breakdowns**. This aligned it to the author's taste and reduced score drift.
- **Wording steers output:** a phrase like "museum quality" pushed designs toward a particular convergence.
- **Hard per-criterion thresholds:** falling below any one fails the round, and the generator gets detailed feedback.
- **Runs:** 5–15 iterations, up to ~4 h. Each generator turn makes a **strategic choice: refine the current direction or pivot** to a new aesthetic.
- **Results:**
  - Scores rose, then plateaued.
  - Progress was non-linear, and the author sometimes preferred a middle iteration.
  - Even iteration 1 beat the baseline.
  - Example: at iteration 10, a Dutch art-museum site pivoted to a spatial 3D gallery (a CSS-perspective floor and room-to-room navigation).

## Evaluators
- Out of the box, the evaluator spotted real issues and then "talked itself into" approving the work, and it tested superficially.
- **How it was fixed:** read the evaluator's logs, find where its judgement diverges from a human's, and edit the evaluator prompt. This took several rounds.
- Tuning a separate skeptic is far more tractable than making the generator self-critical. The evaluator still has a generous bias toward LLM output.
- **Sprint contracts:** the generator proposes what "done" means and how to verify it. The evaluator reviews the proposal and they iterate until they agree. One sprint had 27 testable criteria.
- **Remaining misses:** small layout issues, unintuitive interactions, and deeply nested features the evaluator never exercised.

## Long-running work
- **Resets vs. compaction:** context resets with handoff artifacts were needed for Sonnet 4.5's "context anxiety". Opus 4.5+ ran in one continuous session with automatic compaction.
- **v2 (Opus 4.6) simplified the harness:**
  - dropped sprints;
  - kept the planner (without it the generator under-scoped);
  - ran the evaluator once at the end.
  - Components were removed one at a time to find which were load-bearing.
- **The evaluator is conditional:** it's worth its cost when a task exceeds what the model does reliably solo.
- **Cost:** a solo run took 20 min / $9 vs. 6 h / $200 for the full harness (retro game maker). The DAW v2 run cost ~$125 over ~4 h.

## Design implications for DEOS
1. Separate the generator (design-engineer) from the evaluator (visual-critic). The critic never edits code.
2. Use four weighted subjective criteria: design quality and originality above craft and functionality, plus hard per-criterion floors that fail a round.
3. Calibrate the critic with few-shot anchors (scored examples with breakdowns). Maintain those anchors as the human disagrees with scores (the log-review loop).
4. The critic drives the live page itself (Playwright), not just static screenshots.
5. The generator decides "refine vs. pivot" each round, and the harness keeps every round's screenshots so a human can pick a middle iteration.
6. Use a sprint-contract equivalent: before building a section, the engineer writes testable acceptance criteria that QA agrees to.
7. Make every component removable and conditional: "find the simplest solution possible, and only increase complexity when needed."
8. Criteria wording steers aesthetics. Keep the rubric free of style words like "minimal" or "museum".
