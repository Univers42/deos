// scene.ts — DEOS recipe sun-study. A site as an architect's white model with ink edges, lit by the real sun of one
// day, driven by scroll progress u. Vanilla three.js (0.187.0); the caller loads it with a dynamic import only when
// the 3D gate allows (SunStudy.tsx pattern in README § Integration).
// Adapted from sites/atelier-north/src/components/motion/sun-study/scene.ts (HaldModel → SiteModel; the target, the
// interior light and the day are options). The geometry is the Blender scene's own, from export_model.py.
import {
  BoxGeometry, BufferGeometry, Color, ConeGeometry, DirectionalLight, EdgesGeometry, Group,
  HemisphereLight, InstancedMesh, LineBasicMaterial, LineSegments, Matrix4, Mesh, MeshStandardMaterial, PointLight,
  NeutralToneMapping, Object3D, PCFShadowMap, PerspectiveCamera, PlaneGeometry, Scene, SphereGeometry, SRGBColorSpace,
  Vector3, WebGLRenderer,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  cameraAt, cameraPosition, damp, roomGlow, skyWeights, sunAt, sunDirection, sunWarmth, toThree, type CameraPose, type Vec3,
} from './sunstudy.ts';
import { EXAMPLE_DAY, type SunDay } from './sun.ts';

type Box = { name: string; size: Vec3; loc: Vec3; mat: string };
type Tree = { x: number; y: number; z: number; h: number; sx: number; sy: number; rot: number };
/** The JSON export_model.py writes (Blender axes, metres). */
export interface SiteModel {
  cut: { x: [number, number]; y: [number, number] };
  boxes: Box[];
  planes: Box[];
  trees: Tree[];
  boulders: { loc: Vec3; size: Vec3 }[];
}

export interface SunStudyOptions {
  canvas: HTMLCanvasElement;
  model: SiteModel;
  /** Token colours resolved to sRGB by the caller (oklch tokens are converted through a 2D canvas). */
  colors: Record<'paper' | 'paperDeep' | 'ink' | 'rule' | 'lamp' | 'dusk', string>;
  /** Phones: a closer, taller framing, and lighter shadows. */
  compact: boolean;
  /** The day the sun follows; the same one the readout and the renders use. */
  day?: SunDay;
  /** What the camera and the sun aim at, Blender axes (Atelier North: between the roof and the pool). */
  target?: Vec3;
  /** Interior light that comes on at dusk, Blender axes; the box named `glowWall` (if any) glows with it. */
  roomLight?: Vec3;
  glowWall?: string;
  camera?: { from?: CameraPose; to?: CameraPose };
  /** The first frame with the model has been drawn (the poster crossfades away). */
  onReady?: () => void;
}

const BOARD = 1.2; // the site cut's board thickness, metres
const SETTLE = 1e-4;

