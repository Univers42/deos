// Steps a film timeline (film.html, or --page film/two-clicks.html) frame by frame and writes numbered JPEG frames (or a few stills, for checking).
// System Chrome is used because it plays H.264. Serve the concepts folder with film/serve.mjs (:8766): videos need Range requests to seek.
//   node render.mjs <outDir>                       every frame, 25 fps
//   node render.mjs <outDir> --part 2/4            the second quarter of the frames (run four at once)
//   node render.mjs <outDir> --range 38.4,64.4     only the frames between those times (seconds)
//   node render.mjs <outDir> --stills 3,9,16.5     only those times, named t<seconds>.jpg
//   node render.mjs <outDir> --page film/two-clicks.html   another timeline (path under the served folder)
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const args = process.argv.slice(2), OUT = args[0], FPS = 25;
const opt = k => { const i = args.indexOf(k); return i < 0 ? null : args[i + 1]; };
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
page.on('pageerror', e => console.error('page error:', e.message));
await page.goto(`http://127.0.0.1:8766/${opt('--page') || 'film/film.html'}?t=0`, { waitUntil: 'load' });
const dur = await page.evaluate(() => window.film.ready.then(() => window.film.duration));
const shot = async (t, path) => { await page.evaluate(t => window.film.seek(t), t); await page.screenshot({ path, type: 'jpeg', quality: 94 }); };

if (opt('--stills')) {
  for (const t of opt('--stills').split(',').map(Number)) await shot(t, `${OUT}/t${t.toFixed(1)}.jpg`);
} else {
  const n = Math.round(dur * FPS), [k, of] = (opt('--part') || '1/1').split('/').map(Number);
  let a = Math.floor(n * (k - 1) / of), b = Math.floor(n * k / of);
  if (opt('--range')) [a, b] = opt('--range').split(',').map(s => Math.min(n, Math.round(+s * FPS)));   // seconds from,to
  const t0 = Date.now();
  for (let f = a; f < b; f++) {
    await shot(f / FPS, `${OUT}/f${String(f).padStart(4, '0')}.jpg`);
    if ((f - a) % 100 === 0) console.log(`part ${k}/${of}: ${f - a}/${b - a}, ${((Date.now() - t0) / (f - a + 1)).toFixed(0)} ms/frame`);
  }
}
await browser.close();
