// Sun geometry for the site. The sequence's day is the one `design/assets/blender/scenes.py` renders (same
// formulas and constants); its run writes blender/seq-sun.json, and sun.test.ts fails if the two ever disagree.

export const SEQ_FRAMES = 72;
export const SOLSTICE_DECLINATION = 23.44;
export const HALD_LATITUDE = 56.1;
const SEQ_ALT_START = 6; // degrees after sunrise
const SEQ_ALT_END = 1; // degrees before sunset

const rad = Math.PI / 180;

/** Hour angle (degrees, positive) at which the sun stands at altitude `alt`. */
export function hourAngleAt(lat: number, decl: number, alt: number): number {
  return Math.acos((Math.sin(alt * rad) - Math.sin(lat * rad) * Math.sin(decl * rad)) / (Math.cos(lat * rad) * Math.cos(decl * rad))) / rad;
}

/**
 * Sun of frame `frame` in the Hald sequence: one equinox day at 56.1° N, the hour angle running linearly in time
 * from 6° after sunrise (due east) through noon (33.9°, due south) to 1° before sunset (due west).
 */
export function sequenceSun(frame: number, frames = SEQ_FRAMES): { elevation: number; azimuth: number } {
  const u = Math.min(1, Math.max(0, frame / Math.max(1, frames - 1)));
  const h0 = -hourAngleAt(HALD_LATITUDE, 0, SEQ_ALT_START);
  const h1 = hourAngleAt(HALD_LATITUDE, 0, SEQ_ALT_END);
  const h = h0 + (h1 - h0) * u;
  return { elevation: solarAltitude(HALD_LATITUDE, 0, h), azimuth: solarAzimuth(HALD_LATITUDE, 0, h) };
}

const COMPASS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
export const compass = (azimuth: number): string => COMPASS[Math.round((((azimuth % 360) + 360) % 360) / 22.5) % 16];

export function readout(frame: number, frames = SEQ_FRAMES): string {
  const s = sequenceSun(frame, frames);
  return `sun ${s.elevation.toFixed(1)}° · ${compass(s.azimuth)}`;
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

/** The sun's path above the horizon for one day, sampled every `step` degrees of hour angle. */
export function sunPath(lat: number, decl: number, step = 2): Array<{ azimuth: number; altitude: number }> {
  const out: Array<{ azimuth: number; altitude: number }> = [];
  for (let h = -180; h <= 180; h += step) {
    const altitude = solarAltitude(lat, decl, h);
    if (altitude > 0) out.push({ azimuth: solarAzimuth(lat, decl, h), altitude });
  }
  return out;
}
