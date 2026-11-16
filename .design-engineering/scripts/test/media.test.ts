import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { encodeFrames, optimizeImages } from '../lib/media.ts';

const frames = async (dir: string, w: number, h: number, n = 3) => {
  fs.mkdirSync(dir, { recursive: true });
  for (let i = 0; i < n; i++) await sharp({ create: { width: w, height: h, channels: 3, background: { r: 40 * i, g: 90, b: 120 } } }).png().toFile(path.join(dir, `f_${String(i).padStart(4, '0')}.png`));
};

test('frames encode: the mobile set can come from separate portrait art (not a crop of the landscape film)', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'deos-frames-'));
  await frames(path.join(tmp, 'wide'), 64, 36);
  await frames(path.join(tmp, 'tall'), 36, 64);
  const m = await encodeFrames(path.join(tmp, 'wide'), path.join(tmp, 'out'), { width: 64, mobileWidth: 36, format: 'webp', quality: 70, mobileSrc: path.join(tmp, 'tall') });
  assert.equal(m.count, 3);
  assert.equal(m.sets.desktop.height, 36);
  assert.equal(m.sets.mobile.width, 36);
  assert.equal(m.sets.mobile.height, 64, 'mobile frames are the portrait renders');
  await frames(path.join(tmp, 'short'), 36, 64, 2);
  await assert.rejects(encodeFrames(path.join(tmp, 'wide'), path.join(tmp, 'out2'), { width: 64, mobileWidth: 36, format: 'webp', quality: 70, mobileSrc: path.join(tmp, 'short') }), /frame count/);
});

test('images optimize merges into an existing images.json instead of replacing it', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'deos-images-'));
  const still = async (name: string) => sharp({ create: { width: 120, height: 80, channels: 3, background: { r: 200, g: 180, b: 150 } } }).png().toFile(path.join(tmp, 'in', name));
  fs.mkdirSync(path.join(tmp, 'in'), { recursive: true });
  await still('a.png');
  await optimizeImages(path.join(tmp, 'in', 'a.png'), path.join(tmp, 'out'), [100], ['webp']);
  await still('b.png');
  await optimizeImages(path.join(tmp, 'in', 'b.png'), path.join(tmp, 'out'), [100], ['webp']);
  const m = JSON.parse(fs.readFileSync(path.join(tmp, 'out', 'images.json'), 'utf8'));
  assert.deepEqual(Object.keys(m).sort(), ['a', 'b'], 'the second run keeps the first run\'s image');
});

// frames render: a scene that throws before it sets deosSceneReady used to wait out the 30 s ready timeout and then
// report "Timeout 30000ms exceeded", hiding the real error. It must fail fast with the page error, and a good render
// must report its cost per frame (the number a recipe's perf_budget needs).
test('frames render fails fast with the scene error, and reports ms per frame', { timeout: 60_000 }, async () => {
  const { renderScene } = await import('../lib/media.ts');
  const { serveStatic } = await import('../lib/server.ts');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'deos-render-'));
  fs.writeFileSync(path.join(tmp, 'bad.html'), '<!doctype html><script>throw new Error("scene boom")</script>');
  fs.writeFileSync(path.join(tmp, 'good.html'), '<!doctype html><body style="margin:0;background:#123"><script>window.deosRenderFrame = (i) => { document.body.style.background = i ? "#456" : "#123"; }; window.deosSceneReady = true;</script>');
  const srv = await serveStatic(tmp);
  try {
    const t0 = Date.now();
    await assert.rejects(renderScene(srv.url + 'bad.html', path.join(tmp, 'bad'), { frames: 2, width: 64, height: 36 }), /scene boom/);
    assert.ok(Date.now() - t0 < 20_000, `took ${Date.now() - t0} ms to report a scene error`);
    const r = await renderScene(srv.url + 'good.html', path.join(tmp, 'good'), { frames: 2, width: 64, height: 36 });
    assert.equal(fs.readdirSync(path.join(tmp, 'good')).length, 2);
    assert.ok(typeof r.msPerFrame === 'number' && r.msPerFrame >= 0, 'msPerFrame reported');
  } finally {
    await srv.close();
  }
});

test('media sheet: every variant side by side and labelled; a video variant shows a mid-clip frame; alpha on a checker', async () => {
  const { variantsSheet } = await import('../lib/media.ts');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'deos-variants-'));
  const dir = path.join(tmp, 'variants');
  fs.mkdirSync(dir, { recursive: true });
  await sharp({ create: { width: 160, height: 90, channels: 3, background: '#335' } }).png().toFile(path.join(dir, 'a.png'));
  await sharp({ create: { width: 90, height: 160, channels: 3, background: '#533' } }).jpeg().toFile(path.join(dir, 'b.jpg'));
  await sharp({ create: { width: 120, height: 120, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).png().toFile(path.join(dir, 'c-cutout.png'));
  const { spawnSync } = await import('node:child_process');
  const ff = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-f', 'lavfi', '-i', 'color=c=0x228844:s=160x90:d=2', '-c:v', 'libvpx-vp9', '-y', path.join(dir, 'd-loop.webm')]);
  const r = await variantsSheet(dir, path.join(tmp, 'sheet.jpg'));
  assert.deepEqual(r.items.map((i) => i.id), ff.status === 0 ? ['a', 'b', 'c-cutout', 'd-loop'] : ['a', 'b', 'c-cutout']);
  assert.ok(fs.existsSync(path.join(tmp, 'sheet.jpg')));
  assert.equal(r.items.find((i) => i.id === 'c-cutout')!.alpha, true);
  if (ff.status === 0) assert.equal(r.items.find((i) => i.id === 'd-loop')!.kind, 'video');
  const meta = await sharp(path.join(tmp, 'sheet.jpg')).metadata();
  assert.ok((meta.width ?? 0) > 300);
});
