# Research report

What DEOS is built on: the sources the knowledge library and research notes cite, why each tooling choice was made,
and what is known to be limited. This page cites only what the repo's own files cite. It does not add sources. The
raw notes are in `.design-engineering/research/` (`00` to `10`); the knowledge modules carry their own `sources:`
frontmatter. Dates are the notes' own (all 2026-11-08 unless stated). Where a note marks a claim UNVERIFIED, so does
this report.

## 1. The question the research answered

`research/07-creator-forensics.md` asked why AI-assisted sites from a set of design creators look strong while default
agent output looks generic, and ranked the causes by evidence. Its ranked gaps, which [ARCHITECTURE.md](ARCHITECTURE.md)
§1 turns into mechanisms:

1. assets carry most of the perceived quality (marked "strongest evidence");
2. selection bias and human polish;
3. visual references versus text-only prompts;
4. iteration with the model seeing its own render and motion;
5. vetted motion recipes versus generic fade-ins;
6. typography and art-direction defaults;
7. assembling from premium component registries;
8. tool-specific features;
9. concept and narrative over feature lists;
10. medium mismatch.

Method limits stated in that note: no videos were watched (Instagram, Threads, TikTok and YouTube did not render for the
fetch tool); creator claims come from search-engine snippets of captions, bios and titles plus the creators' own sites;
Codrops and gsap.com returned 403 or a bot check and were not worked around, so Codrops facts are from snippets and GSAP
facts from the npm package.

## 2. Sources by kind

### 2.1 The harness pattern

| Source | Used for |
|---|---|
| Anthropic, "Harness design for long-running application development" (24 Mar 2026), https://www.anthropic.com/research/harness-design-long-running-apps (`research/00`; read through a summarising model, so paraphrases are approximate) | Separate generator and evaluator; four weighted subjective criteria with design quality and originality above craft and functionality; hard per-criterion thresholds; few-shot calibration of the evaluator; refine-or-pivot each round; sprint contracts; "make every component removable". The rubric, floors, calibration anchors, `/design-loop` and per-site `enforce` switches follow these. |
| https://claude.com/resources/articles/improving-frontend-design-through-skills | cited by `craft/anti-patterns.md` |

The note also records the article's own caveats: out of the box the evaluator "talked itself into" approving work and
tested superficially; it keeps a generous bias toward model output. DEOS answers with a hard-to-impress critic prompt,
a minimum of three findings, and human calibration, but cannot remove the bias (see limits).

### 2.2 Skills, plugins and harness repos surveyed

| Source | Licence per the notes | Verdict recorded |
|---|---|---|
| anthropics/skills `frontend-design` | Apache-2.0 | integrate with attribution as the base anti-generic text |
| anthropics/skills `skill-creator`, `webapp-testing`, `canvas-design` | Apache-2.0 | adapt conventions or patterns; do not vendor scripts |
| anthropics/skills `theme-factory`, `brand-guidelines` | Apache-2.0 | reject content, reuse structure |
| plugin87/ux-ui-agent-skills ("XIAS") | MIT, (c) 2026 Thientan Soparat | adapt computed-style template-tell detectors, hook and receipt pattern, critic lens table, selected taste rules; reject installing the package; reject its Inter and Major Third baseline for premium work |
| ictechgy/design-harness | Apache-2.0 | adapt its check set and thresholds (overflow, clipping, sticky, line length, colour noise); reimplemented, not copied. `checks/inpage.ts` carries the credit in its header. |
| humbleteam/design-review | MIT | adapt the review structure into the critic's prompt; do not install it (prose only) |
| nextlevelbuilder `ui-ux-pro-max` | MIT | vendor data ideas only; its Google Fonts CSV is used to verify font names |
| claude-plugins-official `frontend-design` | Apache-2.0 | same text as the Anthropic skill |
| Google Chrome `modern-web-guidance` (0.0.194) | Apache-2.0 | source of the platform guidance cited throughout `engineering/` and `ux/` modules |
| anshul-garg27/claude-design-playbook, plexormedia toolkit | no LICENSE file in either tree, per `research/01` | surveyed only |

Sources: `research/01` to `research/04`. Nothing from these repos was installed or executed; their content was treated
as untrusted data.

### 2.3 Creators and publications named in the research

From `research/07` (identification confidence in the note, not re-checked here):

- Sergey Lyubavsky, @ui.ux.jam (high confidence); Marina Budarina, @marina_uiux (high); Marcelo Cedeno, "Marcelo
  Design X" (high); "brandon the web dev" was not identified. Dribbble was treated as a shot-sharing site.
