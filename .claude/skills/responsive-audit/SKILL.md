---
name: responsive-audit
description: Test a site at all important viewports (1440, 1280, 768, 390, 375 plus in-between widths) in a real browser — overflow, clipping, tap targets, sticky obstruction, mobile navigation, forms, keyboard focus, reduced motion. Use before review rounds and before shipping.
argument-hint: <site>
---

# /responsive-audit $ARGUMENTS

Delegate to the **qa-engineer**:
1. Run `bin/deos verify <site>` and read the BLOCKER and MAJOR findings with their viewports.
2. Inspect the mobile and tablet folds yourself (Read the PNGs). Look for composition that was merely shrunk rather than recomposed, cramped headlines and broken image crops.
3. Use Playwright MCP to resize between the breakpoints (600, 900, 1100, 1680), open the mobile menu with the keyboard, and walk the primary journey.
4. Write `design/reports/qa-<runId>.md`: each defect with steps, expected/actual and evidence. SKIP is never PASS.
