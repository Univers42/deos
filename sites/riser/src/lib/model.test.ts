import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { project } from './camera.ts';
import { cubicBezier, parseDuration, parseEase } from './ease.ts';
import { meshTop, nodeCentre, radialExtent, readGltf } from './glb.ts';
import { angleReadout, GRADUATIONS, heroShot, M, readout, RISE_MAX_ML, riseMm, riseVolume } from './model.ts';
import { partSizes } from './sizes.ts';
import { callouts, sealOnExploded, sectionShot } from './section.ts';
import { heroOverlay } from './stage.ts';
import { finishWords, parseFinish } from '../content/finishes.ts';

const GLB = new URL('../../public/models/riser.glb', import.meta.url).pathname;
const gltf = readGltf(GLB);
const STILLS = new URL('../../design/assets/raw/stills/', import.meta.url);

test('the rise rule: 4.881 ml per mm puts the four printed lines where riser.model.json says they are', () => {
  assert.equal(M.chamber_ml_per_mm, 4.881);
  const g50 = M.graduations['50'];
  for (const g of GRADUATIONS) {
    const expected = g50 + (g.ml - 50) / M.chamber_ml_per_mm;
    assert.ok(Math.abs(g.heightMm - expected) < 0.02, `${g.ml} ml line at ${g.heightMm} mm, rule says ${expected.toFixed(2)} mm`);
  }
  assert.deepEqual(GRADUATIONS.map((g) => g.ml), [50, 100, 150, 200]);
});

test('the printed lines in the GLB sit at the manifest heights (tick_* nodes)', () => {
  for (const g of GRADUATIONS) {
    const y = nodeCentre(gltf, `tick_${g.ml}`)[1] * 1000;
    assert.ok(Math.abs(y - g.heightMm) < 0.1, `tick_${g.ml} at ${y.toFixed(2)} mm, manifest ${g.heightMm} mm`);
  }
});

test('Watch it rise: the readout equals the line the coffee reaches, within ±1 ml (AC-S1)', () => {
  const coffee = gltf.nodes.find((n) => n.name === 'coffee');
  assert.ok(coffee?.translation, 'coffee node has a translation (its origin is the chamber floor)');
  const floorMm = coffee.translation[1] * 1000;
  const fullMm = (meshTop(gltf, 'coffee') - coffee.translation[1]) * 1000; // height at scale.y = 1
  // the coffee mesh is 150 ml tall at scale 1, by the same rule as the lines
  assert.ok(Math.abs(fullMm - riseMm(RISE_MAX_ML)) < 0.05, `coffee mesh ${fullMm.toFixed(2)} mm tall, rule says ${riseMm(150).toFixed(2)} mm`);
  for (const g of GRADUATIONS.filter((x) => x.ml <= RISE_MAX_ML)) {
    const p = g.ml / RISE_MAX_ML; // scroll progress where the readout shows this line
    const v = riseVolume(p);
    const surfaceMm = floorMm + fullMm * (v / RISE_MAX_ML); // coffee.scale.y = V / 150
    const offMl = (surfaceMm - g.heightMm) * M.chamber_ml_per_mm;
    assert.ok(Math.abs(offMl) <= 1, `${g.ml} ml line: surface ${surfaceMm.toFixed(2)} mm vs line ${g.heightMm} mm (${offMl.toFixed(2)} ml)`);
    assert.equal(readout(v), `${g.ml}.0 ml`);
  }
  // never above 150, never below 0, monotonic
  assert.equal(readout(riseVolume(-0.5)), '0.0 ml');
  assert.equal(readout(riseVolume(1.7)), '150.0 ml');
  for (let i = 1; i <= 100; i++) assert.ok(riseVolume(i / 100) >= riseVolume((i - 1) / 100));
});

test('part diameters: the manifest and the GLB agree (the GLB stands in until the re-export)', () => {
  const s = partSizes(GLB);
  assert.deepEqual({ lid: s.lid, seal: s.seal, plate: s.plate, flange: s.flange }, { lid: 87.2, seal: 83.6, plate: 68.0, flange: 86.8 });
  const g = readGltf(GLB);
  const meshes = { lid: 'lid_shell', seal: 'gasket', plate: 'filter_plate', flange: 'basket_shell' } as const;
  for (const [k, mesh] of Object.entries(meshes) as Array<[keyof typeof meshes, string]>) {
    const measured = Math.round(2 * radialExtent(g, mesh) * 10000) / 10;
    assert.equal(measured, s[k], `${k}: GLB ${measured} mm vs ${s.source[k]} ${s[k]} mm`);
  }
});

