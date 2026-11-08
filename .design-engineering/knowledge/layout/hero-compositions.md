---
title: Hero Compositions Catalogue
id: layout/hero-compositions
load_when: designing or critiquing a hero, first viewport, landing page opening, choosing a hero layout, art direction concept, "make the hero premium / 3D / immersive", scroll or 3D hero, waves or generative backdrop, hero on mobile, hero variance between pages or clients
rubric: [art_direction, originality, composition, typography, imagery, color_light, message_ia, responsive, interaction, conversion, accessibility, performance, runtime_health]
sources: [research/06-premium-techniques.md §2–§7, research/07-creator-forensics.md, Anthropic frontend-design SKILL.md (Apache-2.0; short quotes), XIAS taste/design-taste.md (MIT, © 2026 Thientan Soparat; Variance Mandate, Screen economy), modern-web-guidance 0.0.194 guides (Apache-2.0): visual-design/equal-width-text-lines, ui-behaviors/interactive-content-reveal, ui-behaviors/parallax-scroll-effects, ui-behaviors/scrollytelling, performance/lazy-load-video-and-audio, performance/optimize-image-priority, visual-design/shaped-cutouts, css/style-parent-with-has, https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html, https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html, https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html, https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html, https://www.openstreetmap.org/copyright, ~/.claude/plugins/cache/ui-ux-pro-max-skill/.../google-fonts.csv (font names and axes)]
---
# Hero Compositions Catalogue

## Why it matters
- The hero is judged first and longest, and it sets the art direction for every section below it. "Open with the most characteristic thing in the subject's world, in the form that is most appropriate" (frontend-design, Apache-2.0).
- The default hero (centred headline, pill badge, two buttons, gradient wash) is the loudest template tell [06 §5.5 Q4; 07 banned-defaults hook]. Agents fall back to it when they have no named alternative. This catalogue names 26 archetypes. The creative director picks one from the brief and the assets that exist, the visual critic names what was built, and QA knows which motion, accessibility and performance checks apply.

## Principles
1. **Artefact first.** Show the business's real artefact: the dish, room, building, garment, product UI or data. Stock or invented artefacts are the main tell [06 §6.3]. With no artefact, use a type-led or scenery archetype, never a fake photo.
2. **One signature moment per page.** "Not 20 effects; one unforgettable one" [06 §2.2 Q3]. A pinned or 3D hero means the next two sections stay quiet; a quiet hero moves the signature lower.
3. **The static frame is the design.** Each archetype must read as a finished composition at t=0, with JS off and with `prefers-reduced-motion: reduce`. Motion enhances it and never completes it.
4. **Type is a layer, not a caption.** Decide where the h1 sits in depth (behind, over, inside or beside the image) and keep display ≥ 3× body [06 §7].
5. **The first screen earns itself.** "At 390x844 the primary heading and at least one primary action are visible without scrolling" (XIAS, MIT). An immersive brief may move the action into a sticky bar, but it stays visible.
6. **Mobile is recomposed:** re-crop, reorder or replace (`ux/responsive`). Never ship the centre crop of a landscape film [06 §2.7].
7. **Vary the next section.** The section after the hero uses a different column structure (XIAS Variance Mandate). Inner pages use a quieter sibling archetype, not a clone of the home hero.
8. **The brief's own words win.** If the brief asks for a centred gradient hero, build the best one. This catalogue is for the axes the brief leaves open.

## Decisions & defaults (every archetype)
| Decision | Default | Range / rule |
|---|---|---|
| Height | immersive `min-block-size: 100svh`; content-first `min(88svh, 56rem)` so the next section peeks | transactional pages: media ≤ 60–70svh (XIAS caps media at 60vh); never animate `dvh` (`ux/responsive`) |
| Headline | 2–8 words; ≤ 3 lines at 1440, ≤ 4 at 390; display ≥ 3× body (monument and logo-first: 8–15×) | `text-wrap: balance` (Baseline 2024-05-13); display line-height 0.85–1.05; tracking −0.01 to −0.05em |
| Actions | 1 primary + at most 1 text link | input-first heroes: the form is the action |
| Text on media | a local scrim behind the text, not a full-frame tint | 4.5:1, or 3:1 for large text (≥ 24px, or ≥ 18.66px bold), at the worst pixel under the text (WCAG 1.4.3) |
| LCP and weight | the poster `<img>` or the h1 is LCP; 3D, frame sequences and video load after it | `fetchpriority="high"` on 1–2 images at most, never `loading="lazy"` (modern-web-guidance optimize-image-priority); poster ≤ 200 KB; deferred weight ≤ 8 MB desktop, ≤ 3 MB phone [06 §2.6, DERIVED] |
| Load choreography | one sequence, ≤ 1.2 s in total, 40–90 ms stagger | `--ease-out-expo` and `--duration-*` tokens; never a fade-up on every element |
| Pinning | at most 1 pinned hero, 150–400svh of scroll | 25–50 px of scroll per frame for sequences [06 §2.6] |
| Layers | hero-local z 0–4 inside `isolation: isolate` | plate 0 → back-type 1 → subject 2 → front copy 3 → UI 4; global `--z-header/overlay/toast` stay above |
| Autoplaying motion | anything running > 5 s beside other content | visible pause control (WCAG 2.2.2); under reduced motion, a still frame |
| Scroll-driven CSS | `@supports ((animation-timeline: view()) and (animation-range: entry))` guard | Baseline Oct 2026 per [06 §2.3 I7]; modern-web-guidance 0.0.194 still lists Firefox as unsupported, so keep the guard and a static base |

## Catalogue
Wireframes show desktop 1440 on the left and phone 390 on the right. Legend: `▓` hero media, `░` secondary media, CAPS display type, `t` body, `[CTA]` primary action, `≡` menu, `◇` 3D object, `~` generative lines, `#` product UI. Named recipes live in `recipes/<name>/`; R1–R6 are snippets in this doc. Groups: type-led 1–4, image-led 5–8, depth and 3D 9–13, many-image 14–18, moving media 19–20, product, data and place 21–24, action-led 25–26.

### 1. Typographic monument
```text
+-------------------------------------+  +----------------+
| wordmark                   ≡ nav    |  | mark         ≡ |
| WORD                                |  | WORD           |
| WORDS FILL THE MEASURE              |  | WORDS FILL     |
| t t t t t t         [CTA]      ↓    |  | t t t  [CTA]   |
+-------------------------------------+  +----------------+
```
- **Anatomy:** 1–4 words at 12–22cqi spanning the content width; a deck of ≤ 25 words and one action tucked into a corner; no image, or one small inset.
- **Fit:** the name or claim is the product: studios, foundries, festivals, launches. **Not:** visitors must see the thing (dish, room, garment); brand words over 12 letters that drop to 6vw on phones.
- **Technique:** container-sized type, `text-fit` as an enhancement, variable axes as the motion (R3); recipe `text-reveal` for the entrance.
- **Assets:** a display face with character and a licence. Google Fonts with a `wdth` axis (verified in the fonts CSV): Anybody, Bricolage Grotesque, Roboto Flex. Serif drama: Fraunces (`SOFT`, `WONK`), Gloock, Bodoni Moda. **Motion:** lines rise out of a mask once (600–900 ms, 60–90 ms stagger), or one axis sweeps with scroll across the face's own `wdth` or `wght` range. Nothing loops.
- **Responsive:** re-break lines per breakpoint with forced spans rather than shrinking; ≥ 15cqi at 390; add a manual `&shy;` only where the break reads well.
- **A11y:** the h1 is live text, never SVG outlines or canvas; at 200% zoom words wrap instead of overflowing (WCAG 1.4.10); letter-split animation keeps an unsplit copy for assistive tech.
- **Cheap when:** Inter or Arial Black at 10vw, centred; gradient text fill; default tracking at display size; a one-letter orphan; a word that says nothing ("Create.").

### 2. Manifesto statement
```text
+-------------------------------------+  +----------------+
| logo                       ≡ nav    |  | logo         ≡ |
| We dry-age every cut [░] for        |  | We dry-age     |
| forty days in a cellar [░] under    |  | every cut [░]  |
| the shop.       [Visit]        ↓    |  | for 40 days ↓  |
+-------------------------------------+  +----------------+
```
- **Anatomy:** a 20–60-word statement at 3–5vw, left-aligned and ragged, with 1–3 inline image chips mid-sentence; a small signature or action underneath.
- **Fit:** voice-led brands whose copy is specific: studios, NGOs, wellness, craft food, editorial. **Not:** generic copy ("We craft digital experiences"); products that must be demonstrated.
- **Technique:** inline `<img>` chips (`block-size: .8em; vertical-align: -.08em`); scroll-linked word reveal (recipe `text-reveal`), opacity .2→1 across `animation-range: cover 10% cover 55%`.
- **Assets:** approved copy "written by someone who has touched the object" [06 §7]; 1–3 square crops of ≤ 40 KB each. **Motion:** a word-by-word opacity scrub only, with no translate, finished before the paragraph reaches mid-viewport.
- **Responsive:** 1.75–2.25rem at 390; at most 1 inline image; the paragraph stays the hero and never becomes a slideshow.
- **A11y:** dimmed words fail contrast until revealed, so the static state (no support, reduced motion) is full opacity; split by words, not letters; give a chip `alt` text only if it adds meaning.
- **Cheap when:** buzzword copy; letter-by-letter animation; a centred block; cream, serif and terracotta chosen by default (frontend-design tell 1).

### 3. Minimal logo-first
```text
+-------------------------------------+  +----------------+
| ≡                         [Shop]    |  | ≡       [Shop] |
|                                     |  |                |
| W O R D M A R K                     |  | WORDMARK       |
| one line of positioning       ↓     |  | one line     ↓ |
+-------------------------------------+  +----------------+
```
- **Anatomy:** the wordmark at 40–90% of viewport width, one line of positioning and a minimal nav. Space does the rest.
- **Fit:** recognised houses (fashion, luxury, established studios) and launches where the name is the news. **Not:** unknown brands that explain nothing; thin script logos that fall apart when large.
- **Technique:** an inline SVG logo; draw-on with `pathLength="1"` + `stroke-dashoffset`; on scroll the hero mark scales down into the header on an `animation-timeline: scroll()` (transform only); recipe `view-transitions` keeps it continuous between pages.
- **Assets:** a vector master logo (outlined, optimised SVG) and the brand colour tokens. **Motion:** assembles once in ≤ 1.2 s, on the first visit only (`sessionStorage` flag), then docks on scroll.
- **Responsive:** 86–92vw wide on phones inside the safe-area insets, with the positioning line beneath it.
- **A11y:** the `<h1>` holds the brand name as text (`<svg role="img"><title>` or a visually hidden span); the docked copy is `aria-hidden` and not a second tab stop.
- **Cheap when:** a raster logo; an intro that blocks the page for more than 2 s or replays every visit; logo plus a blurred gradient blob.

### 4. Index / list hero
```text
+-------------------------------------+  +----------------+
| STUDIO NAME              ≡ about    |  | STUDIO       ≡ |
| Harbour Baths   Oslo  2026 ░░░░     |  | ░ Harbour Ba.. |
| Kiln House      Lyon  2025 ░░░░     |  | ░ Kiln House   |
| North Archive   Turin 2023 ░░░░     |  | ░ North Arc..  |
+-------------------------------------+  +----------------+
```
- **Anatomy:** the first viewport is a typographic list of 6–20 projects, venues or products (name, place, year or category); a preview appears in a fixed slot on hover or focus.
- **Fit:** architecture, studios, portfolios, multi-venue groups, publishers: the inventory is the pitch (SOM's grid of name and location [06 §6.2]). **Not:** single-product brands; consumer funnels that need emotion first.
- **Technique:** a semantic `<ul>` of links (`<table>` if the columns are data); the preview slot swaps through `:has(a:hover, a:focus-visible)` with no JS (`:has()` Baseline 2023-12-19); previews load at `fetchpriority="low"`.
- **Assets:** one image per row, all at one aspect ratio and grade, ≤ 120 KB each. **Motion:** on row hover, a weight-axis change or a 4–8 px indent at `--duration-fast`; previews crossfade over 200 ms with zero layout shift.
- **Responsive:** phones have no hover, so use inline 64–88 px thumbnails per row; rows ≥ 44 px tall.
- **A11y:** one link per row with no nested controls; preview `alt=""` because the link names it; focus shows the same preview as hover.
- **Cheap when:** only 3 rows (an index needs 6 or more); a preview that jitters behind the cursor; mixed ratios; monospace and middle-dot meta strings everywhere (frontend-design tell 5).

### 5. Full-bleed cinematic photo or video loop
```text
+-------------------------------------+  +----------------+
| logo ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ ≡ nav  |  | logo ▓▓▓▓▓▓▓ ≡ |
| ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|  | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
| HEADLINE ON A LOCAL SCRIM ▓▓▓▓▓▓▓▓▓▓|  | HEADLINE ▓▓▓▓▓▓|
| t t t  [Book]  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|  | [Book] ▓▓▓▓▓▓▓▓|
+-------------------------------------+  +----------------+
```
- **Anatomy:** one photograph, or a slow muted video loop, fills the viewport; the h1 and one action sit bottom-left on a local scrim; the nav is transparent over the image.
- **Fit:** hotels, resorts, real estate, outdoor, architecture, fashion campaigns, where the place or the mood sells (Aman, TenBerke [06 §6.2]). **Not:** no art-directed photo or footage exists (stock is the tell); information-first pages (use 8 or 25).
- **Technique:** `<picture>` with separate landscape and portrait crops, `object-fit: cover` and a per-crop `object-position`; scrim `linear-gradient(to top, color-mix(in oklch, var(--color-ink-900) 65%, transparent), transparent 50%)`; LCP on the `<img>`. Video variant: `<video muted loop playsinline poster>` whose poster is the LCP still, playback started after LCP (modern-web-guidance lazy-load-video-and-audio).
- **Assets:** one photo, ≥ 2400 px landscape plus a ~1170×2080 portrait crop, AVIF/WebP ≤ 200 KB at 1600w; for video, an 8–15 s loop ≤ 3 MB plus a 720p phone encode and a portrait cut. **Motion:** slow footage only (hotels: "slow cinematic video" [06 §6.1]); a still settles once (scale 1.06→1 over 1.6–2.4 s, `--ease-out-expo`); on scroll the photo trails at 0.7× (recipe `layered-parallax`, one plane).
- **Responsive:** a portrait crop with the subject in the top 60% and the copy in the calm bottom 40%; on a landscape phone (844×390) the h1 stays ≤ 2 lines.
- **A11y:** contrast measured where the scrim is weakest; `alt` describes the scene unless the h1 already does (then `alt=""`); the nav needs its own contrast over the image; a video loop gets a pause control (WCAG 2.2.2) and reduced motion shows the poster.
- **Cheap when:** a stock photo; a flat 40% black overlay on the whole frame; centred copy over the busiest area; a soft, upscaled image on a 27" screen; drone stock footage; fast cuts in a loop meant to calm.

### 6. Framed image (passe-partout)
```text
+-------------------------------------+  +----------------+
| logo        (mat colour)   ≡ nav    |  | logo         ≡ |
|    ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓       |  |  ▓▓▓▓▓▓▓▓▓▓▓   |
|    ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓       |  |  ▓▓▓▓▓▓▓▓▓▓▓   |
|    HEADLINE in the mat   [CTA]      |  |  HEADLINE      |
+-------------------------------------+  +----------------+
```
- **Anatomy:** the image sits inside a coloured mat (4–10vw) like a mounted print; the headline and caption live in the mat; scrolling opens the frame to full bleed.
- **Fit:** galleries, photographers, wineries, boutique hotels, wellness, editorial: the frame signals curation. **Not:** weak images, because framing invites scrutiny; phones where the mat would take more than 15% of the width.
- **Technique:** recipe `clip-reveal`: `clip-path: inset(var(--mat) round var(--radius-sm))` → `inset(0)` on a `view()` timeline; the mat colour is sampled from the image's own palette [06 §4.6].
- **Assets:** one strong image and a mat token derived from it. **Motion:** frame-to-bleed over 60–100svh of scroll; the caption fades out by 40% progress.
- **Responsive:** a 4vw mat, a portrait crop, and the caption moved under the image.
- **A11y:** image and caption are a `<figure>` with `<figcaption>`; reduced motion picks one end state (framed or bled), with no scrub.
- **Cheap when:** a white mat with a drop shadow ("photo pasted on a page"); an arbitrary mat colour; an inset that crops the subject's head.

### 7. Editorial cover
```text
+-------------------------------------+  +----------------+
| M A S T H E A D            ≡ nav    |  | MASTHEAD     ≡ |
| ▓▓▓▓▓▓ subject ▓▓▓▓▓▓▓  Line one    |  | ▓▓ subject ▓▓  |
| ▓▓▓▓ overlaps masthead ▓  Line two  |  | ▓▓▓▓▓▓▓▓▓▓▓▓▓  |
| Autumn menu from 3 Oct  Line three  |  | Line one, two  |
+-------------------------------------+  +----------------+
```
- **Anatomy:** a masthead wordmark across the top, a portrait photo whose subject overlaps the masthead, and 2–4 cover lines that are real current content (a new menu, an exhibition, opening dates).
- **Fit:** publications, fashion, seasonal restaurants, cultural venues, events, personal brands. **Not:** SaaS; brands with no recurring news to fill the cover lines.
- **Technique:** one grid with overlapping areas; the masthead sits behind a cut-out subject (the layering of archetype 9, R1); cover lines are links.
- **Assets:** a portrait photo with headroom, the subject's alpha (rembg `birefnet-general` [06 §3.3]) and seasonal copy. **Motion:** almost none, since a cover is static by convention; at most a 60 ms stagger on the cover lines.
- **Responsive:** a phone is already cover-shaped: full-height photo, masthead on top, 2 cover lines.
- **A11y:** choose the h1 (the brand or the lead story) and make the other an h2 or p; cover lines are a list of links; check contrast over the photo.
- **Cheap when:** a fake "Vol. 01 / Issue 03" with no real issues (numbered markers without a real sequence, frontend-design); a magazine pastiche with no news in it.

### 8. Split asymmetric
```text
+-------------------------------------+  +----------------+
| logo              ≡ nav▓▓▓▓▓▓▓▓▓▓▓▓▓|  | logo         ≡ |
| HEADLINE ON        ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|  | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
| SEVEN COLUMNS      ▓▓▓ bleeds ▓▓▓▓▓▓|  | HEADLINE       |
| t t t t  [CTA]     ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|  | t t   [CTA]    |
+-------------------------------------+  +----------------+
```
- **Anatomy:** 7/5 or 8/4 columns: the type column sits on the content grid and the media column bleeds to the viewport edge; one element crosses the gutter.
- **Fit:** the workhorse when copy and image must both be seen: products, services, B2B, a restaurant's signature dish. **Not:** as a 50/50 with vertically centred text, which is the template version.
- **Technique:** the breakout grid (R2); the headline's baseline aligns to an image edge; one element overlaps 1–2 columns across the gutter [06 §5.2].
- **Assets:** one 4:5 or 3:4 image, or a product shot on the section colour. **Motion:** the media reveals from its outer edge (recipe `clip-reveal`, 700–900 ms) and the headline lines follow 60 ms later.
- **Responsive:** choose the order: image first (a 4:5 crop, then h1 and action within 600 px) or headline first when the words are the hook.
- **A11y:** DOM order is reading order (h1 before decorative media); only non-interactive media is moved visually, so focus order still matches what users see.
- **Cheap when:** a 50/50 split; a `rounded-2xl shadow-lg` image; the same padding on every side.

### 9. Layered depth (text behind subject)
```text
+-------------------------------------+  +----------------+
| logo ░░░░░ plate ░░░░░░░░░ ≡ nav    |  | logo ░░░░░░░ ≡ |
| ░░ BIG    ▓subject▓    WORD ░░░░░░░░|  | ░ BIG ▓▓ ░░░░░░|
| ░░░░░░░░░░▓▓▓▓▓▓▓▓▓▓░░░░░░░░░░░░░░░░|  | ░ WO▓▓▓▓RD ░░░░|
| t t  front copy [CTA] ▓▓▓▓ ░░░░░░░░░|  | t t [CTA] ░░░░░|
+-------------------------------------+  +----------------+
```
- **Anatomy:** plate → giant back-type → cut-out subject → front copy, in 3–5 planes moving at different rates.
- **Fit:** people (fashion, athletes, coaches), bottles, plated dishes, products with clean silhouettes [06 §3.3]. **Not:** hair, fur or glass edges you cannot matte cleanly; repeating it in later sections.
- **Technique:** recipe `layered-parallax`; layer order per [06 §3.3 D11]; the R1 stack; `filter: drop-shadow()` on the subject in the plate's light direction; the plate over-scans by the drift distance.
- **Assets:** a plate and a subject alpha from the same shoot (rembg, ≤ 300 KB WebP/AVIF), plus a flat composite fallback. **Motion:** the subject drifts at 1.2–1.5× the plate and the back-type at 0.6×, so the subject rises past the word; optional pointer parallax of ±8–12 px.
- **Responsive:** halve the drift; the word re-breaks onto 2 lines behind the subject.
- **A11y:** keep occlusion ≤ 30–40% of the glyph area so the h1 stays legible; beyond that, the front copy is the h1 and the back word is `aria-hidden` decoration.
- **Cheap when:** halos; plate and subject in different colour temperatures; no contact shadow; thin script vanishing behind hair [06 §3.3].

### 10. Object on pedestal (3D)
```text
+-------------------------------------+  +----------------+
| logo                       ≡ nav    |  | logo         ≡ |
| PRODUCT NAME          ◇◇◇◇◇◇        |  |     ◇◇◇◇◇◇     |
| t t t t               ◇◇◇◇◇◇        |  |  __plinth__    |
| [Buy]  spec  spec    __plinth__     |  | NAME   [Buy]   |
+-------------------------------------+  +----------------+
```
- **Anatomy:** one object on a plinth or surface, one key light, a contact shadow, and the name with 2–3 real specs beside it.
- **Fit:** hardware, watches, perfume, sneakers, packaging, awards: form and material sell. **Not:** services; no accurate model or photo of the object.
- **Technique:** recipe `blender-turntable` (pre-rendered frames, the cheapest at runtime) or `three-hero` (R3F with `frameloop="demand"` and a Poly Haven HDRI [06 §3.5]); recipe `light-and-depth` for the shadow and rim light; pointer tilt ≤ 8° [06 §3.2].
- **Assets:** a glTF (Draco/Meshopt and KTX2 are standard practice, UNVERIFIED per 06 §3.5) or a studio photo; a poster render ≤ 200 KB. **Motion:** scroll turns the object 20–60°, or scrubs a turntable; no idle autorotate unless it stops within 5 s or has a pause control.
- **Responsive:** phones get the poster or the 72-frame tier, DPR ≤ 1.5, with the object above the name.
- **A11y:** the canvas is `aria-hidden="true"` and the poster carries the `alt`; no orbit controls that capture page scroll.
- **Cheap when:** the grey default material with no environment map; a floating object with no contact shadow; a shadow that disagrees with the highlight [06 §3.2]; orbit controls [06 §3.5].

### 11. Scroll-scrubbed sequence
```text
+-------------------------------------+  +----------------+
| logo        (pinned)       ≡ nav    |  | logo         ≡ |
| HEADLINE  ▓▓▓ frame n of 120 ▓▓▓    |  | HEADLINE       |
| caption A ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓    |  | ▓▓ frame n ▓▓  |
|           ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  ▮▮▮▯▯    |  | caption A      |
+-------------------------------------+  +----------------+
```
- **Anatomy:** a pinned 100svh canvas in a 250–400svh wrapper; the frames tell one transformation (assembly, exploded view, fly-through); 2–4 captions are keyed to frame ranges.
- **Fit:** one physical object or space whose transformation is the story [06 §2.2]. **Not:** abstract footage; a second sequence on the page; visitors who want menus, prices or booking first.
- **Technique:** recipe `scroll-sequence` (canvas + rAF, or GSAP ScrollTrigger when the page already uses it [06 §2.3]); 25–50 px of scroll per frame.
- **Assets:** desktop ≤ 150 frames ≤ 1920w WebP ≤ 8 MB; phone ≤ 72 frames 720–960w ≤ 3 MB; poster ≤ 200 KB; portrait art for phones [06 §2.6–2.7]. **Motion:** a scrub with light smoothing; captions fade on their ranges; an optional thin progress bar.
- **Responsive:** the tier is picked once at load; the phone chain is composed in portrait; height-only resizes are ignored [06 §2.7].
- **A11y:** under reduced motion: no pin, no preload, one key frame and the captions in normal flow [06 §2.8]; captions are live text; the poster has `alt`.
- **Cheap when:** a visible rectangle around the product; AI morphing; a "Loading 0–100%" gate; a scrub that takes 8 hard scrolls [06 §2.9].

### 12. Portal / door spatial entry
```text
+-------------------------------------+  +----------------+
| logo    solid brand field  ≡ nav    |  | logo         ≡ |
| HEADLINE        ╭▓▓▓▓╮              |  |     ╭▓▓▓╮      |
| t t t           │▓▓▓▓│              |  |     │▓▓▓│      |
| [CTA]           │▓▓▓▓│  scroll ↓    |  | HEADLINE [CTA] |
+-------------------------------------+  +----------------+
```
- **Anatomy:** an aperture (an arch, door, window or a counter from the logo) in a solid field gives a glimpse of a world; scrolling grows it until the world fills the screen and the next chapter starts inside.
- **Fit:** hotels, venues, museums, restaurants with a defining room, real estate, games, where "entering" is the metaphor. **Not:** brands with no place or world; SaaS.
- **Technique:** a variant of recipe `clip-reveal`: an SVG mask with `maskContentUnits="objectBoundingBox"` (modern-web-guidance shaped-cutouts) on the world layer, grown with `transform: scale()` on the masked wrapper rather than an animated `clip-path` (whether `clip-path` animation repaints every frame is UNVERIFIED); a `view()` timeline on a 200svh wrapper.
- **Assets:** a world photo or video that still holds viewport resolution at final scale; an aperture shape taken from the brand (the building's arch, the logo's counter). **Motion:** the aperture scales 1→12–20 over ~150svh while the world inside counter-scales 1.2→1; the outside copy fades by 30%.
- **Responsive:** a portrait aperture and 100–120svh of scroll.
- **A11y:** under reduced motion, the world is shown in a normal section with no pin; the aperture never covers the h1.
- **Cheap when:** a generic circle; an aperture unrelated to the brand; the world pixelates at full scale.

### 13. Generative scenery backdrop (waves, contours, flow)
```text
+-------------------------------------+  +----------------+
| logo ~~~~~~~~~~~~~~~~~~~~~ ≡ nav    |  | logo ~~~~~~~ ≡ |
| ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~|  | ~~~~~~~~~~~~~~~|
| HEADLINE (calm zone) ~~~~~~~~~~~~~~~|  | HEADLINE ~~~~~~|
| t t t  [CTA]   ~~~~~~~~~~~~~~~~~~~~~|  | [CTA] ~~~~~~~~~|
+-------------------------------------+  +----------------+
```
- **Anatomy:** token-coloured waves, contours or flow lines behind a type-led hero, with a calm zone under the copy and a light response to scroll or pointer.
- **Fit:** no photographable artefact, and a motif tied to the business: contours for terrain or outdoor, waves for sound, water or cash flow, flow fields for networks (SaaS, fintech, research, audio). **Not:** as a stand-in for a real room or dish; a copy of Stripe's gradient [06 §4.8].
- **Technique:** recipes `scenery-waves`, `scenery-flowfield`, `scenery-contours`; colours read from `--color-*` tokens at init and on theme change; paused off-screen and when `document.hidden`; DPR ≤ 2.
- **Assets:** nothing but 2–4 palette tokens; optional grain (`feTurbulence` below 0.5 opacity [06 §4.8]). **Motion:** drift ≤ 0.2 Hz, amplitude ≤ 4% of viewport height, pointer influence within a ~15vw radius.
- **Responsive:** 40–60% of the line count on phones; a static SVG frame for Save-Data users (`navigator.connection.saveData`, Chromium-only, UNVERIFIED).
- **A11y:** the canvas is `aria-hidden`; continuous motion needs a pause control or stops within 5 s (WCAG 2.2.2); reduced motion renders one static frame; text contrast is checked where the lines are densest.
- **Cheap when:** a purple-blue mesh gradient; random blobs; lines as bright as the text; hard-coded colours instead of tokens; 30 fps stutter.

### 14. Collage / scattered frames
```text
+-------------------------------------+  +----------------+
| logo  ░░░      ▓▓▓▓        ≡ nav    |  | logo         ≡ |
|  ░░░░  HEADLINE ▓▓▓▓  ░░░           |  |  ░░░  ▓▓▓▓     |
|   ▓▓▓  THREADS  THROUGH  ░░░        |  |  HEADLINE ░░   |
|  [CTA]   ░░░░       ▓▓▓  ░░         |  |  [CTA]  ░░░    |
+-------------------------------------+  +----------------+
```
- **Anatomy:** 5–9 frames of mixed size anchored to a 12-column grid, with deliberate overlaps and ±1–4° rotation; the headline threads through the gaps above them.
- **Fit:** youthful, cultural and community brands, markets, festivals, personal brands with many real photos. **Not:** quiet luxury; photos of uneven quality.
- **Technique:** each frame placed by `grid-area` plus a small `translate` and `rotate` (individual transform properties, Baseline 2022-08-05); per-frame `--depth` drift (recipe `layered-parallax`); `isolation: isolate`.
- **Assets:** 5–9 real photos with one colour grade, 600–1000 px; only the 1–2 frames in the LCP region load eagerly. **Motion:** frames settle from 8–24 px and ±6° into their resting pose with a 50 ms stagger; scroll drift varies by depth.
- **Responsive:** 3–4 frames in a 2-column overlap, or a horizontal snap strip under the headline.
- **A11y:** the headline is above every frame in z and is never covered; decorative frames get `alt=""`.
- **Cheap when:** random rotations not anchored to the grid; the same drop shadow on every frame; 15 frames; stock photos.

### 15. Grid mosaic
```text
+-------------------------------------+  +----------------+
| ▓▓▓▓ ░░░░ ▓▓▓▓ ░░░░ ▓▓▓▓ ░░░░ ▓▓▓▓▓▓|  | ▓▓▓▓▓▓ ░░░░░░░░|
| ░░░░ HEADLINE IN A    ▓▓▓▓ ▓▓▓▓▓▓▓▓▓|  | HEADLINE TILE  |
| ▓▓▓▓ TYPE TILE [CTA]  ░░░░ ░░░░░░░░░|  | [CTA]          |
| ░░░░ ▓▓▓▓ ░░░░ ▓▓▓▓ ░░░░ ▓▓▓▓ ░░░░░░|  | ░░░░░░ ▓▓▓▓▓▓▓▓|
+-------------------------------------+  +----------------+
```
- **Anatomy:** a tight grid (0–4 px gutters) of 6–16 tiles: photos, short muted loops and one type tile holding the h1 and the action.
- **Fit:** abundance is the message: restaurants (dishes, room, people), marketplaces, travel, collections, communities. **Not:** a single hero product; minimal luxury.
- **Technique:** a CSS grid with spans and `grid-auto-flow: dense`, `aspect-ratio` per tile; loops play only in view, at most 2 at once (IntersectionObserver).
- **Assets:** 6–16 images with one grade; 1–2 loops of ≤ 1 MB each, with posters. **Motion:** a diagonal reveal stagger of 30–50 ms (≤ 600 ms in total); hover swaps a tile to an alternate frame.
- **Responsive:** 2 columns and 6 tiles, with the type tile full width near the top.
- **A11y:** the h1 sits on a solid tile, never over photos; loops are muted, pausable and off under reduced motion.
- **Cheap when:** a bento with empty tiles ("a bento grid of large mostly-empty blocks is the slop default wearing a trendy name", XIAS); rounded cards with shadows; mismatched grades.

### 16. Gallery wall
```text
+-------------------------------------+  +----------------+
| ARTIST NAME                ≡ nav    |  | ARTIST       ≡ |
|   ░░░   ▓▓▓▓▓▓   ░░   ▓▓▓   ░░░░    |  |    ▓▓▓▓▓▓      |
|   ░░░   ▓▓▓▓▓▓   ░░   ▓▓▓   ░░░░    |  |    label       |
|   lbl    label   lbl  lbl   lbl     |  |    ░░░░        |
+-------------------------------------+  +----------------+
```
- **Anatomy:** frames of varied size hung on a shared centre line, each with a museum label (title, year, medium), on a wall colour; optionally a pannable wall.
- **Fit:** artists, galleries, photographers, collectors, archives, architects. **Not:** commerce that needs filters; non-visual brands.
- **Technique:** a flex row with `align-items: center` and true relative sizes; an optional drag-to-pan with inertia, plus buttons and arrow keys as the single-pointer alternative (WCAG 2.5.7).
- **Assets:** colour-accurate photos of the works and label data from the catalogue. **Motion:** a slow fade on load only; drag inertia; labels lift on hover and focus.
- **Responsive:** one vertical hang with each label under its work.
- **A11y:** each work is a `<figure>` with `<figcaption>`; focus scrolls the wall to the focused work (`scrollIntoView({ block: 'nearest', inline: 'center' })`).
- **Cheap when:** an infinite drag canvas with no wayfinding; identical frame sizes; labels in tracked all-caps mono.

### 17. Horizontal filmstrip
```text
+-------------------------------------+  +----------------+
| logo      (pinned)         ≡ nav    |  | logo         ≡ |
| HEADLINE ▓▓▓▓▓▓▓ ░░░░░░░ ░░░░  →    |  | HEADLINE       |
| t t t    ▓▓▓▓▓▓▓ ░░░░░░░ ░░░░  →    |  | ▓▓▓▓▓▓▓▓▓▓ ░░  |
| [CTA]    1994    2008    2026       |  | swipe ▮▮▯▯▯    |
+-------------------------------------+  +----------------+
```
- **Anatomy:** a pinned section where vertical scroll moves a track of 4–8 panels sideways; the first panel holds the h1.
- **Fit:** chronology and sequence: heritage, process, itineraries, collections, tasting-menu courses. **Not:** content that needs random access; more than 8 panels.
- **Technique:** R5 (a sticky stage with the track on a `view()` timeline, over a native swipe row as the base), or GSAP `pin` + `scrub` if the page already loads GSAP (recipe `lenis-gsap`).
- **Assets:** 4–8 panels at one aspect ratio; year or step labels that are a true sequence. **Motion:** a linear track; images parallax ±5% inside their panels; ~70svh of scroll per panel.
- **Responsive:** no pin below 64rem: a `scroll-snap-type: x mandatory` row (scroll snap Baseline 2020-01-15) with 80–85% panels so the next one peeks.
- **A11y:** focus inside the moving track must scroll the page to that panel (a `focusin` handler), or the native row is used; reduced motion gets the native row.
- **Cheap when:** a hidden scrollbar with scroll-jacking; panels that are just text cards; a scroll distance so short it whips or so long it stalls.

### 18. Marquee wall
```text
+-------------------------------------+  +----------------+
| logo                       ≡ nav    |  | logo         ≡ |
| ← WORD ░░ WORD ░░ WORD ░░ WORD ░    |  | ← WORD ░ WORD  |
| HEADLINE (static)      [Tickets]    |  | HEADLINE       |
| ░ WORD ░░ WORD ░░ WORD ░░ WORD →    |  | [Tickets]  ⏸   |
+-------------------------------------+  +----------------+
```
- **Anatomy:** 2–4 full-width rows of large words or images moving in alternating directions at different speeds, with a static h1 block between or over them.
- **Fit:** festivals, music, streetwear, sport, events, loud consumer brands. **Not:** calm luxury, wellness, finance trust contexts; a "trusted by" logo strip as the hero.
- **Technique:** recipe `marquee` (a duplicated track translated by −50%, with the duplicate `aria-hidden`); optional coupling to scroll velocity with GSAP.
- **Assets:** the words (line-up, dates, collection names) or 8–16 images. **Motion:** 20–60 s per loop; row speeds differ by 15–30%; rows pause on hover and focus.
- **Responsive:** 2 rows, with type larger relative to the width.
- **A11y:** a visible pause button (motion over 5 s beside other content, WCAG 2.2.2); static rows under reduced motion; the h1 never moves.
- **Cheap when:** fake client logos; identical speeds; a visible jump at the loop seam.

### 19. Video loop with type mask
```text
+-------------------------------------+  +----------------+
| logo    solid field        ≡ nav    |  | logo         ≡ |
| █▓▓█ █▓▓█ █▓▓█ █▓▓█  (video         |  | █▓▓█ █▓▓█      |
| █▓▓█ █▓▓█ █▓▓█ █▓▓█   inside)       |  | █▓▓█ █▓▓█      |
| t t t t   [CTA]               ⏸     |  | t t [CTA]  ⏸   |
+-------------------------------------+  +----------------+
```
- **Anatomy:** one or two huge words act as a window onto a muted loop; the field around them is solid; a subline and the action sit below.
- **Fit:** sport, music, fashion, travel, events, food and drink with motion-rich footage and a short, bold name. **Not:** thin or high-contrast serifs (the window is too narrow); more than 2 lines; no owned footage.
- **Technique:** a blend knockout (R4): a white field with black type and `mix-blend-mode: screen` over the video, or a black field with white type and `multiply`. A brand-coloured field needs an SVG `<mask>` with text holes and a visually hidden h1.
- **Assets:** a seamless 6–12 s loop, 1280–1920w, ≤ 2–3 MB, a 720p phone encode chosen at load, a poster frame; `muted playsinline`. **Motion:** the loop itself; optionally the type scales 1→8 on scroll until the video fills the screen (the portal variant, archetype 12).
- **Responsive:** words stacked on 2–3 lines at ≥ 30cqi.
- **A11y:** a pause control (WCAG 2.2.2); reduced motion removes autoplay and shows the poster (modern-web-guidance lazy-load-video-and-audio); the type is real text.
- **Cheap when:** busy footage dissolves the letterforms; the field turns grey because it is not pure white or black; a jump at the loop seam; a stock clip.

### 20. Interactive cursor reveal
```text
+-------------------------------------+  +----------------+
| logo                       ≡ nav    |  | logo         ≡ |
| HEADLINE   ▓▓▓▓▓▓▓(◯░░)▓▓▓▓▓▓▓▓▓    |  | ▓▓▓▓▓▓│░░░░░░  |
| t t t      ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓    |  | ▓▓▓▓▓▓│░░░░░░  |
| [CTA]      ▓ before   ░ after  ▓    |  | [◁ slider ▷]   |
+-------------------------------------+  +----------------+
```
- **Anatomy:** two pixel-aligned states of one image (before/after, sketch/built, raw/plated, day/night); the pointer reveals the second through a soft lens while the h1 and action stay still.
- **Fit:** transformation businesses: renovation, architecture (render → built), restoration, photo grading, image tools. **Not:** touch-majority audiences without the slider alternative; revealing information users need.
- **Technique:** R6: a `radial-gradient` mask driven by `--x`/`--y`, with registered `--inner`/`--outer` sizes transitioned (modern-web-guidance interactive-content-reveal; `@property` Baseline 2024-07-09).
- **Assets:** two images from the same camera position, at the same size and exposure. **Motion:** the lens follows the pointer and grows on hover; it rests where the pointer rests, never drifting on its own.
- **Responsive:** touch and keyboard get an `<input type="range">` that wipes with `clip-path: inset(0 calc(100% - var(--p)) 0 0)`.
- **A11y:** the range input is the canonical control, with a label ("Compare the facade before and after restoration"); both states are described in text; nothing essential lives only in the hidden state.
- **Cheap when:** a cursor blob that follows everywhere [06 §7]; misaligned images; a lens that lags or jitters.

### 21. SaaS product-UI preview
```text
+-------------------------------------+  +----------------+
| logo  product  pricing [Sign up]    |  | logo [Sign up] |
| HEADLINE ABOUT THE JOB   [Start]    |  | HEADLINE       |
| ############ real UI ############   |  | [Start]        |
| #### one workflow animating #####   |  | ## 1 panel ##  |
+-------------------------------------+  +----------------+
```
- **Anatomy:** a headline about the job, one primary action, then a large, crisp product view (live HTML or 2× screenshots) with one workflow in motion.
- **Fit:** SaaS, dev tools, fintech dashboards: "the product is the demo" (Linear, the Mercury sandbox [06 §5.5]). **Not:** an unfinished or generic UI; emotional consumer brands.
- **Technique:** live HTML UI marked `inert` (Baseline 2023-04-11), or `<picture>` screenshots at 2×; a scripted 8–12 s loop (cursor plus 3–5 states); a tilt only up to 8° and only with consistent lighting.
- **Assets:** real screens with realistic data, in light and dark variants that match the site theme. **Motion:** one workflow animates itself and then holds; everything else is static.
- **Responsive:** crop to the one panel that tells the job; never scale the whole app down to an unreadable 30%.
- **A11y:** decorative UI is `inert` and `aria-hidden`, with a one-sentence text description; the loop has a pause control (WCAG 2.2.2).
- **Cheap when:** a tilted screenshot floating on a purple gradient; a pill badge over a centred Inter headline with two buttons [06 §5.5]; "John Doe, $12,345" fake data.

### 22. Product configurator
```text
+-------------------------------------+  +----------------+
| logo                      ≡ cart    |  | logo      cart |
| ◇◇◇◇◇◇◇◇◇◇◇◇◇◇◇◇◇◇   NAME  €1,240   |  | ◇◇◇◇◇◇◇◇◇◇◇◇◇  |
| ◇◇◇ live product ◇◇◇  colour ●●●○   |  | ◇◇ sticky ◇◇◇  |
| ◇◇◇◇◇◇◇◇◇◇◇◇◇◇◇◇◇◇   size   [Add]   |  | ●●○  [Add]     |
+-------------------------------------+  +----------------+
```
- **Anatomy:** the live product takes about 60% of the width; option groups (colour, material, size), a live price and the add-to-cart sit beside it.
- **Fit:** furniture, bikes, sneakers, watches, eyewear, made-to-order goods: choice is the value [06 §3.5]. **Not:** single-SKU products; services.
- **Technique:** recipe `three-hero` with material swaps, or `blender-turntable` stills per variant and angle; options as native radio groups in a `<fieldset>`; state mirrored in the URL (`?colour=moss`).
- **Assets:** a glTF with per-variant materials, or rendered stills per variant; an HDRI; a poster of the default. **Motion:** a 200–300 ms crossfade on swap; the camera eases toward the changed part.
- **Responsive:** the product is sticky in the top 45–50svh, the options scroll beneath it, and price plus action sit in a bottom bar.
- **A11y:** swatches carry text names, never colour alone; the price is in `aria-live="polite"`; the canvas has an image alternative per variant.
- **Cheap when:** unnamed swatches; a spinner over the hero; a price that never changes; default lighting.

### 23. Data-viz hero
```text
+-------------------------------------+  +----------------+
| logo                       ≡ nav    |  | logo         ≡ |
| RENTS ROSE 31%    __/\     _/●      |  | RENTS ROSE     |
| IN FIVE YEARS  __/    \___/         |  | 31%  __/\_/●   |
| t t t   source, date   [Explore]    |  | source  date   |
+-------------------------------------+  +----------------+
```
- **Anatomy:** the business's own chart, or one decisive number, is the image; the h1 states the insight; a source line and a way into the data follow.
- **Fit:** research, climate, public sector, media, fintech, analytics products, annual reports. **Not:** decorative charts with invented data; "a big number with a small label, supporting stats, and a gradient accent", which is "the default treatment" (frontend-design), unless it really is the story.
- **Technique:** hand-written or D3 SVG; a line draw with `pathLength="1"` + `stroke-dashoffset`; HTML annotations; marks and palette per the `dataviz` skill; `font-variant-numeric: tabular-nums`. Climate Crisis (Google Fonts, `YEAR` axis) suits climate data as display type.
- **Assets:** a real dataset with its source and date. **Motion:** one draw of 1.2–1.8 s and a count-up of ≤ 1 s, then stillness.
- **Responsive:** a portrait aspect, fewer ticks and one annotated point; or the number alone with a sparkline.
- **A11y:** a `<figure>` with a text summary (`role="img"` + `aria-labelledby`) and a link to the data table; colour is never the only encoding; the count-up exposes only the final value.
- **Cheap when:** random numbers; 3D pies; neon glow lines with no axes; a number with no source.

### 24. Map / spatial
```text
+-------------------------------------+  +----------------+
| logo   ░░░ land ░░░░░░░░░  ≡ nav    |  | logo         ≡ |
| HEADLINE ░░░ ● ░░░░░ ● ░░░░░░░░░    |  | ░░ ● ░░░ ● ░░  |
| t t t    ░░░░░ \__ route __● ░░░    |  | HEADLINE       |
| [Find a shop] ░░░░░░░░░░░░░░░░░░    |  | list of shops  |
+-------------------------------------+  +----------------+
```
- **Anatomy:** a stylised map of the brand's places or routes, with the h1 on a calm area of sea or land; the list of places is the accessible twin.
- **Fit:** multi-location retail and restaurants, tours and travel, logistics, real estate, outdoor routes. **Not:** a single address (put it in the footer); a map as pure decoration.
- **Technique:** a static styled SVG first; MapLibre GL with a token-driven style, lazy-loaded on interaction only; a route draw via `stroke-dashoffset`; wheel-zoom must not capture page scroll (MapLibre `cooperativeGestures`, UNVERIFIED in the installed version).
- **Assets:** licensed geodata (OpenStreetMap is ODbL and requires attribution, openstreetmap.org/copyright) and a poster image. **Motion:** the camera flies between 3–5 places on scroll, or the route draws once.
- **Responsive:** a static map image plus the list; "Open map" loads the interactive one.
- **A11y:** the list of locations (address, hours, link) comes first in the DOM; the map is labelled or `aria-hidden`; no scroll trap.
- **Cheap when:** a default Google Maps iframe in the hero; default pins; missing attribution; a map that captures page scroll.

### 25. Input-first (book / search / prompt)
```text
+-------------------------------------+  +----------------+
| logo  ░░░ quiet image ░░░  ≡ nav    |  | logo         ≡ |
| HEADLINE: WHAT YOU CAN DO HERE      |  | HEADLINE       |
| [where   ][dates  ][guests ][Go]    |  | [where      ]  |
| ░░ three example chips ░░░░░░░░     |  | [dates ] [Go]  |
+-------------------------------------+  +----------------+
```
- **Anatomy:** a short headline, then the real form as the visual object (a booking bar, search field or prompt box); imagery is secondary.
- **Fit:** hotels and restaurants (booking), travel, marketplaces, AI tools, directories: the visitor arrived to act. **Not:** first-touch brand storytelling with no transactional intent.
- **Technique:** a real `<form>` with native inputs, visible labels and correct `autocomplete`; example queries as chips that fill the field.
- **Assets:** a working booking or search backend; one quiet image or the brand colour field. **Motion:** focus states only; no fake "typing" placeholder animation.
- **Responsive:** fields stack, with the primary field in the thumb zone; date pickers are native or tested at 390.
- **A11y:** labels are never placeholder-only (`ux/forms-and-states`); errors are announced; targets ≥ 24×24 px (WCAG 2.5.8), 44 px preferred.
- **Cheap when:** an animated typing placeholder; a fake search that leads nowhere; a booking bar buried under a full-screen video.

### 26. Dual-path split
```text
+-------------------------------------+  +----------------+
| logo                       ≡ nav    |  | logo         ≡ |
| ▓▓ FOR GUESTS ▓▓▓│░░ FOR EVENTS ░░░░|  | ▓ FOR GUESTS ▓▓|
| ▓▓▓▓ [Book] ▓▓▓▓▓│░░ [Enquire] ░░░░░|  | ▓▓ [Book] ▓▓▓▓▓|
| ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│░░░░░░░░░░░░░░░░░░|  | ░ FOR EVENTS ░░|
+-------------------------------------+  +----------------+
```
- **Anatomy:** two full-height halves for two audiences, each with its own image, line and action; hover or focus widens one side to 60/40.
- **Fit:** two-sided marketplaces, venues with stays and events, hire/apply, buy/sell. **Not:** one audience over 80% of traffic (lead with it and link the other).
- **Technique:** a flex row whose halves transition `flex-grow` 1→1.5 on `:hover` and `:focus-within`; the `<h1>` names the brand and each half has an h2.
- **Assets:** two images shot as a pair (same light, grade and horizon line). **Motion:** widening over 400–600 ms with `--ease-out-expo`; the images counter-scale slightly.
- **Responsive:** two stacked bands of ≥ 40svh each, with both actions visible by the second screen.
- **A11y:** both paths are links with distinct names; widening is cosmetic and hides nothing on the narrow side.
- **Cheap when:** photos that don't pair; a 50/50 that never responds; a third "both" option.

## Recipes

### R1. Layer stack without absolute positioning (archetypes 7, 9 and any text-behind-subject hero)
```html
<section class="hero" aria-labelledby="hero-title">
  <picture class="hero__plate"><img src="/img/plate-1600.avif" width="1600" height="1000" alt="" fetchpriority="high"></picture>
  <p class="hero__backword" aria-hidden="true">Crudo</p>
  <img class="hero__subject" src="/img/dish-cutout.avif" width="1200" height="1500" alt="Sea-bream crudo with blood orange">
  <div class="hero__content"><h1 id="hero-title">Raw fish, cut to order</h1><a href="/book">Book a table</a></div>
</section>
```
```css
.hero { display: grid; isolation: isolate; container-type: inline-size; min-block-size: 100svh; overflow: clip; }
.hero > * { grid-area: 1 / 1; }   /* every layer shares one cell */   .hero__plate img { inline-size: 100%; block-size: 100%; object-fit: cover; }
.hero__backword { z-index: 1; place-self: center; margin: 0; font: 800 clamp(4rem, 22cqi, 22rem) / .85 var(--font-display); }
.hero__subject  { z-index: 2; place-self: end center; filter: drop-shadow(-12px 18px 24px color-mix(in oklch, var(--color-ink-900) 35%, transparent)); }
.hero__content  { z-index: 3; align-self: end; padding: var(--spacing-8) var(--spacing-6); }
```
`overflow: clip` does not create a scroll container, so `view()` timelines and sticky children keep working; `overflow: hidden` on an ancestor breaks both [06 §5.4 U3].

### R2. Breakout grid for the asymmetric split (archetype 8)
```css
.split { display: grid; grid-template-columns: [full-start] var(--spacing-4) [content-start] 1fr [content-end] var(--spacing-4) [full-end]; }
.split__text { grid-column: content; }  .split__media { grid-column: full; }
@media (min-width: 48rem) {
  .split { column-gap: var(--spacing-6); grid-template-columns: [full-start] minmax(var(--spacing-4), 1fr)
           [content-start] repeat(12, minmax(0, 5.5rem)) [content-end] minmax(var(--spacing-4), 1fr) [full-end]; }
  .split__text  { grid-column: content-start / span 7; grid-row: 1; align-self: end; }
  .split__media { grid-column: 9 / full-end; grid-row: 1; }     /* columns 8–12 plus the right bleed */
}
```

### R3. Monument type that fills the measure (archetype 1)
```css
.monument { container-type: inline-size; }
.monument h1 { margin: 0; font: 800 clamp(3.5rem, 19cqi, 18rem) / .86 var(--font-display); letter-spacing: -.04em; text-wrap: balance; }
.monument h1 > span { display: block; }                     /* one span per forced line */
@supports (text-fit: grow) {                                /* Chrome/Edge 150+ only */
  .monument h1 { font-size: 3.5rem; text-fit: grow per-line-all 500%; }
  .monument h1 > span { white-space: nowrap; }
}
```
`per-line-all`, not `per-line`, which skips lines ending in a forced break; the container needs a definite inline size (modern-web-guidance equal-width-text-lines).

### R4. Video inside the letters (archetype 19)
```html
<section class="vmask" aria-labelledby="vm-title">
  <video class="vmask__video" autoplay muted loop playsinline poster="/media/swell-poster.avif" aria-hidden="true"><source src="/media/swell-1080.mp4" type="video/mp4"></video>
  <h1 id="vm-title" class="vmask__type">Swell</h1>
  <button class="vmask__pause" type="button">Pause video</button>
</section>
```
```css
.vmask { display: grid; isolation: isolate; container-type: inline-size; min-block-size: 80svh; }
.vmask > * { grid-area: 1 / 1; }  .vmask__video { inline-size: 100%; block-size: 100%; object-fit: cover; }
.vmask__type { margin: 0; display: grid; place-items: center; mix-blend-mode: screen;
  background: #fff; color: #000;                            /* blend maths needs pure white and black, not tokens */
  font: 900 30cqi / .8 var(--font-display); text-transform: uppercase; }
.vmask__pause { z-index: 1; place-self: end start; margin: var(--spacing-4); }
```
```js
const v = document.querySelector('.vmask__video'), b = document.querySelector('.vmask__pause');
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); b.textContent = 'Play video'; }
b.addEventListener('click', () => { v.paused ? v.play() : v.pause(); b.textContent = v.paused ? 'Play video' : 'Pause video'; });
```

### R5. Horizontal filmstrip on a native timeline (archetype 17)
```css
/* Base for phones, reduced motion and no support: a native swipe row */
.film__track { display: flex; gap: var(--spacing-4); overflow-x: auto; scroll-snap-type: x mandatory; }   .film__panel { flex: 0 0 85%; scroll-snap-align: start; }
@supports ((animation-timeline: view()) and (animation-range: entry)) {
  @media (prefers-reduced-motion: no-preference) and (min-width: 64rem) {
    .film { block-size: calc(var(--panels) * 70svh + 100svh); view-timeline: --film block; }   /* --panels set inline */
    .film__sticky { position: sticky; top: 0; block-size: 100svh; overflow: clip; container-type: inline-size; }
    .film__track { overflow: visible; inline-size: max-content; animation: film linear both;
                   animation-timeline: --film; animation-range: contain; }
    .film__panel { flex: none; inline-size: 80cqi; }
  }
}
@keyframes film { to { translate: calc(-100% + 100cqi) 0; } }
```
For a subject taller than the viewport, `contain` spans exactly the pinned stretch. Pair it with a `focusin` handler that scrolls the window to the focused panel's progress.

### R6. Cursor lens with a keyboard and touch slider (archetype 20)
```css
/* markup: .reveal > img (before) + img.reveal__after + input.reveal__range[type=range][aria-label] */
@property --inner { syntax: '<length-percentage>'; inherits: true; initial-value: 0px; }
@property --outer { syntax: '<length-percentage>'; inherits: true; initial-value: 0px; }
.reveal { display: grid; }  .reveal > * { grid-area: 1 / 1; }  .reveal__range { align-self: end; margin: var(--spacing-4); }
.reveal__after { pointer-events: none; clip-path: inset(0 calc(100% - var(--p, 50%)) 0 0); }   /* base: slider wipe */
@media (hover: hover) and (pointer: fine) {
  .reveal:not(:has(.reveal__range:focus-visible)) .reveal__after { clip-path: none; mask-repeat: no-repeat;
    mask-image: radial-gradient(circle at var(--x, 50%) var(--y, 50%), #000 var(--inner), transparent var(--outer));
    transition: --inner var(--duration-base) var(--ease-out-expo), --outer var(--duration-base) var(--ease-out-expo); }
  .reveal:hover .reveal__after { --inner: 9vmin; --outer: 12vmin; }
}
@media (prefers-reduced-motion: reduce) { .reveal__after { transition: none; } }
```
```js
const r = document.querySelector('.reveal'); let box;                     // rect cached on enter, not read per move
r.querySelector('.reveal__range').addEventListener('input', (e) => r.style.setProperty('--p', `${e.target.value}%`));
r.addEventListener('pointerenter', () => (box = r.getBoundingClientRect()));
r.addEventListener('pointermove', (e) => {
  r.style.setProperty('--x', `${((e.clientX - box.left) / box.width) * 100}%`);
  r.style.setProperty('--y', `${((e.clientY - box.top) / box.height) * 100}%`);
});
```

## Failure modes → fixes
| Symptom | Cause | Fix |
|---|---|---|
| Centred h1, pill badge, two buttons, gradient | no archetype was chosen | pick from the decision table using the artefact you have; record it in `ART_DIRECTION.md` |
| Pinned sequence + marquee + 3D in one hero | signature moments stacked | keep one; move or cut the rest [06 §2.2] |
| Phone hero is the desktop centre crop | no portrait asset | a portrait crop or chain; re-break the type (`ux/responsive`) |
| Beautiful first screen with nothing to do | screen economy ignored | h1 + one action visible at 390×844, or a visible sticky action |
| Blank canvas, dimmed words or a closed aperture with motion off | static state never designed | design the t=0 frame; capture with reduced motion emulated |
| LCP over 2.5 s | the LCP is a canvas, a video or a CSS background | poster `<img>` with `fetchpriority="high"`; defer the rest (`engineering/performance`) |
| Text fails contrast on some frames | contrast checked on one frame | check the worst frame and region; add a local scrim |
| Every page and client gets the same archetype | variance is not tracked | log the archetype per project; inner pages use a quieter sibling |
| Spectacle hides the menu, hours or booking | spectacle beat intent | the key facts are reachable within two screens [06 §6.3] |

## Critic checks
- `[art_direction]` The archetype can be named from this catalogue at a glance, and it shows the brand's real artefact (or is type- or scenery-led because none exists).
- `[originality]` Swap test: put a competitor's logo on it. If the hero still works unchanged, it fails.
- `[composition]` At 1440×900 the h1, the focal media and the action form one deliberate hierarchy; nothing is centred by default unless the archetype calls for it (1, 3).
- `[typography]` Display ≥ 3× body at 1440; the h1 is ≤ 3 lines at 1440 and ≤ 4 at 390; no one-word orphan.
- `[responsive]` At 390×844 the h1 and the primary action (or a sticky action) are visible without scrolling; media is re-cropped, not shrunk; no horizontal overflow at 375.
- `[imagery]` No cut-out halos, no rectangle around the product, and the shadow agrees with the highlight.
- `[color_light]` Sample the lightest and darkest pixels behind the h1: ≥ 3:1 for large display text, ≥ 4.5:1 for the deck.
- `[accessibility]` With `prefers-reduced-motion: reduce` emulated, the hero is a complete still composition; any motion running over 5 s has a visible pause control.
- `[interaction]` Every pointer-only effect (lens, drag wall, hover preview) has a keyboard and touch path to the same content.
- `[performance]` The trace names the poster `<img>` or the h1 as LCP; deferred hero weight is ≤ 8 MB desktop and ≤ 3 MB phone.
- `[runtime_health]` No rAF or video decoding while the hero is scrolled out of view (Performance panel), and no console errors.
- `[message_ia]` `[conversion]` From the first screen alone, a first-time visitor can say what the business is and what to do next, and there is exactly one primary action.

## Decision table: brief traits → the 3 best candidates
| Brief trait | 1st | 2nd | 3rd |
|---|---|---|---|
| Hotel, resort, place-led hospitality | 5 Full-bleed photo or video | 12 Portal | 25 Input-first (booking) |
| Single restaurant with a signature dish or room | 9 Layered depth | 8 Split asymmetric | 15 Grid mosaic |
| Restaurant group, multi-venue retail | 4 Index | 24 Map | 15 Grid mosaic |
| Architecture, interiors, real estate | 6 Framed image | 4 Index | 12 Portal |
| Fashion, apparel, campaign-led | 7 Editorial cover | 19 Video type mask | 9 Layered depth |
| Quiet luxury, heritage house | 3 Logo-first | 6 Framed image | 5 Full-bleed photo or video |
| One physical hero product | 10 Object on pedestal | 11 Scroll sequence | 8 Split asymmetric |
| Configurable product | 22 Configurator | 10 Object on pedestal | 8 Split asymmetric |
| SaaS or dev tool with a strong UI | 21 Product-UI preview | 1 Typographic monument | 13 Generative scenery |
| Fintech, analytics, data product | 23 Data-viz | 21 Product-UI preview | 13 Generative scenery |
| Research, NGO, public sector, climate | 23 Data-viz | 2 Manifesto | 5 Full-bleed photo or video |
| Studio, agency, portfolio | 4 Index | 1 Typographic monument | 17 Horizontal filmstrip |
| Artist, gallery, photographer | 16 Gallery wall | 6 Framed image | 4 Index |
| Festival, music, sport, events | 18 Marquee wall | 19 Video type mask | 14 Collage |
| Voice-led brand with excellent copy | 2 Manifesto | 1 Typographic monument | 6 Framed image |
| Heritage, process, chronology | 17 Horizontal filmstrip | 11 Scroll sequence | 7 Editorial cover |
| Transformation (before/after) | 20 Cursor reveal | 11 Scroll sequence | 8 Split asymmetric |
| Travel, tours, logistics, routes | 24 Map | 25 Input-first | 17 Horizontal filmstrip |
| Wellness, spa, calm ritual | 6 Framed image | 5 Full-bleed photo or video (slow tempo) | 2 Manifesto |
| Famous name, the launch is the news | 3 Logo-first | 1 Typographic monument | 19 Video type mask |
| Many authentic photos: community, market | 15 Grid mosaic | 14 Collage | 18 Marquee wall |
| Youthful, playful consumer brand | 14 Collage | 18 Marquee wall | 9 Layered depth |
| Transactional intent dominates (book, search, buy now) | 25 Input-first | 8 Split asymmetric | 22 Configurator |
| Two audiences of similar size | 26 Dual-path split | 8 Split asymmetric | 25 Input-first |
| "Wants 3D" but no 3D asset exists | 9 Layered depth (2.5D from one photo) | 10 Pedestal (model it in Blender, render with `blender-turntable`) | 13 Generative scenery |
| No imagery and no budget to commission any; pre-launch SaaS with no UI yet | 1 Typographic monument | 13 Generative scenery | 2 Manifesto |
| Low-end devices, tight performance budget | 1 Typographic monument | 8 Split asymmetric | 4 Index |

**Tie-breaks.** (1) Drop any candidate whose **Assets** line you cannot meet. (2) Of the rest, pick the one that differs most from the heroes of the brand's three nearest competitors, and log them in the concept step. (3) When traits conflict (luxury and transactional, say), the conversion trait chooses the archetype and the brand trait sets its treatment: type, colour and motion tempo.
