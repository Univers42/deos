# verre — Brand direction
> Owner: creative-director (played by claude, delegated by dlesieur, 2026-11-09) · Must be approved before design-system work.
> **Inputs:** `PROJECT_BRIEF.md`, `USER_PERSONAS.md`, discovery (31 assumed answers, approved), and five reference analyses in `references/`:
> - `noma.md`: captured;
> - `death-and-co.md`, `dishoom.md`, `mercury.md`, `aesop.md`: from DEOS research notes only, labelled as such.
>
> Capture attempts tonight, three in total, over a slow proxied link:
> - Noma: captured;
> - Le Verre Volé: bot-walled;
> - zalto.com: a parked domain, not a reference.
>
> **Demonstration brand.** VERRE, its shop, its list and its prices are fictional. Nothing here may be presented as a real bar's facts.

## Personality (traits with what they mean *here*)
| Trait | Means here | Shows up as | Never becomes |
|---|---|---|---|
| **Warm with people** | The person behind the counter at 23:00 who pours you a taste before you choose (#41). | "We pour you a taste before you choose." Plain second person. The counter kept for walk-ins. | Chummy ("Can't wait to see ya!!"), emoji, exclamation marks. |
| **Exact with measures** | Pours, glass sizes, light and colours are numbers, and the numbers are true of the model (lead's rule). | "A 12 cl glass fills our bowl 37 mm deep." Tabular prices. Every render captioned with its conditions. | Spec-sheet coldness, or invented precision. Unknowns stay `[PLACEHOLDER: …]`. |
| **Clear** | Glass, and honesty about what is in it: grape, place, how it was made, and what "natural" means here (#36). | A full list in text, a one-paragraph definition of natural wine, a visible "sample" label, a demo disclosure. | Mystique: "curated", "artisanal", "soulful wines". |
| **Unhurried, nocturnal** | Open in the evening only; the site moves at the pace of a second glass (#142). | Short pages, slow scroll, one moving moment, the hours always visible. | Sleepy UI, or a loading screen before the bar appears. |

## Positioning & differentiation
- **Category row** (`craft/brand-languages.md`): 1, Restaurant / fine dining, adapted to a wine bar with a kitchen. **Tension:** *clear but warm*.
- **Brand fact** (assumed answers #1 and #6, approved): a former glazier's and mirror-maker's shop. The silvered lettering stays on the window; the glazier's oak cutting table, topped with float glass, is the counter. Everything is poured by the glass, listed from pale to dark.
- **Against the references** (observed or noted, never invented):
  - **Noma** (captured): restraint, tinted ink, booking first, one live flourish (the weather).
    - **We keep:** booking first, and one true live flourish: open or closed tonight.
    - **We differ:** night instead of day, and a list instead of a shop.
  - **Death & Co** (notes): dark bar grammar, menus where the words are the imagery.
    - **We keep:** the list as the main content, set in text.
    - **We differ:** our one variable is the wine colour, computed per wine.
  - **Dishoom** (notes): the building's past as the story.
    - **We keep:** the glazier's shop as the Story page.
    - **We differ:** renders of glass and light instead of illustrated characters.
  - **Mercury and Aesop** (notes, outside the industry): dark done with discipline (ivory text, one accent with one job), and a system derived from the product's vessel.
    - **We keep:** the house glass's measured profile and pour lines as a drawing and as the rhythm of the menu.
- **Industry conventions:**
  - **Respected:** menu, hours, address and booking within one click (`craft/brand-languages.md`, restaurant row "Conversion"); the menu as HTML.
  - **Broken:** stock food photography and the dish hero; we show glass and light, honestly rendered, and the kitchen in words. Also the PDF menu, the chalkboard look, and the "natural wine = hand-drawn labels" cliché.
- **One-line positioning** ([recommendation], demo copy): *A wine bar in an old glazier's shop, where everything is poured by the glass, from pale to dark.*

## Voice (do / don't, with example lines)
Three words: **warm, exact, unhurried.**

| Do | Example (demo copy) | Don't | Counter-example |
|---|---|---|---|
| Say what is in the glass | "Grenache gris, Roussillon. Four weeks on the skins." | Taste-note poetry | "A symphony of stone fruit dancing on the palate." |
| Give the measure | "A 6 cl taste or a 12 cl glass." | Vague portions | "Generous pours." |
| Be plain about the house rules | "The counter is kept for walk-ins. Tables can be booked." | Corporate passive | "Reservations are subject to availability." |
| Admit what is unknown or fictional | "[PLACEHOLDER: street address, Marseille]" · "This list is a sample." | Invent reputation | "Marseille's favourite wine bar", star ratings, press quotes |
| Use "we" and "you", sparingly | "We pour you a taste before you choose." | "Our valued guests" | — |

- **Headings:** sentence case, short, no exclamation marks, no puns beyond the one the name already makes.
- **The italic** in display type marks names (grapes, places, dishes), never emphasis.

## Vocabulary (use / never use)
- **Use:**
  - glass, by the glass, pour, taste (6 cl), glass (12 cl), carafe only if real;
  - pale, gold, amber, copper, light red, dark;
  - skins, whole bunches, pressed, barrel, tank;
  - grower, place names, the counter, the list, tonight, walk in, book.
- **French, only for the real name of the thing:** *verre*, *au verre*, *vitrerie*, *miroiterie*, *panisse*.
- **Never use:**
  - luxury, premium, curated, artisanal, handcrafted, bespoke, elevate, experience (as a noun for an evening);
  - unforgettable, vibrant, cosy, hidden gem, "funky" (for wine), "juice" as a cute word;
  - "Marseille's best" or any superlative;
  - rating language.
- **Numbers:** numerals with units ("12 cl", "37 mm", "18:00–00:30", "1 850 K"). Each one is either from `assets/facts.json` (computed from the model) or a labelled sample (prices, hours).

## Existing assets to respect (logo, colours, type)
- **None.** A new demonstration brand, with no logo, palette or type to inherit.
- **Wordmark** ([recommendation]): set in type. "VERRE" in Bodoni Moda 500 capitals, tracked +32%, echoing the silvered shop-window lettering in the window render. No symbol.
- **Imagery** ([confirmed], the brief): generated by maths. Blender 5.2.2 scenes in `assets/blender/verre.py`, plus computed graphics in `assets/generative/`. Every render is captioned "Render — …", and the footer says the bar and its images are fictional and generated.
