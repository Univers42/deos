// The far half of the journey: the real screens, the measured runs, and the mark the line ends in.
import { useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import LETTERS from './asap-letters.json';
import * as G from './shaders.js';
import { S, BASE, SCREENS, RUNS, MEDIAN, END, linePoint, ss, damp, lerp, clamp } from './state.js';

// Real captures of the product, floating either side of the line; the last one faces the visitor, who flies into it.
export function Screens() {
  const maps = useLoader(THREE.TextureLoader, SCREENS.map(n => `${BASE}../img/${n}.jpg`));
  const refs = useRef([]);
  const P = useMemo(() => SCREENS.map((n, i) => {
    const last = i === SCREENS.length - 1, z = last ? -103.5 : -78 - i * 4.4, side = i % 2 ? 1 : -1, on = linePoint(z), lat = S.mobile ? 1.5 : 3.25;
    const w = last ? (S.mobile ? 3.3 : 6) : (S.mobile ? 2.7 : 4.3), t = maps[i]; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return { last, z, side, w, x: last ? on.x : on.x + side * lat, y: last ? 0.62 : 0.75 + (i % 3) * 0.22, yaw: last ? 0 : -side * (S.mobile ? 0.5 : 0.62),
      mat: new THREE.ShaderMaterial({ ...G.screen, transparent: true, depthWrite: false, uniforms: { map: { value: t }, uA: { value: 0 }, uAspect: { value: 1.6 } } }) };
  }), [maps]);
  useFrame(() => {
    P.forEach((s, i) => {
      const m = refs.current[i]; if (!m) return; const d = S.camZ - s.z; m.visible = d < 34 && d > -0.5; if (!m.visible) return;
      const a = ss(32, 19, d) * ss(s.last ? 0.4 : 0.8, s.last ? 3.2 : 3, d);
      s.mat.uniforms.uA.value = a;
      m.position.set(s.x, s.y + Math.sin(S.t * 0.7 + i * 2.1) * 0.06 - (1 - ss(32, 17, d)) * 0.7, s.z);
      m.rotation.set(-S.sy * 0.05, s.yaw + S.sx * 0.07, 0);
    });
  });
  return P.map((s, i) => <mesh key={i} name="screens" ref={el => (refs.current[i] = el)} material={s.mat} visible={false} renderOrder={2}><planeGeometry args={[s.w, s.w / 1.6]} /></mesh>);
}

// Twenty-five bars: the twenty-five measured runs, to scale. A thin line marks the median.
export function Runs() {
  const grp = useRef(), inst = useRef();
  const K = 0.19, STEP = 0.36, Z = -116;
  const P = useMemo(() => {
    const geo = new THREE.BoxGeometry(0.2, 1, 0.2); geo.setAttribute('aH', new THREE.InstancedBufferAttribute(new Float32Array(RUNS.map(v => v * K)), 1));
    return { geo, mat: new THREE.ShaderMaterial({ ...G.bar, uniforms: { uGrow: { value: 0 } } }), med: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }) };
  }, []);
  useFrame(() => {
    const g = grp.current; g.visible = S.p > 0.78 && S.p < 0.975; if (!g.visible) return;
    if (!P.done) { P.done = true; const m = new THREE.Matrix4(); RUNS.forEach((_, i) => inst.current.setMatrixAt(i, m.makeTranslation((i - 12) * STEP, 0, 0))); inst.current.instanceMatrix.needsUpdate = true; }
    P.mat.uniforms.uGrow.value = ss(0.81, 0.875, S.p); P.med.opacity = ss(0.865, 0.885, S.p) * 0.55;
  });
  const scale = S.mobile ? 0.5 : 1;
  return (<group name="runs" ref={grp} position={[S.mobile ? 0 : 1.15, S.mobile ? 0.25 : -1.2, Z]} scale={scale} visible={false}>
    <instancedMesh ref={inst} args={[P.geo, P.mat, RUNS.length]} frustumCulled={false} />
    <mesh position={[0, MEDIAN * K, 0.12]} material={P.med}><planeGeometry args={[RUNS.length * STEP + 0.5, 0.012]} /></mesh>
  </group>);
}

