# 03 - Skills repos: plugin87/ux-ui-agent-skills ("XIAS") and anthropics/skills

Research only. Nothing was built in the project. Nothing from either repo was installed, built, tested or executed; every statement about runtime behaviour comes from reading source and is marked "(read, not run)". Repo contents were treated as untrusted data.

Clones (shallow, into new sub-directories of /tmp/deos-research; note that /tmp/deos-research already held two unrelated directories, `claude-design-playbook/` and `design-harness/`, which I did not touch):
- `/tmp/deos-research/ux-ui-agent-skills` (from https://github.com/plugin87/ux-ui-agent-skills) - URL exists, cloned fine.
- `/tmp/deos-research/skills` (from https://github.com/anthropics/skills) - URL exists, cloned fine.

Paths below are relative to the clone root. `skills/X` in the anthropics repo means `skills/skills/X` on disk is abbreviated to `skills/X`.

---

## 0. Repo facts

| | plugin87/ux-ui-agent-skills | anthropics/skills |
|---|---|---|
| Last commit (`git log -1 --format=%ci`) | 2026-10-27 22:00:21 +0700 ("The contrast gates read oklch, and the repo shows a Sponsor button") | 2026-11-06 14:32:28 -0800 |
| History depth | `git rev-list --count HEAD` = 1 (shallow clone, so cadence UNVERIFIED) | shallow, same caveat |
| Repo licence | MIT, `LICENSE:1-3`, "Copyright (c) 2026 Thientan Soparat"; `package.json` "license": "MIT" | No repo-level LICENSE file (`ls` shows only README.md, THIRD_PARTY_NOTICES.md, skills/, spec/, template/, .claude-plugin). Per-skill `LICENSE.txt` instead. README.md says "Many skills in this repo are open source (Apache 2.0)". |
| Dependencies | `package.json`: `"dependencies"` absent/empty; devDependencies `axe-core 4.10.2`, `esbuild ^0.28.2`, `playwright ^1.40.0`, `react ^19.3.0`, `react-dom ^19.3.0`; `package-lock.json` present. Python 3 and Node >=20 for scripts. | Per skill. `slack-gif-creator/requirements.txt`, `skill-creator/scripts/*.py` (stdlib + `claude` CLI), `webapp-testing` needs Playwright (python) installed by the user. UNVERIFIED which pip packages docx/pdf/pptx/xlsx need (not read, not reusable here). |

### anthropics/skills per-skill licences (all read from `<skill>/LICENSE.txt`)
All six skills in scope are **Apache License 2.0** (`LICENSE.txt:1-2` "Apache License Version 2.0, January 2004").
- frontend-design: LICENSE.txt is the Apache text WITHOUT the appendix boilerplate (150 lines / 10174 bytes vs 169 lines / 11345 bytes for the others; `diff` shows only the appendix "Copyright 2026 Anthropic, PBC." block missing). Still Apache-2.0 per the SKILL.md frontmatter `license: Complete terms in LICENSE.txt` (`skills/frontend-design/SKILL.md:4`).
- webapp-testing, theme-factory, brand-guidelines, canvas-design: Apache-2.0 with appendix naming "Copyright 2026 Anthropic, PBC.".
- skill-creator: Apache-2.0 LICENSE.txt present, but its SKILL.md frontmatter has NO `license:` key (`skills/skill-creator/SKILL.md:1-4`).
- canvas-design bundles 81 files in `canvas-fonts/`; fonts carry per-family `*-OFL.txt` (SIL OFL). Four families have NO OFL file shipped: IBMPlexSerif (4 .ttf) and InstrumentSerif (2 .ttf) (my loop over `*.ttf` found no `<Family>-OFL.txt`). Those are OFL upstream in reality (training memory, UNVERIFIED here), but this repo does not carry the notice. If DEOS reuses fonts, take them from Google Fonts/upstream, not from this repo.
- Mixed-licence trap elsewhere in the repo: `THIRD_PARTY_NOTICES.md:1-30` lists GPLv3 FFmpeg and BSD imageio (belongs to slack-gif-creator); docx/pdf/pptx/xlsx are described in README as Apache-2.0 but I did not audit them (not reusable here). The repo README also says "These skills are provided for demonstration and educational purposes only" (Disclaimer section).
- Apache-2.0 reuse obligations (standard licence terms, training knowledge): keep the licence text, keep copyright/attribution notices, mark modified files as changed, no trademark grant. The "Anthropic brand" content in brand-guidelines is a trademark/brand matter beyond Apache copyright.

---

## 1. anthropics/skills

### 1.1 frontend-design (`skills/frontend-design/SKILL.md`, 71 lines, single file, no scripts)

**Instructs vs executes.** Pure prose. Executes nothing. It tells the agent to take screenshots "if your environment supports it" (`:59`) but ships no screenshot tooling; that is what webapp-testing / DEOS CLI would supply.

**This is the best guidance in either repo.** It is concrete, names measurable tells, and (key difference) explicitly names its OWN house colour as a tell. Verbatim excerpts for adaptation (Apache-2.0, attribute "Anthropic, anthropics/skills, skills/frontend-design/SKILL.md"):

> "Approach this as the design lead at a design studio known for giving every client a distinct visual identity that is not mistaken for anyone else's. This client has already rejected proposals that felt cliché or templated..." (`:9`)

> "The subject's industry, subject matter, materials, and vernacular are where distinctive visual choices come from" (`:13`)

> "Open with the most characteristic thing in the subject's world... a big number with a small label, supporting stats, and a gradient accent is the default treatment, so only use it if that's truly the best option." (`:17`)

> "Choose your typefaces deliberately, not the default families you would reach for on any other project, and set a clear type scale following the default guidance of The Elements of Typographic Style" (`:21`)
> "Default to line lengths of less than 80 characters. Serif typefaces can have slightly longer line lengths; give serif body text slightly more line-height than a sans-serif." (`:23`)

> "Avoid these default typographic treatments; they are the commonest tells of a generated page:
> - Accenting just a single word or phrase in a headline, like putting one word in italic/bold or a different color.
> - Using all caps for labels.
> - Adding unnecessary typographic labels above content." (`:25-28`)

> "Visual structure is information... Many generic designs use numbered markers (01 / 02 / 03), but that's only appropriate if the content actually is a sequence" (`:30`)

> "fade-and-slide-up entrances on each section and hover transitions on every card are the generic default and read as AI-generated. Motion that answers a person's action... is welcome" (`:32`)

The five-cluster calibration list (`:38-43`), the single most reusable artefact:
> "1. a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta or warm-clay accent (often near #D97757 — Anthropic's own Claude-interaction accent, so on a user's brief it reads as a tell);
> 2. a near-black background with a single bright acid-green or vermilion accent;
> 3. a broadsheet-style layout with hairline rules, zero border-radius, and dense newspaper-like columns;
> 4. the SaaS-card kit: content chopped into identical rounded cards, one border-radius on everything regardless of hierarchy, the same soft grey shadow (rgba(0,0,0,.1)) under each, and gradient washes as decoration;
> 5. template chrome ...: a tracked-out ALL-CAPS eyebrow label above every heading; meta strings joined with middle dots ('A · B · C'); labels built as 'WORD — fragment' with a spaced em dash; tinted near-black (#0B0B0B, #111) standing in for black; a monospace face for small data labels; a '→' appended to link and button text."

The escape clause that keeps it from being a blacklist (`:45`):
> "All traits are legitimate for some briefs, but they are defaults rather than choices... Where the brief pins down a visual direction, follow it exactly — the brief's own words always win."

The process (`:47-53`): two passes. Pass 1: a compact plan: "Color: 4-6 named hex values. Type: the typefaces and their roles. Layout: ... one-sentence prose descriptions and ASCII wireframes ... Include alignment guidance. Principles". Pass 2: "review that plan against the brief before building: if any part ... reads like the generic default you would produce for any similar page (work through a similar prompt to see if you arrive somewhere similar)... revise that part, say what you changed and why."

> "Spend your boldness in one place. Let one element be the memorable thing, keep everything around it quiet... Consider Chanel's advice: before leaving the house, take a look in the mirror and remove one accessory." (`:59`)
> "Build to a quality floor without announcing it: responsive down to mobile, visible keyboard focus, reduced motion respected, visually accessible, harmonious color palettes." (`:59`)

Copy section (`:61-71`): "A CTA says exactly what happens... 'Save changes,' not 'Submit.'", same verb through the flow ("Publish" -> "Published"), "Errors don't apologize", sentence case.

**Genuine expertise vs filler.** Expert: the cluster list (:38-43), single-word accent / all-caps label / numbered-marker / uniform-radius tells, "brief's words win", plan-then-self-review-against-brief, "spend boldness in one place", real-sequence test for numbering. Filler/risk: `:9` roleplay framing; "take aesthetic risk if justified" is vague; no concrete font names, no ratios, no verification step. Limits: it gives no positive typography recipe (which fonts, which pairings), only negatives, so DEOS must supply the positive side.

### 1.2 webapp-testing (`skills/webapp-testing/`)

Files: `SKILL.md` (96 lines), `scripts/with_server.py` (106 lines), `examples/{element_discovery,static_html_automation,console_logging}.py` (39/32/34 lines).

**Instructs.** Write native Python Playwright scripts (`SKILL.md:9`); run helper with `--help` first and treat it as a black box so it does not pollute context (`:14`); a decision tree: static HTML -> read the file for selectors; dynamic -> start server via helper, then "Reconnaissance-then-action": navigate, wait `networkidle`, screenshot/DOM, discover selectors, act (`:16-33`, `:65-76`). Pitfall: "Don't inspect the DOM before waiting for `networkidle`" (`:80`). Always `chromium.launch(headless=True)` (`:57`).

**Executes.** Only `with_server.py` and the user's own generated script. Read, not run:
- Starts each `--server` string with `subprocess.Popen(cmd, shell=True, stdout=PIPE, stderr=PIPE)` (`with_server.py:69-74`), polls `localhost:<port>` with `socket.create_connection` until ready or `--timeout` 30s (`:23-32`, `:79`), runs the trailing command with `subprocess.run` and exits with its code (`:88-89`), then terminates/kills servers in `finally` (`:91-102`).
- Problems found by reading (UNVERIFIED by execution): (a) stdout/stderr are PIPEs that are never drained, so a chatty dev server can fill the OS pipe buffer and stall; (b) `shell=True` + `terminate()` signals the shell, not necessarily the grandchildren of `npm run dev`, so orphaned node processes are plausible; (c) `localhost` only, IPv4/IPv6 ambiguity possible; (d) the command string is executed verbatim by a shell, which is correct for its purpose but means the arguments must never come from untrusted text.
- The example scripts take screenshots to `/tmp/*.png` and print element inventories; `console_logging.py` captures console messages. None does responsive sweeps, contrast, a11y, or visual diff.

**Verdict on the testing loop.** The *pattern* (black-box helper, `--help` first, reconnaissance before action, wait for networkidle, headless) is worth copying. The code is a 100-line convenience and DEOS's own Playwright CLI should replace it (add: drain/redirect logs to a file, process-group kill, readiness by HTTP 200 not just TCP, `127.0.0.1`).

### 1.3 skill-creator (`skills/skill-creator/`, SKILL.md 485 lines)

Bundle: `agents/{analyzer,comparator,grader}.md`, `references/schemas.md`, `scripts/{run_eval,run_loop,improve_description,aggregate_benchmark,generate_report,package_skill,quick_validate,utils}.py`, `eval-viewer/{generate_review.py,viewer.html}`, `assets/eval_review.html`, ~5.6k lines total.

**Frontmatter conventions** (`SKILL.md:63-70`, read):
- `name`, `description` required; `compatibility` optional "rarely needed"; `license` seen on all other skills (`license: Complete terms in LICENSE.txt`).
- Description is "the primary triggering mechanism - include both what the skill does AND specific contexts for when to use it. All 'when to use' info goes here, not in the body." (`:67`)
- Anti-undertrigger: "make the skill descriptions a little bit 'pushy'... 'Make sure to use this skill whenever the user mentions dashboards, data visualization, internal metrics, or wants to display any kind of company data, even if they don't explicitly ask for a "dashboard."'" (`:67`)
- Counter-evidence inside the same repo: `frontend-design` (`:3`), `webapp-testing` (`:3`), `theme-factory` (`:3`) use short, non-pushy descriptions. So the guidance is aspirational, not what Anthropic's own showcase skills do.

**Progressive disclosure** (`:86-96`): three levels: metadata (~100 words, always loaded) -> SKILL.md body (<500 lines ideal) -> bundled resources "as needed (unlimited, scripts can execute without loading)". Patterns: "add an additional layer of hierarchy along with clear pointers about where the model... should go next"; "Reference files clearly from SKILL.md with guidance on when to read them"; ">300 lines include a table of contents"; organise by variant (`references/aws.md|gcp.md|azure.md`, `:98-108`). Layout: `scripts/` (deterministic code), `references/` (docs loaded as needed), `assets/` (templates, fonts used in output) (`:78-84`).

**Writing style** (`:117`, `:139`, `:298-302`):
> "Prefer using the imperative form in instructions."
> "Try to explain to the model why things are important in lieu of heavy-handed musty MUSTs."
> "If you find yourself writing ALWAYS or NEVER in all caps, or using super rigid structures, that's a yellow flag — if possible, reframe and explain the reasoning"
> "Rather than put in fiddly overfitty changes, or oppressively constrictive MUSTs..."
Also: "Principle of Lack of Surprise" (`:111-113`): a skill's contents must not surprise the user versus its description; no malware/exfiltration.

**Eval loop**: draft -> test prompts run with/without skill -> grade (`agents/grader.md`, assertions with fields `text`,`passed`,`evidence`, `:225`) -> benchmark mean +/- stddev -> viewer -> revise. Description optimisation: 60/40 train/test split, each query run 3 times, up to 5 iterations, best chosen by test score (`:394`). Insight at `:398`: Claude only consults skills for tasks it cannot easily do alone; trivial queries will not trigger a skill no matter the description.

**Executes** (read, not run): `run_eval.py` writes a temporary command file into `<project>/.claude/commands/` then launches `claude -p` via `subprocess.Popen` (`run_eval.py:23-31,45-88`); `improve_description.py` and `run_loop.py` call `claude -p` as a subprocess (`improve_description.py:20-45`) and `webbrowser.open` (`run_loop.py:279`); `generate_review.py` imports subprocess/webbrowser (`:22-25`) and serves a local viewer. So it spends tokens, writes into `.claude/commands/`, and strips the `CLAUDECODE` env var to nest `claude -p` (`run_eval.py:80-82`). Fine for a dev-time tool; never run it unattended in the DEOS repo without checking that it cleans up the temp command file (UNVERIFIED).

**Verdict for DEOS**: ADAPT the conventions (not the code) for authoring the nine DEOS skills; optionally use `scripts/quick_validate.py` (102 lines) style validation. The "description evals with held-out set" idea is valuable for the 9 DEOS skills so they auto-trigger correctly.

### 1.4 theme-factory (`skills/theme-factory/`)

SKILL.md 59 lines + `themes/*.md` (10 files, ~500 bytes each) + `theme-showcase.pdf`. Workflow: show the PDF, ask, wait for explicit choice, apply (`:23-26`); or "create a custom theme" (`:58-59`). Each theme file: 4 named hex colours + header/body font + "Best used for" (e.g. `themes/arctic-frost.md`: Ice Blue #d4e4f7, Steel Blue #4a6fa5, Silver #c0c0c0, Crisp White #fafafa; headers DejaVu Sans Bold).

Assessment: **thin and, for premium web, mostly filler.** Fonts are DejaVu/FreeSans (system-safe fonts for pptx rendering, not premium web type); palettes are 4 colours with no roles, no neutrals ramp, no contrast pairs, no dark mode. It targets slide decks (`:14`). The *format* (a named theme = palette with roles + type + "best used for") is reusable as a schema for DEOS brand-profile files; the *content* is not. Executes nothing. REJECT content, ADAPT format.

### 1.5 brand-guidelines (`skills/brand-guidelines/SKILL.md`, 73 lines)

Content: Anthropic palette (Dark #141413, Light #faf9f5, Mid Gray #b0aea5, Light Gray #e8e6dc; accents Orange #d97757, Blue #6a9bcc, Green #788c5d) and type (Poppins headings 24pt+, Lora body, Arial/Georgia fallback) (`:17-36`).

Instructs vs executes: the "Features" section (`:38-58`) claims "Smart Font Application", "Smart color selection based on background", "Applied via python-pptx's RGBColor class" (`:73`) but the skill folder contains only `LICENSE.txt` and `SKILL.md` (`ls skills/brand-guidelines`). **There is no code; those "features" are descriptions of what Claude should do by hand with python-pptx.** Good example of instruction/execution mismatch.

Reuse: only as a *template for a per-brand design-language file* (name, colours with roles, fonts with fallbacks and sizes at which each applies). Do not ship Anthropic's actual colours/marks (brand/trademark; and `#d97757` is flagged in frontend-design `:39` as an AI-tell on third-party briefs). REJECT content, ADAPT structure.

### 1.6 canvas-design (`skills/canvas-design/SKILL.md`, 132 lines + 81 font files)

Two-step: write a "design philosophy" (name the movement 1-2 words, 4-6 paragraphs on space/colour/scale/composition/hierarchy) as a `.md`, then express it on a PNG/PDF canvas (`:9-11`, `:33-51`). "Deduce the subtle reference" (`:89-96`): the topic is "a subtle, niche reference embedded within the art itself". Nothing executes; the agent writes its own drawing code (Python/PIL/reportlab implied, UNVERIFIED because the SKILL.md never names a library).

Genuine ideas: (1) philosophy-before-pixels, naming a design movement before drawing (`:35`, examples `:55-73` e.g. "Chromatic Language: Color as the primary information system... Josef Albers' interaction meets data visualization"); (2) "Leave creative space: Remain specific about the aesthetic direction, but concise enough that the next Claude has room to make interpretive choices" (`:49`); (3) final-polish rule: "avoid adding more graphics; instead refine what has been created... If the instinct is to call a new function or draw a new shape, STOP" (`:124`); (4) text containment: "nothing falls off the page and nothing overlaps" (`:108`).
Filler: heavy repetition of "meticulously crafted / countless hours / top of their field" (`:48`, `:83`, `:114`) - self-described instruction to repeat it, which is prompt-superstition, not design knowledge; `:122` fabricates a user quote ("The user ALREADY said 'It isn't perfect enough'") to pressure the model. Print/poster-oriented (one page, "90% visual, 10% text", `:25`), wrong medium for websites.
Fonts: 81 files in `canvas-fonts/` (Big Shoulders, Bricolage Grotesque, Instrument Serif, Gloock, Italiana, Geist Mono, etc.) are a useful *shortlist of non-default display faces* to pick from; fetch from upstream under OFL, see licence note above.

### 1.7 Other relevant observation in the Anthropic repo

`skills/web-artifacts-builder/SKILL.md:12-13`: "VERY IMPORTANT: To avoid what is often referred to as 'AI slop', avoid using excessive centered layouts, purple gradients, uniform rounded corners, and Inter font." A one-liner superseded by the much richer frontend-design cluster list.

### 1.8 Security notes (anthropics/skills, scope read)
- No network calls, installers or postinstall hooks in the six scoped skills; scripts that execute: `with_server.py` (arbitrary shell string by design), skill-creator `claude -p` subprocess scripts and a local HTML viewer. I found no obfuscated code in the files I read. docx/pdf/pptx/xlsx/mcp-builder/slack-gif-creator scripts NOT audited (UNVERIFIED, out of scope).
- Prompt-injection surface is the SKILL.md text itself; none of the scoped skills contains instructions to exfiltrate, but `canvas-design/SKILL.md:122` contains fabricated-user-statement pressure text. Do not copy that.

---

## 2. plugin87/ux-ui-agent-skills (XIAS)

Third-party, single author (Thientan Soparat, `LICENSE:3`), one visible commit in the shallow clone. Large: 2,698 files outside `.git` (`find`), 2,144 per-system directories in `design-systems/library/`, `design-systems/library.json` (~1 MB) and `catalog.md` (133 KB). README claims: 26 skills, 52 gates (34 open a browser), 14 DTCG token files, 16 framework adapters (`README.md:9`, banner). I did not run `npm test`, so the "52 gates" and "N/N" claims are UNVERIFIED by me; I counted 26 dirs in `.claude/skills/` (matches) and 46 files in `scripts/` (consistent with many gates).

### 2.1 What is actually in it
- **Doctrine as prose**: `CLAUDE.md` (25 KB), `AGENTS.md`, `taste/{design-taste,aesthetic-systems,motion-choreography}.md`, `.claude/rules/*.md` (7 files), `workflows/*.md`, `accessibility/*`, `content/*`, `components/*`.
- **26 skills** in `.claude/skills/*/SKILL.md`: most are 25-40-line pointers to a `workflows/*.md` doc (e.g. `design-tokens`, `a11y-audit`, `design-review` 25-28 lines). The real pipelines are `design-screen` (155 lines), `design-doctrine` (159), `data-dashboard` (166), `critique` (113), `grill-me` (123), `scaffold-project` (97).
- **Executable gates**: `scripts/*.mjs|py`. Render gates launch headless Chrome via Playwright on `file://` pages (`scripts/slop_tells.mjs:47-53`, `taste_audit.mjs:35-41`), measure computed styles and geometry, then print findings. Non-render: `lint_hardcodes.py`, `check_no_emoji.py`, `validate_contrast.py`, `validate_tokens.py` etc.
- **Hooks (Claude Code settings.json format)** `hooks/hooks.json`, `.claude/settings.json`: SessionStart preflight (`session-start-preflight.mjs`: tells the agent whether Playwright and a browser exist), PostToolUse `Write|Edit` (`posttooluse-fast-gates.mjs`: runs lint_hardcodes, check_no_emoji, lint_native_select on the edited UI file, exit 2 on finding, records the edit in a per-session ledger), Stop (`stop-require-measurement.mjs`: blocks finishing if an edited `.html` has no live passing gate receipt, exit 2; has `stop_hook_active` escape and a "no browser: warn, require the answer to say UNMEASURED" path).
- **MCP server** `mcp/server.mjs`: dependency-free JSON-RPC over stdio exposing `list_gates`, `run_gate` etc.; spawns the scripts with `spawnSync` (`mcp/server.mjs:149`).
- **Evals**: `evals/` (briefs, `run.mjs`, `RESULTS.md`, critic answer key, "BLIND" runs) and `plugin-evals/` (trigger tests such as `css-trivia`, `unrelated-code`, `invite-*`). `evals/RESULTS.md:1-18` is unusually honest: it records provenance and labels in-session runs "contaminated" vs "BLIND".

### 2.2 Instruct vs execute: where claims and code diverge
- **Rules are "path-scoped" only in prose.** `.claude/rules/*.md` have NO `paths:` frontmatter (`grep -l "^paths:"` returned nothing across `.claude/rules` and `templates/product-design/.claude/rules`). They start with "Loaded when auditing..." (`.claude/rules/accessibility.md:3`) and are loaded by an agent following the table in `design-doctrine/SKILL.md:140-148`. So they are on-demand-by-pointer, not Claude Code path-scoped rules. DEOS can do better with real `paths:` frontmatter (verify the field against the installed Claude Code docs before relying on it: UNVERIFIED here).
- **Skills depend on a fragile relative layout**: `${CLAUDE_SKILL_DIR}/../../../tokens` (`design-screen/SKILL.md:39`, `design-doctrine/SKILL.md:12`, `critique/SKILL.md`). They begin with a "Step 0: is the kit here?" `ls` check and stop when `KIT_MISSING`. Candid engineering, but evidence that skill-only installs (`npx skills add`) are second-class.
- **Frontmatter hygiene note**: several skills carry a comment that a previously used `invocation:` key "was not a field Claude Code reads" and was silently ignored (`brandkit/SKILL.md`, `governance`, `image-to-code` etc.). The working field is `disable-model-invocation: true` (`critique/SKILL.md`, `gate`, `ship`, `observe`). `critique` also uses `context: fork` and `background: false`, with a note "Requires Claude Code v2.1.218 or later" (`critique/SKILL.md`). These are good field-verified facts but UNVERIFIED by me against Claude Code docs.
- **Heuristic gates admit it**: `slop_tells.mjs:22` "Heuristic: a strong signal, not proof. Pair with human visual review"; `design-critic.md` "A passing gate is never evidence of taste."
- **A measurement-honesty rule enforced by code**: render gates print SKIPPED and exit 0 with no browser unless `DS_REQUIRE_BROWSER=1` (`slop_tells.mjs:33-38`); doctrine says "SKIPPED is not a pass" (`design-doctrine/SKILL.md` item 8). This matches the user's own global rule ("A check that could not run is SKIP, never a pass").

### 2.3 Genuinely expert, worth lifting (MIT; attribute "plugin87/ux-ui-agent-skills, MIT, (c) 2026 Thientan Soparat")

1. **Brief Inference block before any markup**, with measured evidence it gets skipped (`.claude/skills/design-screen/SKILL.md:8-34`): "Measured on 2026-10-07, one run in three skipped it... This section is at the top of the file because it was previously below twenty-nine lines of background, and background is not an instruction." Fields: Domain, Audience & tone, Mood ("`Mood: clean` is not a decision; `Mood: expensive` is"), Motion depth, Layout family, Reference anchor.
2. **Measured slop tells** (`scripts/slop_tells.mjs:3-21`): single-radius monotony, one flat shadow stack / the generic `0 1px 3px rgba(0,0,0,.1)`, the default indigo-violet to blue gradient, pure `#000` text, opaque black shadow, left-in lorem/Placeholder, flat spacing (one padding value everywhere), near-duplicate neutrals, plus a one-sided accent border detector built on computed style that ignores neutral hairlines (`:78-129`, calibrated against false positives in the comment `:101-106`). `taste_audit.mjs:5-17`: type-scale drama (biggest heading vs body), 3+ equal siblings (no focal point), measure measured in the element's real `ch` (`:50-56` comment), palette hue count, pure #000/#fff, section seam whitespace. These are directly portable to a DEOS Playwright CLI (`page.evaluate` over computed style).
3. **Taste table** `taste/design-taste.md:28-41` (Slop default / why cheap / the move), notably: "Break symmetry with **density**, not size" (`:33`); display type `max-width` ~18-24ch, line-height 1.05-1.15, "Never let a headline wrap to 5+ lines" (`:102`); "Extreme scale contrast... Timid contrast (`2xl` over `lg`) reads as a template" (`:103`); "Dark mode is designed, not inverted" (`:129`); effects "each used once, intentionally, never stacked" (`:138`); the Variance Mandate with seven section archetypes (`:67-80`): full-bleed hero, asymmetric split (7/5 or 8/4), bento, editorial stack, offset/overlap, marquee band, index/list; and "if two adjacent sections share the same column structure and alignment, change one of them." Block Coherence rules for iterative builds (`:84-94`): "Vary composition, not vocabulary."
4. **Copy tells** (`design-taste.md:45-63`): filler verbs (elevate, unlock, seamless, supercharge), hollow triads, fake labels ("SECTION 01"), over-hedged microcopy; plus "Read the copy aloud."
5. **Motion grammar** (`taste/motion-choreography.md`): entrances translate <= 8-16px, stagger 40-80ms capped < ~400ms total, one signature motion per view, transform+opacity only, reduced-motion fallbacks defined per pattern (`:14-60`).
6. **Adversarial critic as a forked skill** (`critique/SKILL.md`: `context: fork`, `background: false`, rationale "A critic that has read the maker's reasoning is reviewing the argument, not the artifact") and the critic's three rules: passing gate is not taste, must screenshot at 1280 and 390 in light and dark before speaking, every finding cites evidence (`.claude/agents/design-critic.md`). The rubric table of lenses (Focal point, Type, Spatial hierarchy, Colour, Elevation and radius, Content, Motion, Craft under stress, Copy, Interaction truth) is expert and reusable verbatim.
7. **Stop hook with receipts**: edit ledger + gate receipts keyed by file hash so a receipt dies when the page is edited after measurement (`hooks/stop-require-measurement.mjs:1-30`); the design comment about never printing a command that cannot clear the block (bug #24) and the `stop_hook_active` loop guard are real hard-won lessons. Strong model for a DEOS hook.
8. **Responsive viewport set**: 280, 320, 382, 385, 414, 594, 669, 951 default widths, plus `--scale=1.25` root-font test (`scripts/verify_responsive.mjs:32,53`); `verify_mobile_first.mjs` renders with every `@media`/`@container` removed at 320px (`design-doctrine/SKILL.md` "Mobile is the base").
9. **Eval honesty**: contaminated vs BLIND runs, and a recorded false failure that was the gate's own bug (`evals/RESULTS.md` "13/14, and the failure was ours").
10. **Colour method**: OKLCH 11-step scales L=97%..15% with constant chroma and contrast checks (`.claude/rules/tokens-and-color.md:84-89`). Reasonable, but see filler below.
11. **Design-system library** (`design-systems/library/<slug>/DESIGN.md`, 2,144 entries, index with sha256 per file `design-systems/library.json`; fetch helper `scripts/library.mjs:76-99` verifies sha256 and size caps before writing). Each DESIGN.md has YAML (colors, typography with px/weight/tracking, rounded, spacing, components) plus prose, e.g. `design-systems/library/14islands/DESIGN.md` ("Aften Screen at 160px ... -8px tracking"). Useful as **study reference of real-world typographic numbers** (tracking, display sizes) for brand-specific languages.

### 2.4 Generic filler / weak / contradictory
- **Typography defaults contradict its own anti-slop stance**: `.claude/rules/typography-and-spacing.md:11-13` "One font family for UI: Inter (or system-ui)... Lora for editorial... JetBrains Mono", Major Third 1.25 scale with fixed px list, weights 400/500/600/700. Anthropic's skill says do not reach for "the default families you would reach for on any other project" (`frontend-design:21`) and `web-artifacts-builder:13` bans Inter. Treat the XIAS type rules as a safe app-UI baseline, not a premium-site recipe.
- **Direct conflicts with Anthropic's frontend-design**: XIAS endorses "generous tracking + small size for overline/eyebrow labels" (`design-taste.md:107`) and "Optional mono kickers/labels" (`aesthetic-systems.md` archetype 3), whereas frontend-design lists all-caps labels, eyebrows and mono data labels as tells (`:25-28`, `:43`). XIAS bans em dashes and emoji absolutely (`design-doctrine` "ABSOLUTE: zero emoji"), which frontend-design only mentions as "WORD — fragment" labels. XIAS also says "Off-black / warm-white" is the fix (`design-taste.md:37,125`), which is cluster 1 (cream) in frontend-design's tell list. Resolve in DEOS: brief wins, tells are defaults not bans.
- **"Screen economy" is an opinionated house rule**: no full-bleed hero, hero media capped at 60vh, "No large hollow box", no infinite animation (`design-taste.md:175-217`, enforced by `scripts/verify_screen_economy.mjs`, thresholds in `tokens/sizing.json`). Fine for products and battery, but it forbids the cinematic full-bleed hero that many premium marketing sites use; DEOS should make it a profile option, not a default.
- **Scale and bloat**: 133 KB catalog, ~1 MB library JSON, 74 KB CHANGELOG, README with promotional badges (Trendshift, sponsor button, star-for-GitHub footer). Many skills are thin pointers; much of CLAUDE.md duplicates rules (`.claude/rules/*` "Split out of CLAUDE.md"). Context-heavy; never load whole.
- **The 2,144 design systems**: README says 2,087 are "measured from the live site" (`README.md:9`). The files re-publish other companies' colours, type and component measurements (Thai brands, agencies, apple, stripe, spotify...). The repo's MIT licence covers the author's compilation; it grants no rights in third-party trademarks, fonts (e.g. "AftenScreen", "BentonSans" are proprietary faces named in `14islands/DESIGN.md`) or trade dress. I found no provenance/disclaimer text in the README or library (`grep -i "trademark|not affiliated|scrap"` in README returned nothing relevant; the "Copyright" line only names the author). UNVERIFIED how the specs were collected or whether sites permitted it. Use as study material only; never ship a client site "in the style of" a measured brand without checking the brand's trade dress.
- Claims "no dependencies" (`mcp/server.mjs` header: `"dependencies": {}`) are accurate for runtime but gates need devDependencies playwright/axe-core/esbuild (`package.json`).

### 2.5 Security assessment (XIAS) - read, not run
- **Network**: `scripts/library.mjs:85` fetches design specs from `raw.githubusercontent.com` / `cdn.jsdelivr.net` (`:61-62`) with timeout, size cap and sha256 verification against `library.json` (good). The index and the hashes come from the same repo ref, so this checks integrity, not authenticity. `scripts/update_homebrew_formula.mjs:41-45` fetches from the npm registry (maintainer tool, not needed).
- **Process execution**: `child_process` used by `bin/cli.js:290,367,378` (opens a browser/index, runs node), `hooks/posttooluse-fast-gates.mjs:76` (`spawnSync('python3', [script, file])` with arg arrays, no shell, 20 s timeout), `scripts/gate.mjs:249`, `mcp/server.mjs:149`, `scripts/accuracy_report.mjs:14` (`execSync`, content not inspected). The `file` argument comes from the tool input; arg-array spawn avoids shell injection.
- **File writes**: `bin/cli.js:171-210` copies skills/rules/hooks into the user's project (`.claude/`) when run via `npx ux-ui-agent-skills init`. Installing hooks = persistent code execution on every Write/Edit and at Stop. The `.claude/settings.json` pre-allows `Bash(node scripts/...)`, `Bash(npm run:*)`, `Bash(node hooks/:*)` (`.claude/settings.json` permissions.allow) - `npm run:*` is a broad allow. Ledgers and events are written under `$CLAUDE_PLUGIN_DATA` or `<project>/.ds-receipts` (`hooks/_ledger.mjs:22-24`, `hooks/_events.mjs:30-32`); local only, no telemetry found by grep (`fetch(` hits listed above only).
- **Supply chain**: `npm` package `ux-ui-agent-skills` also published (README badge); `bin/cli.js` is a launcher. Not installed by me. Risk: single maintainer, one-commit visible history, devDependency `esbuild ^0.28.2` and `react ^19.3.0` (caret ranges; versions I cannot confirm exist: UNVERIFIED). Prefer vendoring individual files (MIT) over running the package.
- **Prompt-injection surface**: the Stop hook output and `CLAUDE.md` text are written to steer the agent ("Measure each one through the wrapper..."). No hidden instructions found in what I read. The repo's `CLAUDE.md`/`AGENTS.md` were NOT followed.

---

## 3. Overlap between the two repos

| Topic | Anthropic | XIAS | Take |
|---|---|---|---|
| Anti-slop tells | frontend-design `:38-43` 5 clusters, plus `web-artifacts-builder:13` one-liner | `design-taste.md:28-63` table + `slop_tells.mjs` measured detectors | Anthropic = what to avoid by *genre*; XIAS = what to *measure*. Combine: clusters as prose, XIAS detectors as code. |
| Plan before build | Two-pass plan with 4-6 named hex, type roles, ASCII wireframes, self-review against brief (`:47-53`) | Brief Inference block (`design-screen:8-34`) | Merge: XIAS block as the first output, Anthropic plan + "work through a similar prompt to see if you arrive somewhere similar" as the self-test. |
| Screenshot/test loop | webapp-testing reconnaissance pattern; frontend-design "taking screenshots to review" | critic must screenshot 1280/390 light/dark; render gates; Stop hook | XIAS is the executable loop; Anthropic supplies the pattern name and `networkidle` pitfall. |
| Typography | "deliberately, not defaults", Elements of Typographic Style, <80ch, serif +line-height | 60-75ch, display 18-24ch, scale contrast, but Inter default | Anthropic's principle + XIAS numbers. Reject XIAS Inter default. |
| Motion | One orchestrated moment; avoid fade-slide on every section | One signature motion per view; <=16px translate; reduced-motion | Strongly agree; merge. |
| Brand/theme | theme-factory/brand-guidelines (thin) | 2,144 DESIGN.md specs + `apply-aesthetic` | XIAS has more depth but legal caveats; Anthropic offers only a schema idea. |
| Skill authoring | skill-creator conventions | skills lean on pointers, `${CLAUDE_SKILL_DIR}` | XIAS violates "explain why not MUST" in places (ABSOLUTE, "hard gate", all-caps rules); but backs rules with enforcement. |
| Copy/UX writing | frontend-design `:61-71` | `.claude/skills/ux-writing`, `content/*`, `design-taste.md:45-63` | Same ideas (frontload verb, specific CTAs, errors that fix). One source needed. |

---

## 4. Verdicts

| Item | Verdict | Why |
|---|---|---|
| anthropics frontend-design | **INTEGRATE (with attribution) as the base creative-direction / anti-generic text** | Best, most specific guidance read; Apache-2.0; no code; brief-wins escape clause. Keep verbatim lines with source comment; rewrite roleplay opener for DEOS. |
| anthropics skill-creator (conventions) | **ADAPT** | Adopt frontmatter/description/progressive-disclosure/"explain why" rules and a description-trigger eval for the 9 DEOS skills. Do not vendor its scripts (spawn `claude -p`, write into `.claude/commands/`). |
| anthropics webapp-testing | **ADAPT (pattern only)** | Keep: black-box helper, `--help` first, reconnaissance-then-action, wait for networkidle, headless. Replace `with_server.py` with DEOS CLI (drain logs, process-group kill, HTTP readiness). |
| anthropics theme-factory | **REJECT content, ADAPT schema** | DejaVu/4-colour decks are not premium web themes. Reuse the "named theme = palette-with-roles + fonts + best-for" file shape. |
| anthropics brand-guidelines | **REJECT content, ADAPT structure** | Anthropic's own brand; "features" are not implemented by code (`ls` shows no scripts). Trademark. |
| anthropics canvas-design | **ADAPT selectively** | Reuse "name the movement, 4-6 paragraph visual philosophy, leave interpretive room" for creative-direction output and the "refine, don't add" polish rule; reject repetition-superstition and fabricated-user quote. Fonts: use upstream OFL sources (4 families lack OFL files here). |
| XIAS anti-slop detectors (`slop_tells.mjs`, `taste_audit.mjs`) | **ADAPT** (MIT, port logic into DEOS Playwright CLI) | Computed-style detectors for radius monotony, flat elevation, default gradient, equal siblings, scale drama, real-`ch` measure, one-sided border; documented as heuristic. Don't import the package. |
| XIAS Stop/PostToolUse hooks + receipts | **ADAPT** | Edit ledger + hash-bound receipts + loop guard + no-browser downgrade is the right pattern for "done means gate ran green". Re-implement for DEOS CLI. |
| XIAS design-critic + forked `/critique` | **ADAPT** | Lens table and 3 rules are expert; adapt to DEOS design-review skill; use `context: fork` after verifying field in installed Claude Code. |
| XIAS taste docs (`design-taste.md`, `motion-choreography.md`) | **ADAPT** (cherry-pick: Variance Mandate, density-not-size, copy tells) | Drop Inter default, drop screen-economy as default, resolve conflicts listed in 2.4. |
| XIAS 2,144 design-system library | **REJECT as a bundled dependency; study-only** | Third-party brand measurements, unclear provenance, 1 MB index, trade-dress risk. Use a handful of entries as typography-number references. |
| XIAS typography/spacing rules (Inter, Major Third, 4px) | **REJECT for premium sites** | Generic baseline; contradicts anti-default stance. |
| XIAS whole package / npx installer / MCP server | **REJECT as install** | Single maintainer, broad `npm run:*` allow, installs persistent hooks. Read-and-port only. |
| XIAS rules "path-scoped" | **REJECT as model** | No `paths:` frontmatter found; prose-only loading. |

## 5. Reuse constraints (summary)
- anthropics/skills frontend-design, webapp-testing, skill-creator, theme-factory, brand-guidelines, canvas-design: **Apache-2.0**. Retain licence text + "Copyright 2026 Anthropic, PBC." notice (frontend-design's LICENSE.txt omits the appendix; still cite Apache-2.0 and the `license:` frontmatter), state changes in modified files, no trademark rights (Anthropic name/brand colours). Put a `NOTICE`/attribution comment above each adapted block, with source path.
- XIAS: **MIT**. Keep the copyright + permission notice with any substantial copy ("Copyright (c) 2026 Thientan Soparat").
- Not covered by either licence: third-party brand specs in XIAS `design-systems/library`, proprietary fonts named inside them, canvas-fonts files without OFL notices (IBMPlexSerif, InstrumentSerif). Check upstream OFL before bundling fonts.
- Repo mixed licensing: anthropics/skills has no repo-level LICENSE; check each skill's own LICENSE.txt. GPL (FFmpeg) is listed in `THIRD_PARTY_NOTICES.md` for other skills; none of the six scoped skills uses it.

## 6. Open items (UNVERIFIED)
- Whether XIAS gates really number 52 / pass N/N: not run (rule: no code execution).
- Claude Code behaviour of `context: fork`, `background:`, `disable-model-invocation`, `paths:` frontmatter: take from installed Claude Code docs before adopting.
- docx/pdf/pptx/xlsx/mcp-builder/slack-gif-creator/algorithmic-art skills: out of scope, not audited.
- Commit cadence of both repos: shallow clone only.
