// Turn a capture manifest (+ optional interact/perf/build results) into deduplicated findings and floor status.
// One finding per check id across viewports ("max per criterion", design-harness): repeats never stack.
import type { Manifest } from './capture.ts';

export type Severity = 'blocker' | 'major' | 'minor' | 'advisory';
export type Finding = { check: string; criterion: string; severity: Severity; viewports: string[]; message: string; details: unknown[] };

export type InteractResult = {
  links: { checked: number; broken: Array<{ url: string; status: number | string }> };
  anchors: { missing: string[] };
  focus: { checked: number; invisible: Array<{ selector: string }>; hiddenFocus: Array<{ selector: string }> };
  mobileNav: { found: boolean; opens: boolean | null; closesOnEscape: boolean | null; note: string };
  forms: Array<{ selector: string; validates: boolean | null; note: string }>;
  consoleErrors: string[];
  reducedMotion: { animated: boolean; respects: boolean | null; note: string };
};
export type PerfResult = { mobile?: { score: number; lcp: number; cls: number; tbt: number }; desktop?: { score: number; lcp: number; cls: number; tbt: number } };
export type BuildResult = { build: 'pass' | 'fail' | 'skip'; lint: 'pass' | 'fail' | 'skip'; notes: string[] };

const AXE_SEV: Record<string, Severity> = { critical: 'blocker', serious: 'blocker', moderate: 'major', minor: 'minor' };