test('the turn readout wraps', () => {
  assert.equal(angleReadout(0), '0°');
  assert.equal(angleReadout(-45), '315°');
  assert.equal(angleReadout(405), '45°');
  assert.equal(angleReadout(-0.2), '0°');
});

test('every figure the copy prints is the manifest value (AC-C4 spot-check list)', async () => {
  const { SPEC, PARTS, RISE, HERO, MATERIALS, BREW } = await import('../content/copy.ts');
  const spec = Object.fromEntries(SPEC.rows.map((r) => [r.label, r.value]));
  assert.equal(spec['Height, assembled'], '174.4 mm');
  assert.equal(spec['Width, with handle'], '183.2 mm');
  assert.equal(spec['Depth'], '92.1 mm');
  assert.equal(spec['Boiler, at the base'], 'Ø 92.0 mm');
  assert.equal(spec['Glass chamber'], 'Ø 84.0 mm outside, 2.2 mm wall, 71.6 mm tall');
  assert.equal(spec['Water, to the valve'], '180.0 ml');
  assert.equal(spec['Funnel basket'], '96.6 ml');
  assert.equal(spec['Glass chamber, to the top of the column'], '236.7 ml');
  assert.equal(spec['Printed lines'], '50 · 100 · 150 · 200 ml');
  assert.equal(spec['Parts'], '5, every one unscrews');
  assert.equal(HERO.height, '174.4 mm');
  assert.match(RISE.steps[0].body, /: 180\.0 ml\./);
  assert.match(RISE.steps[1].body, /holds 96\.6 ml\./);
  assert.equal(RISE.note[0], 'The lines are printed where 50, 100, 150 and 200 ml are. The glass holds 236.7 ml below the top of the column.');
  assert.equal(MATERIALS.glassCaption, 'Render — 2.2 mm borosilicate wall, the steel column, the lines at 50, 100, 150 and 200 ml.');
  assert.equal(MATERIALS.handleCaption, 'Render — walnut handle on a steel ferrule, tilted 10°; the brass valve below.');
  assert.equal(BREW.labels.water, 'water, 180.0 ml');
  const parts = PARTS.list(partSizes(GLB));
  assert.deepEqual(parts.map((p) => p.size), ['Ø 87.2 mm', 'Ø 84.0 mm', 'Ø 83.6 mm', '96.6 ml', '180.0 ml to the valve']);
});

test('spare parts sizes come from the manifest', async () => {
  const { CARE } = await import('../content/copy.ts');
  assert.deepEqual(CARE.parts(partSizes(GLB)).map((p) => p.size), [
    'Ø 87.2 mm',
    'Ø 84.0 mm, 71.6 mm tall',
    '86.0 mm',
    'Ø 83.6 mm',
    'Ø 68.0 mm',
    '96.6 ml, flange Ø 86.8 mm',
    '180.0 ml to the valve',
  ]);
});

test('the stage shows the object large enough (ART_DIRECTION checklist #2)', () => {
  const ticks = Object.fromEntries(GRADUATIONS.map((g) => [g.ml, nodeCentre(gltf, `tick_${g.ml}`)]));
  const o = heroOverlay(ticks);
  const span = o.dimBase - o.dimTop;
  assert.ok(span * 780 >= 0.55 * 900, `desktop: object ${(span * 780).toFixed(0)} px of 900`);
  assert.ok(span * 388 >= 250, `phone: object ${(span * 388).toFixed(0)} px`);
  // the printed lines climb the glass in order, on its left half (the side the labels sit)
  const ys = o.ticks.map((t) => t.at[1]);
  assert.ok(ys.every((y, i) => i === 0 || y < ys[i - 1]), 'higher ml, higher on screen');
  assert.ok(o.ticks.every((t) => t.at[0] > 0.3 && t.at[0] < 0.5));
});

