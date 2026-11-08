---
paths:
  - "sites/**/*.css"
  - "sites/**/*.scss"
  - "sites/**/*.pcss"
---
# Rules for site stylesheets (DEOS)

- **Raw values belong only in generated token files** (`tokens.css` / `theme.css` from `bin/deos tokens build`). Everywhere else, use `var(--color-…)`, `var(--text-…)`, `var(--spacing-…)`, `var(--radius-…)`, `var(--shadow-…)`, `var(--ease-…)`, `var(--duration-…)` and `var(--z-…)`. If a value is missing, it goes back to the visual-designer; don't hard-code it.
- **Modern CSS is welcome** (see `.design-engineering/knowledge/engineering/modern-css.md`): container queries, `clamp()` fluid scales, subgrid, `:has()`, logical properties, `text-wrap: balance/pretty`, `oklch()`, scroll-driven animations with `@supports` fallbacks.
- **Motion:** animate only `transform`, `opacity`, `clip-path` and `filter`. Never use `transition: all`. Use the easing and duration tokens, not `linear` (except for scrub, progress and marquees). Every animation has a `@media (prefers-reduced-motion: reduce)` path.
- **Light model:** shadows come from the elevation tokens, so there is one light direction. Don't write ad-hoc box-shadows.
- **Focus:** `outline: none` is only allowed together with a visible `:focus-visible` style.
