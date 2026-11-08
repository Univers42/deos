import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseColor, contrast, toHex, composite } from '../lib/color.ts';

test('parses hex, rgb, hsl, oklch', () => {
  assert.deepEqual(parseColor('#fff'), { r: 255, g: 255, b: 255, a: 1 });
  assert.equal(toHex(parseColor('rgb(18 52 86)')!), '#123456');
  assert.equal(toHex(parseColor('rgba(18, 52, 86, 0.5)')!), '#12345680');
  assert.equal(toHex(parseColor('hsl(0 100% 50%)')!), '#ff0000');
  // oklch(0.628 0.2577 29.23) is sRGB red within rounding
  const red = parseColor('oklch(0.628 0.2577 29.23)')!;
  assert.ok(red.r > 250 && red.g < 5 && red.b < 5, JSON.stringify(red));
  assert.equal(toHex(parseColor({ colorSpace: 'srgb', components: [0, 0, 1] })!), '#0000ff');
  assert.equal(parseColor('not-a-colour'), null);
});

test('WCAG contrast matches reference values', () => {
  assert.equal(Math.round(contrast(parseColor('#000')!, parseColor('#fff')!) * 100) / 100, 21);
  assert.equal(Math.round(contrast(parseColor('#777')!, parseColor('#fff')!) * 100) / 100, 4.48);
});

test('translucent text is composited before measuring', () => {
  const half = parseColor('rgba(0,0,0,0.5)')!;
  const white = parseColor('#fff')!;
  assert.equal(toHex(composite(half, white)), '#808080');
  assert.ok(contrast(half, white) < 4.5);
});
