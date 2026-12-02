# The app on a phone: what we saw (2 December 2026)

Read-only visit to the running app, signed in with a team account, in a desktop browser set to a
390 × 844 viewport with touch emulation. Nothing was created, sent or connected. This is an emulated
viewport, **not a real phone**: no real device, no iOS Safari, no on-screen keyboard was tested.

Screenshots of this visit hold real workspace content. They stay on the machine that took them
(`reports/evidence/live/`, ignored by git) and are not published.

## What already works

The app has its own phone layout. It is not the desktop layout squeezed.

- A compact top bar.
- Bottom tabs: Home, Search, Inbox, Agent.
- Pages open stacked on top of each other, with back navigation.
- The account menu opens as a sheet from the bottom.

This matches the changelog entry of 28 November 2026 ("a phone layout: bottom tabs, stacked pages
and real back navigation").

## Rough edges seen

| What | Where | Why it matters |
|---|---|---|
| Tap targets of 22 to 30 px | Several icon buttons | Under the 44 px a finger needs. Easy to miss or to hit the neighbour. |
| A stray divider line | Phone shell | Cosmetic. |
| Dashboard column narrower than the screen | Home | Wasted width, cramped cards. |
| Table view scrolls sideways | Database pages | Expected for a wide table, but there is no phone-specific view (cards or a list) to fall back on. |

## Status on the website

"On a phone" stays **In development** on the site. A phone layout exists, but it has not passed a
check on real devices, and the tap targets are below the size we hold the website itself to.

## What it would take to call it Available

1. Raise every control to 44 × 44 px in the phone shell.
2. Give database tables a phone view.
3. Test on real devices: iOS Safari and Android Chrome, with the on-screen keyboard open, in both
   orientations.
4. Run the existing browser tests at a phone viewport.

The app's code lives in its own repository. It was not changed in this work: that needs access to
that repository and an explicit decision.

## The website itself

The concept site (`concepts/site/`) was brought to phone standard in the same session: see
"Header, panels and inner pages" in `HANDOFF.md`.