- Libraries and sites: Anime.js by Julian Garnier (`animejs@4.5.0`, MIT), GSAP (free including SplitText since
  2025-04-30 per the note's web results; licence is a proprietary "no charge" licence, not OSI-open), Codrops (technique
  articles of 2025 to 2026, from search snippets).

Cited by the knowledge modules (see each file's `sources:`):

| Module | Cites |
|---|---|
| `craft/premium-principles.md` | hontran.dev awards-judging and award-winning-sites posts, utsubo.com award guide, awwwards.com evaluation page, toimi.pro, a CSS-Tricks post on Apple-style scroll animations, welovedaily.net's Stripe-font article, a post by ArrowType on Twitter, and the work.co Aesop case |
| `craft/anti-patterns.md`, `craft/copywriting.md` | codemyspec.com "vibe-coded websites look the same", hontran.dev, Anthropic's `frontend-design` SKILL.md, XIAS `design-taste.md`, W3C WCAG 2.2 link-purpose |
| `foundations/color-and-light.md` | Josh Comeau's "designing shadows" and a CSS-Tricks grainy-gradients post (both via research notes, snippet level), WCAG 2.2 1.4.1, 1.4.3, 1.4.11 |
| `foundations/art-mathematics.md` | Green 1995, "All that glitters: a review of psychological research on the aesthetics of the golden section", Perception 24:937-968 (read); Boselie 1992 (secondary, cited via Green, not read); Ottosson's OKLab and gamut-clipping posts (read); W3C CSS Color 4 and CSS Easing 1; motion-dom's spring generator source (MIT) |
| `foundations/typography.md` | Google Fonts repository licence data, the Fontshare API (names, licence types, axes), WCAG 2.2 1.4.3 and 1.4.12; the Fontshare licence page was JS-rendered and its terms were not read |
| `craft/imagery-and-art-direction.md` | Unsplash, Pexels, Pixabay and Poly Haven licence pages; W3C WAI image decision tree |
| `motion/motion-principles.md`, `motion/scroll-and-3d.md` | GSAP 3.15.1, Lenis 1.3.27 (MIT), three 0.187.0 and @react-three/fiber 9.8.2 package data, MDN browser-compat-data 8.1.8, XIAS `motion-choreography.md`; local runs in Chromium 158 and Blender 5.2.2 |
| `engineering/react-next.md` | nextjs.org docs on server and client components, fonts, images, metadata, static exports, scripts |
| `engineering/performance.md` | web.dev vitals and LCP guides, MDN `img` srcset, Lighthouse 13.6.0 notes |
| `ux/*` | NN/g articles (heuristics, forms, IA, menus, five-second tests), lawsofux.com, W3C WCAG 2.2 and Understanding pages, Deque axe rules, the FTC rule on consumer reviews and testimonials |

The module `engineering/design-tokens.md` states that DTCG field names came from training memory and are UNVERIFIED for
that session; the same goes for its Tailwind theme-namespace claims.

### 2.4 Asset licences recorded

From `research/05-tooling.md` section D (verify before use): Unsplash (commercial use allowed; API use requires hotlinking
and attribution), Pexels, Pixabay, Google Fonts (OFL or Apache per font; self-hosting allowed), Fontshare (third-party
blogs conflict; read the licence in each download), Poly Haven (CC0), ambientCG (CC0).

## 3. Tooling choices and why

| Choice | Reason in the notes | Trade-off |
|---|---|---|
| Node runs TypeScript directly (no build step); floor 22.18 | zero build for the engine; erasable syntax only (`.claude/rules/engine.md`) | Node below 22.18 cannot run it |
| Playwright 1.65.0 with its own Chromium (revision 1254) | one browser for captures, Lighthouse and the MCP (`bin/playwright-mcp`); deterministic rendering | the browser must be installed; at research time the machine had 1243, a mismatch |
| `@playwright/mcp` 0.0.84 for live exploration | accessibility-snapshot driven; critic and QA use it for hover, focus and motion | evidence captures still go through `bin/deos`, not MCP |
| axe-core 4.14.0 via `@axe-core/playwright`, tags `wcag2a wcag2aa wcag21a wcag21aa wcag22aa` | the 4.14.0 bundle contains `wcag22aa` (grep of the tarball) | automated axe covers a subset of WCAG; manual checks remain |
| Lighthouse 13.6.0 on the Playwright Chromium | reuse one browser over a debugging port; requires Node 22.19 or newer per the note | the note called the programmatic call a spike to verify |
| pixelmatch 8.0.0 and pngjs 7.0.0 | pure JS, simple, few dependencies | slower on large full-page shots; the note recommends odiff for large sequences but it was not adopted |
| sharp 0.35.5 | AVIF and WebP without system encoders (none were installed) | native prebuilt binaries |
| ffmpeg (system) | only for video to frames | optional |
| Blender (headless, Cycles, CPU) | licence-clean local 3D renders with no GPU; scripts deterministic with seeds | slow: about 20 s per frame at 960x540 on the reference machine (`recipes/INDEX.md`) |
| Playwright MCP, Figma MCP, shadcn MCP, Context7 | see [TOOLING_GUIDE.md](TOOLING_GUIDE.md) | Figma free tier 20 calls per month; some Figma tools upload local UI to Figma's cloud; Context7 sends query text to Upstash |
| `chrome-devtools-mcp` | surveyed, not adopted; telemetry is on by default and performance tools may send trace URLs to Google CrUX (red flag in `research/05`) | |
| Next.js 16.4.5, Tailwind 4.3.5 for the demo site | verified present in the notes' `npm view` output; `create-next-app` flags checked in its dist | |
| GSAP, Lenis, three, R3F only in recipes | GSAP's licence is proprietary "no charge"; recipes ship a dependency-free fallback and were verified in /tmp against pinned tarballs | the repo itself installs none of them |
| Claude Code adapter in `.claude/` (hooks keyed on `agent_type`) | `research/09` (Claude Code CLI 2.1.312, docs read through a summarising fetch): `agent_type` is present in hook input inside subagents; Stop hooks can block with a loop guard; PostToolUse cannot block, only add context | Bash edits do not fire Edit and Write hooks |
| Plugin packaging deferred | a plugin's agents ignore `hooks`, `permissionMode` and `mcpServers`, so agent-level hooks would have to move | the repo is a project workspace, not a plugin |
| Generative providers opt-in only | `research/10`: client photos leave the machine, which conflicts with the owner's data rule; local alternatives (for example Qwen-Image and FLUX.1 schnell under Apache-2.0) need GPU VRAM that this machine lacks | no AI image or video generation by default |

## 4. Decisions the research drove

- Deterministic checks are reimplementations of measured thresholds, not copies (design-harness, XIAS).
- Template tells are signals, never verdicts; the critic must rule on each (`score.ts` enforces this).
- Scores are capped by anchors written from human disagreement, not from the critic's own opinion.
- The interview is a 256-question bank (`research/08` is the user's verbatim framework; `deos discovery` parses it)
  with a deterministic protocol, so the interview does not drift between sessions.
- Per-site design record lives with the site, so a site's design travels with its code ([ARCHITECTURE.md](ARCHITECTURE.md) §3).

## 5. Known limitations

**Research limits**

- Several sources were read through summarising fetchers; quotes may be paraphrased. Pages that blocked fetching were
  not worked around.
- Facts about creators come from snippets, not from watching their work.
- Claims marked UNVERIFIED in the notes and modules remain so, including the Fontshare licence terms and the DTCG field
  names in the tokens module.
- The seven seed calibration anchors in `evaluations/calibration/README.md` are the harness author's starting
  calibration, not measured human data.
- The recipe `scenery-*` names appear in the writing brief and agent files; they were not in `recipes/` when this
  report was written.

**Tool limits (verified in code)**

- Deterministic checks measure; they do not judge taste. Template-tell detectors are heuristics. A scorecard cannot
  certify a site as premium, and above 85 it asks for a human.
- Captures use five fixed viewports. Section crops and motion strips are only taken on `desktop` and `mobile`. Motion
  strips sample 25 scroll positions, so a fast transition between samples is invisible.
- A bot wall makes a reference uncapturable; consent hiding is a heuristic (fixed or sticky elements mentioning
  cookies or consent with an accept or reject control) and may miss unusual banners.
- Performance numbers from a dev server are not representative.
- Write scopes cover Write, Edit, MultiEdit and NotebookEdit only. Bash bypasses them. `enforce.writeScopes` is not read
  by any hook.
- The critic is a language model: it has the generous bias the Anthropic article describes. Calibration reduces it; it
  does not remove it.
- `interact` checks at most 40 internal links and 30 tab stops by default (`maxLinks`, `maxTabs` in `lib/interact.ts`).

For tests that exist for these behaviours see `scripts/test/capture.integration.test.ts` (defect fixture, good fixture,
bot wall, stuck load, consent hiding, scrollytelling, scale contrast), `hooks.test.ts`, `gates.test.ts`,
`tokens.test.ts`, `discovery.test.ts`, `media.test.ts`, `recipes.test.ts`, `lint.test.ts`, `color.test.ts`.
This report was written without running them.
