// Render → capture → measure. One navigation per viewport; screenshots and measurements share it.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import AxeBuilder from '@axe-core/playwright';
import { launch, newContext, resolveExecutable, type Viewport } from './browser.ts';
import { inpageMeasure, inpageInit, inpageSections, inpageScrollThrough, inpageSettle, inpageSceneSettle } from '../checks/inpage.ts';
import { writeJson } from './fsx.ts';

export type CaptureOptions = {
  url: string;
  outDir: string;
  runId: string;
  site?: string;
  label?: string;
  viewports: Viewport[];
  screenshots: boolean;
  maxFolds: number;
  sections: boolean;
  full: boolean;
  motion: boolean;          // scroll motion strips on desktop + mobile
  audit: boolean;
  axe: 'none' | 'key' | 'all'; // key = desktop + mobile
  freeze: boolean;          // jump CSS animations/transitions to their end state
  reducedMotion: boolean;
  tokenColors: string[];
  tokenRadii: number[];
  loadTimeoutMs?: number;
  hideConsent?: boolean;    // reference captures only: hide cookie-consent overlays without clicking (no consent is given)   // bounded wait for the "load" event after DOM ready (default 30 s); a timeout is recorded, not fatal
  settleCapMs?: number;     // settle contract: max wait per shot for window.deosSettled() (default 6 s); a timeout is recorded
};

export const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const FREEZE_CSS = '*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition-duration:0s!important;transition-delay:0s!important;caret-color:transparent!important}';

/** Bot walls / challenge pages must never be mistaken for the site (they look like a valid render). */
export function detectBotWall(): string | null {
  const text = `${document.title}\n${(document.body?.innerText ?? '').slice(0, 2000)}`.toLowerCase();
  const signals = ['request is being verified', 'verify you are human', 'you have been blocked', 'checking your browser', 'just a moment', 'attention required', 'access denied', 'are you a robot', 'enable javascript and cookies to continue', 'ddos protection', 'captcha'];
  const hit = signals.find((s) => text.includes(s));
  return hit ? `bot protection / challenge page detected ("${hit}")` : null;
}

/**
 * Hide cookie-consent dialogs and their backdrops (never clicks, so no consent is given) and release the scroll lock.
 * For third-party reference captures only: on the site under test the banner is part of what gets reviewed.
 */
export function hideConsentOverlays(): string[] {
  const area = innerWidth * innerHeight;
  const topic = /\b(cookies?|consent|gdpr|cookiebot|usercentrics|onetrust|didomi)\b/i;
  const action = /\b(accept|allow|agree|reject|decline|deny|necessary|customi[sz]e|preferences|settings|got it|ok)\b/i;
  const name = (el: Element) => (el.id ? `#${el.id}` : `${el.tagName.toLowerCase()}${el.classList[0] ? `.${el.classList[0]}` : ''}`);
  const fixed = [...document.querySelectorAll<HTMLElement>('body *')].filter((el) => {
    const cs = getComputedStyle(el);
    if ((cs.position !== 'fixed' && cs.position !== 'sticky') || cs.display === 'none' || cs.visibility === 'hidden') return false;
    const r = el.getBoundingClientRect();
    return r.width * r.height > 0.01 * area;
  });
  const hidden: HTMLElement[] = [];
  for (const el of fixed) {
    if (hidden.some((h) => h.contains(el))) continue;
    const text = (el.innerText ?? '').slice(0, 1500);
    const controls = [...el.querySelectorAll('button, [role="button"], a, input[type="button"], input[type="submit"]')];
    if (topic.test(text) && controls.some((c) => action.test((c as HTMLElement).innerText || (c as HTMLInputElement).value || ''))) hidden.push(el);
  }
  if (hidden.length) {
    // backdrops: empty, flat-colour, near-full-viewport layers (a fixed hero image or video is never one)
    for (const el of fixed) {
      if (hidden.some((h) => h.contains(el) || el.contains(h))) continue;
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const empty = (el.innerText ?? '').trim().length < 3 && !el.querySelector('img, picture, video, canvas, svg, iframe');
      if (empty && cs.backgroundImage === 'none' && r.width * r.height >= 0.9 * area) hidden.push(el);
    }
    for (const el of hidden) el.style.setProperty('display', 'none', 'important');
    for (const root of [document.documentElement, document.body]) {
      if (getComputedStyle(root).overflowY === 'hidden') root.style.setProperty('overflow-y', 'visible', 'important');
    }
  }
  return hidden.map(name);
}

export type ViewportResult = Awaited<ReturnType<typeof captureViewport>>;

