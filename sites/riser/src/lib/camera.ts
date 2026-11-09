// The poster camera of design/assets/blender/riser.py (`camera_for`, `projections`) in plain math, so the HTML
// overlays drawn over a still, the live three.js camera and the unit tests all frame the object the same way.
// Coordinates are glTF: metres, y up, the body axis at x = z = 0, the front of the object towards +z.

export type Vec3 = readonly [number, number, number];
/** A point on a still, as fractions of the frame: x to the right, y down (riser.py `projections_xy_fraction`). */
export type Frac = readonly [number, number];

export type Shot = {
  /** Vertical field of view, degrees (three.js `fov`, Blender sensor fit VERTICAL). */
  fovDeg: number;
  elevationDeg: number;
  /** Degrees about the body axis from the front; positive moves the camera towards +x. */
  azimuthDeg: number;
  /** Height of the point the camera looks at (the turn sphere's centre), metres. */
  targetY: number;
  /** Turn-sphere radius that must fit the frame, metres. */
  radius: number;
  /** Share of the short side the turn sphere fills (riser.py `--fill`, 0.92). */
  fill: number;
  /** Frame width / height. */
  aspect: number;
  /** Magnification about the frame centre, as a narrower field of view at the same distance (default 1). */
  zoom?: number;
};

const rad = (deg: number) => (deg * Math.PI) / 180;

/** Distance from the target that makes the turn sphere fill `fill` of the short side.
 *  riser.py camera_for: `radius / sin(atan(tan_short * fill))`, tan_short = min(tan(v/2), tan(v/2) × aspect).
 *  (TECHNICAL_SPEC writes radius / (fill × tan) — 3% closer than the renders; the renders win, AC-V5.) */
export function fitDistance(radius: number, fovDeg: number, aspect: number, fill: number): number {
  const tanV = Math.tan(rad(fovDeg / 2));
  const tanShort = Math.min(tanV, tanV * aspect);
  return radius / Math.sin(Math.atan(tanShort * fill));
}

/** Camera position for a shot: target + distance × (sin az cos el, sin el, cos az cos el). */
export function cameraPosition(shot: Shot): Vec3 {
  const d = fitDistance(shot.radius, shot.fovDeg, shot.aspect, shot.fill);
  const e = rad(shot.elevationDeg);
  const a = rad(shot.azimuthDeg);
  return [d * Math.cos(e) * Math.sin(a), shot.targetY + d * Math.sin(e), d * Math.cos(e) * Math.cos(a)];
}

const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: Vec3): Vec3 => {
  const l = Math.hypot(a[0], a[1], a[2]);
  return [a[0] / l, a[1] / l, a[2] / l];
};

/** Where a point lands on the frame (a look-at camera with y up, like Blender's track-to and three's lookAt). */
export function project(shot: Shot, p: Vec3): Frac {
  const eye = cameraPosition(shot);
  const f = norm(sub([0, shot.targetY, 0], eye));
  const r = norm(cross(f, [0, 1, 0]));
  const u = cross(r, f);
  const v = sub(p, eye);
  const depth = dot(v, f);
  const tanV = Math.tan(rad(shot.fovDeg / 2)) / (shot.zoom ?? 1);
  const x = dot(v, r) / (depth * tanV * shot.aspect);
  const y = dot(v, u) / (depth * tanV);
  return [(x + 1) / 2, (1 - y) / 2];
}

/** The vertical field of view that magnifies a shot by `zoom` without moving the camera. */
export const zoomedFov = (fovDeg: number, zoom: number) => (2 * Math.atan(Math.tan(rad(fovDeg / 2)) / zoom) * 180) / Math.PI;

/** Rotate a point about the body axis (y) by `deg`, counter-clockwise seen from above (three.js rotation.y). */
export function turn(p: Vec3, deg: number): Vec3 {
  const a = rad(deg);
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
}

/** Maps a point of a `w × h` canvas (CSS px) into the centred square the stills fill (contain), as fractions. */
export function toSquare(xPx: number, yPx: number, w: number, h: number): Frac {
  const side = Math.min(w, h);
  return [(xPx - (w - side) / 2) / side, (yPx - (h - side) / 2) / side];
}
