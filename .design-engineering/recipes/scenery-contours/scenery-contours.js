// scenery-contours.js — DEOS recipe: token-bound topographic contour lines on canvas 2D. Marching squares over a
// seeded fbm heightmap, with index contours every Nth level and one accent "datum" line. The terrain morphs very
// slowly on a seamless loop, or stays still. Zero dependencies, ES module, JSDoc-typed.
//
// - Palette: --color-scenery-ground, --color-scenery-line, --color-scenery-accent (read at init; any CSS colour syntax).
// - Time: one loop lasts (duration token × cycles); two noise layers travel on opposite circles, so the terrain
//   changes shape (it does not just pan) and frame n meets frame 0.
// - Determinism: renderFrame(i, n) draws phase i/n, a pure function of (seed, phase, size).
// - Budget: DPR ≤ 2 (lines must stay crisp), ≤ 12 redraws per second, paused off-screen and in hidden tabs,
//   one still under reduced motion (or with animate: false).

/**
 * @typedef {object} ContoursOptions
 * @property {[string, string, string]} [palette] Token names: ground, line, accent.
 * @property {string} [durationToken] Default '--duration-slow'.
 * @property {number} [cycles] Loop length in units of the duration token. Default 60 (≈ 66 s with 1100ms).
 * @property {number} [seed] Default 3.
 * @property {number} [levels] Number of contour levels. Default 16.
 * @property {number} [indexEvery] Every Nth level is an index contour (heavier). Default 4.
 * @property {number} [datum] Level drawn in the accent; -1 for none. Default: the middle level.
 * @property {number} [cell] Marching-squares cell, CSS px: smaller = smoother and slower. Default 7.
 * @property {number} [noiseScale] Terrain frequency per CSS px. Default 0.0021.
 * @property {number} [alpha] Line opacity. Default 0.42.
 * @property {number} [lineWidth] CSS px. Default 0.7.
 * @property {number} [indexWidth] CSS px. Default 1.3.
 * @property {boolean} [animate] Default true.
 * @property {number} [dprCap] Default 2.
 * @property {number} [fps] Default 12.
 *
 * @typedef {{ mode: 'live' | 'static', renderFrame: (i: number, n: number) => Promise<void>, destroy: () => void }} Scenery
 */

// Marching squares: corners a (top-left), b (top-right), c (bottom-right), d (bottom-left); edges 0 top, 1 right,
// 2 bottom, 3 left. Each case lists the edge pairs its segments join. 5 and 10 are the saddles.
const CASES = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[3, 0], [2, 1]], [[0, 2]], [[3, 0]],
  [[3, 0]], [[0, 2]], [[0, 1], [3, 2]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], []];

/**
 * @param {HTMLCanvasElement} canvas Sized by CSS.
 * @param {ContoursOptions} [options]
 * @returns {Scenery}
 */
