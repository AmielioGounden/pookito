import http from 'node:http';
import { readFile } from 'node:fs/promises';
const html = new URL('./index.html', import.meta.url);
const port = Number(process.env.PORT || 4173);
const server = http.createServer(async (req, res) => {
  if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405); res.end(); return; }
  const path = new URL(req.url, 'http://localhost').pathname;
  if (!['/','/index.html'].includes(path)) { res.writeHead(404); res.end('Not found'); return; }
  try {
    const body = await readFile(html);
    res.writeHead(200, {'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch { res.writeHead(500); res.end('Could not read index.html'); }
});
server.listen(port,'127.0.0.1',()=>console.log(`Your flowers are blooming at http://localhost:${port}`));
