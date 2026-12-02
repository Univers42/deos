# DEOS — Design Engineering OS

DEOS is a workspace that makes a coding agent work like a design engineer. It forces the order
discovery interview → references → art direction → UX architecture → design system → build → render and
measure → independent critic → scorecard, and it checks each step with a command instead of trusting the agent.

Claude Code is the first adapter (`.claude/`). The engine, the knowledge library and the rubric work for any
agent through [AGENTS.md](AGENTS.md).

## Quick start

Run from the repo root. Nothing here needs a dev server.

```
npm ci                                # pinned dependencies (package-lock.json)
npx playwright install chromium       # the browser DEOS renders with
bin/deos doctor                       # tiered environment check, exit 1 if a REQUIRED item fails
bin/deos new my-site                  # scaffolds sites/my-site/design/ (state.json, 13 templates, discovery.json)
bin/deos status                       # phase, approvals, gates, last verification, last score
bin/deos gate my-site discovery       # which checks still block the next phase
```

Then, in Claude Code, run the workflow skills in this order. Each one starts with its gate.

| Step | Skill | Gate to open it |
|---|---|---|
| 1 | `/new-site my-site` then `/discovery my-site` | none |
| 2 | `/design-research my-site` | `direction` |
| 3 | `/creative-direction my-site` | `direction` |
| 4 | `/ux-architecture my-site`, `/design-system my-site`, `/asset-production my-site` | `system` (for the first two) |
| 5 | `/build-website my-site` | `build` |
| 6 | `/design-review my-site`, `/visual-refinement my-site` (or `/design-loop`) | a fresh `bin/deos verify` |
| 7 | `/ship my-site` | `ship` |

The phase detail, owners and exit criteria are in [WORKFLOW.md](WORKFLOW.md). Without Claude Code, follow
[AGENTS.md](AGENTS.md) and call `bin/deos` directly; see [INSTALLATION.md](INSTALLATION.md).

## What it enforces

- **Gates.** `bin/deos gate <site> discovery|direction|system|build|ship` lists every failing check. Approvals are
  sha256-pinned, so editing an approved document voids its approval.
- **Looking at the render.** `bin/deos capture` and `bin/deos verify` render five viewports (1440, 1280, 768, 390,
  375 px wide), run deterministic checks, and write screenshots. A Stop hook blocks "done" when the UI changed
  since the last render.
- **No self-grading.** The `visual-critic` agent scores screenshots in its own context; `bin/deos score` combines
  its scores with measured ones into a 100-point scorecard with hard floors. See [QUALITY_STANDARDS.md](QUALITY_STANDARDS.md).
- **Tokens as the only source of raw values.** `design/tokens.json` (DTCG) builds `tokens.css` and a Tailwind v4
  `theme.css`. See [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).
- **SKIP is not PASS.** A check that could not run is reported as SKIP and lowers scorecard coverage.

## Repo map

| Path | What |
|---|---|
| `bin/deos` | CLI shim to `.design-engineering/scripts/deos.ts` (Node runs the TypeScript directly) |
| `bin/playwright-mcp` | Playwright MCP launcher pinned to the engine's Chromium |
| `.mcp.json` | MCP servers: playwright, figma, shadcn, magicui, affectui, 21st, context7, huggingface |
| `.claude/` | Claude adapter: `agents/` (9), `skills/` (18), `rules/` (8), `hooks/` (5 files), `settings.json` |
| `.design-engineering/scripts/` | the engine: `deos.ts`, `lib/`, `checks/`, `test/`, `fixtures/` |
| `.design-engineering/knowledge/` | 25 design-intelligence modules, loaded on demand ([INDEX](.design-engineering/knowledge/INDEX.md)) |
| `.design-engineering/recipes/` | tested motion, depth and 3D code ([INDEX](.design-engineering/recipes/INDEX.md)) |
| `.design-engineering/discovery/` | 256-question bank (`questionnaire.md`) and `protocol.json` |
| `.design-engineering/evaluations/` | `rubric.json` and calibration anchors |
| `.design-engineering/templates/` | project documents, contract, reference analysis, review example |
| `.design-engineering/research/` | the research notes behind the decisions |
| `sites/<site>/design/` | each site's source of truth; `sites/<site>/` is its app |

Documentation set:

| Document | Read it for |
|---|---|
| [INSTALLATION.md](INSTALLATION.md) | requirements by tier, MCP setup, non-Claude agents |
| [TOOLING_GUIDE.md](TOOLING_GUIDE.md) | every `bin/deos` command, hooks, MCPs, external tools |
| [WORKFLOW.md](WORKFLOW.md) | the pipeline, phase by phase |
| [AGENT_GUIDE.md](AGENT_GUIDE.md) | roles, write scopes, handoffs |
| [QUALITY_STANDARDS.md](QUALITY_STANDARDS.md) | scoring model, floors, what "done" means |
| [DESIGN_PLAYBOOK.md](DESIGN_PLAYBOOK.md) | the design method |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | tokens, contrast pairs, lint |
| [ARCHITECTURE.md](ARCHITECTURE.md) | why the harness is built this way |
| [RESEARCH_REPORT.md](RESEARCH_REPORT.md) | sources, tooling choices, limits |

## Demo site: `sites/atelier-north`

A fictional architecture studio, built as a Next.js 16 static export (`sites/atelier-north/next.config.ts`).
It carries the full design record: approved brief, art direction, sitemap, design system, five reference
analyses, DTCG tokens, Blender-rendered scenery (`design/assets/blender/`) and optimised images.

`bin/deos status` on this checkout reports:

```
atelier-north (next, http://localhost:3000)
  discovery: depth express, current stage complete
  gates: discovery ✓  direction ✓  system ✓  build ✓  ship ✗
  verification: never
  score: none
```

The ship gate is closed because no `bin/deos verify` and no critic review have been recorded yet. To run it,
build the site, serve it with `bin/deos serve atelier-north`, then `bin/deos verify atelier-north --build`.

## Limits

- Scores describe observable quality and never commercial value. Above 85 the scorecard asks for human sign-off.
- Bash writes bypass the Write/Edit hooks, so the critic and QA also get narrow tool lists.
- Third-party reference pages that sit behind bot protection cannot be captured; `bin/deos refs capture` reports
  them as not captured.
