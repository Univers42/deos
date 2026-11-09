import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildCss, checkTokens, flatten, resolve } from '../lib/tokens.ts';

const tree = {
  color: {
    $type: 'color',
    ink: { 900: { $value: '#14110f' } },
    paper: { $value: 'oklch(0.97 0.01 85)' },
    text: { $value: '{color.ink.900}' },
    faint: { $value: '#b9b4ad' },
  },
  font: { $type: 'fontFamily', display: { $value: ['Fraunces', 'Georgia', 'serif'] }, body: { $value: 'Instrument Sans' } },
  text: { $type: 'dimension', sm: { $value: { value: 14, unit: 'px' } }, base: { $value: '1rem' }, display: { $value: { value: 96, unit: 'px' } } },
  spacing: { $type: 'dimension', 1: { $value: '4px' }, 2: { $value: '8px' }, odd: { $value: '7px' } },
  ease: { $type: 'cubicBezier', 'out-expo': { $value: [0.16, 1, 0.3, 1] } },
  duration: { $type: 'duration', fast: { $value: { value: 160, unit: 'ms' } } },
  shadow: { $type: 'shadow', lift: { $value: [{ offsetX: 0, offsetY: 1, blur: 2, spread: 0, color: 'rgba(20,17,15,0.12)' }, { offsetX: 0, offsetY: 8, blur: 24, spread: -4, color: 'rgba(20,17,15,0.18)' }] } },
  $extensions: { 'deos.contrast': [{ fg: '{color.text}', bg: '{color.paper}', min: 4.5, use: 'body' }, { fg: '{color.faint}', bg: '{color.paper}', min: 4.5, use: 'captions' }] },
};

test('flattens with inherited $type and kebab names', () => {
  const toks = flatten(tree);
  const names = toks.map((t) => t.name);
  assert.ok(names.includes('--color-ink-900'));
  assert.ok(names.includes('--ease-out-expo'));
  assert.equal(toks.find((t) => t.name === '--font-display')!.type, 'fontFamily');
});

test('resolves aliases and rejects cycles', () => {
  const toks = resolve(flatten(tree));
  assert.equal(toks.find((t) => t.name === '--color-text')!.value, '#14110f');
  assert.throws(() => resolve(flatten({ a: { $type: 'color', x: { $value: '{a.y}' }, y: { $value: '{a.x}' } } })), /cycle/);
  assert.throws(() => resolve(flatten({ a: { $type: 'color', x: { $value: '{a.nope}' } } })), /missing token/);
});

test('emits :root and Tailwind @theme CSS', () => {
  const { rootCss, themeCss } = buildCss(tree);
  assert.match(rootCss, /:root \{/);
  assert.match(themeCss, /@theme \{/);
  assert.match(rootCss, /--font-display: Fraunces, Georgia, serif;/);
  assert.match(rootCss, /--font-body: "Instrument Sans";/);
  assert.match(rootCss, /--color-paper: oklch\(0\.97 0\.01 85\);/);
  assert.match(rootCss, /--ease-out-expo: cubic-bezier\(0\.16, 1, 0\.3, 1\);/);
  assert.match(rootCss, /--duration-fast: 160ms;/);
  assert.match(rootCss, /--shadow-lift: 0px 1px 2px 0px #14110f1f, 0px 8px 24px -4px #14110f2e;/);
});

test('checks contrast pairs, spacing grid and scale span', () => {
  const { issues, contrast } = checkTokens(tree);
  assert.equal(contrast.length, 2);
  assert.ok(contrast[0].pass, 'ink on paper passes');
  assert.ok(!contrast[1].pass, 'faint on paper fails');
  assert.ok(issues.some((i) => i.level === 'error' && /faint/.test(i.message)));
  assert.ok(issues.some((i) => /off a 2px grid: spacing\.odd/.test(i.message)));
  assert.ok(!issues.some((i) => /type scale spans only/.test(i.message)), '14→96px spans 6.9×');
});

test('fluid type: the scale span reads the maximum of clamp() sizes', () => {
  const fluid = {
    color: { $type: 'color', ink: { $value: '#222' } }, font: { $type: 'fontFamily', text: { $value: ['Georgia'] } }, spacing: { $type: 'dimension', md: { $value: '16px' } },
    text: { $type: 'dimension', caption: { $value: '12px' }, ui: { $value: '15px' }, body: { $value: 'clamp(17px, 0.95rem + 0.25vw, 19px)' }, h1: { $value: 'clamp(52px, 7.4vw, 128px)' } },
  };
  assert.ok(!checkTokens(fluid).issues.some((i) => /type scale spans only/.test(i.message)), '12px → clamp(…, 128px) spans 10.7×');
  const flat = { ...fluid, text: { $type: 'dimension', caption: { $value: '12px' }, ui: { $value: '15px' }, h1: { $value: 'clamp(16px, 2vw, 20px)' } } };
  assert.ok(checkTokens(flat).issues.some((i) => /type scale spans only 1\.67×/.test(i.message)), '12px → clamp(…, 20px) spans 1.67×');
});
