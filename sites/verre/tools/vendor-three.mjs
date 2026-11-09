// Vendors three.js into the static site: site/vendor/three.{core,module}.min.js + LICENSE.
// Source: the exact three@0.187.0 already installed for riser (same pinned version; approved by dlesieur 2026-11-09).
// Minifier: the terser that Next.js ships precompiled (no new install). Run: node sites/verre/tools/vendor-three.mjs
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const riser = join(here, '../../riser/node_modules');
const require = createRequire(import.meta.url);
const { minify } = require(join(riser, 'next/dist/compiled/terser'));
const three = join(riser, 'three');
const version = JSON.parse(readFileSync(join(three, 'package.json'), 'utf8')).version;
if (version !== '0.187.0') throw new Error(`expected three 0.187.0, found ${version}`);

const out = join(here, '../site/vendor');
mkdirSync(out, { recursive: true });
for (const f of ['three.core.js', 'three.module.js']) {
  const src = readFileSync(join(three, 'build', f), 'utf8');
  const { code } = await minify(src, { module: true, compress: true, mangle: true });
  const fixed = code.replaceAll('"./three.core.js"', '"./three.core.min.js"').replaceAll("'./three.core.js'", "'./three.core.min.js'");
  if (f === 'three.module.js' && !fixed.includes('./three.core.min.js')) throw new Error('core import not rewritten');
  writeFileSync(join(out, f.replace('.js', '.min.js')), `/* three.js ${version} · MIT · https://threejs.org/ */\n${fixed}`);
}
copyFileSync(join(three, 'LICENSE'), join(out, 'three.LICENSE.txt'));
console.log(`three ${version} vendored into ${out}`);
