# Agent guide

Roles, ownership, write scopes and handoffs. Agent definitions are `.claude/agents/<name>.md`; the enforced scopes are
in `.design-engineering/scripts/lib/scopes.ts` and applied by `.claude/hooks/guard.ts`. Where this page and those
files disagree, the files win.

## Principles

1. **One owner per document.** Others propose changes to the owner. Hooks enforce this for Claude Code.
2. **The builder never grades itself.** The design-engineer implements; the visual-critic scores; the QA engineer
   tests. None of them writes the others' output.
3. **The critic runs in a fresh context and receives paths, not opinions.** `/design-review` hands it the site, the
   run id, and the paths to the run folder, receipt, `ART_DIRECTION.md`, concept tiles and rubric. It does not get the
   engineer's view of the work (`.claude/skills/design-review/SKILL.md`, `CLAUDE.md`).
4. **Unknown is not invented.** Unknown business facts become `[PLACEHOLDER: …]` and an open question.
5. **A check that could not run is SKIP.** Agents report it as such.

## Roles

The core pipeline is creative-director, ux-architect, design-engineer, visual-critic, qa-engineer. Four specialists
join when needed.

| Agent | Model in frontmatter | Owns | Must not |
|---|---|---|---|
| `creative-director` | opus | `BRAND_DIRECTION.md`, `ART_DIRECTION.md`, `design/references/*.md`, `design/concepts/` | write app code; touch `tokens.json`, reviews, reports |
| `ux-architect` | none (inherits) | `PROJECT_BRIEF.md`, `USER_PERSONAS.md`, `SITEMAP.md`, `USER_FLOWS.md`, `PAGE_SPECIFICATIONS.md`, `discovery.json` | write app code; decide visual style |
| `visual-designer` | none | `tokens.json`, `DESIGN_SYSTEM.md`, `concepts/specimen.html` | edit page sections |
| `motion-designer` | none | `INTERACTIONS.md`, motion code (`motion/` folder) | change `tokens.json`; more than one signature moment per page |
| `asset-director` | none | `ASSET_PLAN.md`, `design/assets/` incl. `licences.json`, `public/` media | edit app sections |
| `design-engineer` | none | app code, `TECHNICAL_SPEC.md`, `IMPLEMENTATION_PLAN.md`, `contracts/` | edit design documents or tokens; certify its own work |
| `visual-critic` | opus | `design/reviews/review-<runId>.json` | edit anything else |
| `qa-engineer` | none | `design/reports/qa-<runId>.md` | edit anything else; fix code |
| `performance-engineer` | none | `design/reports/perf-*.json`, performance fixes once delegated | change the design; remove the signature moment to win points |

Tool lists (frontmatter `tools:`):

- `visual-critic`: Read, Glob, Grep, Bash, Write, and Playwright MCP navigate, screenshot, resize, hover, click,
  press_key, snapshot, wait_for, evaluate. No Edit.
- `qa-engineer`: Read, Glob, Grep, Bash, Write, and the Playwright MCP tools above plus type, fill_form, console
  messages and network requests. No Edit.
- `design-engineer`: no `tools` line, so it inherits the session's tools.
- The others: Read, Write, Edit, Glob, Grep, Bash, with WebSearch and WebFetch for creative-director,
  ux-architect and asset-director; the ux-architect also has AskUserQuestion.

## Write scopes (enforced)

`checkScope()` takes the agent's `agent_type` from the hook input, normalises it (the part after the last `:`), and
tests the file's repo-relative path (`sites/<site>/…`) against `allow` and `deny` regular expressions. A role without
an entry in `SCOPES`, and any call with no `agent_type` (the main session, a human), is unrestricted.

| Role | Allowed | Denied inside the allowed set |
|---|---|---|
| `creative-director` | `sites/<s>/design/**`, `.design-engineering/references/**` | `design/tokens.json`, `design/reviews/`, `design/reports/` |
| `ux-architect` | `sites/<s>/design/**` | `tokens.json`, `reviews/`, `reports/`, `ART_DIRECTION.md`, `BRAND_DIRECTION.md`, `DESIGN_SYSTEM.md` |
| `visual-designer` | `sites/<s>/design/**` | `design/reviews/`, `design/reports/` |
| `motion-designer` | everything in `sites/<s>/` outside `design/`, plus `design/INTERACTIONS.md` | `design/tokens.json` |
| `asset-director` | `design/assets/`, `design/ASSET_PLAN.md`, `design/concepts/`, `public/`, `src/assets/` | none |
| `design-engineer` | everything in `sites/<s>/` outside `design/`, plus `design/TECHNICAL_SPEC.md`, `design/IMPLEMENTATION_PLAN.md`, `design/contracts/` | none |
| `performance-engineer` | everything in `sites/<s>/` outside `design/`, plus `design/reports/perf-*` | none |
| `visual-critic` | `design/reviews/**` | none |
| `qa-engineer` | `design/reports/qa-*` | none |

Consequences worth knowing:

- A scoped role cannot write anywhere outside its allow list, including repo-root files and
  `.design-engineering/**` (only the creative-director may write `.design-engineering/references/`). A denial reads
  `[DEOS write scope] <role> may not write <path> — it <reason>. Hand this change to the owning agent`.
- `motion-designer` can edit all app code in the site, not only a `motion/` folder; the agent file asks for
  `motion/`, the hook does not enforce it.
