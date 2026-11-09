import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { compass, HALD_LATITUDE, noonAltitude, readout, SEQ_FRAMES, sequenceSun, solarAltitude, sunPath } from './sun.ts';

test('sequence: one equinox day at 56.1° N, from 6° after sunrise to 1° before sunset (ACCEPTANCE_CRITERIA)', () => {
  assert.equal(readout(0), 'sun 6.0° · E');
  assert.equal(readout(34), 'sun 33.9° · S');
  assert.equal(readout(71), 'sun 1.0° · W');
  // noon falls inside the "Noon." caption's range (0.35–0.6 of the scroll)
  const noon = Array.from({ length: SEQ_FRAMES }, (_, i) => sequenceSun(i).elevation).indexOf(Math.max(...Array.from({ length: SEQ_FRAMES }, (_, i) => sequenceSun(i).elevation)));
  assert.ok(noon / (SEQ_FRAMES - 1) > 0.35 && noon / (SEQ_FRAMES - 1) < 0.6, `noon at frame ${noon}`);
});

test('the frames were rendered under the same sun the readout states (blender/seq-sun.json)', () => {
  const file = new URL('../../design/assets/blender/seq-sun.json', import.meta.url);
  const json = JSON.parse(fs.readFileSync(file, 'utf8')) as { latitude: number; frames: Array<{ frame: number; elevation: number; azimuth: number }> };
  assert.equal(json.latitude, HALD_LATITUDE);
  assert.equal(json.frames.length, SEQ_FRAMES);
  for (const f of json.frames) {
    const s = sequenceSun(f.frame);
    assert.ok(Math.abs(s.elevation - f.elevation) < 1e-5 && Math.abs(s.azimuth - f.azimuth) < 1e-5, `frame ${f.frame}: render ${f.elevation}/${f.azimuth} vs site ${s.elevation}/${s.azimuth}`);
  }
});

test('solar geometry: noon altitude, symmetry, and the copy on the project pages', () => {
  assert.equal(compass(0), 'N');
  assert.equal(compass(359), 'N');
  assert.ok(Math.abs(solarAltitude(56.1, 0, 0) - 33.9) < 1e-9);
  assert.equal(noonAltitude(56.1, 23.44).toFixed(1), '57.3');
  assert.equal(noonAltitude(55.6, 0).toFixed(1), '34.4');
  assert.equal(noonAltitude(55.6, 23.44).toFixed(1), '57.8');
  // Lysø copy: at 55.3° N the solstice sun never sinks more than 11.3° below the horizon
  assert.equal((-solarAltitude(55.3, 23.44, 180)).toFixed(1), '11.3');
  // Hald copy: roof underside 3.51 m above the floor, glass 2.8 m behind the roof edge
  const reach = (alt: number) => 3.51 / Math.tan((alt * Math.PI) / 180) - 2.8;
  assert.equal(reach(solarAltitude(56.1, 0, 0)).toFixed(1), '2.4');
  assert.equal((-reach(noonAltitude(56.1, 23.44))).toFixed(2), '0.55');
  const path = sunPath(56.1, 23.44);
  assert.ok(path.every((p) => Number.isFinite(p.azimuth) && Number.isFinite(p.altitude)), 'no NaN on the path');
  assert.ok(path.length > 100);
});
