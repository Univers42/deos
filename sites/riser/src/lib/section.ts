// The four labels drawn over the `section` cutaway on /brew/ (contracts/pages.md § /brew/ 01). riser.py writes
// only the base, knob and printed-line projections into section.json, so each label's feature is projected here
// through the same camera (riser.py SHOTS["section"]: azimuth 0°, elevation 4°, the hero fill and target). The
// parity test holds this camera to section.json's own projections once the still is rendered. The seal crop on
// /care/ is projected the same way through the exploded framing.
import { project, type Frac, type Shot, type Vec3 } from './camera.ts';
import { LIFT_M, LIFT_ORDER } from './film.ts';
import { heroShot, M } from './model.ts';
import { BREW } from '../content/copy.ts';

export const sectionShot = (aspect = 1): Shot => ({ ...heroShot(aspect), elevationDeg: 4 });

export type Callout = { key: keyof typeof BREW.labels; n: number; text: string; side: 'left' | 'right'; at: Frac };

/** Feature points on the cut face (z = 0; the half nearest the camera is removed), metres, GLB axes. */
export function calloutPoints(nodeY: (name: string) => number): Record<keyof typeof BREW.labels, Vec3> {
  return {
    water: [-M.body_diameter_mm / 4000, M.valve_height_from_base_mm / 2000, 0], // half-way to the wall, half-way up
    basket: [-M.basket_flange_diameter_mm / 4000, nodeY('basket_shell'), 0],
    column: [0, nodeY('column'), 0],
    glass: [(M.glass_outer_diameter_mm - M.glass_wall_mm) / 2000, nodeY('glass'), 0], // in the right-hand wall
  };
}

/** Left labels below the handle (water, basket); right labels above it (column, glass). */
export function callouts(nodeY: (name: string) => number): Callout[] {
  const pts = calloutPoints(nodeY);
  const side = { water: 'left', basket: 'left', column: 'right', glass: 'right' } as const;
  return (Object.keys(BREW.labels) as Array<keyof typeof BREW.labels>).map((key, i) => ({
    key,
    n: i + 1,
    text: BREW.labels[key],
    side: side[key],
    at: project(sectionShot(1), pts[key]),
  }));
}

/** /care/ 03 The seal: where the seal and filter plate sit on the exploded still (exploded-*.json uses the
 *  exploded framing, azimuth 0), for a CSS crop of that same file. `centre` gives a node's world centre at rest. */
export function sealOnExploded(centre: (name: string) => Vec3): Frac {
  const [x, y, z] = centre('gasket');
  return project(heroShot(1, true), [x, y + LIFT_M[LIFT_ORDER.indexOf('seal_plate')], z]);
}
