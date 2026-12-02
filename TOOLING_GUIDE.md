# Tooling guide

Every command, hook, MCP server and external tool DEOS uses. Syntax is copied from `bin/deos help`
(`.design-engineering/scripts/deos.ts`). `<site>` is a kebab-case folder name under `sites/`.

Exit codes used by the CLI: `0` success, `1` failure (gate blocked, token errors, invalid review, lint findings),
`2` a deterministic floor failed (`verify`, `score`), `64` usage error (unknown command, bad argument).

## `bin/deos` commands

### Environment and sites

| Command | What it does | Writes |
|---|---|---|
| `doctor [--json]` | Tiered environment check. See [INSTALLATION.md](INSTALLATION.md). | nothing |
| `new <site> [--stack next] [--url http://localhost:3000]` | Creates `sites/<site>/design/` from `.design-engineering/templates/project/` plus `references/ contracts/ concepts/ assets/ reviews/ reports/ build/`, a `.gitignore` (`runs/`, `assets/raw/`) and an empty `discovery.json`. Fails if the site exists. The code also reads `--app-dir` and `--depth`; neither is in the help text. | `design/state.json`, 13 template documents |
| `status [site]` | Stage, depth, approval status per document, gate results, whether the last verification is fresher than the last source edit, latest score. Without a site, lists every site. | nothing |
| `runs <site>` | Lists capture run ids (folders of `design/runs/` that hold a `manifest.json`). | nothing |

### Discovery

| Command | What it does |
|---|---|
| `discovery start <site> --depth express\|standard\|deep` | Sets the depth and prints the question counts. Depth tiers come from `discovery/protocol.json`: express = core, standard = core + standard, deep = all. |
| `discovery next <site> [--stage N] [--max 8]` | Next batch of questions for the current (or given) stage. Marks questions that can be inferred from an existing repo. |
| `discovery record <site> <qid> --answer "…" [--source user\|inferred\|assumed] [--followup "question asked"]` | Records one answer. Vague words (`protocol.json` `vagueTerms`, e.g. "premium", "clean") are flagged and need a follow-up. Default source is `user`. |
| `discovery record <site> --file answers.json` | Bulk record. |
| `discovery confirm <site> <stage> [--summary "…"]` | Confirms a stage after the playback. Vague answers block it. |
| `discovery progress <site>` | Table of answered, user, inferred, assumed and confirmed per stage. |
| `discovery approve-assumptions <site> --by <name>` | Human sign-off on `assumed` core answers. Required by the discovery gate when any exist. |

All discovery state lives in `design/discovery.json`.

### Approvals and gates

| Command | What it does |
|---|---|
| `approve <site> <DOC.md…> --by <name>` | Stores the document's sha256, time and approver in `design/state.json`. `--by` is mandatory. Editing the document afterwards makes it `stale`. |
| `gate <site> discovery\|direction\|system\|build\|ship` | Prints every check of the gate, not only the first failure. Exit 0 when open, 1 when blocked. Check lists are in [WORKFLOW.md](WORKFLOW.md). |

### Tokens

| Command | What it does | Writes |
|---|---|---|
| `tokens check <site>` | Resolves aliases, validates colours, checks type-scale span, 2px spacing grid, and the declared contrast pairs. Exit 1 on errors. | nothing |
| `tokens build <site>` | Refuses to run if `check` has errors. Writes `tokens.css` (`:root`) and `theme.css` (Tailwind v4 `@theme`). | `design/build/` and each `tokensOut` folder of the app (default `src/styles`) when its parent exists |

Details and the worked example: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

### Render and measure

```
capture <site> | --url <url> [--viewports desktop,mobile] [--folds 10] [--motion] [--full] [--freeze]
        [--reduced-motion] [--no-sections] [--no-audit] [--axe key|all|none] [--label x] [--out dir]
        [--hide-consent] [--settle-cap 6000]
interact <site>|--url <url>
perf <site>|--url <url> [--modes mobile,desktop]
verify <site> [--build] [--perf] [--motion] [--pages /work/,/contact/] [--page-folds 5]
diff <site> <runA> <runB> [--target <section>]
```

