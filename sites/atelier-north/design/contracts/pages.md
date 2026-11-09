# Contract — Work index, Project template, Contact, 404
> Written by the design-engineer (claude, delegated) BEFORE coding.

**Spec source:** PAGE_SPECIFICATIONS.md § Work index, § Project (template), § Contact · SITEMAP.md · DESIGN_SYSTEM.md

## Work index (`/work/`)
1. A small typographic intro: h1 "Work" plus one sentence.
2. Project rows (`ol`), each a single link: a portrait thumbnail (desktop: 3 columns; mobile: above the text), the name in display h2, then place · year · programme · the hour in mono. Rows are separated by 1 px rules. **Not** a grid of equal cards: rows are full-width lists.
3. The closing band, as on home.

## Project (`/work/[slug]/`), generated statically for the three slugs
1. **Hero:** #6 framed image with the h1 (project name), the thesis line and the caption.
2. **Facts:** a `dl` in a 2-column grid with mono `dt` (Place · Year · Programme · Materials · Dimensions) and body `dd`. Values come from `src/content/projects.ts`, as in PAGE_SPECIFICATIONS.
3. **Text:** two paragraphs, measure ≤ 68ch, offset to columns 5–11.
4. **Light note:** a split. The SVG noon section is computed from the project's latitude, with a one-line consequence (the copy from the spec, values pinned by `src/lib/sun.test.ts`).
5. **Second image:** a full-width figure in the mat, with a caption.
6. **Next project:** one row linking to the next slug (cyclic).
7. **Closing band.**
- **Metadata:** a unique title and description per project, a canonical URL, and Open Graph tags.

## Contact (`/contact/`)
1. h1 "Tell us about your site." and the lead.
2. **Form** (`noValidate`, so the custom messages carry the same constraints):
   - fields: Name*, Email* (`type=email`), Site location*, Programme (select), Timeline (select), Message;
   - every field has a visible label, the autocomplete hints (name, email) and a ≥ 44 px height;
   - submit button: "Send the enquiry".
3. **States:**
   - Invalid fields get `aria-invalid` and a message below, linked with `aria-describedby` and prefixed "Error:". Focus moves to the first invalid field, and typed values are kept.
   - Success replaces the form with the honest demo message, and focus moves to it.
4. Alternatives: the email (`mailto:`) and "Studio in Aarhus, Denmark".
5. `form.checkValidity()` is false while a required field is empty (QA's form check).

## 404
- h1 "This page is not on the plan." plus links to Work and Contact. Same shell.

## Non-goals
Search, filters, pagination, CMS.
