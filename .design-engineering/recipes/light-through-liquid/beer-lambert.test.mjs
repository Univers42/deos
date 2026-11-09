// node --test .design-engineering/recipes/light-through-liquid/beer-lambert.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { attenuation, blackbody, luminousThrough, toSrgb8, transmittance, whiteBalance } from './beer-lambert.js';

// The six wines of VERRE's flight: sigma_per_m from sites/verre/site/data/flight-scene.json (written by
// design/assets/generative/flight_scene.py from facts.json), and the readout percentages its site prints.
const FLIGHT = [
  { sigma: [0.767, 1.21, 5.945], pct: 93 },
  { sigma: [1.681, 5.895, 19.868], pct: 79 },
  { sigma: [2.459, 10.571, 29.845], pct: 68 },
  { sigma: [2.191, 13.895, 20.389], pct: 64 },
  { sigma: [6.997, 38.0, 40.134], pct: 37 },
  { sigma: [26.824, 85.267, 65.2], pct: 8 },
];
const PATH = 0.0711; // m: across a 12 cl pour, through the middle of its depth (flight-scene.json path_m)
const CANDLE = [1.0, 0.2305, 0.0]; // 1 850 K, linear (flight-scene.json candles[0].light.rgb_linear)

test('Beer–Lambert: T = exp(−σd), multiplicative over path, 1 at zero path', () => {
  assert.deepEqual(transmittance([3, 0, 10], 0), [1, 1, 1]);
  const [a] = transmittance([5], 0.02);
  const [b] = transmittance([5], 0.04);
  assert.ok(Math.abs(a * a - b) < 1e-12, 'two 2 cm layers transmit what one 4 cm layer does');
  assert.ok(Math.abs(transmittance([2], 0.5)[0] - Math.exp(-1)) < 1e-12);
});

// three: coefficient = −log(attenuationColor) / attenuationDistance; T = exp(−coefficient · d)
const shaderT = (color, distance, d) => color.map((c) => Math.exp((Math.log(c) / distance) * d));

test('attenuation(σ, path) reproduces exp(−σd) through three.js\'s shader formula, for every wine', () => {
  for (const { sigma } of FLIGHT) {
    const a = attenuation(sigma, PATH);
    const t = transmittance(sigma, PATH);
    shaderT(a.attenuationColor, a.attenuationDistance, PATH).forEach((x, i) => assert.ok(Math.abs(x - t[i]) < 1e-9, `channel ${i}`));
    assert.ok(a.attenuationColor.every((c) => c > 1e-3), 'well above 0: log(0) is −∞ in the shader');
  }
});

test('the 1 m pitfall: exp(−σ) rounded to 6 decimals caps σ at 13.8/m and greys the dark wines', () => {
  const darkest = FLIGHT[5].sigma;
  const stored = darkest.map((s) => Math.max(Math.round(Math.exp(-s) * 1e6) / 1e6, 1e-6)); // all three channels → 1e-6
  const live = shaderT(stored, 1, PATH);
  const truth = transmittance(darkest, PATH);
  assert.ok(Math.abs(live[1] - 0.3745) < 1e-3 && truth[1] < 0.003, `green: live ${live[1]} vs Beer–Lambert ${truth[1]}`);
});

test('a larger σ is darker, and the flight runs pale to dark in luminance', () => {
  assert.ok(transmittance([9], PATH)[0] < transmittance([3], PATH)[0]);
  const y = FLIGHT.map(({ sigma }) => luminousThrough(sigma, PATH, CANDLE));
  y.forEach((v, i) => i && assert.ok(v < y[i - 1], `wine ${i} is not darker than wine ${i - 1}`));
});

test('the readout numbers are the Beer–Lambert share of the candle (VERRE prints 93 … 8 %)', () => {
  for (const { sigma, pct } of FLIGHT) assert.equal(Math.round(100 * luminousThrough(sigma, PATH, CANDLE)), pct);
});

test('blackbody: max channel 1, a candle is red > green > blue, a hotter source is bluer', () => {
  for (const k of [1850, 2700, 3800, 6500]) assert.equal(Math.max(...blackbody(k)), 1);
  const [r, g, b] = blackbody(1850);
  assert.ok(r > g && g > b, `1850 K: ${[r, g, b]}`);
  assert.ok(blackbody(6500)[2] > blackbody(2700)[2]);
  // the candle VERRE stores was written by the Python twin of this function
  blackbody(1850).forEach((c, i) => assert.ok(Math.abs(c - CANDLE[i]) < 2e-3, `channel ${i}: ${c} vs ${CANDLE[i]}`));
});

test('white balance divides by the white point: a light at the white point becomes neutral', () => {
  whiteBalance(blackbody(3800), 3800).forEach((c) => assert.ok(Math.abs(c - 1) < 1e-9));
  const [r, g, b] = whiteBalance(blackbody(1850), 3800);
  assert.ok(r === 1 && g > blackbody(1850)[1] && b >= 0, 'a 1 850 K candle under a 3 800 K balance is still warm, but less so');
});

test('sRGB encoding: 0 → 0, 1 → 255, 18% grey → 118', () => {
  assert.equal(toSrgb8(0), 0);
  assert.equal(toSrgb8(1), 255);
  assert.equal(toSrgb8(0.18), 118);
});
