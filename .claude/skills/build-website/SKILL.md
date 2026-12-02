---
name: build-website
description: Implement a site from its approved design specification, section by section with contracts, rendering and looking after each section. Refuses to start until research, direction, UX and design system are approved (deos build gate). Use for any implementation of a DEOS site.
argument-hint: <site>
---

# /build-website $ARGUMENTS

Build gate (must be OPEN; a hook also enforces this):
!`bin/deos gate $ARGUMENTS build 2>&1 || true`

**If the gate is BLOCKED: stop.** Report the missing steps and run them. Never work around the gate.

Delegate to the **design-engineer**:
1. Scaffold if needed, with the official CLI, non-interactive, inside `sites/<site>/`. For Next.js, use `npx create-next-app@<verified version> . --ts --tailwind --app --src-dir --eslint --import-alias "@/*" --use-npm --yes`. Record the versions in TECHNICAL_SPEC.md and set `appUrl` in `design/state.json`.
2. Integrate tokens: `bin/deos tokens build <site>` writes `src/styles/tokens.css` and `theme.css`; import them once.
3. Write IMPLEMENTATION_PLAN.md: the section list, in order.
4. For each section:
   - write the contract (`design/contracts/`);
   - before hand-rolling an effect or component, run `/ui-sources <site> <need>` (MCP search, licence, port, gates);
   - implement it;
   - run the dev server in the background;
   - `bin/deos capture <site> --viewports desktop,mobile --folds 4`;
   - **look** at the folds and section crops;
   - fix, then move on.
5. Integrate assets (/asset-production) and motion (the motion-designer and INTERACTIONS.md).
   For live 3D, use the recipe that `knowledge/motion/3d-scroll-sites.md` picks (`three-hero`, `scroll-film`, `sun-study` or `light-through-liquid`). Keep its maths unit-tested outside three.js. Then capture at the end of every chapter and check that the object never overlaps the text, that the first live frame matches the poster, and that reduced motion and no-WebGL show the stills.
6. Finish with `bin/deos verify <site> --build`, fixing every blocker. Commit a checkpoint with `bin/deos checkpoint <site> "build: <summary>"`.
7. Hand over to /design-review. The engineer never scores its own work.
