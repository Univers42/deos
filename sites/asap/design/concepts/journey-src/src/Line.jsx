// The line of light the camera follows, and the tools that feed it. The line draws itself just ahead of the visitor;
// each tool lights up and sends its pulse into the line as the line passes it.
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import * as G from './shaders.js';
import { S, TOOLS, Z0, Z1, linePoint, ss, damp } from './state.js';

const COL = new THREE.Color(0.42, 0.54, 1);
const beamMat = (gain, flow, add) => new THREE.ShaderMaterial({ ...G.beam, transparent: add, depthWrite: !add, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
  uniforms: { uTime: { value: 0 }, uHead: { value: 0 }, uGain: { value: gain }, uFlow: { value: flow }, uCol: { value: COL } } });

export function Line() {
  const P = useMemo(() => {
    const pts = []; for (let z = Z0; z >= Z1; z -= 2) pts.push(linePoint(z));
    const curve = new THREE.CatmullRomCurve3(pts);
    return { core: new THREE.TubeGeometry(curve, 420, 0.03, 8), halo: new THREE.TubeGeometry(curve, 420, 0.13, 8), coreMat: beamMat(1.5, 260, false), haloMat: beamMat(0.11, 260, true) };
  }, []);
  const tip = useRef(), v = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    const head = (Z0 - S.headZ) / (Z0 - Z1) * ss(0.33, 0.37, S.p);
    for (const m of [P.coreMat, P.haloMat]) { m.uniforms.uTime.value = S.t; m.uniforms.uHead.value = head; }
    const z = Z0 - head * (Z0 - Z1); tip.current.position.copy(linePoint(z, v)); tip.current.visible = head > 0.002 && head < 0.995;
  });
  return (<group name="line">
    <mesh geometry={P.core} material={P.coreMat} frustumCulled={false} />
    <mesh geometry={P.halo} material={P.haloMat} frustumCulled={false} />
    <mesh ref={tip}><sphereGeometry args={[0.07, 16, 12]} /><meshBasicMaterial color={[3, 3.6, 6]} toneMapped={false} /></mesh>
  </group>);
}

// one small drawing per tool, white lines on nothing, used as the light on top of its key
const ICONS = {
  Mail: c => { c.strokeRect(46, 70, 164, 116); c.beginPath(); c.moveTo(46, 76); c.lineTo(128, 140); c.lineTo(210, 76); c.stroke(); },
  Calendar: c => { c.strokeRect(50, 62, 156, 138); c.beginPath(); c.moveTo(50, 104); c.lineTo(206, 104); c.moveTo(92, 44); c.lineTo(92, 78); c.moveTo(164, 44); c.lineTo(164, 78); c.stroke(); c.fillRect(84, 130, 26, 26); c.fillRect(146, 130, 26, 26); },
  Documents: c => { c.beginPath(); c.moveTo(70, 40); c.lineTo(152, 40); c.lineTo(190, 78); c.lineTo(190, 216); c.lineTo(70, 216); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(98, 118); c.lineTo(162, 118); c.moveTo(98, 150); c.lineTo(162, 150); c.moveTo(98, 182); c.lineTo(140, 182); c.stroke(); },
  'Contacts & CRM': c => { c.beginPath(); c.arc(128, 96, 36, 0, 7); c.stroke(); c.beginPath(); c.arc(128, 222, 76, Math.PI * 1.12, Math.PI * 1.88); c.stroke(); },
  Databases: c => { for (const y of [70, 128, 186]) { c.beginPath(); c.ellipse(128, y, 72, 24, 0, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(56, 70); c.lineTo(56, 186); c.moveTo(200, 70); c.lineTo(200, 186); c.stroke(); },
  'Your own computers': c => { c.strokeRect(44, 56, 168, 112); c.beginPath(); c.moveTo(128, 168); c.lineTo(128, 204); c.moveTo(84, 206); c.lineTo(172, 206); c.stroke(); },
};
const icon = name => {
  const cv = Object.assign(document.createElement('canvas'), { width: 256, height: 256 }), c = cv.getContext('2d');
  c.strokeStyle = c.fillStyle = '#fff'; c.lineWidth = 13; c.lineJoin = c.lineCap = 'round'; ICONS[name](c);
  const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; return t;
};
const label = name => {
  const cv = Object.assign(document.createElement('canvas'), { width: 768, height: 128 }), c = cv.getContext('2d');
  c.font = '600 58px "Schibsted Grotesk", system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(name, 384, 66);
  const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
};

export function Tools({ keyGeo }) {
  const refs = useRef([]);
  const T = useMemo(() => TOOLS.map((name, i) => {
    const z = -47.5 - i * 3.9, side = i % 2 ? 1 : -1, lat = S.mobile ? 1.25 : 2.5, on = linePoint(z);
    const at = new THREE.Vector3(on.x + side * (lat + (i % 3) * 0.25), 0.55 + (i % 3) * 0.3, z);
    const mid = new THREE.Vector3((at.x + on.x) / 2, on.y - 0.1, z - 0.6);
    const wire = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(at.clone().add(new THREE.Vector3(0, -0.5, 0)), mid, linePoint(z - 1.6)), 48, 0.016, 6);
    return { name, z, side, at, wire, wireMat: beamMat(1.2, 30, false), a: 0,
      body: new THREE.MeshPhysicalMaterial({ color: 0x15171d, roughness: 0.24, metalness: 0.3, clearcoat: 1, clearcoatRoughness: 0.14, envMapIntensity: 1.3, emissive: new THREE.Color(0x2340c8), emissiveIntensity: 0 }),
      face: new THREE.MeshBasicMaterial({ map: icon(name), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
      text: new THREE.MeshBasicMaterial({ map: label(name), transparent: true, depthWrite: false, opacity: 0 }) };
  }), []);
  useFrame(({ camera }, raw) => {
    const dt = Math.min(raw, 0.05);
    T.forEach((t, i) => {
      const g = refs.current[i]; if (!g) return; g.visible = S.camZ < t.z + 34 && S.camZ > t.z - 1; if (!g.visible) return;
      t.a = damp(t.a, S.headZ < t.z ? 1 : 0, 4, dt);
      const near = ss(30, 16, S.camZ - t.z);
      g.position.set(t.at.x, t.at.y + Math.sin(S.t * 0.9 + i * 1.7) * 0.07, t.at.z); g.scale.setScalar((0.6 + 0.4 * near) * (1 + 0.06 * Math.sin(Math.min(1, t.a * 1.4) * Math.PI)));
      g.rotation.set(1.22 + S.sy * 0.12, -t.side * 0.42 + S.sx * 0.14, t.side * 0.05);
      t.body.emissiveIntensity = 0.2 * t.a; t.face.color.setScalar(0.3 + 1.9 * t.a); t.text.opacity = near * (0.45 + 0.55 * t.a);
      t.wireMat.uniforms.uTime.value = S.t; t.wireMat.uniforms.uHead.value = t.a;
    });
  });
  return T.map((t, i) => (<group key={t.name} name="tools">
    <group ref={el => (refs.current[i] = el)} visible={false}>
      <mesh geometry={keyGeo} material={t.body} />
      <mesh position-y={0.19} rotation-x={-Math.PI / 2} material={t.face}><planeGeometry args={[0.62, 0.62]} /></mesh>
      <mesh position={[0, 0.02, 0.86]} rotation-x={-Math.PI / 2} material={t.text}><planeGeometry args={[2.1, 0.35]} /></mesh>
    </group>
    <mesh geometry={t.wire} material={t.wireMat} frustumCulled={false} />
  </group>));
}
