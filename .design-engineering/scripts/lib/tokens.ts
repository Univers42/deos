// W3C DTCG design tokens → resolved flat list → CSS custom properties (+ Tailwind v4 @theme).
import { parseColor, toHex, contrast } from './color.ts';

export type Token = { path: string[]; name: string; type: string | undefined; value: unknown; raw: unknown; description?: string };
export type TokenIssue = { level: 'error' | 'warn'; message: string };

const GROUP_ALIASES: Record<string, string> = {
  colors: 'color', colour: 'color', colours: 'color',
  fonts: 'font', fontFamily: 'font', fontFamilies: 'font',
  fontSize: 'text', fontSizes: 'text', type: 'text', typography: 'text',
  space: 'spacing', spaces: 'spacing',
  radii: 'radius', borderRadius: 'radius',
  shadows: 'shadow', elevation: 'shadow',
  easing: 'ease', easings: 'ease',
  durations: 'duration', motion: 'duration',
  breakpoints: 'breakpoint', screens: 'breakpoint',
  zIndex: 'z', layers: 'z',
};

const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/[\s_.]+/g, '-').toLowerCase();

export function flatten(tree: Record<string, any>): Token[] {
  const out: Token[] = [];
  const walk = (node: Record<string, any>, path: string[], inheritedType?: string) => {
    const groupType = typeof node.$type === 'string' ? node.$type : inheritedType;
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith('$') || v === null || typeof v !== 'object') continue;
      if ('$value' in v) {
        out.push({ path: [...path, k], name: '', type: v.$type ?? groupType, value: v.$value, raw: v.$value, description: v.$description });
      } else walk(v, [...path, k], groupType);
    }
  };
  walk(tree, []);
  for (const t of out) t.name = cssVarName(t.path);
  return out;
}

export function cssVarName(path: string[]): string {
  const [head, ...rest] = path;
  const group = GROUP_ALIASES[head] ?? head;
  return `--${[group, ...rest].map(kebab).join('-')}`;
}

/** Resolve {alias.refs} (also inside strings/arrays/objects). Throws on cycles or missing refs. */
export function resolve(tokens: Token[]): Token[] {
  const byPath = new Map(tokens.map((t) => [t.path.join('.'), t]));
  const resolving = new Set<string>();
  const resolveValue = (v: unknown, from: string): unknown => {
    if (typeof v === 'string') {
      const whole = v.match(/^\{([^}]+)\}$/);
      if (whole) return resolveRef(whole[1], from);
      return v.replace(/\{([^}]+)\}/g, (_, ref) => String(resolveRef(ref, from)));
    }
    if (Array.isArray(v)) return v.map((x) => resolveValue(x, from));
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolveValue(x, from)]));
    return v;
  };
  const resolveRef = (ref: string, from: string): unknown => {
    const t = byPath.get(ref);
    if (!t) throw new Error(`token ${from} references missing token {${ref}}`);
    if (resolving.has(ref)) throw new Error(`alias cycle through {${ref}}`);
    resolving.add(ref);
    const val = resolveValue(t.raw, ref);
    resolving.delete(ref);
    return val;
  };
  return tokens.map((t) => ({ ...t, value: resolveValue(t.raw, t.path.join('.')) }));
}

const dim = (v: unknown): string =>
  v && typeof v === 'object' && 'value' in (v as any) ? `${(v as any).value}${(v as any).unit ?? 'px'}` : String(v);
/** A length where a bare number means px (shadow offsets, blur, spread). */
const len = (v: unknown): string => (typeof v === 'number' ? `${v}px` : dim(v));

