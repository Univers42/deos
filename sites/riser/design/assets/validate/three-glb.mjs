import { chromium } from 'playwright';
const [,, port, out] = process.argv;
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 800, height: 800 } });
const errs = []; p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); }); p.on('pageerror', e => errs.push('pageerror: ' + e.message));
for (const [name, qs] of [['hero', ''], ['exploded', '?exploded'], ['brew', '?coffee=150']]) {
  await p.goto(`http://127.0.0.1:${port}/index.html${qs}`);
  await p.waitForFunction(() => window.__result, null, { timeout: 120000 });
  console.log(name, await p.evaluate(() => window.__result)); console.log('  bbox mm', await p.evaluate(() => window.__bb)); console.log('  proj', await p.evaluate(() => window.__proj));
  await p.screenshot({ path: `${out}/three-${name}.png` });
}
console.log('console:', errs.length ? errs.join('\n') : 'none');
await b.close();
