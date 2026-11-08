---
paths:
  - "sites/**/*.tsx"
  - "sites/**/*.jsx"
  - "sites/**/*.vue"
  - "sites/**/*.svelte"
  - "sites/**/*.astro"
  - "sites/**/*.html"
---
# Rules for site components (DEOS)

- **Specs before code.** The section's contract in `design/contracts/` must exist before you implement it. Copy comes from PAGE_SPECIFICATIONS.md; never invent copy, testimonials or statistics. Unknowns use `[PLACEHOLDER: …]`.
- **Tokens only.** Colours, type sizes, spacing, radii, shadows, easing and z-index come from `var(--…)` or the Tailwind theme generated from `design/tokens.json`. Arbitrary values (`bg-[#…]`, `text-[17px]`) are defects.
- **Semantic HTML first:**
  - landmarks (`header`, `nav`, `main`, `footer`);
  - one `h1` and no skipped heading levels;
  - `<button>` for actions and `<a href>` for navigation, never `div onClick`;
  - images with an `alt` from the asset ledger (`alt=""` only when decorative), plus `width`/`height` or an aspect ratio.
- **Every interactive element has every state:** hover, `:focus-visible` (never remove the outline without a replacement), active and disabled. Async UI also needs loading, error and success states. Touch targets are at least 24×24px, and 44px for primary controls.
- **Client code only where needed.** Server components are the default; motion, canvas and WebGL live in client islands under `motion/`.
- **After editing UI, render and look.** `bin/deos capture <site>`, then Read the folds. The Stop hook blocks "done" without a fresh render.
