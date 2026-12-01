// Shared, mutable state of the journey and the map of the world it flies through.
// Everything lives along one line that runs away from the viewer (-z): the eye, the cloud that becomes the mark,
// the tools, the screens, the measured runs, the mark.
import * as THREE from 'three';

export const BASE = import.meta.url.replace(/[^/]*$/, '');
export const Q = new URLSearchParams(location.search);
export const S = {
  el: null, pin: null, p: 0, raw: 0, vel: 0, t: 0, px: 0, py: 0, sx: 0, sy: 0, mobile: false, tier: 2, open: 0, headZ: -34,
  camZ: 12, flash: 0, running: true,
  // picture quality, moved by the frame budget in Rig.jsx: drawing resolution per CSS pixel and its limits, bloom, share of the points drawn
  soft: false, scale: 1, cap: 1, cap0: 1, floor: 0.5, bloom: true, dens: 1, pinQ: false, ready: false, warm: null,
  ms: 0, worst: 0, fix: null, metric: { top: 0, run: 1 },
};

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));

// ---- the line everything hangs on ----
export const Z0 = -34, Z1 = -132;                       // where the line starts (inside the cloud) and ends (in the mark)
export const sway = z => 0.9 * Math.sin((z - Z0) * 0.11) * ss(Z0, Z0 - 10, z) * ss(Z1, Z1 + 14, z);
export const lineY = z => lerp(-0.975 + 0.22 * Math.sin((z - Z0) * 0.07), -0.3, ss(-112, -130, z));
export const linePoint = (z, v = new THREE.Vector3()) => v.set(sway(z), lineY(z), z);

// ---- the mark, in the units of brand/marks/through-line.svg ----
export const MARK = {
  a: [[21, 104], [50, 16], [70, 16], [99, 104], [80.5, 104], [60, 41.5], [39.5, 104]],
  bar: { x0: 10, x1: 110, y: 73, r: 7 }, node: 9.5,
};
export const CLOUD = { z: Z0, k: 0.075 };               // the mark the cloud turns into: centre and size per SVG unit
export const END = { z: Z1, k: 2.2 };                   // the solid mark at the end: its line is the line we followed

export const EYE = { r: 3, open: 0.733, iris: 2.02 };   // radius, half-angle of the opening, iris radius

export const TOOLS = ['Mail', 'Calendar', 'Documents', 'Contacts & CRM', 'Databases', 'Your own computers'];
export const SCREENS = ['ui-graph', 'ui-calendar', 'ui-engines', 'ui-whiteboard', 'ui-governance', 'ui-assistant'];

// First keystroke to a painted results list, 25 runs, milliseconds. Copied from
// reports/evidence/latency-2026-12-01.json (search_results.ms); median 12.4.
export const RUNS = [13.1, 12.3, 11.7, 12.8, 11.0, 15.4, 10.1, 13.5, 9.6, 11.9, 10.1, 13.7, 12.4, 12.9, 14.1, 12.7, 12.3, 12.8, 12.4, 10.6, 11.5, 13.4, 13.5, 13.4, 10.8];
export const MEDIAN = 12.4;

// ---- the flight: where the camera is and what it looks at for each part of the scroll ----
// [progress, camera x y z, target x y z]. x is the offset from the line; wide screens put the subject to the right of the copy.
// The opening frames the whole eye in the right half, clear of the copy: the distance follows the shape of the window.
const keys = (m, asp) => {
  const o = m ? 0 : 1, far = clamp(33 / asp, 15, 25);
  return [
    [0.00, -6 * o, m ? -2.5 : 0, m ? 21 : far, -6 * o, m ? -2.5 : 0, 0],
    [0.07, -3 * o, m ? -1.2 : 0, m ? 15 : far * 0.66, -2.4 * o, m ? -0.9 : 0, 0],
    [0.125, 0, 0, 6.2, 0, 0, 0],
    [0.20, 0, 0, -1.5, 0, 0, -12],
    [0.27, 0, 0.5, -9.5, 0, 0, -30],
    [0.36, 0, 0.5, m ? -15 : -19.5, 0, -0.1, Z0],
    [0.44, 0, -0.35, -33, 0, -0.3, -46],
    [0.52, 0, 0.45, -45, 0, 0.1, -57],
    [0.60, 0, 0.5, -59, 0, 0.2, -71],
    [0.68, 0, 0.45, -73, 0, 0.35, -85],
    [0.775, 0, 0.5, -91, 0, 0.5, -101],
    [0.815, 0, 0.6, -99.5, -1.2 * o, 0.6, -112],
    [0.87, -2.4 * o, m ? 0.2 : 1.0, m ? -100 : -104, -2.4 * o, m ? 0.2 : 0.6, -116],
    [0.93, -1.4 * o, 2.3, -114, -1.2 * o, 0.9, -128],
    [1.00, -2.5 * o, m ? -1.1 : 0.45, m ? -119 : -121.5, -2.5 * o, m ? -1.1 : 0.25, Z1],
  ];
};
let K = keys(false, 16 / 9);
export const setLayout = mobile => { S.mobile = mobile; K = keys(mobile, innerWidth / Math.max(1, innerHeight)); };

const cr = (a, b, c, d, t) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
export function flight(p, pos, tgt) {
  let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++;
  const a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)];
  const t = clamp((p - b[0]) / (c[0] - b[0]));
  const f = n => cr(a[n], b[n], c[n], d[n], t);
  const cz = f(3), tz = f(6);
  pos.set(f(1) + 0.55 * sway(cz), f(2), cz); tgt.set(f(4) + 0.8 * sway(tz), f(5), tz);
}

// Chapter copy: [fade in from, full at, full until, gone at]
export const CH = {
  hero: [-1, -1, 0.02, 0.055], cloud: [0.215, 0.245, 0.285, 0.31], line: [0.33, 0.36, 0.405, 0.43], tools: [0.47, 0.5, 0.565, 0.595],
  place: [0.64, 0.67, 0.745, 0.775], speed: [0.835, 0.86, 0.895, 0.915], end: [0.955, 0.985, 2, 2],
};
export const vis = (r, p) => Math.min(ss(r[0], r[1], p), 1 - ss(r[2], r[3], p));
