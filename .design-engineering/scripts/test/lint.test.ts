import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lintSource } from '../lib/lint.ts';

const colors = (file: string, src: string) => lintSource(file, src).filter((i) => i.rule === 'hardcoded-color').map((i) => i.line);

test('hardcoded-color fires where colour is applied', () => {
  assert.deepEqual(colors('a.html', '<i style="background:#fff"></i>'), [1]);
  assert.deepEqual(colors('a.html', '<style>\n  .x { color: #123456; }\n</style>'), [2]);
  assert.deepEqual(colors('a.tsx', '<div className="bg-[#ff0000] p-4" />'), [1]);
  assert.deepEqual(colors('a.tsx', "const s = { color: '#ff0000' };"), [1]);
  assert.deepEqual(colors('a.css', '.x { color: #123456; }'), [1]);
  assert.deepEqual(colors('a.svg.tsx', '<path fill="#ff0000" d="M0 0" />'), [1]);
});

test('hardcoded-color stays quiet on tokens and on colour values written as visible text', () => {
  assert.deepEqual(colors('a.css', '.x { color: var(--ink); }'), []);
  assert.deepEqual(colors('tokens.css', ':root { --ink: #26201c; }'), []);
  // a palette swatch documents its value in text; the styling itself uses a variable
  assert.deepEqual(colors('tile.html', '<div class="sw"><i style="background:var(--paper)"></i><b>paper #f4f0e7</b></div>'), []);
  assert.deepEqual(colors('a.tsx', '<p className="caption">Ink is #26201c on paper</p>'), []);
  // declaring a custom property is not using a colour (usage is checked here and by the runtime token census)
  assert.deepEqual(colors('tile.html', '<style>\n  :root { --paper: oklch(0.955 0.012 85); --ink: #26201c; }\n  .x { color: var(--ink); }\n</style>'), []);
  assert.deepEqual(colors('tile.html', '<style>\n  .cap { color: oklch(0.97 0.01 85); }\n</style>'), [2]);
});
