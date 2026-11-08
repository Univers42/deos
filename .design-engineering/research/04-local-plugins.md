# 04 - Local design plugins and skills (read-only survey, 2026-11-08)

Roots: C=~/.claude/plugins/cache, K=~/.claude/skills. Nothing was modified or executed.
`local-plugins/` holds only `data-analyst-marketplace` (irrelevant to design).
Version dirs: U=C/ui-ux-pro-max-skill/ui-ux-pro-max/2.6.2, D=C/univers42/devil/1.1.1, F=C/claude-plugins-official/frontend-design/1.1.1, M=C/claude-plugins-official/modern-web-guidance/0.0.194.

## 1. ui-ux-pro-max (nextlevelbuilder) - MIT
- License: MIT, U/.claude-plugin/plugin.json:"license": "MIT"; U/LICENSE:1-3 "MIT License, Copyright (c) 2024 Next Level Builder". (ui-styling has its own LICENSE.txt.)
- Kind: instructions + data + executables. 7 skills in U/.claude/skills/: ui-ux-pro-max, design, design-system, ui-styling, brand, banner-design, slides. Plugin is 15 MB (mostly CLI installer, 17 platform templates, preview HTML).
- Main skill: U/.claude/skills/ui-ux-pro-max/SKILL.md (679 lines). `data/` and `scripts/` there are symlinks into src/.
- Data (real row counts, `wc -l` minus header), in U/.claude/skills/ui-ux-pro-max/data/:
  styles.csv 84 rows (22 cols: keywords, colors, effects, best-for, do-not-use-for, AI prompt keywords, CSS keywords, checklist, CSS vars); colors.csv 160 (product type -> 19 hex tokens incl. on-colors, ring, notes); typography.csv 73 pairings (heading/body/Google URL/CSS import/Tailwind config); ux-guidelines.csv 98 (Category, Issue, Do, Don't, good/bad code, Severity); ui-reasoning.csv 161 (category -> pattern, style priority, JSON decision rules, anti-patterns); products.csv 161; landing.csv 34 (section order, CTA placement); charts.csv 25; icons.csv 104; google-fonts.csv 1923 (726 KB); react-performance.csv 44; app-interface.csv 29; stacks/*.csv 17 files of ~50-60 rows. design.csv/draft.csv ~1775 rows (~104 KB each).
  Plugin metadata counts disagree with the data: SKILL.md:3 says "57 font pairings" "50+ styles"; plugin.json says 84 styles/73 pairings; data matches plugin.json.
- Scripts (stdlib only, no pip deps): core.py (BM25 search; imports csv, re, pathlib, math, collections - core.py:7-11), search.py (argparse CLI, search.py:17-21), design_system.py (1148 lines; only file writes are design-system/MASTER.md and pages/*.md under cwd when --persist, design_system.py:593,601). Needs python3 only (SKILL.md:308-333). Usage: `python3 skills/ui-ux-pro-max/scripts/search.py "<query>" --design-system -p "Name"` (SKILL.md:368).
- Quality of guidance: SKILL.md Quick Reference is concrete and prioritized, e.g. "`color-contrast` - Minimum 4.5:1 ratio for normal text (large text 3:1)" and "`focus-states` - Visible focus rings on interactive elements (2-4px)" (SKILL.md:68-70). Data quality is breadth-first and template-leaning: colors.csv row 3 is "E-commerce ... #059669 ... Success green + urgency orange"; typography.csv leans on Playfair/Inter, Poppins/Open Sans, Space Grotesk/DM Sans (the exact defaults frontend-design warns against, F SKILL.md:19-21). Styles list is generic trend names (Glassmorphism, Neumorphism, Claymorphism, Bento).
- Reusable as lookup DB: YES - clean CSV with headers, BM25 retrieval already built. ux-guidelines.csv (Do/Don't/Severity + code), styles.csv (CSS keywords, checklists, "Do Not Use For"), google-fonts.csv (metadata), stacks/*.csv are the strongest. colors/typography/products give "safe baseline" not distinctive output.
- Hooks: none (no hooks dir/hooks.json in U; `find U -name 'hooks*.json'` found nothing).
- Rec: (b) vendor ux-guidelines, styles (as a "defaults to avoid or subvert" list), stacks/{nextjs,react,html-tailwind,astro,svelte,vue}.csv, google-fonts metadata; MIT permits it with attribution. Do not call it as-is (tied to a plugin cache path, SKILL tells agent `skills/ui-ux-pro-max/scripts/...` relative path). Ignore design/brand/banner/slides skills.

## 2. frontend-design (claude-plugins-official) - Apache-2.0
- Three cached dirs (1.1.1, 58267944f921 marked .orphaned_at, unknown); content identical except plugin.json. F/LICENSE = Apache 2.0 (line 2); SKILL frontmatter `license: Complete terms in LICENSE.txt` (F/skills/frontend-design/SKILL.md:4).
- Kind: instructions only. One 71-line SKILL.md, no data, no scripts, no hooks (`find ... -name 'hooks*.json'` empty).
- Quality: HIGH and specific, the best anti-template material on the machine. Quotes: "AI-generated design right now clusters around some traits: 1. a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta or warm-clay accent..." (:38-39); "the SaaS-card kit: ... identical rounded cards, one border-radius on everything ... the same soft grey shadow" (:42); "Avoid ... Accenting just a single word ... Using all caps for labels" (:25-28); "fade-and-slide-up entrances on each section and hover transitions on every card are the generic default" (:32); process "plan, review against the brief, build, critique" with 4-6 named hex values (:47-53); "Spend your boldness in one place" (:59); UX-writing section (:60-71).
- Reusable as DB: no (prose). But the tell-list can be turned into a checklist/lint list for the visual critic.
- Rec: (b) adapt the principles and the "default tells" list into DEOS's creative-director and visual-critic prompts (Apache-2.0: keep attribution and notice of change). Calling it as-is is also cheap since it ships with Claude Code marketplace, but its content is short enough to own.

## 3. devil skills (univers42/devil 1.1.1)
- License: not stated in D (no LICENSE file; `grep license` in plugin.json/README empty). Treat as all-rights-reserved until verified; it is the user's own org (univers42) per CLAUDE.md context, so ask.
- All five are instructions-only SKILL.md files (D/skills/<name>/SKILL.md; frontend also has a11y.md 73 lines and reference.md 74 lines). They lean on devil CLI (`devil facts`, `devil dupes`, `devil quality`) that DEOS projects will not have.
- design-review (98 lines): hierarchy / rhythm / type / states / consistency. Quality 4 for generic UI review, not for premium aesthetics. Quotes: "One primary action per view. Two primary buttons means neither is." (:29-30); "A label 16px from its input and 8px from the next input is actively lying about the structure." (:40-41); "45-75 characters per line" (:50); "Grey body text is a contrast failure wearing a style." (:55-56); render at ~375/~768/~1440 (:82-84). Good critic checklist; no aesthetics/originality axis.
- originality (94 lines): NAME TRAP - this is code prior-art search (reuse/wrap/borrow/build), NOT design originality (:16-26,66-77). Useless for DEOS's "non-template" goal. Ignore.
- frontend (90 lines + a11y.md + reference.md): engineering hygiene. Quotes: "Tokens, never magic values" (:46-50), build empty/loading/error/too-much states (:52-60), works from ~320px (:66), explicit `body` background in both themes (:69-71); a11y.md:22 "Contrast passes. 4.5:1 body, 3:1 large text and UI boundaries"; axe + eslint-plugin-jsx-a11y as the floor (SKILL:76-78).
- browser-testing (85 lines): Playwright MCP workflow. Quotes: "`browser_snapshot` before `browser_click`" (:40), "Wait for a condition, never a duration" (:45), read console + network (:47-50), resize 375/768/1440, `browser_emulate_media` dark (:54-56). DEOS CLI should encode this as code; the skill is a fine reference.
- perf-budget (99 lines): "LCP < 2.5s - INP < 200ms - CLS < 0.1" (:38), name the number first (:24-36), "Under 3% is noise" (:72). Generic; Web Vitals thresholds are the only web-specific part.
- Hooks: D/hooks/hooks.json registers ONE script (`python3 ${CLAUDE_PLUGIN_ROOT}/hooks/scripts/hooks.py`) for 30 events: PreToolUse (sync, timeout 5, "Checking risk"), PostToolUse (async:true, "Gating the edit"), SessionStart (async, timeout 10, "Briefing"), PreCompact (sync), Stop (async), SubagentStart/Stop, UserPromptSubmit, PostToolBatch, PostToolUseFailure, PermissionRequest/Denied, Notification, MessageDisplay, StopFailure, PostCompact, SessionEnd, Setup (30s), TeammateIdle, TaskCreated/Completed, ConfigChange, WorktreeCreate/Remove, InstructionsLoaded, Elicitation(+Result), CwdChanged, FileChanged (matcher `\.env|\.envrc|\.env\.local|settings\.json|\.mcp\.json`), UserPromptExpansion. Full JSON at D/hooks/hooks.json. Only PreToolUse and PreCompact are sync (can block); the rest are async so they cannot block or alter DEOS hooks, but they all run in parallel with them.
- Rec: design-review and frontend/a11y.md = (b) adapt (after licence check); browser-testing, perf-budget = (b) light adaptation into DEOS Playwright CLI docs / scorecard thresholds; originality = (c).

## 4. modern-web-guidance (Google Chrome) - Apache-2.0
- M/LICENSE Apache 2.0; M/package.json:"license": "Apache-2.0"; author Google Chrome (M/.claude-plugin/plugin.json). Version 0.0.194.
- Kind: instructions + a large local content corpus. M/skills/modern-web-guidance/guides/ has 187 markdown files, ~1.35 MB, in 15 categories: accessibility, built-in-ai, css, forms, html, js, performance, privacy, pwa, security, ui-atoms, ui-behaviors, ui-components, visual-design, wasm, webmcp. Also a second skill chrome-extensions (irrelevant).
- Search tool is NOT local: SKILL.md:35-38 says `npx -y modern-web-guidance@latest search "<query>" --skill-version 2026_10_12-dacb5911` (network + node>=20, package.json engines). package.json "bin" points to skills/modern-web-guidance/modern-web.mjs, which does NOT exist in the cache (`ls` failed). So the guides are readable with grep, but the advertised search runs through npx. Being network-dependent, it is unverified whether it works offline.
- Quality: 5 for accuracy and currency, concrete code. Example guides: visual-design/{color,dark-mode,typography,contrast-color,visually-stable-font-fallbacks}.md, css/{fluid-scaling,css-layout,responsive-design,design-token-reactivity}.md, ui-behaviors/{cross-document-transitions,animate-element-entry-exit,...}.md, performance/{identify-inp-causes,optimize-image-priority}.md. css/fluid-scaling.md: "use container query units (cqi, cqb) ... `font-size: 10cqi`". Guides are about platform capability, not aesthetics.
- Reusable as DB: yes by grep (frontmatter-less md titles, one use case per file, tokenCount in the CLI output). SKILL.md:4 claims "MANDATORY: Execute FIRST for all HTML/CSS" which will trigger on every DEOS build task; pays token cost.
- Hooks: none.
- Rec: (a) for platform correctness, called by name from the design-engineer agent; (b) vendor selected guides (visual-design, css, ui-behaviors, performance) as a pinned snapshot under Apache-2.0 for portability. Because the plugin is official, a mixed approach: DEOS says "if modern-web-guidance is installed, use it; else read .design-engineering/kb/web-platform/".

## 5. Standalone skills in ~/.claude/skills (each has a .harness42 provenance stub)
- web-design-guidelines (K/web-design-guidelines/SKILL.md, 39 lines; vercel-labs/agent-skills; no LICENSE file here): thin wrapper. Its rules are fetched at run time from https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md (SKILL.md:20-27) via WebFetch. Contains no rules locally, so it needs network and ships no content to vendor. Quality of upstream unverified (not fetched; read-only network was not needed). Rec: (a) optional, or (b) copy the upstream file after checking its licence. Score 3 (unverified).
- webapp-testing (K/webapp-testing, Anthropic; LICENSE.txt Apache-2.0 line 2): SKILL.md 95 lines + scripts/with_server.py (3.6K, manages dev server lifecycle) + examples/{console_logging,element_discovery,static_html_automation}.py. Python-Playwright based. Quote: "Always launch chromium in headless mode" and "wait for networkidle" (SKILL.md:57,60). Not run. Rec: (b) borrow the with_server pattern for DEOS's Node/Playwright CLI (Apache-2.0); not (a) since DEOS uses a Node CLI. Score 3.
- accessibility-review, design-critique, design-system, ux-copy (K/<name>/SKILL.md, 107-190 lines; copies of C/knowledge-work-plugins/design/1.2.0/skills/*, source anthropics/knowledge-work-plugins@2574e29 per .harness42; the design plugin dir has no LICENSE file though sibling plugins ship Apache-2.0, so licence for `design` is unverified): Generic Figma-oriented templates. accessibility-review is a WCAG 2.1 AA quick reference ("2.5.5 Touch target >= 44x44", "Automated scan (catches ~30% of issues)", SKILL.md:~38,55); design-critique is a 5-part framework (first impression, usability, hierarchy, consistency, accessibility; :27-48), nothing on originality/craft; design-system is audit/document/extend; ux-copy is microcopy. Scores 3, 2, 3, 3 respectively. These are weaker than frontend-design plus devil design-review. Note WCAG 2.1 is behind 2.2 (focus appearance, target size 24px minimum 2.5.8 not covered) - training-memory, label as unverified here.
- Hooks: none (design plugin has no hooks dir).

## 6. Hook conflict matrix (hooks.json events that DEOS (PostToolUse, Stop, SessionStart) would share)
Only devil, and other installed plugins, register hooks; none of the design plugins above do except devil.
- devil 1.1.1: PostToolUse async, Stop async, SessionStart async (see above).
- claude-mem 15.7.0: SessionStart (startup|resume|clear|compact), PostToolUse `*`, Stop, SubagentStop, UserPromptSubmit, PreToolUse on Read/Bash/Grep/Glob (thedotmack/claude-mem/15.7.0/hooks/hooks.json).
- hookify 0.1.1: PreToolUse, PostToolUse, Stop, UserPromptSubmit python scripts.
- ralph-loop 1.0.1: Stop (stop-hook.sh) - can block stop; dangerous if a loop is active alongside a DEOS Stop gate.
- security-guidance 2.0.17: SessionStart, UserPromptSubmit, PostToolUse on Edit|Write|MultiEdit|NotebookEdit and Bash, Stop.
- claude-security 0.12.0: PostToolUse Bash, PostToolUseFailure, PermissionRequest, UserPromptExpansion.
- superpowers 7.0.0: SessionStart (startup|clear|compact). fly 1.0.3: PreToolUse.
Plugin hooks merge with project hooks (all matching run in parallel), so they do not overwrite DEOS hooks, but: (1) a DEOS Stop/PostToolUse hook that wants to inject context competes with devil/security-guidance/claude-mem output; (2) keep DEOS hooks idempotent and fast (<5 s, devil's budget); (3) a DEOS PostToolUse Edit|Write matcher will run beside security-guidance's identical matcher. Behaviour on duplicate decisions is unverified.

## 7. Summary table
| Item | What | Q | Rec |
|---|---|---|---|
| ui-ux-pro-max | MIT, CSV DB (styles 84, ux 98, fonts 73, colors 160) + stdlib BM25 python | 3 data / 4 UX rules | b |
| frontend-design | Apache, 71-line anti-template prose | 5 | b |
| modern-web-guidance | Apache, 187 platform guides, npx search | 5 | a + b |
| devil design-review | hierarchy/rhythm/type/states | 4 | b (licence?) |
| devil frontend | engineering hygiene + a11y.md | 3 | b partial |
| devil browser-testing | Playwright MCP recipe | 3 | b |
| devil perf-budget | budget method + CWV | 3 | b partial |
| devil originality | code prior art, not design | 1 for DEOS | c |
| web-design-guidelines | URL stub | 3? | a optional |
| webapp-testing | Apache, py Playwright helper | 3 | b borrow |
| accessibility-review | WCAG 2.1 quick ref | 3 | b |
| design-critique | generic framework | 2 | c |
| design-system | generic | 3 | c |
| ux-copy | microcopy | 3 | b minor (frontend-design already covers) |
