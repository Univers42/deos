import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Vec3 } from './camera.ts';
import { besideText, film, keyframes, toCanvas, type Pose, type Progress, type View } from './film.ts';
import { RISE_MAX_ML } from './model.ts';

const FM = { glassTopY: 0.147, handleY: 0.072, handleAzDeg: 60 };
const K = keyframes(FM, 'desktop', { ox: 0.29, oy: 0.5 });
const P0: Progress = { hero: 0, steps: 0, track: 0, parts: 0, glass: 0, handle: 0 };
const at = (p: Partial<Progress>) => film({ ...P0, ...p }, K);
const near = (a: Pose, b: Pose) => (Object.keys(a) as Array<keyof Pose>).every((k) => Math.abs(a[k] - b[k]) < 1e-9);

test('the film is a function of scroll: the same progress gives the same frame, both ways', () => {
  const p = { hero: 1, steps: 1, track: 1, parts: 0.42 };
  assert.deepEqual(at(p), at(p));
  assert.ok(near(at({ hero: 0.39 }).pose, K.K0) && at({ hero: 0.39 }).hero === 1, 'the hero holds for its first 40%');
  assert.equal(at({ hero: 1, steps: 0.01 }).hero, 0, 'the controls hand over once the camera moves');
  assert.ok(near(at({ hero: 1, steps: 1 }).pose, K.K1), 'K1 by the end of step 03');
  assert.ok(near(at({ hero: 1, steps: 1, track: 1, parts: 0.35 }).pose, K.K2), 'K2 by parts p 0.35');
  assert.ok(near(at({ hero: 1, steps: 1, track: 1, parts: 1, glass: 0.6 }).pose, K.K3), 'K3 by glass p 0.6, then holds');
  assert.ok(near(at({ hero: 1, steps: 1, track: 1, parts: 1, glass: 1 }).pose, K.K3));
});

test('Watch it rise: the coffee is 150 × p ml, and drains as the parts chapter starts', () => {
  for (const p of [0, 0.25, 0.5, 1]) assert.equal(at({ hero: 1, steps: 1, track: p }).coffee, RISE_MAX_ML * p);
  assert.equal(at({ hero: 1, steps: 1, track: 1, parts: 0.2 }).coffee, 0);
});

test('the parts lift top-first, all apart and holding from p 0.81, closed again by glass p 0.25', () => {
  for (const p of [0.2, 0.3, 0.45, 0.6, 0.7]) {
    const l = at({ hero: 1, steps: 1, track: 1, parts: p }).lifts;
    assert.ok(l.every((x, i) => i === 0 || x <= l[i - 1]), `p ${p}: ${l.map((x) => x.toFixed(2))}`);
  }
  assert.deepEqual(at({ hero: 1, steps: 1, track: 1, parts: 0.81 }).lifts, [1, 1, 1, 1]);
  const closing = at({ hero: 1, steps: 1, track: 1, parts: 1, glass: 0.1 }).lifts;
  assert.ok(closing[3] < closing[0], 'the basket closes before the lid');
  assert.deepEqual(at({ hero: 1, steps: 1, track: 1, parts: 1, glass: 0.25 }).lifts, [0, 0, 0, 0]);
});

test('the handle half swings to K4 in its first half, so its words arrive with the object already across', () => {
  const end = { hero: 1, steps: 1, track: 1, parts: 1, glass: 1 };
  assert.ok(near(at({ ...end, handle: 0.5 }).pose, K.K4));
  assert.ok(near(at({ ...end, handle: 1 }).pose, K.K4));
  assert.ok(!near(at({ ...end, handle: 0.25 }).pose, K.K4));
});

// a stand-in object: a 46 mm cylinder 170 mm tall with a handle reaching out to +x
const BODY: Vec3[] = [];
for (let a = 0; a < 360; a += 15) for (const y of [0, 0.085, 0.17]) BODY.push([0.046 * Math.sin((a * Math.PI) / 180), y, 0.046 * Math.cos((a * Math.PI) / 180)]);
const OBJECT: Vec3[] = [...BODY, [0.15, 0.07, 0.06], [0.15, 0.08, 0.06]];
const VIEW: View = { w: 1440, h: 836, side: 780 };
const xs = (p: Pose, pts: readonly Vec3[]) => pts.map((pt) => toCanvas(p, VIEW, pt)).filter(([, y]) => y >= 0 && y <= VIEW.h).map(([x]) => x);

test('besideText: a close-up slides away from the words before it pulls back (ART_DIRECTION #13)', () => {
  const text = { side: 'right' as const, edge: 844, gap: 24, margin: 200 };
  const subject: Vec3[] = [[0, 0.096, 0]];
  const before = xs(K.K1, OBJECT);
  assert.ok(Math.max(...before) > 820, 'the specified K1 reaches into the column');
  const q = besideText(K.K1, VIEW, OBJECT, subject, text);
  assert.ok(Math.max(...xs(q, OBJECT)) <= 820 + 1e-6, 'clear of the column');
  assert.ok(q.radius >= K.K1.radius, 'never closer than the keyframe');
  assert.ok(toCanvas(q, VIEW, subject[0])[0] >= text.margin - 1e-6, 'the subject stays inside the stage');
  // with no room to slide, it pulls back instead
  const tight = besideText(K.K1, VIEW, OBJECT, subject, { ...text, margin: toCanvas(K.K1, VIEW, subject[0])[0] });
  assert.ok(tight.radius > K.K1.radius && Math.abs(tight.ox - K.K1.ox) < 1e-9);
  assert.ok(Math.max(...xs(tight, OBJECT)) <= 820 + 1e-6);
  // a keyframe already clear is left alone; text on the left works the mirror way
  assert.deepEqual(besideText(K.K2, VIEW, OBJECT, [], { side: 'left', edge: 595, gap: 24, margin: 116 }), K.K2);
  const left = besideText({ ...K.K3, ox: 0.5 }, VIEW, OBJECT, [[0, FM.glassTopY, 0]], { side: 'left', edge: 595, gap: 24, margin: 116 });
  assert.ok(Math.min(...xs(left, OBJECT)) >= 619 - 1e-6);
});

test('besideText: what the stage crops (above or below it) does not count', () => {
  const low: Vec3[] = [[0.3, -0.5, 0]]; // far below the frame at any of these poses
  assert.deepEqual(besideText(K.K1, VIEW, [...BODY.filter(([x]) => x < 0), ...low], [], { side: 'right', edge: 844, gap: 24, margin: 0 }), K.K1);
});
