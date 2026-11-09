// scenery-waves.js — DEOS recipe: a token-bound WebGL backdrop. fbm value noise with two levels of domain warp
// gives slow fog, swell or aurora. Zero dependencies, ES module, JSDoc-typed.
//
// - Palette: four CSS custom properties (default --color-scenery-1…4: deep, mid, light, accent), read at init.
// - Time: one loop lasts (duration token × cycles); default --duration-slow × 48. Phase runs on a circle in noise
//   space, so the last frame meets the first.
// - Shape: `seed`. No Math.random, no clock in renderFrame(i, n): frame i of n is a pure function of (seed, i/n, size).
// - Budget: DPR ≤ 1.5, drawn at `resolution` × CSS size and stretched (the image is soft by design), ≤ 30 fps,
//   paused off-screen and in hidden tabs, one static frame under reduced motion, CSS gradient fallback without WebGL.

const VERT = 'attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }';

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uPhase;
uniform vec2 uSeed;
uniform float uScale;
uniform float uStretch;
uniform float uWarp;
uniform float uGrain;
uniform vec3 uC0, uC1, uC2, uC3;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8); // rotate each octave: no axis-aligned streaks
  for (int k = 0; k < 5; k++) { v += a * noise(p); p = r * p * 2.0 + 17.0; a *= 0.5; }
  return v;
}
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y) * uScale;
  p = vec2(p.x / uStretch, p.y) + uSeed;     // stretched: banks of fog, swell lines; 1.0 = isotropic clouds
  float a = 6.2831853 * uPhase;
  vec2 loop = vec2(cos(a), sin(a)) * 0.55;  // a circle in noise space: phase 1 == phase 0
  vec2 q = vec2(fbm(p + loop), fbm(p + vec2(5.2, 1.3) - loop));
  vec2 r = vec2(fbm(p + uWarp * q + vec2(1.7, 9.2) + 0.5 * loop), fbm(p + uWarp * q + vec2(8.3, 2.8)));
  float f = fbm(p + uWarp * r);
  vec3 col = mix(uC0, uC1, smoothstep(0.2, 0.8, f));
  col = mix(col, uC2, smoothstep(0.55, 1.05, length(q)) * 0.55);  // the light band, soft
  col = mix(col, uC3, smoothstep(0.66, 0.95, r.x) * 0.3);         // the accent: rare and faint
  col *= mix(0.88, 1.0, smoothstep(0.95, 0.15, length(uv - 0.5))); // gentle vignette
  col += (hash(gl_FragCoord.xy) - 0.5) * uGrain;                   // static dither: no 8-bit banding, no boiling
  gl_FragColor = vec4(col, 1.0);
}`;

/**
 * @typedef {object} WavesOptions
 * @property {[string, string, string, string]} [palette] Token names: deep, mid, light, accent.
 * @property {string} [durationToken] Duration token for the time scale. Default '--duration-slow'.
 * @property {number} [cycles] Loop length in units of the duration token. Default 48 (≈ 53 s with 1100ms).
 * @property {number} [seed] Integer; picks the region of noise space. Default 1.
 * @property {number} [scale] Feature size: higher = smaller, busier shapes. Default 1.3.
 * @property {number} [stretch] Horizontal stretch of the noise: 1 = isotropic clouds, 2–3 = fog banks or swell. Default 2.2.
 * @property {number} [warp] Domain-warp strength: 0 = plain clouds, > 2 = marbled. Default 1.5.
 * @property {number} [grain] Dither amplitude. Default 0.012.
 * @property {number} [dprCap] Default 1.5.
 * @property {number} [resolution] Drawing-buffer scale versus CSS × DPR. Default 0.6.
 * @property {number} [fps] Live frame-rate cap. Default 30.
 * @property {number} [posterPhase] Phase shown under reduced motion (0–1). Default 0.
 *
 * @typedef {{ mode: 'live' | 'static' | 'fallback', renderFrame: (i: number, n: number) => Promise<void>, destroy: () => void }} Scenery
 */

/**
 * @param {HTMLCanvasElement} canvas  Sized by CSS; its parent gets .is-fallback without WebGL.
 * @param {WavesOptions} [options]
 * @returns {Scenery}
 */
export function mountWaves(canvas, options = {}) {
  const o = {
    palette: ['--color-scenery-1', '--color-scenery-2', '--color-scenery-3', '--color-scenery-4'],
    durationToken: '--duration-slow', cycles: 48, seed: 1, scale: 1.3, stretch: 2.2, warp: 1.5, grain: 0.012,
    dprCap: 1.5, resolution: 0.6, fps: 30, posterPhase: 0, ...options,
  };
  const host = canvas.parentElement ?? canvas;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fallback = (/** @type {string} */ why) => {
    host.classList.add('is-fallback'); // CSS shows the token gradient poster
    if (why) console.warn('[scenery-waves]', why);
    return { mode: /** @type {const} */ ('fallback'), renderFrame: async () => {}, destroy() { host.classList.remove('is-fallback'); } };
  };

  const maybeGl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!maybeGl) return fallback('WebGL unavailable; showing the CSS poster');
  const gl = maybeGl; // non-null from here on, including inside the hoisted draw()
  const program = link(gl);
  if (!program) return fallback('shader failed to compile; showing the CSS poster');

  const colors = readColors(o.palette, host);
  const period = readDurationMs(o.durationToken, host) * o.cycles;
  const u = (/** @type {string} */ name) => gl.getUniformLocation(program, name);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); // one big triangle
  const aPos = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  ['uC0', 'uC1', 'uC2', 'uC3'].forEach((n, k) => gl.uniform3fv(u(n), colors[k]));
  const rnd = mulberry32(o.seed);
  gl.uniform2f(u('uSeed'), rnd() * 40, rnd() * 40);
  gl.uniform1f(u('uScale'), o.scale);
  gl.uniform1f(u('uStretch'), o.stretch);
  gl.uniform1f(u('uWarp'), o.warp);
  gl.uniform1f(u('uGrain'), o.grain);
  const uRes = u('uRes'), uPhase = u('uPhase');

  let phase = o.posterPhase;
  /** @param {number} ph */
  function draw(ph) {
    phase = ph;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uPhase, ph);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, o.dprCap) * o.resolution;
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (w !== canvas.width || h !== canvas.height) { canvas.width = w; canvas.height = h; draw(phase); }
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();
  draw(phase);

  const live = reduced ? null : createLoop(canvas, (ms) => draw((ms / period) % 1), o.fps);
  const onLost = (/** @type {Event} */ e) => { e.preventDefault(); live?.stop(); host.classList.add('is-fallback'); };
  canvas.addEventListener('webglcontextlost', onLost);

  return {
    mode: reduced ? 'static' : 'live',
    /** Deterministic frame i of n (one seamless loop), for `deos frames render`. Stops the live loop. */
    async renderFrame(i, n) {
      live?.stop();
      resize();
      draw((i % n) / n);
      gl.finish();
    },
    destroy() {
      live?.stop();
      ro.disconnect();
      canvas.removeEventListener('webglcontextlost', onLost);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}

/** @param {WebGLRenderingContext} gl */
function link(gl) {
  const sh = (/** @type {number} */ type, /** @type {string} */ src) => {
    const s = /** @type {WebGLShader} */ (gl.createShader(type));
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const p = /** @type {WebGLProgram} */ (gl.createProgram());
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);
  return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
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
