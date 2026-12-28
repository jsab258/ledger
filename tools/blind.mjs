// blind.mjs realdir outdir keyfile seed clip:view:from:to ... : pairs of films for the blind test. outdir/01/A.mp4 and B.mp4, one is a recorded person, one the code
// on the same body, path and speed; which is which stands only in the key file, which the helpers never see. Same camera rule for both: it travels with the figure.
import fs from 'fs'; import path from 'path'; import { film } from './film.mjs'; import { camera, job } from './shoot.mjs'; import { loadReal } from './shootreal.mjs'; import { follow } from './pair.mjs'; import { someone } from './someone.mjs';
const [, , dir, out, key, seed, ...L] = process.argv; let q = +seed >>> 0; const rnd = () => { q = (q + 0x6D2B79F5) >>> 0; let t = q; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const list = JSON.parse(fs.readFileSync(new URL('../ref/LIST.json', import.meta.url))), jobs = [], K = [], W = +(process.env.W || 540), H = +(process.env.H || 720); for (let i = 0; i < 20; i++) rnd();
// real is A or B about as often: a coin for every pair, thrown again until neither side has more than six of ten
let FL; do FL = L.map(() => rnd() < 0.5); while (L.length > 3 && Math.abs(FL.filter(x => x).length - L.length / 2) > L.length * 0.1 + 0.01);
L.forEach((l, i) => {
  const [c, v, a, z] = l.split(':'), r = loadReal(dir, c), what = list.find(x => x.clip === c).what, s = 1 + Math.floor(rnd() * 1e6), R = follow(r, { seed: s, sheet: someone(s), gait: what.startsWith('run') ? undefined : 'walk', what }), A = Math.round((+a || 0) * 60), Z = z ? Math.min(Math.round(+z * 60), r.F.length) : r.F.length, n = String(i + 1).padStart(2, '0'), flip = FL[i];
  const X = R.path.X, Q = R.path.Z, dx = X[Z - 1] - X[A], dz = Q[Z - 1] - Q[A], bend = Math.abs(R.path.Y[Z - 1] - R.path.Y[A]) > 0.6, yaw = Math.hypot(dx, dz) > 0.8 && !bend ? Math.atan2(dx, dz) : R.path.Y[A]; fs.mkdirSync(`${out}/${n}`, { recursive: true });
  const cam = F => camera(F, v, { yaw, dist: 3.3 }); jobs.push(job(`${out}/${n}/${flip ? 'A' : 'B'}.mp4`, r.body, {}, r.F.slice(A, Z), cam(r.F).slice(A, Z), { w: W, h: H }), job(`${out}/${n}/${flip ? 'B' : 'A'}.mp4`, r.body, {}, R.F.slice(A, Z), cam(R.F).slice(A, Z), { w: W, h: H })); K.push({ pair: n, clip: c, view: v, from: A / 60, to: Z / 60, seed: s, real: flip ? 'A' : 'B' });
});
fs.mkdirSync(path.dirname(key), { recursive: true }); fs.writeFileSync(key, JSON.stringify(K, null, 1)); await film(jobs, { par: 4 });
