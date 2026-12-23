// Local preview only. The site is static and needs no server of its own.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^[\\/]+/, '') || 'index.html';
  try {
    if (path.includes('..') || path.startsWith('.')) throw 0;
    const body = await readFile(join(import.meta.dirname, path));
    res.writeHead(200, { 'content-type': `${types[extname(path)] || 'application/octet-stream'}${extname(path) === '.jpg' ? '' : '; charset=utf-8'}`, 'cache-control': 'no-store' }).end(body);
  } catch { res.writeHead(404).end('Not found'); }
}).listen(process.env.PORT || 8140, '127.0.0.1');
