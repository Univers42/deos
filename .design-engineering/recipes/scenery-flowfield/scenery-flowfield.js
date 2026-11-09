// scenery-flowfield.js — DEOS recipe: a token-bound flow-field drawing on canvas 2D. Particles follow the curl of a
// seeded noise field and leave thin, faint strokes that accumulate like a plotter drawing. It draws itself once,
// over (duration token × cycles), then holds. Zero dependencies, ES module, JSDoc-typed.
//
// - Palette: --color-scenery-ground, --color-scenery-line, --color-scenery-accent (read at init; any CSS colour syntax).
// - Determinism: frame i of n is the drawing after round((i + 1) / n × steps) steps, a pure function of (seed, size).
// - Budget: DPR ≤ 1.5, one stroke() per colour per animation frame, ≤ 30 fps, paused off-screen and in hidden tabs,
//   finished drawing at once under reduced motion; no work at all once the drawing is complete.

/**
 * @typedef {object} FlowfieldOptions
 * @property {[string, string, string]} [palette] Token names: ground, line, accent.
 * @property {string} [durationToken] Default '--duration-slow'.
 * @property {number} [cycles] Drawing time in units of the duration token. Default 24 (≈ 26 s with 1100ms).
 * @property {number} [seed] Default 7.
 * @property {number} [density] Particles per 1000 CSS px². Default 0.5.
 * @property {number} [steps] Steps per particle over the whole drawing. Default 420.
 * @property {number} [stepPx] Step length in CSS px. Default 1.2.
 * @property {number} [noiseScale] Field frequency per CSS px: lower = broader currents. Default 0.0016.
 * @property {number} [alpha] Stroke opacity: the drawing builds up by accumulation. Default 0.08.
 * @property {number} [lineWidth] In CSS px. Default 0.7.
 * @property {number} [accentShare] Share of particles drawn in the accent. Default 0.04.
 * @property {number} [dprCap] Default 1.5.
 * @property {number} [fps] Default 30.
 *
 * @typedef {{ mode: 'live' | 'static', renderFrame: (i: number, n: number) => Promise<void>, destroy: () => void }} Scenery
 */

/**
 * @param {HTMLCanvasElement} canvas Sized by CSS.
 * @param {FlowfieldOptions} [options]
 * @returns {Scenery}
 */
export function mountFlowfield(canvas, options = {}) {
  const o = {
    palette: ['--color-scenery-ground', '--color-scenery-line', '--color-scenery-accent'],
    durationToken: '--duration-slow', cycles: 24, seed: 7, density: 0.5, steps: 420, stepPx: 1.2,
    noiseScale: 0.0016, alpha: 0.08, lineWidth: 0.7, accentShare: 0.04, dprCap: 1.5, fps: 30, ...options,
  };
  const host = canvas.parentElement ?? canvas;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = /** @type {CanvasRenderingContext2D} */ (canvas.getContext('2d', { alpha: false }));
  const [ground, line, accent] = readColors(o.palette, host).map(([r, g, b]) => [r * 255, g * 255, b * 255]);
  const rgb = (/** @type {number[]} */ c, a = 1) => `rgb(${c[0]} ${c[1]} ${c[2]} / ${a})`;
  const totalMs = readDurationMs(o.durationToken, host) * o.cycles;
  const noise = perlin2(o.seed);

  let W = 0, H = 0, dpr = 1, step = 0;
  /** @type {{ x: number, y: number, age: number, life: number, accent: boolean }[]} */ let ps = [];
  /** @type {() => number} */ let rnd = mulberry32(o.seed);

  const field = (/** @type {number} */ x, /** @type {number} */ y) => {
    // curl of a 2-octave potential: divergence-free, so strokes swirl and never bunch into sinks
    const s = o.noiseScale, e = 0.5;
    const n = (/** @type {number} */ px, /** @type {number} */ py) => noise(px * s, py * s) + 0.5 * noise(px * s * 2.1 + 31.7, py * s * 2.1 - 12.3);
    const dx = (n(x, y + e) - n(x, y - e)) / (2 * e);
    const dy = -(n(x + e, y) - n(x - e, y)) / (2 * e);
    const len = Math.hypot(dx, dy) || 1;
    return [dx / len, dy / len];
  };
  const spawn = (/** @type {boolean} */ isAccent) => ({ x: rnd() * W, y: rnd() * H, age: 0, life: 60 + rnd() * 220, accent: isAccent });

  function reset() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, o.dprCap);
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = rgb(ground);
    ctx.fillRect(0, 0, W, H);
    ctx.lineWidth = o.lineWidth;
    ctx.lineCap = 'round';
    rnd = mulberry32(o.seed);
    const count = Math.max(40, Math.round((W * H) / 1000 * o.density));
    ps = Array.from({ length: count }, (_, k) => spawn(k < count * o.accentShare));
    step = 0;
  }

  /** Advance every particle `k` steps, one stroke() per colour per step batch. @param {number} k */
  function advance(k) {
    for (let s = 0; s < k && step < o.steps; s++, step++) {
      for (const group of [false, true]) {
        ctx.beginPath();
        for (const p of ps) {
          if (p.accent !== group) continue;
          const [vx, vy] = field(p.x, p.y);
          const nx = p.x + vx * o.stepPx, ny = p.y + vy * o.stepPx;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(nx, ny);
          p.x = nx; p.y = ny; p.age++;
          if (p.age > p.life || nx < 0 || ny < 0 || nx > W || ny > H) Object.assign(p, spawn(p.accent));
        }
        ctx.strokeStyle = group ? rgb(accent, Math.min(1, o.alpha * 3)) : rgb(line, o.alpha);
        ctx.stroke();
      }
    }
  }

  /** Bring the drawing to exactly `target` steps (restarting if it is already past). @param {number} target */
  function drawTo(target) {
    if (target < step) reset();
    advance(target - step);
  }

  reset();
  /** @type {{ stop: () => void } | null} */ let live = null;
  if (reduced) drawTo(o.steps); // the finished drawing is the poster
  else {
    live = createLoop(canvas, (ms) => {
      drawTo(Math.min(o.steps, Math.floor((ms / totalMs) * o.steps)));
      if (step >= o.steps) live?.stop(); // complete: hold, no more work
    }, o.fps);
  }

  let timer = 0;
  const ro = new ResizeObserver(() => {
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      const r = canvas.getBoundingClientRect();
      if (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1) return;
      const done = step;
      reset();
      drawTo(done); // same drawing, new size
    }, 150);
  });
  ro.observe(canvas);

  return {
    mode: reduced ? 'static' : 'live',
    /** Deterministic frame i of n (the drawing as it builds), for `deos frames render`. Stops the live loop. */
    async renderFrame(i, n) {
      live?.stop();
      const r = canvas.getBoundingClientRect();
      if (Math.abs(r.width - W) >= 1 || Math.abs(r.height - H) >= 1) reset();
      drawTo(Math.round(((i + 1) / n) * o.steps));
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
