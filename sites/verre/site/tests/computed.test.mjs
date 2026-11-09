// Every figure the site computes or quotes, checked against its source (node --test, no dependencies).
// Sources: design/assets/facts.json (written by blender/verre.py --facts), design/tokens.json,
// design/PAGE_SPECIFICATIONS.md (the shared list) and ACCEPTANCE_CRITERIA C2 and D1.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tonight, parisClock } from '../ui/status.js';
import { nearestGlass, readoutText, FLIGHT } from '../motion/readout.js';

const at = (f) => new URL(f, import.meta.url);
const text = (f) => readFileSync(at(f), 'utf8');
const facts = JSON.parse(text('../../design/assets/facts.json'));
const tokens = JSON.parse(text('../../design/tokens.json'));
const spec = text('../../design/PAGE_SPECIFICATIONS.md');
const home = text('../index.html');
const list = text('../list/index.html');

const wine = (no) => facts.wines.find((w) => w.no === Number(no));

test('D1: the tonight status at the six Paris times of ACCEPTANCE_CRITERIA', () => {
  const cases = [
    ['2026-11-10T16:00:00Z', 'Open tonight · 18:00–00:30'], // Tuesday 17:00 Paris (CET, UTC+1)
    ['2026-11-12T19:00:00Z', 'Open now · until 00:30'], // Thursday 20:00
    ['2026-11-14T23:15:00Z', 'Open now · until 00:30'], // Sunday 00:15, Saturday's session
    ['2026-11-15T19:00:00Z', 'Closed tonight · back Tuesday 18:00'], // Sunday 20:00
    ['2026-11-16T22:00:00Z', 'Closed tonight · back Tuesday 18:00'], // Monday 23:00
    ['2026-11-11T00:00:00Z', 'Open tonight · 18:00–00:30'], // Wednesday 01:00
  ];
  for (const [iso, expected] of cases) assert.equal(tonight(parisClock(new Date(iso))).full, expected, iso);
  // summer time: Tuesday 17:00 Paris is 15:00 UTC in July
  assert.equal(tonight(parisClock(new Date('2026-07-14T15:00:00Z'))).full, 'Open tonight · 18:00–00:30');
  assert.equal(tonight(parisClock(new Date('2026-11-12T19:00:00Z'))).short, 'Open');
  assert.equal(tonight(parisClock(new Date('2026-11-15T19:00:00Z'))).short, 'Closed');
});

test('C2: the readout names the glass nearest the camera', () => {
  const cases = [[0.05, '01', 93], [0.30, '06', 79], [0.45, '08', 68], [0.56, '10', 64], [0.70, '13', 37], [0.95, '18', 8]];
  for (const [u, no, pct] of cases) {
    const g = FLIGHT[nearestGlass(u)];
    assert.equal(g.no, no, `u = ${u}`);
    assert.equal(g.pct, pct, `u = ${u}`);
  }
  assert.equal(readoutText(2), 'No. 08 · Grenache gris, Roussillon · 68% of the candle comes through');
});

test('the six readouts come from facts.json (round(100 × candle_through_12cl), grape and place)', () => {
  const flight = facts.wines.filter((w) => w.in_flight);
  assert.equal(flight.length, FLIGHT.length);
  flight.forEach((w, k) => {
    assert.equal(FLIGHT[k].no, String(w.no).padStart(2, '0'));
    assert.equal(FLIGHT[k].name, `${w.grape}, ${w.place}`);
    assert.equal(FLIGHT[k].pct, Math.round(100 * w.candle_through_12cl));
  });
});

