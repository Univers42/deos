# Reference — Death & Co (cocktail bars; URL not recorded in the notes)
> **Not captured.** Three capture attempts were spent tonight (network over a proxy): Noma (captured), Le Verre Volé (`https://www.leverrevole.fr/`, a Paris natural-wine bar: blocked by a bot-protection challenge, folder moved aside by the engine as `references/le-verre-vole.BLOCKED-…`) and Zalto (`https://www.zalto.com/`: the domain is a GoDaddy parked page, so it is not a reference; the capture was moved out of the repo).
> This analysis therefore uses **only** what DEOS's research notes recorded: `.design-engineering/research/06-premium-techniques.md` §6.2 (line 917) and §4.7 (line 780), source [B1] = Toimi, "Top 10 Best Restaurant Website Designs [2026]", marked READ there. I have not looked at the site. Every cell the notes do not cover is **UNKNOWN**.
> Role in the set: **direct competitor category** (a bar group, dark by design).

| Dimension | What it does (observable) | Why it works |
|---|---|---|
| Layout | UNKNOWN | — |
| Typography | UNKNOWN | — |
| Colour | Research/06 §4.7 lists Death & Co among bars that use a **dark** theme [B1]; §6.2: "a distinct palette per location on a shared system". | A system with one variable (the location's colour) gives each bar its own identity without a new design. |
| Spacing | UNKNOWN | — |
| Imagery | "Ingredient-first cocktail menus with **no photography**" (§6.2) [B1]; "words can be the imagery" (`craft/brand-languages.md` row 1). | The menu itself is the content; there is nothing to fake. |
| Navigation | UNKNOWN | — |
| Motion | UNKNOWN | — |
| Components | The menu is set as ingredient lists (from the same note). | Ingredient lines are scannable and specific. |
| Atmosphere | Night, bar (from the dark-theme note). | — |
| Distinctiveness | The menu written as ingredients, no photos; a per-location palette. | Both choices come from the product, not from a template. |

**Take:**
- the list as the primary content, set as text, specific line by line (for VERRE: grape · place · how it was made · pour sizes · price);
- one variable that changes on a shared system: for VERRE it is the **wine colour**, which changes per wine on the list, not per location.

**Don't take:** nothing observed beyond the notes, so nothing to reject on evidence. The general dark-bar risks (gold, glow everywhere) are in `knowledge/foundations/color-and-light.md` and are handled in ART_DIRECTION.md.

**Relevance to this brief:** it supports the decision that VERRE's list is HTML text, ordered and specific (#7, #36), and that a dark theme is the category's own grammar for a bar (#124). It also says the imagery can be honest without photographs of drinks people would order.
