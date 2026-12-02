// Renders chapters of the site's 3D journey as numbered PNG frames for the brand film.
// Progress is pinned through window.asapJourney.fix (journey-src/src/main.jsx, the ?p= switch). Time is virtual:
// performance.now is replaced so that each output frame advances the scene by exactly 1/FPS s, whatever this machine's
// drawing speed (R3F's clock reads performance.now). Requests for animation frames stay real; we wait for two per frame.
//
// Usage, from the deos root, with sites/asap/design/concepts served on :8765:
//   node sites/asap/design/concepts/film/render-journey.mjs <outDir> <segment> [W H] [--test]
// Segments (SEG): progress from, progress to, seconds of travel, easing, hold before / after in seconds.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const args = process.argv.slice(2), test = args.includes('--test');
const [OUT, NAME, w, h] = args.filter(a => a !== '--test');
const FPS = 25, W = +w || 1920, H = +h || 1080;
const SEG = {
  open: { p0: 0.0, p1: 0.415, sec: 12, ease: 'inout', pre: 2.2 },   // closed eye = a line of light; it opens; dive; the cloud becomes the mark
  tools: { p0: 0.445, p1: 0.605, sec: 7, ease: 'linear' },          // the tools hang on the line
  speed: { p0: 0.80, p1: 0.912, sec: 7, ease: 'out' },              // twenty-five measured runs
  mark: { p0: 0.925, p1: 1.0, sec: 3.5, ease: 'out', post: 4.5 },   // the word arrives and hops
};
const s = SEG[NAME];
if (!s) { console.error('segment?', Object.keys(SEG).join(' ')); process.exit(1); }
mkdirSync(OUT, { recursive: true });

const ease = { linear: t => t, inout: t => t * t * (3 - 2 * t), out: t => 1 - (1 - t) * (1 - t) };
const pre = s.pre || 0, post = s.post || 0, total = pre + s.sec + post;
const frames = test ? 4 : Math.round(total * FPS);
const pAt = t => t < pre ? s.p0 : t > pre + s.sec ? s.p1 : s.p0 + (s.p1 - s.p0) * ease[s.ease]((t - pre) / s.sec);

const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
page.on('pageerror', e => console.error('page error:', e.message));
await page.addInitScript(() => {
  const real = performance.now.bind(performance); let on = false, vt = 0;
  performance.now = () => (on ? vt : real());
  window.__film = { start() { vt = real(); on = true; }, step(ms) { vt += ms; } };
});
await page.goto(`http://127.0.0.1:8765/site/index.html?q=high&s=1&p=${s.p0}`, { waitUntil: 'load' });
await page.addStyleTag({ content: `body > *:not(main){display:none!important} main > *:not(.journey){display:none!important}
  .j-pin > *:not(#journey-gl){display:none!important} html,body{overflow:hidden!important;background:#000}` });
await page.waitForFunction(() => window.asapJourney && window.asapJourney.ready, null, { timeout: 60000 });
// full picture on a software renderer too: this is an offline render, so speed does not matter
await page.evaluate(() => { const S = window.asapJourney; S.soft = false; S.bloom = true; S.scale = 1; S.pinQ = true; document.documentElement.classList.remove('soft'); });
await page.waitForTimeout(1500);
const step = p => page.evaluate(([p, ms]) => new Promise(r => {
  window.asapJourney.fix = p; window.__film.step(ms); requestAnimationFrame(() => requestAnimationFrame(r));
}), [p, 1000 / FPS]);
await page.evaluate(() => window.__film.start());
for (let i = 0; i < 25; i++) await step(s.p0);          // one virtual second to settle

const t0 = Date.now();
for (let f = 0; f < frames; f++) {
  const p = pAt(f / FPS);
  await step(p);
  await page.screenshot({ path: `${OUT}/f${String(f).padStart(4, '0')}.png` });
  if (f % 25 === 0) console.log(NAME, f, '/', frames, `p=${p.toFixed(3)}`, `${((Date.now() - t0) / (f + 1) / 1000).toFixed(1)} s/frame`);
}
await browser.close();
console.log('done', NAME, frames);
