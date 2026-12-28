// shoot.mjs - films of the walker by himself, for looking at while working.
//   node tools/shoot.mjs out.mp4 view(back|side|front|q) seconds script...   script: t:vx,vz[,face]  (from second t on, that wish)
import { makeBody, NJ } from '../src/body.js'; import { Walker } from '../src/walker.js'; import { film } from './film.mjs'; import { GROUNDS } from './places.mjs';
export function perform(w, sec, script, dt = 1 / 60) { const F = []; const inp = { vx: 0, vz: 0 }; for (let i = 0; i < sec * 60; i++) { const t = i * dt; for (const s of script) if (t >= s.t) Object.assign(inp, s); w.step(dt, inp); const a = new Float32Array(NJ * 7); a.set(w.P, 0); a.set(w.Q, NJ * 3); F.push(a); } return F; }
/** camera that travels with him, smooth */
export function camera(F, view, o = {}) {
  const n = F.length, X = F.map(f => f[0]), Z = F.map(f => f[2]), Y = F.map(f => f[1]), g = (A, i, s) => { let a = 0, w = 0; for (let k = -3 * s; k <= 3 * s; k += 3) { const j = Math.max(0, Math.min(n - 1, i + k)); let v = A[j]; if (i + k < 0) v = A[0]; const e = Math.exp(-k * k / (2 * s * s)); a += v * e; w += e; } return a / w; };
  const D = o.dist || 3.2, H = o.high || 1.35, L = o.at || 0.98; let yaw = o.yaw; const out = [];
  for (let i = 0; i < n; i++) {
    const x = g(X, i, 24), z = g(Z, i, 24), y = o.flat === false ? g(Y, i, 24) - 0.95 : 0; let a = yaw ?? 0;
    if (yaw == null && o.follow) { const i0 = Math.max(0, i - 30), i1 = Math.min(n - 1, i + 30); const dx = g(X, i1, 24) - g(X, i0, 24), dz = g(Z, i1, 24) - g(Z, i0, 24); if (Math.hypot(dx, dz) > 0.15) out.a = Math.atan2(dx, dz); a = out.a ?? 0; }
    const off = { back: Math.PI, front: 0, side: Math.PI / 2, sideR: -Math.PI / 2, q: Math.PI * 0.78, fq: Math.PI * 0.2 }[view]; if (off == null) throw new Error('no such view: ' + view); const d = a + off;
    out.push([x + Math.sin(d) * D, y + H, z + Math.cos(d) * D, x, y + L, z]);
  }
  return out;
}
export function job(out, body, build, F, cam, o = {}) { const per = 6 + F[0].length, B = new Float32Array(per * F.length); F.forEach((f, i) => { B.set(cam[i], i * per); B.set(f, i * per + 6); }); return { out, w: o.w || 480, h: o.h || 640, fov: o.fov || 34, figs: [{ body, build }], frames: B, boxes: o.boxes, ...o }; }
if (process.argv[1] === new URL(import.meta.url).pathname) {
  const [, , out, view, sec, ...sc] = process.argv; const script = sc.map(s => { const [t, r] = s.split(':'), [vx, vz, face] = r.split(',').map(Number); return { t: +t, vx, vz, ...(face != null ? { face } : {}) }; });
  const G = GROUNDS[process.env.PLACE || 'flat'], b = makeBody({ height: 1.8 }), w = new Walker(b, {}, { seed: +(process.env.SEED || 3), ground: process.env.PLACE ? G.ground : undefined }), F = perform(w, +sec, script);
  await film(view.split('+').map(v => job(out.replace('.mp4', view.includes('+') ? '-' + v + '.mp4' : '.mp4'), b, {}, F, camera(F, v, { yaw: 0, flat: process.env.PLACE ? false : undefined, dist: +(process.env.DIST || 3.2) }), { boxes: G.boxes })), {});
}
