import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const exists = (p: string) => fs.existsSync(p);

export function readJson<T = any>(p: string, fallback?: T): T {
  if (!fs.existsSync(p)) {
    if (fallback !== undefined) return fallback;
    throw new Error(`missing file: ${p}`);
  }
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8')) as T;
  } catch (e) {
    throw new Error(`invalid JSON in ${p}: ${(e as Error).message}`);
  }
}

/** Atomic JSON write (write temp + rename) so a crashed run never leaves half a file. */
export function writeJson(p: string, data: unknown): void {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  const tmp = `${p}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n');
  fs.renameSync(tmp, p);
}

export function writeText(p: string, text: string): void {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, text);
}

export function sha256File(p: string): string | null {
  if (!fs.existsSync(p)) return null;
  return crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
}

export function mtimeMs(p: string): number {
  try { return fs.statSync(p).mtimeMs; } catch { return 0; }
}

/** Newest mtime of any file under dir, skipping the given directory names. */
export function newestMtime(dir: string, skipDirs: string[] = []): { file: string | null; mtimeMs: number } {
  let best = { file: null as string | null, mtimeMs: 0 };
  if (!fs.existsSync(dir)) return best;
  const stack = [dir];
  while (stack.length) {
    const d = stack.pop()!;
    for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
      if (ent.name.startsWith('.') && ent.name !== '.env') { if (ent.isDirectory()) continue; }
      const p = path.join(d, ent.name);
      if (ent.isDirectory()) { if (!skipDirs.includes(ent.name)) stack.push(p); continue; }
      const m = mtimeMs(p);
      if (m > best.mtimeMs) best = { file: p, mtimeMs: m };
    }
  }
  return best;
}

export function listFiles(dir: string, filter: (name: string) => boolean = () => true): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(filter).map((f) => path.join(dir, f));
}

export const timestampId = (d = new Date()) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z').replace('T', '-');