test('the caption u-ranges in index.html are the switch points of the camera path', () => {
  const ranges = [...home.matchAll(/data-seq-from="([\d.]+)" data-seq-to="([\d.]+)"/g)].map((m) => [Number(m[1]), Number(m[2])]);
  assert.equal(ranges.length, 6);
  ranges.forEach(([from, to], k) => {
    assert.equal(nearestGlass((from + to) / 2), k, `caption ${k} midpoint`);
    if (k > 0) {
      // the exact switch: x = −0.60 + 0.24(k − ½), e = (x + 0.66) ÷ 1.32, u = acos(1 − 2e) ÷ π
      const e = (-0.6 + 0.24 * (k - 0.5) + 0.66) / 1.32;
      const u = Math.acos(1 - 2 * e) / Math.PI;
      assert.ok(Math.abs(from - u) < 0.002, `caption ${k} starts at ${from}, the switch is ${u.toFixed(4)}`);
    }
  });
  // and every caption's own readout line matches the computed text
  FLIGHT.forEach((_, k) => assert.ok(home.includes(readoutText(k)), `readout ${k} in the HTML`));
});

test('the 18 wine colours are the facts\' swatch_linear, sRGB-encoded (tokens, spec table)', () => {
  const enc = (c) => Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055));
  const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const specColours = Object.fromEntries([...spec.matchAll(/^\| (\d\d) \|.*\| (#[0-9a-f]{6}) \| \d+% \|$/gm)].map((m) => [m[1], m[2]]));
  for (const w of facts.wines) {
    const no = String(w.no).padStart(2, '0');
    const token = tokens.color.wine[no].$value;
    const expected = w.swatch_linear.map(enc);
    hex(token).forEach((v, i) => assert.ok(Math.abs(v - expected[i]) <= 1, `wine ${no} channel ${i}: token ${v}, computed ${expected[i]}`));
    assert.equal(specColours[no], token, `wine ${no}: spec table vs token`);
  }
});

test('the list page shows the 18 wines of the spec table, in order, with their prices', () => {
  const specRows = [...spec.matchAll(/^\| (\d\d) \| ([^|]+?) \| ([^|]+?) \| ([^|]+?) \| ([^|]+?) \| #[0-9a-f]{6} \| \d+% \|$/gm)].map((m) => m.slice(1, 6));
  const pageRows = [...list.matchAll(/<td class="wines__no">(\d\d)<\/td>.*?<span class="name">([^<]+)<\/span><\/td><td class="wines__how">([^<]+)<\/td><td class="wines__price">([^<]+)<\/td><td class="wines__price">([^<]+)<\/td>/g)].map((m) => m.slice(1, 6));
  assert.deepEqual(pageRows, specRows);
  assert.deepEqual(pageRows.map((r) => r[0]), Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(2, '0')));
  for (const [no] of pageRows) assert.ok(list.includes(`var(--color-wine-${no})`), `drop ${no}`);
});

test('the numbers in the copy match facts.json (ASSET_PLAN "Numbers the copy quotes")', () => {
  const g = facts.glass;
  const halfUp = (x) => Math.floor(x + 0.5);
  const glassCopy = `206 mm tall, with a bowl ${halfUp(g.bowl_max_diameter_mm)} mm across and a rim of ${halfUp(g.rim_diameter_mm)} mm. A 6 cl taste fills it ${halfUp(g.fill_6cl_mm)} mm deep; a 12 cl glass, ${halfUp(g.fill_12cl_mm)} mm. Filled to the brim it would hold ${halfUp(g.brim_volume_ml)} ml.`;
  assert.equal(halfUp(g.height_mm), 206);
  assert.ok(list.includes(glassCopy), glassCopy);
  const note = `${(facts.light.candle_K).toLocaleString('en').replace(',', ' ')} K candle’s light that passes through the ${halfUp(g.path_12cl_mm)} mm of wine across a 12 cl glass`;
  assert.ok(home.includes(note), note);
  assert.ok(home.includes(`candles at ${(facts.light.candle_K).toLocaleString('en').replace(',', ' ')} K`));
  // the 19 mm counter slab: verre.py, SLAB = 0.019 (metres)
  assert.match(text('../../design/assets/blender/verre.py'), /^SLAB = 0\.019\b/m);
  assert.ok(home.includes('19 mm of float glass'));
});
