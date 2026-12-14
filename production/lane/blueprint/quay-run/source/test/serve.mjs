import http from 'http'; import fs from 'fs'; import path from 'path';
export function serve(dir, port = 0) {
  return new Promise((res) => { const s = http.createServer((req, rsp) => { const p = path.join(dir, req.url === '/' ? 'index.html' : decodeURIComponent(req.url.split('?')[0])); fs.readFile(p, (e, d) => { if (e) { rsp.writeHead(404); rsp.end(); return; } rsp.writeHead(200, { 'content-type': p.endsWith('.html') ? 'text/html' : p.endsWith('.js') ? 'text/javascript' : p.endsWith('.json') ? 'application/json' : /\.(csv|md)$/.test(p) ? 'text/plain' : 'application/octet-stream' }); rsp.end(d); }); }); s.listen(port, '127.0.0.1', () => res({ server: s, url: 'http://127.0.0.1:' + s.address().port + '/' })); });
}
