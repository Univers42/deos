# DEOS — operating manual for any coding agent

This repository is **DEOS (Design Engineering OS)**, a workspace that turns a coding agent into a disciplined design engineer. Several websites live in `sites/<site>/`. Each one has its design record in `sites/<site>/design/` and its own app.

## Non-negotiables
1. **Discovery before design, design before code.** The order is:
   - the interview: `deos discovery`, a 256-question bank in 6 stages;
   - references;
   - art direction;
   - UX architecture;
   - the design system;
   - the build, section by section.

   `bin/deos gate <site> <phase>` tells you whether a phase may start. Never work around a blocked gate.
2. **Look at what you build.** After any UI change, run `bin/deos capture <site>` (quick) or `bin/deos verify <site>` (full) and inspect the screenshots. Never claim visual quality without having looked at a render.
3. **The builder never grades itself.** A separate reviewer scores screenshots against `.design-engineering/evaluations/rubric.json`, with evidence, and `bin/deos score` computes the 100-point scorecard. Scores describe observable quality, never commercial value.
4. **Tokens are the only source of raw values.** `design/tokens.json` (DTCG) feeds `bin/deos tokens build`.
5. **Real content and real assets.** No lorem, no placeholder images, no invented testimonials or numbers; unknowns use `[PLACEHOLDER: …]`. Imagery follows the asset plan: photography, licensed stock, Blender renders or token-bound generative scenery.
6. **Preserve what works.** Refinements fix prioritised findings, respect the review's `preserve` list, and prove there's no collateral damage with `bin/deos diff`.
7. **Evidence or UNKNOWN.** A check that could not run is SKIP, never PASS. "Done" means `npm test` is green and the site's gates pass, with the output shown.

## The engine (`bin/deos`, agent-agnostic)
Run `bin/deos help` for every command. The core loop:

```
bin/deos doctor                       # environment, by tier, with fixes
bin/deos new <site>                   # scaffold design/ with the 12 source-of-truth docs
bin/deos discovery next|record|confirm <site>
bin/deos refs capture <url> --name <slug> --site <site>
bin/deos approve <site> <DOC.md> --by <human>
bin/deos tokens check|build <site>
bin/deos gate <site> discovery|direction|system|build|ship
bin/deos capture <site> [--motion]    # 5 viewports: folds, sections, contact sheet, measurements
bin/deos verify <site> [--build] [--perf]
bin/deos critique validate <site> <review.json> && bin/deos score <site>
bin/deos diff <site> <runA> <runB> --target <section>
bin/deos frames render|encode|extract …   ·   bin/deos images optimize …
```

## Where things are
| Path | What |
|---|---|
| `.design-engineering/knowledge/INDEX.md` | design-intelligence library (load on demand) |
| `.design-engineering/recipes/INDEX.md` | tested motion/3D/scenery code recipes |
| `.design-engineering/discovery/` | questionnaire + interview protocol |
| `.design-engineering/evaluations/` | rubric, calibration anchors |
| `.design-engineering/templates/` | project docs, contract, reference analysis, review example |
| `AGENT_GUIDE.md` | roles, ownership, handoffs (map them to your agent system) |
| `WORKFLOW.md` | the end-to-end pipeline |
| `QUALITY_STANDARDS.md` | the scoring model and floors |

## Roles (from AGENT_GUIDE.md)
**Creative Director → UX Architect → Design Engineer → Visual Critic → QA Engineer**, with four specialists: visual designer (tokens), motion designer, asset director and performance engineer. If your agent runtime has no subagents, play the roles sequentially. Always switch to the reviewer role in a fresh context, without your builder notes.