async function captureViewport(browser: Awaited<ReturnType<typeof launch>>, vp: Viewport, o: CaptureOptions) {
  const t0 = Date.now();
  const ctx = await newContext(browser, vp, { reducedMotion: o.reducedMotion });
  await ctx.addInitScript(inpageInit);
  const page = await ctx.newPage();
  const consoleMsgs: Array<{ type: string; text: string }> = [];
  const pageErrors: string[] = [];
  const failedRequests: Array<{ url: string; failure: string }> = [];
  const httpErrors: Array<{ url: string; status: number }> = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') consoleMsgs.push({ type: m.type(), text: m.text().slice(0, 300) }); });
  page.on('pageerror', (e) => pageErrors.push(String(e.message ?? e).slice(0, 300)));
  page.on('requestfailed', (r) => { const f = r.failure()?.errorText ?? 'failed'; if (!/ERR_ABORTED/.test(f) || r.resourceType() === 'document') failedRequests.push({ url: r.url().slice(0, 200), failure: f }); });
  page.on('response', (r) => { if (r.status() >= 400) httpErrors.push({ url: r.url().slice(0, 200), status: r.status() }); });

  const vpDir = path.join(o.outDir, vp.name);
  fs.mkdirSync(vpDir, { recursive: true });
  const rel = (f: string) => path.relative(o.outDir, f);
  const shots = { folds: [] as string[], full: null as string | null, sections: [] as Array<{ name: string; file: string; y: number; h: number }>, motion: [] as string[], holds: [] as Array<{ id: string; y: number; file: string }> };
  // After each scroll: the fixed wait (CSS transitions started by the scroll), and, on pages that declare the
  // settle contract, until the damped scene has arrived. A shot taken mid-move is recorded as a timeout.
  const scene = { hooked: false, waits: 0, timeouts: 0, maxMs: 0 };
  const settle = async (fixedMs: number, capMs = o.settleCapMs ?? 6_000) => {
    const [r] = await Promise.all([page.evaluate(inpageSceneSettle, { capMs }), page.waitForTimeout(fixedMs)]);
    if (!r.hooked) return;
    scene.hooked = true; scene.waits++; scene.maxMs = Math.max(scene.maxMs, r.ms);
    if (r.timedOut) scene.timeouts++;
  };

  // DOM ready is required; "load" can be held hostage by one stuck third-party request, so its wait is bounded and recorded.
  await page.goto(o.url, { waitUntil: 'domcontentloaded', timeout: 90_000 });
  const loadTimedOut = await page.waitForLoadState('load', { timeout: o.loadTimeoutMs ?? 30_000 }).then(() => false, () => true);
  await page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const blocked = await page.evaluate(detectBotWall);
  const consentHidden: string[] = o.hideConsent ? await page.evaluate(hideConsentOverlays) : [];
  if (o.freeze) await page.addStyleTag({ content: FREEZE_CSS });
  const docHeight = await page.evaluate(inpageScrollThrough, { stepRatio: 0.7, waitMs: vp.mobile ? 90 : 110 });
  if (o.hideConsent) for (const h of await page.evaluate(hideConsentOverlays)) if (!consentHidden.includes(h)) consentHidden.push(h); // late-loading banners

  if (o.screenshots) {
    const folds = Math.min(o.maxFolds, Math.max(1, Math.ceil(docHeight / vp.height)));
    for (let i = 0; i < folds; i++) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior }), i * vp.height);
      await settle(o.freeze ? 60 : 380);
      const f = path.join(vpDir, `fold-${String(i + 1).padStart(2, '0')}.png`);
      await page.screenshot({ path: f, animations: o.freeze ? 'disabled' : 'allow' });
      shots.folds.push(rel(f));
    }
    if (o.motion && (vp.name === 'desktop' || vp.name === 'mobile')) {
      const frames = 24;
      const depth = Math.min(docHeight - vp.height, vp.height * 6);
      for (let i = 0; i <= frames; i++) {
        await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior }), Math.round((depth * i) / frames));
        await settle(140, Math.min(o.settleCapMs ?? 6_000, 2_500));
        const f = path.join(vpDir, 'motion', `m-${String(i).padStart(2, '0')}.jpg`);
        fs.mkdirSync(path.dirname(f), { recursive: true });
        await page.screenshot({ path: f, type: 'jpeg', quality: 70 });
        shots.motion.push(rel(f));
      }
    }
    // The holds contract: a page with a scroll film may expose `window.deosHolds()` → { id: scrollY } (CSS px), the
    // positions where each chapter holds its framing. One settled shot per hold, so the critic judges the framing of
    // every chapter, not whatever the fold grid happens to land on.
    if (vp.name === 'desktop' || vp.name === 'mobile') {
      const holds = await page.evaluate(() => {
        const f = (window as unknown as { deosHolds?: () => Record<string, number> }).deosHolds;
        if (typeof f !== 'function') return null;
        try {
          const h = f();
          return h && typeof h === 'object' ? Object.entries(h).filter(([, y]) => Number.isFinite(y)).map(([id, y]) => ({ id, y: Math.max(0, Math.round(y)) })) : null;
        } catch { return null; }
      });
      for (const h of holds ?? []) {
        await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior }), h.y);
        await settle(o.freeze ? 60 : 380);
        const f = path.join(vpDir, 'holds', `hold-${h.id.replace(/[^a-z0-9-]/gi, '_')}.png`);
        fs.mkdirSync(path.dirname(f), { recursive: true });
        await page.screenshot({ path: f, animations: o.freeze ? 'disabled' : 'allow' });
        shots.holds.push({ id: h.id, y: h.y, file: rel(f) });
      }
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }));
    await page.waitForTimeout(200);
    if (o.full) {
      const f = path.join(vpDir, 'full.png');
      await page.screenshot({ path: f, fullPage: true, animations: o.freeze ? 'disabled' : 'allow' });
      shots.full = rel(f);
    }
    if (o.sections && (vp.name === 'desktop' || vp.name === 'mobile')) {
      const secs = await page.evaluate(inpageSections);
      for (const s of secs) {
        await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior }), Math.max(0, s.y));
        await settle(o.freeze ? 60 : 300);
        const f = path.join(vpDir, 'sections', `${s.name}.png`);
        fs.mkdirSync(path.dirname(f), { recursive: true });
        await page.screenshot({ path: f, fullPage: true, clip: { x: 0, y: s.y, width: vp.width, height: Math.max(1, Math.min(s.h, vp.height * 3)) } });
        shots.sections.push({ name: s.name, file: rel(f), y: s.y, h: s.h });
      }
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }));
    }
  }

  let measure: Awaited<ReturnType<typeof inpageMeasure>> | null = null;
  let axe: null | { violations: Array<{ id: string; impact: string | null; help: string; helpUrl: string; nodes: number; targets: string[] }>; passes: number; incomplete: number } = null;
  if (o.audit) {
    // measure mid-scroll state is unreliable for fixed elements; measure at top after a full scroll-through,
    // once the transitions started by scrolling back up have finished (a mid-fade caption fails contrast)
    await page.evaluate(inpageSettle, { capMs: 3_000 });
    measure = await page.evaluate(inpageMeasure, { mobile: vp.mobile, tokenColors: o.tokenColors, tokenRadii: o.tokenRadii });
    if (o.axe === 'all' || (o.axe === 'key' && (vp.name === 'desktop' || vp.name === 'mobile'))) {
      const r = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
      axe = {
        violations: r.violations.map((v) => ({ id: v.id, impact: v.impact ?? null, help: v.help, helpUrl: v.helpUrl, nodes: v.nodes.length, targets: v.nodes.slice(0, 5).map((n) => String(n.target)) })),
        passes: r.passes.length,
        incomplete: r.incomplete.length,
      };
    }
  }
  await ctx.close();
  return { name: vp.name, width: vp.width, height: vp.height, dpr: vp.dpr, mobile: vp.mobile, docHeight, blocked, loadTimedOut, consentHidden, scene, shots, console: consoleMsgs, pageErrors, failedRequests, httpErrors, measure, axe, ms: Date.now() - t0 };
}

