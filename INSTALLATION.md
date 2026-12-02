# Installation

The source of truth for what is required is `bin/deos doctor` (`.design-engineering/scripts/lib/doctor.ts`). This
page explains each item. If the two disagree, the doctor is right.

## Shortest path

```
npm ci
npx playwright install chromium
bin/deos doctor
```

`bin/deos doctor` exits 1 only when a REQUIRED item fails. RECOMMENDED and OPTIONAL items never change the exit code.

## Requirements by tier

Output of `bin/deos doctor` on the reference machine (run during the writing of this page):

| Tier | Item | Seen | Used for | Fix when missing |
|---|---|---|---|---|
| required | node ≥ 22.18 | 24.21.0 | runs the TypeScript engine with native type stripping | install Node 22.18 or newer |
| required | git | 2.53.0 | checkpoints (`bin/deos checkpoint`) | `sudo apt install git` |
| required | playwright (npm) | 1.65.0 | rendering, screenshots, interaction | `npm install` |
| required | chromium (playwright build) | chromium-1254 | the browser DEOS renders with | `npx playwright install chromium` |
| required | sharp | 0.35.5 | contact sheets, AVIF/WebP encoding | `npm install` |
| recommended | @axe-core/playwright | 4.14.0 | WCAG 2.2 AA checks | `npm install` |
| recommended | lighthouse | 13.6.0 | `bin/deos perf` | `npm install` |
| recommended | pixelmatch + pngjs | 8.0.0 / 7.0.0 | `bin/deos diff` | `npm install` |
| recommended | ffmpeg | 8.0.1 | `bin/deos frames extract` (video to frames) | `sudo apt install ffmpeg` |
| recommended | blender | 5.2.2 LTS | local 3D renders, turntables, scenery stills | `sudo snap install blender --classic` or blender.org |
| recommended | MCP: playwright | declared | live browser for critic and QA | declare it in `.mcp.json` |
| recommended | Claude adapter | 9 agents, 16 skills, 8 rules | Claude Code integration | present in the repo |
| optional | MCP: figma, shadcn, magicui, affectui, 21st, context7 | declared | see below | declare in `.mcp.json` |
| optional | GPU (`nvidia-smi`) | missing | local image or video generation | not needed: DEOS renders with Blender and procedural scenes without a GPU |
| optional | env `FAL_KEY`, `REPLICATE_API_TOKEN`, `UNSPLASH_ACCESS_KEY`, `PEXELS_API_KEY` | unset | third-party generators and stock search | export the variable; data leaves the machine |

The Node floor is 22.18 (`package.json` `engines`, `doctor.ts`), not 24. The reference machine runs 24.21.0.

Chromium resolution (`scripts/lib/browser.ts`): if Playwright's expected build is missing, the engine falls back to
the newest installed Chromium or headless shell and says so in the manifest. `DEOS_CHROMIUM=/path/to/chrome`
overrides everything. `PLAYWRIGHT_BROWSERS_PATH` relocates the browser cache (default `~/.cache/ms-playwright`).
Prefer installing the expected build: the fallback can differ from the revision Playwright was tested with.

Lighthouse (`bin/deos perf`) runs against the same Playwright Chromium over a remote-debugging port, so no
separate Chrome is required.

## Dependencies

`npm ci` installs the devDependencies pinned in `package.json`: `@axe-core/playwright` 4.14.0, `@playwright/mcp`
0.0.84, `axe-core` 4.14.0, `lighthouse` 13.6.0, `pixelmatch` 8.0.0, `playwright` 1.65.0, `pngjs` 7.0.0,
`sharp` 0.35.5. There is no build step for the engine. Adding a dependency needs the human's approval
(`.claude/rules/engine.md`).

A site has its own `package.json` and lock file. For `atelier-north`:

```
cd sites/atelier-north && npm ci
```

Its scripts: `dev` (`next dev`), `build` (`next build`, static export to `out/`), `start`
(`../../bin/deos serve atelier-north`), `test`, `lint:types`. `bin/deos capture|verify|interact|perf <site>` need
the site reachable at `appUrl` from `design/state.json` (default `http://localhost:3000`); they fail with
"is not reachable" otherwise. Either run `npm run dev`, or build and run `bin/deos serve <site>`.

## MCP setup

`.mcp.json` declares four servers. Claude Code asks for approval the first time a project server is used.

