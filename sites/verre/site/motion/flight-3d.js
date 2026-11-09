// "Pale to dark", live (INTERACTIONS § Home 3; contracts/home.md §03.5). Six glasses of the sample flight on the
// glass-topped counter, a candle behind each, the Cycles plate of the bottle wall behind them all. The camera tracks
// along the render's own path as the reader scrolls. Each wine's colour is the light that passes through it
// (Beer–Lambert with its sigma_per_m), so the order pale to dark is computed, not painted.
// Every number comes from /data/flight-scene.json (written by design/assets/generative/flight_scene.py from
// blender/verre.py and facts.json). three.js 0.187.0, self-hosted (sites/verre/tools/vendor-three.mjs); this module is
// only ever loaded by the gate in flight.js, so three.js is never in the first load.
// Rendering is on demand: while the camera moves or the flames settle (1.5 s after the last scroll), never idle.
import * as THREE from '../vendor/three.module.min.js';
import { nearestGlass, readoutText } from './readout.js';

const PHONE = '(max-width: 767px)'; // INTERACTIONS: read once at mount
const DAMPING = 4; // λ of the camera's exponential follow, 1/s (INTERACTIONS § Home 3)
const SETTLE_MS = 1500; // flames keep breathing this long after scrolling stops, then nothing draws
const FLICKER = 0.06; // flame intensity ±6%
// Look constants, matched by eye to the frame-30 Cycles poster (flight-scene.json: the Cycles watts are to be
// "scaled for three.js by eye against the poster"; three.js has no smoke absorption at grazing angles).
const LOOK = { candle: 0.015, pendant: 0.015, smoke: 0.4, pool: 0.4, wax: 0.06, tumblerEnv: 0.2, halo: 0.06, wineEnv: 0.25, glassEnv: 1, slabEnv: 0.3 };

/**
 * Linear sRGB of a blackbody at `kelvin`, max channel 1: the same CIE 1931 fit and matrix as verre.py
 * blackbody_rgb() (Wyman, Sloan & Shirley 2013), so the white balance matches the renders'.
 * @param {number} kelvin
 */
export function blackbody(kelvin) {
  const g = (x, mu, s1, s2) => Math.exp(-0.5 * ((x - mu) / (x < mu ? s1 : s2)) ** 2);
  let X = 0, Y = 0, Z = 0;
  for (let lam = 380; lam <= 780; lam += 5) {
    const m = lam * 1e-9;
    const b = 1 / (m ** 5 * (Math.exp(1.4388e-2 / (m * kelvin)) - 1));
    X += b * (1.056 * g(lam, 599.8, 37.9, 31.0) + 0.362 * g(lam, 442.0, 16.0, 26.7) - 0.065 * g(lam, 501.1, 20.4, 26.2));
    Y += b * (0.821 * g(lam, 568.8, 46.9, 40.5) + 0.286 * g(lam, 530.9, 16.3, 31.1));
    Z += b * (1.217 * g(lam, 437.0, 11.8, 36.0) + 0.681 * g(lam, 459.0, 26.0, 13.8));
  }
  const v = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z]
    .map((c) => Math.max(0, c));
  const k = Math.max(...v);
  return v.map((c) => c / k);
}

/** A smooth, repeatable noise in [−1, 1] (sum of incommensurate sines; no state, so scrolling back replays it). */
const wobble = (t, seed) => (Math.sin(t * 1.7 + seed * 3.1) * 0.6 + Math.sin(t * 2.9 + seed * 7.3) * 0.3 + Math.sin(t * 5.3 + seed * 1.9) * 0.1);

/**
 * @param {HTMLElement} section  the [data-seq] element
 * @param {string} sceneUrl  the scene data (the section's data-scene)
 */
