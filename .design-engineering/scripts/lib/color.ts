// Colour parsing + WCAG 2 contrast. Supports hex, rgb[a](), hsl[a](), oklch(), and DTCG colour objects.
export type RGBA = { r: number; g: number; b: number; a: number }; // r,g,b in 0..255, a in 0..1

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

function parseNum(s: string, scale: number): number {
  s = s.trim();
  if (s.endsWith('%')) return (parseFloat(s) / 100) * scale;
  return parseFloat(s);
}

export function parseColor(input: unknown): RGBA | null {
  if (input && typeof input === 'object') return fromDtcgObject(input as Record<string, unknown>);
  if (typeof input !== 'string') return null;
  const s = input.trim().toLowerCase();
  if (s === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
  if (s === 'black') return { r: 0, g: 0, b: 0, a: 1 };
  if (s === 'white') return { r: 255, g: 255, b: 255, a: 1 };
  let m = s.match(/^#([0-9a-f]{3,8})$/);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = [...h].map((ch) => ch + ch).join('');
    if (h.length !== 6 && h.length !== 8) return null;
    const n = (i: number) => parseInt(h.slice(i, i + 2), 16);
    return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) / 255 : 1 };
  }
  m = s.match(/^(rgba?|hsla?|oklch)\((.*)\)$/);
  if (!m) return null;
  const [fn, body] = [m[1], m[2]];
  const [main, slashAlpha] = body.split('/');
  const parts = main.includes(',') ? main.split(',') : main.trim().split(/\s+/);
  let alphaStr = slashAlpha?.trim();
  if (!alphaStr && parts.length === 4) alphaStr = parts.pop()!.trim();
  const a = alphaStr ? clamp(parseNum(alphaStr, 1)) : 1;
  if (fn.startsWith('rgb')) {
    const [r, g, b] = parts.map((p) => clamp(parseNum(p, 255), 0, 255));
    return { r, g, b, a };
  }
  if (fn.startsWith('hsl')) {
    const h = parseFloat(parts[0]);
    const sat = parseNum(parts[1], 1);
    const l = parseNum(parts[2], 1);
    return { ...hslToRgb(h, sat, l), a };
  }
  // oklch(L C H): L in 0..1 or %, C ~0..0.4, H degrees
  const L = parts[0].trim().endsWith('%') ? parseFloat(parts[0]) / 100 : parseFloat(parts[0]);
  const C = parseNum(parts[1], 0.4);
  const H = parts[2] === 'none' ? 0 : parseFloat(parts[2]);
  return { ...oklchToRgb(L, C, H), a };
}

function fromDtcgObject(o: Record<string, unknown>): RGBA | null {
  if (typeof o.hex === 'string') {
    const c = parseColor(o.hex);
    if (c && typeof o.alpha === 'number') c.a = o.alpha;
    return c;
  }
  const comps = o.components as number[] | undefined;
  if (!Array.isArray(comps)) return null;
  const alpha = typeof o.alpha === 'number' ? o.alpha : 1;
  if (o.colorSpace === 'srgb') return { r: comps[0] * 255, g: comps[1] * 255, b: comps[2] * 255, a: alpha };
  if (o.colorSpace === 'oklch') return { ...oklchToRgb(comps[0], comps[1], comps[2]), a: alpha };
  if (o.colorSpace === 'hsl') return { ...hslToRgb(comps[0], comps[1] / 100, comps[2] / 100), a: alpha };
  return null;
}

function hslToRgb(h: number, s: number, l: number) {
  h = ((h % 360) + 360) % 360;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return { r: f(0) * 255, g: f(8) * 255, b: f(4) * 255 };
}

function oklchToRgb(L: number, C: number, H: number) {
  const hr = (H * Math.PI) / 180;
  const a = C * Math.cos(hr), b = C * Math.sin(hr);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3;
  const lin = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  const enc = (x: number) => clamp(x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055) * 255;
  return { r: enc(lin[0]), g: enc(lin[1]), b: enc(lin[2]) };
}

export function toHex(c: RGBA): string {
  const h = (v: number) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0');
  return `#${h(c.r)}${h(c.g)}${h(c.b)}${c.a < 1 ? h(c.a * 255) : ''}`;
}

/** Alpha-composite fg over an opaque bg. */
export function composite(fg: RGBA, bg: RGBA): RGBA {
  const a = fg.a;
  return { r: fg.r * a + bg.r * (1 - a), g: fg.g * a + bg.g * (1 - a), b: fg.b * a + bg.b * (1 - a), a: 1 };
}

export function luminance(c: RGBA): number {
  const ch = (v: number) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
}

/** WCAG 2.x contrast ratio. A translucent fg is composited over bg first. */
export function contrast(fg: RGBA, bg: RGBA): number {
  const f = fg.a < 1 ? composite(fg, bg) : fg;
  const [l1, l2] = [luminance(f), luminance(bg)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

/** Hue in degrees (0..360) and saturation (0..1) — used by template-tell heuristics. */
export function hueSat(c: RGBA): { h: number; s: number; l: number } {
  const r = c.r / 255, g = c.g / 255, b = c.b / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: h * 60, s, l };
}
