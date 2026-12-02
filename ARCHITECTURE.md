# DEOS — Design Engineering OS · Architecture

> Status: v0.1 architecture, 2026-11-08; updated 2026-11-09 with the additions listed in §12. Grounded in [`RESEARCH_REPORT.md`](RESEARCH_REPORT.md) and the notes in `.design-engineering/research/`. Companion documents: [README](README.md), [INSTALLATION](INSTALLATION.md), [TOOLING_GUIDE](TOOLING_GUIDE.md), [WORKFLOW](WORKFLOW.md), [AGENT_GUIDE](AGENT_GUIDE.md), [QUALITY_STANDARDS](QUALITY_STANDARDS.md), [DESIGN_PLAYBOOK](DESIGN_PLAYBOOK.md), [DESIGN_SYSTEM](DESIGN_SYSTEM.md).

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
├── bin/playwright-mcp        Playwright MCP launcher pinned to the engine's Chromium
├── .mcp.json                 playwright (pinned), figma, shadcn, magicui, affectui, 21st, context7, huggingface
├── .claude/
│   ├── settings.json         hooks + permissions
│   ├── agents/               9 agents (5 core + 4 specialists)
│   ├── skills/               17 workflow skills (slash commands) + the vendored libraries-dev skill
│   ├── rules/                path-scoped rules (components, styles, motion, tokens, docs, engine)
│   └── hooks/                hook scripts (TypeScript, run by node)
├── .design-engineering/
│   ├── scripts/              the deos engine (TypeScript, zero build step) + tests + fixtures
│   ├── knowledge/            modular design-intelligence library (loaded on demand)
│   ├── recipes/              tested code recipes (motion, 3D, layered shells, sequences)
│   ├── discovery/            question bank + interview protocol
│   ├── evaluations/          rubric, critic schema, calibration anchors
│   ├── references/           captured reference sites + analyses (shared across sites)
│   ├── templates/            the 13 project docs, tokens, contracts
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
| `/ui-sources` | design-engineer | a part found through the MCPs, licence-checked, ported to the site's stack and tokens, recorded in TECHNICAL_SPEC | a named need (spec, finding or request) |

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
| `capture <site\|url>` | 5 viewports. Folds at native resolution, section crops, full page, contact sheet, motion strips. Fonts and images settled; lazy content triggered. Console and network logged. Also runs the deterministic audit (there is no separate `audit` command; `--no-audit` skips it): axe WCAG 2.2 AA, overflow, clipping, tap targets, sticky obstruction, line length, content stuck hidden, placeholders, broken and upscaled images, meta, **style census vs tokens**, **template-tell heuristics**. Detects bot walls, bounds the wait for `load`, and can hide cookie dialogs on third-party pages (§12). |
| `interact <site\|url>` | Link crawl, anchors, keyboard focus visibility, mobile navigation, form smoke tests. |
| `perf <site\|url>` | Lighthouse on the Playwright Chromium (mobile and desktop). |
| `diff <runA> <runB>` | Pixel diffs per viewport and section; flags changes outside the targeted section. |
| `critique validate <file>` | Schema and evidence check of a critic review (screenshot paths must exist in the run). |
| `score <site>` | Weighted 100-point scorecard: floors, caps, deltas vs. the previous round. |
| `verify <site>` | capture + audit + interact (+perf) → a verification receipt for hooks and gates. |
| `refs capture <url>` | Capture a reference site into the shared library for analysis. Always hides consent overlays; refuses to keep a bot-walled capture (§12). |
| `serve <site>` | Static server for a site's export so capture, verify and interact can reach it (§12). |
| `images optimize` / `frames extract\|encode\|render` | AVIF/WebP pipelines. Video→frames through ffmpeg. **3D scene→frames** rendered headlessly with deterministic time stepping. `encode` takes an optional separate portrait set for phones (§12). |
| `checkpoint <site> <msg>` | Local git commit with the enforced author, no co-author trailer. |

## 8. Hooks: deterministic enforcement

| Event | Script | Effect |
|---|---|---|
| SessionStart | `session-start.ts` | Injects site status and environment problems (≤ 10k chars). |
| PreToolUse `Write\|Edit\|MultiEdit\|NotebookEdit` | `guard.ts` | (a) Per-agent write scopes. (b) Build gate: app code can't be written before the direction, UX and system are approved. Can be overridden per site. |
| PostToolUse `Write\|Edit\|MultiEdit` | `post-edit.ts` | Design lint of the changed file (off-token colours, `transition: all`, `outline: none`, missing alt or dimensions, default fonts, lorem, fade-only motion, layout-property animation), returned as `additionalContext`. Marks the site "dirty". |
| Stop | `stop-verify.ts` | Blocks finishing when a site's UI changed after its last verification. Respects `stop_hook_active`. |
| SubagentStop | `stop-verify.ts` (the same script as Stop) | The critic must leave a review validated in the last 3 hours; the design-engineer, motion-designer and performance-engineer must leave a fresh capture. |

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
- **Hard floors** fail the round regardless of total. Criterion floors (`rubric.json`): art direction, originality and typography ≥ 6/10, composition ≥ 5, runtime health ≥ 3. Deterministic floors (`findings.ts`): no serious or critical axe violations, no console or uncaught page errors, no horizontal overflow, no content stuck hidden, no broken mobile navigation, no bot-wall capture. Exact lists in `QUALITY_STANDARDS.md`.
- Deterministic deductions take the maximum per criterion, so they don't stack across viewports.
- Score bands never claim a commercial value. Bands above 85 require human sign-off.

