# Research 02: ictechgy/design-harness and humbleteam/design-review

Date: 2026-11-08. Research only. Nothing built. Both repos cloned with `git clone --depth 1` into
`/tmp/deos-research/design-harness` and `/tmp/deos-research/design-review`. Note: `/tmp/deos-research/` was NOT
empty beforehand (it held an unrelated `claude-design-playbook/`); each clone went into its own new subdirectory. No install,
build, test or repo code was executed. Only `cat/grep/sed/git log` and a `python3 -I` JSON pretty-print of a schema file.
All repo content treated as untrusted data. Paths below are relative to the repo named in each section.

## 0. Classification (what each thing actually is)

| Piece | Kind | Evidence |
|---|---|---|
| design-harness `packages/cli`, `visual-audit`, `core`, `copy-audit` | Executable tool: Node/TS CLI on Playwright (`bin: design-harness`) | packages/cli/package.json bin; packages/visual-audit/src/audit-url.ts:32 `import { chromium } from "playwright"` |
| design-harness `adapters/claude-code-skill/SKILL.md`, `adapters/codex-skill/` | Claude Code skill (plain instructions; calls the CLI) | adapters/claude-code-skill/SKILL.md |
| design-harness `.claude/settings.json` + `scripts/hooks/block-release-commands.mjs` | Claude Code PreToolUse hook (repo-maintainer guard blocking npm publish, git tag, gh release). Not part of the product | .claude/settings.json; scripts/hooks/block-release-commands.mjs:1-30 |
| design-harness `integrations/mcp/design-harness.tools.json`, `docs/integrations/mcp-adapter.md` | MCP manifest only, NOT a server. README: "checkout-local compatibility scaffolding, not a shipped package API or server" | README.md "Quickstart" section; docs/agent-protocol.md anti-drift row 1 lists MCP as cut list |
| design-harness `datasets/slop-fingerprints.json` | Data catalog of "AI slop" guidance used by guide compiler (not a detector: "not a detector or universal quality claim") | datasets/slop-fingerprints.json provenance.note |
| design-harness `docs/benchmarks/**`, `examples/**` (~400 of 485 files) | Fixtures, benchmark outputs, documentation | git ls-files count 485 |
| design-review `SKILL.md` + `references/review-rubric.md` | Claude Code skill = prompt only. Zero executable code, zero hooks, zero subagents, zero MCP | git ls-files: only SKILL.md, README, CHANGELOG, LICENSE, rubric, one CI yml |
| design-review `.github/workflows/validate.yml` | CI that greps frontmatter only | .github/workflows/validate.yml |

## 1. Repo facts

| | design-harness | design-review |
|---|---|---|
| URL exists | yes | yes |
| License | Apache-2.0 (LICENSE line 1-2 "Apache License Version 2.0"; package.json "license") | MIT, "Copyright (c) 2026 Humbleteam" (LICENSE:1-3) |
| Last commit (`git log -1 --format=%ci`) | 2026-08-08 23:51:06 +0900 | 2026-11-08 13:57:23 +0100 (today) |
| Version | 0.6.4 (package.json); ROADMAP says v0.6.4 released 2026-07-29 and post-release work unreleased | SKILL changelog 1.14.0 (2026-11-08); first 1.0.0 2026-07-12 (CHANGELOG.md:114) |
| Size | 485 tracked files; ~38.7k lines of src .ts (incl. tests) | 669 lines total, 3 content files |
| Stars/forks/npm downloads | UNVERIFIED (shallow clone, no network API calls made) | UNVERIFIED |
| Total commit count | UNVERIFIED (depth 1) | UNVERIFIED |

### Dependencies (design-harness)
- Runtime: `playwright ^1.49.1` (visual-audit), `yaml ^2.9.0` (cli), workspace packages. `copy-audit` optionally uses `kiwi-nlp@0.23.0` (Korean morphology) from a locally supplied, SHA-256-verified model dir, opt-in only (packages/cli/README.md "Korean particle morphology").
- Toolchain: node >=22, pnpm >=11.7 (package.json engines), TypeScript, vitest.
- No postinstall/preinstall scripts in the root package.json (grep "postinstall|preinstall|install" found only `playwright:install` script, an explicit manual command: package.json:75). Lockfile pnpm-lock.yaml; `scripts/check-deps-policy.mjs` blocks ToS-restricted deps.
- design-review: no dependencies at all.

