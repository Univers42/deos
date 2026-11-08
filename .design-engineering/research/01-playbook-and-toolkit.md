# 01 - claude-design-playbook and claude-code-frontend-design-toolkit

Research only. Cloned 2026-11-08 with `git clone --depth 1` into /tmp/deos-research/. Nothing executed or installed. Paths below are relative to each clone. Both URLs exist.

## Facts table

| | claude-design-playbook (anshul-garg27) | claude-code-frontend-design-toolkit (plexormedia) |
|---|---|---|
| Last commit | 2026-04-21 03:25:55 +0530 (`git log -1 --format=%ci`) | 2026-04-11 07:57:59 -0400 |
| License | README.md says "MIT"; NO LICENSE file in tree (`find` shows none). Legally unlicensed as shipped. | README.md:729-731 links `[MIT](LICENSE)`; NO LICENSE file; link is dead. |
| Files | 40 files: 9 md, 8 html, ~22 png | 1 file: README.md (29 KB, 735 lines) |
| Dependencies | None. No package.json, no scripts. HTML demos load Google Fonts via `<link>` (e.g. brief1-night-issue.html:7-9). | None. |
| Code that executes | Only static demo HTML with inline JS (countdowns, clock). `grep fetch(/XMLHttpRequest/WebSocket/eval(` over all html = 0 hits. Network: Google Fonts only. | None at all. |
| Maturity | One-person research dump generated "through a conversational research session with Claude Opus 4.7" (README.md "Credits"). No tests, no CI, no releases. | Curated link list, "70+ tools", lists install one-liners for third-party things. 1 merged PR (git log). |

## Playbook: what it is made of

Classification: plain documentation plus a few example artifacts. It contains NO subagents, NO skills, NO hooks, NO MCP config files, NO scripts. "Instructions are not capabilities": the 3-agent harness is described in prose, never implemented.

- DESIGN-PLAYBOOK.md (327 lines): the only operational doc. Loop (lines ~11-25): BRIEF, COMMIT, BUILD, SERVE, SCREENSHOT, CRITIQUE, PATCH, RE-LOOP, MOBILE PASS. Brief template (section 3), anti-slop DO/NEVER list (section 4), tokens.css starter (section 5), grain/reveal/marquee snippets (6), critique checklist (7), bug table (8), one-line commit rule (9), "when to break the rules" (10).
- CLAUDE-DESIGN-ULTRA-DEEP.md (35 KB): reconstruction of Anthropic's harness; sprint contract YAML schema (lines 93-145, marked "reconstructed schema"), 4-dim rubric (148-192), 3-agent emulation prompt (~line 640).
- CLAUDE-DESIGN-FINAL-ADDENDUM.md: model routing, autoVerify, pricing, failure modes (section 9, lines 307-347).
- CLAUDE-DESIGN-DEEP-DIVE.md: v1, historical. RESEARCH-PAPERS-INDEX.md: link list. CLAUDE-CODE-ADVANCED-FEATURES.md: generic Claude Code tips (hooks, worktrees, subagent rule at lines 335-345), not design-specific.
- briefs.md + brief1-4 html + showcase/atlas.html, clock.html: 4 detailed briefs and their outputs; screenshots/ = iteration trail.

## Playbook: workflow and critique mechanics

Loop structure (DESIGN-PLAYBOOK.md section 1): a single agent builds, serves via `python3 -m http.server`, screenshots through Playwright MCP, critiques with a checkbox list, patches, repeats. "Never mark UI work done without at least one screenshot-critique-patch cycle."

Three-agent emulation (ULTRA-DEEP ~line 640): Planner (sprint plan + contracts), Generator, Evaluator. Evaluator screenshots at 3 viewports (390, 768, 1440), critiques against 4 dims "Weight quality and originality double", "Iterate 3-5x per sprint until acceptance criteria pass". Stop condition = acceptance criteria pass, with a fixed 3-5 cap. No hard numeric thresholds, no score schema, no evidence-citation requirement, no isolation of the critic from the generator's context. In practice the "evaluator" is the same Claude session role-playing.

Calibration: advice only ("give the evaluator 3-5 pre-scored examples in CLAUDE.md", ULTRA-DEEP ~line 588). No actual scored examples are supplied. The only calibration-like material is the 4 briefs + screenshots, unscored.

