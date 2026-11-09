// scenery-terrain-flight.js — DEOS recipe: a token-bound raymarched landscape. The camera flies low along a river
// valley between eroded ridges while the sun drops from afternoon to dusk. Zero dependencies, ES module, JSDoc-typed.
//
// - Palette: four CSS custom properties (default --color-scenery-1…4: deep, mid, light, accent), read at init and
//   lit in linear light. deep = shadow and night sky, mid = valley ground, light = haze, snow and day sky,
//   accent = the sun, its glow and the dusk horizon. No other colour exists in the scene.
// - Time: one flight lasts (duration token × cycles); default --duration-slow × 54 ≈ 59 s. It plays once, then holds
//   the dusk frame (zero work afterwards). renderFrame(i, n) draws progress i / (n − 1): frame 0 is the afternoon,
//   frame n − 1 is dusk. A flight, not a loop.
// - Shape: `seed`. No Math.random, no clock in renderFrame: frame i of n is a pure function of (seed, i/n, size).
// - Budget: live = `resolution` (0.5) × CSS × min(DPR, 1.5), ≤ 24 fps, `liveSteps` march steps, no shadow rays,
//   paused off-screen and in hidden tabs. Offline frames (renderFrame) = full CSS size, `renderSteps`, soft shadows.
//   Reduced motion: one still at `posterProgress`. Without WebGL: the CSS gradient poster from the same tokens.

const VERT = 'attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }';

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uT;          // flight progress 0..1
uniform vec2 uSeed;
uniform float uSteps;      // march budget: live vs offline
uniform float uShadows;    // 0 or 1
uniform float uDistance;   // length of the flight, in terrain units
uniform float uAltitude;   // camera clearance over the valley floor
uniform vec2 uSun;         // elevation at t = 0 and t = 1 (radians)
uniform float uAzimuth;    // sun azimuth from the flight axis (radians)
uniform float uHaze;
uniform float uGrain;
uniform vec3 uC0, uC1, uC2, uC3; // deep, mid, light, accent (linear)

const float WATER = 0.2;
const mat2 M = mat2(0.8, -0.6, 0.6, 0.8);

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// value noise with its analytic derivatives: (n, dn/dx, dn/dy)
vec3 noised(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f), du = 6.0 * f * (1.0 - f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  float k = a - b - c + d;
  return vec3(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y, du * vec2(b - a + k * u.y, c - a + k * u.x));
}
// the river's centre line: two incommensurate sines, so the valley never repeats within a flight
float pathX(float z) { return 2.2 * sin(z * 0.11) + 1.3 * sin(z * 0.047 + 1.7); }

// Eroded fbm: each octave is damped by the slope accumulated so far, so ridges stay sharp and valleys fill smooth.
float terrain(vec2 x, int oct) {
  vec2 p = x * 0.32 + uSeed;
  float a = 0.0, b = 1.0;
  vec2 d = vec2(0.0);
  for (int k = 0; k < 10; k++) {
    if (k >= oct) break;
    vec3 n = noised(p);
    d += n.yz;
    a += b * n.x / (1.0 + dot(d, d));
    b *= 0.5;
    p = M * p * 2.0;
  }
  float v = smoothstep(0.5, 4.5, abs(x.x - pathX(x.y))); // 0 on the river, 1 on the valley walls
  return a * (0.4 + 3.0 * v) + 0.7 * v * v - 0.1;
}

float march(vec3 ro, vec3 rd, float tmax) {
  float t = 0.05;
  for (int i = 0; i < 220; i++) {
    if (float(i) >= uSteps) break;
    vec3 p = ro + rd * t;
    float h = p.y - terrain(p.xz, t < 6.0 ? 7 : 5);
    if (abs(h) < 0.0015 * t || t > tmax) break;
    t += 0.42 * h;
  }
  return t;
}

float softShadow(vec3 ro, vec3 rd) {
  float res = 1.0, t = 0.04;
  for (int i = 0; i < 40; i++) {
    vec3 p = ro + rd * t;
    float h = p.y - terrain(p.xz, 5);
    res = min(res, 9.0 * h / t);
    t += clamp(h, 0.04, 0.5);
    if (res < 0.002 || t > 14.0) break;
  }
  return clamp(res, 0.0, 1.0);
}