### What executes / network calls
- design-harness: launches headless Chromium, navigates to the given URL only. `assertLocalHttpUrl` (packages/core/src/input-policy.ts:18-48) rejects anything but http(s) on localhost, *.localhost, 127.0.0.1, ::1, and rejects credentials in URLs. So it cannot audit a public site by design. grep for `fetch(|http.request|https.` in packages/*/src and scripts found no hits; the `compare` command is documented as doing "no browser launch, URL validation, ... network access, telemetry" (docs/output-contract.md). Telemetry: none found (UNVERIFIED beyond grep).
- `design-harness loop --agent-cmd '<cmd>'` spawns arbitrary shell code with caller permissions: "no sandbox or network boundary" (docs/output-contract.md, Bounded Loop section; packages/cli/src/agent-command.ts:1 `spawn`).
- `design-harness guide compile` writes into AGENTS.md / CLAUDE.md / DESIGN.md in the target repo between markers (docs/agent-protocol.md "High-authority guide materialization"). That is a prompt-injection-adjacent write surface; the repo mitigates with containment, markers, locks, rollback. Not needed for DEOS.
- design-review: nothing executes. The skill says "URL: fetch and render it if you have that capability" (SKILL.md Step 2a), so it delegates to whatever tools the host agent has.

### Security concerns
- design-harness: low for a localhost-only tool. Watch: (a) `loop --agent-cmd` is arbitrary exec; (b) repo ships its own `.claude/settings.json` hook, which runs `node scripts/hooks/block-release-commands.mjs` if you open Claude Code inside that repo (harmless content: read it, only a regex deny-list that exits 2). (c) CLAUDE.md/AGENTS.md in the repo are instructions for its own contributors; we ignored them. (d) Playwright browser download is a network fetch at install time (a normal upstream concern). (e) Rendering untrusted pages in Chromium: normal browser risk.
- design-review: prompt-injection surface only. A URL/HTML artifact the agent fetches can carry instructions; the skill has no guard against it (grep "inject|untrusted" SKILL.md: none found; UNVERIFIED by full read of the long lines, which I truncated to 600-900 cols).

### Maturity
- design-harness: serious engineering. Closed JSON schemas (`additionalProperties:false`), enum lockstep check, good/bad HTML fixture pair per check (examples/ui-quality-fixtures/*-good/bad.html), calibration TP/FP/FN gates, a CI `validate` script of ~25 sub-checks (package.json scripts.validate), benchmarks that disclose limits. But pre-1.0 (0.6.4), solo-looking maintainer, Korean-market focus pulling in much of the code, extreme documentation density (many claims tied to dated measurements). Desktop+mobile only; no interaction.
- design-review: version number is inflated by 14 minor releases of editing the same prompt; changelog entries (CHANGELOG.md:1-60) are mostly re-derivations of counts (cap of 6, 5, 3). Real content is ~230 lines of prompt. No evidence of testing or evals (UNVERIFIED: no eval files in tree). Marketing-driven (README links 10 sibling skills, agency self-promo README.md:239-255).

## 2. design-harness: automated checks (exact list, implementation, thresholds)

Source: packages/visual-audit/src/checks.ts (`findingsFromMeasurements`, checkName at lines 195-946), browser collectors in packages/visual-audit/src/browser-measurements.ts (all run via `page.evaluate`), criteria registry packages/core/src/criteria.ts. All are DOM queries + `getComputedStyle` + `getBoundingClientRect`. Severity/confidence from checks.ts.

| checkName (criterion id) | Implementation and threshold | Sev/Conf, tier |
|---|---|---|
| blank-render (render.meaningful-content.present) | `document.body.innerText.trim().length===0` AND no visible text elements (browser-measurements.ts:589-590; checks.ts:975) | critical, short-circuits all other checks |
| horizontal-overflow (responsive.horizontal-overflow.none) | `max(documentElement.scrollWidth, body.scrollWidth) > viewportWidth + 2` (checks.ts:979-982) | medium, deterministic |
| text-clipping (visual.text-clipping.none) | visible element with innerText, `overflow-x/y` hidden or clip, and `scrollWidth>clientWidth+1` or `scrollHeight>clientHeight+1` (browser-measurements.ts:458-462) | medium |
| dom-contrast-risk (a11y.text-contrast.minimum) | WCAG ratio with alpha compositing of fg and backdrop layers up to opaque ancestor; threshold 3:1 if font >=24px or >=18.66px & weight>=700, else 4.5:1 (measurement-primitives.ts:879-881, 949-957); oklch/oklab/srgb parsed; skips (not passes) on bg-image, backdrop-filter, opacity!=1, mix-blend-mode, filter, out-of-flow w/o opaque layer, unparsed color spaces; records skips in `contrastCoverage` (docs/criteria-and-checks.md "Text Contrast Coverage") | medium |
| missing-accessible-name | interactive element without usable name (visible text/aria-label/labelledby) | medium |
| missing-form-label | form control w/o programmatic label | medium |
| missing-image-alt | img with no alt attr (empty alt accepted as decorative) | medium |
| empty-heading / heading-level-skip / duplicate-h1 | ordered `headingIssues`, shared cap of 5 (criteria-and-checks.md "Finding cardinality") | medium; dup-h1 low |
| page-lang-missing (a11y.language.page-lang) | `<html lang>` empty | high |
| missing-main-landmark | no `<main>`/role=main | medium |
| ambiguous-repeated-label | same interactive label reused N times | low/low heuristic |
| tap-target-risk (a11y.target-size.minimum, WCAG 2.5.8) | target <24x24 CSS px, with conjunctive Spacing exception (24px circle, rect test + circle test); inline text-flow targets exempt; UA-control/Equivalent/Essential exceptions deliberately not implemented and documented as recall holes (criteria-and-checks.md "Target Size") | medium |
| fixed-width-risk | only when viewport width <=480: visible element with `rect.width > vw+2` or `scrollWidth > vw+2` (browser-measurements.ts:3144-3156) | low/low |
| sticky-obstruction-risk | position fixed/sticky, intersects viewport, height >=22% viewport AND width >=50% (3158-3174) | low/low |
| excessive-line-length (readability.line-length.reasonable) | text >160 chars and estimated chars/line = width/(fontSize*factor); factor 0.52 Latin, 1.0 if >50% CJK; threshold 95 Latin, 60 CJK (3190-3213) | low/low |
| korean-line-break-risk | computed `word-break` not keep-all on Korean text | medium/high |
| form-error-association-risk | `:invalid`/aria-invalid control without aria-describedby/errormessage | medium |
| color-only-state-risk | `[class*=error|danger|success|warning]`/`[data-state]` elements with no text, no accessible name, no role/aria-live (3314-3329) | low/low |
| disabled-without-explanation | disabled control with no aria-describedby/title and <12 chars of nearby parent text (3331-3342) | heuristic |
| status-live-region-risk | status/toast/alert/loading/saving class or aria-busy with status keyword (EN + KO) but no live-region semantics (3344-3366) | heuristic |
| modal-focus-risk | dialog[open]/role=dialog/aria-modal lacking aria-modal=true or focusable descendant (3368-3373) | heuristic |
| custom-control-semantics-risk | onclick / role=button|link|checkbox|switch|tab on non-native element lacking role, tabindex or name (3375-3381) | heuristic |
| moving-content-control-risk (a11y.moving-content.controls) | autoplay video/audio/marquee w/o controls, or `animation-iteration-count` infinite or >1 with duration>0, w/o `[data-design-harness-motion-control]` ancestor (3383-3400) | heuristic |
| repeated-visual-weight-risk (hierarchy.visual-weight.priority-risk) | card/panel/tile/metric/section/article/aside elements, >=120x72 and >=8000 px2, within 1.25 viewport heights; >=6 with area within 0.8x-1.25x of each other and stddev/mean <=0.18 => "flat hierarchy" prompt (2954-2999) | low/low, needs-review, score-exempt |
| saturated-color-noise-risk | visible boxes >=32x18 & >=1500px2 with bg alpha>0, HSL saturation >=0.55, lightness 0.22-0.86; >=8 boxes spanning >=4 30-degree hue buckets (3002-3033) | needs-review |
| checklist-state-visibility-risk | checked vs unchecked row treatments too similar/inconsistent | needs-review |
| ambiguous / project-contract checks (opt-in via `--guide`) | unapproved-font-family (computed families vs declared union), off-palette-color (exact RGBA8 match to DTCG tokens on text/bg/border), off-scale-spacing (4 margins, 4 paddings, 2 gaps vs declared scale; Typed OM used so `auto`/`normal` are skipped, not guessed) | low/high project-contract risk, max 5 groups/viewport |
| budgets (opt-in, no defaults) | typography-variant-count-budget (distinct family/size/weight/style tuples), palette-count-discipline (distinct RGBA8 + 30-degree OKLab hue cover), density-complexity-budget (visible content elements + text-flow connected components) | research-emerging, heuristic risk |
| placeholder-leak, josa-hedge, glossary/banned-phrase (opt-in `--copy`) | placeholder-leak = Mustache `{{x}}`, ICU args, TODO/Lorem markers in rendered text; others need user config | deterministic failure (placeholder), risk (rest) |
| render-failure | HTTP >=400, nav timeout (default 15 s), screenshot failure (checks.ts:929, audit-url.ts:205-250) | critical presumably (UNVERIFIED severity) |

Other captured evidence: `layoutMetrics` per viewport (distinct margin/padding/gap/radius/line-height/letter-spacing value counts, up to 5000 elements, "measurement not a check", criteria-and-checks.md "Raw layout metrics"), text inventory (selector, text, region, fontSize, weight, role, nearestLang), Playwright ARIA snapshot (audit-url.ts:117,1217), per-check `findingCoverage` (detected count vs emitted samples vs omitted).

NOT checked (grep confirmed no match): console errors / pageerror / failed requests (grep "console|pageerror|requestfailed" in visual-audit/src returned nothing), performance/Core Web Vitals, keyboard/focus order traversal, hover/focus states, image natural-size vs display, font-load, CLS, reduced-motion, dark mode.

## 3. design-harness: screenshot strategy

- Default viewports: only two. desktop 1440x900 dpr1 non-mobile; mobile 390x844 dpr2 isMobile=true (packages/core/src/viewport-presets.ts:3-20). Overridable via `viewportPresets` option and a viewport-preset schema (packages/core/schemas/viewport-preset.schema.json); CLI flag existence UNVERIFIED.
- One fresh `browser.newPage` per viewport (audit-url.ts:185-193). Navigation `waitUntil:"domcontentloaded"`, 15 s timeout (audit-url.ts:144,203-206).
- Screenshot is `fullPage:false` (viewport only), one retry on failure (audit-url.ts:~255-268). So below-the-fold is never imaged. Many collectors restrict to `rect.top < viewport.height*1.25`, consistent with that.
- Lazy loading: NOT handled. Grep for `networkidle|waitForLoadState|scroll|lazy|waitForTimeout|route(` in packages/*/src returned no hits. Animation: NOT handled for capture (no `reducedMotion`, no `animations:"disabled"`, grep no hits); it only flags infinite/multi-iteration CSS animations as an a11y risk. Screenshot-taken-at-DOMContentLoaded means hydrated SPAs can be captured blank/partial; the blank-render check exists partly because of this (message tells the agent to check "loading states").
- Screenshot is taken BEFORE measurements, and the same page state is measured, so screenshot and DOM numbers refer to the same moment (audit-url.ts order: goto, marker, screenshot, collectViewportMeasurements).
- Each screenshot gets an evidence id `screenshot-<viewport>`, all findings reference it via `evidenceRefs` (minItems 1).

