# Reference — Henning Larsen (https://henninglarsen.com/)
> Captured with `bin/deos refs capture https://henninglarsen.com/ --name henning-larsen --site atelier-north`. The Cookiebot dialog and underlay were hidden, not clicked (see the capture log). Folds are in `references/henning-larsen/` and the census in `census.json`. Analysed 2026-11-08 by claude (delegated).

| Dimension | What it does (observable) | Why it works |
|---|---|---|
| Layout | **The hero is a full-bleed aerial at dusk**: a pink and violet sky over a waterfront with lit windows. The caption sits lower left: a "⊕ United States" mono kicker over "MISSION ROCK AND VISA BUILDING", with a progress bar (`mobile/fold-01.png`). Next comes the statement "It begins with curiosity." with a paragraph in two columns on desktop. Then a mixed-size mosaic of projects and news, with large single features interleaved with small pairs (`contact-sheet.png`). | Dusk light makes the building glow, so the time of day is the emotion. The mosaic varies scale, so it doesn't read as a uniform grid. |
| Typography | Circular XX for text (weight 450) and **Circular XX Mono** for metadata such as place and date (census: `circularxxmonoweb-regular×43`). Sizes run 13 to 40 px; the largest heading is 2.0× body (census tell `weak-scale-contrast`). | The monospace metadata gives a technical, archival voice to place and date: a caption system. |
| Colour | Near-black `#0a0a0a` on white, with a warm grey `#7a6f67` for metadata. The photography carries the dusk colour. | Warm-grey meta keeps a soft hierarchy without cold greys. |
| Spacing | Wide gutters in the mosaic. The statement band has generous space above and below (`mobile/fold-01.png`). | Calm pacing between dense image clusters. |
| Imagery | Aerials and eye-level exteriors at **blue hour and dusk**, plus material close-ups (an interior wall, a book on a chair) and a misty fjord render (Faroe Islands, `mobile` fold 3). | Time-of-day photography is the brand signature, which is exactly our differentiator in the brief. |
| Navigation | Wordmark with a long hairline rule to the right, then search and menu icons (`mobile/fold-01.png`). | The hairline rule extends the logo into a structural line, like an architectural drawing. |
| Motion | The hero is a slider with a progress bar (census: `swiper-carousel`). Other motion is **UNKNOWN** (static capture). | — |
| Components | Card = image, then a mono kicker ("News 16.02.26" / "⊕ Sweden"), then a title. | The kicker and title pair is a caption with place and date. |
| Atmosphere | Optimistic, civic, luminous. | The dusk palette and lit interiors. |
| Distinctiveness | The wordmark's extended hairline, mono place/date captions and dusk aerials. | — |

**Measured issues (do not copy):**
- The hero is a Swiper carousel (the census `repetitive-grid` points at `swiper-wrapper`); the brief forbids a carousel hero.
- Heading scale contrast is only 2.0×.
- The consent dialog covered every fold before it was hidden, so a real visitor sees the site behind a modal.

**Take:**
- **dusk as the hero moment** (lit windows against a cooling sky): our pavilion sequence ends there;
- mono metadata for place, year and material;
- the logo's hairline extending into a structural rule;
- a mosaic with mixed feature sizes.

**Don't take:**
- the slider;
- the flat 2× heading scale;
- the saturated pink CGI-like sky (the brief says "no glossy CGI skies").

**Relevance to this brief:** It confirms that time-of-day light is a strong signature for architecture. North's version must be quieter, with a natural northern dusk (amber sun to blue hour) rather than a magenta sky, and scroll-scrubbed rather than a slider.
