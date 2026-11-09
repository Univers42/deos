// The static server stands in for a production host: text is compressed like on any CDN, so Lighthouse
// measures transfer sizes a real deployment would have (uncompressed JS made mobile LCP look seconds slower).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { serveStatic } from '../lib/server.ts';

const fixtures = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'fixtures');
let srv: { url: string; close: () => Promise<void> };
before(async () => { srv = await serveStatic(fixtures); });
after(async () => { await srv.close(); });

const get = async (p: string, enc: string) => {
  const http = await import('node:http');
  return new Promise<{ status: number; headers: Record<string, unknown>; body: Buffer }>((resolve, reject) => {
    http.get(new URL(p, srv.url), { headers: { 'accept-encoding': enc } }, (res) => {
      const chunks: Buffer[] = [];
      res.on('data', (c) => chunks.push(c)).on('end', () => resolve({ status: res.statusCode ?? 0, headers: res.headers, body: Buffer.concat(chunks) }));
    }).on('error', reject);
  });
};

test('text is served brotli or gzip compressed when the client accepts it', async () => {
  const raw = fs.readFileSync(path.join(fixtures, 'good', 'index.html'));
  const br = await get('good/', 'gzip, deflate, br');
  assert.equal(br.headers['content-encoding'], 'br');
  assert.equal(br.headers.vary, 'Accept-Encoding');
  assert.deepEqual(zlib.brotliDecompressSync(br.body), raw);
  const gz = await get('good/', 'gzip');
  assert.equal(gz.headers['content-encoding'], 'gzip');
  assert.deepEqual(zlib.gunzipSync(gz.body), raw);
  const plain = await get('good/', 'identity');
  assert.equal(plain.headers['content-encoding'], undefined);
  assert.deepEqual(plain.body, raw);
});

test('already-compressed media is sent as is', async () => {
  const png = await get('scrolly/img/w800.png', 'gzip, br');
  assert.equal(png.headers['content-encoding'], undefined);
  assert.deepEqual(png.body, fs.readFileSync(path.join(fixtures, 'scrolly', 'img', 'w800.png')));
});
