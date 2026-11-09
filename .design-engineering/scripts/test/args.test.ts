import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseSize } from '../lib/args.ts';

// `frames render --size 960×540` (the × the READMEs print) used to launch a browser, then die on
// "viewport.width: expected integer, got float NaN". A size is parsed up front, with either separator.
test('parseSize accepts WxH and W×H, and rejects anything else with the value in the message', () => {
  assert.deepEqual(parseSize('960x540'), [960, 540]);
  assert.deepEqual(parseSize('960×540'), [960, 540]);
  assert.deepEqual(parseSize(' 1920X1080 '), [1920, 1080]);
  assert.throws(() => parseSize('960'), /960/);
  assert.throws(() => parseSize('0x540'), /0x540/);
});