## 10. MCP and external tools

| Tool | Role | Notes |
|---|---|---|
| Playwright MCP (pinned in the project) | Live exploration by the critic and QA | Deterministic captures go through the `deos` CLI, not MCP. |
| Figma (official remote) | Tokens and frames in; captured pages out | OAuth. The free tier allows 20 calls/month. |
| shadcn | Component registries (@magicui, @aceternity, @react-bits, @motion-primitives, @cult-ui, @animate-ui, @affectui, …) | Licences differ; recorded in TOOLING_GUIDE. |
| Magic UI, affectUI, 21st.dev | Their own catalogues with source (`/ui-sources`) | 21st.dev needs a personal key; affectUI Pro items are never fetched. |
| Context7 | Current library docs | Queries go to Upstash. |
| Creative providers (optional) | Image/video generation (Higgsfield, fal, local ComfyUI), photo→3D (Tripo), Blender | Declared in `doctor`; added through `/setup` when the user has accounts. |

## 11. Extending DEOS

- **New knowledge:** add a markdown file under `knowledge/` and register it in `knowledge/INDEX.md`.
- **New recipe:** add `recipes/<name>/` (README, code, `demo.html`) and register it in `recipes/INDEX.md`. `scripts/test/recipes.test.ts` fails if a recipe has no README, is not in the index, ships browser code without a `demo.html`, or if its demo logs console errors, requests anything off-origin, or (under reduced motion) leaves content stuck hidden. It runs desktop, mobile and desktop with reduced motion.
- **New check:** add a module under `scripts/checks/` and a defect to `fixtures/defects/` that proves it fires.
- **New agent or skill:** follow `AGENT_GUIDE.md`. Declare its write scope in `scripts/lib/scopes.ts`.
- **Distribution:** the `.claude/` adapter can be packaged as a plugin (agent-level hooks then move to plugin hooks; see `research/09-claude-code-features.md`).

## 12. Additions since v0.1

Each item was checked against the code on 2026-11-09. Tests are in `.design-engineering/scripts/test/capture.integration.test.ts` unless noted.

