# Workflow

The pipeline, phase by phase. Each phase lists its gate, owner, skill, inputs, outputs and exit criteria. Gate
checks are taken from `.design-engineering/scripts/lib/gates.ts`; skills from `.claude/skills/<name>/SKILL.md`.
Roles and write scopes are in [AGENT_GUIDE.md](AGENT_GUIDE.md); command syntax in [TOOLING_GUIDE.md](TOOLING_GUIDE.md).

```
/new-site → /discovery → /design-research → /creative-direction → /ux-architecture ┐
                                                                  /design-system   ├→ /build-website → /design-review ⇄ /visual-refinement → /ship
                                                                  /asset-production┘                    (/design-loop repeats the pair)
```

Rule for every phase: `bin/deos gate <site> <phase>` prints all failing checks at once. Never work around a
blocked gate; fix what it lists. A check that cannot run is SKIP, never PASS.

## Gates at a glance

Each gate includes the checks of the ones before it, except that the discovery stage requirement grows.

| Check | discovery | direction | system | build | ship |
|---|---|---|---|---|---|
| all 32 core questions answered | x | x | x | x | x |
| no vague answer awaiting follow-up | x | x | x | x | x |
| core `assumed` answers approved by a human (when any exist) | x | x | x | x | x |
| discovery stages confirmed | 1-3 | 1-3 | 1-3 | 1-6 | 1-6 |
| `PROJECT_BRIEF.md` approved | | x | x | x | x |
| at least 3 reference analyses (`design/references/*.md`) | | x | x | x | x |
| `BRAND_DIRECTION.md`, `ART_DIRECTION.md` approved | | | x | x | x |
| `SITEMAP.md`, `PAGE_SPECIFICATIONS.md`, `DESIGN_SYSTEM.md` approved | | | | x | x |
| `tokens.json` has no errors | | | | x | x |
| `design/build/tokens.css` newer than `tokens.json` | | | | x | x |
| `INTERACTIONS.md` exists (approval not required) | | | | x | x |
| signature asset chosen by the critic (`design/assets/signature.json`, ≥ 3 variants, licence recorded); WARN, not enforced, on sites that predate it | | | | x | x |
| verification newer than the last source edit | | | | | x |
| last verification had no floor failures | | | | | x |
| scorecard exists for the verified run | | | | | x |
| scorecard floors met | | | | | x |
| scorecard coverage is 100% | | | | | x |
| `ACCEPTANCE_CRITERIA.md` approved | | | | | x |

Approved means the stored sha256 equals the file's current sha256. The ship gate does not require
`USER_PERSONAS.md`, `USER_FLOWS.md` or `ASSET_PLAN.md` to be approved, and no gate reads `TECHNICAL_SPEC.md` or
`IMPLEMENTATION_PLAN.md`.

Real gate output for `atelier-north` (this checkout):

```
gate ship — BLOCKED
  PASS core questions answered — 32/32
  PASS vague answers followed up — none pending
  PASS assumptions approved by human — 21 core answers are assumptions (approved)
  PASS stages 1,2,3,4,5,6 confirmed — all confirmed
  PASS PROJECT_BRIEF.md approved — approved
  PASS ≥ 3 reference analyses — 5 in design/references/
  PASS BRAND_DIRECTION.md approved — approved
  PASS ART_DIRECTION.md approved — approved
  PASS SITEMAP.md approved — approved
  PASS PAGE_SPECIFICATIONS.md approved — approved
  PASS DESIGN_SYSTEM.md approved — approved
  PASS tokens.json valid — no errors
  PASS tokens built after last edit — fresh
  PASS INTERACTIONS.md written — present
  FAIL verification after last UI edit — never verified — run: deos verify atelier-north
  FAIL verification clean — n/a
  FAIL scorecard for verified run — missing — run /design-review then deos score
  FAIL all floors met — n/a
  FAIL score coverage complete — n/a
  PASS ACCEPTANCE_CRITERIA.md approved — approved
```

## Phases

### 0. Setup and new site