| Server | Declared as | Setup | Notes |
|---|---|---|---|
| `playwright` | `bin/playwright-mcp` (stdio) | none beyond `npm ci` and the Chromium install | Launches `@playwright/mcp` headless, isolated, 1440x900, with the engine's Chromium so the live browser and `bin/deos capture` use one browser revision. Output goes to `.design-engineering/reports/mcp`. |
| `figma` | http, `https://mcp.figma.com/mcp` | in Claude Code: `/mcp`, choose figma, Authenticate (OAuth) | Free tier: 20 calls per month; Dev or Full seat: 200 per day (`research/05-tooling.md`). Some tools upload local UI or code to Figma's cloud. See the `/figma-bridge` skill. |
| `shadcn` | `npx --yes shadcn@4.23.0 mcp` | none | Component registries. Licences differ per registry; see [TOOLING_GUIDE.md](TOOLING_GUIDE.md). |
| `magicui` | `npx --yes @magicuidesign/mcp@2.1.1` | none | Magic UI items with source and examples. MIT. |
| `affectui` | http, `https://www.affectui.com/api/mcp` | none | affectUI search and source. Use the 75 free (MIT) items only; Pro items need a paid token. Queries go to affectui.com. |
| `21st` | http, `https://21st.dev/api/mcp`, header `x-api-key: ${TWENTY_FIRST_API_KEY:-}` | create a key at https://21st.dev/mcp, then `export TWENTY_FIRST_API_KEY=…` before starting Claude Code | 21st.dev components and logos. Without the key the server fails to connect; nothing else breaks. `get_component` and `generate` are paid. |
| `context7` | http, `https://mcp.context7.com/mcp` | none | Library docs. The query text is sent to Upstash. Do not put code or secrets in queries. |

`bin/deos doctor` only checks that each server is declared in `.mcp.json`. It does not test that it connects or that
OAuth completed.

## Using DEOS from an agent other than Claude Code

The engine does not depend on Claude Code. Anything that can run shell commands can drive it.

1. Point the agent at [AGENTS.md](AGENTS.md). Codex, Cursor and Gemini CLI read it as their project instructions;
   how each tool loads that file is outside this repo (unverified here).
2. Everything in `bin/deos` works unchanged. The knowledge library (`.design-engineering/knowledge/INDEX.md`),
   the rubric, the question bank and the templates are plain files.
3. What you lose without the Claude adapter is enforcement, not capability:

| Claude mechanism | Without it |
|---|---|
| `guard.ts` write scopes and build gate | The agent must follow [AGENT_GUIDE.md](AGENT_GUIDE.md) by discipline. `bin/deos gate <site> build` still tells it whether code may be written. |
| `post-edit.ts` lint and dirty marker | Run `bin/deos lint <file…>` after edits. |
| `stop-verify.ts` | Run `bin/deos status <site>`; "verification: STALE" means the UI changed since the last render. |
| Subagents | Play the roles one after another; see "Mapping roles to a runtime without subagents" in [AGENT_GUIDE.md](AGENT_GUIDE.md). |
| Playwright MCP | Optional. Captures always go through `bin/deos`, never through MCP screenshots. |

## Verify the install

```
bin/deos doctor        # no REQUIRED item may fail
bin/deos help          # prints every command
npm test               # the engine's test suite (renders fixtures and recipe demos in Chromium)
```

`npm test` is the project's gate and is CPU heavy. This page was written without running it; see the note in
[QUALITY_STANDARDS.md](QUALITY_STANDARDS.md).

## What goes wrong

| Symptom | Cause | Fix |
|---|---|---|
| `doctor` shows `chromium (playwright build)` missing, with "fallback in use" | Playwright 1.65 expects revision 1254 | `npx playwright install chromium`; retry on a flaky network |
| `<url> is not reachable — start the dev server first` | the site is not running at `appUrl` | `cd sites/<site> && npm run dev`, or build then `bin/deos serve <site>` |
| `<dir> does not exist — build the static export first` from `serve` | no `out/` folder | `cd sites/<site> && npm run build` |
| `ffmpeg is not installed` from `frames extract` | ffmpeg missing | `sudo apt install ffmpeg` |
| Blender exits 0 although its script crashed | Blender ignores Python errors by default | always pass `--python-exit-code 1` |
| A Claude hook blocks an edit with "[DEOS build gate]" | design not approved yet | `bin/deos gate <site> build`, fix what it lists. A human can set `enforce.buildGate` to false in `design/state.json`, or export `DEOS_GATES=off` |
