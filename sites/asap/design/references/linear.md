# Reference — Linear (https://linear.app)
> Captured with `bin/deos refs capture https://linear.app --name linear --site asap` on 2026-12-01 · folds in
> `references/linear/` · census in `references/linear/census.json`.
> The brief named it for **clarity** (§11).

| Dimension | What it does (observable) | Why it works |
|---|---|---|
| Layout | Left-aligned hero headline. A full-width product frame bleeds under the fold. Sections are three-column feature rows under a monospaced eyebrow. | The product is the hero image. The eye reads the headline, then lands on the real UI. |
| Typography | Two families only: Inter Variable (460 uses) and Berkeley Mono (185). Body 15 px, display 72 px. Weights 400 and 510, with no bold. Fourteen sizes, most of them in 12–15 px UI text. | The mono font carries "engineered" without decoration. The 510 weight gives emphasis without shouting. |
| Colour | Near-black grounds (`#08090a`, `#0f1011`) and a grey ladder (`#62666d` → `#8a8f98` → `#d0d6e0` → `#f7f8f8`). Saturated colour appears only inside product UI (status dots, labels). | Colour means state, never decoration, so the product UI supplies all the colour on the page. |
| Spacing | Spacing is built on 4 and 8 px, with 32 px between groups. Product frames are dense; the story text sits in a lot of space. | Two densities side by side: calm prose, dense evidence. |
| Imagery | Real product UI at 1:1. Thin wireframe isometric line drawings for the abstract ideas (purpose-built, agents, speed). No photography. | The isometric line art explains an idea without competing with the real UI. It is close to ASAP's diorama references, at a tenth of the weight. |
| Navigation | A slim top bar: logo, 6 items, Log in, and Sign up as a white pill. On mobile, a hamburger with Sign up still visible. | The primary action is always on screen, and the bar never grows. |
| Motion | Short fades on reveal. Product frames animate their own content (activity streams), not the page. | Motion shows the product working rather than decorating the page. |
| Components | Pill buttons (radius 9999), 8–12 px cards, 1 px inner hairlines (`#ffffff14`), mono labels. | Hairlines instead of shadows keep depth quiet on dark grounds. |
| Atmosphere | Quiet, exact, expensive through restraint. | The look comes from execution rather than effects, which is what the human asked for in #240. |
| Distinctiveness | Mono eyebrows plus near-black plus product-as-hero. Recognisable, but widely imitated. | — |

**Take:**
- Product-as-hero framing.
- Two-family typography (a grotesk plus a mono for technical labels).
- Colour reserved for state.
- Hairline depth instead of drop shadows.
- Isometric line drawings for abstract ideas.
- Always-visible primary CTA.

**Don't take:**
- Dark-only, near-black everywhere. ASAP needs light and dark as equals, and the dark-Linear look is the most copied
  SaaS look of the period.
- The client-logo strip: ASAP has no customers to show (#27).

**Relevance to this brief:**
- Direct answer to "clarity" and to "real product within the first screens" (#36).
- The census shows a 15 px body: the technical evaluator reads dense UI comfortably, but ASAP's business audience
  needs ≥16 px for story copy.
