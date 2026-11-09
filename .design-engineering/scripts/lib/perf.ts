// Lighthouse 13 against the Playwright Chromium (connected over a remote-debugging port).
import net from 'node:net';
import lighthouse, { desktopConfig } from 'lighthouse';
import { launch } from './browser.ts';
import type { PerfResult } from './findings.ts';

const freePort = () => new Promise<number>((res, rej) => {
  const s = net.createServer();
  s.listen(0, '127.0.0.1', () => { const p = (s.address() as net.AddressInfo).port; s.close(() => res(p)); });
  s.on('error', rej);
});

type LhSummary = { score: number; lcp: number; cls: number; tbt: number; fcp: number; si: number; bytes: number; categories: Record<string, number | null>; opportunities: Array<{ id: string; title: string; savingsMs?: number }>; lcpElement?: string; lcpSubparts?: Record<string, number> };

async function runOnce(url: string, mode: 'mobile' | 'desktop'): Promise<LhSummary> {
  const port = await freePort();
  const browser = await launch({ args: [`--remote-debugging-port=${port}`] });
  try {
    const flags = { port, output: 'json' as const, logLevel: 'error' as const, onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] };
    const result = await lighthouse(url, flags, mode === 'desktop' ? desktopConfig : undefined);
    if (!result) throw new Error('lighthouse returned no result');
    const lhr = result.lhr;
    const num = (id: string) => Math.round(Number(lhr.audits[id]?.numericValue ?? NaN) * 1000) / 1000;
    const cats = Object.fromEntries(Object.entries(lhr.categories).map(([k, v]) => [k, v.score]));
    const opportunities = Object.values(lhr.audits)
      .filter((a: any) => a.details?.type === 'opportunity' && (a.score ?? 1) < 0.9)
      .map((a: any) => ({ id: a.id, title: a.title, savingsMs: a.details?.overallSavingsMs ? Math.round(a.details.overallSavingsMs) : undefined }))
      .slice(0, 8);
    if (lhr.runtimeError) throw new Error(`lighthouse runtime error: ${lhr.runtimeError.message}`);
    // What the LCP is and where its time goes (lcp-breakdown-insight: TTFB, load delay, load duration, render delay;
    // observed trace timings, not the simulated LCP above), so a slow LCP names its cause.
    let lcpElement: string | undefined;
    const lcpSubparts: Record<string, number> = {};
    const walk = (v: any) => {
      if (!v || typeof v !== 'object') return;
      if (v.type === 'node' && !lcpElement) lcpElement = [v.selector, v.snippet].filter(Boolean).join(' · ').slice(0, 200);
      if (typeof v.subpart === 'string' && typeof v.duration === 'number') lcpSubparts[v.subpart] = Math.round(v.duration);
      for (const x of Array.isArray(v) ? v : Object.values(v)) walk(x);
    };
    walk((lhr.audits['lcp-breakdown-insight'] as any)?.details);
    return { score: lhr.categories.performance?.score ?? 0, lcp: num('largest-contentful-paint'), cls: num('cumulative-layout-shift'), tbt: num('total-blocking-time'), fcp: num('first-contentful-paint'), si: num('speed-index'), bytes: num('total-byte-weight'), categories: cats, opportunities, lcpElement, lcpSubparts };
  } finally {
    await browser.close();
  }
}

export async function perf(url: string, modes: Array<'mobile' | 'desktop'> = ['mobile', 'desktop']): Promise<PerfResult & { details: Record<string, LhSummary> }> {
  const details: Record<string, LhSummary> = {};
  for (const m of modes) details[m] = await runOnce(url, m);
  const pick = (s?: LhSummary) => (s ? { score: s.score, lcp: s.lcp, cls: s.cls, tbt: s.tbt } : undefined);
  return { mobile: pick(details.mobile), desktop: pick(details.desktop), details };
}
