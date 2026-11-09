# Contract — The list (`/list/`), sections 00–06
> Written for the design-engineer BEFORE coding (claude, delegated by dlesieur, 2026-11-09). QA and the critic hold the page to it.

**Spec source:** PAGE_SPECIFICATIONS.md § The list and the shared data · DESIGN_SYSTEM.md (Wine row, Dish row, Colour drop, Spectrum band) · ASSET_PLAN.md (`spectrum`, `glass-section`) · ACCEPTANCE_CRITERIA.md B, F

## 00 Shell
As in `contracts/home.md` §00. The header is glass from the start (there is no hero render), with `aria-current="page"` on "The list". The bottom booking bar on phones appears once section 01 has scrolled past.

## 01 Intro (§4 statement band, small)
- In columns 1–7:
  - h1 **The list** (Bodoni roman, `--text-h1`);
  - the lede from the spec;
  - the muted line "Sample list · prices in euros · a wine leaves the list when its last bottle is poured."
- The `spectrum` band (`<img src="/img/spectrum.svg">`, full width inside the margins, 56–72 px tall, alt from the ledger) rests on the section's counter line.

## 02 The wines (§5 numbered index list, grouped)
1. **Groups,** each an h2: **Pale** (01–05) · **Gold and amber** (06–09) · **Copper and rosé** (10–11) · **Light red** (12–14) · **Dark** (15–18). One counter line under the last group, not one per group: groups are separated by `--spacing-3xl`.
2. **Rows:** all 18, in order, with the shared table's values exactly:
   - No.;
   - the colour drop (`--size-drop`, `--color-wine-NN`, 1 px inset ring);
   - *grape, place* in Bodoni italic (`--text-name`);
   - how it was made (`--color-text-secondary`, `--text-meta`);
   - 6 cl and 12 cl prices, tabular and right-aligned.

   Markup: a `table` with a visually hidden `caption` and `th scope="col"` headers ("No.", "Colour", "Wine", "How it was made", "6 cl", "12 cl"), or a `dl` per row. Either way, a screen reader hears the prices with their sizes.
3. **Desktop (≥ 768 px):** a single row per wine, 56–64 px tall, with `--color-border-hair` separators. Hover with a pointer: `--color-surface-raised` background and the drop scales 14 → 18 px over 160 ms; colour only under reduced motion.
4. **Phone:** line 1 has name and both prices; line 2 has the method. The drop sits on line 1. No horizontal scroll at 390 px.

## 03 Our glass, measured (§1 split)
- The drawing in columns 1–5: `glass-section.svg` **inlined** (so `currentColor` follows `--color-text-primary`), with its `role="img"` and `aria-label`.
- Text in columns 7–12: h2 **Our glass, measured.** and the body from the spec, verbatim. Every number in it equals ASSET_PLAN "Numbers the copy quotes": 206 mm, 84 mm, 63 mm, 25 mm, 37 mm, 460 ml.
- The counter line is the drawing's own base line (it uses `--color-border-counter`). No second line in this section.

## 04 What we mean by natural (§4 statement band)
h2 and body from the spec, in columns 1–8, max `--size-measure`.

## 05 The kitchen (`id="kitchen"`; §5 index list)
- h2 **The kitchen** and the lede "Small plates from 18:30 to 23:00. Sample menu."
- All 8 dishes from the shared table: *dish* (Bodoni italic) · line · price · mark as a word ("vegetarian", "vegan"; never an icon). A "—" line is omitted, not printed.
- h3 **Not drinking**, with the two sample drinks and their prices.
- The section's counter line sits under the last row.

## 06 Closing (§23 CTA band)
As Home §07: h2 "Book a table, or just come in.", the body and **Book a table**.

## Non-goals
- No filters, search or sorting: the order is the rule.
- No tasting notes, scores, ratings or pairings beyond the spec.
- No "out of stock" states: the sample list is static.
