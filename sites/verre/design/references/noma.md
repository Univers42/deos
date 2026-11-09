# Reference — Noma (https://noma.dk/)
> Captured with `bin/deos refs capture https://noma.dk/ --name noma --site verre` (2026-11-09, 01:41) · folds in `references/noma/` · census in `references/noma/census.json` · analysed by claude as creative-director (delegated by dlesieur).
> Role in the set: **category reference** (a restaurant, the matrix row's own example in research/06 [B1]). Not a natural-wine bar.
> The capture hid a consent banner (`#cmplz-cookiebanner-1-optin`, not clicked). The console showed Klaviyo CORS errors on the live site.

| Dimension | What it does (observable) | Why it works |
|---|---|---|
| Layout | Desktop fold 1 (`desktop/fold-01.png`): a three-column composition: wordmark top-left with "Copenhagen, Denmark" and a weather glyph "6°C" pinned bottom-left; a tall portrait still life (asparagus, artichokes) in the centre column, faded; the navigation as a column of large serif links on the right ("Reservations", "Shop Flavors", "Noma Kaffe" …). Fold 2: two full-width photographs side by side, each with a two-line serif deck and an underlined link. Fold 3: image left (cols 1–6), a long letter right ("Friends, …"), text starting near column 8. | The page reads like a printed programme: one idea per fold, image and words side by side, never a card grid. |
| Typography | Census: three families, Roobert (sans, 32 uses), Reckless and Reckless Neue (serif, 52 uses together). Sizes 12–72 px (body 16, max display 72), weights almost all 400 (79 of 84). Decks and links in the serif at about 30 px. | A single serif at one weight carries the voice; hierarchy comes from size and spacing, not bold. The scale contrast is modest (72 ÷ 16 = 4.5×). |
| Colour | Text `#29382b` (62 uses) and `#0c251b`, a green-black ink, never `#000` for body. Backgrounds: white, an off-white page (seen in the folds), a moss `#465443` band. No shadows (census `shadows: []`), one 1 px radius. | The ink is tinted toward the kitchen's greens; the photographs carry all the saturated colour. |
| Spacing | Generous outer margin (about 40 px), 16/20/40/60 px steps dominate the census. Large empty areas beside the letter. | Space signals unhurried confidence; the letter column is narrow enough to read. |
| Imagery | Art-directed still lifes and product shots in warm, low, directional light: a bottle of "Mushroom Garum" on linen and wood, a coffee box in raking sun (`desktop/fold-02.png`); the mobile hero is a full-bleed overhead still life of forest material (`mobile/fold-01.png`). | Every image is the restaurant's own world; nothing is stock. The light is warm and from one side. |
| Navigation | Desktop shows the full nav column in the first fold, with "Reservations" first and darker than the rest; "EN / DA" and a close glyph top-right. Mobile: wordmark and a hamburger over the hero, then "Book a table →" as an outlined button over the image. | The booking is the first link on both viewports. |
| Motion | **UNKNOWN** (static capture). A repeated "Unlock reservations!" floating panel appears bottom-right in every fold. | — |
| Components | Underlined text links ("Shop Noma Projects"), one outlined button ("Book a table"), a newsletter band with a dark "Subscribe" button. | Few component types; links look like links. |
| Atmosphere | Calm, literate, of a place. | Restraint, tinted ink, warm still lifes, a weather readout. |
| Distinctiveness | The **live weather in the corner** ("Copenhagen, Denmark · 6°C"): one small, true, live fact that says *we are a place, today*. | One flourish, drawn from the brand, not from a component library. |

**Measured issues (do not copy):**
- A floating "Unlock reservations!" panel repeats over content in every fold, covering text on mobile.
- Third-party tracking errors in the console (Klaviyo CORS).
- The first desktop fold shows the menu open with a faded image: the hero picture loses to the navigation.

**Take:**
- one true, live flourish drawn from the place: for VERRE, **"open tonight / closed tonight"** computed from the hours, in the header;
- tinted ink instead of pure black or white;
- serif decks at one weight, hierarchy by size;
- the booking link first in the navigation.

**Don't take:**
- the light, daytime paper palette (VERRE is a night room);
- floating promotional panels;
- product shop sections (VERRE sells glasses in the room, not goods online).

**Relevance to this brief:** it is the category's model of restraint plus one true flourish, which answers brief #58 (restrained with one expressive moment) and #97 (hours and booking in the first screen). Its imagery is real photography; VERRE's equivalent has to be renders of glass and light, labelled as such.
