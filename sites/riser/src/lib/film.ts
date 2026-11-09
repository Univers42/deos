// The scroll film (INTERACTIONS.md § The scroll film): the camera and the parts as a pure function of the
// chapters' scroll progress. RiserCanvas damps the rendered values toward this target every frame; the unit
// tests check the function itself (reversible, top-first, ±1 ml).
import { project, type Shot, type Vec3 } from './camera.ts';
import { CAMERA, GRADUATIONS, MODEL, RISE_MAX_ML } from './model.ts';
import { STAGE_ZOOM } from './stage.ts';

/** Measurements of the model the keyframes aim at, read from the GLB (glb.ts at build time, the scene live). */
export type FilmModel = {
  /** Top of the glass above the base, metres. */
  glassTopY: number;
  /** Height of the handle's centre, metres. */
  handleY: number;
  /** Azimuth of the handle seen from above, degrees from the front (+z) towards +x. */
  handleAzDeg: number;
};

/** A camera pose. Offsets place the turn sphere's centre (the camera target) in the stage, as fractions. */
export type Pose = { az: number; el: number; radius: number; targetY: number; ox: number; oy: number };

/** Each chapter's progress, 0 → 1 (see RiserCanvas: from the tracks' getBoundingClientRect). */
export type Progress = { hero: number; steps: number; track: number; parts: number; glass: number; handle: number };

export type FilmFrame = {
  pose: Pose;
  /** Coffee in the glass, ml. */
  coffee: number;
  /** Lift of the four moving parts, top-first order (lid, upper, seal_plate, basket), 0 → 1. */
  lifts: [number, number, number, number];
  /** 1 while chapter 01 holds the hero and its controls work; 0 once the film has taken over. */
  hero: number;
  dimension: number;
  ticks: number;
  partLabels: number;
};

/** Moving parts, top first (the boiler never moves). */
export const LIFT_ORDER = ['lid', 'upper', 'seal_plate', 'basket'] as const;