export function mountContours(canvas, options = {}) {
  const o = {
    palette: ['--color-scenery-ground', '--color-scenery-line', '--color-scenery-accent'],
    durationToken: '--duration-slow', cycles: 60, seed: 3, levels: 16, indexEvery: 4, datum: -2, cell: 7,
    noiseScale: 0.0021, alpha: 0.42, lineWidth: 0.7, indexWidth: 1.3, animate: true, dprCap: 2, fps: 12, ...options,
  };
  const datum = o.datum === -2 ? Math.floor(o.levels / 2) : o.datum;
  const host = canvas.parentElement ?? canvas;
  const still = !o.animate || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = /** @type {CanvasRenderingContext2D} */ (canvas.getContext('2d', { alpha: false }));
  const [ground, line, accent] = readColors(o.palette, host).map(([r, g, b]) => [r * 255, g * 255, b * 255]);
  const rgb = (/** @type {number[]} */ c, a = 1) => `rgb(${c[0]} ${c[1]} ${c[2]} / ${a})`;
  const period = readDurationMs(o.durationToken, host) * o.cycles;
  const n1 = perlin2(o.seed), n2 = perlin2(o.seed + 101);
  const fbm = (/** @type {(x: number, y: number) => number} */ n, /** @type {number} */ x, /** @type {number} */ y) =>
    n(x, y) + 0.5 * n(x * 2.03 + 11.1, y * 2.03 - 7.7) + 0.25 * n(x * 4.11 - 3.3, y * 4.11 + 5.9);

  let W = 0, H = 0, phase = 0;
  /** @type {Float32Array} */ let v = new Float32Array(0);

  /** @param {number} ph */
  function draw(ph) {
    phase = ph;
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, o.dprCap);
    if (Math.round(r.width * dpr) !== canvas.width || Math.round(r.height * dpr) !== canvas.height || W !== r.width) {
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = rgb(ground);
    ctx.fillRect(0, 0, W, H);

    // Heightmap: two layers on opposite circles, so the shape morphs and the loop closes.
    const cols = Math.ceil(W / o.cell) + 1, rows = Math.ceil(H / o.cell) + 1;
    if (v.length !== cols * rows) v = new Float32Array(cols * rows);
    const a = 2 * Math.PI * ph, R = 0.35, s = o.noiseScale * o.cell;
    const ox = Math.cos(a) * R, oy = Math.sin(a) * R;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const x = i * s, y = j * s;
        v[j * cols + i] = 0.68 * fbm(n1, x + ox, y + oy) + 0.32 * fbm(n2, x * 1.7 + 40 - ox * 0.7, y * 1.7 - oy * 0.7);
      }
    }

    // Fixed levels (not min/max of this frame), so the count of lines never flickers as the terrain moves.
    const lo = -0.5, hi = 0.5;
    for (let k = 0; k < o.levels; k++) {
      const L = lo + ((k + 0.5) / o.levels) * (hi - lo);
      const isIndex = (k + 1) % o.indexEvery === 0;
      ctx.beginPath();
      for (let j = 0; j < rows - 1; j++) {
        for (let i = 0; i < cols - 1; i++) {
          const va = v[j * cols + i], vb = v[j * cols + i + 1], vc = v[(j + 1) * cols + i + 1], vd = v[(j + 1) * cols + i];
          let idx = (va > L ? 8 : 0) | (vb > L ? 4 : 0) | (vc > L ? 2 : 0) | (vd > L ? 1 : 0);
          if (idx === 0 || idx === 15) continue;
          // Saddles: both table entries assume the cell centre is above L (the two "above" corners connect
          // through it); when the centre is below, use the other pair of segments.
          if ((idx === 5 || idx === 10) && (va + vb + vc + vd) / 4 <= L) idx = idx === 5 ? 10 : 5;
          const x0 = i * o.cell, y0 = j * o.cell, c = o.cell;
          /** @param {number} e */
          const pt = (e) => {
            if (e === 0) return [x0 + c * (L - va) / (vb - va), y0];
            if (e === 1) return [x0 + c, y0 + c * (L - vb) / (vc - vb)];
            if (e === 2) return [x0 + c * (L - vd) / (vc - vd), y0 + c];
            return [x0, y0 + c * (L - va) / (vd - va)];
          };
          for (const [e1, e2] of CASES[idx]) {
            const p1 = pt(e1), p2 = pt(e2);
            ctx.moveTo(p1[0], p1[1]);
            ctx.lineTo(p2[0], p2[1]);
          }
        }
      }
      ctx.lineWidth = isIndex ? o.indexWidth : o.lineWidth;
      ctx.strokeStyle = k === datum ? rgb(accent, Math.min(1, o.alpha * 1.8)) : rgb(line, isIndex ? Math.min(1, o.alpha * 1.4) : o.alpha);
      ctx.stroke();
    }
  }

  draw(0);
  const live = still ? null : createLoop(canvas, (ms) => draw((ms / period) % 1), o.fps);
  let timer = 0;
  const ro = new ResizeObserver(() => { clearTimeout(timer); timer = window.setTimeout(() => draw(phase), 120); });
  ro.observe(canvas);

  return {
    mode: still ? 'static' : 'live',
    /** Deterministic frame i of n (one seamless loop), for `deos frames render`. Stops the live loop. */
    async renderFrame(i, n) {
      live?.stop();
      draw((i % n) / n);
    },
    destroy() {
      live?.stop();
      ro.disconnect();
      clearTimeout(timer);
    },
  };
}

