# 07 — Creator forensics: why their AI-assisted sites look "crazy" and ours look generic

Researched: 2026-11-08. Research only, nothing built.
Method: WebSearch (result snippets) + WebFetch (pages, extracted by a summarising model, so paraphrases are approximate) + `npm pack` / `curl` of public registries and packages for the library facts (exact output quoted).
**Limits, read first:**
- I cannot watch videos. Instagram, Threads, TikTok and YouTube pages do **not** render for WebFetch (`threads.com`, `youtube.com` and `beacons.ai` blocked; TikTok returns an empty shell). Everything about creators comes from **search-engine snippets of captions, bios and titles**, plus their own websites, Dribbble and GitHub. No transcripts were read.
- `tympanus.net` (Codrops) and `gsap.com` returned 403 / a bot-check page to both WebFetch and plain curl. I did not spoof a user agent. Codrops facts come from search snippets of Codrops articles; GSAP facts come from the npm package source (`gsap@3.15.1`) and webflow.com.
- An Instagram mirror (imginn) was refused by the permission classifier; I did not work around it.
- "UNVERIFIED" = a claim I could not tie to a page I saw.

---

## 1. Who's who

| User's spelling | Identified as | Confidence | Platforms / links |
|---|---|---|---|
| "Sergey Lyubavsky" | **Sergey Lyubavsky**, handle **@ui.ux.jam** (UI/UX designer, art director, mentor; ex-Art Director at Man Web Interactive, Moscow) | High | Instagram https://www.instagram.com/ui.ux.jam/ (139K followers, bio "Lead in UI/UX & AI, Art Director & Mentor"); TikTok https://www.tiktok.com/@ui.ux.jam ("Jam \| UI/UX Design", 25K); Threads https://www.threads.com/@ui.ux.jam (links beacons.ai/ui.ux.jam); LinkedIn https://www.linkedin.com/in/lyubavsky/ ; ranked #19 in Favikon's "Top 20 Product Design Influencers 2026" https://www.favikon.com/blog/top-product-design-influencers |
| "jamm ux" | **Almost certainly the same person as above: @ui.ux.jam, TikTok display name "Jam \| UI/UX Design".** No separate "Jamm UX" creator exists in search. Other "Jamm" hits (jamm.co design subscription, portfolio.jamm.com, Jamm Japan) have no AI-web angle. Second, weaker candidate: **@janm_ux** (Threads), who runs Tripo AI promos and posts "You don't need to be a 3D designer to create a site like this!" https://www.threads.com/@janm_ux/post/DNk78wDCG1u | Medium-high for @ui.ux.jam; low for @janm_ux | TikTok name evidence: search snippet of https://www.tiktok.com/@ui.ux.jam |
| "marina ui ux design" | **Marina Budarina, @marina_uiux** (product designer, founder of Budarina Studio, sells courses at budarina.design) | High | Instagram https://www.instagram.com/marina_uiux/ (≈159K, bio "Design, ai, vibe-code • Founder @budarinastudio • Learn UI/UX, Web design, Framer"); TikTok https://www.tiktok.com/@marina_uiux ; X https://x.com/marina_uiux ; Dribbble https://dribbble.com/marina_uiux ; prompts hub https://budarina.design/prompts ; Gumroad https://marinabudarina.gumroad.com/l/vbztmn |
| "brandon the web dev" | **NOT IDENTIFIED.** No account with that name or handle turned up on YouTube, Instagram, TikTok or X. Candidates: (1) **Brandon Groce**, @brand0ngr0ce, runs **@dailywebdesign** (≈593K, "Daily Web Design & AI Inspo"), YouTube "NewForm with Brandon Groce" https://www.youtube.com/@brandongroce , teaches an IxDF vibe-coding masterclass, Base44-adjacent (https://www.linkedin.com/in/brandon-groce-aa998674/ , https://www.newform.community/brandongroce). (2) **Brandon Yasin**, Danish creative director whose portfolio won Awwwards SOTD on 24 Oct 2026 and got a Codrops case study (https://tympanus.net/codrops/2026/11/04/brandon-yasin-portfolio/). He is a designer, though; development was by Aslan Abdrashov, and no AI is mentioned. | Groce: low-medium. Yasin: low. | Ask the user for a handle or a screenshot of the profile. |
| "Marcelo design" (added scope) | **Marcelo Cedeño, "Marcelo Design X" / MDX studio** (Anzoátegui, Venezuela) | High | Site https://www.marcelodesignx.com/ ; TikTok https://www.tiktok.com/@marcelodesignx ; Instagram https://instagram.com/marcelodesignxh/ (as linked from his site); YouTube https://www.youtube.com/@marcelodesignx2324 (≈30K subs, 520 videos, mostly Shorts); X https://x.com/MarceloDesignX ; Dribbble https://dribbble.com/MarceloDesignX1 |
| "animejs.com" | **Anime.js** by Julian Garnier. npm `animejs@4.5.0`, MIT. | Certain | https://animejs.com/ , https://github.com/juliangarnier/anime |
| "library of GSAP" | Ambiguous. Most likely (a) **GSAP itself** (gsap.com, now 100% free incl. SplitText) and its official **greensock/gsap-skills** for agents. Possibly (b) a paid GSAP resource library such as **Osmo Vault** (https://www.osmo.supply/), by Dennis Snellenberg & Ilja van Eck, or **Motion Prompts** (https://motionprompts.dev/, GSAP components shipped as agent prompts). | Medium | see §3 |
| "dribble" | **Dribbble**, https://dribbble.com, a shot-sharing site for designers | Certain | — |

---

## 2. Per-creator workflow evidence (what they actually use)

### 2.1 Sergey Lyubavsky / @ui.ux.jam
Sources read: search snippets of his Instagram, TikTok and Threads bios and captions; the Favikon entry; LinkedIn snippets. No video watched.
- **Positioning:** a design educator / inspiration account, not a builder of coded sites. Favikon: "design systems, tools, AI resources, and practical tips… Figma workflows, AI integration, and live mentoring" (https://www.favikon.com/blog/top-product-design-influencers).
- **AI tools seen:**
  - **Tripo AI**, image → "production-ready 3D Model" (Threads post with #TripoAI, per a search snippet of https://www.threads.com/@ui.ux.jam).
  - **Webflow + Modulify AI** for a landing page from "a messy client brief in minutes" (TikTok, per a snippet).
  - TikTok bio promotes a product called "ROCKET". UNVERIFIED what it is.
- **Animation libraries / component sources:** none found. A "3D Resources you should know" video exists (https://www.tiktok.com/@ui.ux.jam/video/7338403758470139142); its content is UNVERIFIED.
- **His LinkedIn line:** "As a web designer, I work a lot with Wordpress, Shopify, Hubspot, Divi" (from the search summary).
- **Takeaway:** his output is curated inspiration plus tool promotion (Tripo, Modulify). Many posts are affiliate/tool features. **No evidence he uses Claude Code.**

### 2.2 Marina Budarina / @marina_uiux
Sources read: Dribbble profile (fetched), budarina.design and budarina.design/prompts (fetched), and search snippets of TikTok, Instagram, Threads, X and LinkedIn captions.
- **Builder tools:**
  - **Framer is the primary builder.** Dribbble tags "framer" appear on 8 of 24 shots (https://dribbble.com/marina_uiux). Tutorials link Framer remix files and a "**Framer media scroll component**" (https://framer.link/zMF5lcv), per a TikTok caption snippet.
  - **Replit** ("Done in Replit", paid prompts on Gumroad).
  - **Base44** (part 2 of her scroll-transform tutorial carries a Base44 referral link).
- **Asset generators:**
  - **Midjourney** (a Dribbble hero-section shot tagged midjourney + figma + framer).
  - **Reve** (image prompt), **Lovart**, **Krea**, **GPT image**, **Nano Banana / Gemini**.
  - **Higgsfield via the ChatGPT plugin** ("glow transform interaction tutorial").
  - **Tripo**: her immersive-site tutorial opens with "1 -> Go to tripo 2 -> Upload a photo of an object to get high-fidelity 8k 3D element… you can just use a text prompt instead" (TikTok snippet).
- **Coded-site output:** Dribbble shots "Immersive website - spider" and "- hercules bettle" are tagged animation, scroll and vibecode. The libraries used are UNVERIFIED; her prompts sit behind Instagram posts and Gumroad, and budarina.design/prompts lists only Instagram post IDs with tags (Image Prompt / Vibe-code / Video Prompt), no text.
- **Claude:** a LinkedIn snippet says "I used Claude Fable 5.1 for the build, and Sonnet before that to prepare the prompts". Attribution is ambiguous (it may be a liked post by someone else). UNVERIFIED.
- **How she prompts:** visuals first (generated image → 3D element or video), then a builder prompt. She also hands out **pre-built Framer components** for the hard motion parts. Her prompts are a **lead magnet** ("Comment cartoon for prompts").
- **Takeaway:** the "wow" comes from **(1) a generated hero object/visual**, **(2) a prebuilt scroll component (Framer) or video**, and **(3) a design-systems background** (she sells "UI Design Systems Mastery", https://budarina.design/). **The code prompt is the smallest part.**

### 2.3 Marcelo Design X / Marcelo Cedeño (added scope)
Sources read: marcelodesignx.com (fetched), Dribbble (fetched), and search snippets of TikTok, YouTube and X captions.
- **Studio:** sells "3D Creation (product and space renders)", Motion Design, Development (https://www.marcelodesignx.com/).
- **AI-pipeline posts (TikTok snippets):**
  - **Genspark:** "I used Genspark to turn a single product image into a complete website prototype… Product visuals → Moodboard → Hero video → Interactive prototype."
  - **Higgsfield plugin:** "Everyone's using GPT-6 Astra wrong. The real move is the Higgsfield plugin" (#Higgsfieldcreator, i.e. a sponsored creator).
  - **Tripo AI** promoted.
  - **HorizonX** ("#ThreeJS #CreativeCoding #VibeCoding"): sold as 3D/interactive web components that export to code.
  - A Three.js + GLSL particle-form experiment.
- **Explicit statements that cut against one-shot AI:**
  - "**Sorry Claude, but you can't one-shot this type of websites**" (#claude #3dwebsites).
  - "Claude can generate interfaces. But generating isn't designing. Great UI takes taste, intention, hierarchy, and hundreds of small decisions."
  - "**I'm sorry but AI websites are so bad**" (13.9K likes).
  - "Comment 'library'… **Stop using AI to design from scratch**" (a component/inspiration library funnel).
  - Coca-Cola concept: "**This took nearly a month to complete… 3D artist: @Maki.Motions**" (https://www.tiktok.com/@marcelodesignx/video/7455424390138907909, caption via search snippet).
  - Sources: search snippets of https://www.tiktok.com/discover/marcelo-design-x and the video URLs above.
- **Dribbble:** 24 shots ("Drip Water Bottle Landing Page | 3D Website", "Nike", "Red Bull", "Tesla Robot"…). **14 of them are tagged figma**. These are concepts and prototypes, not shipped code (https://dribbble.com/MarceloDesignX1).
- **The "Airbus box / object → 3D render → scroll" pattern the user describes** matches his product-concept format. The exact per-video pipeline is UNVERIFIED (no transcript). The public evidence points to: product photo → AI 3D/relight (Tripo, Higgsfield, Genspark), **or a human 3D artist** → hero video → scroll-scrubbed playback, all inside a Figma/prototype or a Three.js build.
- **Takeaway:** his best work is **human 3D + weeks of design**. His AI posts are tool demos, several of them sponsored.

### 2.4 "Brandon the web dev"
Unresolved (see §1). If it is Brandon Groce:
- He is an educator using **Base44, ChatGPT, Wix Studio**, and he reposts **Lottie Creator MCP** news (LinkedIn snippets).
- **No GSAP/Claude Code-specific workflow found.**

### 2.5 Pattern across adjacent creators found while searching (not on the user's list, but the same genre)
- **@connectwithmil (TikTok):** "Claude design? Nope. I still love building in Claude Code. **Not a one-shot prompt.**… Integrated **GSAP, Lenis**, and played **Kling 3.0 for the background**." https://www.tiktok.com/@connectwithmil/video/7630764022010301716
- **@webloved (TikTok):** "Ask Claude for a scroll-based cinematic animation plan… Install **Three.js + GSAP + ScrollTrigger**… Add **layered images for 3D depth illusion**… Refine until it feels like one continuous scene." https://www.tiktok.com/@webloved/video/7636095739738737952
- **Om Patel (X):**
  - "sketch first, prompt second… screenshot what you like (dribbble, mobbin)… feed it a mood board… create a design system before you build… ui/ux pro max skill… **ai always defaults to the same inter/lucide combo**… AI is good at copying, terrible at imagining."
  - https://x.com/om_patel5/status/2025705776434520284
- **Higgsfield + Claude Code is the dominant 2026 genre:**
  - Higgsfield shipped a "Motion Website Generator" Claude skill (https://alphasignal.ai/news/higgsfield-ships-a-claude-skill-that-builds-animated-websites-automatically).
  - Official skills repo: https://github.com/higgsfield-ai/skills (MIT; 9 skills incl. `higgsfield-generate`, `higgsfield-product-photoshoot` with `hero_banner`, `higgsfield-websites`).
  - Community skills: https://github.com/Arnie936/higgsfield-website-skill (Seedance 2.0, Playwright-tested), https://github.com/cth9191/scroll-world (MIT).
  - Tutorials: https://komputermechanic.com/tutorials/scroll-animation-website , https://chaseai.io/blog/one-shot-scroll-animation-website-ai-skill , https://www.developersdigest.tech/blog/make-claude-code-10x-better-at-design (22 Aug 2026).
- **Starter kit:** https://github.com/tenfoldmarc/website-builder-setup bundles **UI/UX Pro Max + Framer Motion + 21st.dev Magic**.

---

## 3. Resources: what makes the premium demos premium (technique level)

### 3.1 Codrops (tympanus.net/codrops), from search snippets of 2025–2026 articles
- **Stack convergence in case studies:** GSAP (ScrollTrigger, SplitText, Flip) + **Lenis driven from `gsap.ticker`** + Three.js/WebGL or none, on Nuxt/Astro/Next.
  - Trionn: Next.js + GSAP + Three.js + Lenis + Web Audio, and **no R3F, for a shared render loop**. https://tympanus.net/codrops/2026/07/15/the-architecture-behind-trionn-coordinating-gsap-three-js-lenis-and-web-audio/
  - PX PUSH: Nuxt 3 + GSAP + Lenis ticked off the GSAP clock, **Lenis disabled on mobile**. https://tympanus.net/codrops/2026/08/07/the-department-is-open-building-the-px-push-website/
  - Brandon Yasin: Nuxt 4 + GSAP 3.14 + Lenis. Fixed a one-frame Lenis/ScrollTrigger lag by calling `ScrollTrigger.update()` from Lenis' scroll event. The **designer animated key moments next to the Figma layouts as the dev's exact reference**. https://tympanus.net/codrops/2026/11/04/brandon-yasin-portfolio/
- **Recurring techniques:**
  - **Shader uniforms tweened by GSAP**: `uProgress` 0→1 on enter for reveals, blur and ripple. https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/ , https://tympanus.net/codrops/2025/10/08/how-to-animate-webgl-shaders-with-gsap-ripples-reveals-and-dynamic-blur-effects/
  - **Scrubbed camera timelines** for "cinematic 3D scroll". https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/
  - **SVG-mask and grid/blind transitions** (2026-03-11); **sticky-grid scroll** (2026-03-02); **dual-wave text** (2026-01-15); **page transitions** with Barba/Swup + Flip.
  - **Velocity-reactive galleries** (2026-03-09).
  - "**A 3D portfolio built without a single 3D model**": R3F 9 + GSAP 3.14. https://tympanus.net/codrops/2026/06/11/sketching-the-impossible-a-3d-portfolio-built-without-a-single-3d-model/
- **AI at Codrops:**
  - Codrops now uses **Paper** (a design tool with an MCP server that Claude Code can edit). https://tympanus.net/codrops/2026/10/28/paper-design-tutorials-tips-tools/
  - "Does vibe coding work?": Cursor + Claude "sped things up, but **control and polish suffered**" (snippet of https://tympanus.net/codrops/news/page/5/).
  - The Claude-mascot rebuild was done by hand: clips slowed to 0.3×, every frame screenshotted, rebuilt in ~4 days with SVG + GSAP. https://tympanus.net/codrops/2026/05/05/reverse-engineering-claude-ais-mascot-animations-with-svg-and-gsap/
- **What reads as premium:**
  - **One idea per section, executed with physical motion:** masks and clips instead of opacity fades, scrub tied to scroll, inertia/velocity, shader distortion.
  - **Smooth scroll synced to a single clock.**
  - **Typography split into lines/chars with masks.**
  - **Real art direction:** commissioned photos, 3D, a palette shifting with time of day (Yasin).
  - **Days to months of human tuning.**

### 3.2 GSAP (gsap.com; facts verified from the npm package, since the site bot-blocks)
- **Version and licence:**
  - `npm view gsap` → `version = '3.15.1'`.
  - Licence: "Standard 'no charge' license: https://gsap.com/standard-license".
  - **All plugins have been free since 3.13 (30 Apr 2025)**, incl. SplitText, MorphSVG, ScrollSmoother. https://webflow.com/blog/gsap-becomes-free , https://gsap.com/blog/3-13/
  - **Licence caveat:** using GSAP inside no-code visual animation tools competing with Webflow needs written permission (forum summary). https://discourse.webflow.com/t/webflow-makes-gsap-100-free/319967
- **Bundled plugin files** (from `npm pack gsap@3.15.1`): ScrollTrigger, ScrollSmoother, SplitText, Flip, Draggable, InertiaPlugin, MorphSVGPlugin, DrawSVGPlugin, MotionPathPlugin, CustomEase, CustomBounce, CustomWiggle, ScrambleTextPlugin, Physics2D, Observer, GSDevTools…
- **SplitText 3.15.1 types** (`types/split-text.d.ts`):
  - `mask?: "lines" | "words" | "chars"` (line 77);
  - `aria?: "auto" | "hidden" | "none"` (line 82);
  - `autoSplit?: boolean` (line 89);
  - `deepSlice` and `onSplit` exist in `SplitText.js`.
  - This is the engine of "premium" masked line reveals that stay accessible.
- **Official agent skills:** https://github.com/greensock/gsap-skills (MIT, ~18.1k★). It holds 8 skills: core, timeline, scrolltrigger, plugins, utils, react, performance, frameworks.
  - Install: `/plugin marketplace add greensock/gsap-skills` or `npx skills add https://github.com/greensock/gsap-skills`.
  - Guidance: prefer transforms/autoAlpha, timelines over chained delays, `useGSAP` with scope, refresh after layout change.
  - **No reduced-motion guidance in the README** (per the fetch). The harness must add it.
- **GSAP's DevRel on Claude:** Cassie Evans (Webflow blog, ~Oct 2026) says Opus is "quite good at motion" when given **brand assets + a brand guideline file + GSAP skills**, and that "Claude can't actually create video". https://webflow.com/blog/animating-with-claude-and-gsap (page fetch failed with a header overflow; content from search snippets).
- **The showcase page** returned a bot-check: UNVERIFIED.

### 3.3 Anime.js v4 (animejs.com; verified from the npm package)
- **Version and licence:** `npm view animejs` → `version = '4.5.0'`, `license = 'MIT'`, modified 2026-11-02.
- **Exports** (from `package.json` exports and `dist/modules/*.d.ts`):
  - `timeline`, `animatable`, `draggable`, `scope`, `events` (`onScroll`, `ScrollObserver`), `svg` (`morphTo`, `createDrawable`, `createMotionPath`), `text` (`splitText`, `scrambleText`, `TextSplitter`), **`layout` (`createLayout`, `AutoLayout`)**, `waapi`, `easings/spring`, and **`adapters/three` (`threeAdapter`)**.
- **Where it beats GSAP:** a small MIT alternative with springs, a draggable, FLIP-style layout and a **Three.js adapter**. Use it where GSAP's licence caveat matters.
- **No llms.txt was mentioned on the homepage** (fetch).

### 3.4 Dribbble
- Shots are **design artefacts**: Figma frames, Framer prototypes, AE/3D renders. They are not shipped code.
  - Marcelo's shots are 14/24 tagged figma.
  - Marina's hero shots are tagged **midjourney + figma + framer**.
- **Why they look premium:** a single art-directed frame, custom or generated imagery, curated type, and no responsive or content constraints.
- **As input for the harness:** they are excellent **reference images**. They are not evidence of what code can do.

---

## 4. Gap analysis, ranked by evidence

Ranking rule: how many independent sources show the creators doing X, and how directly X explains the visual delta.

### #1 (b) Assets carry most of the perceived quality. **Strongest evidence.**
- **Evidence:**
  - Every identified creator's "wow" starts from a **generated or rendered visual**: Tripo 3D (Sergey, Marina), Midjourney/Reve/Krea/Lovart (Marina), Higgsfield/Genspark (Marcelo), a human 3D artist (Marcelo/Coca-Cola), Kling (connectwithmil).
  - DevelopersDigest names the root cause: "Default agent output is generic for a structural reason: **the agent has no asset pipeline**" (stock placeholders, inline SVG, animated gradients). https://www.developersdigest.tech/blog/make-claude-code-10x-better-at-design
  - GSAP DevRel: "Claude can't actually create video."
- **Harness mechanism:** an **`asset-director` agent plus an `assets/` contract**.
  1. Make a shot list per section (hero object, textures, a 5–10 s camera move).
  2. Generate through an **MCP to an image/video model**:
     - hosted: Higgsfield MCP `https://mcp.higgsfield.ai/mcp` (Nano Banana, Seedance, Kling, Veo);
     - local: ComfyUI MCP (see §5).
  3. Have the human approve the anchor frame before spending on video.
  4. Post-process deterministically (ffmpeg, sharp).
  5. Add a **hook that blocks a build where the hero is a gradient/SVG placeholder.**

### #2 (g) Selection bias and human polish
- **Evidence:**
  - Marcelo: "took **nearly a month**", "3D artist: @Maki.Motions", "Sorry Claude, but you **can't one-shot** this", "AI websites are so bad".
  - connectwithmil: "Not a one-shot prompt."
  - Codrops: vibe coding → "control and polish suffered".
  - Posts are lead magnets ("comment X for the prompt"), and several are sponsored (#Higgsfieldcreator).
  - Reels show **one hero + one scroll moment** in 9:16, not a full site.
  - Many showcased "websites" are **Figma/Framer prototypes** (Dribbble tags).
- **Harness mechanism:**
  - **Scope discipline:** a `hero-first` mode that spends the budget on a single section until it passes, before generating the rest.
  - **Expectations file** (`.design-engineering/budget.md`): rounds, credits, human checkpoints.
  - **A "pick-the-best-take" gallery:** keep every round's screenshot/video, as recommended in research note 00.

### #3 (a) Visual references vs text-only prompts
- **Evidence:**
  - Anthropic's own best practice: "Give Claude a visual mock… take screenshots of the result, and iterate until its result matches the mock". https://www.anthropic.com/research/claude-code-best-practices
  - Komputer Mechanic's flow loads a **reference image as "source of truth"**.
  - Om Patel: "AI is good at copying, terrible at imagining… screenshot what you like."
  - Marina's and Marcelo's flows start from an image.
- **Harness mechanism:**
  - A `references/` intake. Each reference carries a **"take / don't take" note** (layout, type, motion), to avoid cloning.
  - The `/design` brief refuses to start without ≥3 references or a generated mood board.
  - The critic compares render ↔ reference **side by side at fixed viewports**.

### #4 (e) Iteration with the model seeing its own render (and motion)
- **Evidence:**
  - Anthropic: "after **2-3 iterations** it will typically look much better. Give Claude the tools to see its outputs."
  - Harness article (note 00): 5–15 rounds plus a calibrated evaluator.
  - Komputer Mechanic: 1920×1080 headless screenshot beside the reference.
  - Arnie936 skill: Playwright-tested.
  - scroll-world: an **SSIM seam gate** on encoded clips.
- **Gap specific to motion:** static screenshots cannot judge motion.
- **Harness mechanism:**
  - The Playwright critic records **scroll-through video / frame strips at 0/25/50/75/100% scroll**.
  - Check for jank with a performance trace.
  - Apply a rubric with hard floors.
  - Evaluator calibration anchors.

### #5 (c) Vetted motion recipes vs generic fade-ins
- **Evidence:**
  - Codrops convergence on specific recipes (Lenis on `gsap.ticker`, masked SplitText, shader-uniform tweens, scrubbed camera timelines).
  - GSAP ships **official agent skills** so the model spends tokens "on the creative work instead of the plumbing".
  - Osmo/Motion Prompts sell **recipe libraries** (Osmo: 210+ resources by 35+-SOTD devs).
  - Brandon Yasin's designer gave **animated references beside the layouts**.
- **Harness mechanism:**
  - `motion-recipes/` holds named, tested recipes with exact specs (duration, ease such as `expo.out`/`power4.inOut`, stagger, mask, scrub, pin). Examples: `hero-mask-reveal`, `image-sequence-scrub`, `shader-reveal`, `sticky-grid`, `flip-transition`, `velocity-skew`.
  - Install `greensock/gsap-skills`.
  - **Lint rule:** fail on `opacity`-only entrances or on animating layout props.
  - A reduced-motion fallback is mandatory.

### #6 (f) Typography and art direction defaults
- **Evidence:**
  - Anthropic's frontend-design skill exists because of "distributional convergence": "Avoid generic fonts like Arial and Inter". https://claude.com/resources/articles/improving-frontend-design-through-skills
  - Om Patel: "inter/lucide combo… instant tell".
  - Marina sells design-systems courses, and her flow is design system first.
- **Harness mechanism:**
  - `DESIGN.md` / tokens first: type pairing from a **curated, licensed font shortlist** (Fontshare, Google, Pangram…), scale, palette ≤5, spacing, motion tokens.
  - **Banned-defaults hook:** Inter/Roboto/Arial/Lucide default, purple-on-white gradient, centered hero with two buttons.

### #7 (d) Assembling from premium component registries
- **Evidence:**
  - tenfoldmarc's starter (UI/UX Pro Max + Framer Motion + **21st.dev Magic**).
  - Marina hands out **Framer components** for her scroll effects.
  - Marcelo: "Stop using AI to design from scratch" plus HorizonX components.
  - Registries are real and installable (§6).
- **Caveat:** registry effects (Magic UI, Aceternity) are themselves recognisable "AI-landing-page" tropes. Overuse becomes the new template look.
- **Harness mechanism:**
  - Pre-configure `components.json` registries.
  - Add a `registry-scout` step that proposes 2–3 items per section through the shadcn MCP.
  - Set a **max of 1–2 signature registry effects per page**.
  - Restyle every installed item against the tokens.

### #8 (h) Tool-specific features
- **Evidence:**
  - The creators' main tools are **not Claude Code**: Framer (Marina), Genspark, Higgsfield plugin, Base44, Replit, Webflow + Modulify (Sergey).
  - These win because they **bundle image/video generation with the builder** (Genspark: "product visuals → moodboard → hero video → prototype").
  - The leaked v0 prompt mostly pins shadcn/lucide/Tailwind variables (https://github.com/2-fly-4-ai/V0-system-prompt), so it is not a taste advantage.
  - Anthropic's **Claude Design** (17 Apr 2026, handoff to Claude Code, `/design` and `/design-sync` since June 2026) closes part of this gap. Sources are secondary blogs, so treat as UNVERIFIED against Anthropic primary docs: https://aiweekly.co/alerts/claude-design-gains-github-import-and-claude-code-handoff
- **Harness mechanism:** give Claude Code the same bundle via MCPs:
  - generation: Higgsfield or local ComfyUI;
  - 3D: Tripo, or local Hunyuan3D/TRELLIS;
  - components: 21st.dev / shadcn MCP;
  - optionally a canvas: Paper MCP or Claude Design.

### #9 (new) Concept and narrative over feature lists
- **Evidence:**
  - Creator pieces are built around **one object and one camera move** (a bottle, a box, a beetle, a spider; "fly through the world" dioramas).
  - "Detailed text prompts" typically enumerate sections and features.
  - Harness article: wording like "museum quality" steers convergence.
- **Harness mechanism:**
  - A `concept.md` step before layout: one sentence of metaphor, a hero object, a camera path, 3 adjectives, and an "anti-references" list.
  - The critic scores originality against it.

### #10 (new) Medium mismatch
- **Evidence:** many showcased pieces are Framer/Webflow sites, Figma prototypes or video renders, not hand-coded React. The user benchmarks code output against video edits.
- **Harness mechanism:**
  - Allow **video-first heroes** (an image sequence or `<video>` scrub).
  - Treat "prototype-grade" and "production-grade" as separate gates.

---

## 5. The "object → 3D-looking render → video → frames → scroll-scrubbed sequence" pipeline

| Step | What it is | Needs a generative model? | Hosted tools seen with creators | Local / free alternatives |
|---|---|---|---|---|
| 1. Object input | product photo or text concept | no (photo) / yes (text) | — | — |
| 2. "3D-looking" hero still | relight, restage or isometric render of the object | **yes** (image gen/edit), or a real 3D render | Nano Banana Pro, GPT Image 2, Midjourney, Reve, Krea; Tripo (image→3D) | see agent report below |
| 3. Camera-move video | image-to-video with **start/end frames** (end frame = next scene's start, for seamless chains) | **yes** (video model) | Seedance 2.0 (Higgsfield), Kling 3.0/4.0 (frames mode: start/end or up to 10 keyframes, ≤30 s per https://www.locallabdigest.com/blog/kling-4-0-tutorial), Veo | see agent report below. A 3D route needs no video model: Blender turntable/camera path → frames |
| 4. Frames | `ffmpeg` → WebP/AVIF sequence, or a tight-GOP MP4 for `currentTime` scrub | no, Claude Code can do it | — | ffmpeg |
| 5. Scroll scrub | preload frames → draw to `<canvas>` from a GSAP ScrollTrigger `scrub` timeline (or a scroll-driven video) | no | GSAP, Lenis | free (GSAP standard licence) |
| 6. QA | seam check, mobile tiers, Low Power fallback | no | scroll-world: SSIM seam gate, 720p phone / 1080p desktop, iOS Low Power still fallback (https://github.com/cth9191/scroll-world) | Playwright + ffmpeg ssim |

**Claude Code lacks steps 2 and 3, and only those.** Steps 4–6 are pure code/CLI work it already does well.

(Hosted-bundle details, Abacus.AI and local-model specifics: see §7, from the delegated sub-research.)

---

## 6. Registry facts (shadcn CLI / MCP)

**Ground truth:**
- The official index https://ui.shadcn.com/r/registries.json was fetched 2026-11-08 → **548 registries**.
- `shadcn@4.23.0` (`npm view shadcn version`) **auto-discovers namespaces that are in this index and writes them into `components.json`**. Source: `package/dist/index.js` calls `getRegistriesIndex({useCache:…})`, then on `writeFile` merges into `components.json` with the spinner "Updating components.json.".
- So `npx shadcn@latest add @magicui/marquee` works without manual config.
- Note: the docs page (https://ui.shadcn.com/docs/registry/namespace) still says "The CLI never automatically adds registries", which conflicts with the installed code. **The code wins.**
- The shadcn MCP (`npx shadcn@latest mcp init --client claude`) only browses registries configured in `components.json`. https://ui.shadcn.com/docs/mcp

| Library | Namespace in official index | Item URL template | Probe (2026-11-08) | Items (index) | Licence |
|---|---|---|---|---|---|
| Magic UI | **@magicui** | `https://magicui.design/r/{name}` (redirects to `.json`) | `marquee` → 200, `registry:ui` | 260 | **MIT** (GitHub API, magicuidesign/magicui, 23.1k★) |
| Aceternity UI | **@aceternity** | `https://ui.aceternity.com/registry/{name}.json` | `3d-card` → 200. Index health **"degraded: Sampled registry items are failing validation"** | 316 | **Custom "Aceternity License"**: unlimited end products incl. client work. No redistributing source, no reselling on marketplaces, no templates for sale. https://ui.aceternity.com/licence (free vs Pro terms are not separated on that page) |
| React Bits | **@react-bits** | `https://reactbits.dev/r/{name}.json` | `SplitText-TS-TW` → 200, deps `gsap@^3.13.0`, `@gsap/react` | 1274 (= ~218 components × 4 variants JS/TS × CSS/TW). Top deps: motion 112, gsap 72, **ogl 40**, three 24 | **MIT + Commons Clause**: commercial use in apps/sites OK. You may not sell or redistribute the components themselves. LICENSE.md: https://github.com/DavidHDev/react-bits |
| Motion Primitives | **@motion-primitives** | `https://motion-primitives.com/c/{name}.json` | `text-effect` → 200, deps `motion` | 33 | **MIT** (ibelick/motion-primitives) |
| 21st.dev | **Not in the official index.** | `https://21st.dev/r/...`. A test request for `/r/magicui/marquee` returned **403 `{"error":"Authentication required"}`** | needs auth | — | Per-author licences; the platform repo serafimcloud/21st is MIT. Check each component. |

Also healthy in the index and relevant: @animate-ui (789 items), @cult-ui, @kokonutui, @eldoraui, @skiper-ui.

**21st.dev Magic MCP:**
- Renamed to "**21st MCP**"; `@21st-dev/magic` is now a compatibility proxy.
- Install: `claude plugin marketplace add 21st-dev/magic-mcp` then `/plugin install 21st`, or `npx @21st-dev/cli@latest init --client claude`.
- Tools: `search`, `get_component`, `generate`, `iterate_generation`, `get_inspiration`, `search_logo`, `get_usage`.
- **API key is required** (free, from 21st.dev/mcp, env `API_KEY_21ST`). Old Magic-console keys were reset.
- `generate` / `iterate_generation` need AI access, otherwise `ai_subscription_required`.
- Licence ISC, 6.4k★. https://github.com/21st-dev/magic-mcp

**21st.dev pricing** (https://21st.dev/pricing):

| Plan | Price | What you get |
|---|---|---|
| Free | $0 | **2 free copies/day**, no AI credits, no unlimited MCP retrieval |
| Builder | $6/mo yearly or $8 quarterly | unlimited installs + unlimited MCP retrieval, no AI credits |
| Builder + AI | $15 / $30 / $60 per month yearly, for 500 / 1,000 / 2,000 credits ($20 / $40 / $80 quarterly) | +100 credits for $5 |
| Team | $7.50/seat; Team + AI $18.75/seat (yearly) | — |

---

## 7. Abacus.AI ChatLLM / DeepAgent and the local alternatives

**Status:** partial. The delegated sub-research ("abacus-pipeline") had not returned when this note was handed back. Below is only what I saw myself in search snippets.

**Pricing and naming:**
- ChatLLM has two plans: **Basic $7 for the first month, then $10/mo**, and **Pro $20/mo**.
- The agent (formerly **DeepAgent**, now branded "Abacus AI Agent") is included in Pro. One reviewer says it is also on Basic.
- Sources: https://www.eesel.ai/blog/abacus-ai , https://blog.abacus.ai/blog/2026/03/23/abacus-ai-review-chatllm-deepagent-pricing-2026/ , https://deepagent.abacus.ai/
- Abacus's own blog: use ChatLLM for 1–2-prompt tasks, and DeepAgent for anything that "would turn into a mini project".

**UNVERIFIED, still to check on abacus.ai/pricing and the help docs:**
- the exact image and video models bundled;
- whether DeepAgent hosts sites on custom domains and allows code export;
- the credit limits.

**Creator link:** none found. No search result connects Marcelo Design X (or any listed creator) to Abacus. The user's claim that "this creator uses it for everything" is UNVERIFIED.

**What a bundle like Abacus, Genspark or Higgsfield adds over Claude Code alone:** an LLM agent plus image/video generation plus hosting under one subscription. Claude Code has no native image or video generation. That is steps 2–3 of §5.

**Local / free alternatives for steps 2–3:** not yet verified (VRAM, licences). Candidates to check:
- images: FLUX.1 schnell/dev, Qwen-Image / Qwen-Image-Edit, FLUX Kontext via ComfyUI;
- image→3D: TRELLIS, Hunyuan3D-2, Stable Fast 3D;
- image→video: Wan 2.1/2.2, LTX-Video, HunyuanVideo, FramePack;
- a Blender camera-path render (no generative model needed);
- a ComfyUI MCP for Claude Code.
