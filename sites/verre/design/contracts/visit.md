# Contract — Visit (`/visit/`), sections 00–05
> Written for the design-engineer BEFORE coding (claude, delegated by dlesieur, 2026-11-09). QA and the critic hold the page to it.

**Spec source:** PAGE_SPECIFICATIONS.md § Visit · USER_FLOWS.md flow 2 (and its failure paths) · DESIGN_SYSTEM.md (Field, Button, Placeholder mark) · ACCEPTANCE_CRITERIA.md D, E, F

## 00 Shell
As in `contracts/home.md` §00, with `aria-current="page"` on "Visit". There is **no bottom booking bar** on this page, because the form is the page.

## 01 Intro
- h1 **Visit** and the lede "Walk in for the counter, or book a table for two to six." in columns 1–7.
- A **Book a table** text link jumps to `#book`, for phones, where the form is below the fold.

## 02 Hours and address (§25 visit / location)
1. **Composition:**
   - Desktop: the `dl` in columns 1–6, resting on the counter line, and `window-tall` in columns 8–12 (2:3, `loading="lazy"`) with its caption "Render — look for the silvered letters on the window".
   - Phone: the image first, then the `dl`.
2. **Content, verbatim:**
   - **Open** Tuesday to Saturday, 18:00–00:30;
   - **Kitchen** 18:30–23:00;
   - **Closed** Sunday and Monday;
   - **Address**, **Phone** and **Getting here** as visible `mark.placeholder` elements, exactly as specified;
   - **Email** `bonsoir@verre.example` as a `mailto:` link.

   The muted note: "Sample hours."
3. **No map** (there is no address yet), and no embed of any kind.

## 03 Book a table (`id="book"`; §24 contact form)
1. **Fields, in order:**
   - **Date***: `type=date`, `min` = today in Europe/Paris, set by script;
   - **Time***: a `select` from 18:00 to 21:30 in half hours;
   - **Party***: a `select` of 2–6, with the help line containing the group-bookings placeholder;
   - **Name***: `autocomplete=name`;
   - **Email***: `type=email`, `autocomplete=email`;
   - **Phone**: optional, `type=tel`, `autocomplete=tel`;
   - **Note**: optional, a 3-row `textarea`, with the help line "Allergies, a birthday, a high chair.".

   "*" is explained in text above the form ("Fields marked * are required."). Each field has a `label` above it and help text linked by `aria-describedby`.
2. **Button:** **Request the table** (primary). Under it, the line "Demonstration site: nothing is sent."
3. **Layout:**
   - The form sits in columns 1–7 on `--color-surface-page`. The fields use the Field component (`--color-surface-raised` fill, `--color-border-control` outline, `--radius-hair`) at `--size-tap` minimum height.
   - Desktop pairs Date and Time, and Name and Email, two per row. Phones show one field per row.
4. **No `action`, no network request.** `ui/book.js` handles `submit` with `preventDefault`.

## 04 States
- **Invalid:**
  - on submit, every invalid field gets `aria-invalid="true"` and its message under it in `--color-signal-error`, prefixed "Error:" (the texts are in the spec);
  - focus moves to the first invalid field;
  - a Sunday or Monday date gives "Error: we are closed on Sundays and Mondays. Choose Tuesday to Saturday.";
  - messages clear as soon as the field becomes valid (on `change`/`blur`, never while typing the first character).
- **Loading:** the button reads "Sending…" with `aria-busy="true"` and ignores further clicks for ≤ 600 ms.
- **Success:** the form is replaced, in place, by a block with `tabindex="-1"` that takes focus. It holds the spec's text with the name filled in (as text, never as HTML).
- **Disabled:** none. The button is never disabled before submit (validation explains instead).

## 05 Good to know (§5 index list, 3 rows)
- h2 **Good to know** and the three rows from the spec, including the group-bookings placeholder.
- The section's counter line sits under the last row.

## Non-goals
- No real booking, no availability lookup, no email sending, no CAPTCHA, no third-party widget.
- No address map until the client supplies an address.
