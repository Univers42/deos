// node --test sunstudy.test.ts. Adapted from sites/atelier-north/src/lib/sunstudy.test.ts: these are the checks that
// make the light "true": change the day or the camera, keep the assertions.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cameraAt, cameraPosition, damp, roomGlow, sunAt, sunDirection, toThree } from './sunstudy.ts';

const deg = (r: number) => (r * 180) / Math.PI;

test('Blender axes map to three.js axes (x east, y up, z south)', () => {
  assert.deepEqual(toThree([1, 2, 3]), [1, 3, -2]);
});

test('at solar noon the sun stands due south, so every column shadow points due north', () => {
  let best = 0;
  for (let i = 0; i <= 1000; i++) if (sunAt(i / 1000).elevation > sunAt(best).elevation) best = i / 1000;
  const s = sunAt(best);
  assert.ok(Math.abs(s.elevation - 33.9) < 0.05, `noon elevation ${s.elevation}`);
  const [x, y, z] = sunDirection(s.elevation, s.azimuth);
  assert.ok(y > 0, 'the sun is above the horizon');
  // toward the sun is +z (south) in three.js; the shadow runs the other way, -z = north, within 0.5°
  assert.ok(z > 0 && Math.abs(deg(Math.atan2(x, z))) < 0.5, `horizontal bearing off by ${deg(Math.atan2(x, z))}°`);
});

test('the day runs from 6° in the east to 1° in the west, and the light follows it', () => {
  const a = sunAt(0);
  const b = sunAt(1);
  assert.ok(Math.abs(a.elevation - 6) < 1e-6 && Math.abs(a.azimuth - 99) < 1);
  assert.ok(Math.abs(b.elevation - 1) < 1e-6 && Math.abs(b.azimuth - 268.5) < 1);
  assert.ok(sunDirection(a.elevation, a.azimuth)[0] > 0.9, 'morning light comes from +x (east)');
  assert.ok(sunDirection(b.elevation, b.azimuth)[0] < -0.9, 'evening light comes from -x (west)');
});

test('the room is dark until the evening sun sinks below 14°, then fully on at 1°', () => {
  assert.equal(roomGlow(sunAt(0).elevation, false), 0);
  assert.equal(roomGlow(33.9, true), 0);
  assert.equal(roomGlow(sunAt(1).elevation, sunAt(1).evening), 1);
});

test('the camera arcs from SSE to SSW on the south side of the model', () => {
  const t: [number, number, number] = [0, 2, -1];
  const p0 = cameraPosition(cameraAt(0), t);
  const p1 = cameraPosition(cameraAt(1), t);
  assert.ok(p0[2] > t[2] && p1[2] > t[2], 'both ends are south of the target');
  assert.ok(p0[0] > 0 && p1[0] < 0, 'SSE is east of the axis, SSW west');
  assert.ok(Math.abs(Math.hypot(p0[0] - t[0], p0[1] - t[1], p0[2] - t[2]) - 125) < 1e-9);
});

test('damping is frame-rate independent: two half steps equal one full step', () => {
  const one = damp(0, 1, 5, 0.1);
  const two = damp(damp(0, 1, 5, 0.05), 1, 5, 0.05);
  assert.ok(Math.abs(one - two) < 1e-12);
});
