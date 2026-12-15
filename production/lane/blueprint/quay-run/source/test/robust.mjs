// How sensitive are the targeted numbers to small changes of the settings?
//   node test/robust.mjs [trials] [percent] [drives]
// Each trial nudges every handling setting by a random amount within +/- percent, all at once, and reruns the
// drives. The random numbers come from a fixed seed, so the test itself gives the same answer every time.
import { mkRig } from './drives.mjs';
import { runAll } from '../src/drives.js';
import { PARAM_DEFS, defaultParams, affectsDrives } from '../src/params.js';
import { FIRST_TARGETS, checkTarget, DEFAULT_SET } from '../src/targets.js';
import { rng } from '../src/util.js';

export const ROBUST_DRIVES = ['D1', 'D2', 'D3', 'D5', 'D6', 'D7', 'D8'];     // every drive with a target (the slalom has none)
// Returns { trials, percent, fails, by: { key: trials outside }, stats: { key: [sizes, sorted] }, lines }.
export function robust(trials = 40, percent = 3, ids = ROBUST_DRIVES, set = DEFAULT_SET) {
  const pct = percent / 100, rand = rng(7), T = FIRST_TARGETS[set], stats = {}, by = {}, lines = []; let fails = 0;
  // the shapes that are the car's layout rather than its tune stay as they are: camera, torque curve, gear ratios, travel limits
  const keys = PARAM_DEFS.filter((d) => affectsDrives(d.k) && !/^cam|^tq|^g\d|gR|idle|limiter|autoShift|engineScale|bump|droop|Travel/.test(d.k)).map((d) => d.k);
  for (let i = 0; i < trials; i++) {
    const p = defaultParams(); for (const k of keys) p[k] *= 1 + (rand() * 2 - 1) * pct;
    const m = runAll(mkRig(p), ids).metrics(), bad = [];
    for (const k in T) { if (m[k] == null) continue; (stats[k] = stats[k] || []).push(Math.abs(m[k])); if (checkTarget(set, k, m[k]) === 'out') { bad.push(k + '=' + m[k]); by[k] = (by[k] || 0) + 1; } }
    if (bad.length) { fails++; lines.push('trial ' + i + ' outside: ' + bad.join(' ')); }
  }
  for (const k in stats) stats[k].sort((x, y) => x - y);
  return { trials, percent, fails, by, stats, lines, settings: keys.length };
}
if (process.argv[1].endsWith('robust.mjs')) {
  const R = robust(Number(process.argv[2] || 40), Number(process.argv[3] || 3), process.argv[4] ? process.argv[4].split(',') : ROBUST_DRIVES), T = FIRST_TARGETS[DEFAULT_SET];
  for (const l of R.lines) console.log(l);
  for (const k in R.stats) { const a = R.stats[k]; console.log(k.padEnd(34), 'min', a[0].toFixed(3).padStart(8), 'median', a[a.length >> 1].toFixed(3).padStart(8), 'max', a[a.length - 1].toFixed(3).padStart(8), '  band', JSON.stringify(T[k])); }
  console.log(`${R.fails} of ${R.trials} trials had a number outside its band (${R.settings} settings nudged by up to ${R.percent}%)`);
}
