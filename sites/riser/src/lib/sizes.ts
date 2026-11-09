// Part diameters for the parts list and the spare-parts table (build time only: node:fs).
// riser.model.json is the source; a manifest exported before riser.py measured them falls back to the same
// number measured on riser.glb (the lathed mesh's radius), so the page never prints a retyped value.
import type { PartSizes } from '../content/copy.ts';
import { radialExtent, readGltf } from './glb.ts';
import { M } from './model.ts';

const FIELDS: Record<keyof PartSizes, { key: string; mesh: string }> = {
  lid: { key: 'lid_diameter_mm', mesh: 'lid_shell' },
  seal: { key: 'seal_outer_diameter_mm', mesh: 'gasket' },
  plate: { key: 'filter_plate_diameter_mm', mesh: 'filter_plate' },
  flange: { key: 'basket_flange_diameter_mm', mesh: 'basket_shell' },
};

export function partSizes(file?: string): PartSizes & { source: Record<keyof PartSizes, 'manifest' | 'glb'> } {
  const manifest = M as unknown as Record<string, unknown>;
  let gltf: ReturnType<typeof readGltf> | undefined;
  const out = { source: {} } as PartSizes & { source: Record<keyof PartSizes, 'manifest' | 'glb'> };
  for (const [part, f] of Object.entries(FIELDS) as Array<[keyof PartSizes, (typeof FIELDS)[keyof PartSizes]]>) {
    const v = manifest[f.key];
    if (typeof v === 'number') {
      out[part] = v;
      out.source[part] = 'manifest';
    } else {
      gltf ??= readGltf(file);
      out[part] = Math.round(2 * radialExtent(gltf, f.mesh) * 10000) / 10; // m → mm, one decimal
      out.source[part] = 'glb';
    }
  }
  return out;
}
