# Reference — Stripe (https://stripe.com)
> Captured with `bin/deos refs capture https://stripe.com --name stripe --site asap` on 2026-12-01. The capture
> served the Spanish locale (es) from Madrid. Folds are in `references/stripe/`.
> The brief named it for **technical storytelling** (§11).

| Dimension | What it does (observable) | Why it works |
|---|---|---|
| Layout | Hero headline on the left, a large gradient ribbon on the right, then a bento grid of product cards. Each card has a real UI fragment: a phone terminal, a billing chart, a card form. | Every card proves one capability with a working-looking fragment, not a description. |
| Typography | Söhne (691 uses) at weight 300 for body and display, Source Code Pro for code. Body 18 px, display 56 px. | A light weight at large size reads calm and confident, and the 18 px body suits non-technical readers. |
| Colour | Navy ink (`#061b31`) on white with slate greys. One brand violet (`#533afd`) for actions. The hero gradient (orange, magenta, violet) is the only loud surface. | One loud object plus one action colour, and everything else neutral. |
| Spacing | 8/16 px base, generous section padding, tight card interiors. | — |
| Imagery | Abstract gradient ribbon plus product fragments. A dotted globe for global reach. No photography in the folds. | The abstract part (ribbon) carries the brand; the concrete parts (fragments) carry proof. |
| Navigation | Mega-menus by product family. The primary CTA is a filled violet pill with a secondary "Sign in with Google". | — |
| Motion | The ribbon moves slowly. Cards expand on click (the ⤢ icon). | Expand-on-demand puts technical depth one click away without loading the page with it. That matches the two-audience rule in USER_PERSONAS. |
| Components | Radius 4–6 px (crisp, not bubbly). Layered soft shadows on cards. Expand affordances. | — |
| Atmosphere | Competent, warm, very finished. | — |
| Distinctiveness | The gradient ribbon is Stripe's signature. Copying it, or any purple gradient, is excluded by #50. | — |

**Take:**
- Bento cards that each prove one capability with a real product fragment.
- Expand-for-depth, so the technical evaluator gets detail in one click and the business reader is never forced to.
- An 18 px body.
- Crisp 4–6 px radii.
- One action colour.

**Don't take:**
- The gradient ribbon and the violet: excluded by #50.
- The cookie banner covering the folds. It shows how a consent layer can damage first impressions; ASAP's must stay
  compact.
- The GDP counter ("PIB mundial procesado"): ASAP has no such number, and #244 forbids inventing one.

**Relevance to this brief:**
- Technical storytelling for a mixed audience (#28): plain headline, proof in fragments, depth on demand.
- ASAP's equivalent of the ribbon must be its own signature, the ecosystem scene, which carries meaning (#62).