**`verify`** builds first when `--build` is given (and stops if the build fails), captures the home page at all
viewports, then every inner page from `--pages` or the site's `state.pages` at desktop and mobile into
`pages/<slug>/`, runs `interact`, and with `--perf` Lighthouse. All findings go into one receipt.

**Viewports** (`scripts/lib/browser.ts`): `desktop` 1440x900, `laptop` 1280x800, `tablet` 768x1024 (DPR 2),
`mobile` 390x844 (DPR 2), `mobile-sm` 375x812 (DPR 2). No `--viewports` means all five.

**`capture`** navigates once per viewport, waits for DOM ready, a bounded wait for `load` (30 s), network idle and
fonts, then scrolls through the page to trigger lazy and scroll-driven content.

**Page contracts for scroll films and live scenes.** A page opts in by exposing these on `window`; the engine follows:

| Hook | Contract | What the engine does |
|---|---|---|
| `deosSettled()` | Returns true once every damped value has arrived: camera, cuts, fills, reveals. | After every scroll (folds, sections, motion frames, holds) capture waits for it, bounded by `--settle-cap` (default 6 s; motion frames 2.5 s). A timeout raises the `scene-not-settled` finding (major), because those frames show the scene mid-move. Without the hook, capture uses the fixed wait. |
| `deosHolds()` | Returns `{ id: scrollY }` (CSS px): where each chapter holds its framing. | At desktop and mobile, one settled shot per hold, `<viewport>/holds/hold-<id>.png`, plus `holds-<viewport>.jpg` with all holds side by side, so the framing rule can be judged from one image. |
| `deosRenderFrame(i, n)` + `deosSceneReady` | Renders frame i of n deterministically, for offline sequences. | `frames render` drives it (`scripts/lib/media.ts`). |

Tests: `test/capture.integration.test.ts` › "settle contract" (fixture `scripts/fixtures/settle/`).

| Flag | Effect |
|---|---|
| `--folds N` | Screenshots of the first N viewport-height folds (default 10, capped by page height). |
| `--motion` | A strip of 25 scroll frames on `desktop` and `mobile` only; writes `motion-desktop.jpg`, `motion-mobile.jpg`. |
| `--full` | Adds a full-page screenshot per viewport. |
| `--freeze` | Forces animation and transition durations to 0 so the end state is captured. |
| `--reduced-motion` | Emulates `prefers-reduced-motion: reduce`. |
| `--no-sections` | Skips per-section crops (taken on `desktop` and `mobile` only). |
| `--no-audit` | Skips measurements and axe. The run says "audit skipped": layout, accessibility and semantics were not checked. Console errors are still recorded. |
| `--axe key\|all\|none` | axe on desktop and mobile (`key`, default), on every viewport, or off. Tags: `wcag2a wcag2aa wcag21a wcag21aa wcag22aa`. |
| `--label x` | Appended to the run id. |
| `--out dir` | Output folder. Default: `sites/<site>/design/runs/<runId>/`, or `.design-engineering/reports/captures/<runId>/` for `--url`. |
| `--hide-consent` | Hides cookie-consent dialogs and their backdrops, never clicks them, and releases the scroll lock. For third-party pages only: on your own site the banner is part of what is reviewed. |

A run folder holds `manifest.json`, `findings.json`, `contact-sheet.png`, `<viewport>/fold-NN.png`,
`<viewport>/sections/*.png`, and the motion strips when requested. Stdout lists findings by severity
(BLOCKER, MAJOR, minor, advice). `capture` exits 0 even when floors fail; only `verify` and `score` use exit 2.

**Findings that depend on how capture behaves**

- `page-blocked` (blocker): `detectBotWall()` found a challenge page ("verify you are human", "just a moment",
  "captcha", and similar phrases in the title or first 2000 characters). The capture is not evidence of the site and
  fails the floor "page blocked by bot protection".
- `load-timeout` (major): the `load` event did not fire within 30 s because a request never finished. The capture
  continues from DOM ready.
- `hidden-content` (blocker): text still invisible after a scroll-through. Text that was visible at any scroll
  position is remembered (`__deosSeen`, set by `inpageScrollThrough` in `checks/inpage.ts`) and not reported, so a
  caption that crossfades out of a pinned sequence is not "stuck". Text visible for less than one scroll step
  (0.7 viewport) is still reported.
