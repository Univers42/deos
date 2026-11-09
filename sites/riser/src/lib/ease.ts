// Reads motion tokens (`--ease-*`, `--duration-*`) as numbers for code that animates outside CSS (the canvas).

/** `cubic-bezier(x1, y1, x2, y2)` → y(t), solved for x = t (Newton steps, then bisection). */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number): (t: number) => number {
  const bx = (s: number) => 3 * x1 * s * (1 - s) ** 2 + 3 * x2 * s * s * (1 - s) + s ** 3;
  const by = (s: number) => 3 * y1 * s * (1 - s) ** 2 + 3 * y2 * s * s * (1 - s) + s ** 3;
  const dx = (s: number) => 3 * x1 * (1 - s) ** 2 + 6 * (x2 - x1) * s * (1 - s) + 3 * (1 - x2) * s * s;
  return (t: number) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let s = t;
    for (let i = 0; i < 8; i++) {
      const err = bx(s) - t;
      if (Math.abs(err) < 1e-6) return by(s);
      const d = dx(s);
      if (Math.abs(d) < 1e-6) break;
      s -= err / d;
    }
    let lo = 0;
    let hi = 1;
    s = t;
    for (let i = 0; i < 30; i++) {
      if (bx(s) < t) lo = s;
      else hi = s;
      s = (lo + hi) / 2;
    }
    return by(s);
  };
}

/** Parses a `cubic-bezier(…)` token value; anything else falls back to linear. */
export function parseEase(value: string): (t: number) => number {
  const m = value.match(/cubic-bezier\(([^)]+)\)/);
  const n = m ? m[1].split(',').map(Number) : [];
  return n.length === 4 && n.every(Number.isFinite) ? cubicBezier(n[0], n[1], n[2], n[3]) : (t) => Math.min(1, Math.max(0, t));
}

/** Parses a `--duration-*` token value ("900ms", "0.6s") to seconds. */
export function parseDuration(value: string): number {
  const m = value.trim().match(/^([\d.]+)(ms|s)$/);
  if (!m) return 0;
  return m[2] === 'ms' ? Number(m[1]) / 1000 : Number(m[1]);
}
