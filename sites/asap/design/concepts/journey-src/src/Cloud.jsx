// The cloud of points. Some stay as dust all along the way; the rest start scattered and fold into the ASAP mark.
import { useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import * as G from './shaders.js';
import { S, MARK, CLOUD, Z1, sway, ss, damp } from './state.js';

const inside = (x, y, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };

function build(nMark, nDust) {
  const n = nMark + nDust, pos = new Float32Array(n * 3), to = new Float32Array(n * 3), rnd = new Float32Array(n * 4), kind = new Float32Array(n), R = Math.random;
  const { a, bar, node } = MARK, k = CLOUD.k, put = (i, x, y, z) => { to[i * 3] = (x - 60) * k; to[i * 3 + 1] = (60 - y) * k; to[i * 3 + 2] = CLOUD.z + z * k; };
  const edges = a.map((p, i) => [p, a[(i + 1) % a.length]]), lens = edges.map(([p, q]) => Math.hypot(q[0] - p[0], q[1] - p[1])), per = lens.reduce((s, l) => s + l, 0);
  for (let i = 0; i < n; i++) {
    rnd.set([R(), R(), R(), R()], i * 4);
    if (i >= nMark) {                                    // dust: a wide sleeve round the whole path, clear in the middle
      const z = -5 - R() * (-Z1 + 22), r = 2.4 + Math.sqrt(R()) * 17, t = R() * 6.2832;
      pos.set([sway(z) + Math.cos(t) * r, Math.sin(t) * r * 0.72, z], i * 3); to.set([pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]], i * 3); continue;
    }
    const u = i / nMark;
    if (u < 0.2) {                                       // the letter's outline
      let d = R() * per, e = 0; while (d > lens[e]) d -= lens[e++]; const [p, q] = edges[e], f = d / lens[e];
      put(i, p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, (R() - 0.5) * 11); kind[i] = 1;
    } else if (u < 0.52) {                               // the letter's face
      let x, y; do { x = 21 + R() * 78; y = 16 + R() * 88; } while (!inside(x, y, a));
      put(i, x, y, (R() < 0.5 ? -1 : 1) * 5.5 + (R() - 0.5)); kind[i] = 1;
    } else if (u < 0.8) {                                // the line through it
      const t = R() * 6.2832, x = bar.x0 + R() * (bar.x1 - bar.x0);
      put(i, x, bar.y + Math.cos(t) * bar.r, Math.sin(t) * bar.r); kind[i] = 2;
    } else {                                             // its two ends
      const t = R() * 6.2832, c = R() * 2 - 1, s = Math.sqrt(1 - c * c), cx = u < 0.9 ? bar.x0 : bar.x1;
      put(i, cx + s * Math.cos(t) * node, bar.y + s * Math.sin(t) * node, c * node); kind[i] = 2;
    }
    const r = 3 + Math.cbrt(R()) * 9, t = R() * 6.2832, c = R() * 2 - 1, s = Math.sqrt(1 - c * c);
    pos.set([s * Math.cos(t) * r, s * Math.sin(t) * r * 0.7, CLOUD.z + 9 + c * r * 1.7], i * 3);
  }
  // shuffled, so that drawing only the first part of the list thins the whole cloud evenly
  const mix = (src, w) => { const out = new Float32Array(src.length); for (let i = 0; i < n; i++) for (let k = 0; k < w; k++) out[order[i] * w + k] = src[i * w + k]; return out; };
  const order = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = (R() * (i + 1)) | 0; [order[i], order[j]] = [order[j], order[i]]; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(mix(pos, 3), 3)); g.setAttribute('aTo', new THREE.BufferAttribute(mix(to, 3), 3));
  g.setAttribute('aRnd', new THREE.BufferAttribute(mix(rnd, 4), 4)); g.setAttribute('aKind', new THREE.BufferAttribute(mix(kind, 1), 1));
  g.userData.n = n;
  return g;
}

export function Cloud() {
  const lite = S.mobile || S.soft, geo = useMemo(() => build(lite ? 11000 : 30000, lite ? 5000 : 12000), []);
  const mat = useMemo(() => new THREE.ShaderMaterial({ ...G.dust, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uMorph: { value: 0 }, uScale: { value: 60 }, uPush: { value: 0 }, uRayO: { value: new THREE.Vector3() }, uRayD: { value: new THREE.Vector3(0, 0, -1) } } }), []);
  const ray = useMemo(() => new THREE.Raycaster(), []), ndc = useMemo(() => new THREE.Vector2(), []);
  const { gl } = useThree();
  useFrame(({ camera, size }, raw) => {
    const u = mat.uniforms; u.uTime.value = S.t; u.uMorph.value = ss(0.275, 0.365, S.p);
    u.uScale.value = size.height * gl.getPixelRatio() * (S.mobile ? 0.085 : S.soft ? 0.082 : 0.07) * (1 + (1 - S.dens) * 0.3);
    const n = Math.round(geo.userData.n * S.dens); if (geo.drawRange.count !== n) geo.setDrawRange(0, n);
    ray.setFromCamera(ndc.set(S.sx, S.sy), camera); u.uRayO.value.copy(ray.ray.origin); u.uRayD.value.copy(ray.ray.direction);
    u.uPush.value = damp(u.uPush.value, S.p > 0.17 && S.p < 0.46 ? 1.1 : 0, 3, Math.min(raw, 0.05));
  });
  return <points name="cloud" geometry={geo} material={mat} frustumCulled={false} />;
}