/** Serialize one resolved token into one or more CSS declarations. */
export function toCss(t: Token): Array<[string, string]> {
  const v = t.value;
  switch (t.type) {
    case 'color': {
      const c = parseColor(v);
      if (typeof v === 'string' && !v.startsWith('#') && c) return [[t.name, v]]; // keep author's colour space (e.g. oklch)
      return [[t.name, c ? toHex(c) : String(v)]];
    }
    case 'dimension': return [[t.name, dim(v)]];
    case 'duration': return [[t.name, dim(v).replace(/(\d)px$/, '$1ms')]];
    case 'fontFamily': return [[t.name, (Array.isArray(v) ? v : [v]).map((f) => (/[\s]/.test(String(f)) && !/^["']/.test(String(f)) ? `"${f}"` : String(f))).join(', ')]];
    case 'cubicBezier': return [[t.name, Array.isArray(v) ? `cubic-bezier(${v.join(', ')})` : String(v)]];
    case 'shadow': {
      const one = (s: any) => (typeof s === 'string' ? s : `${s.inset ? 'inset ' : ''}${len(s.offsetX ?? 0)} ${len(s.offsetY ?? 0)} ${len(s.blur ?? 0)} ${len(s.spread ?? 0)} ${toHex(parseColor(s.color) ?? { r: 0, g: 0, b: 0, a: 0.2 })}`);
      return [[t.name, (Array.isArray(v) ? v : [v]).map(one).join(', ')]];
    }
    case 'typography': {
      const o = (v ?? {}) as Record<string, unknown>;
      const decl: Array<[string, string]> = [];
      if (o.fontSize !== undefined) decl.push([t.name, dim(o.fontSize)]);
      if (o.lineHeight !== undefined) decl.push([`${t.name}--line-height`, String(dim(o.lineHeight))]);
      if (o.letterSpacing !== undefined) decl.push([`${t.name}--letter-spacing`, dim(o.letterSpacing)]);
      if (o.fontWeight !== undefined) decl.push([`${t.name}--font-weight`, String(o.fontWeight)]);
      if (o.fontFamily !== undefined) decl.push([`${t.name}--font-family`, (Array.isArray(o.fontFamily) ? o.fontFamily : [o.fontFamily]).join(', ')]);
      return decl;
    }
    default: return [[t.name, typeof v === 'object' ? JSON.stringify(v) : String(v)]];
  }
}

export function buildCss(tree: Record<string, any>): { rootCss: string; themeCss: string; tokens: Token[] } {
  const tokens = resolve(flatten(tree));
  const decls = tokens.flatMap(toCss);
  const header = '/* Generated by `deos tokens build` from design/tokens.json — do not edit by hand. */\n';
  const body = decls.map(([k, v]) => `  ${k}: ${v};`).join('\n');
  return {
    tokens,
    rootCss: `${header}:root {\n${body}\n}\n`,
    // Tailwind v4: @theme variables both define utilities and emit :root custom properties.
    themeCss: `${header}@theme {\n${body}\n}\n`,
  };
}

const toPx = (v: unknown): number | null => {
  const s = dim(v);
  const m = s.match(/^(-?[\d.]+)(px|rem|em)?$/);
  if (!m) return null;
  return m[2] === 'rem' || m[2] === 'em' ? parseFloat(m[1]) * 16 : parseFloat(m[1]);
};
/** Type-scale size: a fluid clamp(min, preferred, max) counts at its maximum. */
const scalePx = (v: unknown): number | null => {
  const s = dim(v).trim();
  const c = s.match(/^clamp\((.*)\)$/);
  return c ? toPx(c[1].split(',').pop()!.trim()) : toPx(s);
};

export type ContrastResult = { fg: string; bg: string; ratio: number; min: number; use?: string; pass: boolean };

export function checkTokens(tree: Record<string, any>): { issues: TokenIssue[]; contrast: ContrastResult[]; tokens: Token[] } {
  const issues: TokenIssue[] = [];
  let tokens: Token[] = [];
  try { tokens = resolve(flatten(tree)); }
  catch (e) { return { issues: [{ level: 'error', message: (e as Error).message }], contrast: [], tokens: [] }; }
  if (!tokens.length) issues.push({ level: 'error', message: 'tokens.json contains no tokens ($value entries)' });
  for (const t of tokens) {
    if (!t.type) issues.push({ level: 'warn', message: `${t.path.join('.')} has no $type (set it on the token or its group)` });
    if (t.type === 'color' && !parseColor(t.value)) issues.push({ level: 'error', message: `${t.path.join('.')} is not a parseable colour: ${JSON.stringify(t.value)}` });
  }
  const groups = new Set(tokens.map((t) => GROUP_ALIASES[t.path[0]] ?? t.path[0]));
  for (const g of ['color', 'font', 'text', 'spacing']) if (!groups.has(g)) issues.push({ level: 'warn', message: `no "${g}" group — a complete system defines ${g} tokens` });

  // Type scale must be monotonic in declaration order within the text group.
  const sizes = tokens.filter((t) => (GROUP_ALIASES[t.path[0]] ?? t.path[0]) === 'text')
    .map((t) => ({ t, px: scalePx(t.type === 'typography' ? (t.value as any)?.fontSize : t.value) }))
    .filter((x) => x.px !== null) as Array<{ t: Token; px: number }>;
  if (sizes.length >= 3) {
    const sorted = [...sizes].sort((a, b) => a.px - b.px);
    const ratio = sorted[sorted.length - 1].px / sorted[0].px;
    if (ratio < 2.5) issues.push({ level: 'warn', message: `type scale spans only ${ratio.toFixed(2)}× (smallest→largest); premium layouts usually need ≥ 3× for real hierarchy` });
  }
  // Spacing scale on a base grid.
  const spacing = tokens.filter((t) => (GROUP_ALIASES[t.path[0]] ?? t.path[0]) === 'spacing').map((t) => ({ t, px: toPx(t.value) })).filter((x) => x.px !== null && !String(dim(x.t.value)).includes('clamp')) as Array<{ t: Token; px: number }>;
  const offGrid = spacing.filter((s) => s.px > 0 && s.px % 2 !== 0);
  if (offGrid.length) issues.push({ level: 'warn', message: `spacing values off a 2px grid: ${offGrid.map((s) => s.t.path.join('.')).join(', ')}` });

  // Declared contrast pairs.
  const pairs = (tree.$extensions?.['deos.contrast'] ?? []) as Array<{ fg: string; bg: string; min?: number; use?: string }>;
  const byPath = new Map(tokens.map((t) => [t.path.join('.'), t]));
  const lookup = (ref: string) => byPath.get(ref.replace(/^\{|\}$/g, ''));
  const results: ContrastResult[] = [];
  if (!pairs.length) issues.push({ level: 'warn', message: 'no $extensions["deos.contrast"] pairs declared — text/background pairs cannot be verified' });
  for (const p of pairs) {
    const fg = lookup(p.fg), bg = lookup(p.bg);
    if (!fg || !bg) { issues.push({ level: 'error', message: `contrast pair references unknown token: ${p.fg} on ${p.bg}` }); continue; }
    const cf = parseColor(fg.value), cb = parseColor(bg.value);
    if (!cf || !cb) { issues.push({ level: 'error', message: `contrast pair has unparseable colour: ${p.fg} on ${p.bg}` }); continue; }
    const ratio = contrast(cf, cb);
    const min = p.min ?? 4.5;
    results.push({ fg: p.fg, bg: p.bg, ratio: Math.round(ratio * 100) / 100, min, use: p.use, pass: ratio >= min });
    if (ratio < min) issues.push({ level: 'error', message: `contrast ${p.fg} on ${p.bg} = ${ratio.toFixed(2)}:1 < required ${min}:1${p.use ? ` (${p.use})` : ''}` });
  }
  return { issues, contrast: results, tokens };
}