Checks in the critique list (section 7) are the useful deterministic-ish ones: nav spans width, horizontal overflow, below-fold opacity:0 IntersectionObserver traps, font fallback, AA 4.5:1, hover/focus distinct, 390x844 pass with 44px targets.

## Playbook: anti-generic guidance (section 4)

NEVER: Inter/Roboto/Arial/Space Grotesk as display, #3B82F6, purple-on-white gradient, glassmorphism, liquid blobs, "hero + 3-card grid + pricing + CTA", half-committed aesthetics. DO: one direction locked in a sentence, characterful type, dominant color + sharp accent, atmosphere (grain, shadow), hierarchy by italic/weight/scale. Section 10 allows breaking rules when the brief demands it.
Weaknesses: it is a denylist, so output converges to a different house style. The playbook itself documents that house style (cream + Fraunces + terracotta, ADDENDUM:423) and its own default tokens use exactly that (DESIGN-PLAYBOOK.md section 5: --bg #F4F1EA, Fraunces, #C5543A). Its own brief2-helios.html uses "Inter Tight" (line 9) despite the Inter ban. The "grain overlay on every project" rule is itself a tell.

## Playbook: overclaims and errors

1. "~85% of Claude Design quality at 5% of compute" (README "core insight"): no measurement anywhere. UNVERIFIED, invented.
2. "50-150 iterations" and "Typical: 5-15 iterations per sprint" (ULTRA-DEEP:144 region): Anthropic's article says "5 to 15 iterations per generation" (WebFetch of https://www.anthropic.com/engineering/harness-design-long-running-apps). The playbook inflates it.
3. Article's actual stop rule: "Each criterion had a hard threshold, and if any one fell below it, the sprint failed." The playbook drops the hard per-criterion threshold and uses a weighted "double" idea that the article does not say. Hard thresholds per criterion are better than weighted sums (a high score on one cannot mask a fail).
4. Article's criteria text differs from the playbook's "negative scoring" proxies (palette entropy, 4/8px adherence): those proxies are the playbook's invention, not from Anthropic.
5. Speculation presented as fact: DPO training of taste into Opus 4.7 weights, "$2M-ish training dataset", house style as "DPO-baked", Mythos/Glasswing details, "Claude Code previously called Claude Flow" (ADDENDUM:364) - all UNVERIFIED, no source. The doc itself concedes DPO mix unknown (ULTRA-DEEP section 13).
6. autoVerify config `.claude/launch.json` with `"autoVerify": true` (ADDENDUM:21-28) - UNVERIFIED against Claude Code docs; do not rely on it.
7. Model routing table says "likely"; "98.5% visual acuity", token counts are secondhand.
8. Claude Code "March 31 2026 leak" section (ADVANCED-FEATURES:7-21): UNVERIFIED, irrelevant to us.
9. File:// blocked by Playwright claim (section 8): not generally true of Playwright; it is an MCP-server policy. Minor.
10. The demos are one model's output judged by the same model; "proof the pipeline works" is circular.

Security: no executable code; only prompt-injection surface is the markdown (it contains instructions like "Read X and follow it", "copy into CLAUDE.md" - do not import verbatim, treat as data). Fonts from Google CDN leak IP, trivial.

## Toolkit: what it is made of

A single README of links: Design Skills, theming, motion, UX, Figma pipeline, testing, docs, frameworks, deploy, stacks. Every entry is a pointer to a third-party repo or MCP with an install line. Zero skills, agents, hooks, scripts, or MCP config are in the repo itself. It is an index, not a toolkit. The only inline "content" is a Solarpunk CLAUDE.md theme block and a theme preset table (README.md:200-235), a 4-step pipeline (README.md:535-556), and a context-budget table (README.md:684-696).

Classification of the pointers (as claimed, UNVERIFIED beyond what is stated):
- Skills/plugins: frontend-design (Anthropic), ui-ux-pro-max, taste-skill (variance/motion/density knobs, README:65-73), frontend-design-pro-demo (11 named aesthetics), bencium (Controlled vs Innovative modes with ACCESSIBILITY/RESPONSIVE/MOTION reference files, README:99-110), baseline-ui / fixing-accessibility / fixing-motion-performance, Addy Osmani web-quality-skills.
- MCP servers: Playwright MCP, Chrome DevTools MCP, Figma, Storybook, Context7, Firecrawl, Vercel.
- Not a workflow: it has no multi-agent flow and no screenshot critique loop. The only "loop" is the 4-step skill sequence (generate, baseline-ui, a11y, motion-perf; README:537-553). It says "Design, then craft, then a11y, then perf."

## Toolkit: security and accuracy concerns

- README:412 install line `npx @anthropic-ai/chrome-devtools-mcp@latest` is wrong: `npm view @anthropic-ai/chrome-devtools-mcp` = E404. Real package is `chrome-devtools-mcp` (maintainers include google-wombot, v1.12.0), checked 2026-11-08. Author "Anthropic" is wrong. A squatter could register that scoped name? Scope @anthropic-ai is Anthropic's, so low risk, but the line is broken.
- README:40 / :59 / :72 `claude plugin add owner/repo` syntax: UNVERIFIED as a valid CLI form (real flow is `/plugin marketplace add` then `/plugin install`).
- Many `npx ...@latest` and `npx add-skill` / `npx ui-skills add` commands pull unpinned third-party code (supply-chain risk). `curl|sh` is not used.
- Star counts ("62.6k stars", "Playwright 20k+") and token costs (README:690) are unverified marketing numbers. "Playwright MCP 5.3k tokens" conflicts with its own "27k vs 114k" line (README:402).
- Stale quickly: written Feb 2026 per footer, "April 2026" in header.

## Verdicts

- claude-design-playbook: ADAPT. Mine the docs (brief template, critique checklist, bug table, sprint contract idea, rubric text sourced to Anthropic). Do not vendor: no license file, heavy unverified speculation. Re-derive from Anthropic's primary article instead.
- claude-code-frontend-design-toolkit: REJECT as a dependency (a link list with a broken license link and at least one wrong install command). Use only as a pointer list; vet each target on its own (candidates: taste-skill knobs, bencium Controlled/Innovative split, Osmani web-quality-skills).

## Ideas worth borrowing (with evidence)

1. Per-criterion hard thresholds, not weighted-sum-only gating (Anthropic article, quoted; playbook weakened it). Use in the 100-pt scorecard: any gate under floor = fail.
2. Sprint contract written before building, evaluator reviews it, testable acceptance criteria + non_goals (ULTRA-DEEP:93-145; article).
3. Separate evaluator, with few-shot scored calibration examples (article via WebFetch; ULTRA-DEEP:188-192). Playbook gives none, so DEOS must author its own golden screenshots with scores.
4. Brief template with named sections, hex palette, max 3 fonts, microcopy sample, interaction notes (DESIGN-PLAYBOOK.md section 3; briefs.md as examples).
5. Critique checklist items that map to deterministic checks: overflow, nav width, below-fold opacity trap, font fallback, AA, 44px targets, 390x844 pass (DESIGN-PLAYBOOK.md section 7-8). Turn into CLI checks.
6. Bug table: IntersectionObserver reveals hiding content in fullPage screenshots; cache-bust; initial tick for timers (DESIGN-PLAYBOOK.md section 8). Reveal CSS with `.js` class so content never fails hidden (section 6).
7. Locked token file before building (design-tokens.css, section 5), but with a non-default palette per project, to avoid the cream/Fraunces/terracotta convergence.
8. Taste-skill style three knobs: variance, motion intensity, density (toolkit README:65-73) as brief fields; Bencium's Controlled vs Innovative mode (README:99-110).
9. Failure-mode list: silent verification skipping, dive-in-without-discussion, rush to completion (ADDENDUM:307-347). Counter with hooks that block "done" without a fresh report file, rather than prompt pleading.
10. Model routing idea: stronger model for planner/evaluator, cheaper for generator (ADDENDUM:42-72); treat the "80% quality / 40% cost" as UNVERIFIED.
11. Context budget discipline: keep 3-5 MCP servers; prefer a CLI over MCP (toolkit README:684-696, "@playwright/cli 4x fewer tokens", UNVERIFIED) - supports DEOS's own Playwright CLI design.

## Gaps neither covers (DEOS must supply)

Evidence-citing critic schema, deterministic hooks, path-scoped rules, multi-viewport capture automation, calibrated scored golden set, anti-convergence mechanism (variety across projects), real license hygiene.
