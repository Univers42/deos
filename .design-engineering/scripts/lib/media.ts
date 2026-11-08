// Asset pipeline: responsive image sets (sharp), video → frame sequences (ffmpeg), and deterministic
// headless rendering of procedural/WebGL scenes into frames (Playwright).
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import sharp from 'sharp';
import { launch } from './browser.ts';
import { writeJson } from './fsx.ts';

export const hasBinary = (bin: string) => spawnSync('sh', ['-c', `command -v ${bin}`], { encoding: 'utf8' }).status === 0;

export async function optimizeImages(input: string, outDir: string, widths: number[], formats: Array<'avif' | 'webp' | 'jpeg'>, quality = 72) {
  const files = fs.statSync(input).isDirectory() ? fs.readdirSync(input).filter((f) => /\.(png|jpe?g|webp|tiff?|avif)$/i.test(f)).map((f) => path.join(input, f)) : [input];
  fs.mkdirSync(outDir, { recursive: true });
  const manifest: Record<string, { width: number; height: number; variants: Array<{ file: string; width: number; format: string; bytes: number }> }> = {};
  for (const f of files) {
    const meta = await sharp(f).metadata();
    const base = path.basename(f).replace(/\.[^.]+$/, '');
    const variants: Array<{ file: string; width: number; format: string; bytes: number }> = [];
    for (const w of widths.filter((w) => w <= (meta.width ?? w))) {
      for (const fmt of formats) {
        const out = path.join(outDir, `${base}-${w}.${fmt === 'jpeg' ? 'jpg' : fmt}`);
        let p = sharp(f).resize({ width: w, withoutEnlargement: true });
        p = fmt === 'avif' ? p.avif({ quality: Math.max(30, quality - 22), effort: 4 }) : fmt === 'webp' ? p.webp({ quality }) : p.jpeg({ quality, mozjpeg: true });
        await p.toFile(out);
        variants.push({ file: path.basename(out), width: w, format: fmt, bytes: fs.statSync(out).size });
      }
    }
    manifest[base] = { width: meta.width ?? 0, height: meta.height ?? 0, variants };
  }
  writeJson(path.join(outDir, 'images.json'), manifest);
  return manifest;
}

/** Encode a folder of PNG frames (Blender/Playwright output) into a web sequence + manifest. */
export async function encodeFrames(srcDir: string, outDir: string, o: { width: number; mobileWidth?: number; format: 'webp' | 'avif'; quality: number; every?: number }) {
  const frames = fs.readdirSync(srcDir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort();
  if (!frames.length) throw new Error(`no frames in ${srcDir}`);
  const pick = frames.filter((_, i) => i % (o.every ?? 1) === 0);
  const sets: Array<{ name: string; width: number }> = [{ name: 'desktop', width: o.width }];
  if (o.mobileWidth) sets.push({ name: 'mobile', width: o.mobileWidth });
  const manifest: any = { count: pick.length, format: o.format, sets: {} };
  for (const s of sets) {
    const dir = path.join(outDir, s.name);
    fs.mkdirSync(dir, { recursive: true });
    let bytes = 0, height = 0;
    const files: string[] = [];
    for (let i = 0; i < pick.length; i++) {
      const name = `f_${String(i).padStart(4, '0')}.${o.format}`;
      let p = sharp(path.join(srcDir, pick[i])).resize({ width: s.width, withoutEnlargement: true });
      p = o.format === 'avif' ? p.avif({ quality: o.quality, effort: 4 }) : p.webp({ quality: o.quality });
      const info = await p.toFile(path.join(dir, name));
      bytes += info.size; height = info.height; files.push(`${s.name}/${name}`);
    }
    manifest.sets[s.name] = { width: s.width, height, bytes, files };
  }
  writeJson(path.join(outDir, 'manifest.json'), manifest);
  return manifest;
}

/** ffmpeg: video → PNG frames in a temp dir, then encodeFrames. */
export async function extractVideo(video: string, outDir: string, o: { fps: number; width: number; mobileWidth?: number; format: 'webp' | 'avif'; quality: number }) {
  if (!hasBinary('ffmpeg')) throw new Error('ffmpeg is not installed (see `deos doctor`)');
  const tmp = fs.mkdtempSync(path.join(outDir + '-tmp-'));
  const r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', video, '-vf', `fps=${o.fps},scale=${o.width}:-2:flags=lanczos`, path.join(tmp, 'f_%04d.png')], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`ffmpeg failed: ${r.stderr}`);
  try { return await encodeFrames(tmp, outDir, o); } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}

/**
 * Render frames from an HTML scene that exposes `window.deosRenderFrame(i, n)` and sets `window.deosSceneReady = true`.
 * Deterministic: frames are driven by index, not wall-clock time.
 */
export async function renderScene(url: string, outDir: string, o: { frames: number; width: number; height: number; transparent?: boolean }) {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  try {
    const page = await browser.newPage({ viewport: { width: o.width, height: o.height }, deviceScaleFactor: 1 });
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForFunction(() => (window as any).deosSceneReady === true, null, { timeout: 30_000 });
    for (let i = 0; i < o.frames; i++) {
      await page.evaluate(async ([i, n]) => { await (window as any).deosRenderFrame(i, n); }, [i, o.frames] as [number, number]);
      await page.screenshot({ path: path.join(outDir, `f_${String(i).padStart(4, '0')}.png`), omitBackground: !!o.transparent });
    }
    if (errors.length) throw new Error(`scene errors: ${errors.join(' | ')}`);
  } finally {
    await browser.close();
  }
  return { frames: o.frames, dir: outDir };
}
