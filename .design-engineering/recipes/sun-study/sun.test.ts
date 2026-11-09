// node --test sun.test.ts (Node ≥ 22.18 strips the types). Adapted from sites/atelier-north/src/lib/sun.test.ts.
// The site also asserts its Blender run's own seq-sun.json against sequenceSun (to 1e-5°): add that test in your site,
// pointing at the JSON your render script writes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compass, EXAMPLE_DAY, noonAltitude, readout, sequenceSun, solarAltitude, sunPath } from './sun.ts';

test('the example day: equinox at 56.1° N, 6° after sunrise (E) → 33.9° at noon (S) → 1° before sunset (W)', () => {
  assert.equal(readout(0), 'sun 6.0° · E');
  assert.equal(readout(34), 'sun 33.9° · S');
  assert.equal(readout(71), 'sun 1.0° · W');
  // noon must fall inside the "noon" caption's scroll range (0.35–0.6)
  const els = Array.from({ length: EXAMPLE_DAY.frames }, (_, i) => sequenceSun(i).elevation);
  const noon = els.indexOf(Math.max(...els)) / (EXAMPLE_DAY.frames - 1);
  assert.ok(noon > 0.35 && noon < 0.6, `noon at u ${noon}`);
});

test('solar geometry: noon altitude, compass wrap, no NaN on a solstice path', () => {
  assert.equal(compass(0), 'N');
  assert.equal(compass(359), 'N');
  assert.ok(Math.abs(solarAltitude(56.1, 0, 0) - 33.9) < 1e-9);
  assert.equal(noonAltitude(56.1, 23.44).toFixed(1), '57.3');
  assert.equal(noonAltitude(55.6, 0).toFixed(1), '34.4');
  // at 55.3° N the June sun never sinks more than 11.3° below the horizon (midnight)
  assert.equal((-solarAltitude(55.3, 23.44, 180)).toFixed(1), '11.3');
  const path = sunPath(56.1, 23.44);
  assert.ok(path.every((p) => Number.isFinite(p.azimuth) && Number.isFinite(p.altitude)));
  assert.ok(path.length > 100);
});

test('another site and day: a June day at 40° N still runs east of north → south → west of north', () => {
  const day = { latitude: 40, declination: 23.44, altStart: 6, altEnd: 1, frames: 48 };
  const a = sequenceSun(0, day);
  const b = sequenceSun(47, day);
  assert.ok(Math.abs(a.elevation - 6) < 1e-6 && a.azimuth < 90, `June sunrise is north of east: ${a.azimuth}`);
  assert.ok(Math.abs(b.elevation - 1) < 1e-6 && b.azimuth > 270, `June sunset is north of west: ${b.azimuth}`);
  const noon = Math.max(...Array.from({ length: 48 }, (_, i) => sequenceSun(i, day).elevation));
  assert.ok(noon <= noonAltitude(40, 23.44) + 1e-9 && noon > noonAltitude(40, 23.44) - 0.5);
});
