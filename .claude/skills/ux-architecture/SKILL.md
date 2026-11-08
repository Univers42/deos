---
name: ux-architecture
description: Design the sitemap, user journeys and page-by-page specifications with real copy for a site (discovery stage 4). Use after the art direction is approved; required before build.
argument-hint: <site>
---

# /ux-architecture $ARGUMENTS

Gate: !`bin/deos gate $ARGUMENTS system 2>&1 | head -12 || true`

Delegate to the **ux-architect**:
1. Finish discovery stage 4 (F, G, H and R questions), with playback and confirmation.
2. Write:
   - SITEMAP.md: pages, objectives, the navigation model and the footer;
   - USER_FLOWS.md: entry → steps → decisions → success and recovery;
   - PAGE_SPECIFICATIONS.md: every section with its job, pattern from `knowledge/layout/section-patterns.md`, **real draft copy**, CTA and asset id.
3. Check the specs against ART_DIRECTION.md, including pacing and where the signature moment lives.
4. Get approval: `bin/deos approve <site> SITEMAP.md PAGE_SPECIFICATIONS.md --by <name>`.
