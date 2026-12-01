// stills of the journey for the static fallback: PLAYWRIGHT_BROWSERS_PATH=... node stills.mjs <outdir>
import { createRequire } from 'module';
const require = createRequire(new URL('../../package.json', import.meta.url));
const pw = require('playwright');
const out = process.argv[2];
const b = await pw.firefox.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
await p.goto(`${process.env.PAGE || 'http://localhost:4400/site/index.html'}?s=1&p=0`); await p.waitForTimeout(9000);
await p.addStyleTag({ content: '.nav,.jc,.j-rail,.j-skip,.j-hud,.agent-canvas,.agent-chip,.agent-btn{display:none!important}' });
for (const [n, v] of [['eye', 0.02], ['cloud', 0.25], ['line', 0.385], ['tools', 0.53], ['place', 0.71], ['speed', 0.885], ['mark', 1]]) {
  await p.evaluate(v => { asapJourney.fix = v; }, v); await p.waitForTimeout(5000);
  await p.screenshot({ path: `${out}/still-${n}.png`, timeout: 120000 }); console.log(n);
}
await b.close();
