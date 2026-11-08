# Reference — Norm Architects (https://normcph.com/)
> Captured with `bin/deos refs capture https://normcph.com/ --name norm-architects --site atelier-north` · folds in `references/norm-architects/` · census in `references/norm-architects/census.json` · analysed 2026-11-08 by claude (delegated).

| Dimension | What it does (observable) | Why it works |
|---|---|---|
| Layout | **Full-bleed photograph hero.** A thatched summerhouse sits in a meadow in late-afternoon light, with the project title and a three-line paragraph centred in the lower third (`desktop/fold-01.png`). Below, "LATEST WORK" introduces a feature image, then two- and three-up project entries with title, paragraph and meta (`contact-sheet.png`). | The image is the argument. The text sits in the grass, not on a box, and the photograph's light does the work. |
| Typography | A two-family system: **Adobe Caslon Pro** in widely tracked caps for titles ("SHORELINE STUDIO"), and **Euclid** at 500 for body text and nav (census: `euclid×180`, `adobe-caslon-pro×44`). The scale is tiny: body 11 px, largest heading 13 px (census tell `weak-scale-contrast`, 1.2×). | Tracked serif caps read as architectural lettering. But the hierarchy comes almost entirely from tracking and case, not size. |
| Colour | Warm paper `#f5f1e5` background; text `#383839` (10.4:1) and `#666666` (5.08:1 on the paper); cream `#f6f0de` text over photographs. | The warm off-white matches the oak, linen and plaster in the photos, so the page and the work share one palette. |
| Spacing | Large vertical gaps between entries; the paragraphs are short (about 4 lines on mobile). | Slow pacing, like turning pages. |
| Imagery | Material close-ups and interiors: oak, plaster, linen, lamp light, low warm sun (`mobile` folds). There are no people and no renders. | Tactile and specific. It sells *how a space feels*, which is exactly the "light as a material" message. |
| Navigation | Tracked caps wordmark left, six tracked caps items centred, search icon right. On mobile, wordmark plus search and a hamburger menu. | Quiet, symmetric chrome that disappears over the image. |
| Motion | The hero is a slider: about 30 pagination dots (`desktop/fold-01.png`). Other motion is **UNKNOWN** (static capture). | — |
| Components | Project entry: image, tracked-caps title, paragraph, and meta "COMMERCIAL \| 2026" in small tracked caps. | The meta line (type · year) is the editorial caption pattern our brief asks for (#42). |
| Atmosphere | Hushed, warm, tactile; late-afternoon. | The warm palette, low sun and absence of UI chrome. |
| Distinctiveness | Warm paper plus tracked serif caps plus material photography. It is recognisable without a logo. | — |

**Measured issues (do not copy):**
- **11 px body text** fails our readability floor and is hard to read on desktop.
- Scale contrast of 1.2× (census tell `weak-scale-contrast`) is the opposite of our brief's "large scale contrast" (#1).
- The hero is a carousel with about 30 dots, which our brief rules out ("a carousel hero").

**Take:**
- a warm paper ground that matches the materials;
- tracked serif caps for project names;
- the caption meta line (type · place · year);
- photographs of material in raking light, with text set *inside* the image's quiet area.

**Don't take:**
- the micro type scale;
- the slider hero;
- centred everything.

**Relevance to this brief:** This is the closest tonal match: northern, material, light-led. It proves the warm-paper + serif + light palette works for architecture. We push it further with a real display scale (≥ 2.5× from the token check), asymmetric spreads and one scroll-scrubbed light sequence instead of a slider.