- `upscaled-images` (major): an image renders larger than its pixels. The check decodes the file's own pixels (a
  `srcset` makes `naturalWidth` density-corrected) and, for `object-fit: cover`, uses the cover-cropped size.

The full finding-to-criterion mapping is in `scripts/lib/findings.ts` and summarised in
[QUALITY_STANDARDS.md](QUALITY_STANDARDS.md).

**`interact`** opens the page as a user: checks up to 40 internal links, in-page anchors, tabs through focusable
elements and compares focused with unfocused styles, opens the mobile navigation and presses Escape, submits
forms empty to see whether they validate, and tests `prefers-reduced-motion`. With a site, writes
`reports/interact-<timestamp>.json`.

**`perf`** runs Lighthouse (mobile and desktop by default) on the Playwright Chromium and prints score, LCP, CLS,
TBT and bytes. With a site, writes `reports/perf-<timestamp>.json`. Numbers from a dev server are not
representative; measure a production build.

**`verify`** = capture (5 viewports, audit, axe `key`) + interact, optionally `--perf` (Lighthouse) and `--build`
(runs the site's `npm run build` and `npm run lint` when those scripts exist; a missing script is `skip`). It writes
the run, `reports/verify-<runId>.json` (the receipt: findings, interact result, perf, build, template-tell ids) and
records `lastVerify` in `state.json`. Exit 2 when any floor failed. Note that `verify` does not accept `--hide-consent`.

**`diff`** compares two runs' PNGs per viewport and section (pixelmatch, threshold 0.1) and writes
`<runB>/diff-vs-<runA>/diff.json` plus diff images. With `--target <section>`, any other section changed by more
than 0.5% is reported as collateral.

### Review and score

| Command | What it does |
|---|---|
| `critique validate <site> <review.json>` | Checks a critic review against the rubric and the run it names. On success, records `lastReview`. The rules are in [QUALITY_STANDARDS.md](QUALITY_STANDARDS.md). |
| `score <site> [--run <id>] [--review <file>]` | Default run: `lastVerify`, else the newest run. Default review: `design/reviews/review-<runId>.json`. An invalid review aborts scoring. Writes `reports/scorecard-<runId>.json` and `.md`. Exit 2 if a floor failed. |

### Serve, references, assets

| Command | What it does |
|---|---|
| `serve <site> [--port 3000] [--dir out]` | Serves the site's static export (`<appDir>/<dir>`) on 127.0.0.1 so capture, verify and interact can reach it. The default port is the one in `appUrl`. Serves the export's `404.html` for unknown paths. Stop with Ctrl+C. |
| `refs capture <url> --name <slug> [--site <site>]` | Captures a reference on desktop and mobile (8 folds, sections, no axe) with consent hiding always on. Output: `sites/<site>/design/references/<slug>/` (or `.design-engineering/references/<slug>/`) plus `census.json` (type scale, palette, template tells). If the capture shows a bot wall, the folder is renamed `<slug>.BLOCKED-<timestamp>` and the command exits 1. |
| `images optimize <in> --out <dir> [--widths 640,1024,1600,2400] [--formats avif,webp]` | Responsive variants through sharp; widths larger than the source are skipped. The code also reads `--quality` (default 72). Writes `images.json`. |
| `frames extract <video> --out <dir> [--fps 24] [--width 1920] [--mobile-width 900] [--format webp] [--quality 72]` | ffmpeg to PNG, then encodes. |
| `frames encode <pngDir> --out <dir> [--width 1920] [--mobile-width 900] [--mobile-src <portraitPngDir>] [--every 1]` | Encodes numbered frames into `desktop/` (and `mobile/`) `f_NNNN.webp` plus `manifest.json`. `--mobile-src` takes a separate portrait render for phones instead of a downscale of the landscape set; the two folders must hold the same number of frames or it throws. It warns when a set exceeds 10 MB. |
| `frames render <scene.html\|url> --out <dir> [--frames 120] [--size 1920x1080] [--transparent]` | Renders a procedural or WebGL scene to `<out>/png/f_NNNN.png`, stepping time by frame index. The scene must expose `window.deosRenderFrame(i, n)` and set `window.deosSceneReady = true`. Uses SwiftShader, so no GPU is needed. |

### Hygiene

| Command | What it does |
|---|---|
| `lint <file…>` | Runs the design lint ([DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)) on style and markup files. Exit 1 if any warn or error. |
| `checkpoint <site\|all> "<message>"` | `git add` the site (or everything) and commit as `LESdylan <dev.pro.photo@gmail.com>` with no co-author trailer. The message is prefixed `<site>: `. It never pushes. |

## Claude Code hooks

Declared in `.claude/settings.json`; scripts in `.claude/hooks/`. Every hook allows on internal error
(`_io.ts`), so a crash in a hook never blocks the session.

| Event | Script | Effect |
|---|---|---|
| SessionStart (`startup\|resume\|clear\|compact`) | `session-start.ts` | Injects a status block (at most 9500 characters): missing Chromium warning, per-site open gates, verification fresh or STALE, last score. |
| PreToolUse (`Write\|Edit\|MultiEdit\|NotebookEdit`) | `guard.ts` | (1) denies writes outside the calling agent's scope (`scopes.ts`, keyed on `agent_type`); (2) denies writing app source while `gate build` is blocked. |
| PostToolUse (`Write\|Edit\|MultiEdit`) | `post-edit.ts` | Marks the site's UI dirty (`lastSourceEdit`), warns when an approved document went stale, and returns design-lint findings (first 12) as additional context. |
| Stop | `stop-verify.ts` | Blocks stopping when a site's last source edit is newer than its last verification or capture. Once per stop (`stop_hook_active`). |
| SubagentStop | `stop-verify.ts` | For `visual-critic`: blocks unless a review was validated in the last 3 hours. For `design-engineer`, `motion-designer`, `performance-engineer`: the same stale-render check as Stop. Other agents pass. |

Switches: `enforce.buildGate` and `enforce.stopVerify` in `sites/<site>/design/state.json`; environment variable
`DEOS_GATES=off` disables the build gate. `enforce.writeScopes` exists in the state file but no hook reads it
(`guard.ts` does not); write scopes cannot be switched off per site today.

Limits: Bash commands do not trigger Edit/Write hooks, so any agent with Bash can write anywhere. The critic and QA
therefore have narrow `tools` lists in `.claude/agents/`, and `bin/deos` is the intended way to write artifacts.

Scope rules per agent are listed in [AGENT_GUIDE.md](AGENT_GUIDE.md). Path rules in `.claude/rules/*.md` load when a
matching file is touched: `components`, `styles`, `motion`, `tokens`, `design-docs`, `reviews`, `engine`, `knowledge`.

## MCP servers

| Server | Used by | For | Notes |
|---|---|---|---|
| playwright | `visual-critic`, `qa-engineer` (named `mcp__playwright__*` tools in their frontmatter) | hover, focus, menus, motion and resizing a live page | Not for evidence captures: those go through `bin/deos`. |
| figma | `/figma-bridge` | variables to tokens, frames to specs, fidelity checks, push to Figma | OAuth. Free tier 20 calls per month; cache results under `design/figma/`. |
| shadcn | design-engineer, `/ui-sources` | component registries (every namespace in the root `package.json`) | See the licence table below. |
| magicui | design-engineer, `/ui-sources` | Magic UI items with source and examples in one call | `@magicuidesign/mcp` 2.1.1, MIT, no key. |
| affectui | design-engineer, `/ui-sources` | affectUI search and source (`free_only` for the 75 MIT items) | HTTP, no key for free items; Pro items need a paid token: never fetch them. |
| 21st | design-engineer, `/ui-sources` | 21st.dev community components and logos | HTTP; needs `TWENTY_FIRST_API_KEY` in the environment (without it the server fails to connect, harmlessly). `get_component` and `generate` are paid. |
| context7 | any builder | current library docs | Queries go to Upstash. |

The shadcn, magicui, affectui and 21st servers, plus the vendored `libraries-dev` skill, serve the `/ui-sources`
skill: the ten UI sources, the licence, accessibility, motion and privacy gates, and the port to static sites. Queries
to affectui and 21st leave the machine: describe the UI, never the client.

Registry licences. First recorded in `research/07-creator-forensics.md` §6 (2026-11-08), re-verified from each
licence file on the fetch date shown (the ten `/ui-sources` sources were re-checked on 2026-12-02, all unchanged). Re-check before use. Uses, dependencies and trope risk are in
`.design-engineering/knowledge/engineering/community-sources.md`.

| Registry | Licence as recorded | Fetched | Source |
|---|---|---|---|
| @magicui | MIT | 2026-12-02 | https://github.com/magicuidesign/magicui/blob/main/LICENSE.md |
| @aceternity | custom "Aceternity licence": unlimited end products for yourself or clients; no redistributing the source, no marketplace resale, no templates for sale | 2026-12-02 | https://ui.aceternity.com/licence |
| @react-bits | MIT + Commons Clause: use in apps and sites allowed; no selling, sublicensing or redistributing the components (nor the tools, sounds or exports as packs) | 2026-12-02 | https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md |
| @motion-primitives | MIT | 2026-12-02 | https://github.com/ibelick/motion-primitives/blob/main/LICENCE.md |
| @threecn | MIT | 2026-11-16 | https://github.com/ln-dev7/threecn/blob/master/LICENSE |
| @3d-viewer | MIT (GitHub licence field) | 2026-11-16 | https://github.com/michidk/shadcn-3d-viewer |
| @skiper-ui | **not cleared**: no component licence found; the site ToS reserves all rights and forbids copying material | 2026-11-16 | https://skiper-ui.com/docs/terms-of-service |
| @cult-ui | MIT | 2026-12-02 | https://github.com/nolly-studio/cult-ui/blob/main/LICENSE.md |
| @animate-ui | MIT + Commons Clause: no selling or redistributing the components in their original form | 2026-12-02 | https://github.com/imskyleen/animate-ui/blob/main/LICENSE.md |
| @smoothui | MIT | 2026-11-16 | https://github.com/educlopez/smoothui/blob/main/LICENSE |
| @kokonutui | MIT | 2026-11-16 | https://github.com/kokonut-labs/kokonutui/blob/main/LICENSE |
| @fancy-ui | MIT (some item names match @aceternity/@magicui items; provenance UNVERIFIED) | 2026-11-16 | https://github.com/RamaHerbin/fancy-ui/blob/main/LICENSE |
| @eldoraui | MIT | 2026-11-16 | https://github.com/karthikmudunuri/eldoraui/blob/main/LICENSE.md |
| @affectui | 75 free items MIT (vendor's statement; no public licence file found); 202 Pro items paid, token-gated | 2026-12-02 | https://www.affectui.com/llms.txt |
| @shadcn | MIT | 2026-12-02 | https://github.com/shadcn-ui/ui/blob/main/LICENSE.md |
| Libraries.dev (npm, not a registry) | libraries MIT; models under the Libraries.dev Model License (commercial release needs Pro or Business) | 2026-12-02 | https://github.com/Jakubantalik/Libraries.dev/blob/main/LICENSE, https://libraries.dev/llms.txt |
| 21st.dev | not in the official index; per-author licences; MCP needs a personal key | 2026-12-02 | https://21st.dev/mcp.md |

Registry effects are themselves recognisable "AI landing page" tropes (`research/07` §4 #7). Use them as parts,
not as the design.

The shadcn MCP reads registries from its own working directory, the repo root: the root `package.json` →
`"registries"`, or a root `components.json`. A per-site `components.json` serves the CLI only
(`npx shadcn@4.23.0 add … -c sites/<site>`). See `community-sources.md` Recipe 1.

### Free generators

Hero media backends for the asset-first pipeline: free, and under the user's own account. They are recorded in
`.design-engineering/research/11-free-cloud-generators.md` (fetched 2026-11-16), which also has the proposed
`.mcp.json` entries; none is configured yet.

Record the model licence for each asset in `design/assets/signature.json`. Never use FLUX.1 [dev]/Krea (non-commercial)
or BRIA RMBG (CC BY-NC). Google Gemini, HF Inference Providers, Together and Pollinations have no usable free tier.

| Backend | Free limits | Auth | Output licence | Data note |
|---|---|---|---|---|
| HF ZeroGPU Spaces: `Tongyi-MAI/Z-Image-Turbo` (stills, up to 2048x1152), `zerogpu-aoti/wan2-2-fp8da-aoti-faster` (image-to-video, ≤ 5 s, ≤ 832x480, 16 fps) | 5 GPU-min/day on a free account, then a hard stop; about 3 Wan clips a day | `HF_TOKEN` (Read) as `Authorization: Bearer`, or hub MCP OAuth via `/mcp` | Apache-2.0 (Z-Image-Turbo, Wan 2.2) | Inputs run in the Space owner's code. HF publishes no inference-retention terms. Send no client material to third-party Spaces. `gradio_client` telemetry is on unless `GRADIO_ANALYTICS_ENABLED=False`. |
| Cloudflare Workers AI `@cf/black-forest-labs/flux-1-schnell` (REST only, no MCP) | 10,000 Neurons/day, about 100–170 images (derived), reset 00:00 UTC | `CLOUDFLARE_API_TOKEN` ("Workers AI" template) + `CLOUDFLARE_ACCOUNT_ID` | Apache-2.0; "You own … your Customer Content" | No training on inputs, no retention after the request |
| Local `rembg` 2.0.87 with `birefnet-general` (cut-outs, CPU) | none (local) | none | MIT (rembg, BiRefNet) | Stays on the machine. Do not pick its `withoutbg`/`atlascloud` models, which are cloud APIs. |

## External tools

**Blender (headless).** Always pass `--python-exit-code 1`; without it Blender exits 0 when the script raises
(documented in `sites/atelier-north/design/assets/blender/scenes.py`). The site's pattern:

```
bin/blender-exclusive nice -n 10 blender -b --factory-startup --python-exit-code 1 -P scenes.py -- --scene pavilion --out ../raw/pavilion.png --res 1920x1200 --samples 64
```

`bin/blender-exclusive` serialises Blender across every agent on the machine (a `flock` on `/tmp/deos-blender.lock`,
then a wait for any Blender started without it). Renders are RAM-bound: two resident scenes once filled swap and got
a third job OOM-killed. Long sequences should support resuming (`scenes.py --seq --skip-existing`).

(copied from the header of `scenes.py`). `render-all.sh` in the same folder runs all stills and the two 72-frame
sequences sequentially under `nice -n 10`, writing to the gitignored `design/assets/raw/`. The generic turntable
is `.design-engineering/recipes/blender-turntable/render_turntable.py` (see its README). Renders are slow on CPU:
the recipe index records about 20 s per frame at 960x540 on the reference machine.

**ffmpeg.** Used only by `frames extract`.

**sharp.** Contact sheets, `images optimize`, and `frames encode`. AVIF quality is `quality - 22` (minimum 30);
WebP uses `quality` (`scripts/lib/media.ts`).

**Lighthouse 13.6.0, axe-core 4.14.0, pixelmatch 8.0.0.** Reached only through `perf`, `capture/verify` and `diff`.

## Tests

`npm test` runs `node --test ".design-engineering/scripts/test/**/*.test.ts"`. It includes the capture integration
test (fixtures in `scripts/fixtures/`: `good`, `defects`, `botwall`, `consent`, `scrolly`, `scale-display`) and
`recipes.test.ts`, which renders every recipe's `demo.html` at desktop, mobile, and desktop with reduced motion and
asserts zero console errors, no off-origin requests, and (reduced motion) no stuck-hidden content.

## Immersive 3D (three.js, React Three Fiber, GLSL, Blender)

The method, the performance rules and the pitfalls are in [docs/IMMERSIVE_3D_PLAYBOOK.md](docs/IMMERSIVE_3D_PLAYBOOK.md).
`tools/immersive/` holds the Dockerfile of the asset tools image (Blender, ffmpeg, ImageMagick, glTF-Transform) and the
measuring scripts: `frame-time.mjs`, `profile-parts.mjs`, `page-baseline.mjs`, `stills.mjs`. Set `PAGE=<url>` to point
them at another page. Reference implementation: `sites/asap/design/concepts/journey-src/`.
