// Tuning search: nudges car settings to bring every targeted number of a set toward the middle of its band,
// while the character checks (test/character.mjs) hold.
//   node test/opt.mjs <iterations> <seed> [set] [base=k:v,k:v] [only=k1,k2]
// A helper for whoever tunes the car, not part of the page. A penalty keeps settings near where they started,
// so the search does not wander to odd values where a plain one will do.
import { mkRig } from './drives.mjs';
import { runAll } from '../src/drives.js';
import { FIRST_TARGETS, DEFAULT_SET } from '../src/targets.js';
import { defaultParams } from '../src/params.js';
import { rng } from '../src/util.js';
import { character, characterFaults } from './character.mjs';
const N = Number(process.argv[2] || 200), rand = rng(Number(process.argv[3] || 1)), base = {}; let set = DEFAULT_SET, only = null;
for (const a of process.argv.slice(4)) { if (a.startsWith('base=')) { for (const kv of a.slice(5).split(',')) { const [k, v] = kv.split(':'); base[k] = Number(v); } } else if (a.startsWith('only=')) only = a.slice(5).split(','); else set = a; }
// what may move, and how far
const RANGE = {
  engineScale: [1.2, 1.7], cdA: [0.6, 0.85], muLat: [0.92, 1.15], muLong: [1.0, 1.45], shapeC: [1.1, 1.35], loadSens: [0.04, 0.3], wetGrip: [0.62, 0.85], wetShapeC: [1.2, 1.6],
  peakSlipAngle: [6, 10], relaxLat: [0.2, 0.6], maxSteer: [37, 41], steerSpeed: [6, 14], steerReturn: [3.5, 9], steerRateMax: [4, 10], inertiaYaw: [700, 1300],
  springF: [11000, 19000], springR: [9000, 17000], arbF: [500, 6000], arbR: [500, 8000], cgHeight: [0.4, 0.52], brakeTorque: [3000, 5200], brakeBias: [68, 88],
  handbrakeGrip: [0.2, 1], handbrakeDrag: [0.4, 1], handbrakeTorque: [1500, 4000], handbrakeLag: [0, 0.12], absSlip: [0.35, 1.6], absBand: [0.2, 1.2], absAngle: [6, 30],
};
const KEYS = (only || Object.keys(RANGE)).filter((k) => RANGE[k]), T = FIRST_TARGETS[set], D = defaultParams();
const start = {}; for (const k of KEYS) start[k] = k in base ? base[k] : D[k];
const fixed = Object.fromEntries(Object.entries(base).filter(([k]) => !KEYS.includes(k)));
function cost(x) {
  const over = { ...fixed, ...x }, m = runAll(mkRig(over)).metrics(); let c = 0; const out = [];
  for (const k in T) { const v = m[k]; if (v == null) { c += 50; out.push(k); continue; } const u = (Math.abs(v) - T[k][0]) / (T[k][1] - T[k][0]);
    if (u < 0 || u > 1) { c += 10 + 40 * (u < 0 ? -u : u - 1); out.push(k.replace(/^M\d+\./, '')); } else if (u < 0.25) c += 60 * (0.25 - u) ** 2; else if (u > 0.75) c += 60 * (u - 0.75) ** 2; }
  const ch = character(over), faults = characterFaults(ch); c += 12 * faults.length;
  let reg = 0; for (const k of KEYS) reg += ((x[k] - start[k]) / (RANGE[k][1] - RANGE[k][0])) ** 2;
  return { c: c + 0.25 * reg, raw: c, m, out, faults };
}
const gauss = () => { let s = 0; for (let i = 0; i < 6; i++) s += rand(); return (s - 3) / 0.707; };
let best = cost(start), bx = { ...start };
console.log('start cost', best.c.toFixed(3), 'out:', best.out.join(' '), best.faults.join('; '));
for (let it = 0; it < N; it++) {
  const y = { ...bx }, n = 1 + Math.floor(rand() * 3), scale = 0.2 * (1 - 0.7 * it / N);
  for (let j = 0; j < n; j++) { const k = KEYS[Math.floor(rand() * KEYS.length)], [lo, hi] = RANGE[k]; y[k] = Math.min(hi, Math.max(lo, y[k] + gauss() * scale * (hi - lo))); }
  const r = cost(y);
  if (r.c < best.c) { best = r; bx = y; console.log(it, 'cost', r.c.toFixed(3), 'raw', r.raw.toFixed(3), 'out:', r.out.join(' ') || '-', r.faults.length ? '| ' + r.faults.join('; ') : '', '| hb', r.m['M9.handbrake_yaw_deg'], r.m['M9.handbrake_settle_s'], 'lat', r.m['M8.max_steady_lat_g'], 'rec', r.m['M8.recovery_s']); }
}
const STEP = { engineScale: 0.01, cdA: 0.01, muLat: 0.01, muLong: 0.01, shapeC: 0.01, loadSens: 0.01, wetGrip: 0.01, wetShapeC: 0.01, peakSlipAngle: 0.25, relaxLat: 0.01, maxSteer: 0.5, steerSpeed: 0.1, steerReturn: 0.1, steerRateMax: 0.1, inertiaYaw: 10,
  springF: 500, springR: 500, arbF: 250, arbR: 250, cgHeight: 0.01, brakeTorque: 50, brakeBias: 0.5, handbrakeGrip: 0.01, handbrakeDrag: 0.01, handbrakeTorque: 50, handbrakeLag: 0.01, absSlip: 0.05, absBand: 0.05, absAngle: 1 };
const fin = {}; for (const k of KEYS) fin[k] = Number((Math.round(bx[k] / STEP[k]) * STEP[k]).toFixed(4));
console.log('BEST', JSON.stringify(fin));
const r = cost(fin); console.log('rounded cost', r.c.toFixed(3), 'out:', r.out.join(' ') || '-', r.faults.join('; '));
for (const k in T) console.log('  ' + k.padEnd(34), String(r.m[k]).padStart(9), JSON.stringify(T[k]));