/** Seeded 2D gradient (Perlin) noise in about [-0.7, 0.7]. @param {number} seed */
export function perlin2(seed) {
  const rnd = mulberry32(seed ^ 0x9e3779b9);
  const perm = new Uint8Array(512);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const grad = (/** @type {number} */ h, /** @type {number} */ x, /** @type {number} */ y) => {
    const a = (h & 7) * Math.PI / 4;
    return Math.cos(a) * x + Math.sin(a) * y;
  };
  const fade = (/** @type {number} */ t) => t * t * t * (t * (t * 6 - 15) + 10);
  return (/** @type {number} */ x, /** @type {number} */ y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const X = xi & 255, Y = yi & 255;
    const aa = perm[perm[X] + Y], ab = perm[perm[X] + Y + 1], ba = perm[perm[X + 1] + Y], bb = perm[perm[X + 1] + Y + 1];
    const u = fade(xf), v = fade(yf);
    const l1 = grad(aa, xf, yf) + u * (grad(ba, xf - 1, yf) - grad(aa, xf, yf));
    const l2 = grad(ab, xf, yf - 1) + u * (grad(bb, xf - 1, yf - 1) - grad(ab, xf, yf - 1));
    return l1 + v * (l2 - l1);
  };
}

// ── Shared scenery helpers (copied in each scenery-* recipe so every folder stands alone) ──────────────────

/** Token colours → sRGB 0–1, whatever the syntax (oklch, hex, var() aliases), through a 1×1 2D canvas.
 *  @param {string[]} names @param {Element} el @returns {number[][]} */
export function readColors(names, el) {
  const cs = getComputedStyle(el);
  const c = document.createElement('canvas');
  c.width = c.height = 1;
  const ctx = /** @type {CanvasRenderingContext2D} */ (c.getContext('2d', { willReadFrequently: true }));
  return names.map((name) => {
    const v = cs.getPropertyValue(name).trim();
    if (!v) throw new Error(`scenery: token ${name} is not defined on this element or :root`);
    ctx.fillStyle = '#000';
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return [d[0] / 255, d[1] / 255, d[2] / 255];
  });
}

/** '1100ms' | '1.1s' → ms. @param {string} name @param {Element} el */
export function readDurationMs(name, el) {
  const v = getComputedStyle(el).getPropertyValue(name).trim();
  const m = /^(-?[\d.]+)(ms|s)$/.exec(v);
  if (!m) throw new Error(`scenery: duration token ${name} is missing or not a time (${v || 'empty'})`);
  return Number(m[1]) * (m[2] === 's' ? 1000 : 1);
}

/** Small seeded PRNG (mulberry32). @param {number} seed */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** rAF loop with an fps cap that only runs while the element is on screen and the tab is visible.
 *  `draw` receives the elapsed running time in ms (paused time does not count).
 *  @param {Element} el @param {(ms: number) => void} draw @param {number} fps */
export function createLoop(el, draw, fps) {
  let raf = 0, onScreen = false, stopped = false, elapsed = 0, last = 0, acc = 0;
  const step = 1000 / fps;
  /** @param {number} now */
  const tick = (now) => {
    raf = 0;
    if (!running()) return;
    const dt = last ? Math.min(now - last, 100) : 0;
    last = now;
    elapsed += dt;
    acc += dt;
    if (acc >= step || dt === 0) { acc %= step; draw(elapsed); }
    if (!stopped) raf = requestAnimationFrame(tick);
  };
  const running = () => !stopped && onScreen && !document.hidden;
  const kick = () => { if (running() && !raf) { last = 0; raf = requestAnimationFrame(tick); } };
  const io = new IntersectionObserver(([e]) => { onScreen = Boolean(e?.isIntersecting); kick(); });
  io.observe(el);
  document.addEventListener('visibilitychange', kick);
  return {
    stop() {
      stopped = true;
      cancelAnimationFrame(raf);
      raf = 0;
      io.disconnect();
      document.removeEventListener('visibilitychange', kick);
    },
  };
}
