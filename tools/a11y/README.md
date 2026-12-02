# tools/a11y — accessibility measurement for DEOS sites (RGAA 4.1.2 / WCAG 2.1 AA)

These scripts measured and fixed the ASAP concept site on 2 December 2026. The full harness (skill, agent,
rules, hooks, MCP config, templates, method) lives in its own project:
**github.com/Univers42/agent_qa_accessibility**. Keep both copies of the tools in step.

```sh
cd tools/a11y && npm ci          # IBM ace, HTML_CodeSniffer, vnu (Playwright, axe-core, Lighthouse, pngjs come from the repo root)
B=http://localhost:4400/site/ P=index,product,platform,agents,extensions,developers,company,accessibility,sitemap
node tools/a11y/audit.mjs      --base $B --pages $P --out OUT [--browser firefox] [--width 390 --height 844]
node tools/a11y/contrast.mjs   --base $B --pages $P --out OUT [--width 390 --height 844] [--still 0] [--states 1]
node tools/a11y/nontext.mjs    --base $B --pages $P --out OUT [--width 390 --height 844]
node tools/a11y/inventory.mjs  --base $B --pages $P --out OUT
node tools/a11y/keyboard.mjs   --base $B --pages $P --out OUT [--width 390] [--forced 1]
node tools/a11y/modes.mjs      --base $B --pages $P --out OUT
node tools/a11y/lighthouse.mjs --base $B --pages $P --out OUT
A11Y_BASE=$B node --test --test-concurrency=1 "tools/a11y/tests/*.test.mjs"   # a glob: Node 24 reads a bare directory as a module
```

Firefox for Playwright: `PLAYWRIGHT_BROWSERS_PATH=/goinfre/$USER/pw-browsers npx playwright install firefox`
and the same variable when running with `--browser firefox`. Java 17+ for vnu. Docker for `asqatasun/` (RGAA
rule engine, see the harness README) and `tts/` (audio description renders). Write outputs outside the repo.

- `contrast.mjs --states 1` also measures what a visitor opens: every `<details>`, menu, tab, dialog, video player,
  form error and confirmation, and the Ctrl+K command bar. Several fails on this site showed only there.
- `nontext.mjs` measures RGAA 3.3 (icons that identify a control, form field edges) on rendered pixels.
- `inventory.mjs` dumps, per page, what a person must judge (alternatives, link names, headings, languages,
  fields…). The RGAA grid of 2 December 2026 was filled from it: `sites/asap/design/reports/rgaa-audit-2026-12-02.md`.
- `A11Y_STILL_KEY` names the localStorage key of a site's pause switch (default `asap-motion`; empty = only
  `prefers-reduced-motion`).
