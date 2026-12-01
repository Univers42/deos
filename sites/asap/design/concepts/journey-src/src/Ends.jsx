// The far half of the journey: the real screens, the measured runs, and the mark the line ends in.
import { useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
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

// The mark, built in Blender. The line the visitor followed runs into the middle of its bar.
export function Mark({ parts }) {
  const grp = useRef();
  const M = useMemo(() => ({
    a: new THREE.MeshPhysicalMaterial({ color: 0xf2f3ef, roughness: 0.2, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.1 }),
    line: new THREE.MeshStandardMaterial({ color: 0x1a2a9a, roughness: 0.3, emissive: new THREE.Color(0.36, 0.48, 1), emissiveIntensity: 1.6 }),
  }), []);
  useFrame((_, raw) => {
    const g = grp.current; g.visible = S.p > 0.84; if (!g.visible) return;
    const arrive = ss(0.88, 1, S.p), dt = Math.min(raw, 0.05);
    g.rotation.y = damp(g.rotation.y, lerp(-1.25, -0.3, arrive) + S.sx * 0.35 + Math.sin(S.t * 0.5) * 0.05, 4, dt);
    g.rotation.x = damp(g.rotation.x, -S.sy * 0.16, 4, dt);
    g.scale.setScalar(END.k * lerp(0.55, 1, arrive)); M.line.emissiveIntensity = 1.3 + 0.5 * Math.sin(S.t * 1.6) + clamp(S.flash) * 2;
  });
  return (<group name="mark" ref={grp} position={[0, -0.3, END.z]} visible={false}>
    <group position-y={13 / 60}>
      <mesh geometry={parts.A} material={M.a} />
      <mesh geometry={parts.Rod} material={M.line} /><mesh geometry={parts.NodeL} material={M.line} position={parts.nl} /><mesh geometry={parts.NodeR} material={M.line} position={parts.nr} />
    </group>
  </group>);
}
