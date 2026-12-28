// film.mjs - draws films frame by frame. film(jobs): each job { out, w, h, fov, figs:[{body,build}], frames: Float32Array (6 camera numbers, then P and Q of each figure), boxes }
import http from 'http'; import fs from 'fs'; import path from 'path'; import { spawn } from 'child_process'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright'); const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
export async function film(jobs, { par = 3, fps = 60, crf = 20 } = {}) {
  const run = new Map(); const mime = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
  const srv = http.createServer((q, r) => {
    const u = q.url.split('?')[0], m = u.match(/^\/(job|bin|frame|end)\/(\d+)$/);
    if (!m) { const f = path.join(ROOT, u); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); return fs.createReadStream(f).pipe(r); }
    const id = +m[2], j = jobs[id];
    if (m[1] === 'job') { const c = { ...j, frames: undefined, figs: j.figs.map(f => ({ ...f, body: { ...f.body, off: Array.from(f.body.off) } })) }; r.writeHead(200, { 'content-type': 'application/json' }); return r.end(JSON.stringify(c)); }
    if (m[1] === 'bin') { r.writeHead(200); return r.end(Buffer.from(j.frames.buffer, j.frames.byteOffset, j.frames.byteLength)); }
    if (m[1] === 'frame') {
      if (!run.has(id)) { fs.mkdirSync(path.dirname(j.out), { recursive: true }); run.set(id, spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${j.w}x${j.h}`, '-r', String(j.fps || fps), '-i', '-', '-vf', 'vflip', '-c:v', 'libx264', '-threads', '1', '-preset', 'fast', '-crf', String(j.crf || crf), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', j.out], { stdio: ['pipe', 'inherit', 'inherit'] })); }
      const p = run.get(id), b = []; q.on('data', d => b.push(d)); q.on('end', () => { if (p.stdin.write(Buffer.concat(b))) r.end('ok'); else p.stdin.once('drain', () => r.end('ok')); }); return;
    }
    if (m[1] === 'end') { const p = run.get(id); p.on('close', () => { r.end('ok'); }); p.stdin.end(); }
  });
  await new Promise(k => srv.listen(0, k)); const port = srv.address().port;
  let next = 0; const work = async () => {
    const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
    while (next < jobs.length) { const id = next++, pg = await b.newPage(); pg.on('pageerror', e => console.log('page error', e.message)); pg.on('console', m => { if (m.type() === 'error') console.log('page:', m.text()); }); await pg.goto(`http://127.0.0.1:${port}/page/film.html`); await pg.waitForFunction('window.ready'); const t = Date.now(); const n = await pg.evaluate(i => window.film(i), id); if (process.env.LOUD) console.log(jobs[id].out, n, 'frames', ((Date.now() - t) / n).toFixed(0), 'ms each'); await pg.close(); }
    await b.close();
  };
  await Promise.all(Array.from({ length: Math.min(par, jobs.length) }, work)); srv.close();
}
