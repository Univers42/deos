// Browser launch with a deterministic executable choice and the 5 DEOS viewports.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { chromium, type Browser, type BrowserContext, type LaunchOptions } from 'playwright';

export type Viewport = { name: string; width: number; height: number; mobile: boolean; dpr: number };
export const VIEWPORTS: Viewport[] = [
  { name: 'desktop', width: 1440, height: 900, mobile: false, dpr: 1 },
  { name: 'laptop', width: 1280, height: 800, mobile: false, dpr: 1 },
  { name: 'tablet', width: 768, height: 1024, mobile: true, dpr: 2 },
  { name: 'mobile', width: 390, height: 844, mobile: true, dpr: 2 },
  { name: 'mobile-sm', width: 375, height: 812, mobile: true, dpr: 2 },
];

export function pickViewports(names: string[]): Viewport[] {
  if (!names.length || names.includes('all')) return VIEWPORTS;
  const out = VIEWPORTS.filter((v) => names.includes(v.name));
  const unknown = names.filter((n) => !VIEWPORTS.some((v) => v.name === n));
  if (unknown.length) throw new Error(`unknown viewport(s): ${unknown.join(', ')} — known: ${VIEWPORTS.map((v) => v.name).join(', ')}`);
  return out;
}

const cacheDir = () => process.env.PLAYWRIGHT_BROWSERS_PATH || path.join(os.homedir(), '.cache', 'ms-playwright');

/** Installed Playwright browser builds, newest first. */
export function installedBuilds(): Array<{ kind: 'headless_shell' | 'chromium'; revision: number; exe: string }> {
  const dir = cacheDir();
  if (!fs.existsSync(dir)) return [];
  const out: Array<{ kind: 'headless_shell' | 'chromium'; revision: number; exe: string }> = [];
  for (const d of fs.readdirSync(dir)) {
    let m = d.match(/^chromium_headless_shell-(\d+)$/);
    if (m) { const exe = path.join(dir, d, 'chrome-headless-shell-linux64', 'chrome-headless-shell'); if (fs.existsSync(exe) && fs.existsSync(path.join(dir, d, 'INSTALLATION_COMPLETE'))) out.push({ kind: 'headless_shell', revision: +m[1], exe }); continue; }
    m = d.match(/^chromium-(\d+)$/);
    if (m) { const exe = path.join(dir, d, 'chrome-linux64', 'chrome'); if (fs.existsSync(exe) && fs.existsSync(path.join(dir, d, 'INSTALLATION_COMPLETE'))) out.push({ kind: 'chromium', revision: +m[1], exe }); }
  }
  return out.sort((a, b) => b.revision - a.revision || (a.kind === 'headless_shell' ? -1 : 1));
}

/** The executable Playwright itself expects (may not be installed). */
export function expectedExecutable(): string {
  try { return chromium.executablePath(); } catch { return ''; }
}

export function resolveExecutable(): { exe: string | undefined; note: string } {
  if (process.env.DEOS_CHROMIUM) return { exe: process.env.DEOS_CHROMIUM, note: 'DEOS_CHROMIUM override' };
  const expected = expectedExecutable();
  if (expected && fs.existsSync(expected)) return { exe: undefined, note: 'playwright default' };
  const builds = installedBuilds();
  if (builds.length) return { exe: builds[0].exe, note: `fallback to installed ${builds[0].kind}-${builds[0].revision} (expected build missing: run \`npx playwright install chromium\`)` };
  return { exe: undefined, note: 'no browser installed — run `npx playwright install chromium`' };
}

export async function launch(extra: LaunchOptions = {}): Promise<Browser> {
  const { exe } = resolveExecutable();
  return chromium.launch({ headless: true, executablePath: exe, args: ['--no-sandbox', '--hide-scrollbars', '--font-render-hinting=none', ...(extra.args ?? [])], ...extra });
}

export async function newContext(browser: Browser, vp: Viewport, opts: { reducedMotion?: boolean } = {}): Promise<BrowserContext> {
  return browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.dpr,
    isMobile: vp.mobile,
    hasTouch: vp.mobile,
    reducedMotion: opts.reducedMotion ? 'reduce' : 'no-preference',
    colorScheme: 'light',
  });
}
