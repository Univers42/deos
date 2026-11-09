// Reads node positions straight out of public/models/riser.glb (build time and tests only: node:fs).
// The overlays drawn over the stills (the printed-line labels) and the unit tests use the model's own geometry
// instead of retyped coordinates.
import fs from 'node:fs';
import path from 'node:path';
import type { Vec3 } from './camera.ts';

type Node = { name?: string; mesh?: number; children?: number[]; translation?: number[]; rotation?: number[]; scale?: number[] };
type Gltf = { nodes: Node[]; meshes: Array<{ primitives: Array<{ attributes: { POSITION: number } }> }>; accessors: Array<{ min?: number[]; max?: number[] }> };

export function readGltf(file = path.join(process.cwd(), 'public', 'models', 'riser.glb')): Gltf {
  const b = fs.readFileSync(file);
  // GLB: 12-byte header, then the JSON chunk (length, type 'JSON', bytes) — glTF 2.0 spec § GLB File Format.
  if (b.toString('utf8', 0, 4) !== 'glTF') throw new Error(`${file} is not a GLB`);
  const len = b.readUInt32LE(12);
  return JSON.parse(b.toString('utf8', 20, 20 + len)) as Gltf;
}

/** Rotates v by the unit quaternion q = [x, y, z, w]. */
function rotate(q: number[], v: Vec3): Vec3 {
  const [x, y, z, w] = q;
  const tx = 2 * (y * v[2] - z * v[1]);
  const ty = 2 * (z * v[0] - x * v[2]);
  const tz = 2 * (x * v[1] - y * v[0]);
  return [v[0] + w * tx + (y * tz - z * ty), v[1] + w * ty + (z * tx - x * tz), v[2] + w * tz + (x * ty - y * tx)];
}

function local(n: Node, p: Vec3): Vec3 {
  const s = n.scale ?? [1, 1, 1];
  const r = rotate(n.rotation ?? [0, 0, 0, 1], [p[0] * s[0], p[1] * s[1], p[2] * s[2]]);
  const t = n.translation ?? [0, 0, 0];
  return [r[0] + t[0], r[1] + t[1], r[2] + t[2]];
}

/** World position (metres) of the centre of a node's mesh bounds, through every parent transform. */
export function nodeCentre(g: Gltf, name: string): Vec3 {
  const index = g.nodes.findIndex((n) => n.name === name);
  if (index < 0) throw new Error(`riser.glb has no node "${name}"`);
  const node = g.nodes[index];
  if (node.mesh === undefined) throw new Error(`node "${name}" has no mesh`);
  const acc = g.accessors[g.meshes[node.mesh].primitives[0].attributes.POSITION];
  if (!acc.min || !acc.max) throw new Error(`node "${name}" has no POSITION bounds`);
  let p: Vec3 = [(acc.min[0] + acc.max[0]) / 2, (acc.min[1] + acc.max[1]) / 2, (acc.min[2] + acc.max[2]) / 2];
  const parent = new Map<number, number>();
  g.nodes.forEach((n, i) => n.children?.forEach((c) => parent.set(c, i)));
  for (let i: number | undefined = index; i !== undefined; i = parent.get(i)) p = local(g.nodes[i], p);
  return p;
}

/** Top of a node's mesh in world y (metres), with the node's own transform (no parents above `name`'s parent). */
export function meshTop(g: Gltf, name: string): number {
  const node = g.nodes.find((n) => n.name === name);
  if (!node || node.mesh === undefined) throw new Error(`riser.glb has no mesh node "${name}"`);
  const acc = g.accessors[g.meshes[node.mesh].primitives[0].attributes.POSITION];
  return (node.translation?.[1] ?? 0) + (acc.max?.[1] ?? 0) * (node.scale?.[1] ?? 1);
}

/** Largest distance from the body axis (x = z = 0) of a mesh's bounds in its node's frame, in metres. The part
 *  meshes are lathed about the axis and carry no transform of their own, so this is the part's radius. */
export function radialExtent(g: Gltf, name: string): number {
  const node = g.nodes.find((n) => n.name === name);
  if (!node || node.mesh === undefined) throw new Error(`riser.glb has no mesh node "${name}"`);
  if (node.translation || node.rotation || node.scale) throw new Error(`node "${name}" is transformed; its bounds are not about the axis`);
  const acc = g.accessors[g.meshes[node.mesh].primitives[0].attributes.POSITION];
  if (!acc.min || !acc.max) throw new Error(`node "${name}" has no POSITION bounds`);
  return Math.max(-acc.min[0], acc.max[0], -acc.min[2], acc.max[2]);
}
