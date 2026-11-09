// sunstudy.ts — DEOS recipe sun-study. The live scene's maths, kept free of three.js so `node --test` covers it.
// Adapted from sites/atelier-north/src/lib/sunstudy.ts (the site's day is now a SunDay argument).
// Axes: Blender (x east, y north, z up), as in the export JSON; three.js (x east, y up, z south).
import { EXAMPLE_DAY, sequenceSun, type SunDay } from './sun.ts';

const rad = Math.PI / 180;
export type Vec3 = [number, number, number];

/** Blender (x east, y north, z up) → three.js (x east, y up, z south). Box sizes map (sx, sy, sz) → (sx, sz, sy). */
export const toThree = ([x, y, z]: Vec3): Vec3 => [x, z, -y];

/** Unit vector from the ground toward the sun, in three.js axes (azimuth from north, clockwise). */
export function sunDirection(elevation: number, azimuth: number): Vec3 {
  const c = Math.cos(elevation * rad);
  return toThree([Math.sin(azimuth * rad) * c, Math.cos(azimuth * rad) * c, Math.sin(elevation * rad)]);
}

/** The sun at scroll progress u (0 → 1): the same day, on the same time base, as the readout and the renders. */
export function sunAt(u: number, day: SunDay = EXAMPLE_DAY) {
  const frame = Math.min(1, Math.max(0, u)) * (day.frames - 1);
  const s = sequenceSun(frame, day);
  return { ...s, frame, evening: u > 0.5 };
}

export const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const smootherstep = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** Interior light comes on as the evening sun sinks below 14° (the renders' rule: one rule for stills and live). */
export const roomGlow = (elevation: number, evening: boolean) => (evening ? 1 - smoothstep(1, 14, elevation) : 0);

/**
 * Sky weights at a given sun: `dusk` toward the horizon colour, `lamp` for the last degrees of the evening.
 * The background is mix(paper, dusk, dusk) then mix(·, lamp, lamp).
 */
export function skyWeights(elevation: number, evening: boolean) {
  return { dusk: 1 - smoothstep(2, 22, elevation), lamp: evening ? 0.4 * (1 - smoothstep(1, 10, elevation)) : 0 };
}

/** Warmth of the sunlight: 0 = white at a high sun, 1 = the warm low sun. */
export const sunWarmth = (elevation: number) => 1 - smoothstep(3, 25, elevation);

export interface CameraPose { azimuth: number; elevation: number; distance: number }

/**
 * The camera's arc with scroll, on the sun side (south, in the northern hemisphere): SSE → SSW, 50° → 40° above the
 * horizon, 125 → 105 m, smootherstep in u. A bird's-eye view, as a sun study is read: a low, close camera lets 12–28 m
 * trees dwarf a 4.2 m roof and hide the shadows. Scale `distance` to your site cut.
 */
export const CAMERA_FROM: CameraPose = { azimuth: 160, elevation: 50, distance: 125 };
export const CAMERA_TO: CameraPose = { azimuth: 200, elevation: 40, distance: 105 };

export function cameraAt(u: number, from = CAMERA_FROM, to = CAMERA_TO): CameraPose {
  const e = smootherstep(Math.min(1, Math.max(0, u)));
  return {
    azimuth: from.azimuth + (to.azimuth - from.azimuth) * e,
    elevation: from.elevation + (to.elevation - from.elevation) * e,
    distance: from.distance + (to.distance - from.distance) * e,
  };
}

/** Camera position (three.js axes) on a sphere around `target`, azimuth from north clockwise. */
export function cameraPosition(pose: CameraPose, target: Vec3): Vec3 {
  const c = Math.cos(pose.elevation * rad);
  const off = toThree([Math.sin(pose.azimuth * rad) * c, Math.cos(pose.azimuth * rad) * c, Math.sin(pose.elevation * rad)]);
  return [target[0] + off[0] * pose.distance, target[1] + off[1] * pose.distance, target[2] + off[2] * pose.distance];
}

/** Frame-rate independent exponential damping toward a target (as THREE.MathUtils.damp). */
export const damp = (x: number, target: number, lambda: number, dt: number) => x + (target - x) * (1 - Math.exp(-lambda * dt));