export function deriveFindings(m: Manifest, interact?: InteractResult | null): Finding[] {
  const map = new Map<string, Finding>();
  const add = (check: string, criterion: string, severity: Severity, viewport: string, message: string, details: unknown[] = []) => {
    const f = map.get(check);
    if (f) { if (!f.viewports.includes(viewport)) f.viewports.push(viewport); f.details.push(...details.slice(0, 3)); return; }
    map.set(check, { check, criterion, severity, viewports: [viewport], message, details: details.slice(0, 6) });
  };
  for (const v of m.viewports) {
    const vp = v.name;
    if ((v as any).blocked) add('page-blocked', 'runtime_health', 'blocker', vp, `capture shows a bot wall, not the site: ${(v as any).blocked}`);
    if ((v as any).loadTimedOut) add('load-timeout', 'performance', 'major', vp, 'the load event did not fire in time (a request never finished); capture continued from DOM ready');
    const sc = (v as any).scene;
    if (sc?.timeouts) add('scene-not-settled', 'runtime_health', 'major', vp, `${sc.timeouts} of ${sc.waits} shot(s) were taken before window.deosSettled() returned true: those frames may show the scene mid-move (raise --settle-cap or fix the damping)`, [sc]);
    const errs = v.console.filter((c) => c.type === 'error');
    if (errs.length) add('console-errors', 'runtime_health', 'blocker', vp, `${errs.length} console error(s)`, errs.map((e) => e.text));
    if (v.pageErrors.length) add('page-errors', 'runtime_health', 'blocker', vp, `${v.pageErrors.length} uncaught page error(s)`, v.pageErrors);
    if (v.failedRequests.length) add('failed-requests', 'runtime_health', 'major', vp, `${v.failedRequests.length} failed request(s)`, v.failedRequests);
    const http = v.httpErrors.filter((h) => !/favicon/.test(h.url));
    if (http.length) add('http-errors', 'runtime_health', 'major', vp, `${http.length} HTTP error response(s)`, http);
    if (v.httpErrors.some((h) => /favicon/.test(h.url))) add('favicon-missing', 'semantics', 'minor', vp, 'favicon request fails');
    const ms = v.measure;
    if (ms) {
      const L = ms.layout, C = ms.content, S = ms.semantics;
      if (L.horizontalOverflow) add('horizontal-overflow', 'responsive', 'blocker', vp, `page is ${L.overflowPx}px wider than the viewport`, L.overflowOffenders);
      if (L.clipped.length) add('clipped-text', 'readability', 'major', vp, `${L.clipped.length} element(s) clip their text`, L.clipped);
      if (L.tapTargets.length) add('tap-targets', 'responsive', 'major', vp, `${L.tapTargets.length} touch target(s) under 24×24px (WCAG 2.5.8)`, L.tapTargets);
      if (L.stickyObstruction.length) add('sticky-obstruction', 'responsive', 'major', vp, 'fixed/sticky element covers ≥22% of the viewport', L.stickyObstruction);
      if (L.longLines.length) add('long-lines', 'readability', 'minor', vp, `${L.longLines.length} paragraph(s) exceed 95 characters per line`, L.longLines);
      if (L.shortLines.length) add('short-lines', 'readability', 'advisory', vp, `${L.shortLines.length} paragraph(s) under 28 characters per line`, L.shortLines);
      if (C.hiddenContent.length) add('hidden-content', 'runtime_health', 'blocker', vp, `${C.hiddenContent.length} text element(s) stuck invisible after scrolling (reveal animation never fired?)`, C.hiddenContent);
      if (C.placeholderText.length) add('placeholder-text', 'runtime_health', 'major', vp, `placeholder copy on page: ${C.placeholderText.join(', ')}`);
      if (C.images.neverLoaded?.length) add('images-never-loaded', 'runtime_health', 'blocker', vp, `${C.images.neverLoaded.length} lazy image(s) never loaded after a full scroll (hidden by a reveal that never ran?)`, C.images.neverLoaded);
      if (C.images.repeated?.length) add('repeated-images', 'composition', 'minor', vp, `${C.images.repeated.length} picture(s) shown more than once on the page`, C.images.repeated);
      if (C.images.broken.length) add('broken-images', 'runtime_health', 'major', vp, `${C.images.broken.length} broken image(s)`, C.images.broken);
      if (C.images.placeholder.length) add('placeholder-images', 'runtime_health', 'major', vp, `${C.images.placeholder.length} placeholder-service image(s)`, C.images.placeholder);
      if (C.images.missingAlt.length) add('missing-alt', 'accessibility', 'major', vp, `${C.images.missingAlt.length} image(s) without an alt attribute`, C.images.missingAlt);
      if (C.images.upscaled.length) add('upscaled-images', 'readability', 'major', vp, `${C.images.upscaled.length} image(s) rendered larger than their pixels (blurry)`, C.images.upscaled);
      if (C.images.oversized.length) add('oversized-images', 'performance', 'minor', vp, `${C.images.oversized.length} image(s) ≥2.5× larger than needed`, C.images.oversized);
      if (C.images.noDimensions.length) add('image-dimensions', 'performance', 'minor', vp, `${C.images.noDimensions.length} image(s) without width/height or aspect-ratio (CLS risk)`, C.images.noDimensions);
      if (!S.title) add('missing-title', 'semantics', 'major', vp, 'document has no <title>');
      if (!S.description) add('missing-description', 'semantics', 'minor', vp, 'no meta description');
      if (!S.lang) add('missing-lang', 'semantics', 'major', vp, '<html> has no lang attribute');
      if (!S.viewportMeta) add('missing-viewport-meta', 'semantics', 'major', vp, 'no meta viewport');
      if (S.h1Count !== 1) add('h1-count', 'semantics', 'minor', vp, `${S.h1Count} visible <h1> elements (expected 1)`);
      if (S.headingSkips.length) add('heading-skips', 'semantics', 'minor', vp, 'heading levels skip', S.headingSkips);
      if (S.landmarks.main !== 1) add('main-landmark', 'semantics', 'major', vp, `${S.landmarks.main} <main> landmarks (expected 1)`);
      if (S.fakeButtons.length) add('fake-controls', 'semantics', 'major', vp, `${S.fakeButtons.length} non-semantic or dead controls (div onclick, href="#")`, S.fakeButtons);
      const ta = ms.census.tokenAdherence;
      if (ta.offTokenRatio !== null && ta.offTokenRatio > 0.03) add('off-token-colors', 'token_adherence', ta.offTokenRatio > 0.1 ? 'major' : 'minor', vp, `${Math.round(ta.offTokenRatio * 100)}% of colour uses are not design tokens`, ta.offTokenColors);
      if (ta.radiusUses && ta.offRadiusUses / ta.radiusUses > 0.1) add('off-token-radii', 'token_adherence', 'minor', vp, `${ta.offRadiusUses}/${ta.radiusUses} radius uses are not tokens`);
      for (const t of ms.tells) add(`tell:${t.id}`, 'originality', 'advisory', vp, t.detail);
      if (ms.perf?.cls !== null && ms.perf?.cls !== undefined && ms.perf.cls > 0.1) add('cls', 'performance', 'major', vp, `cumulative layout shift ${ms.perf.cls} > 0.1`);
    }
    for (const a of v.axe?.violations ?? []) add(`axe:${a.id}`, 'accessibility', AXE_SEV[a.impact ?? 'minor'] ?? 'minor', vp, `${a.help} (${a.impact}, ${a.nodes} node(s))`, a.targets);
  }
  if (interact) {
    if (interact.links.broken.length) add('broken-links', 'runtime_health', 'major', 'desktop', `${interact.links.broken.length} broken internal link(s)`, interact.links.broken);
    if (interact.anchors.missing.length) add('broken-anchors', 'message_ia', 'minor', 'desktop', `${interact.anchors.missing.length} in-page anchor(s) point nowhere`, interact.anchors.missing);
    if (interact.focus.invisible.length) add('focus-invisible', 'accessibility', 'major', 'desktop', `${interact.focus.invisible.length} focusable element(s) show no visible focus indicator`, interact.focus.invisible);
    if (interact.focus.hiddenFocus.length) add('focus-hidden-element', 'accessibility', 'major', 'desktop', `${interact.focus.hiddenFocus.length} tab stop(s) land on invisible elements`, interact.focus.hiddenFocus);
    if (interact.mobileNav.found && interact.mobileNav.opens === false) add('mobile-nav-broken', 'responsive', 'blocker', 'mobile', `mobile navigation does not open: ${interact.mobileNav.note}`);
    if (interact.mobileNav.found && interact.mobileNav.closesOnEscape === false) add('mobile-nav-escape', 'accessibility', 'minor', 'mobile', 'mobile navigation does not close on Escape');
    for (const f of interact.forms) if (f.validates === false) add('form-validation', 'interaction', 'major', 'desktop', `form accepts empty required input: ${f.selector}`, [f.note]);
    if (interact.consoleErrors.length) add('interaction-errors', 'runtime_health', 'blocker', 'desktop', `${interact.consoleErrors.length} console error(s) during interaction`, interact.consoleErrors);
    if (interact.reducedMotion.animated && interact.reducedMotion.respects === false) add('reduced-motion', 'accessibility', 'major', 'desktop', `animations ignore prefers-reduced-motion: ${interact.reducedMotion.note}`);
  }
  const order: Severity[] = ['blocker', 'major', 'minor', 'advisory'];
  return [...map.values()].sort((a, b) => order.indexOf(a.severity) - order.indexOf(b.severity) || a.check.localeCompare(b.check));
}

/** Hard floors that fail a round regardless of total. */
export function deterministicFloors(findings: Finding[]): string[] {
  const failed: string[] = [];
  const has = (c: string) => findings.some((f) => f.check === c);
  if (has('page-blocked')) failed.push('page blocked by bot protection — capture is not evidence');
  if (has('console-errors') || has('interaction-errors')) failed.push('console errors present');
  if (has('page-errors')) failed.push('uncaught page errors');
  if (has('horizontal-overflow')) failed.push('horizontal overflow');
  if (has('hidden-content') || has('images-never-loaded')) failed.push('content stuck hidden');
  if (findings.some((f) => f.check.startsWith('axe:') && f.severity === 'blocker')) failed.push('critical/serious axe violations');
  if (has('mobile-nav-broken')) failed.push('mobile navigation broken');
  return failed;
}
