# Reference — Snøhetta (https://www.snohetta.com/)
> Captured with `bin/deos refs capture https://www.snohetta.com/ --name snohetta --site atelier-north` · folds in `references/snohetta/` · census in `references/snohetta/census.json` · analysed 2026-11-08 by claude (delegated).

| Dimension | What it does (observable) | Why it works |
|---|---|---|
| Layout | It opens with a one-sentence positioning statement, left-aligned and set large (`desktop/fold-01.png`). Below it is a horizontal **collage of photographs at mixed sizes and heights**, not a uniform row. Then come the disciplines as a large text list with hairline rules, a news strip and a tabular events list (title · location · date) (`mobile/fold-02.png`, `fold-03.png`). | The statement says what they are before any image does. The mixed-scale collage reads as a curated body of work, not as an index. |
| Typography | **One family (Dovre) at one weight (300)** throughout (census: `dovre×140`, `300×140`). Body text is large (22 px). Sizes run 16 to 60 px, ratio 2.7. | Hierarchy comes from size and space alone; there is no bold. One light grotesque at reading size feels calm and confident. |
| Colour | It is almost achromatic: `#000` text and greys `#757575` and `#949494` on white. Colour comes only from the photographs. | The work carries the colour, and the interface stays out of the way. |
| Spacing | Generous: the statement band takes about 25% of the first fold, and the disciplines list has about 35 px rows on mobile. | The pacing is slow and the density low, which signals a practice that doesn't need to shout. |
| Imagery | Built work in situ: dusk exteriors, landscape, a site model under warm light (`mobile/fold-03.png`). Each image is cropped differently. | Real places at real times of day. The varied crops avoid the template look. |
| Navigation | Wordmark left, "Menu" text button centre, a mark icon right. The menu is the primary nav, with no visible link row. | Minimal chrome keeps the statement and images first. The text label "Menu" is clearer than a lone icon. |
| Motion | **UNKNOWN**: the capture was static (no `--motion` run). The news strip has prev/next arrows, so it is a carousel. | — |
| Components | Text-list rows with hairline dividers; arrow links ("All articles →"); an events table; a floating data-saver notice. | Tables and lists treat content as information, not cards. |
| Atmosphere | Intellectual, open, unhurried. | It comes from the restraint of one weight, white space and real photographs. |
| Distinctiveness | The single light weight at large size, and the asymmetric photo collage under a sentence. | Neither is a default: most studio sites lead with a full-bleed carousel. |

**Measured issues (do not copy):**
- `#949494` on white is **3.03:1**, below WCAG AA 4.5:1 for body text (computed with `lib/color.ts`).
- The news strip is a carousel, which the brief forbids for the hero and which we should avoid here too.
- The census flags `repetitive-grid` (identical news items).

**Take:**
- a sentence-first hero, where the claim comes before the imagery;
- one serif or grotesque family carrying the hierarchy through size;
- disciplines and events as typographic lists with hairlines rather than cards;
- photographs cropped at mixed scales.

**Don't take:**
- sub-AA grey text;
- carousels;
- the floating notice that covers content.

**Relevance to this brief:** Strong for *"editorial, light does the work"* and *"never a white grid of identical thumbnails"*. The mixed-scale collage directly answers "asymmetric spreads" (#42). Our display face must be a serif (#42), so we take the *one-family discipline*, not Dovre itself.
