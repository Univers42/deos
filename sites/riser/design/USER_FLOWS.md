# riser — User flows
> Owner: ux-architect (played by claude, delegated by dlesieur, 2026-11-09) · One flow per important journey: entry → steps → decision points → success → failure/recovery. Personas from USER_PERSONAS.md.

## Flow 1 — The morning brewer on a phone (persona 1, the main journey, discovery #81)
- **Entry:** a shared link or a search result → `/` at 390 × 844.
- **Steps:**
  1. The poster paints first (LCP): the brewer in steel and walnut, the h1 "A stovetop brewer you can see into." and the "Register interest" button are all in the first viewport.
  2. Within about a second the live model replaces the poster (same framing, a 600 ms crossfade). A mono hint under the stage says "Drag to turn".
  3. The visitor drags sideways on the stage: the model turns. Vertical swipes still scroll the page (`touch-action: pan-y`).
  4. They tap "Take it apart": the five parts lift apart along the axis (900 ms); the button now reads "Put it together".
  5. They scroll: "Watch it rise" pins the stage under the header while four steps pass; on the fourth, the coffee climbs the glass and the readout counts to 150.0 ml.
  6. Parts, materials and the specification answer "what is it made of", "how big", "how much".
  7. "Register interest" (closing band or header) → `/register/?body=steel&wood=walnut`.
- **Decision points:** take it apart or not (optional); jump to `/brew/` from the hero's text link; open the menu.
- **Success:** the form shows "Registered." with the finish and email, and says nothing was stored.
- **Failure / recovery:**
  - WebGL unavailable, Save-Data on, or reduced motion: the poster stays; "Take it apart" swaps to the exploded still; the finish radios swap the poster for that finish's still; the rise chapter shows the 150 ml still with the steps in normal flow. Nothing is hidden or broken.
  - The model fails to load (404, lost context): the error boundary returns to the poster; the controls fall back to the still-swapping behaviour above.

## Flow 2 — The gift buyer on a laptop (persona 2)
- **Entry:** `/` at 1440 × 900.
- **Steps:**
  1. Sees the object large in columns 1–7 and the words in 8–12.
  2. Chooses "Graphite" and "Ash" in the finish radios beside the object (words column): the model's materials change in 240 ms; the URL updates to `/?body=graphite&wood=ash` (replaceState, no new history entry).
  3. Turns it with the "Turn left" / "Turn right" buttons or by dragging, to see the back and the spout.
  4. Copies the URL to share it; the recipient lands on the same finish.
  5. Clicks "Register interest" → `/register/?body=graphite&wood=ash`, with both radios already selected.
- **Decision points:** finish; whether to read `/brew/` to judge "is it simple to use".
- **Success:** "Registered." with the finish named in words ("Graphite and ash").
- **Failure / recovery:** an unknown query value (`?body=gold`) falls back to the default (steel, walnut) without an error message; the radios show what is actually selected.

## Flow 3 — Keyboard and screen-reader visitor
- **Entry:** `/`, Tab from the address bar.
- **Steps:**
  1. "Skip to content" → main.
  2. The hero h1, then the "Register interest" button and the "How to brew" link.
  3. The viewer controls, in order: "Turn left" and "Turn right" (buttons; ← and → also work while either has focus), "Take it apart" (a toggle button with `aria-pressed`), the finish radio groups ("Body", "Handle and knob": arrow keys move within a group).
  4. Each change is announced once in a polite live region: "Turned to 90°", "Taken apart: five parts", "Graphite and ash".
  5. The canvas itself is `aria-hidden`; the poster `img` keeps the alt text, which follows the current finish and state ("Riser in graphite and ash, taken apart into five parts").
- **Success:** every control works without a pointer, focus is always visible (2 px cobalt ring, 3 px offset), and nothing traps focus.
- **Failure / recovery:** if the live model is not running, the same controls swap stills, and the announcements still fire.

## Flow 4 — Register interest, with an error
- **Entry:** `/register/` (with or without query).
- **Steps:** type an email → choose or confirm the finish → "Register interest".
- **Decision point:** the email is invalid or empty.
- **Recovery:** the field shows "Enter an email address like name@example.com." under it in `ink` with an icon (not colour alone), `aria-invalid="true"`, `aria-describedby` to the message, and focus moves to the field. Fixing it clears the message on the next submit.
- **Success:** the form is replaced in place by "Registered." and the line "Graphite and ash, noted for name@example.com. This is a demo, so nothing was stored or sent." Focus moves to the "Registered." heading. A text link "Back to Riser" returns to `/` with the same finish.