export const smootherstep = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * x * (x * (6 * x - 15) + 10);
};
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
/** 0 at a, 1 at b, smootherstep between. */
const ramp = (t: number, a: number, b: number) => smootherstep((t - a) / (b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function mixPose(a: Pose, b: Pose, t: number): Pose {
  return { az: lerp(a.az, b.az, t), el: lerp(a.el, b.el, t), radius: lerp(a.radius, b.radius, t), targetY: lerp(a.targetY, b.targetY, t), ox: lerp(a.ox, b.ox, t), oy: lerp(a.oy, b.oy, t) };
}

/** The five keyframes. `hero` is the poster's own framing (its offset is measured from the hero square). */
export function keyframes(m: FilmModel, layout: 'desktop' | 'phone', hero: { ox: number; oy: number }) {
  const R = CAMERA.radius_m;
  const desk = layout === 'desktop';
  const mid = GRADUATIONS.reduce((s, g) => s + g.heightMm, 0) / GRADUATIONS.length / 1000; // 96.1 mm
  const at = (ox: number, oyPhone: number) => (desk ? { ox, oy: 0.5 } : { ox: 0.5, oy: oyPhone });
  return {
    K0: { az: 0, el: CAMERA.elevation_deg, radius: R, targetY: CAMERA.target_y_m, ...hero } satisfies Pose,
    K1: { az: 0, el: 4, radius: 0.62 * R, targetY: mid, ...at(0.32, 0.5) } satisfies Pose,
    K2: { az: 70, el: 14, radius: CAMERA.exploded_radius_m, targetY: CAMERA.exploded_target_y_m, ...at(0.68, 0.5) } satisfies Pose,
    K3: { az: 20, el: 22, radius: 0.45 * R, targetY: m.glassTopY, ...at(0.66, 0.5) } satisfies Pose,
    // the handle 115° off the view axis: along its length, the ferrule and the brass valve facing the camera
    K4: { az: m.handleAzDeg - 115, el: 6, radius: 0.5 * R, targetY: m.handleY, ...at(0.34, 0.5) } satisfies Pose,
  };
}

/** The film at a scroll position. Later chapters take over once they have started, so the result is continuous
 *  as long as the chapters come in page order, and it depends only on the progress values (reversible). */
export function film(p: Progress, k: ReturnType<typeof keyframes>): FilmFrame {
  const q = { hero: clamp01(p.hero), steps: clamp01(p.steps), track: clamp01(p.track), parts: clamp01(p.parts), glass: clamp01(p.glass), handle: clamp01(p.handle) };
  let pose: Pose = k.K0;
  let coffee = 0;
  let lifts: [number, number, number, number] = [0, 0, 0, 0];

  // 02 steps 01–03: down to the printed lines; step 04 holds K1 while the coffee climbs.
  if (q.steps > 0) pose = mixPose(k.K0, k.K1, smootherstep(q.steps));
  if (q.track > 0) coffee = RISE_MAX_ML * q.track;
  // 03: swing round and pull back over p 0 → 0.35; drain over 0 → 0.2; part i lifts over [0.15 + 0.12 i, 0.45 + 0.12 i].
  if (q.parts > 0) {
    pose = mixPose(k.K1, k.K2, ramp(q.parts, 0, 0.35));
    coffee = RISE_MAX_ML * q.track * (1 - ramp(q.parts, 0, 0.2));
    lifts = [0, 1, 2, 3].map((i) => ramp(q.parts, 0.15 + 0.12 * i, 0.45 + 0.12 * i)) as typeof lifts;
  }
  // 04 glass half: close bottom-first over p 0 → 0.25 while the camera rises over the rim, there by p 0.6 (while
  // the half's words hold beside it), then holds.
  if (q.glass > 0) {
    pose = mixPose(k.K2, k.K3, ramp(q.glass, 0, 0.6));
    lifts = [0, 1, 2, 3].map((i) => {
      const order = 3 - i; // basket closes first, the lid last
      return lifts[i] * (1 - ramp(q.glass, 0.04 * order, 0.13 + 0.04 * order));
    }) as typeof lifts;
  }
  // the handle half swings over its first half (its words arrive after, opposite the object), then holds
  if (q.handle > 0) pose = mixPose(k.K3, k.K4, ramp(q.handle, 0, 0.5));

  const hero = q.steps > 0 ? 0 : 1 - ramp(q.hero, 0.4, 0.41);
  return {
    pose,
    coffee,
    lifts,
    hero,
    dimension: q.steps > 0 ? 0 : 1 - ramp(q.hero, 0.4, 0.7),
    ticks: ramp(q.steps, 0.6, 1) * (1 - ramp(q.parts, 0, 0.15)),
    partLabels: ramp(q.parts, 0.3, 0.4) * (1 - ramp(q.glass, 0, 0.15)),
  };
}

/** Lift of each moving part in metres at full explode (riser.model.json explode_offsets_mm). */
export const LIFT_M = LIFT_ORDER.map((n) => MODEL.explode_offsets_mm[n] / 1000);

// ---------------------------------------------------------------- framing in the stage

/** The stage in CSS px: canvas size and the hero square's side (the reference every keyframe scales from). */
export type View = { w: number; h: number; side: number };

export const poseShot = (p: Pose): Shot => ({
  fovDeg: CAMERA.fov_deg_vertical,
  elevationDeg: p.el,
  azimuthDeg: p.az,
  targetY: p.targetY,
  radius: p.radius,
  fill: CAMERA.fill_short_side,
  aspect: 1,
  zoom: STAGE_ZOOM,
});

/** A world point on the stage canvas, px: the pose's square frame (side × side) centred on its offset. */
export function toCanvas(p: Pose, v: View, point: Vec3): [number, number] {
  const [fx, fy] = project(poseShot(p), point);
  return [p.ox * v.w + (fx - 0.5) * v.side, p.oy * v.h + (fy - 0.5) * v.side];
}

/** A chapter's text column, in canvas px: its inner edge, which side of it the words are on, the gap the object
 *  keeps from it, and how close to the stage's far edge the keyframe's subject may slide (`margin`). */
export type TextColumn = { side: 'left' | 'right'; edge: number; gap: number; margin: number };

/**
 * Fits a keyframe beside its chapter's words (ART_DIRECTION checklist #13 outranks a keyframe's close-up radius).
 * First the frame offset slides away from the column, as far as keeps the keyframe's `subject` (the printed lines,
 * the rim, the handle) `margin` px inside the stage's far edge; only if the object still reaches the column does
 * the camera pull back (a larger turn-sphere radius, never a smaller one), sliding again at each radius. Only the
 * points inside the stage's height count: a close-up may crop the object at the top, the bottom or the far edge,
 * but never puts it behind the words. Sliding the offset moves every point by the same px (setViewOffset shifts
 * the frame, not the projection), so the slide is exact and only the radius needs a search.
 */
export function besideText(p: Pose, v: View, points: readonly Vec3[], subject: readonly Vec3[], text: TextColumn | null): Pose {
  if (!text || !points.length) return p;
  const away = text.side === 'right' ? -1 : 1;
  const limit = text.side === 'right' ? text.edge - text.gap : text.edge + text.gap;
  // px the object reaches past the limit (≤ 0 once clear)
  const over = (q: Pose) => {
    let worst = -Infinity;
    for (const pt of points) {
      const [x, y] = toCanvas(q, v, pt);
      if (y >= 0 && y <= v.h) worst = Math.max(worst, away < 0 ? x - limit : limit - x);
    }
    return worst;
  };
  // px the frame may slide before the subject comes within `margin` of the far edge
  const room = (q: Pose) => {
    let r = Infinity;
    for (const pt of subject) {
      const [x] = toCanvas(q, v, pt);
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
