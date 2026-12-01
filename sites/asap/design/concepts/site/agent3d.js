// ASAP homepage concept: the guide. One small character that stays with the visitor down the page and takes the form of
// ASAP's built-in agents (database architect, doc writer, analyst). A small robot: rounded head, dark glass visor, two lit
// eyes, a smile, an antenna, ear pods, two floating hands. Every form is the same body, reshaped, so one turns into the next.
// An illustration, not a person and not a live agent. Without WebGL the hero film shows instead.
import * as THREE from 'three';
import { RoomEnvironment } from '../motion/vendor/RoomEnvironment.js';

const root = document.documentElement, stage = document.querySelector('.agent-stage');
const fail = () => { root.classList.remove('mascot'); window.asapFilm && window.asapFilm(); };
try { start(); } catch (e) { fail(); }

function start() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.createElement('canvas'); canvas.className = 'agent-canvas'; canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; let pr = Math.min(devicePixelRatio || 1, 1.5); renderer.setPixelRatio(pr);
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.7;
  const DIST = 20, FOV = 30, cam = new THREE.PerspectiveCamera(FOV, 1, 1, 60); cam.position.z = DIST;
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-4, 7, 9); scene.add(key);
  const rim = new THREE.PointLight(0x4a6bff, 0, 0, 1.4); scene.add(rim);

  // ---- the four forms: same parts, different numbers ----
  const FORMS = {
    guide:     { name: 'Guide',     e: 2.6, sy: 1.0,  shell: 0xeef0f5, rough: 0.24, metal: 0.0, iris: 0x7d95ff, bridge: 0x4f6dff },
    architect: { name: 'Architect', e: 5.0, sy: 0.9, shell: 0x4a5261, rough: 0.3,  metal: 0.85, iris: 0x8ea2ff, bridge: 0x8ea2ff },
    writer:    { name: 'Writer',    e: 2.1, sy: 1.14, shell: 0xcdd5ff, rough: 0.2, metal: 0.0, iris: 0xffffff, bridge: 0x2340c8 },
    analyst:   { name: 'Analyst',   e: 3.2, sy: 1.0,  shell: 0x2340c8, rough: 0.16, metal: 0.25, iris: 0xffffff, bridge: 0x8ea2ff },
  };
  const ORDER = Object.keys(FORMS);
  const cur = { e: 2.6, sy: 1, shell: new THREE.Color(FORMS.guide.shell), rough: 0.22, metal: 0.1, iris: new THREE.Color(FORMS.guide.iris), bridge: new THREE.Color(FORMS.guide.bridge) };

  const bot = new THREE.Group(), body = new THREE.Group(); bot.add(body); scene.add(bot);
  const R = 0.95, EX = 1.06;
  const shellMat = new THREE.MeshPhysicalMaterial({ color: cur.shell.clone(), roughness: 0.22, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08 });
  const lensMat = new THREE.MeshPhysicalMaterial({ color: 0x04050a, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.02 });
  const irisMat = new THREE.MeshBasicMaterial({ color: cur.iris.clone(), toneMapped: false });
  const bridgeMat = new THREE.MeshStandardMaterial({ color: 0x0a0c14, emissive: cur.bridge.clone(), emissiveIntensity: 1.6, roughness: 0.3 });
  // superellipsoid: exponent 2 is a ball, 5 is a soft cube. One mesh, reshaped in place.
  const baseGeo = new THREE.BoxGeometry(1, 1, 1, 18, 18, 18), dirs = [];
  { const p = baseGeo.attributes.position; for (let i = 0; i < p.count; i++) dirs.push(new THREE.Vector3(p.getX(i), p.getY(i), p.getZ(i)).normalize()); }
  const shape = (geo, e) => {
    const p = geo.attributes.position, n = geo.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const d = dirs[i], ax = Math.abs(d.x), ay = Math.abs(d.y), az = Math.abs(d.z), t = R * Math.pow(ax ** e + ay ** e + az ** e, -1 / e);
      p.setXYZ(i, d.x * t, d.y * t, d.z * t);
      const nx = Math.sign(d.x) * ax ** (e - 1), ny = Math.sign(d.y) * ay ** (e - 1), nz = Math.sign(d.z) * az ** (e - 1), l = Math.hypot(nx, ny, nz) || 1;
      n.setXYZ(i, nx / l, ny / l, nz / l);
    }
    p.needsUpdate = n.needsUpdate = true;
  };
  // ---- the robot: one rounded head, a dark glass visor, two lit eyes, a smile, an antenna, ear pods and two floating hands ----
  const HX = 1.72, HY = 1.2, HZ = 1.06;                                        // head proportions over the base radius
  const headGeo = baseGeo.clone(); shape(headGeo, 2);
  const head = new THREE.Mesh(headGeo, shellMat); head.scale.set(HX, HY, HZ); body.add(head);
  const visor = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), lensMat); visor.scale.set(1.27, 0.68, 0.3); visor.position.set(0, 0.03, 0.8); body.add(visor);
  const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const eyeShape = (() => { const w = 0.2, hh = 0.3, sh = new THREE.Shape(); sh.absarc(0, hh - w, w, 0, Math.PI, false); sh.absarc(0, -(hh - w), w, Math.PI, Math.PI * 2, false); return new THREE.ShapeGeometry(sh, 20); })();
  const eyes = [-1, 1].map((sd, n) => {
    const g = new THREE.Group(); g.position.set(sd * 0.56, 0.08, 0.3);
    const face = new THREE.Group(); face.position.z = R * 0.8; g.add(face);
    const look = new THREE.Group(); face.add(look);
    look.add(new THREE.Mesh(eyeShape, irisMat));
    const dot = new THREE.Mesh(new THREE.CircleGeometry(0.06, 16), whiteMat); dot.position.set(-0.07, 0.14, 0.01); look.add(dot);
    body.add(g); return { g, geo: n ? null : headGeo, face, look, lid: 1 };
  });
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.028, 8, 24, Math.PI), irisMat); smile.rotation.z = Math.PI; smile.position.set(0, -0.2, 1.1); body.add(smile);
  const antenna = new THREE.Group(); antenna.position.y = R * HY - 0.04; body.add(antenna);
  { const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.42, 12), shellMat); stem.position.y = 0.2; antenna.add(stem);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), bridgeMat); tip.position.y = 0.48; antenna.add(tip); antenna.userData.tip = tip; }
  [-1, 1].forEach(sd => {
    const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 32), shellMat); ear.rotation.z = Math.PI / 2; ear.position.set(sd * (R * HX + 0.02), 0, 0); body.add(ear);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 28), bridgeMat); ring.rotation.y = Math.PI / 2; ring.position.set(sd * (R * HX + 0.13), 0, 0); body.add(ring);
  });
  const hands = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 16), shellMat); m.scale.set(1, 1.15, 1); m.userData.sd = sd; bot.add(m); return m; });

  // ---- what each agent carries: grows out of the body when its form is on ----
  const accMat = new THREE.MeshPhysicalMaterial({ color: 0x8ea2ff, roughness: 0.2, metalness: 0.2, clearcoat: 1, emissive: 0x2340c8, emissiveIntensity: 0.35 });
  const paleMat = new THREE.MeshPhysicalMaterial({ color: 0xf1f2ee, roughness: 0.25, clearcoat: 1 });
  const acc = {};
  { const g = new THREE.Group(); g.position.y = 1.55;   // architect: three stacked discs, the database sign
    for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.17, 40), accMat); m.position.y = i * 0.27; g.add(m); }
    acc.architect = g; }
  { const g = new THREE.Group();                         // writer: a pen, and three lines of text
    const pen = new THREE.Group(); const barrel = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 1.15, 6, 16), accMat); pen.add(barrel);
    const nib = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.3, 16), paleMat); nib.position.y = -0.82; nib.rotation.x = Math.PI; pen.add(nib);
    pen.position.set(2.5, 0.1, 0.3); pen.rotation.z = -0.5; g.add(pen); g.userData.pen = pen;
    [1.5, 1.1, 1.3].forEach((w, i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, w, 4, 10), accMat); m.rotation.z = Math.PI / 2; m.position.set(-0.75 + w / 2, 1.95 - i * 0.24, 0); g.add(m); });
    acc.writer = g; }
  { const g = new THREE.Group();                         // analyst: an orbit and a small chart
    const ring = new THREE.Group(); ring.rotation.x = 1.15; ring.add(new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.03, 10, 120), accMat));
    const moon = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 12), paleMat); moon.position.x = 2.45; ring.add(moon); g.add(ring); g.userData.ring = ring;
    [0.35, 0.62, 0.9].forEach((h, i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, h, 4, 12), accMat); m.position.set(-0.32 + i * 0.32, 1.3 + h / 2, 0); g.add(m); });
    acc.analyst = g; }
  for (const k in acc) { acc[k].scale.setScalar(0.0001); acc[k].userData.s = 0; acc[k].userData.v = 0; body.add(acc[k]); }
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(9, 3.2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0, map: (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d'); x.scale(1, 96 / 256); const gr = x.createRadialGradient(128, 128, 2, 128, 128, 126);
    gr.addColorStop(0, 'rgba(70,100,255,.9)'); gr.addColorStop(1, 'rgba(40,70,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c); })() }));
  glow.position.y = -1.9; bot.add(glow);

  // ---- page furniture: the chip that speaks, the button that makes it clickable, the form picker in the hero ----
  root.classList.add('mascot'); document.body.appendChild(canvas);
  const chip = document.createElement('p'); chip.className = 'agent-chip'; chip.setAttribute('aria-hidden', 'true'); document.body.appendChild(chip);
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'agent-btn'; document.body.appendChild(btn);
  const say = stage && stage.querySelector('.agent-say'), picks = stage ? [...stage.querySelectorAll('[data-form]')] : [];
  const zones = [...document.querySelectorAll('[data-agent]')];

  let form = 'guide', pinned = false, zone = null;
  const st = { x: 0, y: 0, w: 100, yaw: 0, pitch: 0, spin: 0, spinTo: 0, hop: 0, hopV: 0, squash: 0, squashV: 0, nod: 0, wink: -1, blinkAt: 2, flash: 0, ringBoost: 0, scrib: 0, h: 1 };
  const speak = (name, line) => { const html = `<b>${name}</b><span>${line}</span>`; chip.innerHTML = html; if (say) say.innerHTML = html; btn.setAttribute('aria-label', `${name}, an illustration of an ASAP agent. Activate to see it move.`); };
  const setForm = (f, line) => {
    if (f !== form) { form = f; if (!calm) { st.spinTo += Math.PI * 2; st.squashV -= 5; } }
    picks.forEach(p => p.setAttribute('aria-pressed', String(p.dataset.form === form)));
    speak(FORMS[form].name, line || LINES[form]);
  };
  const LINES = { guide: 'I stay with you down the page. Click me.', architect: 'I shape your tables. Every write waits for your approval.', writer: 'I draft pages next to the work they describe.', analyst: 'I read across your tools and show what I found.' };
  const MOVES = {
    guide() { st.hopV += 9; st.wink = 0; },
    architect() { for (let i = 1; i <= 4; i++) setTimeout(() => { st.spinTo += Math.PI / 2; st.squashV -= 2; }, i * 150); },
    writer() { st.nod = 1; st.scrib = 1; },
    analyst() { st.spinTo += Math.PI * 4; st.ringBoost = 1; },
  };
  const move = () => { if (calm) { st.flash = 1; return; } MOVES[form](); st.flash = 1; };
  btn.addEventListener('click', move);
  picks.forEach(p => p.addEventListener('click', () => { pinned = true; setForm(p.dataset.form); move(); }));
  const board = document.getElementById('board'); if (board) board.addEventListener('asap:shortcut', () => { st.hopV += calm ? 0 : 5; st.flash = 1; });

  const ptr = { x: innerWidth / 2, y: innerHeight / 2, on: false };
  addEventListener('pointermove', e => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.on = true; }, { passive: true });
  let W = 0, H = 0, upp = 1, lastScroll = scrollY, lean = 0;
  const size = () => { W = innerWidth; H = innerHeight; renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); upp = 2 * DIST * Math.tan(FOV * Math.PI / 360) / H; };
  addEventListener('resize', size); size();
  setForm('guide');

  const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t);
  const probe = { n: 0, ms: 0 }; let last = performance.now(), dead = false, first = true;
  canvas.addEventListener('webglcontextlost', () => bail());
  const bail = () => { dead = true; canvas.remove(); chip.remove(); btn.remove(); renderer.dispose(); renderer.forceContextLoss(); fail(); };

  function frame(now) {
    if (dead) return; requestAnimationFrame(frame);
    if (document.hidden || root.classList.contains('in-journey')) { last = now; return; }   // asleep while the journey fills the screen
    const soft = root.classList.contains('soft'); if (soft && now - last < 24) return;   // no graphics card: draw every second frame
    const raw = now - last, dt = Math.min(raw / 1000, 1 / 30), t = now / 1000; last = now;
    // A slow machine keeps the character and gets a softer picture: the drawing resolution steps down until frames are quick.
    // It is only given up when WebGL itself is lost.
    if (raw < 400 && ++probe.n > 6) { probe.ms += raw; if (probe.n === 30) { if (probe.ms / 24 > (soft ? 44 : 30) && pr > 0.5) { pr = Math.max(0.5, pr * 0.66); renderer.setPixelRatio(pr); size(); } probe.n = 6; probe.ms = 0; } }

    // where on the page it lives: large on its stage in the hero, then it flies to the corner and stays
    const sr = stage ? stage.getBoundingClientRect() : { top: -1e5, left: 0, width: 0, height: 0 }, dockW = W < 700 ? 64 : 92, m = W < 700 ? 14 : 30;
    const h = ease(clamp((sr.top + sr.height * 0.75) / (H * 0.35), 0, 1)); st.h = h;
    const heroW = Math.min(sr.width * 0.62, 470), tx = lerp(W - m - dockW / 2, sr.left + sr.width / 2, h), ty = lerp(H - m - dockW * 0.42, sr.top + sr.height * 0.44, h), tw = lerp(dockW, heroW, h);
    const k = first || calm ? 1 : Math.min(1, dt * 9); first = false;
    st.x = lerp(st.x, tx, k); st.y = lerp(st.y, ty, k); st.w = lerp(st.w, tw, k);

    // which agent this part of the page belongs to
    const mid = H * 0.5; let z = null;
    for (const el of zones) { const r = el.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) { z = el; break; } }
    if (z !== zone) { zone = z; if (z && (!pinned || z.dataset.agent !== 'guide' || h < 0.5)) { if (h < 0.5) pinned = false; if (!pinned) setForm(z.dataset.agent, z.dataset.say); } }

    // ease every number of the body towards the current form
    const F = FORMS[form], q = calm ? 1 : Math.min(1, dt * 5);
    const e0 = cur.e; cur.e = lerp(cur.e, F.e, q); cur.sy = lerp(cur.sy, F.sy, q); cur.rough = lerp(cur.rough, F.rough, q); cur.metal = lerp(cur.metal, F.metal, q);
    cur.shell.lerp(new THREE.Color(F.shell), q); cur.iris.lerp(new THREE.Color(F.iris), q); cur.bridge.lerp(new THREE.Color(F.bridge), q);
    if (Math.abs(cur.e - e0) > 0.0005 || !probe.shaped) { probe.shaped = true; shape(headGeo, cur.e); }
    shellMat.color.copy(cur.shell); shellMat.roughness = cur.rough; shellMat.metalness = cur.metal; irisMat.color.copy(cur.iris).lerp(new THREE.Color(0xffffff), st.flash * 0.7);
    bridgeMat.emissive.copy(cur.bridge); bridgeMat.emissiveIntensity = 1.5 + st.flash * 3;
    for (const n in acc) { const a = acc[n].userData, target = n === form ? 1 : 0;
      if (calm) a.s = target; else { a.v += (-(a.s - target) * 160 - a.v * 15) * dt; a.s += a.v * dt; }
      acc[n].scale.setScalar(Math.max(0.0001, a.s)); acc[n].visible = a.s > 0.01; }

    // movement: float, look at the pointer, lean with the scroll, and the springs behind hop / squash / spin
    const sv = (scrollY - lastScroll) / Math.max(dt, 0.001); lastScroll = scrollY; lean = lerp(lean, clamp(sv / 2500, -0.5, 0.5), Math.min(1, dt * 6));
    const lx = ptr.on ? clamp((ptr.x - st.x) / (W * 0.5), -1, 1) : 0, ly = ptr.on ? clamp((ptr.y - st.y) / (H * 0.5), -1, 1) : 0;
    if (!calm) {
      st.yaw = lerp(st.yaw, lx * 0.55, Math.min(1, dt * 5)); st.pitch = lerp(st.pitch, ly * 0.32 + lean, Math.min(1, dt * 5));
      st.spin = lerp(st.spin, st.spinTo, Math.min(1, dt * (form === 'architect' ? 14 : 5)));
      st.hopV += (-st.hop * 190 - st.hopV * 9) * dt; st.hop += st.hopV * dt;
      st.squashV += (-st.squash * 240 - st.squashV * 13) * dt; st.squash += st.squashV * dt;
    }
    st.flash = Math.max(0, st.flash - dt * 2.2); st.ringBoost = Math.max(0, st.ringBoost - dt * 0.7);
    let nod = 0; if (st.nod > 0) { st.nod = Math.max(0, st.nod - dt * 0.9); nod = Math.sin((1 - st.nod) * Math.PI * 4) * 0.35 * st.nod; }
    if (st.scrib > 0) st.scrib = Math.max(0, st.scrib - dt * 0.8);
    const s = st.w * upp / 4.05, bob = calm ? 0 : Math.sin(t * 1.5) * 0.09;
    bot.position.set((st.x - W / 2) * upp, -(st.y - H / 2) * upp + (bob + st.hop * 0.4) * s, 0); bot.scale.setScalar(s);
    body.rotation.set(st.pitch + nod, st.yaw + st.spin, calm ? 0 : Math.sin(t * 0.9) * 0.03 - lean * 0.2);
    body.scale.set(1 - st.squash * 0.5, 1 + st.squash, 1 - st.squash * 0.5);
    // eyes: follow the pointer, blink now and then, wink on a hop
    if (t > st.blinkAt) st.blinkAt = t + 2.5 + Math.random() * 3.5;
    const blink = !calm && st.blinkAt - t < 0.13 ? 0.08 : 1; if (st.wink >= 0) { st.wink += dt; if (st.wink > 0.35) st.wink = -1; }
    eyes.forEach((ey, i) => {
      ey.g.scale.y = cur.sy; ey.face.position.z = 0.8; ey.look.position.x = lx * 0.13; ey.look.position.y = -ly * 0.1;
      const want = st.wink >= 0 && i === 1 ? 0.08 : blink; ey.lid = lerp(ey.lid, want, Math.min(1, dt * 30)); ey.face.scale.y = ey.lid;
    });
    { const busy = Math.max(acc.architect.userData.s, acc.writer.userData.s, acc.analyst.userData.s);   // the antenna makes room for what an agent carries
      antenna.scale.setScalar(Math.max(0.001, 1 - clamp(busy, 0, 1))); antenna.rotation.z = calm ? 0 : -st.yaw * 0.25 + Math.sin(t * 2.2) * 0.05 - st.hopV * 0.01;
      smile.scale.set(1 + st.flash * 0.35, eyes[0].lid < 0.5 ? 0.6 : 1 + st.flash * 0.5, 1);
      hands.forEach(m => { const sd = m.userData.sd, wave = calm ? 0 : Math.sin(t * 1.7 + sd) * 0.07;
        m.position.set(sd * (1.42 + st.squash * 0.3) + st.yaw * 0.25, -1.02 + wave + (sd > 0 ? st.flash * 0.55 : 0) - st.hop * 0.25, 0.75 - Math.abs(st.yaw) * 0.2); }); }
    acc.architect.rotation.y = t * 0.8; acc.analyst.userData.ring.rotation.z = t * (0.9 + st.ringBoost * 9);
    acc.writer.userData.pen.position.y = 0.1 + Math.sin(t * 30) * 0.12 * st.scrib; acc.writer.userData.pen.position.x = 2.5 + Math.sin(t * 9) * 0.25 * st.scrib;
    glow.material.opacity = 0.5 * h; rim.position.copy(bot.position).add(new THREE.Vector3(0, 1.5 * s, -3)); rim.intensity = 40 * s * s;
    renderer.render(scene, cam);

    // the HTML that travels with it
    const half = st.w / 2; btn.style.transform = `translate(${(st.x - half).toFixed(1)}px, ${(st.y - half * 0.6).toFixed(1)}px)`; btn.style.width = st.w + 'px'; btn.style.height = st.w * 0.6 + 'px';
    chip.classList.toggle('on', h < 0.25);
  }
  requestAnimationFrame(frame);
}
