---
name: design-research
description: Research the business, industry, competitors and visual references for a site — capture reference sites at real viewports, analyse each on 10 dimensions, extract principles (never copy). Use after discovery stages 1–3 and before creative direction.
argument-hint: <site>
---

# /design-research $ARGUMENTS

Gate: !`bin/deos gate $ARGUMENTS direction 2>&1 | head -12 || true`

Delegate to the **creative-director**. It must do the following:
1. Collect 3–6 references:
   - those the human named in discovery (questions 53–56);
   - at least one direct competitor;
   - at least one excellent site from OUTSIDE the industry.
2. Capture each with `bin/deos refs capture <url> --name <slug> --site <site>`, then LOOK at the folds (Read the PNGs). The `census.json` written alongside gives each reference's measured type scale, palette and template tells.
3. Write `design/references/<slug>.md` from `.design-engineering/templates/reference-analysis.md`. Cover the 10 dimensions, then *take / don't take / relevance*.
4. Summarise the industry conventions worth respecting and the ones worth breaking, and record them in BRAND_DIRECTION.md (draft).

Only capture public pages, passively. No crawling beyond the URLs given.
