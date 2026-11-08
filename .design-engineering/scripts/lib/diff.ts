// Pixel diffs between two runs: same viewport, same file name. Flags collateral change outside a target section.
import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

export type DiffRow = { file: string; changedPct: number | null; note: string; diff?: string };

function crop(png: PNG, w: number, h: number): PNG {
  if (png.width === w && png.height === h) return png;
  const out = new PNG({ width: w, height: h });
  PNG.bitblt(png, out, 0, 0, w, h, 0, 0);
  return out;
}

export function diffRuns(dirA: string, dirB: string, outDir: string, opts: { threshold?: number; target?: string } = {}): { rows: DiffRow[]; collateral: DiffRow[] } {
  const rows: DiffRow[] = [];
  const walk = (d: string, base = ''): string[] => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (e.name === 'motion' ? [] : walk(path.join(d, e.name), path.join(base, e.name))) : e.name.endsWith('.png') && !e.name.startsWith('contact') ? [path.join(base, e.name)] : []) : [];
  const files = walk(dirA).filter((f) => !f.startsWith('diff'));
  for (const f of files) {
    const b = path.join(dirB, f);
    if (!fs.existsSync(b)) { rows.push({ file: f, changedPct: null, note: 'missing in second run' }); continue; }
    const A = PNG.sync.read(fs.readFileSync(path.join(dirA, f)));
    const B = PNG.sync.read(fs.readFileSync(b));
    const w = Math.min(A.width, B.width), h = Math.min(A.height, B.height);
    const out = new PNG({ width: w, height: h });
    const n = pixelmatch(crop(A, w, h).data, crop(B, w, h).data, out.data, w, h, { threshold: opts.threshold ?? 0.1, alpha: 0.35 });
    const pct = Math.round((n / (w * h)) * 10000) / 100;
    const sizeNote = A.width !== B.width || A.height !== B.height ? `size ${A.width}×${A.height} → ${B.width}×${B.height}` : '';
    let diffFile: string | undefined;
    if (n > 0) { diffFile = path.join(outDir, f.replace(/\.png$/, '.diff.png')); fs.mkdirSync(path.dirname(diffFile), { recursive: true }); fs.writeFileSync(diffFile, PNG.sync.write(out)); }
    rows.push({ file: f, changedPct: pct, note: sizeNote, diff: diffFile });
  }
  const collateral = opts.target ? rows.filter((r) => r.file.includes(`${path.sep}sections${path.sep}`) && !r.file.includes(opts.target!) && (r.changedPct ?? 0) > 0.5) : [];
  return { rows, collateral };
}
