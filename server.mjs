#!/usr/bin/env node
// Minimal static server for the built dist/ folder. Foreground, SIGTERM-safe.
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve, join, extname, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));
const DIST = resolve(process.env.SERVE_DIR || join(ROOT, 'dist'));
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.map': 'application/json', '.wasm': 'application/wasm',
  '.txt': 'text/plain; charset=utf-8', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg'
};

if (!existsSync(join(DIST, 'index.html'))) {
  console.error(`[server] Fatal: ${join(DIST, 'index.html')} not found. Run "npm run build" first.`);
  process.exit(1);
}

const started = Date.now();
const server = createServer((req, res) => {
  const t0 = process.hrtime.bigint();
  const method = req.method || 'GET';
  let status = 200;
  let urlPath = '/';
  try {
    const url = new URL(req.url || '/', 'http://localhost');
    urlPath = decodeURIComponent(url.pathname);
    if (method !== 'GET' && method !== 'HEAD') { status = 405; res.writeHead(405, { 'Content-Type': 'text/plain' }); res.end('Method Not Allowed'); return; }
    let rel = normalize(urlPath).replace(/^([/\\])+/, '');
    if (rel === '.' || rel === '') rel = 'index.html';
    let file = resolve(DIST, rel);
    if (file !== DIST && !file.startsWith(DIST + sep)) { status = 403; res.writeHead(403, { 'Content-Type': 'text/plain' }); res.end('Forbidden'); return; }
    if (!existsSync(file) || statSync(file).isDirectory()) {
      // SPA-style fallback for extension-less paths only
      if (!extname(rel)) file = join(DIST, 'index.html');
      else { status = 404; res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('Not found'); return; }
    }
    const stat = statSync(file);
    const ext = extname(file).toLowerCase();
    const headers = {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff'
    };
    res.writeHead(200, headers);
    if (method === 'HEAD') { res.end(); return; }
    res.end(readFileSync(file));
  } catch (err) {
    status = 500;
    try { res.writeHead(500, { 'Content-Type': 'text/plain' }); res.end('Internal error'); } catch {}
    console.error('[server] error', err && err.message);
  } finally {
    res.on('finish', () => {
      const ms = Number(process.hrtime.bigint() - t0) / 1e6;
      if (!/\.(woff2?|png|jpg|svg|ico)$/.test(urlPath)) console.log(`[server] ${method} ${urlPath} ${status} ${ms.toFixed(1)}ms`);
    });
  }
});

server.on('error', (err) => {
  console.error(`[server] listen error: ${err.code || ''} ${err.message}`);
  process.exit(1);
});
server.listen(PORT, HOST, () => {
  console.log(`[server] dist=${DIST}`);
  console.log(`[server] listening on http://${HOST}:${PORT} (ready in ${Date.now() - started}ms) — serving in foreground`);
});
const shutdown = (sig) => {
  console.log(`[server] ${sig} received, shutting down`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 1500).unref();
};
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