/** Compose a labelled overview: the first folds of each viewport side by side. */
async function contactSheet(outDir: string, results: ViewportResult[], file = 'contact-sheet.png') {
  const colW = 300, gap = 24, labelH = 34, foldsPerVp = 3;
  const cols: Array<{ label: string; imgs: Buffer[]; heights: number[] }> = [];
  for (const r of results) {
    const imgs: Buffer[] = [], heights: number[] = [];
    for (const f of r.shots.folds.slice(0, foldsPerVp)) {
      const buf = await sharp(path.join(outDir, f)).resize({ width: colW }).png().toBuffer();
      imgs.push(buf); heights.push((await sharp(buf).metadata()).height ?? 0);
    }
    if (imgs.length) cols.push({ label: `${r.name} ${r.width}×${r.height}`, imgs, heights });
  }
  if (!cols.length) return null;
  const H = labelH + Math.max(...cols.map((c) => c.heights.reduce((a, b) => a + b + 8, 0)));
  const W = cols.length * colW + (cols.length + 1) * gap;
  const composites: sharp.OverlayOptions[] = [];
  cols.forEach((c, i) => {
    const x = gap + i * (colW + gap);
    const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${colW}" height="${labelH}"><text x="0" y="22" font-family="DejaVu Sans, sans-serif" font-size="15" fill="#1a1a1a">${c.label}</text></svg>`);
    composites.push({ input: svg, left: x, top: 4 });
    let y = labelH;
    c.imgs.forEach((img, j) => { composites.push({ input: img, left: x, top: y }); y += c.heights[j] + 8; });
  });
  const out = path.join(outDir, file);
  await sharp({ create: { width: W, height: H + gap, channels: 3, background: '#e9e7e3' } }).composite(composites).png().toFile(out);
  return file;
}

