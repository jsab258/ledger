// Which wheels lock under the full-brake runs (D2), dry and wet:  node test/locks.mjs [key=value ...]
import { mkRig } from './drives.mjs';
import { runAll } from '../src/drives.js';
const over = {}; for (const a of process.argv.slice(2)) { const [k, v] = a.split('='); over[k] = Number(v); }
const rig = mkRig(over), car = rig.car, log = [];
const rd = rig.read.bind(rig); rig.read = (s) => { rd(s); log.push([car.brk, s.speed, car.wheels.map((w) => w.omega * car.p.tyreRadius)]); return s; };
const S = runAll(rig, ['D2']); let base = 0;
for (const n of S.order) { const T = S.runs[n]; let f = 0, r = 0, m = 0, yaw = 0;
  for (let i = 0; i < T.n; i++) { const [b, v, w] = log[base + i]; if (b > 0.5 && v > 2) { m++; if (w[0] < 0.1 * v) f++; if (w[2] < 0.1 * v || w[3] < 0.1 * v) r++; } yaw = Math.max(yaw, Math.abs(T.c.heading[i])); }
  console.log(n.padEnd(10), 'front locked', (100 * f / m).toFixed(0).padStart(3) + '%', ' a rear locked', (100 * r / m).toFixed(0).padStart(3) + '%', ' max heading', (yaw * 57.3).toFixed(3), 'deg'); base += T.n; }