- The `ux-architect` deny list does not name `INTERACTIONS.md`, `ACCEPTANCE_CRITERIA.md`, `TECHNICAL_SPEC.md` or
  `ASSET_PLAN.md`, so it may write them. `/design-system` has it draft `ACCEPTANCE_CRITERIA.md`.
- The `PreToolUse` matcher covers Write, Edit, MultiEdit and NotebookEdit. **Bash is not covered.** Any agent with
  Bash can write anywhere, which is why the critic and QA have narrow tool lists and why artifacts should be written
  through `bin/deos`.
- Tests for these rules: `.design-engineering/scripts/test/hooks.test.ts` (critic cannot write app code and can write
  reviews; design-engineer cannot edit tokens or approved docs; the build gate blocks app code).
- `enforce.writeScopes` in `state.json` is not read by any hook, so scopes have no per-site off switch.

The build gate is separate from scopes: while `bin/deos gate <site> build` is blocked, `guard.ts` denies writes to
app source for every agent, including an unscoped main session.

## Handoffs

| From | To | Artifact | Proof the next agent checks |
|---|---|---|---|
| ux-architect | creative-director | confirmed stages 1-3, brief, personas | `bin/deos gate <site> direction` |
| creative-director | ux-architect, visual-designer | `ART_DIRECTION.md`, `BRAND_DIRECTION.md` | `bin/deos approve … --by <name>` recorded; `gate system` |
| creative-director | asset-director | asset strategy | `ASSET_PLAN.md` |
| ux-architect | design-engineer | `SITEMAP.md`, `PAGE_SPECIFICATIONS.md` (real copy) | approved |
| visual-designer | design-engineer | `tokens.json`, `build/tokens.css`, `theme.css`, `DESIGN_SYSTEM.md` | `tokens check` 0 errors; approved |
| motion-designer | design-engineer | `INTERACTIONS.md`, recipe choices | `INTERACTIONS.md` exists (build gate) |
| design-engineer | visual-critic | a fresh `bin/deos verify` run and its receipt | status says verification is fresh |
| visual-critic | design-engineer | `review-<runId>.json` with findings and `preserve` | `bin/deos critique validate` passed; `bin/deos score` |
| design-engineer | qa-engineer | a build to test | `bin/deos verify <site> --build` |
| qa-engineer | design-engineer | `qa-<runId>.md` with steps, expected, actual, evidence | defects only; fixes re-checked by QA |
| any | visual-designer | a missing token value | tokens are the only source of raw values |

A hand-off to the human happens at approvals (`bin/deos approve … --by <name>`, `discovery approve-assumptions`) and
at ship sign-off. When running unattended under a delegation, record the approver as
`"<agent> (delegated by <human>)"` and say so; the atelier-north `state.json` uses this form.

## The critic's contract

- Judges only what is visible: screenshots from the run and the live page. It does not read code.
- Reads every calibration anchor in `.design-engineering/evaluations/calibration/*.md` before scoring.
- Scores each critic criterion 0-10 in steps of 0.5 with evidence (`shot` path relative to the run folder, `region`,
  an observation of at least 15 characters). Scores of 8 or more state a ceiling; scores of 4 or less are backed by a
  finding; a criterion with a P0 cannot exceed 6.
- Writes at least 3 findings (P0-P3), a `preserve` list, an `intentional` or `defect` verdict for every template tell
  in the receipt, and a verdict: `refine`, `pivot`, or `ship-candidate` (not allowed with an open P0).
- A `SubagentStop` hook blocks the critic from finishing unless a review was validated within the last 3 hours.
- Wording: scores describe observable quality, never commercial value ([QUALITY_STANDARDS.md](QUALITY_STANDARDS.md)).

## Mapping roles to a runtime without subagents

If the agent runtime has no subagents (AGENTS.md says the same), play the roles one after another and keep the
separation by procedure, because no hook will enforce it:

1. Work through the phases in the order of [WORKFLOW.md](WORKFLOW.md), switching role per phase. Before switching,
   re-read that role's file in `.claude/agents/` and edit only what it owns. Treat the scope table above as your own
   rule.
2. Use the engine as the referee: `bin/deos gate <site> <phase>` before starting a phase, `bin/deos status <site>` to
   see stale approvals, `bin/deos lint <file…>` after edits, and `bin/deos verify` after UI changes.
3. **Switch to the reviewer role in a fresh context** (a new session or a cleared conversation), without builder notes.
   Give it only the site name, the run id and the paths listed above. Have it write only the review file.
4. Do not let the reviewer edit anything. If it finds a defect, the next builder session reads the review file and
   fixes it.
5. Humans approve with `bin/deos approve`; an agent that approves its own documents must record the delegation in
   `--by`.

Without the hooks you lose: write-scope denial, the build gate on writes, the stale-render Stop block, and the
critic's SubagentStop check. You keep: the gates (`bin/deos gate`), approval hashes, `critique validate` (evidence
rules), `score` (floors) and `lint`.

## 3D and scroll-driven scenes

Before building any WebGL scene, read `docs/IMMERSIVE_3D_PLAYBOOK.md`. Check first whether the machine has a graphics
card (`ls /dev/dri`); if not, the browser draws on the processor and long Blender renders must run under `nice -n 19`.
