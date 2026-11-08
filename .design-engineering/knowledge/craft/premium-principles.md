---
title: Premium Principles (what agency-grade sources actually do, and when it transfers)
id: craft/premium-principles
load_when: creative direction, art direction, reference analysis, concept or style tiles, "make it premium / luxury / agency-grade", "like Apple / Stripe / Linear / Vercel", originality review, scoring art_direction
rubric: [art_direction, originality, typography, composition, color_light, imagery, message_ia, performance]
sources: [.design-engineering/research/06-premium-techniques.md (§1, §4.7–4.8, §6, §7, §9 keys B1–B7, L8, L10, Q1–Q6, U4), .design-engineering/research/07-creator-forensics.md (§3.1, §4), https://www.hontran.dev/blog/awwwards-judging-criteria, https://www.hontran.dev/blog/best-award-winning-websites-2026, https://www.utsubo.com/blog/award-winning-website-design-guide, https://www.awwwards.com/about-evaluation/, https://toimi.pro/blog/best-saas-website-designs/, https://css-tricks.com/lets-make-one-of-those-fancy-scrolling-animations-used-on-apple-product-pages/, https://welovedaily.net/article/stripe-font, https://twitter.com/ArrowType/status/1281282464061800449, https://work.co/clients/aesop/, modern-web-guidance visual-design guides (Apache-2.0), Anthropic frontend-design SKILL.md (Apache-2.0; ideas adapted, short quotes attributed), plugin87/ux-ui-agent-skills taste/ (MIT, © 2026 Thientan Soparat; ideas adapted)]
---
# Premium Principles

## Why it matters
"Make it feel like Apple" is the commonest premium brief and the most often mis-executed one. Agents copy the
surface (black background, huge type, glass) and miss the mechanism (one object, one idea per chapter,
frame-accurate motion, an asset pipeline behind it). This file extracts the mechanism from each reference
family, says why it works, and says where copying it produces a tell. The creative director uses it to write
`ART_DIRECTION.md` and reference analyses; the visual critic uses the closing test to score `art_direction`
and `originality`.

How juries weigh it: Design 40%, Usability 30%, Creativity 20%, Content 10% [Q5, snippet]. One juror's
summary: "art direction gives it a reason to exist, directed motion gives it life, and performance keeps it
alive on real devices"; missing one caps a site "in the mid-7s" [Q1].

Evidence tags: `[06 §x]`/`[07 §x]` = research note section; `[B2]`, `[Q1]`… = source keys listed in
`research/06-premium-techniques.md §9`; **[TM]** = training memory, UNVERIFIED. Before an [TM] claim goes
into a reference analysis, run `deos refs capture <url>` and confirm it on the screenshot.

## Principles
1. **Transfer the mechanism, never the surface.** For every reference write: what it does, why it works,
   what in *this* brief plays the same role. No role, no technique. Juries reward "an idea that couldn't be
   swapped onto any other brand" [Q2].
2. **The subject's real artefact is the hero.** Apple shows the device, Linear the product UI, TenBerke the
   building, Bottega the garment. Stock or invented artefacts are the main tell [06 §6.3].
3. **One owned signature, spent once.** A colour (Mercury reserves cobalt for the primary "Open account"
   action [B6]), a gradient (Stripe [B2]), a typeface (Bottega Serif [B5]), a flourish (Noma's live
   weather [B1]). Everything around it stays quiet. A borrowed signature is a tell: Stripe's gradient is
   "endlessly copied, never matched" [B2].
4. **Restraint has to be funded.** Quiet layouts only work over rich content: professional photography,
   real numbers, specific copy. "Empty minimalism reads as thin" [B1].
5. **Type carries the art direction.** Every source below made a deliberate type decision, often a custom
   or owned face. Test: blur all images; the page should still be recognisable as this brand.
6. **Scroll is a timeline with one peak.** Pace intensity (quiet → build → peak → resolve). Eight equally
   loud sections is a template; "one signature moment" is agency work [Q3][L8].
7. **Tempo matches the category.** Slow and cinematic for hotels and luxury; snappy and functional for SaaS
   and fintech; calm for wellness [06 §6.3].
8. **The inner pages are part of the price.** A polished homepage with inner pages that "feel like a
   different site" is a template tell [Q3][Q4]. One design file, enforced everywhere.
9. **Performance is visible.** "A hero that hitches at 40fps reads as broken, not premium" [Q3]. Award-level
   target: 60 fps on mid-range devices, LCP < 1.5 s, a reduced-motion fallback [06 §7].

## Catalogue
Each entry: **Observable** (what a screenshot or devtools shows), **Why it works** (the mechanism),
**Breaks when** (copying it produces a tell or a usability cost), **Transfer** (what to take instead).

### Apple (product pages)
- **Observable**
  - A pinned section draws pre-rendered frames to `<canvas>` by scroll position, so the scrollbar becomes
    a playhead. The CSS-Tricks recreation of AirPods Pro uses 148 frames
    [https://css-tricks.com/lets-make-one-of-those-fancy-scrolling-animations-used-on-apple-product-pages/].
    It is the reference the 2025–26 "AI still → video → frames → scroll" wave copies [06 §1.1].
  - One idea per viewport-tall chapter: a short declarative headline, the product at large scale, one
    supporting fact [TM].
  - A single system family with extreme display/body contrast and tight display tracking [TM].
  - Colour comes from the product finish; dark and light chapters alternate to reset rhythm [TM].
- **Why it works:** the product is physical and photogenic, and Apple owns production renders of it. The
  sequence stands in for holding the object. The copy is short because the image carries the argument.
- **Breaks when:** there is no physical object (a service, SaaS, a law firm): a scroll-scrubbed abstract
  blob is the generic version. The frames are an AI render of "a product", not the client's. Mobile gets
  the desktop frames (one build: 145 frames, 33 MB [06 §1.2]). "A big number with a small label" becomes
  the default treatment; the Anthropic skill names it as one (frontend-design SKILL.md).
- **Transfer:** the grammar (pinned chapter, one idea, one image), with the client's own object. Recipes
  `scroll-sequence`, `sticky-stack`, `blender-turntable`.

### Stripe
- **Observable**
  - One signature animated WebGL mesh gradient (minigl); an observer stops it off-screen [L10]. Restraint
    everywhere else; light mode primary; tabbed code snippets [B2].
  - Söhne (Klim) served as a variable font (`sohne-var`) since the July 2020 redesign
    [https://welovedaily.net/article/stripe-font, ArrowType tweet]. Headline weight ~300 is from a secondary
    write-up: UNVERIFIED against live CSS.
- **Why it works:** the gradient is an owned asset that reads as fluid movement of money; a light grotesk
  reads precise and calm; code tabs are proof for the actual buyer (developers).
- **Breaks when:** the mesh gradient is lifted onto another brand (instant Stripe cosplay). Light display
  weights sit on low-contrast surfaces or at small sizes. Code tabs face a non-developer audience.
- **Transfer:** derive a signature from the brand's own palette and subject [06 §4.8]; give the audience
  *its* proof artefact (code for developers, the menu for a restaurant, floor plans for a hotel).

### Linear
- **Observable [B2]:** the product is the demo: real UI, often animating itself, in the hero. Dark base with
  one purple accent, low-chroma greys, hairline borders. Bento sections hold real UI crops, not icons. Short,
  confident headlines with few adjectives.
- **Why it works:** the audience (engineers) judges by the product; the dark shell frames UI like a
  gallery wall; a single accent keeps the eye on the work.
- **Breaks when:** the product UI is ordinary or does not exist yet (a fake dashboard is an invented
  artefact). Dark is picked "because premium" for a breakfast café or a spa [06 §4.7]. Dark + violet glow is
  a much-copied SaaS look [TM]; any CSS gradient whose saturated stops all sit in 220°–300° trips
  `indigo-violet-gradient` (inpage.ts:267).
- **Transfer:** real product as hero; one accent with one job; bento only with real, dense content.

### Vercel
- **Observable [B2]:** a monochrome system with per-product accent colours; Geist, its own open sans + mono;
  shader backgrounds. Grid-line backgrounds and command-line snippets in hero copy [TM].
- **Why it works:** monochrome turns the accents into a navigation system; an owned typeface is a signature;
  mono is functional for a developer audience.
- **Breaks when:** mono for small labels is applied to non-technical brands; the Anthropic skill lists "a
  monospace face for small data labels" as template chrome. Geist alone is now a frequent AI-build default
  [TM]; it is good, but no longer distinctive without another decision.
- **Transfer:** a neutral system whose colour encodes structure; a typeface with a reason.

### Adjacent SaaS and fintech worth taking from
- **Raycast:** a CSS-only red diagonal hero stripe and real keycaps for shortcuts [U4]: the signature comes
  from the product's own vocabulary.
- **Mercury:** dark by default, a custom face (Arcadia, ~480 weight), cobalt only on the primary CTA, an
  open demo sandbox as a trust artefact, tabular figures [B6].
- **Ramp:** bento treated as a formal grid rule set, real screenshots, counting numbers [B2].
- **PostHog:** hand-drawn mascot and a custom display face; it "refuses the entire dominant aesthetic of
  2026" [B2]. Proof that personality executed with conviction also reads premium.

### Editorial publications
Evidence: craft practice [TM]; inspect named titles before citing them.
- **Observable:** typographic roles (display face, text face at ~17–21 px, italic or small caps for
  secondary information); a 60–75 ch measure; an asymmetric column grid with images at varied widths
  (column, wide, full-bleed); captions, credits, bylines and datelines; pull quotes, drop caps and section
  breaks as pacing; long-form features where a sticky graphic steps with the text.
- **Why it works:** it is built for sustained reading and trust. Hierarchy comes from type and space, not
  boxes. Varied image widths create rhythm; metadata signals provenance.
- **Breaks when:** "broadsheet" is a costume: hairline rules, zero radius and dense columns on a page with
  three lines of copy. The Anthropic skill lists that layout among the AI-default clusters. Drop caps on an
  80-word section.
- **Transfer:** content-rich brands (studios, journals, restaurants with a story, case studies). Recipe
  `text-reveal` only for display lines, never body.

### Luxury architecture studios
- **Observable [B4]:** project photography fills the viewport; "virtually no text on the homepage"
  (TenBerke); a project index of thumbnails with name and location (SOM); small menus; serif or editorial
  type; monochrome by default; subtle hovers; WebGL only where it shows space (TOSEN's orbit).
- **Why it works:** the work is the argument, and the minimal UI filters for discerning clients [B4].
- **Breaks when:** the photography is not professional (minimalism magnifies weak images), or the visitor
  needs information first (services, fees, process). XIAS's screen-economy rule caps media at 60vh; for a
  portfolio whose images *are* the content, the brief decides and the art direction states the exception.
- **Transfer:** one image per viewport, name + place captions, quiet navigation. Recipe `clip-reveal`.

### Luxury hospitality, fashion, beauty
- **Hotels [B3]:** Aman: slow cinematic visuals, strategic negative space, minimal text, an integrated
  booking bar. Six Senses: Canto + Avenir Next Condensed, experiences before rooms. Rosewood: palette from
  materials ("marble to silk"), images that capture natural light.
- **Fashion [B5]:** Bottega Veneta: muted autoplay atelier video, Bottega Serif, 360° spins, a shoppable
  journal, no social or UGC widgets; the quiet logo "puts more pressure on photography and material
  storytelling". Loewe and Jacquemus use colour to differ while luxury converges on cream-on-cream.
- **Beauty [B7]:** Aesop (Work & Co): layouts and type "inspired by the iconic product packaging", calm
  transitions, how-to videos that act like a consultant, a one-page checkout.
- **Why it works:** luxury sells time, material and restraint. The absence of noise (no badges, pop-ups,
  UGC) is itself the signal. Slow motion matches the category tempo.
- **Breaks when:** intent is transactional (a neighbourhood restaurant needs menu, hours and booking before
  spectacle [06 §6.3 #4]); imagery is stock; the palette drifts into the cream + terracotta cluster.
- **Transfer:** derive palette and layout from the physical product or place (packaging, materials, light);
  keep the booking or buying path one tap away.

### Creative agencies and studio portfolios
- **Observable [07 §3.1]:** the site is the proof of craft; case-study-led. Stack convergence: GSAP +
  Lenis driven from `gsap.ticker` + Three.js or none. Masked line reveals, scrubbed camera timelines,
  velocity-reactive galleries, Flip page transitions. A palette that shifts with time of day (Brandon Yasin).
  Designers animate key moments beside the layouts as the developer's reference. Days to months of tuning.
- **Why it works:** the buyer is buying craft; motion is the portfolio.
- **Breaks when:** moved onto a client whose visitors want something else; custom cursors and scroll-jacking
  cost Usability (30% of the jury score [Q5]). "Control and polish suffered" when vibe-coded [07 §3.1].
- **Transfer:** one named motion idea per section (recipes `text-reveal`, `clip-reveal`, `view-transitions`,
  `lenis-gsap`), with a reduced-motion path.

### Awwwards-level work
- **Observable [Q1–Q3]:** one strong idea carried through every section; "a confident grid that breaks at
  exactly the right moments" [Q1]; directed motion; real-device performance.
- **What jurors discount:** "a default Lenis scroll", "a boilerplate WebGL plane", "a cursor-follow blob"
  [Q2]. Awwwards listings were fetched only as search snippets; inspect a site before citing it [06 §6].
- **Breaks when:** SOTD tactics (horizontal scroll, hidden nav, long preloaders) are applied to a site whose
  job is conversion. Many winners are portfolios or campaigns, not businesses.

### Transfer matrix
| Technique | Take it when | Don't take it when | Recipe |
|---|---|---|---|
| Scroll-scrubbed object sequence | the client has, or can render, a physical product or space | service, abstract concept, no asset pipeline | `scroll-sequence`, `blender-turntable` |
| Pinned chapters, one idea each | 3–6 distinct, visual features | content is a comparison (pricing, specs) | `sticky-stack` |
| Signature gradient or shader | derived from brand palette and subject, used once | as a stand-in for imagery | `three-hero`, `scenery-flowfield`, `scenery-contours`, `scenery-waves` |
| Product UI as hero | real, good-looking UI exists | pre-launch, or the UI is ordinary | — |
| Viewport photography, minimal text | professional photography exists; audience self-selects | information-led intent | `clip-reveal`, `layered-parallax` |
| Editorial type system | long-form, story or journal content | three-line marketing sections | `text-reveal` |
| Slow cinematic tempo | hospitality, luxury, wellness | SaaS, fintech, tools | `lenis-gsap` |
| Owned colour as differentiation | the category converges on neutrals | the colour has no tie to the business | — |

### Agency-grade vs template-grade (the closing test)
| Dimension | Template-grade (observable) | Agency-grade (observable) | How to test |
|---|---|---|---|
| Typography craft | Inter/Roboto/system or one Google default everywhere; 400 vs 600; ~1.5× size steps; headings wrap to 5 lines | a pairing with a stated reason; display ≥ 3× body on desktop; extreme weight contrast where the face allows it; `text-wrap: balance` on headings; tracked tight at display sizes; tabular figures in data [06 §7][Q6] | `deos audit` census: families, `weak-scale-contrast`; crop the hero at 1440 and 390 |
| Art direction | no decision made: purple gradient, centred hero with pill badge, three icon cards | five decisions recorded once (theme, palette with real hex tied to the business, type, layout, tone) and enforced on every page [Q4] | read `ART_DIRECTION.md`; compare three inner pages to the homepage |
| Real content | lorem, "Empower / Unlock / Transform", stock photos, invented testimonials | the real menu, rooms, projects, numbers; copy "written by someone who has touched the object" [Q4][Q2] | `deos audit` placeholders; grep `[PLACEHOLDER:`; copy test in `craft/copywriting` |
| One signature moment | five effects stacked, each "nice" | one memorable moment; everything around it quiet ("spend your boldness in one place", Anthropic skill) | name the moment in one sentence; if you name three, two go |
| Pacing | every section fades up the same way; equal section heights | intensity varies per section; motion has "a director, not just a library" [Q1]; sections differ in density and archetype | motion strips at 0/25/50/75/100% scroll; pacing map vs build |
| Micro-detail | default hover scale, cursor blob, emoji icons, focus ring removed | hover, focus, press and disabled designed per component; captions, credits, units, tabular numerals, optical alignment [Q2][Q3] | tab through the page; hover every interactive at 1440 |
| Consistency | homepage polished, inner pages generic | inner pages use the same tokens, type roles and image treatment [Q3] | capture 3 inner pages; same type roles visible |
| Performance | 40 fps hero, multi-MB frames on mobile | 60 fps mid-range, tiered assets, reduced-motion path [Q3] | `deos perf`; trace the hero scroll |

## Recipes

### Reference analysis entry (`design/references/<name>.md`)
```markdown
### <Reference> — <url> (captured run: <runId>)
| | Take | Don't take | Our equivalent |
|---|---|---|---|
| Mechanism | one idea per pinned chapter | the device renders | the client's dish, shot overhead |
| Type | display/body ratio ≈ 4× | the system family | <owned pairing from DESIGN_SYSTEM.md> |
| Colour | colour comes from the object | black chapters | warm neutrals graded to the room light |
| Motion | scrub tied to scroll | 150-frame desktop set on mobile | 12 fps mobile tier |
Evidence: screenshot paths. Every [TM] claim confirmed or removed.
```

### Signature budget (in `ART_DIRECTION.md`)
```markdown
Signature moment: <one sentence: what, where, why it belongs to this brand only>
Signature asset:  <owned colour / typeface / object / gradient derived from palette>
Quiet everywhere else: no second WebGL layer, no second marquee, no cursor effect.
Anti-references: <2–3 looks this must not resemble, e.g. "Stripe gradient", "Linear dark+violet">
```

### Pacing map (in `PAGE_SPECIFICATIONS.md`)
```markdown
| # | Section      | Archetype          | Intensity 1–5 | Motion            |
|---|--------------|--------------------|---------------|-------------------|
| 1 | Hero         | full-bleed object  | 4             | one load sequence |
| 2 | Proof        | index / list       | 1             | none              |
| 3 | Signature    | pinned chapter     | 5             | scroll-sequence   |
| 4 | Detail       | asymmetric 7/5     | 2             | clip-reveal once  |
| 5 | Action       | editorial stack    | 3             | none              |
```
Rule: no two adjacent sections share an archetype (XIAS "variance mandate", adapted); exactly one 5.

### Typographic craft that reads expensive (CSS)
```css
:root {
  --text-display-xl: clamp(3rem, 1.6rem + 6vw, 7.5rem);
  --text-body: clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem);
}
.display {
  font-family: var(--font-display);
  font-size: var(--text-display-xl);
  line-height: 0.95;
  letter-spacing: -0.02em;         /* tighten at display sizes; check per face */
  text-wrap: balance;               /* Baseline 2024; ≤ 6 lines balanced in Chromium */
  max-inline-size: 18ch;
}
.prose { font-size: var(--text-body); line-height: 1.55; max-inline-size: 65ch; text-wrap: pretty; }
.figures { font-variant-numeric: tabular-nums lining-nums; }
.caption { font-size: 0.8125rem; color: var(--color-ink-600); }  /* credit + place, not decoration */
.cap-trim { text-box: trim-both cap alphabetic; }  /* Chrome/Edge 133, Safari 18.2; not Firefox */
```
Support: `text-wrap: balance` Baseline since 2024-05-13; `pretty` Chrome 117 / Safari 26, not Firefox;
`text-box` Chrome 133 / Safari 18.2, not Firefox (modern-web-guidance `improve-text-layout-and-legibility.md`,
`precise-text-alignment.md`). All three degrade to default wrapping.

### Signature colour with one job (tokens)
```css
:root {
  --color-signal-500: oklch(0.56 0.19 262);  /* example only; derive from brand imagery (06 §4.6) */
}
.button--primary { background: var(--color-signal-500); }  /* the ONLY use of the signal colour */
```
The critic's check: the signal colour appears on the primary action and nowhere else.

## Failure modes → fixes
| Failure | Why it reads cheap | Fix |
|---|---|---|
| "Apple-like" = black page, giant white type, glass | surface copied, mechanism missing | name the object and the chapter structure; if no object, use a different reference |
| Stripe-style mesh gradient on a non-Stripe brand | borrowed signature | derive a gradient from brand photos (06 §4.6) or drop it for imagery |
| Linear-style dark + violet glow for a café | category tempo and light mismatch | choose light/dark by business and time of use (06 §4.7) |
| Minimal luxury layout over stock photos | restraint without depth | real photography, or a richer typographic layout until it exists |
| Three signature effects on one page | no hierarchy of moments | keep one; demote the rest to static |
| Award tactics on a conversion site | usability cost | keep the idea, restore standard nav and scroll |
| Homepage polished, inner pages default | consistency tell | build inner pages from the same section contracts and tokens |
| Display weight 300 on a busy image | contrast and legibility fail | heavier weight, scrim, or move type off the image |
| Editorial broadsheet styling on thin copy | costume | use editorial devices only where content is long-form |

## Critic checks
- [art_direction] `ART_DIRECTION.md` names one signature moment and one signature asset; the screenshots show
  exactly one moment of that intensity.
- [originality] For each reference used, a take/don't-take table exists; no borrowed signature (mesh
  gradient, dark + violet glow, cream + terracotta) appears unless the brief asked for it.
- [originality] Swap test: put a competitor's logo on the hero crop. If nothing feels wrong, score ≤ 5.
- [imagery] The hero shows the client's real artefact (product, place, UI, work), not a gradient, stock
  image or AI render of a generic object.
- [typography] At 1440 px the largest heading is ≥ 3× body (`deos audit` flags < 2.5× as
  `weak-scale-contrast`); no heading wraps past 3 lines at 390 px.
- [typography] Blur-test: with images hidden, type alone still reads as this brand.
- [composition] Adjacent sections differ in archetype; the pacing map has one peak.
- [color_light] The signal colour has one job and appears only there.
- [message_ia] Transactional facts (menu, hours, price, booking) are reachable without watching motion.
- [performance] The signature moment holds 60 fps on the mid-range profile and has a reduced-motion state.
- [art_direction] Three inner pages share type roles, palette and image treatment with the homepage.
