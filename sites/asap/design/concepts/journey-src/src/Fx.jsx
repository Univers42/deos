// What surrounds the scene: the eyelids over the picture, the speed lines round the camera, the far clouds.
import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import * as G from './shaders.js';
import { S, EYE, clamp, ss, damp } from './state.js';

export function Lids() {
  const mat = useMemo(() => new THREE.ShaderMaterial({ ...G.lids, transparent: true, depthTest: false, depthWrite: false,
    uniforms: { uC: { value: new THREE.Vector2() }, uR: { value: 1 }, uOpen: { value: 0 }, uAspect: { value: 1 }, uLid: { value: 1 }, uTime: { value: 0 }, uVig: { value: 0.7 } } }), []);
  const geo = useMemo(() => new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)), []);
  const v = useMemo(() => new THREE.Vector3(), []);
  const blink = useRef({ at: 3.2, k: 0, born: 0 });
  const ref = useRef();
  useFrame(({ camera, size }, raw) => {
    const dt = Math.min(raw, 0.05), u = mat.uniforms, b = blink.current;
    // the eye opens once, shortly after the first frame, then blinks now and then while we are still outside it
    if (S.ready) b.born += dt; const wake = 1 - Math.pow(1 - clamp((b.born - 0.35) / 1.5), 4);
    if (S.t > b.at && S.p < 0.05) { b.k = 1; b.at = S.t + 3.5 + Math.random() * 4; }
    b.k = Math.max(0, b.k - dt * 5.5); const shut = Math.sin(Math.min(1, b.k) * Math.PI);
    S.open = wake * (1 - 0.94 * shut) + ss(0.02, 0.13, S.p) * 4;
    // past the eye the lids are only a vignette and a little grain: a machine that draws on its processor goes without
    ref.current.visible = !(S.soft && S.p > 0.155); if (!ref.current.visible) return;
    v.set(0, 0, 0).project(camera); u.uC.value.set(v.x, v.y);
    const d = Math.max(0.5, camera.position.z);
    u.uR.value = EYE.r / (d * Math.tan(camera.fov * Math.PI / 360)); u.uAspect.value = size.width / size.height;
    u.uOpen.value = S.open; u.uLid.value = 1 - ss(0.12, 0.15, S.p); u.uTime.value = S.t;
  });
  return <mesh name="lids" ref={ref} geometry={geo} material={mat} frustumCulled={false} renderOrder={999} />;
}

export function Warp() {
  const ref = useRef();
  const mat = useMemo(() => new THREE.ShaderMaterial({ ...G.warp, side: THREE.BackSide, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    uniforms: { uOff: { value: 0 }, uAmt: { value: 0 } } }), []);
  const geo = useMemo(() => new THREE.CylinderGeometry(2.6, 2.6, 70, 96, 1, true).rotateX(Math.PI / 2), []);
  useFrame(({ camera }, raw) => {
    const dt = Math.min(raw, 0.05), m = ref.current, sp = Math.abs(S.vel);
    const dive = ss(0.1, 0.17, S.p) * (1 - ss(0.2, 0.27, S.p)), rush = ss(0.765, 0.8, S.p) * (1 - ss(0.82, 0.86, S.p));
    const amt = clamp(sp * 7 - 0.12) + dive * 0.6 + rush * 0.6;
    mat.uniforms.uAmt.value = damp(mat.uniforms.uAmt.value, amt, 6, dt); mat.uniforms.uOff.value += dt * (0.25 + S.vel * 26 + dive * 2 + rush * 2);
    m.visible = mat.uniforms.uAmt.value > 0.01; m.position.copy(camera.position); m.quaternion.copy(camera.quaternion);
  });
  return <mesh name="warp" ref={ref} geometry={geo} material={mat} frustumCulled={false} renderOrder={-5} />;
}

export function Nebula() {
  const ref = useRef();
  const mat = useMemo(() => new THREE.ShaderMaterial({ ...G.nebula, side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { uTime: { value: 0 }, uAmt: { value: 0 } } }), []);
  useFrame(({ camera }) => {
    const m = ref.current; m.visible = !S.soft && S.p > 0.14; if (!m.visible) return;
    m.position.copy(camera.position); mat.uniforms.uTime.value = S.t; mat.uniforms.uAmt.value = ss(0.15, 0.26, S.p);
  });
  return <mesh name="nebula" ref={ref} material={mat} frustumCulled={false} renderOrder={-10}><sphereGeometry args={[150, 32, 20]} /></mesh>;
}
