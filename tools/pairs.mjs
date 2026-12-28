// pairs.mjs realdir outdir clip:view[:from:to][:seed] ... : for the eye: the recording above, the code below, same moments (contact sheet) and one film with both side by side
import fs from 'fs'; import { execFileSync } from 'child_process'; import { film } from './film.mjs'; import { camera, job } from './shoot.mjs'; import { loadReal } from './shootreal.mjs'; import { follow, pathOf } from './pair.mjs'; import { someone } from './someone.mjs';
const [, , dir, out, ...L] = process.argv, fps = +(process.env.FPS || 8), cols = +(process.env.COLS || 9), W = +(process.env.W || 360), H = +(process.env.H || 480); const list = JSON.parse(fs.readFileSync(new URL('../ref/LIST.json', import.meta.url))), jobs = [], T = [];
for (const l of L) {
  const [c, v, a, z, seed] = l.split(':'), r = loadReal(dir, c), what = list.find(x => x.clip === c).what, R = follow(r, { seed: +(seed || 7), gait: what.startsWith('run') ? undefined : 'walk', sheet: process.env.SHEET ? JSON.parse(process.env.SHEET) : someone(+(seed || 7)) });
  const p = R.path, C = p.X.length, dx = p.X[C - 1] - p.X[0], dz = p.Z[C - 1] - p.Z[0], yaw = Math.hypot(dx, dz) > 0.8 && !process.env.FOLLOW ? Math.atan2(dx, dz) : p.Y[0]; const cam = camera(r.F, v, process.env.FOLLOW ? { follow: 1, dist: 3.4 } : { yaw, dist: 3.4 }); const A = Math.round((+a || 0) * 60), Z = z ? Math.round(+z * 60) : r.F.length, n = `${c}-${v}`;
  jobs.push(job(`${out}/${n}-real.mp4`, r.body, {}, r.F.slice(A, Z), cam.slice(A, Z), { w: W, h: H }), job(`${out}/${n}-code.mp4`, r.body, {}, R.F.slice(A, Z), cam.slice(A, Z), { w: W, h: H })); T.push([n, (Z - A) / 60]);
}
await film(jobs, { par: 4 });
for (const [n, sec] of T) {
  const r = Math.min(Math.ceil(sec * fps / cols), 4); for (const k of ['real', 'code']) execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${out}/${n}-${k}.mp4`, '-vf', `fps=${fps},crop=iw*0.8:ih*0.98,scale=-2:250,tile=${cols}x${r}`, '-frames:v', '1', `${out}/${n}-${k}.png`]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${out}/${n}-real.png`, '-i', `${out}/${n}-code.png`, '-filter_complex', 'vstack', `${out}/${n}.png`]); console.log(`${out}/${n}.png`);
}
