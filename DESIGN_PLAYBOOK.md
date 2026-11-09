# Design playbook

The design method behind DEOS, in the order a project uses it. This page summarises and routes. The detail lives in
the knowledge modules ([INDEX](.design-engineering/knowledge/INDEX.md)) and the recipes
([INDEX](.design-engineering/recipes/INDEX.md)); read the module, do not copy it here. Every module follows the same
shape (why it matters, principles, decisions and defaults, recipes, failure modes, critic checks), so
`grep -n '^## ' <file>` finds the part you need.

Two rules sit above the whole method:

- **The brief's own words win.** The catalogues give options and decision rules, never a house style. If the brief asks
  for a centred gradient hero or a sidebar on a marketing site, build the best one and write down why
  (`layout/hero-compositions.md` principle 8, `layout/ui-shells.md` principle 8).
- **Template tells are defaults to question, not bans.** Indigo gradients, Inter-only type, uniform radius, identical
  card grids, eyebrow labels everywhere, centred everything, fade-up on every section: each one you keep is a deliberate,
  written-down choice (`knowledge/_WRITING_BRIEF.md`, `.claude/agents/creative-director.md`).

## 1. Brand-specific, not template

Goal: a visual language that could not be swapped onto a competitor's site.

| Step | Do | Module |
|---|---|---|
| Name the category and its trap | Pick the industry row, note its "looks cheap when" convergence trap, and deviate on purpose | [craft/brand-languages.md](.design-engineering/knowledge/craft/brand-languages.md) |
| Find the tension | Write "X but Y" plus one sourced brand fact | same module, the *Brand language* record |
| Derive, do not pick | Palette sampled from the client's imagery, not from a mood word; one owned signature (a colour, a typeface, a material); tempo that matches the category | same |
| Know the tells | The observable defects the critic and audit look for | [craft/anti-patterns.md](.design-engineering/knowledge/craft/anti-patterns.md) |
| Know the bar | What separates agency-grade from competent, as observable criteria | [craft/premium-principles.md](.design-engineering/knowledge/craft/premium-principles.md) |
| Write real copy | Specific headlines, voice, CTA language, banned filler | [craft/copywriting.md](.design-engineering/knowledge/craft/copywriting.md) |

The module's brand-language record ends with a swap test and a count of axes that differ from a comparable site
(out of 6). The creative-director must also produce three concepts that differ in kind (type voice, light and
material, composition signature, signature moment) and render them as style tiles before the human chooses
(`/creative-direction`, [WORKFLOW.md](WORKFLOW.md)).

Worked example: `sites/atelier-north` rejected `concepts/c-nocturne.html` because it lost half of the chosen
signature and leaned on the dark-luxury cliché (`design/ART_DIRECTION.md`, line 4).

## 2. Colour and light

Principles in [foundations/color-and-light.md](.design-engineering/knowledge/foundations/color-and-light.md):

1. The palette comes from the subject, ideally the brand's own photography.
2. Neutrals carry the page; the accent is rare and sits where action or meaning lives.
3. Build in OKLCH. Equal lightness steps look equal; contrast still varies by hue, so check it.
4. One light, one temperature, one material. Every shadow, highlight, gradient and photo agrees on where the light is.
5. WCAG 2.2 AA is the gate. No glow, glass, grain or gradient may be what makes text pass or fail.
6. Design dark mode; do not invert it. Dark UI shows elevation by lightness.

The module's lighting model (a section of its own) sets one rig for the whole site in tokens: key light above and
slightly left, shadows falling down-right, layered hue-tinted shadows instead of black, a 1px rim on lit edges, one
material per brand, grain at low opacity, and atmosphere (far is lighter and cooler). The tested implementation is
the [light-and-depth](.design-engineering/recipes/light-and-depth/README.md) recipe. Contrast pairs are enforced by
`bin/deos tokens check` ([DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)). Type as brand voice, including font licensing, is in
[foundations/typography.md](.design-engineering/knowledge/foundations/typography.md).

## 3. Layered UI shells

Pick the page frame from the job, before the hero.
[layout/ui-shells.md](.design-engineering/knowledge/layout/ui-shells.md) catalogues 15 frames: single-page
marketing, editorial, portfolio, e-commerce, docs, SaaS, dashboard, immersive canvas, split-screen, fullscreen
slides, layered z-depth, command palette, map-first, chat and mobile app. Its *Choosing a shell from the brief* table maps
words in the brief to a primary shell, a usual combination and what to avoid. The rule: pick the shell from the
primary job, add at most one combination, write both in `PAGE_SPECIFICATIONS.md`.

