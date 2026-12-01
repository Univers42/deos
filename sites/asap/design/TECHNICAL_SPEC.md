# asap — Technical spec
> Owner: design-engineer

## Stack & versions (verified)
## Folder structure (sections/, ui/, motion/, styles/)
## Token integration (tokens.css / theme.css)
## Assets & media pipeline
## Commands (dev / build / lint / start)
## Constraints & known limitations

## Decision, 2 December 2026: runtime libraries for the homepage journey
React 19.3.1, react-dom 19.3.1 and @react-three/fiber 9.8.2 are allowed for the scroll-driven opening ("the journey"),
next to three.js r170. Asked for by the owner on 1 December 2026; this replaces the earlier rule that three.js was the
only new runtime library. They are bundled into `concepts/site/journey/journey.js`; three.js is shared through the
page's import map. Rules and measurements: `docs/IMMERSIVE_3D_PLAYBOOK.md` at the repository root.
