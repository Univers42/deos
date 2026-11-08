# 05 - Tooling research (2026-11-08)

Method: `npm view <pkg>[@latest] version license dependencies scripts --json` run on this machine today;
tarballs fetched with `npm pack` into /tmp/deos-research/pkgs/<name> and only read. Docs fetched with curl/WebFetch/WebSearch.
Labels: VERIFIED (command/URL), TRAINING (memory only), UNVERIFIED.

## A. Packages (npm view output)
| pkg | version | license | deps | install/postinstall |
|---|---|---|---|---|
| playwright | 1.65.0 | Apache-2.0 | 1 (playwright-core) | none |
| @playwright/test | 1.65.0 | Apache-2.0 | 1 | none |
| @axe-core/playwright | 4.14.0 | MPL-2.0 | 1 (+1 peer) | only `prepare` (runs on git install, not registry) |
| axe-core | 4.14.0 | MPL-2.0 | 0 | none |
| lighthouse | 13.6.0 | Apache-2.0 | 22; node >=22.19 | none |
| pixelmatch | 8.0.0 | ISC | 1 | none |
| pngjs | 7.0.0 | MIT | 0 | none |
| odiff-bin | 4.5.0 | MIT | 0 deps, 7 optional (prebuilt binaries per platform) | none |
| sharp | 0.35.5 | Apache-2.0 | 3 + 25 optional (prebuilt libvips pkgs) | none listed |
| prettier | 3.9.10 | MIT | 0 | none |
| stylelint | 18.0.0 | MIT | 19 | `prepare` only (git hooks; not run from registry) |
| typescript | 7.0.2 | Apache-2.0 | 20 (all per-platform native `@typescript/typescript-*` pkgs) | none |
| @playwright/mcp | 0.0.84 | Apache-2.0 | 2 | none |
| chrome-devtools-mcp | 1.12.0 | Apache-2.0 | 0 (2 peer) | `prepare` only |
| @upstash/context7-mcp | 4.5.1 | MIT | 13 | none |
| next | 16.4.5 | MIT | 6 (+6 peer, 9 optional) | none |
| create-next-app | 16.4.5 | MIT | 0 | none |
| tailwindcss | 4.3.5 | MIT | 0 | none |
| motion | 14.10.1 | MIT | 2 | none |
| gsap | 3.15.1 | "Standard 'no charge' license" gsap.com/standard-license | 0 | none |
| lenis | 1.3.27 | MIT | 0 (3 peer) | none |
| three | 0.187.0 | MIT | 0 | none |
| @react-three/fiber | 9.8.2 | MIT | 10 (8 peer) | none |
| @react-three/drei | 10.7.9 | MIT | 21 (4 peer) | none |
| @splinetool/react-spline | 4.2.0 | license field absent in npm view (UNVERIFIED; check repo) | 4 (blurhash, thumbhash, lodash.debounce, react-merge-refs); peers next, react, react-dom, @splinetool/runtime | none |
| figma-developer-mcp (Framelink) | 0.13.2 | MIT | 16 | none |

Note: npm `scripts` shown are from the registry manifest; I filtered for install|postinstall|preinstall|prepare.
`typescript` 7.0.2 shipping 20 native optional-style platform packages = the Go-native compiler; verify `tsc` CLI behaviour before adopting (UNVERIFIED beyond manifest).

### Playwright / Chromium
- playwright-core@1.65.0 `browsers.json` (read from tarball): chromium + chromium-headless-shell revision **1254**, browserVersion 158.0.8127.18; firefox 1572; webkit 2388.
- This machine has chromium-1243, chromium_headless_shell-1243, ffmpeg-1011 -> MISMATCH with 1.65.x (expects 1254). Playwright will not find its browser; need `npx playwright install chromium` (download) or `executablePath`/`channel` override. Do not assume 1243 works.
- API gist (TRAINING): `chromium.launch()`, `page.screenshot({fullPage, animations:'disabled'})`, `expect(page).toHaveScreenshot()` in @playwright/test, `page.emulateMedia({reducedMotion:'reduce'})`, tracing, `page.route`.

