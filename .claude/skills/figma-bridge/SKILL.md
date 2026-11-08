---
name: figma-bridge
description: Use the official Figma MCP with DEOS — import Figma variables into tokens.json, turn selected frames into page specs and implementation context, compare implementation screenshots with Figma frames, or send captured pages into Figma. Use when the user has Figma files or wants designs pushed to Figma.
argument-hint: <site> <figma-url>
---

# /figma-bridge $ARGUMENTS

Prerequisite: the `figma` server in `.mcp.json` is authorised (`/mcp` → figma → Authenticate). The free tier allows 20 calls/month, so batch the calls and cache their results in `design/figma/`.

- **Variables → tokens.** Call `get_variable_defs` on the file or frame and save the raw output to `design/figma/variables.json`. The visual-designer maps it into DTCG `tokens.json`, keeping Figma names as `$description`. Then `bin/deos tokens check` and `build`.
- **Frames → specs.** Call `get_design_context` / `get_metadata` / `get_screenshot` on each frame and save the screenshots to `design/figma/frames/`. The ux-architect folds the content into PAGE_SPECIFICATIONS.md; the design-engineer uses the context as a starting point but **re-expresses it in tokens and semantic HTML**, never generated absolute positioning.
- **Fidelity check.** Capture the built page at the frame's width and compare it with the Figma screenshot side by side (Read both). The critic records the mismatches as findings.
- **Push to Figma** (remote server only, needs a Full seat): `generate_figma_design` from a running page. Tell the human that the UI and its content are uploaded to Figma.
