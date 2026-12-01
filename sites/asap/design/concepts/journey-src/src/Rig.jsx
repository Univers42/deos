// The driver: turns the scroll position into one smoothed number, flies the camera along the path, keeps the copy in
// step, and holds every frame inside its budget by trading drawing resolution for time.
import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { S, Q, CH, vis, clamp, damp, flight, Z0, Z1 } from './state.js';

const BUDGET = 18.5;          // milliseconds: above this average the picture gets cheaper, so a frame stays under 20

export function Rig() {
  const { camera, gl, scene, size, setDpr } = useThree();
  const pos = useMemo(() => new THREE.Vector3(), []), tgt = useMemo(() => new THREE.Vector3(), []);
  const dom = useMemo(() => {
    const ch = Object.keys(CH).map(k => { const el = document.querySelector(`[data-jc="${k}"]`); return { k, el, inner: el && el.querySelector('.jc-in'), v: -1 }; }).filter(c => c.el);
    let hud = null; if (Q.has('fps')) { hud = document.createElement('p'); hud.className = 'j-hud'; S.pin.append(hud); }
    return { ch, dots: [...document.querySelectorAll('.j-rail button')], cur: -1, hud };
  }, []);
  const px = useMemo(() => new Uint8Array(4), []);
  const gov = useRef({ n: 0, sum: 0, hi: 0, skip: 20, calm: 0, trial: 0, retry: 0, disp: 16.7, wn: 0, wsum: 0, worst: 0 });

  const post = useMemo(() => {
    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: S.soft ? 0 : 4 });
    const c = new EffectComposer(gl, rt); c.addPass(new RenderPass(scene, camera));
    const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.75, 1.0); c.addPass(bloom); c.addPass(new OutputPass());
    return { c, bloom };
  }, [gl, scene, camera]);
  useEffect(() => { post.c.setPixelRatio(gl.getPixelRatio()); post.c.setSize(size.width, size.height); }, [post, gl, size]);
  useEffect(() => () => post.c.dispose(), [post]);

  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55; pm.dispose();
    S.scene = scene; S.prof = Q.has('prof');
    gl.toneMapping = THREE.NeutralToneMapping; gl.setClearColor(0x000000, 1);
    // Every program is built before the eye opens, and again when a late part arrives, so that no chapter stalls
    // the first time it comes into view. The programs differ with the target they draw into, so build for that one.
    let live = true;
    S.warm = () => {
      try { if (S.bloom) gl.setRenderTarget(post.c.renderTarget1); const p = gl.compileAsync(scene, camera); gl.setRenderTarget(null); return p; }
      catch { gl.setRenderTarget(null); return Promise.resolve(); }
    };
    const open = () => { if (live) S.ready = true; }, late = setTimeout(open, 3500);
    const id = requestAnimationFrame(() => S.warm().then(open, open));
    return () => { live = false; clearTimeout(late); cancelAnimationFrame(id); S.warm = null; };
  }, [gl, scene, camera, post]);

  useFrame((st, raw) => {
    const dt = Math.min(raw, 0.05), m = S.metric;
    if (S.fix != null) { S.raw = S.p = S.fix; S.vel = 0; }
    else {
      S.raw = clamp((scrollY - m.top) / m.run);
      const prev = S.p; S.p = damp(S.p, S.raw, 5, dt); if (Math.abs(S.p - S.raw) < 2e-5) S.p = S.raw;
      S.vel = damp(S.vel, (S.p - prev) / dt, 7, dt);
    }
    S.t += dt; S.sx = damp(S.sx, S.px, 3.5, dt); S.sy = damp(S.sy, S.py, 3.5, dt); S.flash = damp(S.flash, 0, 4, dt);

    flight(S.p, pos, tgt);
    const par = 0.3 + 0.5 * clamp(S.p * 6);
    pos.x += S.sx * 0.42 * par; pos.y += S.sy * 0.26 * par;
    camera.position.copy(pos); camera.lookAt(tgt); camera.rotateZ(clamp(S.vel * -0.5, -0.12, 0.12));
    const fov = (S.mobile ? 52 : 40) + clamp(Math.abs(S.vel) * 55, 0, 18);
    if (Math.abs(fov - camera.fov) > 0.02) { camera.fov = damp(camera.fov, fov, 5, dt); camera.updateProjectionMatrix(); }
    S.camZ = pos.z; S.headZ = clamp(pos.z - 15, Z1, Z0);

    // the copy and the rail follow the same number; the page is only touched when a value really changes
    let cur = 0;
    dom.ch.forEach((c, i) => {
      const v = Math.round(vis(CH[c.k], S.p) * 50) / 50; if (v > 0.5) cur = i;
      if (v !== c.v) {
        const on = v > 0.4, was = c.v > 0.4; c.v = v; c.el.style.opacity = v; if (c.inner) c.inner.style.transform = `translate3d(0,${((1 - v) * 26).toFixed(1)}px,0)`;
        if (on !== was || c.el.inert === on) { c.el.classList.toggle('on', on); c.el.inert = !on; }
        if ((v > 0) !== c.shown) { c.shown = v > 0; c.el.classList.toggle('in', c.shown); }
      }
    });
    if (cur !== dom.cur) { dom.cur = cur; dom.dots.forEach((d, i) => d.setAttribute('aria-current', i === cur ? 'step' : 'false')); }

    // ---- the frame budget ----
    const g = gov.current, ms = raw * 1000, now = performance.now();
    const set = s => { S.scale = s; setDpr(s); g.skip = 10; };
    g.wn++; g.wsum += ms; if (ms > g.worst) g.worst = ms;
    if (g.wn >= 30) {
      S.ms = g.wsum / g.wn; S.worst = g.worst; g.wn = 0; g.wsum = 0; g.worst = 0;
      if (dom.hud) dom.hud.textContent = `frame ${S.ms.toFixed(1)} ms · worst ${S.worst.toFixed(0)} · scale ${S.scale.toFixed(2)} · bloom ${S.bloom ? 'on' : 'off'} · points ${Math.round(S.dens * 100)}%${S.soft ? ' · software renderer' : ''}`;
    }
    if (!S.pinQ && S.ready && ms < 250) {
      if (g.skip > 0) g.skip--;
      else {
        g.n++; g.sum += ms; if (ms > g.hi) g.hi = ms;
        if (g.n === 20) {
          const avg = (g.sum - g.hi) / 19; g.n = 0; g.sum = 0; g.hi = 0;         // one stray frame does not count
          g.disp = Math.min(g.disp, Math.max(6.9, avg));                          // the screen's own pace, as far as we have seen it
          if (now > g.retry && S.cap < S.cap0) S.cap = S.cap0;
          if (avg > BUDGET) {
            g.calm = 0;
            if (g.trial) { S.cap = g.trial; set(g.trial); g.trial = 0; g.retry = now + 20000; }   // the step up did not hold: go back and stay
            else if (g.trialBloom) { S.bloom = false; g.trialBloom = false; g.noBloom = true; g.skip = 10; }
            else if (S.scale > S.floor + 0.01) set(Math.max(S.floor, S.scale * clamp(Math.sqrt(14.5 / avg), 0.6, 0.92)));
            else if (S.bloom) { S.bloom = false; g.skip = 10; }
            else if (S.dens > 0.4) { S.dens = Math.max(0.36, S.dens * 0.6); g.skip = 10; }
          } else {
            g.trial = 0; g.trialBloom = false;
            if (avg <= g.disp * 1.08 || avg < 13) {
              // frames are arriving at the screen's pace: there may be room for a sharper picture, so try one step
              if (++g.calm >= 3 && now > g.retry) {
                if (S.dens < 1) { S.dens = Math.min(1, S.dens * 1.5); g.skip = 10; }
                else if (S.scale < S.cap - 0.01) { g.trial = S.scale; set(Math.min(S.cap, S.scale * 1.15)); }
                else if (!S.bloom && !S.soft && !g.noBloom) { S.bloom = true; g.trialBloom = true; g.skip = 10; }
                g.calm = 0;
              }
            } else g.calm = 0;
          }
        }
      }
    }
  }, -10);

  // drawing: with bloom when the machine can afford it
  useFrame(() => {
    const t0 = S.prof ? performance.now() : 0;
    if (S.bloom) { if (post.c._pr !== gl.getPixelRatio()) { post.c._pr = gl.getPixelRatio(); post.c.setPixelRatio(post.c._pr); } post.c.render(); }
    else gl.render(scene, camera);
    // ?prof: wait for the drawing to really finish, so the time of the picture alone can be read (slows the page; for measuring only)
    if (S.prof) { const c = gl.getContext(); c.readPixels(0, 0, 1, 1, c.RGBA, c.UNSIGNED_BYTE, px); const d = performance.now() - t0; S.draw = S.draw ? S.draw * 0.9 + d * 0.1 : d; S.calls = gl.info.render.calls; S.tris = gl.info.render.triangles; }
  }, 1);
  return null;
}
