---
title: Community Sources — shadcn registries, pmndrs, free assets, Figma and Blender
id: engineering/community-sources
load_when: pulling a component from a shadcn registry or 21st.dev, using Libraries.dev or affectUI, porting a React part to a static HTML site, choosing a drei or post-processing part for a 3D scene, fetching an HDRI / model / texture, reading a Figma Community file, driving Blender, recording a third-party licence, before hand-rolling an effect a registry may already ship (the /ui-sources skill runs this file)
rubric: [originality, art_direction, token_adherence, build_quality, performance, imagery, runtime_health]
sources: [https://ui.shadcn.com/r/registries.json (fetched 2026-11-16, 565 entries; re-fetched 2026-12-02, 631 entries), each registry's registry.json (fetched 2026-11-16), licence URLs in the Catalogue (fetched 2026-11-16, the shortlist re-fetched 2026-12-02), https://www.affectui.com/llms.txt and /r/registry.json (2026-12-02), https://libraries.dev/llms.txt and github.com/Jakubantalik/Libraries.dev at 7739409 (2026-12-02), https://21st.dev/mcp.md (2026-12-02), npm view of @magicuidesign/mcp 2.1.1, @21st-dev/cli 1.18.1, border-beam 1.4.1 (2026-12-02), MCP handshakes run 2026-12-02 (shadcn 4.23.0, @magicuidesign/mcp 2.1.1, affectui HTTP, 21st HTTP 401 without key), shadcn@4.23.0 + @shadcn/registry@0.2.1 in the npx cache (~/.npm/_npx/93e9e41efd303b04), sites/riser/node_modules/@react-three/drei 10.7.9 typings, npm view + npm pack of @react-three/postprocessing 3.2.2 and postprocessing 6.39.6 (2026-11-16), https://polyhaven.com/license, https://github.com/Poly-Haven/Public-API/blob/master/ToS.md, https://polyhaven.com/llms.txt, https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/, https://github.com/ahujasid/mcp-for-blender (README + LICENSE), research/07-creator-forensics.md §4 #7 and §6, docs/superpowers/specs/2026-11-13-deos-3d-composition-design.md D3]
---
# Community Sources — shadcn registries, pmndrs, free assets, Figma and Blender

Every licence, count and version below was fetched or run on **2026-11-16** unless dated otherwise. On **2026-12-02** the licences of @magicui, @motion-primitives, @cult-ui, @animate-ui, @react-bits, @aceternity and shadcn/ui were re-fetched (unchanged), the index health re-read, and @affectui, Libraries.dev and 21st.dev added (section A2). Registries change weekly: re-check the licence URL before you add an item, and re-date the row in `TOOLING_GUIDE.md` when it changes.

## Why it matters
- The "pro 3D" sites in the creator research are assembled, not hand-rolled: registries, pmndrs helpers, rendered assets (`research/07` §4 #1 and #7). Hand-rolling every effect burns the round budget on parts instead of composition.
- The same registries are the new template look. Magic UI and Aceternity effects are recognisable "AI landing page" tropes (`research/07` §4 #7). A part shipped in its demo state lowers `originality` and `art_direction` faster than a plain section would.
- "Free" isn't one licence. On 2026-11-16 the shortlist ran from MIT to MIT + Commons Clause, a custom licence, and an all-rights-reserved site ToS. A client site that ships one without a record is a liability.
- Each third-party fetch at runtime (a hotlinked HDRI, a live API) is a performance cost, a privacy leak and a single point of failure.

## Principles
1. **Search before you hand-roll; read before you add.** Look in the registry, then read the item's source (`view` / `--dry-run`), then decide.
2. **Parts, never the design.** Use at most 1–2 signature registry effects per page (`research/07` §4 #7). The art direction picks the moment; the registry only supplies the mechanism.
3. **The site's tokens win.** Every colour, duration, easing, radius and spacing in an added item gets re-expressed as `--color-*`, `--duration-*`, `--ease-*`, `--radius-*` or `--spacing-*`.
4. **Licence recorded at add time**, in `design/TECHNICAL_SPEC.md` → "Third-party code", never "later".
5. **Self-host everything.** No hotlinked assets and no live third-party API in the shipped page (Riser's standard: "No analytics, no third-party requests", `sites/riser/design/TECHNICAL_SPEC.md:111`).
6. **Data stays on the user's machines.** Figma writes, blender-mcp's cloud integrations and context7 queries send data out. Use them only when the user names the service, and keep queries generic.
7. **Pin versions.** `postprocessing` 6.39.6 caps three at `< 0.188.0`, and the sites pin three 0.187.0. Upgrading three alone breaks the peer range.

## Catalogue

### A. shadcn registries (index: 565 entries on 2026-11-16, up from 548 on 2026-11-08)
Counts and dependency tallies come from each registry's `registry.json` (URL template from the index with `{name}=registry`). "Deps" counts the items that declare each package. "Health" is the index's own `health.status`.

| Namespace | Items | Good for in a premium site | Licence (verified 2026-11-16) | Deps (items) | Health | Trope risk |
|---|---|---|---|---|---|---|
| `@react-bits` | 1274 (≈ 4 variants each: JS/TS × CSS/TW) | split/blur/decrypt text, WebGL backgrounds (OGL), a few three scenes, image trails | **MIT + Commons Clause**: use in an app, site or product is allowed; "you do not sell, sublicense, or redistribute the components themselves". The same applies to the tools, sounds and exports sold as packs. [LICENSE.md](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md) | motion 112, gsap 72, ogl 40, three 24, r3f 4; 400 items pull `SoundEngine` | healthy | high: aurora, particle and glitch backgrounds |
| `@magicui` | 260 (179 examples) | marquee, number ticker, text-animate, animated beams, dot/grid patterns | **MIT** [LICENSE.md](https://github.com/magicuidesign/magicui/blob/main/LICENSE.md) | motion 31, cobe 1; **15 items inject `cssVars`, 16 inject `css`** into the site stylesheet | healthy | very high: shimmer buttons, border beams, globe |
| `@aceternity` | 321 (188 blocks) | macbook-scroll, container-scroll-animation, 3d-card, lens, layout-grid, canvas-reveal-effect, dither/cloud shaders | **Custom "Aceternity licence"**: "You can create unlimited end products for yourself or your clients"; no redistributing the source, no marketplace resale, no templates for sale. [licence](https://ui.aceternity.com/licence) | motion 205, three 10, r3f 3, drei 2, @tabler/icons-react 76 | **degraded** ("Sampled registry items are failing validation") | very high: spotlight, beams, sparkles, 3d-pin |
| `@motion-primitives` | 33 | text-effect, in-view, transition-panel, small motion primitives | **MIT** [LICENCE.md](https://github.com/ibelick/motion-primitives/blob/main/LICENCE.md) | motion 33 | healthy | low: primitives, not looks |
| `@threecn` | 28 | `scene-container` (theme-aware canvas), `product-showcase` (pedestal, contact shadows, studio light), `product-viewer`, `crystal` (refraction), `text-3d`, `wave-terrain` (wireframe) | **MIT** [LICENSE](https://github.com/ln-dev7/threecn/blob/master/LICENSE) | three, r3f, drei: all 28 | healthy | **high**: most items (globe, warp-tunnel, dna-helix, metaballs, vortex, cloth, attractors) are the "generic shader demo" anti-pattern. They are parts at best and never the hero; only `scene-container` and `product-showcase` are scaffolds worth reading |
| `@3d-viewer` | 4 (`model-viewer`, `-core`, `-controls`, `-inspector`) | a product or spec page where the **visitor** inspects a model | **MIT** (GitHub licence field of [michidk/shadcn-3d-viewer](https://github.com/michidk/shadcn-3d-viewer)) | three, r3f, drei, three-stdlib, @base-ui/react, lucide-react | healthy | low, but the toolbar is app chrome: use `-core` |
| `@skiper-ui` | 37 free items listed (`skiper3`…`skiper106`); Pro is paid | perspective carousels, progressive blur, SVG follow-scroll, text-roll nav, clip-path masks | **Not cleared.** No component licence found. The [Terms of Service](https://skiper-ui.com/docs/terms-of-service) say "All intellectual property rights are reserved" and "You must not: … Reproduce, duplicate or copy material from skiper-ui.com". Get written permission before client use. | framer-motion 31, lenis 6, swiper 5, gsap 2 | healthy | medium |
| `@cult-ui` | 307 (≈ half are demos) | texture-card/overlay, shader-lens-blur, fluted-glass, distorted-glass | **MIT** [LICENSE.md](https://github.com/nolly-studio/cult-ui/blob/main/LICENSE.md) | motion 65, @paper-design/shaders-react 10, cobe 2, three 1; 199 items pull shadcn base primitives (`button` 25, …) | healthy on 2026-12-02 (degraded on 2026-11-16: "The last two CLI dry-run checks failed") | medium |
| `@animate-ui` | 789 (mostly animated icons) | animated icon sets, motion-wrapped Radix/Base UI primitives | **MIT + Commons Clause**: "do not sell or redistribute the components themselves in their original form". [LICENSE.md](https://github.com/imskyleen/animate-ui/blob/main/LICENSE.md) | none declared in the manifest (items carry no `files` there): read each item | healthy | low–medium |
| `@smoothui` | 275 | micro-interactions: toggles, buttons, feedback states | **MIT** [LICENSE](https://github.com/educlopez/smoothui/blob/main/LICENSE) | motion 222, @base-ui/react 31; 7 items inject `cssVars` | healthy | medium |
| `@kokonutui` | 121 | AI-app widgets, buttons, cards | **MIT** [LICENSE](https://github.com/kokonut-labs/kokonutui/blob/main/LICENSE) | motion 69, lucide-react 65 | healthy | high on marketing pages (the AI-product look) |
| `@fancy-ui` | 161 | liquid-glass, frosted-glass, displacement-text, line-reveal | **MIT** [LICENSE](https://github.com/RamaHerbin/fancy-ui/blob/main/LICENSE) | registry deps: utils 159, internals-dom 133, **sound 69** | healthy | high. Several names match `@aceternity` / `@magicui` items (container-scroll, text-generate-effect, colourful-text, bento-grid): provenance UNVERIFIED, so prefer the original |
| `@eldoraui` | 115 (58 examples) | animated text, backgrounds, a few WebGL bits | **MIT** [LICENSE.md](https://github.com/karthikmudunuri/eldoraui/blob/main/LICENSE.md) | motion 17, three 2, ogl 1, cobe 1; 1 item injects `cssVars` | healthy | medium-high |
| `@affectui` (added 2026-12-02) | 128 in the public `registry.json` (75 free items, each with a `-clean` twin); 277 on the site, 202 of them Pro | AI-product UI: tool-call cards, thinking loader, decision inbox, notification stack; blocks: integration-beam, model-orbit, logo-marquee; motion: number-ticker, text-reveal, grid-background | **75 free items MIT**; the other 202 are "affectUI Pro, a one-time purchase" and answer 401 without the buyer's `AFFECTUI_TOKEN` ([llms.txt](https://www.affectui.com/llms.txt)). No licence file found in a public repo: the MIT claim is the vendor's own text, so keep a copy of the item header with the code | **none**: "Every item is one .tsx file with its styles inside – no Tailwind, no animation library" (React 19) | healthy | medium on marketing pages (AI-dashboard look); blocks such as testimonial-wall and logo-cluster invite fake proof: never with invented names |
| `@shadcn` (the base) | 65 `registry:ui` primitives (2026-12-02) | accessible primitives on Radix / Base UI: dialog, popover, tabs, command, sheet | **MIT** [LICENSE.md](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md) | Radix or Base UI per item, `cn` | n/a (built in) | low: the primitives are neutral; the "shadcn look" comes from leaving the default tokens |

**Which registry for which need** (search here first, then read the source):

| Need | Look first | Then | Avoid |
|---|---|---|---|
| A text entrance that fits the brand's voice | `@motion-primitives` (text-effect) | `@react-bits` text (TS-TW variant) | glitch, decrypt and typewriter unless the brief asks for them |
| A 3D product on a stage | `@threecn/product-showcase`, `scene-container` | drei directly (section B) | any other `@threecn` item as the hero (generic shader demos) |
| Visitor-driven model inspection | `@3d-viewer/model-viewer-core` | drei `PresentationControls` | full `model-viewer` toolbar on a marketing page |
| A glass or refraction material | `@threecn/crystal`, `@cult-ui/fluted-glass` (2D) | drei `MeshTransmissionMaterial` | several glass objects in one viewport |
| Scroll mechanics (stack, pin, mask) | `.design-engineering/recipes/` first (sticky-stack, clip-reveal, scroll-film) | `@aceternity` container-scroll, `@skiper-ui` (not cleared) | a registry scroll effect fighting the recipe's scroll driver |
| Micro-interactions | `@smoothui`, `@animate-ui` icons | `@motion-primitives` | sound effects (`@fancy-ui` sound, react-bits `SoundEngine`) |
| Data or tools flowing into the product (an integration diagram) | `@affectui/integration-beam` (choreographed pulses, measured from the real tiles, stacks on narrow widths) | `@magicui/animated-beam` (one quadratic path per pair, a moving gradient) | logos of tools the product doesn't connect to; a beam per decorative dot |
| A measured number arriving | `@magicui/number-ticker` (spring, starts in view) | `@affectui/number-ticker` | a ticker on a number that is not measured or sourced |
| An AI or agent waiting state (2 s and more) | Libraries.dev `thinking-orbs`, then `border-beam` over 3 s (its own placement rules, A2) | `@affectui/thinking-loader` | any effect on waits under 2 s |
| Accessible primitives (dialog, popover, tabs, command) | `@shadcn` | `@animate-ui` (the same primitives with motion) | hand-rolled focus traps |

### A2. Sources outside the shadcn index, and the MCP servers (added 2026-12-02)

**Libraries.dev** ([llms.txt](https://libraries.dev/llms.txt), repo `Jakubantalik/Libraries.dev`, read at commit `7739409`).
- Nine effect libraries, one React component each, on npm: `border-beam` 1.4.1, `thinking-orbs`, `liquid-gooey`, `voice-glow`, `voice-ring`, `distortion-waves`, `bot-avatars`, `metal-fx`, `img-fx`. React ≥ 18; SwiftUI and React Native ports for some. **MIT** (repo LICENSE, "Copyright (c) 2026 Jakub Antalik").
- Three on-device models (Mood recognition, Voice position, Magnetic UI) under the **Libraries.dev Model License**: free for development and non-commercial apps; a commercial release needs Pro or Business. Never ship one in a client site without that licence, and never commit a model file.
- The free agent skill is vendored as `.claude/skills/libraries-dev/` (MIT, unchanged, with `PROVENANCE.md`). Its placement rules are the author's and worth following: nothing for waits under 2 s; Thinking orbs at 2 s and more; Border beam on the working element past 3 s; never two effects on the same or neighbouring elements; "static emphasis that never changes state" gets a plain border, not a beam.
- Not a shadcn registry and no public MCP (Business plans add a team MCP).

**21st.dev** ([mcp.md](https://21st.dev/mcp.md)). A community catalogue of React + Tailwind components, installed through the shadcn CLI from each component page. The MCP endpoint `https://21st.dev/api/mcp` needs a personal key (`x-api-key` or Bearer); without one it answers 401 (tested 2026-12-02). Per the page: `search` is free and returns metadata only, `get_component` is paid retrieval, `generate` is paid on the free tier, and `search_logo` is free. Web browsing allows 2 free copies a day. **Licence per author**: record the author and their licence for each item, or don't ship it.

**MCP servers for these sources** (all in `.mcp.json`; handshakes run 2026-12-02):

| Server | Transport | Key | Tools | Covers |
|---|---|---|---|---|
| `shadcn` | `npx shadcn@4.23.0 mcp` (stdio) | none | `search_items_in_registries`, `view_items_in_registries`, `get_item_examples_from_registries`, `get_add_command_for_items`, `get_audit_checklist`, `list_items_in_registries`, `get_project_registries` | every namespace in the root `package.json` → `registries`, @affectui included |
| `magicui` | `npx @magicuidesign/mcp@2.1.1` (stdio, MIT) | none | `searchRegistryItems`, `getRegistryItem` (`includeSource`, `includeExamples`), `listRegistryItems` | @magicui with source and examples in one call |
| `affectui` | `https://www.affectui.com/api/mcp` (HTTP) | none for free items | `search_components` (`free_only`), `list_components`, `get_component`, `get_source` | @affectui |
| `21st` | `https://21st.dev/api/mcp` (HTTP) | `TWENTY_FIRST_API_KEY` (env; empty means the server fails to connect, harmlessly) | `search`, `get_component`, `get_inspiration`, `search_logo`, `generate` (per the page; the live `tools/list` is authoritative) | 21st.dev |

Aceternity, React Bits and Motion Primitives have no official MCP server; community servers exist on npm (`aceternityui-mcp`, `reactbits-mcp-server`) and are **not** used: the shadcn MCP reads the same registries from the vendors themselves.

Queries leave the machine. Describe the UI ("a hub with tools joined by beams"), never the client, its copy or its data.

### B. pmndrs for 3D composition
**Versions** (`npm view <pkg> version license peerDependencies`, 2026-11-16):
- `@react-three/drei` **10.7.9**, MIT; peers react ^19, three ≥ 0.159, r3f ^9. Riser pins drei 10.7.9, r3f 9.8.2, three 0.187.0 (`sites/riser/package.json`).
- `@react-three/postprocessing` **3.2.2**, MIT; peers three ≥ 0.156.0, postprocessing ^6.36.0, r3f ≥ 9.7.0; depends on `n8ao` ^2.0.0 and `maath`.
- `postprocessing` **6.39.6**, **Zlib**; peer three **≥ 0.168.0 < 0.188.0**.

**drei catalogue.** Each component below exists in `sites/riser/node_modules/@react-three/drei/{core,web}/*.d.ts` (checked 2026-11-16). The "use when" lines are composition judgement: read the prop types in the `.d.ts` before you use one.

| Component (file) | Use when | Cost / trap |
|---|---|---|
| `Edges` (core/Edges.d.ts, `threshold` prop) | line art over a mesh: crease edges above an angle give the technical-drawing look | fat lines (`LineSegmentsGeometry`/`LineMaterial`, `lineWidth` prop). Set line weight per hierarchy (outline > crease > hidden) |
| `Outlines` (core/Outlines.d.ts) | an ink silhouette around an object | an inverted hull: thin geometry shows gaps |
| `Wireframe` (core/Wireframe.d.ts) | a shader wireframe on existing geometry, the "wirefont" stage before the object resolves | triangle edges read as CG mesh, not drawing. Prefer `Edges` for "measured" line art |
| `Line`, `Segments` (core/Line.d.ts, core/Segments.d.ts) | dimension lines, leaders, construction lines; `Segments` batches many | one `Line` per segment is a draw call each |
| `MeshTransmissionMaterial` | the one hero glass or liquid object | an extra scene render per material. One per viewport, with lower samples and resolution on mobile |
| `Environment` + `Lightformer` | IBL from a **self-hosted** HDRI (`files="/hdri/…"`), or a procedural studio from Lightformers (no download) | `preset=` fetches from `raw.githack.com` at runtime (`core/useEnvironment.js:8`): never ship it |
| `ContactShadows` | a cheap grounding shadow under a product | static scene: render once (`frames={1}`) |
| `AccumulativeShadows` + `RandomizedLight` (core/AccumulativeShadows.d.ts) | soft, raytraced-looking ground shadows for a still product | accumulates over frames: static objects only |
| `Float` | one idle object that must feel alive | a tell when everything floats. Never on a "measured" object |
| `View` (web/View.d.ts) | several 3D insets tracking DOM elements from **one** canvas | each extra `<Canvas>` is another WebGL context |
| `ScrollControls` (web/ScrollControls.d.ts) | an immersive-canvas shell that owns the scroll | conflicts with page-scroll films (`recipes/scroll-film`), so use one or the other |
| `Text`, `Text3D` (core/Text.d.ts, core/Text3D.d.ts) | type inside the scene, or extruded display type | `Text3D` needs a typeface JSON of the site font: check that the font licence allows conversion |
| `Center`, `Bounds` (core/Center.d.ts, core/Bounds.d.ts) | recentre an imported model; fit the camera to a subject per chapter | `Bounds` animates the camera, so don't stack it with a scroll-driven camera |
| `PerformanceMonitor`, `AdaptiveDpr`, `AdaptiveEvents` | degrade DPR and events when FPS drops | set a DPR floor so the line art doesn't alias to mush |
| Also present | `MeshPortalMaterial`, `Caustics`, `MeshReflectorMaterial`, `Stage`, `Backdrop`, `BakeShadows`, `SoftShadows`, `Gltf`/`useGLTF`, `Instances`, `Detailed`, `CameraControls`, `PresentationControls`, `Html`, `Sparkles` | `Stage` and `Sparkles` are demo looks: tune them or skip them |

**Post-processing worth paying for** (exports checked in the 3.2.2 tarball: `dist/effects/*.d.ts`, `dist/passes/N8AO.d.ts`). Costs are qualitative (UNVERIFIED as numbers); measure with `bin/deos verify <site> --perf`.

| Effect | Why | Cost | Default |
|---|---|---|---|
| `N8AO` (props: `aoRadius`, `intensity`, `quality` `performance`…`ultra`, `halfRes`, `depthAwareUpsampling`) | contact darkening grounds objects; the cheapest way to look rendered rather than WebGL | the heaviest of the five | `quality="performance"`, `halfRes` on mobile; off on low tier |
| `DepthOfField` | pull focus to the hero object in a still chapter | heavy; blurs in-scene type | only on chapters without in-scene text |
| `Noise` | film grain; hides gradient banding on dark grounds | cheap | low opacity; the brand decides if grain belongs |
| `Vignette` | quiet edge falloff toward the subject | cheap | subtle; a heavy vignette is a tell |
| `ToneMapping` (postprocessing exposes `AGX` and `NEUTRAL` modes, `build/types/index.d.ts`) | one consistent tone curve when the composer owns the output | cheap | match the curve the Blender renders used, or the live and rendered frames won't match |

Skip by default: `Bloom` on everything, `ChromaticAberration`, `Glitch`, `Pixelation`, `Water`. They are trope or brand-specific, and need the art direction's words to justify them.

### C. Free asset libraries
**Poly Haven** (HDRIs, textures, models):
- **Assets: CC0.** "You can use our assets for any purpose, including commercial work. You do not need to give credit or attribution when using them" ([polyhaven.com/license](https://polyhaven.com/license)).
- **API: separate terms** ([ToS.md](https://github.com/Poly-Haven/Public-API/blob/master/ToS.md)):
  - 2.1–2.3: free for any use, commercial included, with no key;
  - **2.4**: "all API calls must be made with a unique 'Referer' header or user-agent that matches your software name";
  - **2.5**: attribution applies "only to use of the live API service – it does not apply to the CC0 assets themselves once downloaded or self-hosted".
  
  So: download at build time with a named User-Agent and self-host, and no credit is required. A live API in the shipped page would need a "Powered by Poly Haven" credit, and DEOS doesn't ship live APIs anyway.
- The website ToS forbids "Web scraping or data mining without express permission". Use `api.polyhaven.com`, never the HTML (agent guide: https://polyhaven.com/llms.txt).
- Endpoints: `/search?q=…&t=hdris|textures|models` (results are `{slug, score}`), `/files/<slug>` (URLs, sizes, md5 per resolution).
- Measured: `tv_studio` 1k `.hdr` = 1,710,289 B (the 1k `.exr` = 1,638,131 B). The `ceramic_vase_02` 1k glTF = `.gltf` + 293,776 B `.bin` + 1k JPEG maps at 99–191 KB each.

**Others:**
- **ambientCG** (textures, said to be CC0): UNVERIFIED. https://docs.ambientcg.com/license/ timed out on 2026-11-16.
- **Kenney** (low-poly kits, said to be CC0): UNVERIFIED. https://kenney.nl/support returned 403 on 2026-11-16.

Don't use either until a fetch confirms the licence.

### D. Figma (the user's account)
- **Starter plan, View seat: "Up to 20 per month"** for tools that read from Figma. The limit is the same for View and Collab seats on every plan. Exempt: `add_code_connect_map`, `create_new_file`, `generate_figma_design` and `whoami` ([rate limits](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/), fetched 2026-11-16; `whoami` on 2026-11-13).
- Write tools don't count against the limit, but they **upload content to Figma's cloud**: ask the user first, every time.
- **Community file → usable frame:**
  1. On the Community page, click "Open in Figma". This copies the file into the user's drafts.
  2. Select the frame, then "Copy link to selection".
  3. The URL carries `fileKey` and `node-id` (convert `-` to `:`).
  
  Read the Community file's own licence on its page before you reuse any artwork.
- **Spend the 20 calls well:**
  - one `get_variable_defs` per file, for tokens;
  - one `get_screenshot` per frame you will actually build from;
  - `get_design_context` only for a frame whose structure you can't read from its screenshot;
  - `get_metadata` to list frames before choosing.
  
  Never call one to "have a look".
- **Ledger:** `sites/<site>/design/figma/calls.json` (shape in Recipes). Cache every raw result next to it. The workflow is `/figma-bridge` (`.claude/skills/figma-bridge/SKILL.md`); its "20 calls/month" line matches the doc.

### E. Blender
- **Headless Blender 5.2.2 LTS** (`/snap/bin/blender`, `bpy.app.version_string` on 2026-11-16) is how DEOS drives Blender:
  - `recipes/blender-turntable/` renders orbits (always pass `--python-exit-code 1`);
  - `recipes/sun-study/export_model.py` shows the `--export-model` path: builders record into `MODEL` and export the scene as JSON for live three.js, with no render.
- **Line-art stills:** 5.2.2 has `bpy.types.GreasePencilLineartModifier` and `WireframeModifier`, and modifier types `LINEART`, `WIREFRAME` and `GREASE_PENCIL_OUTLINE` (checked 2026-11-13 and again 2026-11-16).
  - Line art traces silhouettes and creases from a camera. Use it for "drawn" stills that must match the live `Edges`.
  - The Wireframe modifier makes tube geometry from edges, for a rendered wire.
- **`blender-mcp`: optional, NOT installed.**
  - The repo moved to [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender), and the PyPI package is now `mcp-for-blender` (`uvx blender-mcp` still runs). **Licence: MIT** (GitHub licence API, fetched 2026-11-16).
  - It is a Blender add-on that runs a socket server, plus an MCP server. `execute_blender_code` "allows running arbitrary Python code in Blender" (README warning).
  - Its integrations call **external services**: Poly Haven, Sketchfab, Poly Pizza, and AI generators (Meshy, Tripo, Hyper3D Rodin, Hunyuan3D, World Labs).
  - By default it sends "a minimal anonymous usage record" (install ID, tool name, versions, OS); `DISABLE_TELEMETRY=true` turns that off.
  - The user's rule is that data stays on their machines unless they name the service. So: not installed; if the user asks for it, use `DISABLE_TELEMETRY=true`, `BLENDER_MCP_SAFE_MODE=1`, and no cloud integration they haven't named. The headless scripts stay the default because they are reproducible.

## Recipes

### 1. Per-site `components.json` (Next 16 + Tailwind v4), for the CLI
The schema is from `@shadcn/registry` 0.2.1 (`dist/chunk-G4XCG644.js`). It is `.strict()`; the required keys are `style`, `tailwind.css`, `tailwind.baseColor`, `aliases.components` and `aliases.utils`. Registry keys must start with `@` and URLs must contain `{name}`. On Tailwind v4 the CLI maps the style to `new-york-v4` (`dist/chunk-BNK6BOPU.js`). Write the file by hand: **never run `shadcn init` in a site**, because it rewrites globals.css. Put it next to the site's `package.json` (`sites/riser/`, `sites/verre/site/`).

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": { "css": "src/app/globals.css", "baseColor": "neutral", "cssVariables": true },
  "aliases": {
    "components": "@/components",
    "ui": "@/components/vendor",
    "utils": "@/lib/utils",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "registries": {
    "@threecn": "https://threecn.dev/r/{name}.json",
    "@3d-viewer": "https://shadcn-3d-viewer.vercel.app/r/{name}.json",
    "@motion-primitives": "https://motion-primitives.com/c/{name}.json",
    "@magicui": "https://magicui.design/r/{name}",
    "@react-bits": "https://reactbits.dev/r/{name}.json",
    "@aceternity": "https://ui.aceternity.com/registry/{name}.json"
  }
}
```
- `"ui": "@/components/vendor"` keeps third-party code in one greppable folder for the critic and QA.
- Check that `@/lib/utils` exports `cn`: items import it, and `add` creates it (with `clsx` and `tailwind-merge`) if it's missing.

**The MCP doesn't read this file.** The shadcn MCP looks up registries at its own `process.cwd()` (`shadcn` 4.23.0 `dist/chunk-I2VXPUS4.js`), and that is the repo root, where `.mcp.json` launches it. It reads `<cwd>/package.json` → `"registries"` and `<cwd>/components.json` → `registries` (`@shadcn/registry` `chunk-BNK6BOPU.js`). On 2026-11-16, `list_items_in_registries(["@threecn"])` with no root map returned `NOT_CONFIGURED`. MCP search therefore needs the **root** `package.json` → `"registries"` map; the per-site `components.json` is for `add -c sites/<site>`. Keep the two maps in sync. The root map (13 namespaces, URLs from the index) was added on 2026-11-16, after which the MCP stopped answering `NOT_CONFIGURED`.

**Proxy on this machine.**
- The failure: with the default environment, Node picks `ALL_PROXY=<local SOCKS proxy>`, which refuses ("Socks5 proxy rejected connection").
- The workaround: clear it and let `HTTPS_PROXY` (<local HTTP proxy>) carry the request.
- Proof: `ALL_PROXY= all_proxy= npx --yes shadcn@4.23.0 search @threecn -q scene` from the repo root returned "Found 23 items" (2026-11-16, run by the lead).
- `.mcp.json` now sets `env: {"ALL_PROXY": "", "all_proxy": ""}` for the shadcn server. It takes effect after an MCP reconnect (`/mcp`).

### 2. Registry procedure (design-engineer)
1. **Need first.** Name the section, the moment from `ART_DIRECTION.md`, and the mechanism you lack. Check `.design-engineering/recipes/INDEX.md` first: a tested recipe beats a registry item.
2. **Search.** Use the MCP `search_items_in_registries({ query, registries: ["@threecn", "@motion-primitives"] })`. **Fallback when the MCP is down or proxy-blocked**, from the repo root (it reads the root map):
   ```bash
   ALL_PROXY= all_proxy= npx --yes shadcn@4.23.0 search @threecn -q "product" --json
   ALL_PROXY= all_proxy= npx --yes shadcn@4.23.0 view @threecn/product-showcase
   ```
3. **Read before adding.** Use the MCP `view_items_in_registries({ items: ["@threecn/product-showcase"] })`. Check:
   - the licence (Catalogue A, or re-fetch);
   - `dependencies` (new runtime weight?);
   - `registryDependencies` (does it pull shadcn base primitives?);
   - `cssVars`/`css` (does it write into globals.css?);
   - sound, autoplay and `Math.random()` at render time.
4. **Dry run, then add** (from the repo root):
   ```bash
   ALL_PROXY= all_proxy= npx shadcn@4.23.0 add @threecn/product-showcase -c sites/<site> --dry-run
   ALL_PROXY= all_proxy= npx shadcn@4.23.0 add @threecn/product-showcase -c sites/<site> --diff src/app/globals.css
   ALL_PROXY= all_proxy= npx shadcn@4.23.0 add @threecn/product-showcase -c sites/<site>
   ```
   - The MCP's `get_add_command_for_items` returns `shadcn@latest` (hard-coded): rewrite it to `@4.23.0`.
   - Then pin exact versions of any new dependency in the site's `package.json`, as the sites already do (`"three": "0.187.0"`).
5. **Re-express raw values in tokens** (Recipe 3), then run `bin/deos tokens check <site>`.
6. **Strip the trope state:**
   - remove sound, auto-play loops, glow and "shine" passes the direction didn't ask for;
   - remove the default gradient colours;
   - remove the demo copy.
   
   Then give it a `prefers-reduced-motion` path.
7. **Record** it in `design/TECHNICAL_SPEC.md` → "Third-party code" (Recipe 4).
8. **Look:** run `bin/deos capture <site>` and compare it with the section before (`bin/deos diff`).

### 3. Re-tokenising a registry item
Registry 3D items read shadcn's semantic variables. Here, `@threecn` reads them through `components/hooks/use-shadcn-theme.ts`: `--primary`, `--accent`, `--muted-foreground`, `--background`, `--border`. Map them **at the wrapper**, never globally (a global `--primary` would restyle every shadcn primitive). The token names below are illustrative: use the site's own.
```css
/* src/styles/vendor.css: scope the vendor vocabulary to DEOS tokens */
.vendor-3d {
  --primary: var(--color-steel-400);
  --accent: var(--color-ink-900);
  --muted-foreground: var(--color-ink-500);
  --background: var(--color-paper-50);
  --border: var(--color-ink-200);
}
```
Motion values move the same way:
- `transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}` becomes a read of `--duration-slow` / `--ease-out-expo` (the site's motion helper, `motion` rules);
- `rounded-xl`, `p-6` and `text-neutral-400` become the site's `--radius-*`, `--spacing-*` and `--color-*` utilities.

### 4. TECHNICAL_SPEC "Third-party code" entry
Add a `Third-party code` H2 to `design/TECHNICAL_SPEC.md`, with one row per item:
```md
| Item | Source (registry / URL) | Version or fetch date | Licence (URL) | Files | Changes from upstream |
|---|---|---|---|---|---|
| product-showcase | @threecn | 2026-11-16 | MIT (https://github.com/ln-dev7/threecn/blob/master/LICENSE) | src/components/vendor/threecn/* | tokens via .vendor-3d; auto-rotate removed; reduced-motion still |
| tv_studio 1k HDRI | Poly Haven API | 2026-11-16 | CC0 (https://polyhaven.com/license) | public/hdri/tv_studio_1k.hdr | none |
```

### 5. Fetch a Poly Haven asset and self-host it
```bash
#!/usr/bin/env bash
# polyhaven-fetch.sh <site-public-dir> <hdri|model> <slug> [res]: CC0, self-hosted, md5-checked
set -euo pipefail
pub=$1 kind=$2 slug=$3 res=${4:-1k}
ua="deos-harness/1.0"                                   # API ToS 2.4: name your software
meta=$(curl -fsS -A "$ua" "https://api.polyhaven.com/files/${slug}")
if [ "$kind" = hdri ]; then
  dir="$pub/hdri"; mkdir -p "$dir"
  url=$(jq -r --arg r "$res" '.hdri[$r].hdr.url' <<<"$meta")
  md5=$(jq -r --arg r "$res" '.hdri[$r].hdr.md5' <<<"$meta")
  curl -fsS -A "$ua" -o "$dir/${slug}_${res}.hdr" "$url"
  echo "$md5  $dir/${slug}_${res}.hdr" | md5sum -c -
else
  dir="$pub/models/$slug"; mkdir -p "$dir/textures"
  jq -r --arg r "$res" '.gltf[$r].gltf | ([{path:(.url|split("/")|last), url, md5}]
      + [.include|to_entries[]|{path:.key, url:.value.url, md5:.value.md5}]) | .[]
      | "\(.md5)\t\(.path)\t\(.url)"' <<<"$meta" |
  while IFS=$'\t' read -r md5 path url; do
    curl -fsS -A "$ua" -o "$dir/$path" "$url"
    echo "$md5  $dir/$path" | md5sum -c -
  done
fi
```
- The jq paths were tested on 2026-11-16 against the real `/files/tv_studio` and `/files/ceramic_vase_02` responses.
- Use it like this: `polyhaven-fetch.sh sites/<site>/public hdri tv_studio 1k`, then `<Environment files="/hdri/tv_studio_1k.hdr" />`.
- Start at 1k for an environment that's only reflected. Go to 2k only if the HDRI is visible as a backdrop, and justify the bytes in `ASSET_PLAN.md`.
- Re-encode model textures with `bin/deos images optimize`.

### 6. A composed product stage in drei (no runtime fetch)
```tsx
<Canvas dpr={[1, 2]} camera={{ fov: 30, position: [0, 0.4, 4] }}>
  <Environment files="/hdri/tv_studio_1k.hdr" environmentIntensity={0.6}>
    <Lightformer form="rect" intensity={2} position={[2, 1, 1]} scale={[1, 3, 1]} />  {/* key strip on steel */}
  </Environment>
  <Center top>
    <mesh geometry={body}><meshStandardMaterial metalness={1} roughness={0.25} /><Edges threshold={20} /></mesh>
  </Center>
  <ContactShadows frames={1} opacity={0.35} blur={2.5} far={1} />
  <PerformanceMonitor onDecline={() => setDpr(1)} />
</Canvas>
```
Colours come from tokens read at runtime (`getComputedStyle(root).getPropertyValue('--color-…')`), not from hex literals.

### 7. Figma call ledger: `sites/<site>/design/figma/calls.json`
```json
{ "plan": "Starter / View seat, 20 read calls per month (2026-11-16)",
  "month": "2026-11",
  "calls": [
    { "n": 1, "date": "2026-11-16", "tool": "get_metadata", "fileKey": "…", "nodeId": "1:2",
      "why": "list frames before choosing", "saved": "design/figma/metadata-1-2.json" }
  ] }
```
Read the ledger before every call. When `calls.length` reaches 18, stop and ask the human which 2 frames matter.

### 8. Blender wireframe still (headless)
```python
# blender -b scene.blend --python-exit-code 1 -P wire.py -- /abs/path/wire.png
import bpy, sys
out = sys.argv[sys.argv.index("--") + 1]
ob = bpy.data.objects["Product"]
mod = ob.modifiers.new("wire", "WIREFRAME")   # type + `thickness` verified in 5.2.2 (default 0.02)
mod.thickness = 0.004                          # scene units; live Edges `lineWidth` is pixels, so match by eye at the hero framing
bpy.context.scene.render.filepath = out
bpy.ops.render.render(write_still=True)
```

### 9. Port a registry part to a static HTML site (no React)
Sites without a bundler (`sites/asap/design/concepts/site`, `sites/verre`) don't install registry items: they take the **mechanism** and rewrite it in the site's own JS and CSS. First done on 2026-12-02 for ASAP (`platform.html` data path, the measured-speed figures, the early-access button; see that site's TECHNICAL_SPEC "Third-party code").
1. Read the source through the MCP (`getRegistryItem {includeSource: true}`, affectui `get_source`, or `npm pack <pkg>@<version>` into a scratch directory). Write down the mechanism in one sentence (e.g. "a gradient whose x1/x2 slide along a quadratic path", "a spring from 0 to the value, started in view").
2. Rewrite it in plain DOM: SVG and CSS custom properties, one `requestAnimationFrame` loop per page, `IntersectionObserver` to start and stop, `ResizeObserver` for measured paths. No `motion`, no React, no CDN.
3. Put the MIT notice at the top of the file, as the licence asks for "all copies or substantial portions":
   ```js
   // Data path: mechanism adapted from Magic UI "animated-beam" (https://magicui.design/r/animated-beam.json)
   // and affectUI "integration-beam" (https://www.affectui.com/r/integration-beam.json), both MIT.
   // Magic UI: Copyright (c) Magic UI. Full licence texts: design/TECHNICAL_SPEC.md → Third-party code.
   ```
4. The text the effect decorates stays real, in the DOM, readable without script: the animated layer is `aria-hidden="true"`, and a number ticker swaps only a visual copy, never the accessible value.
5. Gate motion on the site's own switch (ASAP: `html.still`, set in `<head>` from reduced motion or the nav's "Pause animations") and stop when off screen. Anything that moves for more than 5 s must be stoppable by that switch (RGAA 13.8, WCAG 2.2.2).
6. Run the site's own build (`node build.mjs`), render at desktop and phone width, run axe and the privacy check, then record the row (Recipe 4).

## Failure modes → fixes
| Failure | Seen as | Fix | Rubric |
|---|---|---|---|
| Registry demo look shipped as-is | default gradient or glow, demo copy, the same beam/spotlight/sparkles as the registry's own site | re-tokenise (Recipe 3), strip the trope state, keep ≤ 2 signature effects per page | originality, art_direction |
| Raw values not tokenised | hex, `duration: 0.8`, `rounded-xl` and `text-neutral-*` inside `components/vendor/` | map to `--color-*`, `--duration-*`, `--ease-*`, `--radius-*`; scope vendor vars to a wrapper | token_adherence |
| Registry CSS injected into globals.css | new `@keyframes`, `--animate-*` or `--primary` in globals.css after `add` (Magic UI: 16 items with `css`) | `--diff src/app/globals.css` before adding; move the rules into a vendor layer or drop them | token_adherence, build_quality |
| Licence not recorded | a vendor folder with no "Third-party code" row; a Commons Clause or Skiper item in a client site | add the row with the URL and date at add time; replace items that aren't cleared | build_quality |
| Hotlinked assets | network requests to `dl.polyhaven.org`, a drei `preset=` CDN, `raw.githubusercontent.com` | download at build time (Recipe 5), serve from `public/`, use `files=` | performance, runtime_health |
| three upgraded alone | install warns of a peer conflict; post-processing breaks after three 0.188 | keep three < 0.188 with postprocessing 6.39.6, or upgrade both together | build_quality, runtime_health |
| Figma calls wasted | the ledger shows exploratory `get_design_context` calls; the month's quota runs out before the variables are read | metadata, then a chosen screenshot, then variables; follow the ledger; stop at 18 | build_quality |
| Sound shipped | an audio context starts on interaction; registry `sound` / `SoundEngine` files in the bundle | delete the sound deps unless the brief asks for sound | interaction, accessibility |
| Several WebGL contexts | each 3D inset has its own `<Canvas>`; mobile drops frames | one canvas with drei `View` | performance |
| blender-mcp cloud calls | Sketchfab or generator calls the user never named | headless scripts by default; integrations off; `DISABLE_TELEMETRY=true` | (process; no rubric) |
| Pro or paid item fetched | a 401 from @affectui, a 21st.dev `get_component` charge, a Libraries.dev model in a client bundle | free items only unless the human confirms a purchase; keys stay in env, never in the repo | build_quality |
| React part dropped into a static site | a CDN `<script>` for React or motion, or a bundle for one effect | port the mechanism (Recipe 9) | performance, build_quality |
| Effect where nothing changes state | a beam or glow on static emphasis (Libraries.dev: "A plain border or shadow says the same thing with no paint cost") | a plain border, or tie the effect to a real state | art_direction |

## Critic checks
- Does any section look like the registry's own demo? Compare the screenshot with the registry homepage pattern: the same beam, spotlight, globe, sparkles or shimmer in their default colours. **originality**
- Count the registry signature effects visible on the page: more than 2 is a finding. **art_direction**
- Do the colours inside vendor components come from the palette in `DESIGN_SYSTEM.md`? Look for off-palette purple, blue or neutral-grey glows. **token_adherence**
- Does every 3D object sit on the ground (a contact shadow or AO) and catch a highlight that matches the lighting model? A flat, floating mesh is a finding. **color_light**
- Are line weights in a hierarchy (outline > crease > dimension), the same in the stills and live? **imagery**
- Does any third-party request appear in the network log (`bin/deos verify` / QA's `browser_network_requests`)? Any off-origin asset is a finding. **performance**
- `design/TECHNICAL_SPEC.md` "Third-party code" lists every folder under `components/vendor/` and every file under `public/hdri` and `public/models`, with a licence URL and a date. **build_quality**
- With reduced motion on, do the vendor animations stop or settle (no stuck-hidden content)? **accessibility**
- Does every effect from Libraries.dev follow the author's placement rules (wait length, one effect per area, nothing on neighbouring elements)? **art_direction**
- Is every number animated by a ticker sourced in the page or the record, and is the accessible text the final value? **accessibility**
