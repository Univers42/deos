// node prof.mjs <browser> <scale> p1,p2..   draw time of the journey's picture alone, and what each part of the scene costs
import { createRequire } from 'module';
const require = createRequire(new URL('../../package.json', import.meta.url));
const pw = require('playwright');
const [,, br, sc, ps] = process.argv;
const b = br === 'firefox' ? await pw.firefox.launch() : await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
const logs = []; p.on('pageerror', e => logs.push('ERR ' + e.message));
await p.goto(`${process.env.PAGE || 'http://localhost:4400/site/index.html'}?prof&soft&s=${sc}`); await p.waitForTimeout(7000);
const read = async () => { await p.evaluate(() => { asapJourney.draw = 0; }); await p.waitForTimeout(1600); return p.evaluate(() => asapJourney.draw); };
const NAMES = ['lids', 'warp', 'nebula', 'shell', 'iris', 'dome', 'cloud', 'line', 'tools', 'screens', 'runs', 'mark'];
for (const v of ps.split(',').map(Number)) {
  await p.evaluate(v => { asapJourney.fix = v; }, v); await p.waitForTimeout(1500);
  const all = await read(), info = await p.evaluate(() => asapJourney.calls + ' calls ' + asapJourney.tris + ' tris, frame ' + asapJourney.ms.toFixed(1));
  const parts = [];
  for (const n of NAMES) {
    const had = await p.evaluate(n => { let k = 0; asapJourney.scene.traverse(o => { if (o.name === n) { let vis = true; for (let q = o; q; q = q.parent) vis = vis && q.visible; if (vis) { k++; o.traverse(c => c.layers.set(1)); } } }); return k; }, n);
    if (!had) continue;
    const d = await read(); parts.push(`${n} ${(all - d).toFixed(1)}`);
    await p.evaluate(n => asapJourney.scene.traverse(o => { if (o.name === n) o.traverse(c => c.layers.set(0)); }), n);
  }
  console.log(`p=${v} draw ${all.toFixed(1)} ms (${info}) :: ` + parts.join(', '));
}
console.log(logs.join(' | ') || 'no errors'); await b.close();
