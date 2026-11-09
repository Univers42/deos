# riser — Brand direction
> Owner: creative-director (played by claude, delegated by dlesieur, 2026-11-09) · Must be approved before design-system work.
> Inputs: `PROJECT_BRIEF.md`, `USER_PERSONAS.md`, discovery answers, and three reference analyses in `references/`: fellow (direct competitor, premium coffee gear), teenage-engineering (hardware outside the category), vipp (design objects outside the category; existing capture reused, see the file).
> **Demonstration brand.** Riser, its product and its maker are fictional ([confirmed] in the brief). The object is real only as a 3D model: every dimension and volume on the site is measured from `design/assets/blender/riser.py` and written to `public/models/riser.model.json`.

## Personality (traits with what they mean *here*)
| Trait | Means here | Shows up as | Never becomes |
|---|---|---|---|
| **Measured** | Every claim is a number you can check against the object. | Millimetres and millilitres to one decimal, in a mono face; dimension lines drawn on the live model. | Spec-sheet coldness or invented precision. Unknown facts stay `[PLACEHOLDER: …]`. |
| **Transparent** | Nothing hidden: the glass shows the brew, the page shows the parts, the footer says it is a demo. | The model can be turned and taken apart; the parts list names materials; the disclosure is on every page. | A confessional tone or apology. |
| **Tactile** | The materials are the pleasure: cold steel, clear glass, oiled wood, soft silicone. | Large, studio-lit renders and a live model where the materials read; material names in captions. | Food-porn coffee shots, steam clichés, latte art. |
| **Dry** | A quiet engineer who cooks: plain sentences, a little wit, never a joke at the reader's expense. | Short declaratives; one understated line per page. | Exclamation marks, puns on "rise" in every heading, hype. |

## Positioning & differentiation
- **Category row** (`craft/brand-languages.md`): 15, e-commerce / DTC product, with traits of 12 (a configurable object shown in a studio). **Tension:** *measured but tactile*.
- **Brand fact:** the upper chamber is borosilicate glass, so the brew is visible, and the four lines printed on it sit where 50, 100, 150 and 200 ml really are (80.7, 91.0, 101.2 and 111.5 mm above the base; `riser.model.json`).
- **Against the references** (observed in the captures, not claimed):
  - **Fellow** (`references/fellow.md`): excellent product photographs inside a store template: promo bar, carousels, pill buttons, a "Get 10% off" modal over every fold from the third. Riser has one object, so the page *is* the object: no carousel, no promo, no modal.
  - **teenage engineering** (`references/teenage-engineering.md`): one object under one light, with a dry voice. Riser takes the single-object staging and the product's own accent colour, and refuses the black spotlight and the pale-grey-and-orange technical look (an imitation risk).
  - **Vipp** (`references/vipp.md`): sells an object by what it does ("Not a table that moves…"). Riser's equivalent statement is "you can see into it", said once, in the hero.
  - **The category default** ([assumption], brief): opaque eight-sided aluminium pots shown as a packshot plus a lifestyle photo. Riser shows the inside.
- **One-line positioning** ([recommendation], demo copy): *A stovetop brewer you can see into, shown as the object it is.*

## Voice (do / don't, with example lines)
| Do | Example (demo copy) | Don't | Counter-example |
|---|---|---|---|
| State what it is, then what you can do with it | "A stovetop brewer you can see into." | Sell with adjectives | "The ultimate premium brewing experience." |
| Give the number, with its unit | "180.0 ml to the valve." | Round up, or use cup counts nobody measured | "Makes 6 perfect cups!" |
| Explain the mechanism in one sentence | "Steam in the boiler pushes the water up through the coffee and out of the column." | Mystify | "Our proprietary brewing technology." |
| Say what is unknown | "[PLACEHOLDER: price; owner: client]" | Invent | "Only €89 — limited stock!" |
| Address the reader as "you"; "we" only for the maker's choices | "We used glass so you can stop guessing." | Corporate third person | "Riser is committed to excellence." |

**Headline register:** sentence case, a full stop, ≤ 8 words. The word "rise" may appear in at most one heading per page (the signature chapter); everywhere else, say what happens ("The coffee climbs the column").

## Vocabulary (use / never use)
- **Use:**
  - the part names: boiler, valve, funnel basket, seal, filter plate, collar, glass chamber, column, rim, spout, lid, knob, handle;
  - the material names: stainless steel, borosilicate glass, silicone, brass, walnut, ash;
  - verbs of the brew: fill, level, screw, heat, climb, pour; and "measured", "drawn", "turn", "take apart";
  - numbers with units: mm, ml, °.
- **Never use:**
  - premium, luxury, ultimate, perfect, artisanal, handcrafted (unless sourced), revolutionary, innovative, game-changing, elevate, seamless;
  - barista-quality, café-quality, "espresso" (a stovetop brewer does not make espresso), "cups" as a capacity unit;
  - invented ratings, reviews, awards, press, sales counts, "bestseller", "limited";
  - health or safety claims not supplied by the client ("BPA-free", "dishwasher safe", "induction ready") until sourced: they become `[PLACEHOLDER: …]`.

## Existing assets to respect (logo, colours, type)
- **None.** A new demonstration brand ([confirmed]: built from scratch).
- **Wordmark** ([recommendation]): "RISER" set in Schibsted Grotesk 800, caps, tracking +14%, no symbol.
- **The product's own colours are the brand's colours** ([recommendation]): the cobalt silicone seal is the only accent; steel, glass and wood stay true to their renders.
- **Imagery** ([confirmed]): generated locally in Blender 5.2.2 from `design/assets/blender/riser.py`, licence-clean. Renders are captioned as renders, never as photographs.
