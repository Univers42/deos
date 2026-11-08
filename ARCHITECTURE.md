# DEOS — Design Engineering OS · Architecture

> Status: v0.1 architecture, 2026-11-08. Grounded in `RESEARCH_REPORT.md` and the notes in `.design-engineering/research/`.

## 1. What problem this solves

Text prompts alone produce median websites. Research (`research/07-creator-forensics.md`, `research/00-anthropic-harness-article.md`) traces the gap between "AI template" and "agency grade" to six causes, ranked by evidence:

| # | Cause | DEOS mechanism |
|---|---|---|
| 1 | **Assets.** Premium sites start from art-directed imagery, 3D or video, not from CSS gradients. | An asset-director agent and `/asset-production`. Engine commands for image optimisation, video→frames, and **local 3D→frames rendering**. A lint flags placeholder heroes. |
| 2 | **No visual references.** | Discovery requires references. `deos refs` captures them, and a 10-dimension reference analysis feeds the art direction. |
| 3 | **The model never sees its render.** | `deos capture` takes folds, sections and motion strips at 5 viewports. A separate critic scores real screenshots. The Stop hook blocks "done" without a fresh render. |
| 4 | **Generic motion.** | Tested motion recipes (Lenis+GSAP, SplitText, scroll-scrubbed sequences, layered parallax, CSS scroll-driven animations, view transitions) plus a lint against fade-only motion. |
| 5 | **Default typography and colour.** | Design tokens come first, from a brand-specific type and colour-and-light system. Lint rules catch Inter/purple-gradient defaults. |
| 6 | **Self-grading.** | Generator and evaluator are separated and **enforced by hooks**. The critic has calibration anchors and hard per-criterion floors. |

It also covers what the user asked for explicitly: a **professional discovery interview** (a deterministic question bank of 256 questions in 6 stages), **brand-specific design languages**, **3D layers**, **colour and light theory**, and **UI shells of every kind**.

## 2. Design principles