## 4. design-harness: report format

Output tree: `metadata.json`, `audit.json`, `report.md`, `report-manifest.json`, `screenshots/<viewport>.png` (docs/output-contract.md). Schema version "0.2", JSON Schemas in packages/core/schemas/ (audit-result, finding, critique, metadata, report, viewport-preset...).

Finding schema (packages/core/schemas/finding.schema.json): required `id, category, severity, confidence, viewport, evidenceRefs(minItems 1), problem, recommendation, checkName`; optional `selector, region{x,y,width,height}, criterionId, sourceRefs, determinism, resultKind, runtime, observed, expected, humanReviewRecommended`. Closed (`additionalProperties:false`).
- category enum: layout, hierarchy, interaction, accessibility, content, responsiveness, visual-polish, task-fit.
- severity: low|medium|high|critical. confidence: low|medium|high.
- determinism: deterministic|heuristic|subjective. resultKind: failure|risk|needs-review. runtime: static-dom|computed-style|viewport-sweep|interaction-simulation|human-review|model-judged.

Critique schema (the LLM-judge hook, critique.schema.json): required `schemaVersion, harnessVersion, id, auditRunId, summary, evidenceRefs(min 1), recommendations(min 1), createdAt`, optional `provider`. Rendered under "Optional Subjective Critique" (core/src/report.ts:32). Notably it is far thinner than the finding schema: no per-recommendation severity/category/selector.