export function createSunStudy({
  canvas, model, colors, compact, day = EXAMPLE_DAY, target: targetBlender = [0, -4, 1],
  roomLight = [1.5, 1.4, 2.2], glowWall = 'backwall', camera: arc = {}, onReady,
}: SunStudyOptions) {
  const TARGET = toThree(targetBlender);
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.25 : 1.5));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap; // r186 deprecated PCFSoftShadowMap (it warns and falls back); soften with shadow.radius

  const c = Object.fromEntries(Object.entries(colors).map(([k, v]) => [k, new Color(v)])) as Record<keyof SunStudyOptions['colors'], Color>;
  const scene = new Scene();
  scene.background = c.paper.clone();
  const camera = new PerspectiveCamera(compact ? 38 : 30, 1, 1, 600);

  // Materials: the white model (building a touch lighter than the ground), basswood trees, an acrylic pool.
  const white = new MeshStandardMaterial({ color: c.paper, roughness: 0.92 });
  const ground = new MeshStandardMaterial({ color: c.paperDeep, roughness: 0.96 });
  const board = new MeshStandardMaterial({ color: c.rule, roughness: 0.9 });
  const wood = new MeshStandardMaterial({ color: c.paperDeep.clone().lerp(c.lamp, 0.18), roughness: 0.85 });
  const pool = new MeshStandardMaterial({ color: c.paper.clone().lerp(c.dusk, 0.55), roughness: 0.35 });
  const glass = new MeshStandardMaterial({ color: c.paper.clone().lerp(c.dusk, 0.35), roughness: 0.1, transparent: true, opacity: 0.32, depthWrite: false, emissive: c.lamp, emissiveIntensity: 0 });
  const wall = new MeshStandardMaterial({ color: c.paper, roughness: 0.92, emissive: c.lamp, emissiveIntensity: 0 });
  const edges = new LineBasicMaterial({ color: c.ink, transparent: true, opacity: 0.5 }); // the drawing over the light
  // Blender material names → white-model materials. Extend for your scene; unknown names fall back to white.
  const MAT: Record<string, MeshStandardMaterial> = { concrete: white, limewash: white, oak: wood, glass, water: pool, gravel: ground };

  const root = new Group();
  scene.add(root);
  const disposables: { dispose(): void }[] = [renderer, white, ground, board, wood, pool, glass, wall, edges];

  // The site cut: a board whose top is the ground (z = 0 in Blender; flat inside the cut).
  const [x0, x1] = model.cut.x;
  const [y0, y1] = model.cut.y;
  const cutGeo = new BoxGeometry(x1 - x0, BOARD, y1 - y0);
  const cut = new Mesh(cutGeo, [board, board, ground, board, board, board]);
  cut.position.set((x0 + x1) / 2, -BOARD / 2, -(y0 + y1) / 2);
  cut.receiveShadow = true;
  root.add(cut);
  disposables.push(cutGeo);
  addEdges(cutGeo, cut);

  function addEdges(geo: BufferGeometry, mesh: Object3D) {
    const e = new EdgesGeometry(geo, 30); // only creases ≥ 30°: the model's outline, not its triangles
    const lines = new LineSegments(e, edges);
    lines.position.copy(mesh.position);
    lines.rotation.copy(mesh.rotation);
    root.add(lines);
    disposables.push(e);
  }

  for (const b of model.boxes) {
    const [sx, sy, sz] = b.size;
    const geo = new BoxGeometry(sx, sz, sy); // Blender (x, y, z) sizes → three.js (x, z, y)
    const mesh = new Mesh(geo, b.name === glowWall ? wall : (MAT[b.mat] ?? white));
    mesh.position.set(...toThree(b.loc));
    mesh.castShadow = b.mat !== 'glass';
    mesh.receiveShadow = b.mat !== 'glass';
    root.add(mesh);
    disposables.push(geo);
    if (b.mat !== 'glass') addEdges(geo, mesh);
  }
  for (const p of model.planes) {
    const geo = new PlaneGeometry(p.size[0], p.size[1]);
    const mesh = new Mesh(geo, MAT[p.mat] ?? ground);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(...toThree(p.loc));
    mesh.receiveShadow = true;
    root.add(mesh);
    disposables.push(geo);
  }
  for (const b of model.boulders) {
    const geo = new SphereGeometry(1, 16, 10);
    const mesh = new Mesh(geo, white);
    mesh.scale.set(b.size[0], b.size[2], b.size[1]);
    mesh.position.set(...toThree(b.loc));
    mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
    disposables.push(geo);
  }

  // Trees: one instanced draw call. A model-maker's tree: two stacked cones on unit height (base at y = 0).
  const lower = new ConeGeometry(0.2, 0.62, 10).translate(0, 0.42, 0);
  const upper = new ConeGeometry(0.13, 0.45, 10).translate(0, 0.76, 0);
  const treeGeo = mergeGeometries([lower, upper]);
  lower.dispose();
  upper.dispose();
  const trees = new InstancedMesh(treeGeo, wood, model.trees.length);
  const m = new Matrix4();
  const q = new Object3D();
  model.trees.forEach((t, i) => {
    q.position.set(...toThree([t.x, t.y, t.z]));
    q.rotation.set(0, t.rot, 0);
    q.scale.set(t.h * t.sx, t.h, t.h * t.sy);
    q.updateMatrix();
    m.copy(q.matrix);
    trees.setMatrixAt(i, m);
  });
  trees.castShadow = trees.receiveShadow = true;
  root.add(trees);
  disposables.push(treeGeo, trees);

  // Light: the sun (a directional light, with shadows over the whole cut) and a sky fill so shadows read grey.
  const sun = new DirectionalLight(0xffffff, 2.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(compact ? 1024 : 2048, compact ? 1024 : 2048);
  const half = Math.max(x1 - x0, y1 - y0) * 0.62;
  Object.assign(sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far: 400 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = compact ? 2 : 3;
  sun.target.position.set(...TARGET);
  scene.add(sun, sun.target);
  // Sky fill: a white model in shadow is pale grey, never mud; the fill takes the sky's colour (blue at dusk).
  const sky = new HemisphereLight(c.paper, c.paper, 1.6);
  // The room comes on: a warm point light inside the building, off until dusk.
  const room = new PointLight(c.lamp, 0, 40, 2);
  room.position.set(...toThree(roomLight));
  scene.add(sky, room);

  // State: progress u is the only input; every rendered value damps toward what u asks for.
  const at = (u: number) => cameraAt(u, arc.from, arc.to);
  const target = { u: 0 };
  const cur = { u: 0, ...at(0) };
  const sunColor = new Color();
  const white3 = new Color(1, 1, 1);
  const warm = new Color(1, 0.72, 0.46); // the low sun (≈ 2 500 K); the high sun is white
  let w = 1;
  let h = 1;
  let raf = 0;
  let last = 0;
  let ready = false;
  let disposed = false;

  function apply(u: number, pose: CameraPose) {
    const s = sunAt(u, day);
    const d = sunDirection(s.elevation, s.azimuth);
    sun.position.set(TARGET[0] + d[0] * 150, TARGET[1] + d[1] * 150, TARGET[2] + d[2] * 150);
    const k = sunWarmth(s.elevation);
    sun.color.copy(sunColor.copy(white3).lerp(warm, k));
    sun.intensity = 2.6 * (0.55 + 0.45 * Math.min(1, s.elevation / 12));
    const sw = skyWeights(s.elevation, s.evening);
    (scene.background as Color).copy(c.paper).lerp(c.dusk, sw.dusk).lerp(c.lamp, sw.lamp);
    sky.color.copy(c.paper).lerp(c.dusk, 0.85 * sw.dusk);
    sky.intensity = 1.6 + 0.6 * sw.dusk;
    const glow = roomGlow(s.elevation, s.evening);
    wall.emissiveIntensity = 2.2 * glow;
    glass.emissiveIntensity = 0.5 * glow;
    room.intensity = 140 * glow;

    // Phones are narrow: step back so the model fits the width.
    const p = cameraPosition(compact ? { ...pose, distance: pose.distance * 1.3 } : pose, TARGET);
    camera.position.set(...p);
    camera.lookAt(new Vector3(...TARGET));
    // Framing clear of the text: phones frame the model in the top 60% (the caption plate sits below it); desktop
    // keeps it right of centre and low, clear of a caption plate at top left. setViewOffset shifts the frame without
    // changing the projection, so the model stays undistorted.
    const dx = compact ? 0 : -0.1 * w;
    const dy = compact ? 0.16 * h : -0.08 * h;
    camera.setViewOffset(w, h, dx, dy, w, h);
    camera.updateProjectionMatrix();
  }

  function frame(now: number) {
    raf = 0;
    if (disposed) return;
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60; // cap: after an idle gap, no jump
    last = now;
    const goal = at(target.u);
    cur.u = damp(cur.u, target.u, 5, dt);
    cur.azimuth = damp(cur.azimuth, goal.azimuth, 5, dt);
    cur.elevation = damp(cur.elevation, goal.elevation, 5, dt);
    cur.distance = damp(cur.distance, goal.distance, 5, dt);
    apply(cur.u, cur);
    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      onReady?.();
    }
    const settled = Math.abs(cur.u - target.u) < SETTLE && Math.abs(cur.azimuth - goal.azimuth) < 1e-3
      && Math.abs(cur.elevation - goal.elevation) < 1e-3 && Math.abs(cur.distance - goal.distance) < 1e-3;
    if (!settled) raf = requestAnimationFrame(frame);
    else last = 0; // stop: 0 frames while idle
  }
  const invalidate = () => {
    if (!raf && !disposed) raf = requestAnimationFrame(frame);
  };

  return {
    /** Scroll progress 0 → 1 through the section's track. */
    setProgress(u: number) {
      target.u = Math.min(1, Math.max(0, u));
      invalidate();
    },
    /** Jump without damping (first frame, loaded mid-track, posters). */
    snap(u: number) {
      target.u = cur.u = Math.min(1, Math.max(0, u));
      Object.assign(cur, at(cur.u));
      invalidate();
    },
    resize(width: number, height: number) {
      w = Math.max(1, Math.round(width));
      h = Math.max(1, Math.round(height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      invalidate();
    },
    /** Resolves after the next rendered frame (poster capture). */
    rendered: () => new Promise<void>((res) => requestAnimationFrame(() => requestAnimationFrame(() => res()))),
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      for (const d of disposables) d.dispose();
      renderer.forceContextLoss();
    },
  };
}

export type SunStudy = ReturnType<typeof createSunStudy>;