| | |
|---|---|
| Skills | `/setup` (once per machine), `/new-site <name> [stack]` |
| Owner | main session |
| Gate | none |
| Inputs | the human's choice of site name, stack and interview depth |
| Outputs | `sites/<site>/design/` with `state.json`, `discovery.json`, the 13 template documents and the empty folders |
| Exit | `bin/deos doctor` shows no failing REQUIRED item; the site exists. Nothing is designed or coded yet. |

Depth: express asks the 32 core questions and turns the rest into labelled assumptions; standard (recommended) adds
the standard tier; deep asks all 256.

### 1. Discovery

| | |
|---|---|
| Skill | `/discovery <site>` |
| Owner | `ux-architect` |
| Gate to start | none. The skill shows `bin/deos discovery progress`. |
| Inputs | the human's answers; for a redesign, the existing repo (questions 169-195 may be recorded `--source inferred`) |
| Outputs | `discovery.json`; `PROJECT_BRIEF.md` after stage 1; `USER_PERSONAS.md` after stage 2 |
| Exit | `bin/deos gate <site> discovery` OPEN (stages 1-3 confirmed); the human approved the brief |

Protocol (`discovery/protocol.json`): batches of 5-8 questions; vague words need a follow-up recorded with
`--followup`; each stage ends with a playback that the human corrects before `discovery confirm`. Stages: 1 Project
discovery, 2 Audience and strategy, 3 Brand and art direction, 4 UX and architecture, 5 UI and interactions,
6 Frontend and implementation. Stages 4-6 continue during `/ux-architecture` and `/design-system`. Delegated answers are
`assumed`, stated as assumptions, and approved together with `bin/deos discovery approve-assumptions <site> --by <name>`.

### 2. Design research