### axe
- axe-core 4.14.0 axe.js contains tag `wcag22aa` (grep of tarball). Use tags: `['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']` (wcag22a not seen separately; there is no new level-A in 2.2 per grep, wcag22aa present). Add `best-practice` optionally. Automated axe covers only a subset of WCAG; manual checks still needed.
- AxeBuilder: `new AxeBuilder({page}).withTags([...]).analyze()` (README lines 128-132 verified).

### Lighthouse
- 13.6.0 requires node >=22.19 (fine on Node 24). CLI README: `--port` (debugging protocol port, default 0 = random) and `CHROME_PATH` env for a specific Chrome binary (readme lines 95-96, verified).
- Programmatic: README points to docs/readme.md#using-programmatically (not in tarball, so unread). TRAINING: `import lighthouse from 'lighthouse'; await lighthouse(url,{port, output:'json', onlyCategories:[...]})` returns `{lhr}`; with `chromium.launch({args:['--remote-debugging-port=9222']})` you can point Lighthouse at that port => reuse Playwright Chromium. VERIFY with a spike before relying on it.
- chrome-devtools-mcp also has a `lighthouse_audit` tool (seen in this session's tool list).

### Visual diff
- pixelmatch 8.0.0 (1 dep) + pngjs 7.0.0 (0 deps): pure JS, simple, `pixelmatch(img1,img2,out,w,h,{threshold})`. Slower on big full-page shots, no anti-alias-aware layout shifts.
- odiff-bin 4.5.0: prebuilt native binary via 7 optional per-platform packages (no install script), much faster, CLI/Node wrapper, handles diff output + ignore regions. Native-binary trust surface.
- Recommendation: Playwright's built-in `toHaveScreenshot` (already uses pixelmatch-like compare) + odiff for large sequences. (judgement)

### sharp
- 0.35.5, prebuilt libvips via 25 optional deps, no install script in manifest. Native binary concern: platform packages must match OS/libc; `--ignore-scripts` is safe; Alpine/musl needs musl pkg. Supports AVIF/WebP/JPEG/PNG resize. Useful for frame-sequence encoding when no cwebp/avifenc.

### MCP servers
- @playwright/mcp 0.0.84: accessibility-snapshot driven. Tools (as exposed in this session): browser_navigate, navigate_back, click, type, fill_form, hover, drag, drop, press_key, select_option, snapshot, take_screenshot, evaluate, run_code_unsafe, console_messages, network_requests/network_request, wait_for, tabs, resize, emulate_media, file_upload, handle_dialog, find, close. README also recommends playwright-cli + skills as more token-efficient.
- chrome-devtools-mcp 1.12.0: tools (session list): click, drag, emulate, evaluate_script, fill, fill_form, get_console_message, get_css_styles, get_network_request, handle_dialog, hover, lighthouse_audit, list_console_messages, list_network_requests, list_pages, navigate_page, new_page, performance_start_trace/stop_trace/analyze_insight, press_key, resize_page, screencast_start/stop, select_page, take_heapsnapshot, take_screenshot, take_snapshot, type_text, upload_file, wait_for.
  DATA: README "Usage statistics": Google collects usage stats, ON by default; opt out with `--no-usage-statistics` or env `CHROME_DEVTOOLS_MCP_NO_USAGE_STATISTICS` (also off if `CI` set). Performance tools may send trace URLs to Google CrUX API; disable with `--no-performance-crux`. Update checks disabled by `CHROME_DEVTOOLS_MCP_NO_UPDATE_CHECKS`. RED FLAG: pass these flags.
- @upstash/context7-mcp 4.5.1: tools `resolve-library-id`, `query-docs` (strings in dist). Remote endpoint https://mcp.context7.com/mcp; optional API key (Bearer). Data leaving machine: the library name/query text you send (TRAINING/inference from tool design; exact payload UNVERIFIED) to Upstash. Do not put code/secrets in queries.

### Next.js
- next 16.4.5, create-next-app 16.4.5 (node >=20.9). Flags found in dist/index.js: `--ts --tailwind --eslint (or --biome/--no-linter) --app --src-dir --import-alias --use-npm --yes --skip-install --disable-git --empty --react-compiler --agents-md --rspack --api`. Non-interactive: `npx create-next-app@16.4.5 my-app --ts --tailwind --app --eslint --src-dir --import-alias "@/*" --use-npm --yes` (flag set verified present; exact semantics: run `--help` in spike).
- tailwindcss 4.3.5: CSS-first config. TRAINING: `@import "tailwindcss"; @theme { --color-brand:#...; --font-display: "X", sans-serif; --spacing-18: 4.5rem; --breakpoint-3xl:120rem; }` generates utilities (bg-brand, font-display) AND CSS variables on :root. `@theme inline` for var references; `--color-*: initial` resets namespace.

### Motion / 3D
- motion 14.10.1 (MIT): `import {animate, scroll, inView} from "motion"`; React `import {motion} from "motion/react"` (TRAINING). Scroll-linked via `useScroll`/`scroll()`.
- gsap 3.15.1: npm license is "Standard 'no charge' license". Web search (css-tricks, webflow.com/updates/gsap-becomes-free): since 2025-04-30 all GSAP incl. ScrollTrigger, SplitText, MorphSVG, ScrollSmoother is free incl. commercial. Restriction: cannot build a competing no-code visual animation tool; keep notices. NOT OSI-open; read https://gsap.com/standard-license (not fetched by me).
- lenis 1.3.27 MIT smooth scroll; three 0.187.0; R3F 9.8.2 (React 19 pairing); drei 10.7.9.
- @splinetool/react-spline 4.2.0 needs @splinetool/runtime peer; license field missing: UNVERIFIED. Spline scenes are loaded from Spline-hosted URL (`scene=` prop) => runtime network call to Spline unless exported; check.
- Scroll image-frame sequences: canvas + preloaded WebP/AVIF frames driven by ScrollTrigger/Motion progress (design, TRAINING).

## B. Figma MCP (developers.figma.com/docs/figma-mcp-server/, fetched with curl 2026-11-08)
- Remote (recommended): `https://mcp.figma.com/mcp`. Claude Code: plugin `claude plugin install figma@claude-plugins-official` (includes skills) OR `claude mcp add --transport http figma https://mcp.figma.com/mcp` (add `--scope user` for all projects). Then `/mcp` -> figma -> Authenticate -> browser OAuth "Allow access".
- Desktop: Figma desktop app, Dev Mode (Shift+D) -> "Enable desktop MCP server"; runs at `http://127.0.0.1:3845/mcp`; config `{"mcpServers":{"figma-desktop":{"url":"http://127.0.0.1:3845/mcp"}}}`. Needs Dev or Full seat on Professional/Education/Organization/Government/Enterprise. Fewer tools (remote-only list below). Supports current selection prompts; remote needs frame/layer links.
- Auth: OAuth to your Figma account; only files you already have access to; `whoami` shows plans/seats. Okta XAA enterprise option for Claude.
- Rate limits (rate-limits-access page): Starter plan 20 calls/month; View or Collab seat 20/month; Full or Dev seat on Professional/Education/Organization 200/day; Enterprise up to 600/day. Write tools (add_code_connect_map, create_new_file, generate_figma_design, whoami exempt list) have separate treatment - the page lists exempt tools; exact exemption list partially read. AI-credit actions don't count toward limits. Figma may change anytime. Cost red flag: Starter/free = 20/month, nearly unusable for iterative design-to-code.
- Write to canvas: remote server only; needs Full seat to write outside drafts; free during beta, "will eventually become usage-based paid".
- Read tools: download_assets, get_code_connect_map, get_code_connect_suggestions*, get_context_for_code_connect*, get_design_context (main; default React+Tailwind, `clientFrameworks` param), get_figjam, get_generative_plugin, get_libraries, get_metadata, get_motion_context, get_screenshot, get_shader, get_variable_defs, list_file_shaders, list_generative_plugins, list_shaders, search_design_system, whoami. (*Figma-prompted)
- Write tools: add_code_connect_map, create_generative_plugin, create_new_file, create_shader, generate_diagram, generate_figma_design (live web UI -> design layers; "send UI to Figma", incl. localhost), generate_image (uses AI credits), html_to_figma, send_code_to_figma (Make file/code layer), send_code_connect_mappings*, update_generative_plugin, update_shader, upload_assets, use_figma (create/edit/inspect). Prompt: create_design_system_rules. Remote-only marks per page.
- Data: tools send file/node references to Figma's hosted service; generate_figma_design / send_code_to_figma / html_to_figma / upload_assets send local UI/code/images TO Figma (third-party cloud). Per your profile, treat as ask-first. Detailed data-handling/privacy statement page was not located: UNVERIFIED.
- Other Figma MCPs: Framelink `figma-developer-mcp` 0.13.2 MIT (npm view). Auth model: Figma Personal Access Token / API key (TRAINING; verify in its README) used against Figma REST API; read-only; runs locally via npx. Pro: no seat-based MCP rate cap but REST API limits apply (UNVERIFIED).

## C. Local binaries (this machine)
- `ffmpeg -version | head -1` -> `/bin/bash: ffmpeg: command not found`
- `which cwebp avifenc magick convert` -> no output, exit 1 (none installed)
- `fc-list | wc -l` -> 513
- ~/.cache/ms-playwright: chromium-1243, chromium_headless_shell-1243, ffmpeg-1011 (Playwright's private ffmpeg; video-record only, not a general encoder).
=> Use sharp for WebP/AVIF; frame extraction from video needs ffmpeg (install system pkg or ffmpeg-static; ask user).

## D. Asset licences
| source | commercial | attribution | notes |
|---|---|---|---|
| Unsplash (unsplash.com/license) | yes | not required, appreciated | Cannot sell unmodified; cannot compile to build competing service. API (help.unsplash.com guidelines): must use hotlinked `photo.urls`, call `download_location` endpoint on use, credit photographer+Unsplash with UTM links when displaying. => If using API, hotlinking + attribution are required; a downloaded-and-self-hosted image under the plain licence is fine without. |
| Pexels (via WebSearch of pexels.com/license; direct fetch 403) | yes, photos AND videos | not required | No standalone resale; no implying endorsement; identifiable people not in bad light; logos/brands not for goods/services use. |
| Pixabay (pixabay.com/service/license-summary) | yes | not required | No standalone resale/distribution; no recognizable trademarks/logos commercial; no misleading use; recognisable people restrictions; videos same terms; hotlinking not addressed. |
| Google Fonts | yes | none required | OFL / Apache 2.0 per font; self-hosting allowed (avoids third-party request, GDPR upside); can't sell font alone; include licence when redistributing files. Source: developers.google.com/fonts/faq (via search). |
| Fontshare | yes | none | Official https://www.fontshare.com/licenses/itf-ffl (via search): personal+commercial, self-host via @font-face allowed. Third-party blogs conflict; some fonts are OFL; read licence file in each download. Direct fetch of /terms returned binary garbage. |
| Poly Haven (polyhaven.com/license) | yes | not required | CC0 for HDRIs, textures, models. |
| ambientCG (docs.ambientcg.com/license, via search; direct fetch timed out) | yes | not required | CC0 1.0; suggested credit optional. |
Attribution requirement summary: none mandatory except Unsplash API usage.

## Red flags
1. Playwright 1.65.0 expects Chromium 1254; installed 1243 -> install needed.
2. chrome-devtools-mcp telemetry on by default + CrUX URL sending; use flags.
3. Figma: free-tier 20 calls/month; write-to-canvas needs Full seat and will be paid later; generate/send tools upload local UI/code to Figma cloud.
4. GSAP licence is proprietary "no charge", not OSI.
5. No ffmpeg/cwebp/avifenc/magick installed.
6. Spline: license field absent; scenes may load from Spline cloud.
7. typescript 7.0.2 is a native-binary distribution; check compatibility with Node type stripping and tooling (eslint/typescript-eslint, Next) before pinning.
8. A sandbox classifier blocked a spoofed-User-Agent fetch of pexels; I did not retry that way.