test('poster parity: the TS camera lands model points where Blender put them (AC-V5)', (t) => {
  const files = fs.existsSync(STILLS) ? fs.readdirSync(STILLS).filter((f) => /^(poster-.*|brew-150|section)\.json$/.test(f)) : [];
  if (!files.length) {
    t.skip('no hero still JSON in design/assets/raw/stills yet (SKIP, not PASS)');
    return;
  }
  const ticks = Object.fromEntries(GRADUATIONS.map((g) => [`tick_${g.ml}`, nodeCentre(gltf, `tick_${g.ml}`)]));
  const points: Record<string, readonly [number, number, number]> = { base_axis: [0, 0, 0], top_knob: [0, M.height_mm / 1000, 0], ...ticks };
  for (const f of files) {
    const meta = JSON.parse(fs.readFileSync(new URL(f, STILLS), 'utf8')) as { res: [number, number]; camera: { elevation_deg: number }; projections_xy_fraction: Record<string, [number, number]> };
    // the hero framing; the cutaway is the same shot from 4° (riser.py SHOTS), which sectionShot() mirrors
    const shot = f === 'section.json' ? sectionShot(meta.res[0] / meta.res[1]) : heroShot(meta.res[0] / meta.res[1]);
    assert.equal(shot.elevationDeg, meta.camera.elevation_deg, `${f}: elevation`);
    for (const [name, expected] of Object.entries(meta.projections_xy_fraction)) {
      const p = points[name];
      if (!p) continue;
      const got = project(shot, p);
      // 0.002 of 780 px = 1.6 px; ticks are bound centres of an arc, a little inside the glass surface
      const tol = name.startsWith('tick') ? 0.004 : 0.002;
      assert.ok(Math.abs(got[0] - expected[0]) < tol && Math.abs(got[1] - expected[1]) < tol, `${f} ${name}: TS ${got.map((v) => v.toFixed(4))} vs Blender ${expected}`);
    }
  }
});

test('motion tokens parse; the out-expo curve is the token, not an approximation', () => {
  const outExpo = parseEase('cubic-bezier(0.16, 1, 0.3, 1)');
  const direct = cubicBezier(0.16, 1, 0.3, 1);
  assert.equal(outExpo(0), 0);
  assert.equal(outExpo(1), 1);
  assert.ok(Math.abs(outExpo(0.5) - direct(0.5)) < 1e-9);
  assert.ok(outExpo(0.25) > 0.75, 'expo-out is mostly done after a quarter of its time');
  assert.equal(parseDuration('900ms'), 0.9);
  assert.equal(parseDuration('0.6s'), 0.6);
});

test('finish query: invalid or missing values fall back to steel and walnut', () => {
  assert.deepEqual(parseFinish('?body=graphite&wood=ash'), { body: 'graphite', wood: 'ash' });
  assert.deepEqual(parseFinish('?body=gold&wood='), { body: 'steel', wood: 'walnut' });
  assert.deepEqual(parseFinish(''), { body: 'steel', wood: 'walnut' });
  assert.equal(finishWords({ body: 'graphite', wood: 'walnut' }), 'Graphite and walnut');
});

test('/brew/ cutaway labels: on their features, inside the frame, clear of each other', () => {
  const c = callouts((name) => nodeCentre(gltf, name)[1]);
  assert.deepEqual(c.map((l) => l.text), ['water, 180.0 ml', 'funnel basket', 'column', 'glass chamber']);
  for (const l of c) {
    assert.ok(l.at.every((v) => v > 0.1 && v < 0.9), `${l.key} at ${l.at}`);
    assert.ok(l.side === 'left' ? l.at[0] <= 0.5 : l.at[0] >= 0.5, `${l.key} on its side`);
  }
  const ys = c.map((l) => l.at[1]);
  assert.ok(ys[0] > ys[1] && ys[2] < ys[1], 'water lowest, then the basket, the column above');
  for (const side of ['left', 'right'] as const) {
    const s = c.filter((l) => l.side === side).map((l) => l.at[1]);
    assert.ok(Math.abs(s[0] - s[1]) > 0.04, `${side} labels at least 0.04 of the frame apart`);
  }
});

test('/care/ seal crop: the seal sits between the basket and the glass on the exploded still', () => {
  const c = (name: string) => nodeCentre(gltf, name);
  const [x, y] = sealOnExploded(c);
  assert.ok(Math.abs(x - 0.5) < 0.01, `on the axis: ${x}`);
  assert.ok(y > 0.3 && y < 0.8, `inside the frame: ${y}`);
});
