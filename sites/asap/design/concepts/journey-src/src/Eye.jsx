// The eye the page opens with. A dark glass ball, an iris drawn in GLSL, a clear dome over it, and a pupil that is a
// real opening: the points of light seen through it are the world the visitor is about to fly into.
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import * as G from './shaders.js';
import { S, EYE, clamp, ss, damp, lerp } from './state.js';

export function Eye() {
  const grp = useRef(), sac = useRef({ x: 0, y: 0, at: 1 });
  const P = useMemo(() => {
    const zi = EYE.r * Math.cos(EYE.open);
    return {
      zi,
      shell: new THREE.SphereGeometry(EYE.r, 128, 72, 0, Math.PI * 2, EYE.open, Math.PI - EYE.open).rotateX(Math.PI / 2),
      shellMat: new THREE.MeshPhysicalMaterial({ color: 0x0a0b0f, roughness: 0.22, metalness: 0.2, clearcoat: S.soft ? 0 : 1, clearcoatRoughness: 0.1, envMapIntensity: 1.5 }),
      irisMat: new THREE.ShaderMaterial({ ...G.iris, transparent: true, uniforms: { uTime: { value: 0 }, uPupil: { value: 0.34 }, uGain: { value: 1 } } }),
      dome: new THREE.SphereGeometry(2.62, 96, 40, 0, Math.PI * 2, 0, 0.874).rotateX(Math.PI / 2),
      domeMat: new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.04, metalness: 0, clearcoat: S.soft ? 0 : 1, clearcoatRoughness: 0.02, envMapIntensity: 1.6, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }),
      ringMat: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.5, 0.62, 1).multiplyScalar(1.5), toneMapped: true }),
    };
  }, []);
  useFrame(({ camera, size }, raw) => {
    const g = grp.current, dt = Math.min(raw, 0.05); g.visible = S.p < 0.235; if (!g.visible) return;
    const follow = 1 - ss(0.025, 0.1, S.p), s = sac.current;
    // where the eye sits on screen, so "looking at the pointer" is measured from there
    const v = g.position.clone().project(camera), dx = S.sx - v.x, dy = S.sy - v.y;
    if (S.t > s.at) { s.x = (Math.random() - 0.5) * 0.07; s.y = (Math.random() - 0.5) * 0.05; s.at = S.t + 0.8 + Math.random() * 2.6; }
    // facing the camera is the rest pose; the pointer pulls the gaze away from it
    const toCam = Math.atan2(camera.position.x, camera.position.z) * 0.8;
    const yaw = toCam * follow + clamp(dx * 0.42, -0.5, 0.5) * follow + s.x * follow, pitch = (-clamp(dy * 0.34, -0.36, 0.36) + s.y) * follow;
    g.rotation.y = damp(g.rotation.y, yaw, 7, dt); g.rotation.x = damp(g.rotation.x, pitch, 7, dt);
    const near = Math.exp(-(dx * dx * (size.width / size.height) ** 2 + dy * dy) * 5);
    const rest = 0.34 + 0.018 * Math.sin(S.t * 1.3) - 0.09 * near * follow - 0.1 * S.flash;
    const u = P.irisMat.uniforms; u.uPupil.value = damp(u.uPupil.value, lerp(rest, 0.94, ss(0.05, 0.15, S.p)), 6, dt); u.uTime.value = S.t;
    P.domeMat.opacity = 1 - ss(0.1, 0.14, S.p);
  });
  return (
    <group name="eye" ref={grp}>
      <mesh name="shell" geometry={P.shell} material={P.shellMat} />
      <mesh name="iris" position-z={P.zi - 0.02} material={P.irisMat} renderOrder={-2}><planeGeometry args={[EYE.iris * 2, EYE.iris * 2]} /></mesh>
      <mesh position-z={P.zi - 0.005} material={P.ringMat}><torusGeometry args={[EYE.iris + 0.005, 0.012, 8, 160]} /></mesh>
      <mesh name="dome" geometry={P.dome} material={P.domeMat} position-z={0.55} renderOrder={5} />
    </group>
  );
}