export async function mountFlight(section, sceneUrl) {
  const response = await fetch(sceneUrl);
  if (!response.ok) throw new Error(`${sceneUrl}: HTTP ${response.status}`);
  const data = await response.json();
  const frame = /** @type {HTMLElement} */ (section.querySelector('[data-seq-frame]'));
  const stage = /** @type {HTMLElement} */ (section.querySelector('[data-seq-stage]'));
  const captions = /** @type {HTMLElement[]} */ ([...section.querySelectorAll('[data-seq-from]')]);
  const live = section.querySelector('[data-readout]');
  const phone = matchMedia(PHONE).matches;

  // ------------------------------------------------------------------ renderer
  const canvas = document.createElement('canvas');
  canvas.setAttribute('data-seq-canvas', '');
  canvas.setAttribute('aria-hidden', 'true');
  frame.append(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, phone ? 1.25 : 1.5)); // INTERACTIONS "Performance budget"
  // the wine refracts an out-of-focus plate: half-resolution transmission is invisible, and it keeps a DPR 2 laptop
  // on an integrated GPU free of long tasks (Iris Xe, 2160×1129 canvas: 2 tasks up to 65 ms at full, none at half)
  renderer.transmissionResolutionScale = 0.5;
  // the renders' grade (verre.py render_settings): AgX, exposure +0.6 stops
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 2 ** data.grade.exposure;

  const scene = new THREE.Scene();
  const linear = (rgb) => new THREE.Color().setRGB(rgb[0], rgb[1], rgb[2], THREE.LinearSRGBColorSpace);
  // camera white balance (data.grade.white_balance_K): divide every light by the white point, as Cycles' WB does
  const white = blackbody(data.grade.white_balance_K);
  const balanced = (rgb) => {
    const c = rgb.map((v, i) => v / white[i]);
    const k = Math.max(...c);
    return linear(c.map((v) => v / k));
  };
  // tokens arrive as oklch(); three.js parses sRGB only, so let the browser resolve them through a 1-px canvas
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const cssColor = (value) => {
    probe.fillStyle = value;
    probe.fillRect(0, 0, 1, 1);
    const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
    return new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
  };
  const deep = cssColor(getComputedStyle(section).getPropertyValue('--seq-bg').trim());
  scene.background = deep;

  // ------------------------------------------------------------------ the backdrop plate (bottle wall, baked blur)
  // AVIF first (half the bytes), WebP if it does not decode; the 1080 variant on phones
  const sized = (url) => (phone ? url.replace(/-\d+\.(avif|webp)$/, '-1080.$1') : url);
  const loader = new THREE.TextureLoader();
  const plate = await loader.loadAsync(sized(data.backdrop.image_avif)).catch(() => loader.loadAsync(sized(data.backdrop.image)));
  plate.colorSpace = THREE.SRGBColorSpace;
  plate.anisotropy = 4;
  const plateMesh = () => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(data.backdrop.size[0], data.backdrop.size[1]),
      new THREE.MeshBasicMaterial({ map: plate, toneMapped: false }), // the grade is baked in (flight-scene.json)
    );
    m.position.set(...data.backdrop.center);
    return m;
  };

  // ------------------------------------------------------------------ environment: the room the glass reflects
  // the plate itself (so rims, feet and slab mirror the real wall, at its real brightness) and the practicals;
  // used as an envMap on the glossy materials only: the scene is lit by its point lights
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new THREE.Scene();
  room.background = deep;
  const card = (color, strength, w, h, pos) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: color.clone().multiplyScalar(strength), side: THREE.DoubleSide }));
    m.position.set(...pos);
    m.lookAt(0, 1.15, 0);
    room.add(m);
  };
  const pendantColour = balanced(data.pendant.rgb_linear);
  const candleColour = balanced(data.candles[0].light.rgb_linear);
  card(pendantColour, 6, 0.5, 0.5, data.pendant.position);
  for (const c of data.candles) card(candleColour, 3, 0.08, 0.08, c.light.position);
  room.add(plateMesh());
  const env = pmrem.fromScene(room, 0.03).texture;

  scene.add(plateMesh());

  // ------------------------------------------------------------------ the counter: float glass over oak
  const ct = data.counter;
  const oak = linear(ct.oak_rgb_linear);
  const slab = new THREE.Mesh(
    new THREE.BoxGeometry(ct.length, ct.slab_thickness, ct.depth),
    new THREE.MeshPhysicalMaterial({ color: oak, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04, ior: ct.slab_ior, envMap: env, envMapIntensity: LOOK.slabEnv }),
  );
  slab.position.set(ct.x0 + ct.length / 2, ct.top_y - ct.slab_thickness / 2, ct.front_z - ct.depth / 2);
  scene.add(slab);

  // ------------------------------------------------------------------ glasses and wine
  const lathe = (pts, segments) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), segments);
  const glassGeometry = lathe(data.glass.lathe, phone ? 48 : 72);
  const wineGeometry = lathe(data.wine.lathe, phone ? 48 : 72);
  // the light's path through 12 cl (three.js `thickness`): the path the readout's percentages use
  const path = data.wine.path_m;
  const glassMaterial = new THREE.MeshPhysicalMaterial({
    // a thin clear shell: what shows is its reflection (black diffuse, Fresnel specular), added over what is behind;
    // not transmissive, so it never hides the wine from the transmission pass
    color: 0, metalness: 0, roughness: 0.03, ior: data.glass.ior, specularIntensity: 1,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, envMap: env, envMapIntensity: LOOK.glassEnv,
  });
  const byNo = new Map(data.wines.map((w) => [w.no, w]));
  const candleLight = balanced(data.candles[0].light.rgb_linear);
  for (const g of data.glasses) {
    const w = byNo.get(g.no);
    const group = new THREE.Group();
    group.position.set(...g.base);
    const shell = new THREE.Mesh(glassGeometry, glassMaterial);
    shell.renderOrder = 2;
    const wine = new THREE.Mesh(wineGeometry, new THREE.MeshPhysicalMaterial({
      color: 0xffffff, metalness: 0, roughness: 0.02, ior: 1.34, transmission: 1, thickness: path,
      // Beer–Lambert from sigma_per_m. three.js applies attenuationColor^(thickness ÷ attenuationDistance), so stating it
      // at the 12 cl path (exp(−σ·path) at distance = path) is the same law as exp(−σ) at 1 m, but stays in float range:
      // exp(−σ) underflows for the dark wines (No. 18: σ_G 85 /m), and the JSON's 6-decimal copy of it reads 0.
      attenuationColor: linear(w.sigma_per_m.map((s) => Math.exp(-s * path))), attenuationDistance: path,
      envMap: env, envMapIntensity: LOOK.wineEnv,
      toneMapped: false, // what it transmits is the plate, already graded: keep both in one pipeline
    }));
    group.add(wine, shell);
    scene.add(group);

    // the pool of coloured light the wine throws on the counter, in front of the glass: candle × exp(−σ·path)
    const t = w.sigma_per_m.map((s) => Math.exp(-s * path));
    const pool = new THREE.Mesh(new THREE.CircleGeometry(0.06, 40), new THREE.MeshBasicMaterial({
      map: glowTexture(), color: new THREE.Color(candleLight.r * t[0], candleLight.g * t[1], candleLight.b * t[2])
      .multiplyScalar(LOOK.pool),
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    pool.rotation.x = -Math.PI / 2;
    pool.scale.set(1, 1.8, 1);
    pool.position.set(g.base[0], ct.top_y + 0.0005, g.base[2] + 0.13);
    scene.add(pool);
  }

  // ------------------------------------------------------------------ candles in smoked tumblers
  const flames = [];
  for (const [i, c] of data.candles.entries()) {
    const wax = new THREE.Mesh(
      new THREE.CylinderGeometry(c.radius, c.radius, c.height, 32),
      // a tea light in its cup, seen through smoke: only the flame and its glow should read
      new THREE.MeshStandardMaterial({ color: candleLight.clone().multiplyScalar(LOOK.wax), roughness: 0.9 }),
    );
    wax.position.set(c.base[0], c.base[1] + c.height / 2, c.base[2]);
    const tumbler = new THREE.Mesh(
      new THREE.CylinderGeometry(c.tumbler.outer_radius, c.tumbler.outer_radius, c.tumbler.height, 40, 1, true),
      new THREE.MeshPhysicalMaterial({
        // smoked glass: a dark, glossy shell that lets exp(−σ · 2 · wall) of the light behind it through
        color: deep, roughness: 0.12, metalness: 0,
        transparent: true, opacity: 1 - Math.min(...c.tumbler.sigma_per_m.map((s) => Math.exp(-s * 2 * c.tumbler.wall))) + LOOK.smoke,
        depthWrite: false, side: THREE.DoubleSide, envMap: env, envMapIntensity: LOOK.tumblerEnv,
      }),
    );
    tumbler.position.set(c.base[0], c.base[1] + c.tumbler.height / 2, c.base[2]);
    const f = c.flame;
    const flame = new THREE.Mesh(new THREE.SphereGeometry(f.max_radius, 16, 12), new THREE.MeshBasicMaterial({ color: balanced(f.rgb_linear).multiplyScalar(6) }));
    flame.scale.set(1, f.height / (2 * f.max_radius), 1);
    flame.position.set(c.base[0], c.base[1] + c.height + f.base_above_wax + f.height / 2, c.base[2]);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: candleLight.clone().multiplyScalar(0.9), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    halo.scale.setScalar(LOOK.halo);
    halo.position.copy(flame.position);
    // the candle mirrored in the slab (no reflection pass: a dimmer halo below the surface)
    const mirror = halo.clone();
    mirror.material = halo.material.clone();
    mirror.material.opacity = 0.35;
    mirror.position.y = 2 * ct.top_y - flame.position.y;
    const light = new THREE.PointLight(candleLight, c.light.power_W * LOOK.candle, 2.5, 2);
    light.position.set(...c.light.position);
    scene.add(wax, tumbler, flame, halo, mirror, light);
    flames.push({ light, halo, base: light.intensity, seed: i * 1.37 });
  }
  const pendant = new THREE.PointLight(pendantColour, data.pendant.power_W * LOOK.pendant, 4, 2);
  pendant.position.set(...data.pendant.position);
  scene.add(pendant);

  // ------------------------------------------------------------------ camera: the render's lens, height and path
  const lens = phone ? data.camera.tall : data.camera.wide;
  // the poster's own aspect (its natural size; until it decodes, the frame's: then the gauge fits its larger side)
  const poster = /** @type {HTMLImageElement | null} */ (frame.querySelector('[data-seq-poster]'));
  await poster?.decode().catch(() => {});
  const posterAspect = poster?.naturalWidth ? poster.naturalWidth / poster.naturalHeight : null;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.02, 20);
  const x0 = phone ? lens.x_start : data.camera.path.x0;
  const x1 = phone ? -lens.x_start : data.camera.path.x1;
  const cameraX = (u) => x0 + (x1 - x0) * (0.5 - 0.5 * Math.cos(Math.PI * u));
  camera.position.set(cameraX(0), lens.height_y, lens.z);

  function resize() {
    const w = Math.max(1, frame.clientWidth), h = Math.max(1, frame.clientHeight);
    renderer.setSize(w, h, false);
    const va = w / h;
    camera.aspect = va;
    // Frame what the still layout shows: the render's film (Blender AUTO: sensor_mm on the poster's larger side),
    // cropped like the poster's object-fit: cover, so the canvas lands on the poster it fades over.
    const pa = posterAspect ?? va;
    const [fw, fh] = pa >= 1 ? [lens.sensor_mm, lens.sensor_mm / pa] : [lens.sensor_mm * pa, lens.sensor_mm];
    const filmH = va >= pa ? fw / va : fh;
    camera.filmGauge = filmH * Math.max(va, 1); // three.js: film height = filmGauge ÷ max(aspect, 1)
    camera.setFocalLength(lens.lens_mm);
    // Blender's lens shift is in units of the render's larger side: move the window up by shift × sensor_mm
    camera.setViewOffset(w, h, 0, -lens.shift_y * lens.sensor_mm * (h / filmH), w, h);
  }

  // ------------------------------------------------------------------ scroll → u → camera, captions, readout
  const progress = () => {
    const r = section.getBoundingClientRect();
    const span = r.height - stage.offsetHeight;
    return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
  };
  let target = progress(), current = target, shown = -1, raf = 0, last = performance.now();
  let lastScroll = 0, settle = 0, visible = true, destroyed = false;

  function apply(u) {
    camera.position.x = cameraX(u);
    section.style.setProperty('--seq-progress', u.toFixed(4));
    for (const c of captions) c.toggleAttribute('data-active', u >= Number(c.dataset.seqFrom) && u <= Number(c.dataset.seqTo));
    const k = nearestGlass(u);
    if (k !== shown && live) {
      shown = k;
      live.textContent = readoutText(k);
    }
  }

  function tick(now) {
    raf = 0;
    const dt = Math.min(0.5, (now - last) / 1000); // a slow frame catches up instead of crawling
    last = now;
    target = progress();
    current += (target - current) * (1 - Math.exp(-DAMPING * dt));
    if (Math.abs(target - current) < 1e-4) current = target;
    const since = now - lastScroll;
    if (since < SETTLE_MS) settle += dt;
    const phase = window.scrollY * 0.004 + settle * 2;
    for (const f of flames) {
      const n = wobble(phase, f.seed);
      f.light.intensity = f.base * (1 + FLICKER * n);
      f.halo.material.opacity = 1 + FLICKER * n;
    }
    apply(current);
    renderer.render(scene, camera);
    if (!destroyed && visible && (current !== target || since < SETTLE_MS)) raf = requestAnimationFrame(tick);
  }
  const wake = () => {
    if (!raf && !destroyed && visible) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };
  const onScroll = () => { lastScroll = performance.now(); wake(); };

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }, { rootMargin: '10% 0px' });
  const ro = new ResizeObserver(() => { resize(); wake(); });

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    destroy();
    section.classList.remove('is-live', 'is-ready');
    section.classList.add('is-error'); // the still: the poster and the six captions
  });

  function destroy() {
    destroyed = true;
    cancelAnimationFrame(raf);
    removeEventListener('scroll', onScroll);
    io.disconnect();
    ro.disconnect();
    renderer.dispose();
    pmrem.dispose();
  }

  // first frame, then the canvas crossfades over the poster (sequence.css, --duration-slow). Shaders are compiled
  // first, off the main thread where the GPU allows it, so the first frames while scrolling don't stall on them.
  resize();
  if (renderer.extensions.has('KHR_parallel_shader_compile')) await renderer.compileAsync(scene, camera);
  apply(current);
  renderer.render(scene, camera);
  section.classList.add('is-ready');
  section.querySelector('.flight__credit-live')?.removeAttribute('hidden');
  addEventListener('scroll', onScroll, { passive: true });
  io.observe(section);
  ro.observe(frame);
  return { destroy };
}

/** A soft round glow (radial falloff), drawn once on a canvas and shared. */
function glowTexture() {
  if (glowTexture.cache) return glowTexture.cache;
  const size = 64;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [stop, a] of [[0, 1], [0.25, 0.55], [0.6, 0.12], [1, 0]]) grad.addColorStop(stop, `rgba(255,255,255,${a})`);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  glowTexture.cache = new THREE.CanvasTexture(c);
  return glowTexture.cache;
}
