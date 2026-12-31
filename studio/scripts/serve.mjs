import http from 'node:http';
import { resolve, extname, sep } from 'node:path';
import { readFile, stat } from 'node:fs/promises';

const root = resolve('dist');
const port = Number(process.env.PORT || 4173);
const types = {
  '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript',
  '.webp':'image/webp', '.svg':'image/svg+xml', '.jpg':'image/jpeg', '.png':'image/png',
  '.woff2':'font/woff2', '.txt':'text/plain', '.xml':'application/xml'
};
const prefix = process.env.BASE_PATH || '/';
if (!prefix.startsWith('/') || !prefix.endsWith('/')) throw new Error('Use a base path with leading and trailing slashes');
http.createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, 'http://localhost');
    if (!pathname.startsWith(prefix)) throw Error();
    let file = resolve(root, decodeURIComponent(pathname.slice(prefix.length)));
    if (!file.startsWith(root+sep) && file !== root) throw Error();
    if ((await stat(file)).isDirectory()) {
      if (!pathname.endsWith('/')) return res.writeHead(301, {Location:pathname+'/'}).end();
      file = resolve(file,'index.html');
    }
    const data = await readFile(file);
    res.writeHead(200, {'Content-Type':types[extname(file)] || 'application/octet-stream', 'Cache-Control':'no-cache'});
    res.end(data);
  } catch {
    res.writeHead(404).end('Page not found');
  }
}).listen(port, '127.0.0.1', () => console.log(`Local preview at http://127.0.0.1:${port}${prefix}`));
