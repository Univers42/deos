# DEOS — Claude Code entry

@AGENTS.md

## Claude Code specifics
- **Workflows are skills** (slash commands):
  - `/setup`, `/new-site`, `/discovery`, `/design-research`
  - `/creative-direction`, `/ux-architecture`, `/design-system`, `/asset-production`
  - `/build-website`, `/design-review`, `/responsive-audit`, `/visual-refinement`
  - `/design-loop`, `/ship`, `/figma-bridge`, `/calibrate`
  - `/ui-sources` (find, vet and port a UI part from the ten curated sources) and `libraries-dev` (vendored Libraries.dev skill)
- **Agents** are in `.claude/agents/`. Delegate each step to its owner:
  - **core:** creative-director, ux-architect, design-engineer, visual-critic, qa-engineer;
  - **specialists:** visual-designer, motion-designer, asset-director, performance-engineer.

  Run the visual-critic in its own context, and give it paths, not your opinion of the work.
- **Hooks** (`.claude/settings.json`) enforce the rules deterministically:
  - write scopes per agent (the critic and QA can't touch the work);
  - the build gate;
  - design lint after every edit;
  - a Stop block when the UI changed since it was last rendered;
  - the critic must leave a validated review.

  Hook feedback is a fact about the repo: act on it.
- **Path rules** in `.claude/rules/` load automatically for components, styles, motion, tokens, design docs, reviews, the engine and knowledge.
- **MCP** (`.mcp.json`):
  - `playwright` drives the live browser for the critic and QA. It's pinned to the engine's Chromium through `bin/playwright-mcp`.
  - `figma` is OAuth; see `/figma-bridge`.
  - `shadcn` provides registries; `magicui`, `affectui` and `21st` (key: `TWENTY_FIRST_API_KEY`) add their own catalogues. All four serve `/ui-sources`.
  - `context7` provides docs.

  Deterministic captures always go through `bin/deos`, not MCP screenshots.
- **Commits** happen only at checkpoints (`bin/deos checkpoint`), authored `LESdylan <dev.pro.photo@gmail.com>`, with no co-author trailer. Never push.
