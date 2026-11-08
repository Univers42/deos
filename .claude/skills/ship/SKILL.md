---
name: ship
description: Final production-readiness check for a site — production build, full browser verification at 5 viewports, Lighthouse, accessibility, critic review on the final run, acceptance criteria, human sign-off. Refuses to pass without fresh browser verification (deos ship gate).
argument-hint: <site>
---

# /ship $ARGUMENTS

1. Make a production build: `cd sites/<site> && npm run build && npm start` (in the background). Point `appUrl` at it.
2. `bin/deos verify <site> --build --perf`. This runs the build and lint, five viewports, interaction checks and Lighthouse on mobile and desktop.
3. Run `/design-review` on that exact run. The critic must score the final build, not an earlier one.
4. Ship gate: `bin/deos gate <site> ship`. Every check must PASS:
   - fresh verification after the last edit;
   - clean floors;
   - a scorecard with complete coverage;
   - floors met;
   - ACCEPTANCE_CRITERIA.md approved.
5. Present the final scorecard and ask the human for visual sign-off on desktop and mobile. Their judgement is the last gate.
6. `bin/deos checkpoint <site> "ship: <score>"`. Never push or deploy without an explicit request.