vec3 normalAt(vec2 x, float t) {
  float e = max(0.0015, 0.0012 * t);
  float h = terrain(x, 9);
  return normalize(vec3(h - terrain(x + vec2(e, 0.0), 9), e, h - terrain(x + vec2(0.0, e), 9)));
}

float clouds(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int k = 0; k < 5; k++) { v += a * noised(p).x; p = M * p * 2.03; a *= 0.5; }
  return v;
}

void main() {
  float t01 = clamp(uT, 0.0, 1.0);
  float dusk = smoothstep(0.0, 1.0, t01);
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

  // camera: on the river line, at a clearance over a smoothed floor, banking into the bends
  float z = 4.0 + t01 * uDistance;
  float floorY = 0.0;
  for (int k = 0; k < 4; k++) { float zz = z + float(k) - 1.0; floorY += terrain(vec2(pathX(zz), zz), 3); }
  floorY = max(WATER, floorY * 0.25);
  vec3 ro = vec3(pathX(z), floorY + uAltitude, z);
  vec3 ta = vec3(pathX(z + 3.0), floorY + uAltitude * 0.55, z + 3.0);
  float bank = -0.9 * (pathX(z + 1.5) - 2.0 * pathX(z) + pathX(z - 1.5)); // roll from the path's curvature
  vec3 cw = normalize(ta - ro);
  vec3 cu = normalize(cross(cw, vec3(sin(bank), cos(bank), 0.0)));
  vec3 cv = cross(cu, cw);
  vec3 rd = normalize(uv.x * cu + uv.y * cv + 1.55 * cw);

  float el = mix(uSun.x, uSun.y, dusk);
  vec3 sun = normalize(vec3(sin(uAzimuth) * cos(el), sin(el), cos(uAzimuth) * cos(el)));
  float sd = max(dot(rd, sun), 0.0);

  // light, all from tokens: the sun warms from haze-white to the accent; the sky darkens towards deep
  vec3 sunCol = mix(mix(uC2, uC3, 0.3), uC3 * 0.9, dusk) * mix(3.2, 1.7, dusk);
  vec3 zenith = mix(mix(uC2, uC0, 0.45), uC0, dusk * 0.8) * mix(1.0, 0.5, dusk);
  // the horizon glows on the sun's side at dusk and stays cool-grey away from it
  float toSun = pow(max(dot(normalize(rd.xz + 1e-4), normalize(sun.xz)), 0.0), 2.0);
  vec3 horizon = mix(uC2 * 1.1, mix(mix(uC2, uC0, 0.55), mix(uC2, uC3, 0.8), toSun), dusk) * mix(1.0, 0.8, dusk);
  vec3 skyAmb = mix(zenith, horizon, 0.4);

  float tmax = 38.0;
  float t = march(ro, rd, tmax);
  float tw = rd.y < 0.0 ? (WATER - ro.y) / rd.y : 1e9;
  vec3 haze = mix(mix(horizon, mix(uC0, uC3, 0.3), dusk * 0.5), uC3 * mix(1.0, 1.3, dusk), pow(sd, 6.0) * mix(0.3, 0.7, dusk));
  vec3 col;

  if (t < tmax || tw < tmax) {
    vec3 c;
    float tt;
    if (tw < t) {
      // water: the sky reflected with Fresnel, over a deep bed; a sun glint
      tt = tw;
      vec3 p = ro + rd * tw;
      vec2 rip = 0.035 * (noised(p.xz * 26.0 + vec2(0.0, uT * 12.0)).yz - 0.6 * noised(p.xz * 9.0).yz); // fine ripples
      vec3 n = normalize(vec3(rip.x, 1.0, rip.y));
      vec3 rr = reflect(rd, n);
      float fre = 0.04 + 0.96 * pow(1.0 - max(dot(-rd, n), 0.0), 5.0);
      vec3 sky = mix(horizon, zenith, pow(max(rr.y, 0.0), 0.45));
      c = mix(uC0 * 0.35, sky, fre);
      c += sunCol * pow(max(dot(rr, sun), 0.0), 600.0) * 1.2 * (uShadows > 0.5 ? softShadow(p + vec3(0.0, 0.01, 0.0), sun) : 1.0);
    } else {
      tt = t;
      vec3 p = ro + rd * t;
      vec3 n = normalAt(p.xz, t);
      // material: valley ground (mid) → rock (mid into deep, lifted) on steep faces → snow (light) high and flat
      vec3 rock = mix(uC1, uC0, 0.5) + uC2 * 0.04;
      vec3 alb = mix(uC1, rock, smoothstep(0.82, 0.62, n.y));
      float snow = smoothstep(2.7, 3.5, p.y + 0.5 * n.y + 0.4 * noised(p.xz * 3.0).x) * smoothstep(0.55, 0.78, n.y);
      alb = mix(alb, uC2 * 1.05, snow);
      alb *= 0.85 + 0.3 * noised(p.xz * 14.0).x; // ground texture: fields, scree
      float dif = max(dot(n, sun), 0.0);
      float sh = dif > 0.001 && uShadows > 0.5 ? softShadow(p + n * 0.01, sun) : (uShadows > 0.5 ? 0.0 : smoothstep(0.0, 0.4, dif));
      float amb = 0.5 + 0.5 * n.y;
      vec3 back = normalize(vec3(-sun.x, 0.0, -sun.z));
      float bounce = max(dot(n, back), 0.0) * 0.15;
      c = alb * (sunCol * dif * sh + skyAmb * amb * 0.55 + uC3 * bounce * 0.3);
      c *= mix(0.6, 1.0, smoothstep(0.0, 1.2, p.y)); // valley floor sits in its own shade
    }
    // aerial perspective: exponential fog plus a denser layer in the valley
    vec3 p = ro + rd * tt;
    float fog = 1.0 - exp(-tt * 0.022 * uHaze * (1.0 + 1.2 * exp(-max(p.y, 0.0) * 1.6)));
    col = mix(c, haze, fog);
  } else {
    col = mix(horizon, zenith, pow(max(rd.y, 0.0), 0.6));
    // high cloud deck, lit from below as the sun goes down
    if (rd.y > 0.0) {
      vec2 cp = rd.xz / (rd.y + 0.12) * 0.7 + uSeed * 0.3 + vec2(0.0, t01 * 0.8);
      float cl = smoothstep(0.48, 0.82, clouds(cp)) * smoothstep(0.0, 0.3, rd.y);
      vec3 clCol = mix(uC2 * 1.1, mix(uC3, uC0, 0.25) * 1.3, dusk) + uC3 * pow(sd, 4.0) * 0.6;
      col = mix(col, clCol, cl * 0.75);
    }
    col += uC3 * (pow(sd, 8.0) * 0.35 + pow(sd, 90.0) * 0.8);
    col += sunCol * smoothstep(0.9993, 0.9997, sd) * 2.0; // the disc
  }
  col += uC3 * pow(sd, 3.0) * 0.08 * dusk;            // glare towards the low sun
  col = 1.0 - exp(-col * mix(1.4, 1.1, dusk));        // exposure tonemap: dusk is darker, not just warmer
  col = pow(col, vec3(1.0 / 2.2));                    // linear → sRGB
  vec2 q = gl_FragCoord.xy / uRes;
  col *= mix(0.86, 1.0, smoothstep(0.95, 0.2, length(q - 0.5))); // gentle vignette
  col += (hash(gl_FragCoord.xy) - 0.5) * uGrain;                 // static dither
  gl_FragColor = vec4(col, 1.0);
}`;

/**
 * @typedef {object} FlightOptions
 * @property {[string, string, string, string]} [palette] Token names: deep, mid, light, accent.
 * @property {string} [durationToken] Duration token for the time scale. Default '--duration-slow'.
 * @property {number} [cycles] Flight length in units of the duration token. Default 54 (≈ 59 s with 1100ms).
 * @property {number} [seed] Integer; picks the valley. Default 1.
 * @property {number} [distance] Terrain units flown in one flight. Default 14.
 * @property {number} [altitude] Camera clearance over the valley floor. Default 0.5.
 * @property {[number, number]} [sun] Sun elevation in degrees at the start and the end. Default [24, 1].
 * @property {number} [azimuth] Sun azimuth in degrees from the flight axis (+ = right). Default 18.
 * @property {number} [haze] Aerial-perspective density multiplier. Default 1.
 * @property {number} [grain] Dither amplitude. Default 0.012.
 * @property {number} [dprCap] Default 1.5.
 * @property {number} [resolution] Live drawing-buffer scale versus CSS × DPR. Default 0.5.
 * @property {number} [fps] Live frame-rate cap. Default 24.
 * @property {number} [liveSteps] Ray-march steps per pixel, live. Default 90.
 * @property {number} [renderSteps] Ray-march steps per pixel, offline frames. Default 200.
 * @property {number} [posterProgress] Progress shown under reduced motion (0–1). Default 0.6.
 *
 * @typedef {{ mode: 'live' | 'static' | 'fallback', renderFrame: (i: number, n: number) => Promise<void>, destroy: () => void }} Scenery
 */

/**
 * @param {HTMLCanvasElement} canvas  Sized by CSS; its parent gets .is-fallback without WebGL.
 * @param {FlightOptions} [options]
 * @returns {Scenery}
 */
export function mountTerrainFlight(canvas, options = {}) {
  const o = {
    palette: ['--color-scenery-1', '--color-scenery-2', '--color-scenery-3', '--color-scenery-4'],
    durationToken: '--duration-slow', cycles: 54, seed: 1, distance: 14, altitude: 0.5, sun: [24, 1], azimuth: 18,
    haze: 1, grain: 0.012, dprCap: 1.5, resolution: 0.5, fps: 24, liveSteps: 90, renderSteps: 200, posterProgress: 0.6,
    ...options,
  };
  const host = canvas.parentElement ?? canvas;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fallback = (/** @type {string} */ why) => {
    host.classList.add('is-fallback'); // CSS shows the token gradient poster
    if (why) console.warn('[scenery-terrain-flight]', why);
    return { mode: /** @type {const} */ ('fallback'), renderFrame: async () => {}, destroy() { host.classList.remove('is-fallback'); } };
  };

  const maybeGl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: true });
  if (!maybeGl) return fallback('WebGL unavailable; showing the CSS poster');
  const gl = maybeGl;
  const program = link(gl);
  if (!program) return fallback('shader failed to compile; showing the CSS poster');

  const colors = readColors(o.palette, host).map((c) => c.map(toLinear));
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
  gl.uniform2f(u('uSeed'), rnd() * 60, rnd() * 60);
  gl.uniform1f(u('uDistance'), o.distance);
  gl.uniform1f(u('uAltitude'), o.altitude);
  const rad = Math.PI / 180;
  gl.uniform2f(u('uSun'), o.sun[0] * rad, o.sun[1] * rad);
  gl.uniform1f(u('uAzimuth'), o.azimuth * rad);
  gl.uniform1f(u('uHaze'), o.haze);
  gl.uniform1f(u('uGrain'), o.grain);
  const uRes = u('uRes'), uT = u('uT'), uSteps = u('uSteps'), uShadows = u('uShadows');

  let progress = reduced ? o.posterProgress : 0;
  let offline = false; // renderFrame switches to full resolution, more steps and shadow rays
  /** @param {number} t */
  function draw(t) {
    progress = t;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uT, t);
    gl.uniform1f(uSteps, offline ? o.renderSteps : o.liveSteps);
    gl.uniform1f(uShadows, offline ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  const resize = (redraw = true) => {
    const dpr = Math.min(devicePixelRatio || 1, o.dprCap) * (offline ? 1 : o.resolution);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (w !== canvas.width || h !== canvas.height) { canvas.width = w; canvas.height = h; if (redraw) draw(progress); }
  };
  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas);
  resize();
  draw(progress);

  // Live: fly once over the period, then hold the dusk frame and stop drawing.
  /** @type {{ stop: () => void } | null} */
  let live = null;
  if (!reduced) {
    live = createLoop(canvas, (ms) => {
      const t = Math.min(ms / period, 1);
      draw(t);
      if (t >= 1) live?.stop();
    }, o.fps);
  }
  const onLost = (/** @type {Event} */ e) => { e.preventDefault(); live?.stop(); host.classList.add('is-fallback'); };
  canvas.addEventListener('webglcontextlost', onLost);

  return {
    mode: reduced ? 'static' : 'live',
    /** Deterministic frame i of n: progress i / (n − 1), afternoon → dusk, at full resolution with shadows. */
    async renderFrame(i, n) {
      live?.stop();
      offline = true;
      resize(false); // one draw per frame: an offline frame costs seconds in software GL
      draw(n > 1 ? Math.min(i, n - 1) / (n - 1) : 0);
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

/** sRGB channel (0–1) → linear light. @param {number} c */
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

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
