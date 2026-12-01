// ASAP motion prototype. The page works without this file (flat version); this adds the 3D environment on capable devices.
import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';

const CLIPS = ['page', 'engines', 'graph', 'whiteboard', 'calendar', 'assistant', 'governance'];
const html = document.documentElement;
const mq = q => window.matchMedia(q).matches;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { } } };

/* ---------- theme ---------- */
const savedTheme = store.get('asap-theme');
if (savedTheme) html.dataset.theme = savedTheme;
const isDark = () => html.dataset.theme ? html.dataset.theme === 'dark' : mq('(prefers-color-scheme: dark)');
const onThemeChange = [];
document.querySelector('.theme').addEventListener('click', () => {
  html.dataset.theme = isDark() ? 'light' : 'dark'; store.set('asap-theme', html.dataset.theme);
  onThemeChange.forEach(f => f());
});

/* ---------- device tier (worked out locally, never sent) ---------- */
const calm = mq('(prefers-reduced-motion: reduce)');
const cores = navigator.hardwareConcurrency || 0;
const mem = navigator.deviceMemory || 0;
const conn = navigator.connection || {};
const saver = !!conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '');
let gl2 = false; try { gl2 = !!document.createElement('canvas').getContext('webgl2'); } catch { }
const autoTier = (!gl2 || saver) ? 'flat' : (cores >= 6 && (mem === 0 || mem >= 4) && window.innerWidth >= 700 ? 'full' : 'light');
const TIERS = ['full', 'light', 'flat'];
const asked = new URLSearchParams(location.search).get('tier');
const chosen = TIERS.includes(asked) ? asked : (TIERS.includes(store.get('asap-tier')) ? store.get('asap-tier') : null);
let tier = chosen || autoTier;

function readout(reason) {
  const why = [cores ? `${cores} cores` : 'cores unknown', gl2 ? 'WebGL 2' : 'no WebGL 2'];
  if (calm) why.push('reduced motion: still pictures'); if (saver) why.push('data saver on'); if (reason) why.push(reason);
  document.querySelector('[data-tier-label]').textContent = { full: '3D', light: '3D light', flat: 'Flat' }[tier] + (chosen ? ' (your choice)' : '');
  document.querySelector('[data-tier-why]').textContent = '· ' + why.join(' · ');
  document.querySelectorAll('[data-tier]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tier === tier)));
}
document.querySelectorAll('[data-tier]').forEach(b => b.addEventListener('click', () => {
  store.set('asap-tier', b.dataset.tier === autoTier ? null : b.dataset.tier);
  const u = new URL(location.href); u.searchParams.delete('tier'); location.href = u.pathname + u.hash;
}));

/* ---------- tour dialog ---------- */
const box = document.querySelector('.tourbox');
document.querySelectorAll('[data-tour]').forEach(b => b.addEventListener('click', () => { box.showModal(); if (!calm) box.querySelector('video').play().catch(() => { }); }));
box.addEventListener('close', () => box.querySelector('video').pause());

const sources = (v, c, big) => {
  for (const [src, type] of [[`media/${c}-960.webm`, 'video/webm'], [`media/${c}${big ? '' : '-960'}.mp4`, 'video/mp4']]) {
    const s = document.createElement('source'); s.src = src; s.type = type; v.appendChild(s);
  }
};

if (tier === 'flat') { readout(gl2 ? '' : 'flat because this browser has no WebGL 2'); flat(); }
else {
  try { three(); readout(''); }
  catch (e) { console.warn('3D could not start, showing the flat page', e); tier = 'flat'; html.classList.remove('three'); readout('3D could not start here'); flat(); }
}

/* ---------- flat version ---------- */
function flat() {
  html.classList.add('flat-mode');
  const vids = [...document.querySelectorAll('.flat video')];
  vids.forEach(v => { if (!v.firstChild) sources(v, v.dataset.clip, true); if (calm) v.controls = true; });
  if (calm) return;
  const io = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? e.target.play().catch(() => { }) : e.target.pause(); }), { threshold: 0.35 });
  vids.forEach(v => io.observe(v));
}

