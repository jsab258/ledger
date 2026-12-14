// Runs the scripted drives headless and prints every result beside the chosen target set.
//   node test/drives.mjs [D1,D5,...] [set] [noaids] [key=value ...]     (parameter overrides for tuning experiments)
import { Vehicle } from '../src/vehicle.js';
import { ChaseCam } from '../src/camera.js';
import { defaultParams } from '../src/params.js';
import { Rig } from '../src/rig.js';
import { runAll, DRIVE_IDS } from '../src/drives.js';
import { testGround, testCamWorld } from '../src/testground.js';
import { METRICS, checkTarget, targetRange, DEFAULT_SET } from '../src/targets.js';

export function mkRig(over = {}, aids = 1) {
  const p = { ...defaultParams(), ...over }, car = new Vehicle(p, testGround), cam = new ChaseCam(p, testCamWorld);
  return new Rig(car, cam, aids);
}
export function show(m, set = DEFAULT_SET, only = null) {
  let bad = 0;
  for (const M of METRICS) {
    if (only && !only.includes(M.drive)) continue;
    const v = m[M.key], t = targetRange(set, M.key), st = checkTarget(set, M.key, v);
    if (st === 'out') bad++;
    const val = v == null ? 'null' : typeof v === 'boolean' ? String(v) : v.toFixed(Math.max(M.dec, 2));
    console.log((st === 'in' ? ' ok  ' : st === 'out' ? ' OUT ' : '     ') + M.key.padEnd(34) + val.padStart(10) + ' ' + M.unit.padEnd(4) + (t ? ('  [' + t[0] + ' .. ' + t[1] + ']') : ''));
  }
  return bad;
}
if (process.argv[1].endsWith('drives.mjs')) {
  const args = process.argv.slice(2), over = {}; let ids = DRIVE_IDS, set = DEFAULT_SET, aids = 1;
  for (const a of args) { if (a === 'noaids') aids = 0; else if (a.includes('=')) { const [k, v] = a.split('='); over[k] = Number(v); } else if (/^D\d/.test(a)) ids = a.split(','); else set = a; }
  const t0 = performance.now(), S = runAll(mkRig(over, aids), ids), ms = performance.now() - t0;
  const bad = show(S.metrics(), set, ids);
  console.log(S.order.map((n) => n + ':' + S.runs[n].n).join(' '));
  console.log(`${S.steps} steps in ${ms.toFixed(0)} ms, ${bad} outside the ${set} set`);
}
