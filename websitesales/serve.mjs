// Local preview server.
//   node serve.mjs work 8766 spa   prerender mode: unknown paths get shell.html; POST /__save stores a capture
//   node serve.mjs dist 8766       preview the built site (/x -> x.html, unknown -> 404.html)
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';

const ROOT = dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const dir = join(ROOT, process.argv[2] || 'dist');
const port = Number(process.argv[3] || 8766);
const spa = process.argv[4] === 'spa';
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json' };

createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (req.method === 'POST' && url.pathname === '/__save') {
    let body = '';
    req.on('data', (c) => { body += c; });
    req.on('end', () => {
      const data = JSON.parse(body);
      const name = (data.key || 'index').replace(/[^a-z0-9_-]+/gi, '__');
      mkdirSync(join(dir, 'captured'), { recursive: true });
      writeFileSync(join(dir, 'captured', name + '.json'), body);
      res.end('ok');
    });
    return;
  }
  const p = decodeURIComponent(url.pathname);
  const tries = [join(dir, p), join(dir, p + '.html'), join(dir, p, 'index.html')];
  let file = tries.find((f) => existsSync(f) && statSync(f).isFile());
  let status = 200;
  if (!file) {
    if (spa) file = join(dir, 'shell.html');
    else { file = join(dir, '404.html'); status = 404; }
  }
  if (!existsSync(file)) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(status, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  res.end(readFileSync(file));
}).listen(port, () => console.log(`serving ${dir} on http://localhost:${port}${spa ? ' (spa)' : ''}`));
