# verre — User flows
> Owner: ux-architect (played by claude, delegated by dlesieur, 2026-11-09) · One flow per important journey: entry point → steps → decision points → success state → failure/recovery.

## Flow 1 — "Where are we going tonight?" (persona 1, phone, 19:00)
1. **Entry:** `/` from a shared link or a map result, on 390 × 844.
2. **Hero (5 s):** reads "Pale to dark, by the glass." over the counter at night, and the header dot "Open". Understands: a wine bar, open now.
3. **Decision: is it worth going?** Scrolls once: the "Tonight" band says the counter is kept for walk-ins and the kitchen runs until 23:00.
4. **Signature "Pale to dark":** scrolls past six glasses; the readout names each one and its price range is one tap away.
5. **The list teaser:** five of the eighteen with prices, then "See the whole list" (`/list/`).
6. **Success (walk-in):** taps "Visit" in the menu, then the address line, or simply leaves to walk in.
   **Success (booked):** taps the bottom "Book a table" bar → `/visit/#book` → completes date, time, party size, name and email → inline confirmation.
- **Failure / recovery:**
  - Closed tonight (Sunday or Monday): the status reads "Closed tonight · back Tuesday 18:00", and the hero actions stay the same (booking for another day still works).
  - The address is still a placeholder in this demo: the Visit page shows it as a visible `[PLACEHOLDER: …]`, so nobody is sent to a wrong street.
  - Reduced motion: the signature shows one still and all six captions; nothing is hidden.
  - No JavaScript: the status shows the static hours line; the form still uses native validation and explains that nothing is sent.

## Flow 2 — "A table for six on Thursday" (persona 2, laptop)
1. **Entry:** `/` or `/list/` from a group chat link (Open Graph title and image are set).
2. **The list:** scans 18 wines by colour, 6 cl and 12 cl prices; jumps to "The kitchen" (`#kitchen`) and checks there is enough to make an evening of it, and something for a non-drinker ("Not drinking").
3. **Decision: can I book for six?** "Book a table" in the header → `/visit/#book`.
4. **Form:**
   - fields: date (Tuesday to Saturday), time (18:00–21:30, every 30 min), party size (2–6), name, email, phone (optional), note (allergies);
   - "More than six?" shows a group contact placeholder.
5. **Success:** "Thank you, {name}. This is a demonstration site, so nothing was sent and no table is held. In a real bar, this request would reach the counter and you would get an answer by email." Focus moves to this message.
- **Failure / recovery:**
  - Sunday or Monday chosen: an inline error under the date ("We are closed on Sundays and Mondays. Choose Tuesday to Saturday."), and focus returns to the field.
  - Empty or malformed required fields: an inline message per field, prefixed "Error:"; focus moves to the first invalid one; typed values are kept.
  - Party of seven or more: not offered in the select; the note under it gives the group placeholder.

## Flow 3 — Curious about the place (any persona)
1. **Entry:** the home "The room" section, "Read the story" → `/story/`.
2. **Reads:** the glazier's shop and the sign, the glass-topped counter and its green edge, why the list runs pale to dark, how the images were made.
3. **Success:** books from the closing band, or returns to the list.
- **Failure / recovery:** a broken link lands on `/404.html` ("Nothing poured here."), with The list · Visit · Home.
