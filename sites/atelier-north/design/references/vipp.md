# Reference — Vipp (https://vipp.com/)
> Captured with `bin/deos refs capture https://vipp.com/ --name vipp --site atelier-north`. The Cookiebot dialog and underlay were hidden, not clicked. On mobile the `load` event never fired and capture continued from DOM ready (`manifest.json`, `loadTimedOut`). Folds are in `references/vipp/` and the census in `census.json`. Analysed 2026-11-08 by claude (delegated).

| Dimension | What it does (observable) | Why it works |
|---|---|---|
| Layout | **Full-bleed interior photograph with a centred serif statement**: a tracked caps kicker "THE SWIVEL TABLE", then "Not a table that moves. A table that makes room for movement", then a "› Discover the Swivel table" text link (`mobile/fold-01.png`). Next a headline left-aligned on warm paper ("A trio of tables shaped by one design language") over three images with captions. Then a **split full-bleed pair** of exterior and interior with italic serif titles over the images (`desktop/fold-03.png`). | Copy written as a thought ("not X, but Y") gives the product a point of view. Full-bleed alternates with a framed trio for rhythm. |
| Typography | A custom grotesque (`vippneue`) for UI and body, and **IvyPresto Headline/Text** (a high-contrast serif) for display, including italic titles over images. The census lists 42 px display uses. The `weak-scale-contrast` tell (18 px heading) was a **false positive** of the engine: the large display lines are not heading elements, and the check only read headings. It was fixed on 2026-11-08: the check now measures the largest rendered text (fixture `scale-display`). | A high-contrast serif against a neutral grotesque gives editorial luxury without ornament. |
| Colour | Warm paper `#f4f3ec` bands, a near-black `#222325`, a rust `#804a2e` accent band, and stone `#bab2a8`. | The palette is drawn from the materials in the photographs: oak, leather, plaster, stone. |
| Spacing | Images run edge to edge in the split pair. The trio has narrow gutters and small captions. | The tight, product-catalogue gutters contrast with the open full-bleed scenes. |
| Imagery | Interiors in **raking natural light**: a herringbone floor, panelled walls, a window light, curtains backlit by sun (`mobile` folds 1 and 3). | The light falls across real materials, which is what our "light as a material" claim must look like. |
| Navigation | Wordmark left; search, bag and menu icons right. Desktop has a single row of small links. | Commerce chrome kept minimal. |
| Motion | **UNKNOWN** (static capture). | — |
| Components | Text link with a chevron ("› Discover…"); captions under images; italic serif titles set *on* the photograph. | Text links instead of pill buttons keep the editorial register. |
| Atmosphere | Warm, domestic, crafted, slow. | Natural light, warm paper and serif voice. |
| Distinctiveness | The italic high-contrast serif set directly on raking-light interiors. | — |

**Measured issues (do not copy):**
- The `load` event never completed on mobile within 30 s over our network (`loadTimedOut`): something on the page keeps a request pending.
- A consent modal blocks every fold until it is dismissed.
- Italic serif text set on busy photograph areas, such as "Vipp Swivel chair. Mallorca Edition" over curtains (`mobile/fold-03.png`), has uncertain contrast. It was **not measured**, because the text sits on an image.

**Take:**
- the high-contrast serif display over a calm grotesque;
- **the "not X — Y" statement voice** for one line, not as a formula;
- full-bleed raking-light interiors;
- the warm paper `#f4f3ec`-like ground;
- the split exterior/interior pair (outside and inside of the same building).

**Don't take:**
- italic display over busy image areas without a scrim or quiet zone;
- the product-catalogue trio of equal cards.

**Relevance to this brief:** This is the closest typographic match for *"magazine-grade serif display"* (#42), and its imagery shows the light we must render in Blender: low sun through a window across oak and plaster. The exterior/interior split is a ready spread pattern for project pages.
