// Asset pipeline: responsive image sets (sharp), video → frame sequences (ffmpeg), and deterministic
// headless rendering of procedural/WebGL scenes into frames (Playwright).
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import sharp from 'sharp';
import { launch } from './browser.ts';
import { readJson, writeJson } from './fsx.ts';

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
  // Merge into the folder's manifest: optimising one new still must not drop every other image from images.json
  // (a site's <Picture> looks every id up there). Ids optimised in this run replace their old entry.
  const file = path.join(outDir, 'images.json');
  writeJson(file, { ...readJson<typeof manifest>(file, {}), ...manifest });
  return manifest;
}

/** Encode a folder of PNG frames (Blender/Playwright output) into a web sequence + manifest. */
/** Encode a PNG sequence into desktop (+ mobile) WebP/AVIF sets. `mobileSrc`: separate portrait art for phones (same frame count). */
export async function encodeFrames(srcDir: string, outDir: string, o: { width: number; mobileWidth?: number; format: 'webp' | 'avif'; quality: number; every?: number; mobileSrc?: string }) {
  const list = (dir: string) => fs.readdirSync(dir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort();
  const frames = list(srcDir);
  if (!frames.length) throw new Error(`no frames in ${srcDir}`);
  const pick = frames.filter((_, i) => i % (o.every ?? 1) === 0);
  let mobilePick: string[] | null = null;
  if (o.mobileSrc) {
    const m = list(o.mobileSrc);
    if (m.length !== frames.length) throw new Error(`frame count differs: ${frames.length} in ${srcDir}, ${m.length} in ${o.mobileSrc}`);
    mobilePick = m.filter((_, i) => i % (o.every ?? 1) === 0);
  }
  const sets: Array<{ name: string; width: number; dir: string; files: string[] }> = [{ name: 'desktop', width: o.width, dir: srcDir, files: pick }];
  if (o.mobileWidth || mobilePick) sets.push({ name: 'mobile', width: o.mobileWidth ?? o.width, dir: o.mobileSrc ?? srcDir, files: mobilePick ?? pick });
  const manifest: any = { count: pick.length, format: o.format, sets: {} };
  for (const s of sets) {
    const dir = path.join(outDir, s.name);
    fs.mkdirSync(dir, { recursive: true });
    let bytes = 0, height = 0, width = 0;
    const files: string[] = [];
    for (let i = 0; i < s.files.length; i++) {
      const name = `f_${String(i).padStart(4, '0')}.${o.format}`;
      let p = sharp(path.join(s.dir, s.files[i])).resize({ width: s.width, withoutEnlargement: true });
      p = o.format === 'avif' ? p.avif({ quality: o.quality, effort: 4 }) : p.webp({ quality: o.quality });
      const info = await p.toFile(path.join(dir, name));
      bytes += info.size; height = info.height; width = info.width; files.push(`${s.name}/${name}`);
    }
    manifest.sets[s.name] = { width: width || s.width, height, bytes, files }; // the encoded size (withoutEnlargement may keep it smaller than requested)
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
export async function renderScene(url: string, outDir: string, o: { frames: number; width: number; height: number; transparent?: boolean; onFrame?: (i: number, ms: number) => void }) {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  let total = 0;
  try {
    const page = await browser.newPage({ viewport: { width: o.width, height: o.height }, deviceScaleFactor: 1 });
    const errors: string[] = [];
    const failed = () => { if (errors.length) throw new Error(`scene errors: ${errors.join(' | ')}`); };
    // A scene that throws before it is ready must fail now with its own message, not after the ready timeout.
    let onError: () => void = () => {};
    const errored = new Promise<void>((resolve) => { onError = resolve; });
    page.on('pageerror', (e) => { errors.push(e.message); onError(); });
    await page.goto(url, { waitUntil: 'load' });
    failed();
    await Promise.race([page.waitForFunction(() => (window as any).deosSceneReady === true, null, { timeout: 30_000 }), errored]);
    failed();
    for (let i = 0; i < o.frames; i++) {
      const t0 = Date.now();
      await page.evaluate(async ([i, n]) => { await (window as any).deosRenderFrame(i, n); }, [i, o.frames] as [number, number]);
      await page.screenshot({ path: path.join(outDir, `f_${String(i).padStart(4, '0')}.png`), omitBackground: !!o.transparent });
      failed(); // stop at the first broken frame instead of rendering the rest
      const ms = Date.now() - t0;
      total += ms;
      o.onFrame?.(i, ms);
    }
  } finally {
    await browser.close();
  }
  return { frames: o.frames, dir: outDir, msPerFrame: Math.round(total / Math.max(1, o.frames)) };
}

/**
 * Signature-asset variants side by side for the critic (asset first): every image or video in `dir`, labelled with
 * its file stem. Videos show a frame from the middle of the clip (ffmpeg); images with alpha sit on a checkerboard
 * so a cut-out reads as one.
 */
export async function variantsSheet(dir: string, out: string, o: { cell?: number; cols?: number } = {}) {
  const cell = o.cell ?? 420, gap = 14, labelH = 28;
  const files = fs.readdirSync(dir).filter((f) => /\.(png|jpe?g|webp|avif|mp4|webm|mov)$/i.test(f)).sort();
  const items: Array<{ id: string; file: string; kind: 'image' | 'video'; alpha: boolean; width: number; height: number }> = [];
  const thumbs: Buffer[] = [];
  const checker = (w: number, h: number) => {
    const s = 12, rects: string[] = [];
    for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) if (((x / s) + (y / s)) % 2 === 0) rects.push(`<rect x="${x}" y="${y}" width="${s}" height="${s}"/>`);
    return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#d9d9d9"/><g fill="#f2f2f2">${rects.join('')}</g></svg>`);
  };
  for (const f of files) {
    const abs = path.join(dir, f);
    const id = f.replace(/\.[^.]+$/, '');
    let src: Buffer;
    let kind: 'image' | 'video' = 'image';
    if (/\.(mp4|webm|mov)$/i.test(f)) {
      if (!hasBinary('ffmpeg') || !hasBinary('ffprobe')) continue;
      const dur = parseFloat(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', abs], { encoding: 'utf8' }).stdout) || 0;
      const r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-ss', String(Math.max(0, dur / 2)), '-i', abs, '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-'], { maxBuffer: 64 * 1024 * 1024 });
      if (r.status !== 0 || !r.stdout?.length) continue;
      src = r.stdout as Buffer;
      kind = 'video';
    } else src = fs.readFileSync(abs);
    const meta = await sharp(src).metadata();
    const alpha = !!meta.hasAlpha && (await sharp(src).stats()).channels[3]?.min < 255;
    const fitted = await sharp(src).resize({ width: cell, height: cell, fit: 'inside' }).png().toBuffer();
    const fm = await sharp(fitted).metadata();
    const base = alpha ? sharp(checker(fm.width ?? cell, fm.height ?? cell)).composite([{ input: fitted }]) : sharp(fitted);
    thumbs.push(await base.png().toBuffer());
    items.push({ id, file: f, kind, alpha, width: meta.width ?? 0, height: meta.height ?? 0 });
  }
  if (!items.length) throw new Error(`no image or video variants in ${dir}`);
  const cols = o.cols ?? Math.min(items.length, 3);
  const rows = Math.ceil(items.length / cols);
  const composites: sharp.OverlayOptions[] = [];
  for (let i = 0; i < items.length; i++) {
    const x = gap + (i % cols) * (cell + gap), y = gap + Math.floor(i / cols) * (cell + labelH + gap);
    const it = items[i];
    const label = `${it.id} · ${it.kind}${it.alpha ? ' · alpha' : ''} · ${it.width}×${it.height}`.replace(/[<&>]/g, '');
    composites.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${cell}" height="${labelH}"><text x="0" y="19" font-family="DejaVu Sans, sans-serif" font-size="15" fill="#e9e7e3">${label}</text></svg>`), left: x, top: y });
    composites.push({ input: thumbs[i], left: x, top: y + labelH });
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await sharp({ create: { width: cols * (cell + gap) + gap, height: rows * (cell + labelH + gap) + gap, channels: 3, background: '#161616' } })
    .composite(composites).jpeg({ quality: 85 }).toFile(out);
  return { out, items };
}
