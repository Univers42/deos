---
title: Anti-patterns (AI and template tells, how to detect them, what to do instead)
id: craft/anti-patterns
load_when: design review, visual critique, triage of `deos audit` tells, "looks generic / AI-made / templated", before building a section, refinement rounds, writing ART_DIRECTION anti-references
rubric: [originality, art_direction, typography, composition, color_light, imagery, message_ia, interaction, accessibility, performance, runtime_health]
sources: [.design-engineering/scripts/checks/inpage.ts (detectors, lines cited per entry), .design-engineering/scripts/lib/findings.ts, .design-engineering/research/06-premium-techniques.md (§1.2, §4.8, §5.3, §6.3, §7, §8.3), .design-engineering/research/07-creator-forensics.md (§4), .design-engineering/research/02-design-harness-and-review.md (§2, §11), Anthropic frontend-design SKILL.md (Apache-2.0; clusters and rules adapted, short quotes attributed), plugin87/ux-ui-agent-skills taste/design-taste.md (MIT, © 2026 Thientan Soparat; ideas adapted), https://codemyspec.com/blog/vibe-coded-websites-look-the-same, https://www.hontran.dev/blog/awwwards-judging-criteria, https://claude.com/resources/articles/improving-frontend-design-through-skills, modern-web-guidance ui-behaviors/scroll-entry-exit-effects.md (Apache-2.0)]
---
# Anti-patterns

## Why it matters
Models regress to the statistical mean of the web; Anthropic calls it "distributional convergence" [L8].
The result is a recognisable set of tells. One tell is harmless; a cluster of them makes the critic score
`originality` below its hard floor (≥ 6/10, ARCHITECTURE §9) and makes a visitor file the site under
"template". This catalogue lists each tell, how to detect it (deterministically where `deos audit` can), why
it reads cheap, and the replacement move.

**These are defaults to question, not bans.** If the brief asks for a cream serif page, a dark violet SaaS
look or a numbered process, the brief's own words win: keep it and execute it well. The question is always
"was this chosen for this brief, or did it arrive by default?"

Evidence tags: `[B1]`, `[Q2]`, `[L8]`, `[U1]`… are source keys in `research/06-premium-techniques.md §9`;
`[06 §x]`/`[07 §x]` are research-note sections; "XIAS" is plugin87/ux-ui-agent-skills `taste/design-taste.md`;
`inpage.ts:N` / `findings.ts:N` are lines in `.design-engineering/scripts/` (read 2026-11-08). The `deos` CLI
entry (`bin/deos`) was not yet present on that date, so detector behaviour is cited from source, not a run.

## Principles
1. **Clusters, not traits.** Judge co-occurrence. Three tells from one cluster (below) = template, whatever
   each one's merit.
2. **A ban moves you to the next cluster.** Telling a model "no purple" sends it to cream, serif and
   terracotta [Q4]. Replace a default with a *decision derived from the subject*, never with a negation.
3. **Every replacement comes from content.** The subject's materials, place, product, audience and real
   words are where distinctive choices come from (Anthropic skill, "Ground your designs in the subject
   matter").
4. **Detectors are hints; the screenshot is the evidence.** `deos audit` reports tells as advisory findings
   `tell:<id>` under `originality` (lib/findings.ts:66); the code calls them "signals for the critic, never
   verdicts" (inpage.ts:258). A finding is only valid with a crop.
5. **Structure must encode information.** Numbers, eyebrows, dividers and cards say something about the
   content (sequence, category, grouping). If they don't, remove them (Anthropic skill, "Visual structure is
   information").

### The clusters (adapted from the Anthropic frontend-design skill, Apache-2.0)
| Cluster | Signature | Typical tells together |
|---|---|---|
| A. SaaS card kit | identical rounded cards, one radius everywhere, the same soft grey shadow, gradient washes | `uniform-radius`, `repetitive-grid`, `indigo-violet-gradient`, `centered-everything`, `emoji-icons` |
| B. Warm editorial default | cream background (near #F4F1EA), high-contrast serif display, terracotta/clay accent (near #D97757) | serif + cream + clay, italic one-word accent, eyebrow labels |
| C. Dark acid accent | near-black page, one acid-green or vermilion accent, mono labels | #0B0B0B/#111 stand-in for black, mono small labels, glow |
| D. Broadsheet costume | hairline rules, zero radius, dense newspaper columns on thin content | rules everywhere, drop caps on short copy, `A · B · C` meta strings |
| E. Template chrome (any cluster) | tracked ALL-CAPS eyebrow above every heading, `WORD — fragment` labels, `→` appended to every link | `eyebrow-labels`, fake 01/02/03, fade-up on every section |

## Catalogue
Each entry: **Detect** (the `deos audit` id and exact threshold from `scripts/checks/inpage.ts`, or a manual
check) · **Why it reads cheap** · **Replacement move** · **Legit when**. Thresholds marked *desktop only*
skip the mobile viewport.

### Typography

**T1. Default typography**: `default-typography`
- Detect: every font family in use is in the default list (Inter, Roboto, Arial, Helvetica, Helvetica Neue,
  system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Open Sans, Poppins, Montserrat, Lato, sans-serif)
  (inpage.ts:14, 262). Only the first family of each computed stack counts.
- Why: "inter/lucide combo… instant tell" [07 §4 #6]; it signals that no type decision was made.
- Replace: a pairing with a stated reason tied to the subject (packaging, signage, era, material). Take
  the shortlist from the typography doc listed in `knowledge/INDEX.md`; record the reason in
  `DESIGN_SYSTEM.md`.
- Legit when: the brand's own system face is one of these (then make the *treatment* distinctive: scale,
  width, weight contrast, case).

**T2. Default display font**: `default-display-font`
- Detect: any visible `h1`/`h2` uses a family from the default list while body does not (inpage.ts:263).
- Why: headlines carry the personality; a default there wastes the one place type shows.
- Replace: the display face carries the art direction; a default sans may stay for body/UI.

**T3. Weak scale contrast**: `weak-scale-contrast` (*desktop only*)
- Detect: largest heading px ÷ median body size (paragraphs > 60 chars) < 2.5 (inpage.ts:270–272).
- Why: 1.5× steps read like a document template; no focal point.
- Replace: display ≥ 3× body on desktop with a fluid `clamp()` scale; fewer, bigger moments.
- Legit when: a dense tool or documentation UI where hierarchy comes from weight and space.

**T4. Eyebrow labels everywhere**: `eyebrow-labels`
- Detect: ≥ 4 elements that are uppercase (CSS or literal), ≤ 32 chars, ≤ 14 px, letter-spacing > 0.04 em,
  and sit directly before an `h1`–`h4` (inpage.ts:219–220, 275–276).
- Why: a label that repeats what the heading says ("FEATURES" over "Our features") is filler; the Anthropic
  skill lists "unnecessary typographic labels above content" and all-caps labels as top tells.
- Replace: delete it; or make it carry information the heading doesn't (location, date, category, step).
- Legit when: the label is navigation-grade metadata (issue number, project location, menu course).

**T5. One-word accent headline** (manual)
- Detect: one word or phrase in a headline set in italic, a gradient, or the accent colour.
- Why: listed by the Anthropic skill as a common generated-page treatment; it substitutes for a headline that
  says something.
- Replace: rewrite the headline so the whole line works (see `craft/copywriting`); let the face and scale
  carry emphasis.

**T6. Pure black text**: `pure-black-text`
- Detect: > 50% of text elements are exactly `#000000` (inpage.ts:216, 269).
- Why: harsh on white; reads unconsidered (XIAS design-taste).
- Replace: an ink colour tinted toward the brand's scene hue in OKLCH (low chroma), e.g. a warm ink for a
  candle-lit restaurant, a cool ink for a lab [06 §4.5].
- Note the opposite tell: a generic tinted near-black (#0B0B0B, #111) used as a stand-in is itself template
  chrome (Anthropic skill). The fix is a *derived* ink, not a different default hex.

**T7. Template chrome strings** (manual grep)
- Detect: meta strings joined with middle dots (`A · B · C`), `WORD — fragment` labels, `→` appended to every
  link or button, mono face for small data labels in a non-technical brand (Anthropic skill).
- Replace: plain labels; arrows only where direction is the meaning (next/previous, external link).

### Colour, light and surface

**C1. Indigo-violet gradient**: `indigo-violet-gradient`
- Detect: any CSS gradient whose ≥ 2 saturated stops (HSL s > 0.35) all fall in hue 220°–300°
  (inpage.ts:237, 267). Blind spots: one stop outside the band escapes it (a #3B82F6-type blue is HSL 217°;
  a #EC4899-type pink is 330°), and WebGL/canvas gradients are invisible to it. Check those by eye.
- Why: the stock "AI startup" wash; it carries no information about the business [Q4].
- Replace: colour from the brand's own imagery (quantise photos → roles → OKLCH ramps, 06 §4.6); if a
  gradient is right, derive its stops from that palette and give it one job.
- Legit when: the brand colour genuinely lives there (and then it is one owned gradient, not a wash).

**C2. Colour noise**: `color-noise`
- Detect: ≥ 8 boxes with background saturation > 0.5, lightness 0.15–0.85, area > 2500 px², spread over ≥ 4
  of six 60° hue buckets (inpage.ts:227, 279–280).
- Why: "Rainbow of accent colors… no discipline" (XIAS); every card a different pastel = no hierarchy.
- Replace: neutrals carry the page; one signal colour with one job; categories by type, icon or position.
- Legit when: the content *is* categorical colour (transit lines, a paint brand, data series).

**C3. Cream + terracotta "house style" convergence** (manual; not in `deos audit`)
- Detect: page background near #F4F1EA (OKLCH ≈ L 0.96, C 0.01, h 87) + high-contrast serif display +
  accent near #D97757 (OKLCH ≈ L 0.67, C 0.13, h 39). Heuristic from the census (DERIVED): top `bgColors`
  value with OKLCH L ≥ 0.93, C 0.005–0.03, h 70–100, plus an accent with h 30–50 and C ≥ 0.10.
- Why: it is where models go when told "not purple" [Q4], and #D97757 is Anthropic's own Claude accent, so
  on a client brief "it reads as a tell" (Anthropic skill). Luxury also converges on cream-on-cream [B5].
- Replace: pick light vs dark by business and time of use [06 §4.7]; take hue and temperature from the
  client's materials (stone, linen, enamel, wood) and grade photography to one scene temperature [06 §4.5].
  If warm-light is right, move at least two of: background hue/temperature, accent hue (from the product),
  display face (not the default high-contrast serif).
- Legit when: the brief or brand guide specifies it. Then own it with photography and type, not the palette
  alone.

**C4. Dark + single acid accent** (manual)
- Detect: near-black page, one acid-green or vermilion accent, mono labels (Anthropic skill, cluster 2).
- Replace: the dark choice needs a reason (nightlife, cinema, devtools [06 §4.7]); the accent hue comes from
  the product; elevation by lighter surfaces, not glow.

**C5. Uniform radius**: `uniform-radius`
- Detect: ≥ 8 rounded elements (with a background, border, or an image) and ≥ 80% of them share one radius
  between 8 and 28 px (inpage.ts:229–230, 266).
- Why: "one border-radius on everything regardless of hierarchy" (Anthropic skill, SaaS card kit).
- Replace: a radius *language* with roles in tokens (`--radius-control`, `--radius-surface`, `--radius-media`)
  where nesting follows inner = outer − padding; or sharp for editorial, pill only for controls.

**C6. Same soft shadow under every box** (manual: `census.shadows`)
- Detect: one `box-shadow` value dominates the census, usually near `0 … rgba(0,0,0,.1)`.
- Replace: most surfaces flat; separate with hairlines and surface steps; reserve layered, hue-tinted shadow
  for genuinely raised elements on one light source [06 §4.1–4.2].

**C7. One-side coloured border on callouts** (manual)
- Detect: a 3–4 px tinted `border-left` (or any single side) on alerts, cards, quotes.
- Why: "decoration standing in for hierarchy the layout never established" (XIAS design-taste).
- Replace: icon + text for status; a full hairline; or a surface change.

### Layout and composition

**L1. Identical card grids**: `repetitive-grid`
- Detect: a parent with ≥ 6 visible children of the same tag, mean area ≥ 4000 px², area sd/mean ≤ 0.18
  (inpage.ts:281–290). **Blind spot:** the classic row of *three* identical feature cards (< 6 children) is
  not detected. Count by eye in the section crops.
- Why: content chopped into equal boxes has no focal point and reads like a component library demo.
- Replace (pick by content):
  - one lead item with real weight (image, longer copy) and the rest as a quieter list ("break symmetry with
    density, not size", XIAS);
  - an index/table for comparable items (specs, menu, rooms) with real columns;
  - an asymmetric 7/5 or 8/4 split with a real image;
  - prose: three features often read better as one paragraph with three specific claims;
  - bento only with dense, real content and varied tile sizes, no dead cells.
- Legit when: the items are truly peers browsed visually (a product grid, a project index). Then vary the
  media, not the box.

**L2. Fake 01 / 02 / 03 numbering** (manual; `eyebrow-labels` catches it only when uppercase, tracked and
≤ 14 px above a heading)
- Detect: text nodes matching `^0?\d{1,2}$` or `STEP 0\d` beside headings in sections that are not a sequence.
- Why: "Many generic designs use numbered markers (01 / 02 / 03), but that's only appropriate if the content
  actually is a sequence" (Anthropic skill).
- Replace: if order is real (process, timeline, ranked list), use an `<ol>` and make the number functional
  (duration, date, state: "Day 1", "Week 3", "After signing"). If not, delete the numbers or replace them with
  the noun the item is.

**L3. Centred everything**: `centered-everything` (*desktop only*)
- Detect: ≥ 70% of `h1`–`h4`, `p`, `li` with > 2 chars are `text-align: center` (inpage.ts:273–274).
- Why: no tension, no reading edge; long centred paragraphs are hard to read.
- Replace: a left reading edge on a real grid; asymmetric splits; centre one deliberate moment (a statement,
  a closing CTA).
- Legit when: a single-statement page, a poster-like hero, a wedding or event invite where symmetry is the
  idea.

**L4. The SaaS hero kit** (manual)
- Detect: centred hero + pill badge ("New ✨ …") + two buttons + gradient wash + three icon cards below
  [Q4][07 §4 #6].
- Replace: open with "the most characteristic thing in the subject's world": a headline, an image, a demo,
  an interactive moment (Anthropic skill). One primary action.

**L5. Same row repeated** (manual)
- Detect: text-left/image-right, then image-left/text-right, three or more times.
- Replace: a section sequence with varied archetypes (full-bleed, asymmetric split, index, editorial stack,
  band); no two adjacent sections share one (XIAS variance mandate). Write a pacing map first.

**L6. Hollow bento** (manual)
- Detect: bento tiles mostly empty padding with an icon and 6 words; dead cells.
- Replace: fewer, denser tiles with real UI crops, numbers or photos; or a list.

### Motion

**M1. Fade-up on every section** (manual: motion strips; source grep)
- Detect: every section enters with opacity 0 → 1 + translateY; greps: `whileInView`, `data-aos`, `fade-up`,
  `initial={{ opacity: 0, y:`, `gsap.from(… { opacity: 0, y:` repeated per section. Hard failure mode: if
  the trigger never fires, `deos audit` raises `hidden-content` (text stuck invisible after scrolling), a
  **blocker and a hard floor** (lib/findings.ts:47, 93).
- Why: "fade-and-slide-up entrances on each section… read as AI-generated" (Anthropic skill); jurors want
  motion with "a director, not just a library" [Q1].
- Replace: one orchestrated load sequence; motion only where it encodes meaning (a clip reveal of the
  signature image, a scrub tied to a narrative, a response to the user's action). Content visible without JS
  and under reduced motion. Recipes `clip-reveal`, `text-reveal`, `scroll-sequence`, `view-transitions`.

**M2. Hover effect on every card; default hover scale; cursor-follow blob** (manual)
- Why: jurors discount "a cursor-follow blob" and "a default Lenis scroll" [Q2]; scale-on-hover everywhere is
  noise.
- Replace: hover states designed per component role (link underline draws, image shifts focus, card reveals
  one fact); smooth scroll only with a reason and keyboard/reduced-motion parity.

**M3. Infinite marquee of logos or words** (manual)
- Replace: one marquee at most, with a pause control and a reason (recipe `marquee`); never as filler between
  sections.

### Effects

**E1. Glassmorphism soup** (manual; not in `deos audit`)
- Detect: more than one `backdrop-filter` surface visible at once; glass over a flat colour (nothing to
  blur); glass cards stacked; blur ≥ 20 px; text panels with fill alpha < 0.7 [06 §5.3].
- Why: the "scroll-site" skills ship glass cards by default, so it reads as the tutorial look [06 §5.3]; it
  is among the most GPU-heavy CSS effects, worst on older iOS Safari [U1].
- Replace: depth from layout (overlap, scale, surface steps, hairlines). If glass, one layer (sticky nav or a
  media caption) over real imagery, with an opaque fallback (recipe below).

**E2. The generic shader demo** (manual; not in `deos audit`)
- Detect: a full-viewport `<canvas>` behind the hero running default simplex/fbm noise or a blob; colours not
  in `tokens.json`; motion unrelated to the subject; it would look identical on any site. Jurors name "a
  boilerplate WebGL plane" [Q2].
- Why: atmosphere without meaning; a borrowed signature; costs GPU and battery.
- Replace: derive it from the subject and tokens: contour lines from a site's topography (`scenery-contours`),
  wind or water for a marine brand (`scenery-flowfield`, `scenery-waves`), the product itself (`three-hero`).
  Uniform colours come from tokens; pause off-screen (Stripe's gradient stops off-screen [L10]); a static
  poster under reduced motion. Or drop it for real imagery.
- Legit when: the brand world is abstract and the shader was designed for it (Vercel's shader backgrounds
  belong to a monochrome system [B2]).

**E3. Gradient blob placeholder hero** (manual; a placeholder-hero lint is planned in ARCHITECTURE §1, not in
`deos audit` today)
- Detect: the hero's only visual is a CSS gradient, blurred blobs, an inline SVG doodle or a mesh; no
  `<img>`, `<video>`, `<picture>` or subject-specific `<canvas>`.
- Why: "Default agent output is generic for a structural reason: the agent has no asset pipeline" [07 §4 #1].
- Replace: the client's real artefact (dish, room, building, garment, product UI) via the asset-director shot
  list; a Blender render of the real object (`blender-turntable`); a typographic hero if words are the
  brand. Until assets exist, mark it: `[PLACEHOLDER: hero photo; overhead shot of the tasting menu, warm
  2700 K, 3:2; owner: client]`, never a blob that pretends to be finished.

### Imagery and content

**I1. Stock-photo clichés** (partly detected)
- Detect: `deos audit` flags placeholder image hosts (placehold, via.placeholder, dummyimage, picsum.photos,
  placekitten, loremflickr, fakeimg) as `placeholder-images`, major (inpage.ts:156, 163; findings.ts:50). It does
  **not** flag Unsplash/Pexels: check `design/assets/licences.json` sources. Visual clichés: handshake,
  laptop on a desk, diverse team pointing at a screen, headset agent, lightbulb, chess piece, glowing brain
  for "AI", padlock for "security", generic plated food shot from 45°.
- Why: visitors and jurors recognise stock; stock food photography is a named anti-pattern [B1][06 §8.3].
- Replace: the client's photography (best, essential for venues [06 §8.1]); a shot list for a commissioned
  shoot; Blender + Poly Haven CC0 for objects and spaces [06 §8.2]; a typographic layout ("words can be the
  imagery", Death & Co [B1]). Stock only for atmosphere, graded to the scene temperature, never as "our team"
  or "our dish".

**I2. Emoji as icons**: `emoji-icons`
- Detect: ≥ 2 `h1`–`h4`, `button`, `li` or `a` whose own text contains an Extended_Pictographic character
  (inpage.ts:277–278).
- Why: renders differently per platform; reads as a toy (XIAS).
- Replace: one icon set as inline SVG with `currentColor`, consistent stroke and grid; or no icons.
- Legit when: the brand voice is genuinely playful and the emoji is content (a chat product's reactions).

**I3. Lorem and placeholder copy**: `placeholder-text`
- Detect: body text matching lorem ipsum, dolor sit amet, TODO, TBD, "your company/name/logo/tagline here",
  "placeholder text", "[insert", `xx.xx`, John Doe, Jane Doe, example.com; reported as `placeholder-text`,
  major (inpage.ts:154–155; findings.ts:48). **Blind spot:** the DEOS marker `[PLACEHOLDER: …]` is *not*
  matched by that regex, so the ship check must grep for it (recipe below).
- Why: "A gorgeous shell wrapped around thin, generic copy reads as a template demo" [Q2].
- Replace: real content from discovery; otherwise an explicit `[PLACEHOLDER: <what>; <length or format>;
  <owner>]` (format defined in `craft/copywriting`).

**I4. Fake testimonials, invented stats, fake logos** (manual; never detected)
- Detect: quotes from "Sarah K., Marketing Director"; "Trusted by 10,000+ teams"; 5-star rows without a
  source; a logo wall of companies that are not clients; "#1 rated"; round-number percentages.
- Why: dishonest and recognisable; mavgpt's restaurant brief warns against inventing awards, reviews or
  bookings [06 §1.2].
- Replace: a real quote with name, role and permission recorded in discovery; verifiable proof (press with
  link, certifications, sourced numbers, a live demo); or no proof section yet, marked
  `[PLACEHOLDER: testimonial; 1–2 sentences, name + role + permission; owner: client]`. See
  `craft/copywriting`.

**I5. Marketing filler copy** (manual): "Empower / Unlock / Transform / Elevate / Seamless", triads of
adjectives [Q4][XIAS]. Replacement rules live in `craft/copywriting`.

## Recipes

### Source grep pass (before a review; run from the site's app directory)
```bash
# Each hit is a question for the critic, not a verdict. Braces are unquoted on purpose:
# bash expands them into one --include / --exclude-dir flag per item.
grep -rEn --include=*.{tsx,jsx,ts,js,css,html,astro,vue,svelte,mdx} \
  --exclude-dir={node_modules,.next,dist,build,.git} \
  -e 'whileInView|data-aos|fade-?up' \
  -e 'backdrop-filter|backdrop-blur' \
  -e 'from-(indigo|violet|purple)-[0-9]+' \
  -e 'lorem ipsum' \
  -e '\[PLACEHOLDER:' \
  -e '>0[1-9]<' \
  .
```

### Ship check for explicit placeholders (`deos audit` does not catch them)
```bash
# Tested in bash: exits 1 and lists the hits when any marker remains, 0 when clean.
hits=$(grep -rn --exclude-dir={node_modules,.next,dist,build,.git,design} '\[PLACEHOLDER:' .)
if [ -n "$hits" ]; then printf '%s\n' "$hits"; exit 1; fi
```
Don't use `! grep … dir1 dir2`: a missing directory makes grep exit 2, which `!` turns into a false pass.

### Reveal without the hidden-content trap
```css
/* Content is visible by default. Motion is an enhancement that cannot strand text. */
@media (prefers-reduced-motion: no-preference) {
  @supports ((animation-timeline: view()) and (animation-range: entry)) {
    .signature-media {
      animation: clip-in linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 40%;
    }
    @keyframes clip-in { from { clip-path: inset(0 0 100% 0); } }
  }
}
```
Use it on the one signature element, not every section. Scroll-driven animations: Chrome/Edge 115, Safari 26;
not Firefox, which shows the static state (modern-web-guidance `scroll-entry-exit-effects.md`).

### One glass layer, done right
```css
.nav {
  background: color-mix(in oklch, var(--color-surface-50) 92%, transparent);
}
@supports (backdrop-filter: blur(1px)) {
  .nav {
    background: color-mix(in oklch, var(--color-surface-50) 72%, transparent);
    backdrop-filter: blur(12px) saturate(1.2);
  }
}
@media (prefers-reduced-transparency: reduce) {   /* Chromium 118+ only [U2] */
  .nav { background: var(--color-surface-50); backdrop-filter: none; }
}
```
Contrast must pass with and without the blur [06 §5.3].

### Card grid → lead + index
```html
<section class="work">
  <article class="work__lead"><!-- real image, 2–3 sentences, one link --></article>
  <ol class="work__index"><!-- remaining items as rows: name · place · year, each a link --></ol>
</section>
```
`.work { display: grid; grid-template-columns: 7fr 5fr; gap: var(--spacing-12); }` and collapse to one column
below the `--breakpoint-md` width.

## Failure modes → fixes
| Failure | Fix |
|---|---|
| "No purple" in the prompt produced cream + serif + terracotta | replace the ban with a palette derived from brand imagery (06 §4.6) |
| Every tell removed, page now bland | removing defaults is half the job; add the signature moment and real assets (`craft/premium-principles`) |
| `repetitive-grid` clear, but three identical cards remain | the detector needs ≥ 6 children; check rows of 3–5 by eye |
| `indigo-violet-gradient` clear, but a blue→pink wash remains | one stop outside 220°–300° escapes; judge the hue family by eye |
| Shader hero "fixed" by changing its colours | still unbranded; tie its form to the subject or drop it |
| Fade-ups replaced by a different universal entrance (scale-in, blur-in) | same tell; cut entrances to one orchestrated moment |
| Placeholder replaced with plausible invented copy | worse than a marker; restore `[PLACEHOLDER: …]` and ask |
| Stock photo replaced with an AI render of a generic object | still not the client's artefact; shot list or typographic hero |
| Eyebrows deleted, headings now unclear | the heading was weak; rewrite it to say what the eyebrow said |

## Critic checks
- [originality] Count tells per cluster from the audit plus manual checks; three or more from one cluster
  caps originality at 5 unless the brief asked for that look (cite the brief line).
- [originality] Each `tell:<id>` in the audit is either fixed or justified in one line citing the brief.
- [imagery] The hero contains the client's real artefact; no gradient/blob/mesh-only hero; no stock clichés
  listed in I1.
- [composition] No row of 3+ identical cards unless the items are peers browsed visually (product or project
  grids); adjacent sections differ in archetype.
- [composition] Numbers appear only on real sequences, and they are `<ol>` or carry a functional value.
- [interaction] At most one non-user-triggered motion moment per page; motion strips show sections settling
  at different times and manners, not one universal fade-up.
- [color_light] At most one glass surface visible per viewport; any canvas background uses token colours and
  pauses off-screen.
- [typography] No heading uses one-word colour/italic accents unless the brief asked; no eyebrow repeats its
  heading.
- [message_ia] No lorem, no `[PLACEHOLDER:` at ship (grep exit status), no testimonial without a recorded
  source.
- [accessibility] Content is visible with reduced motion on and with JS disabled for reveal effects; no
  `hidden-content` finding.
