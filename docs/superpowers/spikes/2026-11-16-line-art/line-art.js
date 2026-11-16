// SPIKE (throwaway): vector line art for a GLB — crease + boundary edges (static) and silhouettes (per camera move),
// visible lines solid, hidden lines dashed, a height cut between drawing (above) and solid object (below).
import * as THREE from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

/** Edge adjacency of one geometry, merged by position: static edges (creases, boundaries) and silhouette candidates. */
export function buildEdges(geometry, creaseDeg = 30) {
  let g = geometry.clone();
  for (const k of Object.keys(g.attributes)) if (k !== 'position') g.deleteAttribute(k);
  g = mergeVertices(g, 1e-5);
  const P = g.attributes.position.array;
  const I = g.index.array;
  const nT = I.length / 3;
  const N = new Float32Array(nT * 3);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), ab = new THREE.Vector3(), ac = new THREE.Vector3();
  for (let t = 0; t < nT; t++) {
    a.fromArray(P, I[3 * t] * 3); b.fromArray(P, I[3 * t + 1] * 3); c.fromArray(P, I[3 * t + 2] * 3);
    ab.subVectors(b, a); ac.subVectors(c, a); ab.cross(ac).normalize();
    N[3 * t] = ab.x; N[3 * t + 1] = ab.y; N[3 * t + 2] = ab.z;
  }
  const nV = P.length / 3;
  const map = new Map();
  for (let t = 0; t < nT; t++) for (let e = 0; e < 3; e++) {
    const i0 = I[3 * t + e], i1 = I[3 * t + ((e + 1) % 3)];
    const lo = Math.min(i0, i1), hi = Math.max(i0, i1);
    const key = lo * nV + hi;
    const rec = map.get(key);
    if (rec) rec.f2 = t; else map.set(key, { lo, hi, f1: t, f2: -1 });
  }
  const cos = Math.cos(THREE.MathUtils.degToRad(creaseDeg));
  const stat = [];
  const cand = [];
  for (const r of map.values()) {
    if (r.f2 < 0) { stat.push(r); continue; }
    const d = N[3 * r.f1] * N[3 * r.f2] + N[3 * r.f1 + 1] * N[3 * r.f2 + 1] + N[3 * r.f1 + 2] * N[3 * r.f2 + 2];
    if (d < cos) stat.push(r); else cand.push(r);
  }
  const statPos = new Float32Array(stat.length * 6);
  stat.forEach((r, i) => { statPos.set(P.subarray(r.lo * 3, r.lo * 3 + 3), 6 * i); statPos.set(P.subarray(r.hi * 3, r.hi * 3 + 3), 6 * i + 3); });
  const C = new Int32Array(cand.length * 4);
  cand.forEach((r, i) => { C[4 * i] = r.lo; C[4 * i + 1] = r.hi; C[4 * i + 2] = r.f1; C[4 * i + 3] = r.f2; });
  return { P, N, statPos, C, stats: { tris: nT, static: stat.length, candidates: cand.length } };
}

/** Silhouette edges for a camera at `eye` (object space): the two faces of a smooth edge face opposite ways. */
export function silhouettes(E, eye) {
  const { P, N, C } = E;
  const out = [];
  for (let i = 0; i < C.length; i += 4) {
    const p = C[i] * 3, f1 = C[i + 2] * 3, f2 = C[i + 3] * 3;
    const vx = eye.x - P[p], vy = eye.y - P[p + 1], vz = eye.z - P[p + 2];
    const s1 = N[f1] * vx + N[f1 + 1] * vy + N[f1 + 2] * vz;
    const s2 = N[f2] * vx + N[f2 + 1] * vy + N[f2 + 2] * vz;
    if (s1 * s2 <= 0) { const q = C[i + 1] * 3; out.push(P[p], P[p + 1], P[p + 2], P[q], P[q + 1], P[q + 2]); }
  }
  return out;
}

/** Line art for every mesh under `root`. Returns { update(camera), setCut(y, mode), lines } */
export function lineArt(root, { ink = 0x1c222b, width = 1.4, hiddenOpacity = 0.32, creaseDeg = 30, resolution, naive = false } = {}) {
  const cutPlaneAbove = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0); // keeps y > cut (normal · p + const ≥ 0)
  const cutPlaneBelow = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0); // keeps y < cut
  const visible = new LineMaterial({ color: ink, linewidth: width, worldUnits: false, clippingPlanes: [cutPlaneAbove], resolution });
  const hidden = new LineMaterial({ color: ink, linewidth: width * 0.7, worldUnits: false, dashed: true, dashSize: 0.0022, gapSize: 0.0016, transparent: true, opacity: hiddenOpacity, depthWrite: false, clippingPlanes: [cutPlaneAbove], resolution });
  hidden.depthFunc = THREE.GreaterDepth;
  const depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, clippingPlanes: [cutPlaneAbove] });
  const items = [];
  root.updateMatrixWorld(true);
  const meshes = [];
  root.traverse((o) => { if (o.isMesh) meshes.push(o); });
  for (const o of meshes) {
    const E = buildEdges(o.geometry, creaseDeg);
    const solidMat = o.material;
    const solid = Array.isArray(solidMat) ? solidMat : [solidMat];
    for (const m of solid) { m.clippingPlanes = [cutPlaneBelow]; m.clipShadows = true; }
    const depth = new THREE.Mesh(o.geometry, depthOnly);
    depth.renderOrder = -1;
    o.add(depth);
    const geo = new LineSegmentsGeometry();
    const vis = new LineSegments2(geo, visible); vis.renderOrder = 2;
    const hid = new LineSegments2(geo, hidden); hid.renderOrder = 3;
    o.add(vis); o.add(hid);
    items.push({ mesh: o, E, geo, vis, hid });
  }
  const eye = new THREE.Vector3();
  let segs = 0;
  return {
    items,
    get segments() { return segs; },
    update(camera) {
      segs = 0;
      for (const it of items) {
        eye.copy(camera.position); it.mesh.worldToLocal(eye);
        const sil = naive ? [] : silhouettes(it.E, eye);
        const all = new Float32Array(it.E.statPos.length + sil.length);
        all.set(it.E.statPos, 0); all.set(sil, it.E.statPos.length);
        it.geo.setPositions(all);
        it.hid.computeLineDistances();
        segs += all.length / 6;
      }
    },
    /** y: world height of the cut. Above: drawing. Below: the solid object. */
    setCut(y) { cutPlaneAbove.constant = -y; cutPlaneBelow.constant = y; },
    setResolution(w, h) { visible.resolution.set(w, h); hidden.resolution.set(w, h); },
  };
}
