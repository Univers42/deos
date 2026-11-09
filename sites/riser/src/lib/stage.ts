// Where the overlays sit over the stage (the dimension line, the printed-line labels), as fractions of the
// centred square the stills fill. One function for the stills (build time) and the live camera (per frame).
import { project, type Frac, type Shot, type Vec3 } from './camera.ts';
import { GRADUATIONS, heroShot, M } from './model.ts';

/**
 * The stage magnifies the poster framing by 5% (a narrower field of view live, a larger img over the stills).
 * riser.py frames the turn sphere at 92% of the short side, where the object spans 0.627 of the square
 * (knob top 0.204 → foot 0.830): 489 px of a 780 px stage, 54% of a 1440 × 900 viewport, and 243 px on a
 * 390 × 844 phone. ART_DIRECTION checklist #2 asks ≥ 55% and ≥ 250 px; × 1.05 gives 57% and 255 px, and the
 * turn sphere still fits (0.483 of the side from the centre).
 */
export const STAGE_ZOOM = 1.05;

export const heroStageShot = (aspect = 1, exploded = false): Shot => ({ ...heroShot(aspect, exploded), zoom: STAGE_ZOOM });

/** The dimension line runs from the front of the foot to the top of the knob (ART_DIRECTION checklist #6). */
export const DIMENSION_POINTS: { top: Vec3; base: Vec3 } = {
  top: [0, M.height_mm / 1000, 0],
  base: [0, 0, M.body_diameter_mm / 2000],
};

export type Overlay = { dimTop: number; dimBase: number; ticks: Array<{ ml: number; at: Frac }> };

/** Overlay positions for the hero framing, the printed lines given in world metres (from the GLB nodes). */
export function heroOverlay(ticks: Record<number, Vec3>): Overlay {
  const shot = heroStageShot(1);
  return {
    dimTop: project(shot, DIMENSION_POINTS.top)[1],
    dimBase: project(shot, DIMENSION_POINTS.base)[1],
    ticks: GRADUATIONS.map((g) => ({ ml: g.ml, at: project(shot, ticks[g.ml]) })),
  };
}

/** CSS custom properties for an overlay: `--dim-top`, `--dim-base`, `--tick-50-x`, `--tick-50-y`, … */
export function overlayVars(o: Overlay): Record<string, string> {
  const vars: Record<string, string> = { '--dim-top': o.dimTop.toFixed(4), '--dim-base': o.dimBase.toFixed(4), '--zoom': String(STAGE_ZOOM) };
  for (const t of o.ticks) {
    vars[`--tick-${t.ml}-x`] = t.at[0].toFixed(4);
    vars[`--tick-${t.ml}-y`] = t.at[1].toFixed(4);
  }
  return vars;
}
