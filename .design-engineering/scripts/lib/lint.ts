// Fast static design lint for a single file (run by the PostToolUse hook after every edit).
// Heuristics: precise enough to be useful, never a substitute for rendering and review.
import path from 'node:path';
import { parseColor, hueSat } from './color.ts';

export type LintIssue = { rule: string; severity: 'error' | 'warn' | 'info'; line: number; message: string };
const STYLE_EXT = new Set(['.css', '.scss', '.pcss', '.sass', '.less']);
const MARKUP_EXT = new Set(['.tsx', '.jsx', '.ts', '.js', '.mjs', '.vue', '.svelte', '.astro', '.html', '.mdx']);
const DEFAULT_FONTS = /font-family\s*:\s*["']?(inter|roboto|arial|helvetica|system-ui|-apple-system|open sans|poppins|montserrat|lato)\b/i;

export function isLintable(file: string): boolean {
  const ext = path.extname(file).toLowerCase();
  return STYLE_EXT.has(ext) || MARKUP_EXT.has(ext);
}

/** Token sources are allowed to hold raw values. */
export function isTokenFile(file: string): boolean {
  return /(^|[\\/])(tokens?|theme)(\.[a-z]+)?\.(css|scss|json|ts|js)$/i.test(file) || /[\\/]design[\\/]build[\\/]/.test(file);
}

export function lintSource(file: string, src: string): LintIssue[] {
  const ext = path.extname(file).toLowerCase();
  const out: LintIssue[] = [];
  const lines = src.split('\n');
  const add = (rule: string, severity: LintIssue['severity'], line: number, message: string) => out.push({ rule, severity, line, message });
  const tokenFile = isTokenFile(file);
  const isStyle = STYLE_EXT.has(ext);
  const hasFocusVisible = /focus-visible/.test(src);
  const hasReducedMotion = /prefers-reduced-motion|useReducedMotion|reducedMotion|motion-reduce/.test(src);
  let animates = false, fadeUps = 0;
  let inStyleBlock = false;
  // Markup: only the places where a colour is *applied* count (visible text may document a hex value).
  const STYLED = /(?:style|class|className|fill|stroke|color)=(?:"[^"]*"|'[^']*'|\{\{?[^}]*\}?\})|(?:bg|text|border|from|via|to|fill|stroke|ring|outline|shadow)-\[[^\]]*\]|(?:^|[\s{;,])(?:color|background(?:-color)?|border(?:-[a-z]+)?-color|border|fill|stroke|box-shadow|outline-color|caret-color|accent-color)\s*:\s*[^;]+/g;

  lines.forEach((raw, i) => {
    const n = i + 1;
    const line = raw.replace(/\/\/.*$/, '');
    if (/^\s*(\*|\/\*|<!--)/.test(raw)) return;
    if (!isStyle && /<style[\s>]/i.test(raw)) inStyleBlock = true;
    if (!tokenFile) {
      const cssLike = isStyle || inStyleBlock;
      const scope = cssLike ? line.replace(/--[\w-]+\s*:\s*[^;]+;?/g, '') : (line.match(STYLED) ?? []).join(' ');
      const colorLits = scope.match(/#[0-9a-fA-F]{3,8}\b|(?:rgba?|hsla?|oklch|oklab)\([^)]*\)/g)?.filter((m) => !/^#\d{1,3}$/.test(m) || m.length > 4) ?? [];
      const inCssValue = cssLike ? /:\s*[^;]*$|;/.test(line) && !/var\(--/.test(line.split(':')[1] ?? '') : colorLits.length > 0;
      if (colorLits.length && inCssValue && !/url\(|href=|src=|@import|sourceMappingURL/.test(line)) add('hardcoded-color', 'warn', n, `raw colour ${colorLits.slice(0, 2).join(', ')} — use a design token (var(--color-…) or its utility)`);
      if (isStyle && /font-size\s*:\s*\d+(\.\d+)?px/.test(line)) add('raw-font-size', 'info', n, 'raw px font-size — use a type token (var(--text-…))');
    }
    if (/transition\s*:\s*all\b|transition-all\b|transition-property\s*:\s*all\b/.test(line)) add('transition-all', 'warn', n, '`transition: all` animates layout and colour indiscriminately — list the properties');
    if (/outline\s*:\s*(none|0)\b|\boutline-none\b/.test(line) && !hasFocusVisible) add('outline-removed', 'error', n, 'focus outline removed with no :focus-visible replacement in this file');
    if (DEFAULT_FONTS.test(line)) add('default-font', 'warn', n, 'default/system font as the primary family — typography should come from the brand type tokens');
    if (/lorem ipsum|dolor sit amet/i.test(line)) add('lorem', 'error', n, 'lorem ipsum — write real copy or an explicit [PLACEHOLDER: …] marker');
    if (/placehold\.co|via\.placeholder|picsum\.photos|dummyimage|loremflickr/i.test(line)) add('placeholder-image', 'error', n, 'placeholder image service — art-directed assets only');
    if (/<img\b/.test(line) && !/<img\b[^>]*\balt=/.test(line) && !/\balt=/.test(lines.slice(i, i + 6).join(' ').split('>')[0])) add('img-alt', 'error', n, '<img> without alt (use alt="" for decorative images)');
    if (/<div[^>]*\bonClick=|<span[^>]*\bonClick=|<div[^>]*\bonclick=/.test(line)) add('div-onclick', 'error', n, 'click handler on a div/span — use <button> or <a href>');
    if (/href=["']#["']/.test(line)) add('dead-link', 'warn', n, 'href="#" dead link');
    if (/@keyframes|animation\s*:|animation-name|transition\s*:|gsap|from\s+["']motion|lenis|framer-motion|useScroll|ScrollTrigger/.test(line)) animates = true;
    if (/transition(-property)?\s*:[^;]*\b(width|height|top|left|right|bottom|margin|padding)\b/.test(line)) add('layout-animation', 'warn', n, 'animating layout properties — animate transform/opacity/clip-path instead');
    if (/\b(transition|animation)(-timing-function)?\s*:[^;]*\blinear\b(?!\()/.test(line) && !/animation-timeline|infinite|spin|marquee|progress|scrub/i.test(line)) add('linear-ease', 'info', n, 'linear easing on UI motion reads mechanical — use an easing token (except scrub/progress/marquee)');
    if (/opacity\s*:\s*0\b/.test(line) && /translate(Y|3d)|translate-y|y:\s*\d/.test(lines.slice(Math.max(0, i - 2), i + 3).join(' '))) fadeUps++;
    if (/z-index\s*:\s*(\d{3,})|\bz-\[(\d{3,})\]/.test(line) && !/var\(--z/.test(line)) add('z-index-magic', 'info', n, 'magic z-index — use the z-scale tokens');
    const grad = line.match(/(linear|radial|conic)-gradient\(([^;]*)/);
    if (grad) {
      const stops = grad[2].match(/#[0-9a-fA-F]{3,8}|(?:rgba?|hsla?|oklch)\([^)]*\)/g) ?? [];
      const hues = stops.map((s) => parseColor(s)).filter(Boolean).map((c) => hueSat(c!)).filter((h) => h.s > 0.35);
      if (hues.length >= 2 && hues.every((h) => h.h >= 220 && h.h <= 300)) add('ai-gradient', 'warn', n, 'indigo→violet gradient: the most recognisable AI-template tell — derive colour from the brand');
    }
    if (/<\/style>/i.test(raw)) inStyleBlock = false;
  });
  if (fadeUps >= 3) add('fade-up-everywhere', 'info', 1, `${fadeUps} opacity:0 + translateY entrances — vary motion by meaning; one signature moment beats uniform fade-ups`);
  if (animates && !hasReducedMotion && !tokenFile) add('reduced-motion', 'info', 1, 'motion without a prefers-reduced-motion path in this file (fine only if handled globally)');
  return out;
}
