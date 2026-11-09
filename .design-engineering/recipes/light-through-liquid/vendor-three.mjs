// vendor-three.mjs — DEOS recipe light-through-liquid (from sites/verre/tools/vendor-three.mjs).
// Self-hosts three.js in a static site (no bundler): <out>/three.core.min.js + three.module.min.js + three.LICENSE.txt.
// three 0.187 ships no minified ES build (build/: three.cjs, three.core.js, three.module.js, three.tsl.js,
// three.webgpu*.js), so it minifies them with the terser that Next.js ships precompiled: no new install.
//
// Usage: node vendor-three.mjs <node_modules that holds three@VERSION and next> <out dir> [version]
//   e.g. node vendor-three.mjs sites/riser/node_modules sites/verre/site/vendor 0.187.0
// Then: <script type="module"> import('/vendor/three.module.min.js') — three.module imports ./three.core.min.js.
import { createRequire } from 'node:module';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [modules, outDir, pin = '0.187.0'] = process.argv.slice(2);
if (!modules || !outDir) {
  console.error('usage: node vendor-three.mjs <node_modules> <out dir> [version]');
  process.exit(2);
}
const nm = resolve(modules);
const require = createRequire(import.meta.url);
const { minify } = require(join(nm, 'next/dist/compiled/terser'));
const three = join(nm, 'three');
const version = JSON.parse(readFileSync(join(three, 'package.json'), 'utf8')).version;
// the pin: the vendored file must be the version the site's code and the recipe were checked against
if (version !== pin) throw new Error(`expected three ${pin}, found ${version}`);

const out = resolve(outDir);
mkdirSync(out, { recursive: true });
for (const f of ['three.core.js', 'three.module.js']) {
  const src = readFileSync(join(three, 'build', f), 'utf8');
  const { code } = await minify(src, { module: true, compress: true, mangle: true });
  // three.module.js imports './three.core.js': point it at the minified twin, or the page loads both copies
  const fixed = code.replaceAll('"./three.core.js"', '"./three.core.min.js"').replaceAll("'./three.core.js'", "'./three.core.min.js'");
  if (f === 'three.module.js' && !fixed.includes('./three.core.min.js')) throw new Error('core import not rewritten');
  writeFileSync(join(out, f.replace('.js', '.min.js')), `/* three.js ${version} · MIT · https://threejs.org/ */\n${fixed}`);
}
copyFileSync(join(three, 'LICENSE'), join(out, 'three.LICENSE.txt'));
console.log(`three ${version} vendored into ${out}`);
