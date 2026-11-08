# Reference — Kinfolk (https://www.kinfolk.com/)
> Captured with `bin/deos refs capture https://www.kinfolk.com/ --name kinfolk --site atelier-north` · folds in `references/kinfolk/` · census in `references/kinfolk/census.json` · analysed 2026-11-08 by claude (delegated).

| Dimension | What it does (observable) | Why it works |
|---|---|---|
| Layout | A magazine cover as hero: centred serif caps "ISSUE 61 / THE PLAY ISSUE", the cover image centred, and "Buy \| Read" below (`desktop/fold-01.png`). Next comes a full-bleed editorial photograph with a serif caption in the lower left ("The Flow State…"). Then "Inside Issue Sixty-One" as a horizontal row of article cards with "View All" (`contact-sheet.png`). | It alternates rhythm: framed object, full bleed, then a row. The page pacing works like a printed issue. |
| Typography | Four custom families: kinfolk-sans (body), and kinfolk-serif-deck, -text and -display (census). All at weight 400. Sizes run 13 to 60 px (4.6×); body 15 px. Headlines are serif, mixing caps and sentence case ("A HELTER-SKELTER WORLD / The artist Carsten Höller wants to play." on mobile). | A deck/text/display serif trio gives true editorial hierarchy at every size, with no bold needed. |
| Colour | Black `#000` on white; a sage-grey band `#dbded5` (15.4:1 with black); a black subscription bar. | Neutral grounds let each issue's photography set the colour. |
| Spacing | Wide margins around the cover object; the article row is dense by comparison. | The contrast between sparse feature and dense index tells the reader what to linger on. |
| Imagery | Styled studio photography with strong colour (an orange cover, interiors with saturated paint). | Art-directed shoots, each with its own palette: the opposite of stock. |
| Navigation | Wordmark left, a two-line menu icon right. A persistent black bar at the bottom ("Discover unlimited access… Subscribe Now / Login"). | Minimal top chrome. The subscription bar is the conversion path. |
| Motion | **UNKNOWN** (static capture). The article row is horizontally scrollable, judging by the cropped last card. | — |
| Components | Article card: image, then "Arts & Culture, Issue 61" kicker, then a caps title, then a sentence deck. | A kicker + title + deck structure is the magazine caption system. |
| Atmosphere | Curated, literate, collected. | Serif voice, issue framing and photographer-led images. |
| Distinctiveness | Treating the homepage *as an issue* (cover, contents, features). | The structure itself is the brand. |

**Measured issues (do not copy):**
- Census tell `pure-black-text`: `#000` on white everywhere, which is harsher than a tinted ink.
- The sticky bottom subscription bar is persistent chrome over content on mobile.
- The census flags `repetitive-grid` on the article row.

**Take:**
- a serif display/text pairing with real scale (4.6×);
- the kicker + title + deck caption system;
- alternating framed and full-bleed rhythm;
- "contents"-style indexing of projects.

**Don't take:**
- pure black ink;
- persistent bottom bars;
- saturated studio palettes (our light is natural).

**Relevance to this brief:** It answers *"editorial: a magazine-grade serif display"* (#42) and gives the pacing model for the portfolio: feature, full-bleed, then index. The issue framing suggests presenting projects like features with place, year and material in the deck line.
