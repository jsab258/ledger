// Prints a slice of one run's telemetry for study:  node test/trace.mjs D6 recover 0.1 [key=value ...]
import { mkRig } from './drives.mjs';
import { runAll } from '../src/drives.js';
import { MPH, RAD } from '../src/util.js';
const [id, phase, every, ...rest] = process.argv.slice(2); const over = {}; for (const a of rest) { const [k, v] = a.split('='); over[k] = Number(v); }
const rig = mkRig(over), car = rig.car;
// record extra internal values alongside
const extra = []; const rd = rig.read.bind(rig); rig.read = (s) => { rd(s); extra.push([s.slip * RAD, car.gearSel, car.rpm, car.wheels.map((w) => w.omega * car.p.tyreRadius).map((v) => v.toFixed(1)).join('/'), car.wheels.map((w) => (w.Fz / 1000).toFixed(1)).join('/')]); return s; };
const S = runAll(rig, [id.split('-')[0]]); const T = S.runs[id] || S.runs[S.order[0]], c = T.c;
let k0 = phase && phase !== 'all' ? T.firstOf(phase) : 0; if (k0 < 0) k0 = 0; const st = Math.round((Number(every) || 0.1) * 120);
const base = extra.length - T.n;   // rows of earlier runs come first
console.log('run', T.name, 'rows', T.n, 'from row', k0, 't', c.t[k0]);
console.log('   t     x       y      hdg°   mph   yaw°/s  slip°  latg  longg  roll  pitch  steer  thr  brk hb phase   gear rpm  wheel speeds (m/s)   loads kN');
for (let i = Math.max(0, k0 - st * 3); i < T.n; i += st) { const e = extra[base + i] || extra[i];
  console.log(c.t[i].toFixed(2).padStart(6), c.x[i].toFixed(2).padStart(7), c.y[i].toFixed(2).padStart(8), (c.heading[i] * RAD).toFixed(1).padStart(7), (c.speed[i] * MPH).toFixed(1).padStart(5), (c.yaw_rate[i] * RAD).toFixed(1).padStart(7), e[0].toFixed(1).padStart(6), c.lat_g[i].toFixed(2).padStart(5), c.long_g[i].toFixed(2).padStart(6), c.roll_deg[i].toFixed(1).padStart(5), c.pitch_deg[i].toFixed(1).padStart(5), c.steer[i].toFixed(3).padStart(7), c.throttle[i].toFixed(2).padStart(5), c.brake[i].toFixed(1).padStart(4), c.handbrake[i], T.phaseAt(i).padEnd(8), e[1], e[2].toFixed(0).padStart(5), e[3], e[4]); }
