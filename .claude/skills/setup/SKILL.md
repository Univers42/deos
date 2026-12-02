---
name: setup
description: Prepare the DEOS environment for a new user or machine — run the tool doctor, explain every missing tool by tier, ask before installing anything, authorize MCP servers (Figma, Playwright, shadcn, Magic UI, affectUI, 21st.dev, Context7) and optional creative providers. Use on first run, after cloning, or when `deos doctor` reports problems.
---

# /setup: build the ideal frontend environment

Current environment:
!`bin/deos doctor 2>&1 || true`

## Procedure
1. **Explain the doctor output to the human by tier.**
   - REQUIRED items block everything.
   - RECOMMENDED items unlock the quality loop: a11y, performance, diffs, frames, 3D.
   - OPTIONAL items are integrations and creative providers.
2. **Ask before every install or config change**, using AskUserQuestion with the exact commands. Never run `sudo` yourself. When a command needs root, give it to the human to run as `! <command>`. The usual fixes:
   - JS dependencies: `npm install` (pinned in package.json).
   - The browser: `npx playwright install chromium`. On flaky networks, retry it.
   - Video frames: `sudo apt install ffmpeg`.
   - 3D renders: `sudo snap install blender --classic`.
3. **MCP servers** are declared in `.mcp.json`. Claude Code asks for approval on first use.
   - **Figma**: OAuth via `/mcp` → figma → Authenticate. The free tier allows 20 calls/month; a Dev/Full seat allows 200/day.
   - **Playwright**: runs `bin/playwright-mcp`, pinned to the engine's Chromium.
   - **shadcn**: component registries such as @magicui, @aceternity, @react-bits, @motion-primitives, @cult-ui, @animate-ui and @affectui. Licences differ; see TOOLING_GUIDE.md.
   - **magicui** and **affectui**: no key. affectUI's free items only.
   - **21st**: needs the human's own key from https://21st.dev/mcp, exported as `TWENTY_FIRST_API_KEY` before Claude Code starts. Never write the key into a file in the repo.
   - These four and the vendored `libraries-dev` skill serve `/ui-sources`.
   - **Context7**: library docs. The query text goes to Upstash.
4. **Creative providers are opt-in.** Image/video generation (fal, Replicate, Higgsfield, ComfyUI) sends prompts and images off the machine, so explain that before configuring any of them. They need env vars or `claude mcp add …`; see research/10-generative-providers.md.
5. Re-run `bin/deos doctor` and `npm test`. Report what is PASS / WARN / SKIP. A skipped item is never reported as working.