Principles worth knowing before you read it: modals and popovers belong in the browser's top layer, not in a z-index
race; the `--z-*` tokens are only for in-flow layers; one scroll owner per region; at most three planes in view plus
chrome; state lives in the URL where a person could share it. Navigation and conversion paths:
[ux/ia-navigation-conversion.md](.design-engineering/knowledge/ux/ia-navigation-conversion.md).

## 4. Hero composition

[layout/hero-compositions.md](.design-engineering/knowledge/layout/hero-compositions.md) lists 26 numbered archetypes
(for example 1 typographic monument, 6 framed image or passe-partout, 9 layered depth with text behind the subject,
11 scroll-scrubbed sequence, 13 generative scenery backdrop, 21 SaaS product-UI preview) and ends with a decision table
from brief traits to three candidate heroes. Principles that change decisions:

- Artefact first: show the business's real dish, room, building or product; with none, use a type-led or scenery
  archetype, never a fake photo.
- The static frame is the design: it must read as finished with JS off and with reduced motion.
- The first screen earns itself: at 390x844 the primary heading and one primary action are visible.
- Mobile is recomposed (re-crop, reorder or replace), never the centre crop of a landscape film.
- The section after the hero uses a different column structure.

Section sequencing: [layout/section-patterns.md](.design-engineering/knowledge/layout/section-patterns.md) (see its
*Pacing*), with spacing in [foundations/spacing-and-rhythm.md](.design-engineering/knowledge/foundations/spacing-and-rhythm.md)
and grids and focal hierarchy in [foundations/composition-and-layout.md](.design-engineering/knowledge/foundations/composition-and-layout.md).

Worked example: atelier-north uses #6 framed image for the home hero, with #11 scroll-scrubbed sequence as section 3
(not the hero, so the first view loads instantly) and #2 manifesto statement as section 2 (`design/ART_DIRECTION.md`,
"Hero archetype").

## 5. Art mathematics

[foundations/art-mathematics.md](.design-engineering/knowledge/foundations/art-mathematics.md) sorts maths-flavoured
design rules into labels so nobody cites a myth as a reason: MEASURED (DEOS computes it today), CHECKABLE
(deterministic but no check yet), CRITIC (a judgement from a named screenshot), STYLE (a valid option the brief
chooses), MYTH (the evidence does not support it), and DO NOT BUILD (scoring it is unreliable). Its stance: measure
consistency, not which ratio; whether a scale is 1.25 or 1.618 is taste. Its sources include a 1995 review of
golden-section research and Ottosson's OKLab and gamut-clipping posts (see [RESEARCH_REPORT.md](RESEARCH_REPORT.md)).
Use it when choosing a scale ratio, an OKLCH ramp, a light direction, an easing or spring, or grid proportions.

## 6. Generative and Blender scenery

Imagery is the biggest driver of perceived quality, so placeholders and gradient blobs are failures. The source ladder in
[craft/imagery-and-art-direction.md](.design-engineering/knowledge/craft/imagery-and-art-direction.md) and the
`asset-director` agent: client photography, licensed stock (record licence and author), local Blender renders,
token-bound generative scenery (abstract, tech and architecture brands only; never a substitute for real food, rooms or
people), then opt-in AI generators (client data leaves the machine). Principles: one light, one grade, one crop logic per
site; a treatment serves an image and never rescues one; no text baked into images; every asset has a line in
`design/assets/licences.json`.

Tools: `bin/deos images optimize`, `frames extract|encode|render` ([TOOLING_GUIDE.md](TOOLING_GUIDE.md)); recipes
[blender-turntable](.design-engineering/recipes/blender-turntable/README.md) and
[scroll-sequence](.design-engineering/recipes/scroll-sequence/README.md). Choosing the technique, including the gimmick
test and the 10 MB frame-sequence budget: [motion/scroll-and-3d.md](.design-engineering/knowledge/motion/scroll-and-3d.md).

Scenery recipes named in agent files and the writing brief (`scenery-waves`, `scenery-flowfield`, `scenery-contours`)
were not present in `.design-engineering/recipes/` or its INDEX when this page was written; check
[the recipe index](.design-engineering/recipes/INDEX.md) before relying on them.

Worked example: `sites/atelier-north/design/assets/blender/scenes.py` generates four architectural scenes
(pavilion, study, chapel, terraces) procedurally in Blender (Cycles, CPU), wide and tall variants, plus 72-frame
sequences, so the assets are licence-clean and deterministic. Its rules come from the art direction: the camera is
level and framing uses lens shift so verticals stay vertical; the sun is low and raking; trees fade toward a cool
grey-blue with distance. `render-all.sh` runs everything sequentially under `nice`.

