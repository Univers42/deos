---
name: design-system
description: Establish design tokens (DTCG tokens.json → CSS variables + Tailwind @theme), DESIGN_SYSTEM.md, INTERACTIONS.md and a rendered specimen for a site (discovery stage 5). Use after the art direction is approved; required before build.
argument-hint: <site>
---

# /design-system $ARGUMENTS

Gate: !`bin/deos gate $ARGUMENTS system 2>&1 | head -12 || true`

1. **visual-designer**:
   - finish discovery stage 5 (I, J, K and L questions);
   - write tokens.json, then iterate on `bin/deos tokens check <site>` until it shows 0 errors;
   - run `bin/deos tokens build <site>`;
   - write DESIGN_SYSTEM.md;
   - build `design/concepts/specimen.html`, render it, and LOOK at it.
2. **motion-designer**: write INTERACTIONS.md (motion language, load sequence, scroll moments, micro-interactions, reduced-motion plan, budget). Pick recipes from `.design-engineering/recipes/INDEX.md`.
3. **ux-architect**: finish stage 6 (M, N, O, P and S questions) and draft ACCEPTANCE_CRITERIA.md.
4. Get approval: `bin/deos approve <site> DESIGN_SYSTEM.md --by <name>`. Confirm with `bin/deos gate <site> build`; it must be OPEN before /build-website.