/** Motion strip sheet: scroll frames in a grid so motion continuity can be judged from one image. */
async function motionSheet(outDir: string, r: ViewportResult) {
  if (!r.shots.motion.length) return null;
  const thumbW = r.mobile ? 160 : 320, cols = r.mobile ? 9 : 5, gap = 6;
  const thumbs = await Promise.all(r.shots.motion.map((f) => sharp(path.join(outDir, f)).resize({ width: thumbW }).jpeg({ quality: 75 }).toBuffer()));
  const th = (await sharp(thumbs[0]).metadata()).height ?? 100;
  const rows = Math.ceil(thumbs.length / cols);
  const file = `motion-${r.name}.jpg`;
  await sharp({ create: { width: cols * (thumbW + gap) + gap, height: rows * (th + gap) + gap, channels: 3, background: '#111' } })
    .composite(thumbs.map((input, i) => ({ input, left: gap + (i % cols) * (thumbW + gap), top: gap + Math.floor(i / cols) * (th + gap) })))
    .jpeg({ quality: 80 }).toFile(path.join(outDir, file));
  return file;
}

/** Holds sheet: every declared hold of one viewport side by side, labelled, so the framing rule (consecutive
 *  chapters differ in ≥ 2 of scale, side, angle, style) can be judged from one image. */
async function holdsSheet(outDir: string, r: ViewportResult) {
  if (!r.shots.holds.length) return null;
  const thumbW = r.mobile ? 180 : 360, cols = r.mobile ? 6 : 4, gap = 10, labelH = 26;
  const thumbs = await Promise.all(r.shots.holds.map((h) => sharp(path.join(outDir, h.file)).resize({ width: thumbW }).jpeg({ quality: 78 }).toBuffer()));
  const th = (await sharp(thumbs[0]).metadata()).height ?? 100;
  const rows = Math.ceil(thumbs.length / cols);
  const cellH = labelH + th + gap;
  const composites: sharp.OverlayOptions[] = [];
  r.shots.holds.forEach((h, i) => {
    const x = gap + (i % cols) * (thumbW + gap), y = gap + Math.floor(i / cols) * cellH;
    const label = `${h.id} · y ${h.y}`.replace(/[<&>]/g, '');
    composites.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${thumbW}" height="${labelH}"><text x="0" y="18" font-family="DejaVu Sans, sans-serif" font-size="14" fill="#e9e7e3">${label}</text></svg>`), left: x, top: y });
    composites.push({ input: thumbs[i], left: x, top: y + labelH });
  });
  const file = `holds-${r.name}.jpg`;
  await sharp({ create: { width: cols * (thumbW + gap) + gap, height: rows * cellH + gap, channels: 3, background: '#111' } })
    .composite(composites).jpeg({ quality: 82 }).toFile(path.join(outDir, file));
  return file;
}

export async function capture(o: CaptureOptions) {
  fs.mkdirSync(o.outDir, { recursive: true });
  const exe = resolveExecutable();
  const browser = await launch();
  const browserVersion = browser.version();
  const results: ViewportResult[] = [];
  try {
    for (const vp of o.viewports) results.push(await captureViewport(browser, vp, o));
  } finally {
    await browser.close();
  }
  const sheet = o.screenshots ? await contactSheet(o.outDir, results) : null;
  const motionSheets: Record<string, string> = {};
  for (const r of results) { const m = await motionSheet(o.outDir, r); if (m) motionSheets[r.name] = m; }
  const holdsSheets: Record<string, string> = {};
  for (const r of results) { const h = await holdsSheet(o.outDir, r); if (h) holdsSheets[r.name] = h; }
  const manifest = {
    runId: o.runId, site: o.site ?? null, url: o.url, label: o.label ?? null, createdAt: new Date().toISOString(),
    browser: { version: browserVersion, executable: exe.note },
    options: { viewports: o.viewports.map((v) => v.name), freeze: o.freeze, reducedMotion: o.reducedMotion, audit: o.audit, axe: o.axe, motion: o.motion },
    contactSheet: sheet, motionSheets, holdsSheets,
    viewports: results,
  };
  writeJson(path.join(o.outDir, 'manifest.json'), manifest);
  return manifest;
}
export type Manifest = Awaited<ReturnType<typeof capture>>;