| | |
|---|---|
| Skill | `/design-research <site>` |
| Owner | `creative-director` |
| Gate | `direction` (the skill prints it) |
| Inputs | brief, personas, the references the human named (questions 53-56) |
| Outputs | `design/references/<slug>/` captures and `census.json`; `design/references/<slug>.md` analyses (10 dimensions, then take / don't take / relevance) from `templates/reference-analysis.md`; a draft of industry conventions in `BRAND_DIRECTION.md` |
| Exit | at least 3 reference analyses; they include at least one direct competitor and one excellent site from outside the industry (skill requirement; the gate counts only the `.md` files) |

Capture with `bin/deos refs capture <url> --name <slug> --site <site>` and look at the folds. A bot-walled page is
not captured; choose another reference.

### 3. Creative direction

| | |
|---|---|
| Skill | `/creative-direction <site>` |
| Owner | `creative-director` |
| Gate | `direction` |
| Inputs | research outputs; `knowledge/craft/brand-languages.md`, `knowledge/layout/hero-compositions.md` |
| Outputs | three concepts as offline style tiles in `design/concepts/`; `ART_DIRECTION.md`; `BRAND_DIRECTION.md`; the asset strategy handed to the `asset-director` |
| Exit | the human chose or remixed a concept; `bin/deos approve <site> ART_DIRECTION.md BRAND_DIRECTION.md --by <name>`; `bin/deos gate <site> system` OPEN |

Concepts must differ in kind (type voice, light and material, composition signature, signature moment), not degree.
Tiles are rendered with `bin/deos capture --url file://… --no-audit` and looked at before they are shown.

### 3b. Signature asset (asset first)

| | |
|---|---|
| Skills | `/creative-direction` steps 5–6, `/asset-production` step 0 |
| Owners | `asset-director` (`MEDIA_BRIEF.md`, the variants), `visual-critic` (the choice) |
| Gate | `build` checks it |
| Outputs | `MEDIA_BRIEF.md`; ≥ 3 variants in `design/assets/signature/variants/`; `bin/deos media sheet <site>`; `design/assets/signature.json` |
| Exit | the critic chose; the derived palette and composition are in ART_DIRECTION.md (re-approved) |

The site is built around one high-end asset, chosen before layout. The palette and composition come from it, not
the other way round. This is the main lesson of the motionsites.ai forensics
(`.design-engineering/references/motionsites-ai/analysis.md`).

Backends:
- Blender (alpha cut-outs are free);
- a live three.js capture;
- licensed stock;
- **free** cloud generators under the user's own account (`research/11-free-cloud-generators.md`).

Paid generators are used only when the user names one. `bin/deos spec export <site>` packs everything into one file
for any builder.

### 4a. UX architecture

| | |
|---|---|
| Skill | `/ux-architecture <site>` |
| Owner | `ux-architect` |
| Gate | `system` (the skill prints it) |
| Inputs | `ART_DIRECTION.md`, discovery stage 4 (sections F, G, H, R) |
| Outputs | `SITEMAP.md`, `USER_FLOWS.md`, `PAGE_SPECIFICATIONS.md` with real draft copy, section patterns and asset ids |
| Exit | stage 4 confirmed; `bin/deos approve <site> SITEMAP.md PAGE_SPECIFICATIONS.md --by <name>` |

Unknown facts are `[PLACEHOLDER: …]`, never invented.

### 4b. Design system

| | |
|---|---|
| Skill | `/design-system <site>` |
| Owners | `visual-designer` (tokens, `DESIGN_SYSTEM.md`, specimen), `motion-designer` (`INTERACTIONS.md`), `ux-architect` (stage 6, `ACCEPTANCE_CRITERIA.md`) |
| Gate | `system` |
| Inputs | approved art direction; discovery stage 5 (I, J, K, L) |
| Outputs | `tokens.json`; `design/build/tokens.css` and `theme.css` (copied into the app's `src/styles`); `DESIGN_SYSTEM.md`; `concepts/specimen.html`; `INTERACTIONS.md`; draft `ACCEPTANCE_CRITERIA.md` |
| Exit | `bin/deos tokens check <site>` reports 0 errors; `bin/deos approve <site> DESIGN_SYSTEM.md --by <name>`; `bin/deos gate <site> build` OPEN |

See [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

### 4c. Asset production

| | |
|---|---|
| Skill | `/asset-production <site>` |
| Owner | `asset-director` |
| Gate | none is printed by the skill; the direction must be approved |
| Inputs | `ASSET_PLAN.md` (one row per asset: id, use, subject and framing, source, status) |
| Outputs | optimised images (`bin/deos images optimize`), Blender stills and sequences, frame sets (`bin/deos frames …`), `design/assets/licences.json` |
| Exit | every output looked at (sharpness, grade consistency, background seams, on-brief); every asset in the licence ledger; each sequence at most 10 MB |

Source ladder: client photography, licensed stock, local Blender renders, token-bound generative scenery, then
opt-in AI generators. Generators send client material off the machine and are never enabled silently.

**3D asset pipeline** (live 3D only; choose it with `knowledge/motion/3d-scroll-sites.md`): one Blender script is
the single source of truth. It renders the stills and also writes the live geometry: a GLB plus a manifest of
measured numbers, or the scene as JSON (`--export-model`). Keep camera, sun or Beer–Lambert maths in a plain module
with `node --test` tests, and use the same lens on both sides. Every still the gate falls back to comes from that
source: a Blender render or a Playwright capture of the live scene. Recipes: `scroll-film`, `sun-study`,
`light-through-liquid`.

### 5. Build

| | |
|---|---|
| Skill | `/build-website <site>` |
| Owner | `design-engineer` |
| Gate | `build`. The skill prints it, and `guard.ts` denies app-source writes while it is blocked. |
| Inputs | all approved documents, `tokens.json`, recipes' READMEs |
| Outputs | the app under `sites/<site>/`; `TECHNICAL_SPEC.md`; `IMPLEMENTATION_PLAN.md`; `design/contracts/<nn>-<section>.md` per section |
| Exit | `bin/deos verify <site> --build` has no BLOCKER or floor failure; a checkpoint committed; handed to review |

Loop per section: write the contract (5-12 testable criteria, from `templates/contract.md`), implement with tokens
only, `bin/deos capture <site> --viewports desktop,mobile --folds 4`, look at folds and crops, fix, next section.
The engineer never scores its own work.

### 6. Review and refinement

| | |
|---|---|
| Skills | `/design-review <site>`, `/visual-refinement <site>`, `/responsive-audit <site>`, `/design-loop <site> [max-rounds=5]` |
| Owners | `visual-critic` (review), `design-engineer` (fixes), `qa-engineer` (responsive audit) |
| Gate | a fresh `bin/deos verify` (newer than the last UI edit); `/design-review` shows `bin/deos status` for this |
| Inputs | the run folder, the receipt `reports/verify-<runId>.json`, art direction, concept tiles, rubric, calibration anchors. Paths only, no opinions. |
| Outputs | `reviews/review-<runId>.json`; `reports/scorecard-<runId>.md` and `.json`; `reports/qa-<runId>.md`; refinement diffs |
| Exit | review passes `bin/deos critique validate`; scorecard written; for refinement, the score delta is reported per criterion (and said so when it did not move) |

`/design-loop` per round: verify, review, then stop (all floors met and the score rose by under 2 points over the
last two rounds, or the verdict is `ship-candidate`), pivot (the critic says the direction fails; back to the
creative-director, human's call unless delegated) or refine (P0 and P1 first). Each round is checkpointed and every run
folder is kept so the human can prefer an earlier round. Decisions go in `design/reports/loop.md`.

`/visual-refinement` stops on a `pivot` verdict, respects the review's `preserve` list, and runs
`bin/deos diff <site> <baseline> <new> --target <section>` after each group of fixes.

`/calibrate <site> [runId]` is outside the loop: the human scores a reviewed run, and disagreements become anchors in
`.design-engineering/evaluations/calibration/<site>-<runId>.md`, which the critic reads before every review.

### 7. Ship

| | |
|---|---|
| Skill | `/ship <site>` |
| Owners | `qa-engineer`, `visual-critic`, `performance-engineer` |
| Gate | `ship` |
| Inputs | a production build served at `appUrl` |
| Outputs | final scorecard; a human sign-off request |
| Exit | every `ship` check passes; the human signs off the desktop and mobile renders; `bin/deos checkpoint <site> "ship: <score>"`. Nothing is pushed or deployed without an explicit request. |

Steps: `npm run build` then serve (`npm start`, or `bin/deos serve <site>` for a static export); `bin/deos verify
<site> --build --perf`; `/design-review` on that exact run; `bin/deos gate <site> ship`.

### Optional: Figma

`/figma-bridge <site> <figma-url>` maps Figma variables into `tokens.json` (visual-designer), frames into page specs
(ux-architect), compares built pages with frames, and can push a captured page to Figma. It needs the `figma` MCP
authorised. Cache calls under `design/figma/`.

## Documents per site

Twelve documents appear in `bin/deos status`: `PROJECT_BRIEF`, `USER_PERSONAS`, `BRAND_DIRECTION`, `ART_DIRECTION`,
`SITEMAP`, `USER_FLOWS`, `PAGE_SPECIFICATIONS`, `DESIGN_SYSTEM`, `INTERACTIONS`, `TECHNICAL_SPEC`,
`IMPLEMENTATION_PLAN`, `ACCEPTANCE_CRITERIA`. The template folder also ships `ASSET_PLAN.md`, which `status` does not
list. State, discovery, tokens, contracts, concepts, assets, runs, reviews and reports are described in
[ARCHITECTURE.md](ARCHITECTURE.md) §6.

## What goes wrong

| Symptom | Meaning | Action |
|---|---|---|
| a hook denies a write with `[DEOS build gate]` | the build gate is blocked | `bin/deos gate <site> build`, complete what it lists |
| a hook denies a write with `[DEOS write scope]` | your role does not own that file | hand the change to the owner ([AGENT_GUIDE.md](AGENT_GUIDE.md)) |
| `status` shows a document `stale` | it was edited after approval | a human re-approves with `bin/deos approve` |
| Stop hook says "UI changed since it was last rendered" | the last source edit is newer than the last capture or verify | run `bin/deos capture <site>` or `verify`, and look |
| `gate ship` fails "score coverage complete" | a criterion is SKIP: no review, no `--perf`, or no `--build` | run the missing step; see [QUALITY_STANDARDS.md](QUALITY_STANDARDS.md) |