1. **The engine is agent-agnostic.** Knowledge, rubric, question bank, templates and the `deos` CLI work for any coding agent. Claude Code (`.claude/`) is one adapter, and `AGENTS.md` is the entry point for others (Codex, Cursor, Gemini CLI).
2. **Use native Claude Code capabilities** for orchestration: subagents, skills, path rules, hooks, MCP. DEOS doesn't rebuild what Claude Code already provides; it adds only the deterministic verification Claude Code lacks.
3. **A generator never certifies its own work.** Hooks enforce write scopes per agent (`agent_type` arrives in hook input).
4. **Deterministic where possible, judged where necessary.** Every subjective score must cite screenshot evidence, and a skipped check is reported as SKIP, never as a pass.
5. **Preserve what works.** Every critique carries a `preserve` list. Refinements are diffed so collateral changes show up.
6. **Removable components** (Anthropic's lesson): each gate and hook can be switched off per site in `design/state.json`.
7. **The environment declares itself.** `deos doctor` lists required, recommended and optional tools with install commands, and `/setup` walks a new user through the full environment.

## 3. Layout

```
harness_frontend/
├── AGENTS.md                 agent-agnostic operating manual (any AI)
├── CLAUDE.md                 Claude Code entry (imports AGENTS.md, adds Claude specifics)
├── bin/deos                  CLI shim → node .design-engineering/scripts/deos.ts
├── .mcp.json                 playwright (pinned), figma, shadcn, context7
├── .claude/
│   ├── settings.json         hooks + permissions
│   ├── agents/               9 agents (5 core + 4 specialists)
│   ├── skills/               16 workflow skills (slash commands)
│   ├── rules/                path-scoped rules (components, styles, motion, tokens, docs, engine)
│   └── hooks/                hook scripts (TypeScript, run by node)
├── .design-engineering/
│   ├── scripts/              the deos engine (TypeScript, zero build step) + tests + fixtures
│   ├── knowledge/            modular design-intelligence library (loaded on demand)
│   ├── recipes/              tested code recipes (motion, 3D, layered shells, sequences)
│   ├── discovery/            question bank + interview protocol
│   ├── evaluations/          rubric, critic schema, calibration anchors
│   ├── references/           captured reference sites + analyses (shared across sites)
│   ├── templates/            the 12 project docs, tokens, contracts
│   ├── research/             Phase-1 research notes (evidence for decisions)
│   └── reports/              harness self-verification reports
└── sites/<site>/
    ├── design/               the site's source of truth (see §6)
    └── …                     the site's app (Next.js by default; the stack is per site)
```

Choice: per-site state lives in `sites/<site>/design/`, not in one shared `.design-engineering/reports/`. The workspace hosts many sites, and a site's design record must travel with its code. `.design-engineering/reports/` holds harness-level reports.

## 4. Agents: who owns what

The core pipeline is **Creative Director → UX Architect → Design Engineer → Visual Critic → QA Engineer**. Four specialists are called in when needed.

| Agent | Owns (sole writer) | Reads | Model | Cannot |
|---|---|---|---|---|
| `creative-director` | `ART_DIRECTION.md`, `BRAND_DIRECTION.md`, concept tiles, reference analyses | brief, references | opus | edit app code |
| `ux-architect` | `PROJECT_BRIEF.md`, `USER_PERSONAS.md`, `SITEMAP.md`, `USER_FLOWS.md`, `PAGE_SPECIFICATIONS.md`, discovery answers | everything upstream | inherit | edit app code |
| `visual-designer` (spec.) | `DESIGN_SYSTEM.md`, `tokens.json`, specimen page | art direction | inherit | edit app sections |
| `motion-designer` (spec.) | `INTERACTIONS.md`, motion code under `motion/` | art direction, recipes | inherit | change tokens |
| `asset-director` (spec.) | asset plan, `design/assets/`, frame sequences, licences ledger | art direction | inherit | edit app sections |
| `design-engineer` | app code, `TECHNICAL_SPEC.md`, `IMPLEMENTATION_PLAN.md`, section contracts | all design docs | inherit | edit design docs or tokens; certify its own work |
| `visual-critic` | `design/reviews/*` | screenshots, live page, art direction, rubric, calibration | opus | edit anything else |
| `qa-engineer` | `design/reports/qa-*` | live page, deterministic reports | inherit | edit anything else |
| `performance-engineer` (spec.) | perf reports, perf fixes once delegated by the engineer | lighthouse, traces | inherit | change design |

Write scopes are enforced by `.claude/hooks/guard.ts` (a PreToolUse hook keyed on `agent_type`). Bash can write anywhere, so the critic and QA get narrow tool lists in addition to the hook.

## 5. Workflows: skills as slash commands

| Skill | Agent(s) | Produces | Gate |
|---|---|---|---|
| `/setup` | main | environment report, install guidance, MCP auth | none |
| `/new-site <name>` | main | `sites/<name>/design/` scaffold, state | none |
| `/discovery` | ux-architect + creative-director | discovery answers, `PROJECT_BRIEF.md`, personas | core questions answered or assumed |
| `/design-research` | creative-director | reference captures, 10-dimension analyses, competitor notes | brief approved |
| `/creative-direction` | creative-director | 3 divergent concepts rendered as **style tiles**; the user picks one; `ART_DIRECTION.md` | research done |
| `/ux-architecture` | ux-architect | sitemap, flows, page specs with real copy | direction approved |
| `/design-system` | visual-designer (+motion) | `tokens.json` → CSS/Tailwind, `DESIGN_SYSTEM.md`, rendered specimen | direction approved |
| `/asset-production` | asset-director | optimised imagery, frame sequences, licence ledger | direction approved |
| `/build-website` | design-engineer | the app, built section by section with contracts | **`deos gate build`**: brief, direction, UX and system approved |
| `/design-review` | visual-critic (isolated) | `reviews/<run>.json` + markdown | fresh capture |
| `/responsive-audit` | qa-engineer | QA report across 5 viewports | fresh capture |
| `/visual-refinement` | design-engineer | fixes for P0→P2 findings, before/after diffs | a review exists |
| `/design-loop` | orchestrates the above | N rounds of review→refine with refine-vs-pivot decisions | floors or a plateau |
| `/ship` | qa + critic + perf | final scorecard, human sign-off request | **`deos gate ship`** |
| `/figma-bridge` | visual-designer | Figma variables → tokens; frames → specs; captured pages → Figma | Figma MCP authorised |
| `/calibrate` | main + human | human scores recorded as critic anchors | a review exists |

## 6. Per-site source of truth (`sites/<site>/design/`)

```
state.json               phase, approvals (sha256 per artifact), gate overrides, floors
discovery.json           answers keyed by question id, each with source user|inferred|assumed
PROJECT_BRIEF.md  USER_PERSONAS.md  BRAND_DIRECTION.md  ART_DIRECTION.md
SITEMAP.md  USER_FLOWS.md  PAGE_SPECIFICATIONS.md  DESIGN_SYSTEM.md
INTERACTIONS.md  TECHNICAL_SPEC.md  IMPLEMENTATION_PLAN.md  ACCEPTANCE_CRITERIA.md
tokens.json              DTCG-format design tokens (source of truth for CSS)
contracts/               one acceptance contract per section, written before the code
concepts/                style tiles for the creative-direction exploration
assets/                  source assets + licences.json
runs/<runId>/            captures (gitignored): manifest.json, folds, sections, strips
reviews/                 critic JSON + markdown (tracked)
reports/                 scorecards, QA, perf (tracked)
```

An approval stores the artifact's sha256, so editing an approved document silently voids its approval, and `deos status` shows it.

## 7. The engine (`deos`)

Node ≥ 22.18 runs the TypeScript directly through native type stripping, so there is no build step. It depends only on the approved packages: playwright, @axe-core/playwright, pixelmatch, pngjs, sharp and lighthouse. ffmpeg is optional.

| Command | Purpose |
|---|---|
| `doctor` | Tiered environment check (required, recommended, optional, creative providers) with fix commands. |
| `new <site>` | Scaffold the design folder from templates. |
| `status [site]` | Phase, approvals, freshness, latest score, open findings. |
| `discovery next\|record\|progress <site>` | Deterministic question batches per stage and depth; answer recording; coverage. |
| `approve <site> <doc>` / `gate <site> <phase>` | Human approval ledger; machine-checked gates. |
| `tokens build\|check <site>` | DTCG → CSS variables + Tailwind v4 `@theme`; WCAG contrast pairs; scale sanity. |
| `capture <site\|url>` | 5 viewports. Folds at native resolution, section crops, full page, contact sheet, motion strips. Fonts and images settled; lazy content triggered. Console and network logged. |
| `audit <run>` | Deterministic checks: axe WCAG 2.2 AA, overflow, clipping, tap targets, sticky obstruction, line length, content stuck hidden, placeholders, broken images, meta, **style census vs tokens**, **template-tell heuristics**. |
| `interact <site\|url>` | Link crawl, anchors, keyboard focus visibility, mobile navigation, form smoke tests. |
| `perf <site\|url>` | Lighthouse on the Playwright Chromium (mobile and desktop). |
| `diff <runA> <runB>` | Pixel diffs per viewport and section; flags changes outside the targeted section. |
| `critique validate <file>` | Schema and evidence check of a critic review (screenshot paths must exist in the run). |
| `score <site>` | Weighted 100-point scorecard: floors, caps, deltas vs. the previous round. |
| `verify <site>` | capture + audit + interact (+perf) → a verification receipt for hooks and gates. |
| `refs capture <url>` | Capture a reference site into the shared library for analysis. |
| `images optimize` / `frames extract\|render` | AVIF/WebP pipelines. Video→frames through ffmpeg. **3D scene→frames** rendered headlessly with deterministic time stepping. |
| `checkpoint <site> <msg>` | Local git commit with the enforced author, no co-author trailer. |

## 8. Hooks: deterministic enforcement

| Event | Script | Effect |
|---|---|---|
| SessionStart | `session-start.ts` | Injects site status and environment problems (≤ 10k chars). |
| PreToolUse `Write\|Edit` | `guard.ts` | (a) Per-agent write scopes. (b) Build gate: app code can't be written before the direction, UX and system are approved. Can be overridden per site. |
| PostToolUse `Write\|Edit` | `post-edit.ts` | Design lint of the changed file (off-token colours, `transition: all`, `outline: none`, missing alt or dimensions, default fonts, lorem, fade-only motion, layout-property animation), returned as `additionalContext`. Marks the site "dirty". |
| Stop | `stop-verify.ts` | Blocks finishing when a site's UI changed after its last verification. Respects `stop_hook_active`. |
| SubagentStop | `subagent-stop.ts` | The critic must leave a valid review; the engineer must leave a fresh capture. |

Hooks stay under 5 seconds and are idempotent: several other installed plugins also hook PostToolUse and Stop (`research/04-local-plugins.md`).

## 9. Quality model

The full specification is in `QUALITY_STANDARDS.md`. Summary:

- **Visual (35, critic):**
  - art direction 8
  - originality 7
  - typography 6
  - layout and composition 7
  - colour, light and depth 4
  - imagery 3
- **UX (25):**
  - message and IA 7
  - readability 4
  - interaction 6
  - responsive 5
  - conversion 3
- **Engineering (20, deterministic):**
  - semantics 4
  - token adherence 5
  - runtime health 5
  - build, types and lint 6
- **Accessibility (10):** axe impact-weighted, focus, reduced motion.
- **Performance (10):** Lighthouse and vitals.
- **Hard floors** fail the round regardless of total: art direction, originality and typography ≥ 6/10; no serious or critical axe violations; no console errors; no horizontal overflow.
- Deterministic deductions take the maximum per criterion, so they don't stack across viewports.
- Score bands never claim a commercial value. Bands above 85 require human sign-off.

## 10. MCP and external tools

| Tool | Role | Notes |
|---|---|---|
| Playwright MCP (pinned in the project) | Live exploration by the critic and QA | Deterministic captures go through the `deos` CLI, not MCP. |
| Figma (official remote) | Tokens and frames in; captured pages out | OAuth. The free tier allows 20 calls/month. |
| shadcn | Component registries (@magicui, @aceternity, @react-bits, @motion-primitives) | Licences differ; recorded in TOOLING_GUIDE. |
| Context7 | Current library docs | Queries go to Upstash. |
| Creative providers (optional) | Image/video generation (Higgsfield, fal, local ComfyUI), photo→3D (Tripo), Blender | Declared in `doctor`; added through `/setup` when the user has accounts. |

## 11. Extending DEOS

- **New knowledge:** add a markdown file under `knowledge/` and register it in `knowledge/INDEX.md`.
- **New recipe:** add `recipes/<name>/` (README, code, `demo.html`). The test suite renders every demo.
- **New check:** add a module under `scripts/checks/` and a defect to `fixtures/defects/` that proves it fires.
- **New agent or skill:** follow `AGENT_GUIDE.md`. Declare its write scope in `scripts/lib/scopes.ts`.
- **Distribution:** the `.claude/` adapter can be packaged as a plugin (agent-level hooks then move to plugin hooks; see `research/09-claude-code-features.md`).
