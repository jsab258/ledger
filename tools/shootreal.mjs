// shootreal.mjs dir outdir views clip... : films of recordings on the grey figure (the ruler, for looking at)
import fs from 'fs'; import { finish, NJ } from '../src/body.js'; import { film } from './film.mjs'; import { camera, job } from './shoot.mjs';
const [, , dir, out, views, ...clips] = process.argv; const jobs = [];
export function loadReal(dir, c) { const m = JSON.parse(fs.readFileSync(`${dir}/${c}.json`)), b = fs.readFileSync(`${dir}/${c}.bin`), A = new Float32Array(b.buffer, b.byteOffset, b.length / 4), F = []; for (let i = 0; i < m.frames; i++) F.push(A.slice(i * NJ * 7, (i + 1) * NJ * 7)); return { body: finish({ ...m, off: Float64Array.from(m.off) }), F, m }; }
if (process.argv[1] === new URL(import.meta.url).pathname) {
  for (const c of clips) { const r = loadReal(dir, c); for (const v of views.split('+')) { const F = r.F, dx = F.at(-1)[0] - F[0][0], dz = F.at(-1)[2] - F[0][2]; jobs.push(job(`${out}/${c}-${v}.mp4`, r.body, {}, F, camera(F, v, { yaw: Math.atan2(dx, dz) }))); } }
  await film(jobs);
}