// The word the line ends under. Four letters, each hopping as the light of the line passes beneath it, lit from
// below by that line. Glyph outlines: helvetiker bold (three.js examples, only A S P kept).
const WORD = ['A', 'S', 'A', 'P'], GAP = 0.09, PERIOD = 3.4, AIR = 0.62, LAND = 0.26;
export function Mark({ parts }) {
  const grp = useRef(), letters = useRef([]), lamp = useRef();
  const M = useMemo(() => ({
    a: new THREE.MeshPhysicalMaterial({ color: 0xeef0f6, roughness: 0.28, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.1 }),
    line: new THREE.MeshStandardMaterial({ color: 0x1a2a9a, roughness: 0.3, emissive: new THREE.Color(0.36, 0.48, 1), emissiveIntensity: 1.6 }),
    // light of the line fanning up behind the word; the letters cut it into shafts
    rays: new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uT: { value: 0 }, uG: { value: 1 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec2 vUv; uniform float uT, uG;
        void main(){ vec2 q = vec2(vUv.x - .5, vUv.y + .12); float a = atan(q.x, q.y), r = length(q);
          float s = .5 + .5 * sin(a * 38. + sin(a * 9. + uT * .35) * 2.2); s = pow(s, 3.) * .75 + .25;
          float f = smoothstep(1., .08, vUv.y) * smoothstep(.5, .12, abs(vUv.x - .5)) * smoothstep(0., .04, vUv.y);
          gl_FragColor = vec4(vec3(.3, .42, 1.) * s * f * f * uG * .55, 1.); }` }),
  }), []);
  const W = useMemo(() => {
    const font = new FontLoader().parse(LETTERS), geo = {}, w = {};
    for (const c of new Set(WORD)) {
      const g = new TextGeometry(c, { font, size: 1, depth: 0.3, curveSegments: 8, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.028, bevelSegments: 3 });
      g.computeBoundingBox(); const b = g.boundingBox; g.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -0.15); w[c] = b.max.x - b.min.x; geo[c] = g;
    }
    const total = WORD.reduce((t, c) => t + w[c], 0) + GAP * (WORD.length - 1); let x = -total / 2;
    const xs = WORD.map(c => { const cx = x + w[c] / 2; x += w[c] + GAP; return cx; });
    parts.Rod.computeBoundingBox(); const rb = parts.Rod.boundingBox, rw = rb.max.x - rb.min.x;
    return { geo, xs, total, k: rw / total, y: (rb.min.y + rb.max.y) / 2, bar: new THREE.BoxGeometry(rw * 1.06, 0.018, 0.05) };
  }, [parts]);
  useFrame((_, raw) => {
    const g = grp.current; g.visible = S.p > 0.84; if (!g.visible) return;
    const arrive = ss(0.88, 1, S.p), dt = Math.min(raw, 0.05);
    g.rotation.y = damp(g.rotation.y, lerp(-1.1, -0.22, arrive) + S.sx * 0.3 + Math.sin(S.t * 0.5) * 0.04, 4, dt);
    g.rotation.x = damp(g.rotation.x, -S.sy * 0.14, 4, dt);
    g.scale.setScalar(END.k * lerp(0.55, 1, arrive));
    let glow = 0;
    letters.current.forEach((m, i) => {
      if (!m) return;
      const drop = 1 - ss(0.86 + i * 0.022, 0.93 + i * 0.022, S.p);                 // each letter falls into place on arrival
      const t = ((S.t - i * 0.17) % PERIOD + PERIOD) % PERIOD;
      let y = 0, sy = 1, tilt = 0;
      if (t < AIR) { const u = t / AIR, h = 4 * u * (1 - u); y = 0.42 * h; sy = 1 + 0.16 * h; tilt = (0.5 - u) * 0.16; }
      else if (t < AIR + LAND) { const u = (t - AIR) / LAND; sy = 1 - 0.2 * Math.sin(Math.PI * u) * (1 - u * 0.4); glow += Math.sin(Math.PI * u); }
      const sx = 1 / Math.sqrt(sy);
      m.position.y = y + drop * 2.4; m.scale.set(sx, sy, sx); m.rotation.z = tilt + drop * (i % 2 ? 0.5 : -0.5);
    });
    M.line.emissiveIntensity = 1.4 + 0.3 * Math.sin(S.t * 1.6) + glow * 1.1 + clamp(S.flash) * 2;
    if (lamp.current) lamp.current.intensity = 2.2 + glow * 1.6;
    M.rays.uniforms.uT.value = S.t; M.rays.uniforms.uG.value = arrive * (0.8 + glow * 0.5);
  });
  return (<group name="mark" ref={grp} position={[0, -0.3, END.z]} visible={false}>
    <group position-y={13 / 60}>
      <mesh geometry={W.bar} material={M.line} position-y={W.y} />
      <mesh material={M.rays} position={[0, W.y + W.k * 1.1, -0.09]} scale={[W.total * W.k * 1.9, W.k * 2.2, 1]}><planeGeometry /></mesh>
      <pointLight ref={lamp} position={[0, W.y - 0.02, 0.22]} color="#5b7bff" intensity={2.2} distance={1.6} decay={1.6} />
      <group position-y={W.y + 0.012} scale={W.k}>
        {WORD.map((c, i) => <mesh key={i} ref={el => (letters.current[i] = el)} geometry={W.geo[c]} material={M.a} position-x={W.xs[i]} />)}
      </group>
    </group>
  </group>);
}