/* ---------- 3D environment ---------- */
function three() {
  const full = tier === 'full';
  const canvas = document.getElementById('stage');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: full, alpha: true, powerPreference: 'high-performance' });
  html.classList.add('three');
  const DPR = Math.min(window.devicePixelRatio || 1, full ? 1.75 : 1.25);
  renderer.setPixelRatio(DPR);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = full; renderer.shadowMap.type = THREE.VSMShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.fog = new THREE.Fog(0xffffff, 10, 30);
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 90);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x9aa0a6, 0.55));
  const sun = new THREE.DirectionalLight(0xffffff, 1.5);
  sun.castShadow = full; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 16; sun.shadow.blurSamples = 20; sun.shadow.bias = -0.0006;
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 6, bottom: -6, near: 0.5, far: 32 });
  scene.add(sun, sun.target);

  /* floor: a faint survey grid that fades into fog, plus a shadow catcher */
  const FLOOR = -1.3;
  const gridCanvas = Object.assign(document.createElement('canvas'), { width: 256, height: 256 });
  const gridTex = new THREE.CanvasTexture(gridCanvas); gridTex.wrapS = gridTex.wrapT = THREE.RepeatWrapping; gridTex.repeat.set(60, 16); gridTex.anisotropy = 8;
  const grid = new THREE.Mesh(new THREE.PlaneGeometry(120, 32), new THREE.MeshBasicMaterial({ map: gridTex, transparent: true, depthWrite: false }));
  grid.rotation.x = -Math.PI / 2; grid.position.set(14, FLOOR, 0); scene.add(grid);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(120, 32), new THREE.ShadowMaterial({ opacity: 0.08 }));
  ground.rotation.x = -Math.PI / 2; ground.position.set(14, FLOOR + 0.001, 0); ground.receiveShadow = true; scene.add(ground);

  /* the mark as a monolith: the A, its through-line, and the line running on through the whole scene */
  const AH = 2.5, S = AH / 88, AX = -3.0;
  const toV = (x, y) => [(x - 60) * S, (104 - y) * S];
  const shape = new THREE.Shape();
  [[21, 104], [50, 16], [70, 16], [99, 104], [80.5, 104], [60, 41.5], [39.5, 104]].forEach(([x, y], i) => { const [a, b] = toV(x, y); i ? shape.lineTo(a, b) : shape.moveTo(a, b); });
  shape.closePath();
  const stone = new THREE.MeshPhysicalMaterial({ color: 0xE9EBE6, roughness: 0.34, metalness: 0.12, clearcoat: 0.6, clearcoatRoughness: 0.25 });
  const AD = 0.5;
  const monolith = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: AD, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 3 }), stone);
  monolith.position.set(AX, FLOOR, -AD / 2); monolith.castShadow = full; scene.add(monolith);

  const RAIL_Y = FLOOR + (104 - 73) * S;
  const lineMat = new THREE.MeshStandardMaterial({ color: 0x2340C8, emissive: 0x2340C8, emissiveIntensity: 0.4, roughness: 0.3, metalness: 0.1 });
  const barR = 7 * S, barL = 100 * S;
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(barR, barR, barL, 32), lineMat); bar.rotation.z = Math.PI / 2; bar.position.set(AX, RAIL_Y, 0); bar.castShadow = full; scene.add(bar);
  const nodeGeo = new THREE.SphereGeometry(9.5 * S, 40, 20);
  const nodeL = new THREE.Mesh(nodeGeo, lineMat); nodeL.position.set(AX - 50 * S, RAIL_Y, 0); scene.add(nodeL);
  const nodeR = new THREE.Mesh(nodeGeo, lineMat); nodeR.position.set(AX + 50 * S, RAIL_Y, 0); scene.add(nodeR);
  const RAIL_X0 = AX + 50 * S, RAIL_X1 = 36, RR = 0.028;
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(RR, RR, RAIL_X1 - RAIL_X0, 16), lineMat);
  rail.rotation.z = Math.PI / 2; rail.position.set((RAIL_X0 + RAIL_X1) / 2, RAIL_Y, 0); scene.add(rail);

  /* tool screens with the real product footage, each plugged into the line */
  const PW = 1.6, PH = 1.0, PD = 0.045, B = 0.028, GAP = 4.2, PY = RAIL_Y + 0.62, PZ = 0.42;
  const bodyGeo = new RoundedBoxGeometry(PW, PH, PD, 4, 0.03);
  const screenGeo = new THREE.PlaneGeometry(PW - 2 * B, PH - 2 * B);
  const loader = new THREE.TextureLoader();
  const turn = new THREE.Euler(0, -0.24, 0);
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.4, metalness: 0.6 });
  const panels = CLIPS.map((c, i) => {
    const video = document.createElement('video');
    Object.assign(video, { muted: true, loop: true, playsInline: true, preload: calm ? 'none' : 'auto' });
    video.setAttribute('muted', ''); video.setAttribute('playsinline', '');
    sources(video, c, false);
    const poster = loader.load(`media/${c}-poster.jpg`); poster.colorSpace = THREE.SRGBColorSpace; poster.anisotropy = 4;
    const vt = new THREE.VideoTexture(video); vt.colorSpace = THREE.SRGBColorSpace;
    const screen = new THREE.MeshBasicMaterial({ map: poster, toneMapped: false });
    video.addEventListener('playing', () => { if (screen.map !== vt) { screen.map = vt; screen.needsUpdate = true; } }, { once: true });
    const g = new THREE.Group();
    const body = new THREE.Mesh(bodyGeo, stone); body.castShadow = full;
    const s = new THREE.Mesh(screenGeo, screen); s.position.z = PD / 2 + 0.0015;
    g.add(body, s);
    const x = 1.2 + i * GAP;
    g.position.set(x, PY, PZ); g.rotation.copy(turn); scene.add(g);
    // stem from the line up to the screen, and a socket on the line
    const top = V(x - 0.05, PY - PH / 2 + 0.02, PZ - 0.06), foot = V(x - 0.05, RAIL_Y, 0);
    const len = top.distanceTo(foot);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, len, 10), stemMat);
    stem.position.copy(top).add(foot).multiplyScalar(0.5); stem.quaternion.setFromUnitVectors(V(0, 1, 0), top.clone().sub(foot).normalize()); scene.add(stem);
    const socket = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 24), lineMat); socket.rotation.z = Math.PI / 2; socket.position.copy(foot); scene.add(socket);
    return { g, video, playing: false, i, x };
  });

  /* light travelling along the line, towards the A */
  const PULSES = full ? 28 : 14;
  const pulseMat = new THREE.MeshBasicMaterial({ color: 0x8EA2FF, toneMapped: false });
  const pulses = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.045, 0.26, 4, 12), pulseMat, PULSES);
  const seeds = Array.from({ length: PULSES }, (_, k) => k / PULSES + Math.random() * 0.02);
  const m4 = new THREE.Matrix4(), rotZ = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2)), one = V(1, 1, 1);
  scene.add(pulses);

  /* seven engine units by the engines screen: they light up as the checks did */
  const units = [];
  const unitGeo = new RoundedBoxGeometry(0.2, 0.075, 0.26, 3, 0.02), ledGeo = new THREE.BoxGeometry(0.13, 0.012, 0.004);
  const E = panels[1];
  for (let k = 0; k < 7; k++) {
    const u = new THREE.Group();
    const m = new THREE.Mesh(unitGeo, stone); m.castShadow = full;
    const led = new THREE.Mesh(ledGeo, new THREE.MeshBasicMaterial({ color: 0x9aa0a6, toneMapped: false })); led.position.set(0, 0, 0.131);
    u.add(m, led); u.position.set(E.x - 0.78 + k * 0.25, FLOOR + 0.04, PZ + 0.55); u.rotation.y = -0.24; scene.add(u);
    units.push({ led });
  }

  /* the workspace graph: a point cloud that takes the app's own layouts */
  const N = full ? 6000 : 2400;
  const pos = new Float32Array(N * 3), hel = new Float32Array(N * 3), con = new Float32Array(N * 3), col = new Float32Array(N * 3), rnd = new Float32Array(N);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const t = i / N, r = 1.2 * (0.82 + 0.18 * Math.random()), y = 1 - 2 * (i + 0.5) / N, rr = Math.sqrt(1 - y * y), a = i * golden;
    pos.set([Math.cos(a) * rr * r, y * r, Math.sin(a) * rr * r], i * 3);
    const ha = t * Math.PI * 2 * 15, hr = 0.22 + 1.05 * t;
    hel.set([Math.cos(ha) * hr, (t - 0.5) * 2.3, Math.sin(ha) * hr], i * 3);
    const layer = Math.floor(Math.sqrt(Math.random()) * 11) / 11, ca = Math.random() * Math.PI * 2, cr = 0.08 + layer * 1.25;
    con.set([Math.cos(ca) * cr, 1.15 - layer * 2.3, Math.sin(ca) * cr], i * 3);
    rnd[i] = Math.random();
  }
  const gg = new THREE.BufferGeometry();
  gg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  gg.setAttribute('aHelix', new THREE.BufferAttribute(hel, 3));
  gg.setAttribute('aCone', new THREE.BufferAttribute(con, 3));
  gg.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
  gg.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 1));
  const gm = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uMorph: { value: 0 }, uSize: { value: 10 * DPR }, uOpacity: { value: 0 } },
    vertexShader: `attribute vec3 aHelix; attribute vec3 aCone; attribute vec3 aCol; attribute float aRnd;
      uniform float uMorph, uSize; varying vec3 vC;
      void main() { float m = clamp(uMorph * 1.3 - aRnd * 0.3, 0.0, 2.0);
        vec3 p = mix(position, aHelix, smoothstep(0.0, 1.0, m)); p = mix(p, aCone, smoothstep(1.0, 2.0, m));
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_PointSize = uSize * (0.9 + aRnd * 0.6) / -mv.z; gl_Position = projectionMatrix * mv; vC = aCol; }`,
    fragmentShader: `uniform float uOpacity; varying vec3 vC;
      void main() { float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.28, d); if (a < 0.01) discard; gl_FragColor = vec4(vC, a * uOpacity); }`,
  });
  const cloud = new THREE.Points(gg, gm);
  cloud.position.set(panels[2].x + 0.75, PY + 0.1, PZ - 1.9); cloud.scale.setScalar(1.15);
  scene.add(cloud);

  /* palette follows the page tokens, light and dark */
  const accent = new THREE.Color(), idle = new THREE.Color();
  function paint() {
    const cs = getComputedStyle(html), get = n => new THREE.Color(cs.getPropertyValue(n).trim());
    const bg = get('--bg'), dark = isDark(), ink = get('--ink');
    scene.fog.color.copy(bg);
    stone.color.set(dark ? 0x2A2F36 : 0xE9EBE6);
    ground.material.opacity = dark ? 0.3 : 0.08;
    accent.copy(get('--accent')); idle.copy(get('--line'));
    lineMat.color.copy(accent); lineMat.emissive.copy(accent); lineMat.emissiveIntensity = dark ? 0.9 : 0.35;
    pulseMat.color.set(dark ? 0xC9D3FF : 0x8EA2FF);
    const g2 = gridCanvas.getContext('2d'); g2.clearRect(0, 0, 256, 256);
    g2.strokeStyle = `rgba(${Math.round(ink.r * 255)},${Math.round(ink.g * 255)},${Math.round(ink.b * 255)},${dark ? 0.1 : 0.07})`; g2.lineWidth = 2;
    g2.strokeRect(0, 0, 256, 256); gridTex.needsUpdate = true;
    const cols = [ink, get('--accent'), get('--sec'), get('--accent').lerp(bg, 0.45), ink.clone().lerp(bg, 0.5)];
    for (let i = 0; i < N; i++) { const c = cols[i % 7 === 0 ? 1 : (i % 3 === 0 ? 3 : i % 5 === 0 ? 2 : i % 2 ? 0 : 4)]; col.set([c.r, c.g, c.b], i * 3); }
    gg.attributes.aCol.needsUpdate = true;
    gm.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending; gm.needsUpdate = true;
  }
  paint(); onThemeChange.push(paint);
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint);

  /* camera path: one stop per section; wide screens keep the subject right of the copy, narrow ones centre it above */
  const secs = [...document.querySelectorAll('.sec')];
  function keysFor(aspect) {
    const wide = aspect >= 1.05, k = [];
    const fitDist = w => (w / 2) / (Math.tan(THREE.MathUtils.degToRad(17.5)) * Math.min(aspect, 1.6));
    if (wide) k.push({ pos: V(-7.6, 0.55, 3.3), tgt: V(-2.4, -0.3, -0.9) });
    else k.push({ pos: V(AX - 0.6, 0.4, fitDist(3.4) + 0.4), tgt: V(AX + 0.3, RAIL_Y + 0.75, 0) });
    panels.forEach(p => {
      const c = V(p.x, PY, PZ);
      if (wide) { const t = c.clone().add(V(-0.86, 0, 0)); k.push({ pos: t.clone().add(V(-0.45, 0.2, 3.3)), tgt: t }); }
      else { const t = c.clone().add(V(-0.15, -0.42, 0)); k.push({ pos: t.clone().add(V(-0.35, 0.25, fitDist(PW + 0.3))), tgt: t }); }
    });
    k.push(wide ? { pos: V(-6.4, 3.9, 8.6), tgt: V(9.5, -0.6, -1.6) } : { pos: V(-5, 4.6, 11), tgt: V(6, -0.4, -1) });
    return k;
  }
  let keys = keysFor(window.innerWidth / window.innerHeight);

  function progress() {
    const mid = window.innerHeight * 0.5;
    const c = secs.map(el => { const r = el.getBoundingClientRect(); return r.top + r.height / 2; });
    if (mid <= c[0]) return 0;
    for (let k = 0; k < c.length - 1; k++) if (mid <= c[k + 1]) return k + (mid - c[k]) / (c[k + 1] - c[k]);
    return c.length - 1;
  }

  const pointer = { x: 0, y: 0 };
  if (!calm) window.addEventListener('pointermove', e => { pointer.x = e.clientX / window.innerWidth - 0.5; pointer.y = e.clientY / window.innerHeight - 0.5; }, { passive: true });

  function resize() { renderer.setSize(window.innerWidth, window.innerHeight, false); camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); keys = keysFor(camera.aspect); }
  window.addEventListener('resize', resize); resize();

  const camPos = keys[0].pos.clone(), camTgt = keys[0].tgt.clone(), want = new THREE.Vector3(), wantT = new THREE.Vector3();
  let last = performance.now(), first = true, clock = 0;

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!calm) clock += dt;
    let s = progress();
    if (calm) s = Math.round(s);                 // reduced motion: the camera cuts between stops, it never travels
    const k = Math.min(keys.length - 2, Math.floor(s)), f = smooth(0.12, 0.88, s - k);
    want.lerpVectors(keys[k].pos, keys[k + 1].pos, f).add(V(pointer.x * 0.16, -pointer.y * 0.1, 0));
    wantT.lerpVectors(keys[k].tgt, keys[k + 1].tgt, f);
    const damp = (first || calm) ? 1 : 1 - Math.exp(-dt * 3.2); first = false;
    camPos.lerp(want, damp); camTgt.lerp(wantT, damp);
    camera.position.copy(camPos); camera.lookAt(camTgt);
    sun.position.copy(camTgt).add(V(3.5, 7, 5)); sun.target.position.copy(camTgt);

    panels.forEach(pn => {
      pn.g.position.y = PY + Math.sin(clock * 0.6 + pn.i * 1.7) * 0.01;
      const focus = s < 0.6 ? 0 : s - 1;
      const on = !calm && (Math.abs(pn.i - focus) < 0.8 || s > 7.6);
      if (on !== pn.playing) { pn.playing = on; on ? pn.video.play().catch(() => { }) : pn.video.pause(); }
    });

    const span = RAIL_X1 - RAIL_X0;
    for (let p = 0; p < PULSES; p++) {
      const u = ((seeds[p] - clock * 0.045) % 1 + 1) % 1;
      m4.compose(V(RAIL_X0 + u * span, RAIL_Y, 0), rotZ, one); pulses.setMatrixAt(p, m4);
    }
    pulses.instanceMatrix.needsUpdate = true;

    const eg = smooth(1.45, 2.05, s) * (1 - smooth(2.7, 3.2, s));
    units.forEach(({ led }, k2) => led.material.color.copy(eg * 7 > k2 + 0.5 ? accent : idle));

    gm.uniforms.uOpacity.value = smooth(2.2, 2.75, s) * (1 - smooth(3.35, 3.8, s));
    gm.uniforms.uMorph.value = calm ? 0 : clamp((s - 2.55) / 0.75, 0, 1) * 2;
    cloud.rotation.y = clock * 0.08;
    cloud.visible = gm.uniforms.uOpacity.value > 0.001;

    renderer.render(scene, camera);
    raf = document.hidden ? 0 : requestAnimationFrame(frame);
  }
  let raf = requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } });
}