| Feature | Where | Behaviour |
|---|---|---|
| **Bot-wall detection** | `detectBotWall()` in `scripts/lib/capture.ts`; finding `page-blocked` in `lib/findings.ts` | After the page settles, the title and the first 2000 characters of body text are matched against challenge phrases ("verify you are human", "just a moment", "captcha", and others). A hit sets the viewport's `blocked` field, raises a `blocker` finding and fails the floor "page blocked by bot protection". `refs capture` renames the output to `<slug>.BLOCKED-<timestamp>` and exits 1. Test: "bot walls are detected and fail the floors". |
| **Consent hiding for reference captures** | `hideConsentOverlays()` in `capture.ts`; flag `--hide-consent`; `refs capture` always sets it | Finds fixed or sticky elements covering more than 1% of the viewport whose text mentions cookies or consent and that hold an accept, reject or settings control, plus empty near-full-viewport backdrops; sets them to `display: none` and releases an `overflow-y: hidden` scroll lock. It never clicks, so no consent is given. Meant for third-party pages only: on the site under test the banner is part of the review, and `verify` does not pass the flag. Hidden element names are recorded per viewport (`consentHidden`). Test: "reference captures hide cookie-consent overlays without clicking them". |
| **`load-timeout` finding** | `capture.ts` (`loadTimeoutMs`, default 30 s); `findings.ts` | A page that never fires `load` (a stuck third-party request) no longer aborts the capture. The wait is bounded; the capture continues from DOM ready and records `loadTimedOut`, which becomes a `major` finding under `performance`. Test: "a resource that never finishes loading does not abort the capture". |
| **`deos serve`** | `deos.ts`, `lib/server.ts` | Serves `<site>/<appDir>/<dir>` (default `out`) on 127.0.0.1 at the port of `appUrl` or `--port`, with the export's `404.html` for unknown paths, so a static export can be captured without a dev server. The demo site's `start` script calls it. |
| **Portrait mobile frame sets** | `frames encode --mobile-src <dir>`, `encodeFrames()` in `lib/media.ts` | Phones get a separately composed portrait render instead of a downscaled crop of the landscape film. The two folders must hold the same number of frames, or encoding throws. Test: `test/media.test.ts`. |
| **"Seen visible" tracking** | `inpageScrollThrough()` and `inpageMeasure()` in `scripts/checks/inpage.ts`; `window.__deosSeen` | The scroll-through records, in a `WeakSet`, every text element that was visible at some scroll position. `hidden-content` skips those, so a caption that crossfades out of a pinned scroll sequence is not reported as stuck. Text shown for less than one scroll step (0.7 viewport) is still reported. Test: "scrollytelling: content shown somewhere in the scroll is not stuck". |
| **Upscaled-image checks on file pixels** | `inpageMeasure()` in `checks/inpage.ts` | The file's own pixel width comes from decoding `currentSrc` (with a `srcset`, `naturalWidth` is density-corrected and would mislead). For `object-fit: cover` the displayed width is the cover-cropped size (`max(box width, box height × aspect ratio)`), not the box width. An image is `upscaled` when its pixels are under 90% of that size × device pixel ratio; `contain` is exempt. Same test as above. |
| **Audits wait for a steady state** | `inpageSettle()` in `checks/inpage.ts`, called by `capture.ts` before the audit | Waits (≤ 3 s) until no finite CSS transition or animation has run for 300 ms. Scroll-driven JS (an eased sequence) flips classes a few frames after the scroll, so axe would otherwise measure a caption mid-fade and report a contrast failure that no reader sees. Verified on the demo site (two captures green after it); the fixture in "scrollytelling…" did not reproduce the late flip, so that part has no automated regression yet. |
| **`images-never-loaded` (blocker)** | `inpageMeasure()`; `findings.ts` (floor "content stuck hidden") | After a full scroll-through every lazy image has been near the viewport. One still pending is hidden from the browser's loader (a clip reveal or an opacity that never ran keeps it at zero visible area), so the reader never sees it. Planted in `fixtures/defects/`. |
| **`verify --build` builds first** | `verify` in `deos.ts` | The build used to run after the capture, so `verify --build` graded the previous export. It now builds, stops with exit 2 if the build fails (an old export is not evidence), then captures. |
| **Compressed static serving** | `serveStatic()` in `lib/server.ts`; `test/server.test.ts` | Text types are sent brotli (quality 5) or gzip by `Accept-Encoding`, like any production host; images, fonts and video as is. Without it Lighthouse measured uncompressed JS: the demo's mobile LCP read 5.2 s, then 2.9 s once compressed (same build). |
| **LCP cause in perf reports** | `runOnce()` in `lib/perf.ts` | Each Lighthouse summary records the LCP element (selector and snippet) and the `lcp-breakdown-insight` subparts (TTFB, load delay, load duration, render delay; observed trace timings, not the simulated LCP), so a slow LCP names its cause. |
| **Inner pages in `verify`** | `verify` in `deos.ts`; `state.pages` or `--pages /work/,/contact/` | Each listed path is captured at desktop and mobile (5 folds, same audit) into `runs/<id>/pages/<slug>/`; its findings join the receipt with the path in front, and count toward the floors. The critic can review more than the home page. |
| **`repeated-images` (minor)** | `inpageMeasure()`; `findings.ts` | The same picture shown twice on one page at one viewport: images over 120×80 px grouped by file family (`name-640.avif` and `name-1440.webp` are one picture). Planted in `fixtures/defects/`. Found by the critic first (hero, spread and project second image were one render). |
| **`bin/blender-exclusive`** | repo root | Runs one Blender job at a time on the machine: a `flock` on `/tmp/deos-blender.lock`, then a wait while any other `blender` process runs, then `exec`. Renders are RAM-bound; two scenes resident at once filled swap and got a third job OOM-killed (2026-11-09). Every render script and agent wraps its Blender calls in it. |
| **Recipes test** | `scripts/test/recipes.test.ts` | See §11. Every recipe demo is rendered at three settings, and the recipe index is checked against the folders. |
| **Blender scenery for the demo site** | `sites/atelier-north/design/assets/blender/` (`scenes.py`, `render-all.sh`) | Four procedural architectural scenes (pavilion, study, chapel, terraces) in Blender, wide and tall variants, plus 72-frame sequences, rendered with Cycles on CPU and seeded for determinism. Always invoked with `--python-exit-code 1`, because Blender otherwise exits 0 when the script raises. Outputs go to the gitignored `design/assets/raw/`, then through `bin/deos images optimize` and `frames encode`. |

Known gap: `enforce.writeScopes` in `state.json` is declared (§2 principle 6) but no hook reads it; the build gate
(`enforce.buildGate`, or `DEOS_GATES=off`) and the Stop check (`enforce.stopVerify`) are honoured. Wiring it means
adding an opt-out to a guardrail hook (`.claude/hooks/guard.ts`); that is left as a human decision (2026-11-09).