report.md sections (examples/reports/semantic-a11y-bad/report.md): Run Summary; Advisory Score (e.g. "51.4/100 (blocked)", plus verdict and disclaimer); Findings split into "Deterministic Findings: Failures / Risks", "Heuristic Review Prompts" tables with columns ID|Severity|Confidence|Category|Viewport|Determinism|Result|Criterion|Problem|Evidence; Source-Backed Criteria (criterion id, tier, description, source URLs with strength); Evidence Links (screenshot paths, measurement JSON, text inventory, aria snapshot); Recommendations (one line per finding, with criterion + evidence ids); "Iteration Prompt Scaffold" (a ready-to-paste fenced prompt listing findings grouped by theme: semantics/structure/..., ending "After revising, rerun the audit and compare"); Optional Subjective Critique.

Example finding (from the sample audit; paraphrased from checks.ts:195-215 shape): `{id:"finding-desktop-blank-render", category:"layout", severity:"critical", viewport:"desktop", selector:"body", evidenceRefs:[...], problem:"...", recommendation:"...", checkName:"blank-render", observed:{textLength, meaningfulElementCount}, expected:"Meaningful visible content is present."}`. The `observed`/`expected` pair is the part worth copying.

## 5. design-harness: severity, priority and scoring

- Two orthogonal axes: severity (low..critical) and an EPISTEMIC tier = sourceStrength x determinism x resultKind. Matrix is "ceiling semantics, downgrading always allowed", enforced by `pnpm check:criteria-policy` and `integrity.ts` (docs/criteria-and-checks.md "Source Strength Rules"; agent-protocol anti-drift table "Never. The determinism matrix is the product").
- Source strengths: official-testable | official-pattern | industry-heuristic | research-emerging | philosophical | project-contract. Only official-testable may yield deterministic pass/fail wording.
- Score "epistemic-criterion-max-v2": start 100, deduct per finding by severity x confidence, weighted by tier: deterministic failure 1.0, deterministic risk 0.6, heuristic risk 0.25, needs-review 0 (score-exempt). Only the MAX deduction per criterion (grouped by criterionId, else checkName) counts, so 40 repeats or two viewports do not stack. Score record carries `totalDeduction`, `saturated` (docs/criteria-and-checks.md "Advisory Score Weights"). The sample shows "51.4/100 (blocked)" for 12 deterministic risks.
- Fix priority for agents (adapters/claude-code-skill/SKILL.md "Revision Priority"): 1 render/blank failure, 2 deterministic failures, 3 deterministic risks high/medium confidence, 4 semantic a11y and interaction-state risks with concrete selectors, 5 heuristic needs-review after confirming product context, 6 subjective critique.
- "Precision over recall": ship unproven heuristics as informational, promote only after calibration (agent-protocol.md "Decision principles").

