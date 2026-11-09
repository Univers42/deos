// The scroll film: one camera keyframed by each chapter's scroll progress, as a pure function (adapted from
// sites/riser/src/lib/film.ts, site-agnostic). The render loop damps the drawn values toward this target every frame;
// film.test.ts checks the function itself (reversible, keyframes reached, framing clear of the text).
import { project, type Shot, type Vec3 } from './camera.ts';

/** A camera pose. Offsets place the turn sphere's centre (the camera target) in the stage, as fractions. */
export type Pose = { az: number; el: number; radius: number; targetY: number; ox: number; oy: number };

/** The lens every pose shares: vertical fov, share of the short side the turn sphere fills, magnification. */
export type Lens = { fovDeg: number; fill: number; zoom?: number };

/**
 * A chapter moves the camera from the previous keyframe to `to` over [from, until] of its own progress (default the
 * whole chapter), then holds it. A chapter with no `to` holds the previous keyframe (a beat where something else moves).
 */
export type Chapter = { id: string; to?: Pose; from?: number; until?: number };

export const smootherstep = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * x * (x * (6 * x - 15) + 10);
};
export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
/** 0 at a, 1 at b, smootherstep between: every move starts and ends at rest. */
export const ramp = (t: number, a: number, b: number) => smootherstep((t - a) / (b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function mixPose(a: Pose, b: Pose, t: number): Pose {
  return { az: lerp(a.az, b.az, t), el: lerp(a.el, b.el, t), radius: lerp(a.radius, b.radius, t), targetY: lerp(a.targetY, b.targetY, t), ox: lerp(a.ox, b.ox, t), oy: lerp(a.oy, b.oy, t) };
}

/**
 * The camera at a scroll position. Later chapters take over once they have started, so the result is continuous as
 * long as the chapters come in page order and each finishes its move before the next starts; it depends only on the
 * progress values, so scrolling back plays the film in reverse, frame for frame.
 */
export function filmPose(k0: Pose, chapters: readonly Chapter[], progress: Readonly<Record<string, number>>): Pose {
  let pose = k0;
  let prev = k0;
  for (const c of chapters) {
    const p = clamp01(progress[c.id] ?? 0);
    const to = c.to ?? prev;
    if (p > 0) pose = mixPose(prev, to, ramp(p, c.from ?? 0, c.until ?? 1));
    prev = to;
  }
  return pose;
}

/** Progress of a chapter: where `line` (px from the viewport top, e.g. the stage's middle) is through its box. */
export const through = (top: number, height: number, line: number) => (height > 0 ? clamp01((line - top) / height) : 0);

// ---------------------------------------------------------------- framing in the stage

/** The stage in CSS px: canvas size, and the side of the square frame every pose is drawn in (the poster's). */
export type View = { w: number; h: number; side: number };

export const poseShot = (p: Pose, lens: Lens): Shot => ({
  fovDeg: lens.fovDeg,
  elevationDeg: p.el,
  azimuthDeg: p.az,
  targetY: p.targetY,
  radius: p.radius,
  fill: lens.fill,
  aspect: 1,
  zoom: lens.zoom,
});

/** A world point on the stage canvas, px: the pose's square frame (side × side) centred on its offset. */
export function toCanvas(p: Pose, v: View, point: Vec3, lens: Lens): [number, number] {
  const [fx, fy] = project(poseShot(p, lens), point);
  return [p.ox * v.w + (fx - 0.5) * v.side, p.oy * v.h + (fy - 0.5) * v.side];
}

/**
 * The three.js call that matches toCanvas: a side × side frame placed with its centre at (ox·w, oy·h) on a w × h
 * canvas. setViewOffset shifts the frame, not the projection, so the field of view and the proportions stay true.
 * camera.setViewOffset(...viewOffset(pose, view)); camera.updateProjectionMatrix();
 */
export const viewOffset = (p: Pose, v: View): [number, number, number, number, number, number] =>
  [v.side, v.side, v.side / 2 - p.ox * v.w, v.side / 2 - p.oy * v.h, v.w, v.h];

/** A chapter's text column, in canvas px: its inner edge, which side the words are on, the gap the object keeps from
 *  it, and how close to the stage's far edge the keyframe's subject may slide (`margin`). */
export type TextColumn = { side: 'left' | 'right'; edge: number; gap: number; margin: number };

/**
 * Fits a keyframe beside its chapter's words. First the frame offset slides away from the column, as far as keeps the
 * keyframe's `subject` (what the chapter is about) `margin` px inside the stage's far edge; only if the object still
 * reaches the column does the camera pull back (a larger radius, never a smaller one), sliding again at each radius.
 * Only points inside the stage's height count: a close-up may crop the object at the top, bottom or far edge, but
 * never puts it behind the words. Sliding moves every point by the same px, so the slide is exact and only the radius
 * needs a search (bisection, 30 steps).
 */
export function besideText(p: Pose, v: View, points: readonly Vec3[], subject: readonly Vec3[], text: TextColumn | null, lens: Lens): Pose {
  if (!text || !points.length) return p;
  const away = text.side === 'right' ? -1 : 1;
  const limit = text.side === 'right' ? text.edge - text.gap : text.edge + text.gap;
  const over = (q: Pose) => {
    let worst = -Infinity;
    for (const pt of points) {
      const [x, y] = toCanvas(q, v, pt, lens);
      if (y >= 0 && y <= v.h) worst = Math.max(worst, away < 0 ? x - limit : limit - x);
    }
    return worst;
  };
  const room = (q: Pose) => {
    let r = Infinity;
    for (const pt of subject) {
      const [x] = toCanvas(q, v, pt, lens);
      r = Math.min(r, away < 0 ? x - text.margin : v.w - text.margin - x);
    }
    return Math.max(0, r);
  };
  const slid = (q: Pose): Pose => {
    const need = over(q);
    return need <= 0 ? q : { ...q, ox: q.ox + (away * Math.min(need, room(q))) / v.w };
  };
  const q = slid(p);
  if (over(q) <= 0) return q;
  let lo = p.radius;
  let hi = p.radius * 4;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (over(slid({ ...p, radius: mid })) <= 0) hi = mid;
    else lo = mid;
  }
  return slid({ ...p, radius: hi });
}

/** Frame-rate independent exponential damping (= THREE.MathUtils.damp). Cap dt at 0.1 s: on demand, the first
 *  frame after a pause would otherwise jump. */
export const damp = (x: number, target: number, lambda: number, dt: number) => x + (target - x) * (1 - Math.exp(-lambda * Math.min(dt, 0.1)));
