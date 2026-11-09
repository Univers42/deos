// sun.ts — DEOS recipe sun-study. Solar geometry for one day on one site, free of three.js so `node --test` covers
// it. Adapted from sites/atelier-north/src/lib/sun.ts: the site's constants (56.1° N, the equinox, 6° after sunrise
// to 1° before sunset, 72 frames) are now a `SunDay`. Use the SAME formulas and constants in the Blender script that
// renders the stills or frames, and have it write the sun of every frame to JSON: a test then fails if the two drift
// (the Atelier North site checks blender/seq-sun.json to 1e-5°).

const rad = Math.PI / 180;

/** One day of sun on one site. Declination 0 = an equinox, 23.44 = the June solstice, −23.44 = December. */
export interface SunDay {
  /** Site latitude, degrees north. */
  latitude: number;
  /** Solar declination, degrees. */
  declination: number;
  /** Start this many degrees above the horizon after sunrise (the light is level, the shadows long). */
  altStart: number;
  /** End this many degrees above the horizon before sunset. */
  altEnd: number;
  /** Time base shared with the renders (frames of a sequence, or 72 for a stills-only day). */
  frames: number;
}

/** Atelier North's day: the equinox at 56.1° N, from 6° after sunrise (due east) to 1° before sunset (due west). */
export const EXAMPLE_DAY: SunDay = { latitude: 56.1, declination: 0, altStart: 6, altEnd: 1, frames: 72 };

/** Hour angle (degrees, positive) at which the sun stands at altitude `alt`. */
export function hourAngleAt(lat: number, decl: number, alt: number): number {
  return Math.acos((Math.sin(alt * rad) - Math.sin(lat * rad) * Math.sin(decl * rad)) / (Math.cos(lat * rad) * Math.cos(decl * rad))) / rad;
}

/** Solar altitude (degrees) at latitude `lat`, declination `decl`, hour angle `h` (degrees, 0 = solar noon). */
export function solarAltitude(lat: number, decl: number, h: number): number {
  return Math.asin(Math.sin(lat * rad) * Math.sin(decl * rad) + Math.cos(lat * rad) * Math.cos(decl * rad) * Math.cos(h * rad)) / rad;
}

/** Solar azimuth (degrees from north, clockwise). The argument is clamped: float error near noon gives |c| > 1. */
export function solarAzimuth(lat: number, decl: number, h: number): number {
  const alt = solarAltitude(lat, decl, h);
  const c = (Math.sin(decl * rad) - Math.sin(alt * rad) * Math.sin(lat * rad)) / (Math.cos(alt * rad) * Math.cos(lat * rad));
  const a = Math.acos(Math.max(-1, Math.min(1, c))) / rad;
  return h > 0 ? 360 - a : a;
}

export const noonAltitude = (lat: number, decl: number): number => 90 - lat + decl;

/**
 * The sun at `frame` of the day: the hour angle runs linearly in time from `altStart` after sunrise through solar noon
 * to `altEnd` before sunset (so equal scroll is equal clock time, and noon falls mid-track only on an equinox day).
 */
export function sequenceSun(frame: number, day: SunDay = EXAMPLE_DAY): { elevation: number; azimuth: number } {
  const u = Math.min(1, Math.max(0, frame / Math.max(1, day.frames - 1)));
  const h0 = -hourAngleAt(day.latitude, day.declination, day.altStart);
  const h1 = hourAngleAt(day.latitude, day.declination, day.altEnd);
  const h = h0 + (h1 - h0) * u;
  return { elevation: solarAltitude(day.latitude, day.declination, h), azimuth: solarAzimuth(day.latitude, day.declination, h) };
}

const COMPASS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
export const compass = (azimuth: number): string => COMPASS[Math.round((((azimuth % 360) + 360) % 360) / 22.5) % 16];

/** The mono readout under the stage: "sun 33.9° · S". */
export function readout(frame: number, day: SunDay = EXAMPLE_DAY): string {
  const s = sequenceSun(frame, day);
  return `sun ${s.elevation.toFixed(1)}° · ${compass(s.azimuth)}`;
}

/** The sun's path above the horizon for one day, sampled every `step` degrees of hour angle (for a drawn arc). */
export function sunPath(lat: number, decl: number, step = 2): Array<{ azimuth: number; altitude: number }> {
  const out: Array<{ azimuth: number; altitude: number }> = [];
  for (let h = -180; h <= 180; h += step) {
    const altitude = solarAltitude(lat, decl, h);
    if (altitude > 0) out.push({ azimuth: solarAzimuth(lat, decl, h), altitude });
  }
  return out;
}