## 7. Motion choreography

[motion/motion-principles.md](.design-engineering/knowledge/motion/motion-principles.md):

- Motion is brand voice set by four dials: tempo, weight, travel and choreography. Set them once as tokens.
- Every motion has a job: orient, confirm, direct or narrate. No job, cut it.
- **One signature moment per page.** Everything else sits at least one tier quieter. A pinned or 3D hero means the next
  two sections stay quiet.
- Animate by meaning, not by section; two sections that enter the same way should share a meaning.
- Content is never hostage to motion: the base state is visible and motion is layered inside
  `prefers-reduced-motion: no-preference`. Reduced motion is a designed variant, not a kill switch.
- Animate on the compositor (`transform`, `opacity`); `clip-path` and `filter` sparingly.

Pick the technique with [motion/scroll-and-3d.md](.design-engineering/knowledge/motion/scroll-and-3d.md), then the code
from the recipes:

| The story is | Recipe |
|---|---|
| a product turning on a fixed path | [blender-turntable](.design-engineering/recipes/blender-turntable/README.md), then [scroll-sequence](.design-engineering/recipes/scroll-sequence/README.md) |
| a product that should feel like live 3D | [three-hero](.design-engineering/recipes/three-hero/README.md) |
| depth in a landscape, interior or portrait | [layered-parallax](.design-engineering/recipes/layered-parallax/README.md) |
| projects read one at a time | [sticky-stack](.design-engineering/recipes/sticky-stack/README.md) |
| headlines that arrive | [text-reveal](.design-engineering/recipes/text-reveal/README.md) |
| a grid opening into a detail | [view-transitions](.design-engineering/recipes/view-transitions/README.md) |
| images that arrive in an editorial sequence | [clip-reveal](.design-engineering/recipes/clip-reveal/README.md) |
| depth and material on every surface | [light-and-depth](.design-engineering/recipes/light-and-depth/README.md) |
| press logos, offer tickers | [marquee](.design-engineering/recipes/marquee/README.md) |
| eased scroll input, with a stated reason | [lenis-gsap](.design-engineering/recipes/lenis-gsap/README.md) |

Every recipe ships an offline `demo.html`, and `scripts/test/recipes.test.ts` renders each one at desktop, mobile and
desktop with reduced motion (zero console errors, no off-origin requests, no stuck-hidden content). Recipe status
labels (verified demo, deps verified in /tmp, blender-verified) are in the recipe index. The `design/INTERACTIONS.md`
of each site records the choice and the reduced-motion plan; the motion-designer owns it.

Worked example: atelier-north's low-appetite direction runs clip and mask reveals once per element and spends its
single signature moment on "One day at Hald", a pinned 72-frame scroll-scrubbed sequence using `scroll-sequence`,
with the dusk frame as the reduced-motion poster (`design/ART_DIRECTION.md`, "Motion appetite").

## 8. Where the rest of the knowledge sits

| Need | Module |
|---|---|
| layout engines, CSS features, cascade | [engineering/modern-css.md](.design-engineering/knowledge/engineering/modern-css.md) |
| landmarks, headings, metadata | [engineering/semantic-html.md](.design-engineering/knowledge/engineering/semantic-html.md) |
| Next.js architecture, static export, images, fonts | [engineering/react-next.md](.design-engineering/knowledge/engineering/react-next.md) |
| budgets for LCP imagery, sequences, WebGL | [engineering/performance.md](.design-engineering/knowledge/engineering/performance.md) |
| tokens and the engine | [engineering/design-tokens.md](.design-engineering/knowledge/engineering/design-tokens.md) |
| WCAG 2.2 AA checklist | [ux/accessibility.md](.design-engineering/knowledge/ux/accessibility.md) |
| forms and every interaction state | [ux/forms-and-states.md](.design-engineering/knowledge/ux/forms-and-states.md) |
| mobile as its own composition | [ux/responsive.md](.design-engineering/knowledge/ux/responsive.md) |
| usability heuristics | [ux/heuristics.md](.design-engineering/knowledge/ux/heuristics.md) |

## What this playbook does not do

It does not say what looks good. The knowledge modules end with critic checks tagged by rubric criterion, and the
critic scores them against this brand's art direction ([QUALITY_STANDARDS.md](QUALITY_STANDARDS.md)). Some browser-support
and licence claims inside the modules are marked UNVERIFIED by their authors; honour those marks.
