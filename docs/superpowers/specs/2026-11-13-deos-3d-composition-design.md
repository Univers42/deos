# DEOS 3D composition upgrade — design

Date: 2026-11-13 · Owner: claude (lead), delegated by dlesieur · Status: approved to start by the user in chat
("auth successful you can work on that + work on the harness so we can create the most dynamic 3D and beautiful
website possible, 10K kind of website visually").

## Why

The user's verdict on the three demo sites (2026-11-13): "not enough 3D", the layout composition is not dynamic, and
they want "professional, modern and sleek UI/UX 3D composition". They asked to:

- use Blender, the Figma MCP, plugins, extensions and community compositions to build faster;
- implement the "wirefont/wavefont" logic in the harness. This was first asked on 2026-11-09 as *"wirefont
  technologies in 3D shapes from blender"*; read here as wireframe and line-art 3D;
- fix the style problems of the sites;
- write every process back into the harness ([[deos-capture-every-process]]).

## Diagnosis (evidence)

| Problem | Evidence |
|---|---|
| 3D lives in a box. Every page is a stack of full-width bands, and the object never overlaps type or crosses a section | contact sheets `sites/{riser/design/runs/20261110-011329Z,atelier-north/design/runs/20261109-121127Z-verify,verre/design/runs/20261109-123804Z-verify}/contact-sheet.png` |
| The 3D reads as a placeholder: cone trees, a flat low-contrast white model, an unstylised object on grey | same sheets, atelier-north folds 3–4 |
| The scroll film looks static. Capture waits a fixed 380 ms after an instant scroll, but Riser's camera is damped every frame, so on software GL the shot is taken before the camera arrives | `.design-engineering/scripts/lib/capture.ts:117-118`; `sites/riser/src/lib/film.ts` (keyframes K0–K4 exist) |
| Dead space and cut headlines: atelier-north's mobile gap above the sun study; VERRE's void between "Walk in" and "Six glasses" and its cut "Six glasses, pale to dark" | contact sheets above |
| Nothing comes from the community | no `components.json` in any site; no post-processing; Figma MCP unused; Blender headless only |
| No wireframe or line-art technique in the harness, only sun-study's ink edges | `.design-engineering/recipes/INDEX.md` |

## Goals

- **G1. Line art as a technique.** Wireframe and line-art 3D become a first-class harness technique, built with
  Blender and three.js.
- **G2. A 3D composition grammar.** The object and the layout are choreographed together:
  - a persistent stage;
  - DOM anchors;
  - type layered behind and in front of the object;
  - framing that changes between chapters.
- **G3. Community acceleration.** Faster builds from:
  - shadcn registries;
  - pmndrs (drei, postprocessing);
  - Poly Haven CC0 assets;
  - Figma, within its call budget;
  - Blender.
- **G4. An honest capture and critic.** Capture shows the film as designed (a settle contract), and the critic judges
  3D composition explicitly.
- **G5. Proof on the sites.** Riser is rebuilt as the proof, then Atelier North and VERRE are fixed with the same loop.

## Non-goals

- No cloud AI image or video generators. Data stays local.
- No Blender MCP install this round. Headless Blender scripts already drive Blender. `blender-mcp` adds a third-party
  socket server, and its asset integrations call external services, so it is documented as optional.
- No push to Figma (`generate_figma_design` uploads the UI to Figma's cloud) unless the user asks.
- No new site.

## Anti-goals (failure even if it "works")

- 3D as decoration: generic shader blobs, random floating shapes. Every 3D element is the business's object or a motif
  that means something for it.
- Registry effects as the design (`research/07-creator-forensics.md` §4 #7). Use them as parts.
- Breaking what works. Keep:
  - each review's `preserve` lists;
  - VERRE's Beer–Lambert colour;
  - the sun-study maths;
  - Riser's measured numbers.
- Heavier pages that fail the perf floors, or a reduced-motion path that loses content.

## Design

### D1. Line-art 3D (recipe `line-art-3d`, proven on Riser first)

- **Edges.** `EdgesGeometry(threshold°)` per mesh → `LineSegmentsGeometry` → `LineSegments2` + `LineMaterial`
  (three 0.187.0, `examples/jsm/lines`; screen-space width, `dashed`, `dashOffset` verified in
  `sites/riser/node_modules/three/examples/jsm/lines/LineMaterial.js`).
- **Visible and hidden lines.** This follows the technical-drawing convention:
  - a depth pre-pass draws the meshes with `colorWrite:false`;
  - visible lines are solid ink;
  - hidden lines are a second pass, dashed, at lower opacity.
- **Draw-on.** A per-vertex reveal key (normalised along an axis or by distance from a seed) plus a `uReveal` uniform,
  added through `onBeforeCompile`. The leading edge is drawn heavier.
- **Drawing → object.** A height cut sweeps through the object: the solid PBR shows below it, the line art above it,
  with an accent seam at the cut. It runs on load or on scroll, and it is reversible.
- **Blender.** A Grease Pencil Line Art still of the same model, for posters and the reduced-motion still (Blender
  5.2.2: `GreasePencilLineartModifier` present, checked 2026-11-13). The Wireframe modifier is documented for
  "wire mesh as geometry" looks.
- **Budgets.** About 60k segments or fewer. One extra draw per mesh group. The existing DPR clamps apply.

### D2. 3D composition (knowledge `layout/3d-composition.md`; recipe `stage-anchors` extracted from Riser)

- **Persistent stage.** One fixed full-viewport canvas. Each section's DOM anchor declares where the object sits and
  its pose. The scene maps anchor rects to framing (Riser already uses `setViewOffset`) and interpolates by section
  progress.
- **Layering.** Display type sits behind the object (a transparent canvas over a DOM type layer), with labels and leader
  lines in front. The object may cross section boundaries.
- **Framing rule.** Consecutive chapters differ in at least two of:
  - scale (≥ 1.5×);
  - side;
  - angle (≥ 30°);
  - style (line or solid).
  
  The critic judges this from settled captures.
- **Light and lens.**
  - Lightformers matching the direction's written light.
  - AgX tone mapping.
  - N8AO ambient occlusion.
  - DOF on close-ups only.
  - Grain only if the direction allows it.

### D3. Community acceleration (knowledge `engineering/community-sources.md`; skill and agent updates)

- **shadcn registries.** The registry index (`https://ui.shadcn.com/r/registries.json`, 565 entries, fetched 2026-11-13)
  includes `@react-bits`, `@magicui`, `@aceternity`, `@motion-primitives`, `@threecn`, `@3d-viewer`, `@skiper-ui` and
  `@cult-ui`. Licences are in TOOLING_GUIDE.md and re-checked before use. Each site gets a `components.json` so the
  shadcn MCP works. Search the registries before hand-rolling.
- **pmndrs.**
  - A drei catalogue for composition: Edges, Outlines, Wireframe, MeshTransmissionMaterial, Environment and
    Lightformer, ContactShadows and AccumulativeShadows, Float, View, Text.
  - `@react-three/postprocessing` 3.2.2 (MIT) with `postprocessing` 6.39.6 (Zlib; peer three ≥ 0.168 < 0.188), from
    `npm view` on 2026-11-13.
- **Poly Haven.** CC0 HDRIs, models and textures, downloaded and self-hosted.
- **Figma.** The account is on the Starter plan with a View seat: 20 read calls per month (`whoami`, 2026-11-13). Spend
  them on community-file frames and variables only, and keep a call ledger in `design/figma/`.
- **Blender.** The existing headless scripts plus the line-art still.

### D4. Engine and critic

- **Settle contract.** A page may expose `window.deosSettled()` (true when every damped value has arrived). After each
  scroll, capture waits for it, with a bounded timeout. A timeout is recorded in the manifest and never treated as a
  pass. Pages without the hook keep today's fixed wait.
- **Critic.** Add 3D-composition checks to the critic's knowledge and checklist:
  - framing change between chapters;
  - boxed 3D;
  - type and object layering;
  - line-weight hierarchy;
  - meaning, not decoration.
- **Tests (TDD).** `node --test` covers the settle wait and the line-art maths.

### D5. Sites

- **Riser (proof).** The concept "Graduated" and its rule *"lines are measurements"* stay, and the drawing becomes
  literal:
  - the brewer arrives as its own technical drawing: ink visible lines, dashed hidden lines, dimension lines carrying
    the real numbers;
  - it resolves into steel and glass;
  - a persistent stage runs across the home film;
  - display type sits behind the object;
  - the chapters are re-framed by the rule;
  - the exploded view returns to drawing for the specification.
  
  Owners: creative-director (ART_DIRECTION delta), motion-designer (INTERACTIONS), design-engineer (build), then the
  critic and QA.
- **Atelier North.** *"We draw the sun before the walls"*: the pavilion arrives drawn in line, then as the white model,
  then in the sun. Fix the cone trees, the mobile gap and the boxed hero.
- **VERRE.** Fix the void and the cut headline. Layer the live glasses into the composition instead of a strip.

## Order and checkpoints

1. Engine settle contract (TDD), `npm test`, then a checkpoint.
2. Community sources: knowledge, `components.json`, skill and agent updates, then a checkpoint.
3. Riser:
   - direction delta;
   - interactions;
   - build the line art and the stage;
   - verify with settled captures;
   - critic, then refinement;
   - checkpoint.
4. Extract recipes `line-art-3d` and `stage-anchors` (with demos), plus knowledge and INDEX, then `npm test` and a
   checkpoint.
5. Atelier North round, then a checkpoint.
6. VERRE round, then a checkpoint.

## Approvals

Re-approvals of changed design docs are recorded as
`claude as <role> (delegated by dlesieur, 2026-11-13: "work on the harness so we can create the most dynamic 3D…")`,
never as human approvals.

## Left to the builder

These are judged by the critic, not fixed here:

- exact keyframes;
- line widths and colours within the tokens;
- which registry items to use;
- post-processing settings.
