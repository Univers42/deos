---
paths:
  - "sites/**/motion/**"
  - "sites/**/*Motion*"
  - "sites/**/*Scroll*"
  - "sites/**/*Sequence*"
  - "sites/**/*Parallax*"
  - "sites/**/*Reveal*"
  - "sites/**/*Scene*"
---
# Rules for motion and 3D code (DEOS)

- **Start from a recipe** in `.design-engineering/recipes/` (read its README: budget, reduced-motion behaviour, failure modes). Don't reinvent a scroll sequence or parallax system.
- **Choreography** follows `design/INTERACTIONS.md`. Keep one signature moment per page and keep everything else quiet. Fade-up on every section is a template tell.
- **Budgets:**
  - frame sequences ≤ 10 MB with a separate mobile set;
  - WebGL DPR capped at 1.5, paused offscreen and when the tab is hidden;
  - no layout-property animation;
  - GSAP/Lenis/R3F instances are cleaned up on unmount.
- **`prefers-reduced-motion: reduce`** shows a poster or final state. Content must never stay hidden waiting for an animation that doesn't run; `bin/deos verify` flags "content stuck hidden" as a floor failure.
- **Verify motion visually:** `bin/deos capture <site> --motion`, then Read `motion-desktop.jpg` and `motion-mobile.jpg`.
