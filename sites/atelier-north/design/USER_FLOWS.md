# atelier-north — User flows
> Owner: ux-architect (played by claude, delegated by dlesieur, 2026-11-08) · One flow per important journey: entry point → steps → decision points → success state → failure/recovery.

## Flow 1 — Private commissioner, evening on a laptop (persona 1)
1. **Entry:** `/` from a magazine link.
2. **Hero** (5 s): reads "We draw the sun before the walls." over the blue-hour pavilion. Understands: a light-led architecture studio.
3. **Statement:** three numbered claims: light, built craft, a small senior team.
4. **Signature sequence "One day at Hald":** scrolls through morning → noon → dusk while the sun readout changes. *Decision:* "do they understand light?" Yes, shown, not claimed.
5. **Spreads:** opens **Hald Pavilion** (`/work/hald-pavilion/`) and reads the facts table (place, year, programme, materials, dimensions).
6. **Decision point:** "who would I work with?" Follows "Studio" (`/#studio`), which says the partner who draws the house answers the email.
7. **Success:** `/contact/`, where the enquiry form is completed (site location, programme, timeline). An inline confirmation appears.
- **Failure / recovery:**
  - A required field is empty or the email is malformed: an inline message under the field, focus moves to the first invalid field, and typed text is kept.
  - JavaScript is off: native constraint validation still applies, and the form posts nowhere (demo). A note under the button says so.
  - Reduced motion: the sequence shows the dusk poster and all three captions; no content is lost.

## Flow 2 — Foundation director at a desk, building a shortlist (persona 2)
1. **Entry:** `/work/` from a search result or a colleague's link.
2. **Work index:** a typographic list (name · place · year · type), scanned in under 10 s. Opens **Lysø Library**.
3. **Project page:** facts table; "How the light works here" with the computed sun note; the next project link.
4. **Decision point:** "can I defend this choice?" Goes to `/#approach`: three steps in quotable sentences, plus the sun-path diagram.
5. **Success:** copies the page URL, or starts an enquiry from the closing CTA on any page.
- **Failure / recovery:** the deep link is shared on a phone and the tall render loads with the same facts. A 404 page offers Work and Contact.

## Flow 3 — Returning visitor on a phone (any persona)
1. **Entry:** `/` on 390 × 844.
2. Opens **Menu**, a full-height sheet, and chooses **Start a project**. The sheet closes and focus moves to the contact `h1`.
3. Completes the form with the native keyboard types (email, text). Success appears inline.
- **Failure / recovery:** Escape or the close button dismisses the menu and focus returns to the toggle. Tap targets are ≥ 44 px.
