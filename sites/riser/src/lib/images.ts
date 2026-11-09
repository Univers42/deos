// Build-time view of the stills in public/img (written by `bin/deos images optimize`: <id>-<width>.<avif|webp>).
// Read from the folder, not images.json: each optimize call rewrites images.json with only its own input.
// A still that has not been rendered yet returns null, and the page leaves its slot empty rather than
// shipping a broken image.
import fs from 'node:fs';
import path from 'node:path';
import { sizeOf, type StillId } from '../content/assets.ts';

export type ImageSet = {
  id: StillId;
  width: number;
  height: number;
  avif: string;
  webp: string;
  /** Smallest WebP ≥ 1080 w (or the largest there is): the `src` for browsers without srcset support. */
  fallback: string;
};

const DIR = path.join(process.cwd(), 'public', 'img');

export function imageSet(id: StillId): ImageSet | null {
  let files: string[];
  try {
    files = fs.readdirSync(DIR);
  } catch {
    return null;
  }
  const re = new RegExp(`^${id}-(\\d+)\\.(avif|webp)$`);
  const variants = files
    .map((f) => f.match(re))
    .filter((m): m is RegExpMatchArray => m !== null)
    .map((m) => ({ file: m[0], width: Number(m[1]), format: m[2] }))
    .sort((a, b) => a.width - b.width);
  const avif = variants.filter((v) => v.format === 'avif');
  const webp = variants.filter((v) => v.format === 'webp');
  if (!avif.length || !webp.length) return null;
  const set = (list: typeof variants) => list.map((v) => `/img/${v.file} ${v.width}w`).join(', ');
  const fallback = webp.find((v) => v.width >= 1080) ?? webp[webp.length - 1];
  return { id, ...sizeOf(id), avif: set(avif), webp: set(webp), fallback: `/img/${fallback.file}` };
}

/** Every id must exist; the missing ones are listed in the build log. */
export function imageSets<T extends StillId>(ids: readonly T[]): Partial<Record<T, ImageSet>> {
  const out: Partial<Record<T, ImageSet>> = {};
  const missing: string[] = [];
  for (const id of ids) {
    const s = imageSet(id);
    if (s) out[id] = s;
    else missing.push(id);
  }
  if (missing.length) console.warn(`[riser] stills not rendered yet (slot left empty): ${missing.join(', ')}`);
  return out;
}
