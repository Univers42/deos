# Raycast — reference study

Source: https://www.raycast.com/ (captured with `bin/deos refs capture`, desktop and mobile folds).
Captures stay local (third-party imagery, gitignored). `raycast/census.json` and `raycast/manifest.json` hold the measured values.

## What was measured

- Type: Inter; weights 500 / 400 / 600; sizes 14, 16, 32, 41, 56, 64 px.
- Text colours: `#fff`, `#9c9c9d`, `#ffffff99`, `#6a6b6c`.
- Ground: `#07080a` / `#08090c`, one continuous dark canvas from top to footer.
- Cards: `#ffffff0d` fill, hairline borders, radii 12 / 16 / pill, layered inset shadows.

## Ideas taken into the ASAP concept (`concepts/site/night.css`)

1. One dark ground for the whole page; sections separated by hairline gradient rules, not by background changes.
2. Floating pill navigation, glass on GPU machines, opaque under `html.soft`.
3. Product window inside a dark bezel with a soft cobalt glow underneath (glow removed under `html.soft`).
4. Faint glass panes with a light top edge for cards, CTA and changelog.
5. Restraint: two text greys, one accent, generous air.

## Not taken

- Their red/keyboard brand imagery, copy and layout specifics. ASAP keeps its own eye, cobalt accent and journey.
- Testimonials and customer logos: ASAP has none to show honestly.

## Still open

- "Bold lead + grey continuation" paragraph pattern is only used in the hero headline.
- Scroll reveals for the lower page.
