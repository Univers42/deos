# riser — Sitemap
> Owner: ux-architect (played by claude, delegated by dlesieur, 2026-11-09) · Inputs: PROJECT_BRIEF, USER_PERSONAS, ART_DIRECTION, discovery #66, #81, #97.
> Scope **[recommendation]**: four routes on four templates, a static export. The product page is the home page: one object, one page. Brewing and care are separate pages because they are read at a different moment (in the kitchen, after buying), and the form has its own URL so a chosen finish can be shared.

| Page | URL | Objective | Primary action | Launch? |
|---|---|---|---|---|
| Home: the product | `/` | Show the real object live in 5 seconds; let the visitor turn it, take it apart, choose a finish, watch it brew; give every measurement | Register interest (carries the chosen finish) | yes |
| How to brew | `/brew/` | Six plain steps for brewing on the hob, with the measured amounts | Register interest | yes |
| Care and spare parts | `/care/` | How to clean it, when to replace the seal, every spare part with its material and size | Register interest | yes |
| Register interest | `/register/` (`?body=steel\|graphite&wood=walnut\|ash`) | Collect an email and the finish; honest demo success state | Send (button "Register interest") | yes |
| Specification | `/#specification` | The measured table | — | section of `/` |
| Parts | `/#parts` | The exploded view and the five parts | — | section of `/` |

## Navigation model (desktop / mobile)
- **Desktop (≥ 1024 px).** Wordmark "RISER" on the left, linking to `/`. On the right: How to brew · Care and parts · Specification · **Register interest** (text link with a 1 px underline; the cobalt button stays in the hero so there is one filled button per viewport).
  - The header is 64 px tall on `page`, with a 1 px `rule` line under it. It is sticky (it never covers more than 8% of a 900 px viewport) and stays above the pinned stage.
  - `aria-current="page"` on the active item; the Specification link is not marked current on `/`.
- **Tablet (768–1023 px).** Same as desktop with the links at 15 px; "Care and parts" shortens to "Care".
- **Mobile (< 768 px).** Wordmark plus a "Menu" text button (≥ 44 × 44 px, `aria-expanded`, `aria-controls`). The menu opens a full-height `page` sheet with the four links at h2 size, in the order above, and the disclosure line at the bottom. It closes on Escape, on link activation and on the close button; focus is trapped while it is open and returns to the toggle on close.
- **Skip link** "Skip to content" is the first tab stop and becomes visible on focus.
- **No** cart, account, search, language switch or promo bar (pre-launch, one product).

## Footer contents
- Wordmark, plus the line "A stovetop brewer you can see into."
- Links: How to brew · Care and parts · Specification · Register interest.
- **Disclosure (required, every page):** "Riser is a fictional product made to demonstrate DEOS. The brewer exists only as a 3D model: every measurement on this site is taken from that model, and nothing here is for sale."
- "Renders and model made in Blender 5.2.2. Type: Schibsted Grotesk and Martian Mono (SIL Open Font Licence)."
- © 2026 Riser (demo).