## 6. design-harness: critique prompt and heuristics

There is NO critique prompt for a model judge in the product. The tool is explicitly "not a black-box design judge" (README). The only LLM-facing prompts: the report's Iteration Prompt Scaffold, the adapter SKILL, and `docs/agent-protocol.md`. Judge findings are by rule `needs-review` and score-exempt: "Let the LLM judge affect the score -> Never ... This boundary is the differentiation" (agent-protocol.md anti-drift table). Cited sources (CRITERION_SOURCES, criteria.ts:3-155): WCAG 2.2, ISO 9241-210, NN/g ten heuristics, GOV.UK layout, IBM Carbon a11y, Shopify Polaris a11y, arXiv 2605.02729 (agent-usability heuristics, flagged research-emerging, "do not use for pass/fail"), Vitsoe good design, CSS Text 3, Dyson & Haselgrove 2001, Ivory/Sinha/Hearst 2001, O'Donovan 2011, Reinecke 2013, Miniukovich 2020. No Gestalt, Fitts, Hick.
"Do not build" list with peer-reviewed reasons (criteria-and-checks.md "Do Not Build"): hue-harmony scoring (O'Donovan 2011: 52% inter-rater agreement), symmetry/center-of-mass balance scoring (Silvia & Barona 2009), scored Korean readability. Aesthetic metrics explain only ~30-50% variance (Reinecke 2013 adj R2 .48; Miniukovich & De Angeli 2015 49%/32%). I did not open those papers: UNVERIFIED that the numbers are quoted correctly.

## 7. design-harness: evidence discipline

- Every finding must carry >=1 `evidenceRefs` id resolving to a screenshot/measurement/text-inventory/aria-snapshot asset (schema minItems 1; packages/core/src/report-evidence-links.test.ts exists; integrity.ts, 304 lines, validates).
- `observed` vs `expected` on findings; criterion ids with `sourceRefs`.
- Coverage honesty: a skipped element is "not a passing element"; `evaluatedElementCount` distinguishes "looked and found nothing" from "never looked"; partial audits exit 2; truncation emits notices (docs/criteria-and-checks.md).
- Report copy guardrails forbid "WCAG compliant", "accessible", "good design" etc. (`validateReportCopyGuardrails`, criteria-and-checks.md "Report Copy Guardrails").
- Every check requires a good/bad fixture pair and a unit test (criteria-and-checks.md "Adding A Check").
- Reproducibility: `compare --before --after` keys deterministic failures by `[criterionId, checkName, viewport, selector]` (docs/output-contract.md).

## 8. design-harness: how an agent consumes the report to fix

Loop: brief -> implement -> `design-harness audit --url ... --out runs/<id>` -> read `audit.json` + `report.md` -> one focused revision pass -> re-audit into a NEW dir -> `compare` (adapters/claude-code-skill/SKILL.md "Workflow"). Automated variant: `design-harness loop --until deterministic-failures==0 --max-iters N --agent-cmd '<cmd>'`; audit 000 is baseline; stops on converged / no-progress (SHA-256 `failure-progress-v1` over sorted failure tuples) / max-iters / partial (exit 2) / agent-timeout; writes `loop-summary.json` (docs/output-contract.md "Bounded Loop Artifacts"). Exit codes: 0 clean/converged, 1 errors, 2 partial, 3 no-progress/max-iters.
Agent rules in the adapter: do not invent a parallel critique structure; consume the files; keep deterministic/heuristic/subjective separate; do not treat heuristic as failure without human review.
Measured effect: `docs/benchmarks/obedience-repeated-v1/report.md`: 72 executions (2 synthetic cases x 3 reps x 12 coordinates incl. Claude haiku/sonnet/opus and a Codex model), 72 deterministic-closure, 71 closure+preservation, 288 initial failures to 0. The report itself disclaims generalization, significance and design quality. Treat as "agents can close deterministic a11y/overflow failures on synthetic fixtures"; it says nothing about taste. I read the summary only, not results.json (530 KB).

## 9. design-review: what it is

A single prompt-only Claude Code skill. Frontmatter name/description (SKILL.md:1-4). 4 modes chosen by 2 facts (artifact attached? decision question?) in order: comparison > grounded advisory > review > advisory (SKILL.md Step 1).

Review mode (Step 2):
- Score 0-4 first: 0 broken (basic a11y/hierarchy/trust violated, rebuild), 1 significant rework (>=5 heuristic violations, generic/placeholder copy, flat hierarchy), 2 needs work (sound structure, weak craft: typography, spacing, contrast), 3 solid with 1-3 polish items, 4 ship-ready (SKILL.md:41-45; references/review-rubric.md table).
- Tie-break between bands: "the cost of the fix decides the band; the number of violations does not"; a count is evidence not threshold; one task-blocking or a11y-floor violation can be 0/1 alone; score over everything found, report at most 6 (rubric "Choosing one band when two of them fit").
- At most 6 issues, ranked by impact, no minimum; each exactly 3 lines: Before (observable fact), After (fix doable in under an hour), Why (exactly one citation + one phrase) (SKILL.md Step 2c/2d). Closing "Fix this first:" paragraph.
- Output template: `## <Artifact> - score X/4` / `### 1. <title>` / `- **Before:** ... - **After:** ... - **Why:** ...` / `**Fix this first:** ...`.
Comparison mode: score each, shared dimensions (max 5, no floor), table `| Dimension | A | B | Edge |`, always name winner, "what would change the call", 0-3 fixes for winner only, columns in arrival order never score order, before/after pair keeps "before" first.
Advisory / grounded advisory: one-sentence recommendation + max 5 claims each with one citation; grounded mode adds "What in the artifact decided it".
Edge-case table: blurry screenshot -> say so and ask; unreachable URL -> ask for screenshot; never infer an element not visible.

Heuristics cited: Nielsen's 10 (compact table, own wording, "Cite as `Nielsen heuristic #<n> - <name>`"), WCAG 2.2 by SC number (examples SC 1.4.3, SC 2.5.8), named platform guidelines (Apple HIG, Material). No Gestalt (grep for gestalt/fitts/hick in SKILL.md and README returned only Apple/Material hits). Rule: "Do not cite a source you have not actually checked the design against... otherwise it is a taste preference" (rubric end). "Never invent a source, a study, or a statistic" (SKILL.md Rules).

Evidence-basis: only the prose rule that `Before` must be an "observable fact" with an example ("12 UI elements sit inside a single 320px-wide card with no grouping"), one citation per claim, no hedging. No machine enforcement; no screenshot region/coordinates; nothing validates that the cited heuristic matches. Agent consumption: none defined; output is a human-readable markdown block, After lines are meant to be "concrete enough to hand to a developer ... with no follow-up question".

## 10. Ideas I would not have thought of (borrowable)

1. Epistemic tier on every finding (sourceStrength x determinism x resultKind) with downgrade-only ceilings; only deterministic+official-testable may say "fail". (docs/criteria-and-checks.md; core/src/criteria-policy.ts)
2. Score counts only the MAX deduction per criterion, so repeats across viewports/elements do not multiply. (criteria-and-checks.md "Advisory Score Weights")
3. Skipped != passed: contrast check records `contrastCoverage` and emits nothing when opacity/filter/blend/bg-image make it unmeasurable. (same doc, "Text Contrast Coverage"; measurement-primitives.ts)
4. Subjective/LLM findings are `needs-review` and score-exempt; the critic can never move the deterministic score. (agent-protocol.md anti-drift)
5. Progress fingerprint (SHA-256 of sorted failure tuples) to detect "agent made no progress" in a fix loop. (docs/output-contract.md)
6. observed/expected fields + selector + region on each finding, plus exact pre-cap counts (`findingCoverage`) so truncated samples are honest.
7. Cost-of-fix tie-break for rubric bands (design-review rubric) to stabilise subjective scores across runs.
8. Flat-hierarchy heuristic: >=6 similar-area cards (area ratio 0.8-1.25, stddev/mean <=0.18) in the first 1.25 viewports (browser-measurements.ts:2954-2999); saturated-colour noise: >=8 saturated boxes over >=4 hue buckets (3002-3033). These are rare attempts at machine-detecting "template-y" layouts; they are low-confidence prompts only.
9. Layout-metrics distribution (distinct margin/padding/gap/radius values) as a measure of scale discipline, with the documented lesson that a 2-value spacing scale makes 79-91% of real values "off-scale" (criteria-and-checks.md "Rendered Spacing Contract").
10. "Do Not Build" list backed by literature (hue-harmony, symmetry scores): saves effort.
11. Good/bad fixture pair per check as the merge gate; calibration TP/FP/FN gate.
12. Precision over recall: ship unproven checks informational; "banner blindness" rationale.
13. Report copy guardrails: lint the report text itself for overclaiming.
14. Machine > prose: "To make something hold, write a check/hook/CI script" and rule-writing convention: every rule names its enforcement or is tagged prose-only (agent-protocol.md). Matches DEOS goals.

## 11. What they get wrong or lack (for DEOS)

design-harness:
- Only 2 viewports (we need 5); viewport-only screenshot; no full-page; no lazy-load scroll-through; no animation/reduced-motion freezing; `domcontentloaded` only (no settle). Greps cited in section 3.
- No console-error, failed-request, performance, or keyboard/focus checks; no interaction states (hover/focus), despite `interaction-simulation` runtime enum value existing (the "interaction" checks are static DOM heuristics).
- localhost-only by design (input-policy.ts:18-48), fine for DEOS dev-server but blocks auditing references/competitors.
- Class-name-substring selectors (`[class*='card']`, `[class*='error']`) are brittle and framework-dependent (browser-measurements.ts:2955-2962, 3315-3321). False negatives on Tailwind/CSS-modules.
- "Template/slop" detection is guidance text, not detection (slop-fingerprints.json note). The visual-weight and colour-noise heuristics are crude and low-confidence. Nothing assesses typographic quality, rhythm, imagery, motion, or originality, i.e. the core DEOS "premium, non-template" goal.
- Subjective critique schema is minimal (summary + string recommendations, no per-item severity/selector/screenshot region); it can't carry a rubric score, so DEOS must define its own.
- Hard-coded EN+KO bias (Korean josa/register work is large share of code, irrelevant to DEOS).
- Heavy: 38k lines, strict YAML parser, guide transaction/locking machinery for writing into AGENTS.md, which DEOS does not need.
- Pre-1.0, single maintainer evidence (UNVERIFIED), schema `0.2`; MCP is only a manifest.
- Score is "advisory" and deductions are hand-picked (UNVERIFIED calibration of the numeric weights).

design-review:
- Pure prompt: no capture, no measurement, no schema, no verification that Before facts are true or citations match. Run-to-run consistency is asserted, not measured (no evals found).
- 0-4 integer scale is coarse; DEOS needs weighted 100-pt with per-dimension sub-scores.
- Over-engineered prose: CHANGELOG 1.10-1.14 spends releases deriving why caps are 3/5/6 (CHANGELOG.md:1-60). Instruction length harms adherence by the other repo's own evidence (agent-protocol.md rule-writing convention).
- Evidence rule is "observable fact" in words only; no required screenshot region, viewport, or file reference.
- Heuristic set is only Nielsen + WCAG + platform guidelines: weak for visual craft (no typographic scale, grid, spacing rhythm, Gestalt, motion).
- "Score generously when design serves stated goals" invites leniency bias in an LLM judge.
- URL fetch relies on host capability; no injection defense.

## 12. Verdicts

- design-harness: ADAPT (borrow architecture and specific checks; do not vendor). Apache-2.0 allows reuse with attribution/NOTICE. Reasons: strongest source of a deterministic check set and finding schema, but 2 viewports, no lazy-load/animation handling, no console/perf, localhost-only, large Korean/guide machinery. Option: implement DEOS CLI fresh in Playwright using its collectors as reference (respect license), or run it as an auxiliary external tool (`npx @design-harness/cli`) only after reviewing; not recommended as dependency.
- design-review: ADAPT (lightly) / do not integrate as-is. MIT. Take the structure ideas (score-first, cost-of-fix tie-break, Before/After/Why with one citation, caps with no padding, comparison mode, "fix this first"); rewrite them as the critic subagent's prompt tied to screenshot paths and the harness's finding schema. Do not install the skill: it is prose with no capabilities.
