// node --test film.test.ts (Node strips the types). Adapted from sites/riser/src/lib/film.test.ts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Vec3 } from './camera.ts';
import { besideText, damp, filmPose, toCanvas, type Chapter, type Lens, type Pose, type View } from './film.ts';

const LENS: Lens = { fovDeg: 30, fill: 0.92, zoom: 1.05 }; // Riser's poster lens
const R = 0.133; // turn-sphere radius, m
const K0: Pose = { az: 0, el: 10, radius: R, targetY: 0.087, ox: 0.29, oy: 0.5 };
const K1: Pose = { az: 0, el: 4, radius: 0.62 * R, targetY: 0.096, ox: 0.32, oy: 0.5 };
const K2: Pose = { az: 70, el: 14, radius: 0.16, targetY: 0.15, ox: 0.68, oy: 0.5 };
const K3: Pose = { az: 20, el: 22, radius: 0.45 * R, targetY: 0.147, ox: 0.66, oy: 0.5 };
const CHAPTERS: Chapter[] = [
  { id: 'steps', to: K1 },
  { id: 'track' }, // holds K1 while something else moves
  { id: 'parts', to: K2, until: 0.35 },
  { id: 'glass', to: K3 },
];
const at = (p: Record<string, number>) => filmPose(K0, CHAPTERS, p);
const near = (a: Pose, b: Pose) => (Object.keys(a) as Array<keyof Pose>).every((k) => Math.abs(a[k] - b[k]) < 1e-9);

test('the film is a function of scroll: same progress, same pose, in either direction', () => {
  const p = { steps: 1, track: 1, parts: 0.2 };
  assert.deepEqual(at(p), at(p));
  assert.ok(near(at({}), K0), 'K0 before the first chapter');
  assert.ok(near(at({ steps: 1 }), K1), 'K1 at the end of its chapter');
  assert.ok(near(at({ steps: 1, track: 0.5 }), K1), 'a chapter with no keyframe holds');
  assert.ok(near(at({ steps: 1, track: 1, parts: 0.35 }), K2), 'a move may end early (until)');
  assert.ok(near(at({ steps: 1, track: 1, parts: 1, glass: 1 }), K3));
});

test('every move starts and ends at rest (smootherstep): no jump at a chapter boundary', () => {
  const a = at({ steps: 1, track: 1, parts: 0 });
  const b = at({ steps: 1, track: 1, parts: 0.001 });
  assert.ok(Math.abs(a.az - b.az) < 1e-3, `az jumps by ${b.az - a.az}° (a linear move would jump 0.2°)`);
});

test('damp: converges, never overshoots, and a long pause is capped at 0.1 s', () => {
  let x = 0;
  for (let i = 0; i < 120; i++) x = damp(x, 1, 5, 1 / 60);
  assert.ok(x > 0.999 && x <= 1);
  assert.equal(damp(0, 1, 5, 10), damp(0, 1, 5, 0.1));
});

// a stand-in object: a 46 mm cylinder 170 mm tall with a handle reaching out to +x
const BODY: Vec3[] = [];
for (let a = 0; a < 360; a += 15) for (const y of [0, 0.085, 0.17]) BODY.push([0.046 * Math.sin((a * Math.PI) / 180), y, 0.046 * Math.cos((a * Math.PI) / 180)]);
const OBJECT: Vec3[] = [...BODY, [0.15, 0.07, 0.06], [0.15, 0.08, 0.06]];
const VIEW: View = { w: 1440, h: 836, side: 780 };
const xs = (p: Pose, pts: readonly Vec3[]) => pts.map((pt) => toCanvas(p, VIEW, pt, LENS)).filter(([, y]) => y >= 0 && y <= VIEW.h).map(([x]) => x);

test('besideText: a close-up slides away from the words before it pulls back', () => {
  const text = { side: 'right' as const, edge: 844, gap: 24, margin: 200 };
  const subject: Vec3[] = [[0, 0.096, 0]];
  const close: Pose = K1;
  assert.ok(Math.max(...xs(close, OBJECT)) > 820, 'precondition: the keyframe reaches into the column');
  const q = besideText(close, VIEW, OBJECT, subject, text, LENS);
  assert.ok(Math.max(...xs(q, OBJECT)) <= 820 + 1e-6, 'clear of the column');
  assert.ok(q.radius >= close.radius, 'never closer than the keyframe');
  assert.ok(toCanvas(q, VIEW, subject[0], LENS)[0] >= text.margin - 1e-6, 'the subject stays inside the stage');
  // no room to slide: it pulls back instead
  const tight = besideText(close, VIEW, OBJECT, subject, { ...text, margin: toCanvas(close, VIEW, subject[0], LENS)[0] }, LENS);
  assert.ok(tight.radius > close.radius && Math.abs(tight.ox - close.ox) < 1e-9);
  assert.ok(Math.max(...xs(tight, OBJECT)) <= 820 + 1e-6);
  // a keyframe already clear is left alone; text on the left works the mirror way
  assert.deepEqual(besideText(K2, VIEW, OBJECT, [], { side: 'left', edge: 595, gap: 24, margin: 116 }, LENS), K2);
  const left = besideText({ ...K3, ox: 0.5 }, VIEW, OBJECT, [[0, 0.147, 0]], { side: 'left', edge: 595, gap: 24, margin: 116 }, LENS);
  assert.ok(Math.min(...xs(left, OBJECT)) >= 619 - 1e-6);
});

test('besideText: what the stage crops (above or below it) does not count', () => {
  const low: Vec3[] = [[0.3, -0.5, 0]];
  assert.deepEqual(besideText(K1, VIEW, [...BODY.filter(([x]) => x < 0), ...low], [], { side: 'right', edge: 844, gap: 24, margin: 0 }, LENS), K1);
});
