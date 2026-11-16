---
name: creative-direction
description: Develop the art direction for a site — 3 genuinely different concepts rendered as style tiles, human choice, then an approved ART_DIRECTION.md and BRAND_DIRECTION.md with checkable rules. Use after design research; required before UX architecture, design system, assets and build.
argument-hint: <site>
---

# /creative-direction $ARGUMENTS

Gate: !`bin/deos gate $ARGUMENTS direction 2>&1 | head -14 || true`

If the gate is BLOCKED, run what it lists (usually /discovery or /design-research) and stop.

Delegate to the **creative-director**:
1. **Diverge** into 3 concepts that differ in kind: type voice, light and material, composition signature, and signature moment. Load `knowledge/craft/brand-languages.md` (the method for a unique language) and `knowledge/layout/hero-compositions.md`.
2. **Show** each concept as an offline style tile in `design/concepts/<concept>.html`: type specimen, palette with contrast, a hero crop, one section and button states. Render the tiles and LOOK at them.
3. **Present** the tiles to the human (paths to the screenshots), with each concept's thesis, risks and the director's recommendation. The human chooses, or asks for a remix.
4. **Converge**: write ART_DIRECTION.md with concrete, screenshot-checkable rules, finish BRAND_DIRECTION.md, then get approval with `bin/deos approve <site> ART_DIRECTION.md BRAND_DIRECTION.md --by <name>`.
5. **Asset first.** Before UX layout and tokens, the **asset-director** writes `MEDIA_BRIEF.md` from the direction (subject, light, lens, palette, where the type goes, loop) and produces **≥ 3 genuinely different variants** of the one signature asset (see /asset-production, step 0).
6. `bin/deos media sheet <site>`. The **visual-critic** (fresh context, paths only) chooses one and records it in `design/assets/signature.json` (`chosenBy: "visual-critic …"`). The palette and composition derived from it go back into ART_DIRECTION.md (re-approve). The build gate checks it.
7. Hand over the rest of the asset strategy to the asset-director, who writes ASSET_PLAN.md.
