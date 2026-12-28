// Films: figures frame by frame at 60 a second, or a sheet of pictures. Library and command line.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright'); const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const aimed = async m => { if (m.view) return m; const { viewOf } = await import('../machine/view.js'); return { ...m, view: { yaw: viewOf(m).yaw } }; };
const MIME = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.bin': 'application/octet-stream' };
export async function studio() {
  const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(r => srv.listen(0, r)); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage(); p.on('pageerror', e => console.error('page:', e.message)); p.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall|Performance/.test(m.text())) console.error('page:', m.text()); });
  await p.goto(`http://localhost:${srv.address().port}/tools/film.html`); await p.waitForFunction('window.ready', null, { timeout: 30000 });
  const enc = a => a ? Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64') : null;
  const load = ({ T, bodies, things, view }, w, h, m = { T, bodies: bodies.map(({ off, girth, pose, fingers, eyes }) => ({ off, girth, pose, fingers, eyes })), things, view }) => p.evaluate(([s, w, h]) => { const f = b => { if (!b) return null; const x = atob(b), u = new Uint8Array(x.length); for (let i = 0; i < x.length; i++) u[i] = x.charCodeAt(i); return new Float32Array(u.buffer); }; s.bodies.forEach(b => { b.pose = f(b.pose); b.fingers = f(b.fingers); b.eyes = f(b.eyes); }); (s.things || []).forEach(t => t.path = f(t.path)); stage.size(w, h); stage.load(s); }, [{ ...m, bodies: m.bodies.map(b => ({ ...b, off: Array.from(b.off), pose: enc(Float32Array.from(b.pose)), fingers: b.fingers ? enc(Float32Array.from(b.fingers)) : null, eyes: b.eyes ? enc(Float32Array.from(b.eyes)) : null })), things: (m.things || []).map(t => ({ ...t, path: t.path ? enc(Float32Array.from(t.path)) : null })) }, w, h]);
  return {
    async film(m, out, { w = 640, h = 480, from = 0, to = m.T, crf = 24 } = {}) {
      m = await aimed(m); await load(m, w, h); fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
      const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '60', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-r', '60', out], { stdio: ['pipe', 'inherit', 'inherit'] });
      for (let t = from; t < to; t += 20) { const n = Math.min(20, to - t), S = await p.evaluate(([t, n]) => { const r = []; for (let i = 0; i < n; i++) { stage.draw(t + i); r.push(stage.r.domElement.toDataURL('image/jpeg', .93).slice(23)); } return r; }, [t, n]); for (const s of S) if (!ff.stdin.write(Buffer.from(s, 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
      ff.stdin.end(); await new Promise(r => ff.on('close', r));
    },
    async sheet(m, out, { n = 24, cols = 6, w = 320, h = 260, from = 0, to = m.T, label = '', every } = {}) {
      m = await aimed(m); await load(m, w, h); if (every) n = Math.floor((to - from - 1) / every) + 1;
      const s = await p.evaluate(([n, cols, w, h, from, to, label, every]) => { const c = document.createElement('canvas'), rows = Math.ceil(n / cols); c.width = cols * w; c.height = rows * h; const g = c.getContext('2d'); for (let i = 0; i < n; i++) { const t = every ? from + i * every : Math.round(from + (to - 1 - from) * i / Math.max(1, n - 1)); stage.draw(t); const x = (i % cols) * w, y = Math.floor(i / cols) * h; g.drawImage(stage.r.domElement, x, y); g.fillStyle = '#111'; g.font = '13px sans-serif'; g.fillText((t / 60).toFixed(2) + ' s' + (i ? '' : '  ' + label), x + 6, y + 15); g.strokeStyle = '#777'; g.strokeRect(x, y, w, h); } return c.toDataURL('image/jpeg', .88); }, [n, cols, w, h, from, to, label, every]);
      fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true }); fs.writeFileSync(out, Buffer.from(s.split(',')[1], 'base64'));
    },
    page: p, async close() { await b.close(); srv.close(); }
  };
}
export async function recordings() { const { openClips } = await import('../machine/clips.js'); const buf = fs.readFileSync(path.join(ROOT, 'data/clips.bin')); return openClips(JSON.parse(fs.readFileSync(path.join(ROOT, 'data/clips.json'))), buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength)); }
// a recording as a motion for the stage
export function asMotion(C, id) { const two = C.has(id + 'a'), B = two ? [C.get(id + 'a'), C.get(id + 'b')] : [C.get(id)]; return { T: Math.min(...B.map(b => b.T)), bodies: B.map(b => ({ off: b.off, pose: b.pose })), things: [], what: B[0].what }; }
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [, , what, ...ids] = process.argv, S = await studio(), C = await recordings(), dir = process.env.OUT || path.join(ROOT, 'films'); const o = Object.fromEntries((process.env.OPT || '').split(',').filter(Boolean).map(x => { const [k, v] = x.split('='); return [k, +v]; }));
  for (const id of ids) { const m = asMotion(C, id); const t = Date.now(); if (what === 'film') await S.film(m, `${dir}/${id}.mp4`, o); else await S.sheet(m, `${dir}/${id}.jpg`, { label: id + ' ' + m.what, ...o }); console.log(id, m.what, m.T, 'frames', Date.now() - t, 'ms'); }
  await S.close();
}
