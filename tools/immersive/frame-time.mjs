// node perf.mjs <w> <h> "<query>" [shots-prefix]   frame time per chapter with the place pinned
import { createRequire } from 'module';
const require = createRequire(new URL('../../package.json', import.meta.url));
const pw = require('playwright');
const [,, w, h, q, shots] = process.argv;
const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: +w, height: +h } });
const logs = []; p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') logs.push(m.text().slice(0, 200)); }); p.on('pageerror', e => logs.push('ERR ' + e.message));
await p.goto(`${process.env.PAGE || 'http://localhost:4400/site/index.html'}?fps&${q}`); await p.waitForTimeout(6000);
const out = [];
for (const v of (process.env.PS ? process.env.PS.split(",").map(Number) : [0, 0.1, 0.17, 0.26, 0.38, 0.53, 0.7, 0.8, 0.88, 1])) {
  await p.evaluate(v => { asapJourney.fix = v; }, v); await p.waitForTimeout(3200);
  const r = await p.evaluate(() => { const s = asapJourney; return [s.ms.toFixed(1), s.worst.toFixed(0), s.scale.toFixed(2), s.bloom ? 'B' : '-', s.dens.toFixed(2)].join(' '); });
  out.push(`p=${v}: ${r}`);
  if (shots) await p.screenshot({ path: `${shots}-${v}.png`, timeout: 120000 }).catch(() => logs.push('shot failed ' + v));
}
console.log(out.join('\n')); console.log(await p.evaluate(() => document.documentElement.className + ' | soft=' + asapJourney.soft), logs.join(' | ') || 'no errors');
await b.close();
