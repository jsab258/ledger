import { makeBody, NJ } from '../src/body.js'; import { Walker } from '../src/walker.js'; import { PEOPLE } from '../src/people.js'; import { film } from './film.mjs'; import { camera, job } from './shoot.mjs';
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)); const p = PEOPLE.frank, b = makeBody(p.body), w = new Walker(b, p.sheet, { seed: 3 }); let yaw = 0, yv = 0; const F = [], L = []; const dt = 1 / 60, inp = { vx: 0, vz: 0, face: null, look: null };
for (let i = 0; i < 60 * 8; i++) { const t = i * dt; let x = 0, y = 0, v = 0; if (t > 0.5 && t < 1.5) { y = 1; v = 5.5; } if (t >= 1.5 && t < 4.5) { x = 1; v = 5.5; } if (t >= 4.5 && t < 6) { x = -1; v = 5.5; } if (t >= 6) { x = 1; v = 5.5; }
  const s = Math.sin(yaw), c = Math.cos(yaw); inp.vx = v * (y * s - x * c); inp.vz = v * (y * c + x * s); w.step(dt, inp); const u = Math.hypot(w.ux, w.uz), go = u > 0.4; { const d = wrap(Math.atan2(w.ux, w.uz) - yaw), q = go ? d * 0.9 * Math.max(0, Math.cos(d * 0.55)) : 0; yv += (q - yv) * (1 - Math.exp(-dt * 4)); yaw += yv * dt; }
  const a = new Float32Array(NJ * 7); a.set(w.P, 0); a.set(w.Q, NJ * 3); F.push(a); L.push([t, u, wrap(Math.atan2(w.ux, w.uz) - w.th) * 57.3, yaw * 57.3]); }
for (let i = 0; i < L.length; i += 20) console.log(L[i].map(v => v.toFixed(1)).join(' '));
const cam = F.map((f, i) => [f[0] - Math.sin(L[i][3] / 57.3) * 3.6, 1.5, f[2] - Math.cos(L[i][3] / 57.3) * 3.6, f[0], 1, f[2]]);
await film([job('s/sideback.mp4', b, {}, F, cam)]);
