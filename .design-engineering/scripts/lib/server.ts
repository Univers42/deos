// Tiny static file server (fixtures, static exports, reference demos). Localhost only.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.webm': 'video/webm', '.ico': 'image/x-icon',
};

/** Compressible types: what any production host or CDN would brotli/gzip. Images, fonts and video already are. */
const TEXT = /^(text\/|application\/json|image\/svg)/;

export async function serveStatic(root: string, port = 0): Promise<{ url: string; close: () => Promise<void> }> {
  const base = path.resolve(root);
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url ?? '/').split('?')[0]);
    let file = path.resolve(base, '.' + urlPath);
    if (!file.startsWith(base)) { res.writeHead(403).end(); return; }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) {
      const notFound = path.join(base, '404.html'); // static exports ship their own 404 page
      if (fs.existsSync(notFound)) { res.writeHead(404, { 'content-type': TYPES['.html'] }); fs.createReadStream(notFound).pipe(res); return; }
      res.writeHead(404, { 'content-type': 'text/plain' }).end('not found'); return;
    }
    const type = TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream';
    const accept = String(req.headers['accept-encoding'] ?? '');
    const enc = !TEXT.test(type) ? null : /\bbr\b/.test(accept) ? 'br' : /\bgzip\b/.test(accept) ? 'gzip' : null;
    res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store', vary: 'Accept-Encoding', ...(enc ? { 'content-encoding': enc } : {}) });
    const body = fs.createReadStream(file);
    if (enc === 'br') body.pipe(zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } })).pipe(res);
    else if (enc === 'gzip') body.pipe(zlib.createGzip()).pipe(res);
    else body.pipe(res);
  });
  await new Promise<void>((r) => server.listen(port, '127.0.0.1', r));
  const addr = server.address() as { port: number };
  return { url: `http://127.0.0.1:${addr.port}/`, close: () => new Promise((r) => server.close(() => r())) };
}

export async function reachable(url: string, timeoutMs = 4000): Promise<boolean> {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs);
    const res = await fetch(url, { signal: ctrl.signal, redirect: 'manual' });
    clearTimeout(t);
    return res.status < 500;
  } catch { return false; }
}
