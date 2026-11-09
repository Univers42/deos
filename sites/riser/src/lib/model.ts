// Every number the site prints about the object comes from the model's manifest, written by
// design/assets/blender/riser.py --mode export next to riser.glb. It is imported, never retyped, and formatted
// here with one decimal and a unit (ART_DIRECTION "Exact").
import manifest from '../../public/models/riser.model.json' with { type: 'json' };
import type { Shot } from './camera.ts';

export const MODEL = manifest;
export const M = manifest.measurements;
export const CAMERA = manifest.camera;

export const mm = (v: number) => `${v.toFixed(1)} mm`;
export const ml = (v: number) => `${v.toFixed(1)} ml`;
export const dia = (v: number) => `Ø ${v.toFixed(1)} mm`;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** The four printed lines on the glass: ml and height above the base in mm. */
export const GRADUATIONS = Object.entries(M.graduations)
  .map(([k, h]) => ({ ml: Number(k), heightMm: h }))
  .sort((a, b) => a.ml - b.ml);

/** Watch it rise stops at 150 ml: the boiler holds 180.0 ml and the grounds keep some (ART_DIRECTION). */
export const RISE_MAX_ML = 150;

/** Coffee in the glass after `p` (0 → 1) of the rise track: V = 150 × p (INTERACTIONS.md). */
export const riseVolume = (p: number) => RISE_MAX_ML * clamp(p, 0, 1);

/** The live readout, "0.0 ml" → "150.0 ml". */
export const readout = (v: number) => ml(clamp(v, 0, RISE_MAX_ML));

/** The rise rule (4.881 ml per mm of height): mm the coffee surface climbs above the chamber floor for `v` ml. */
export const riseMm = (v: number) => v / M.chamber_ml_per_mm;

/** The turn readout: "0°", "45°", "315°" (the turn has no limit; the readout wraps). */
export const angleReadout = (deg: number) => `${(((Math.round(deg) % 360) + 360) % 360).toString()}°`;

/** The hero framing of the posters and the live camera on a frame of `aspect` (width / height). */
export const heroShot = (aspect = 1, exploded = false): Shot => ({
  fovDeg: CAMERA.fov_deg_vertical,
  elevationDeg: CAMERA.elevation_deg,
  azimuthDeg: 0,
  targetY: exploded ? CAMERA.exploded_target_y_m : CAMERA.target_y_m,
  radius: exploded ? CAMERA.exploded_radius_m : CAMERA.radius_m,
  fill: CAMERA.fill_short_side,
  aspect,
});
