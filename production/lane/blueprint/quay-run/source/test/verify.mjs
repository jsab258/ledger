// Checks the published files the way an outside tool would: reads the telemetry CSVs back from disk, checks the
// format against the driving-study spec, works every result out again from the files alone and compares it
// with results.json.   node test/verify.mjs [folder]     (default round3)
import fs from 'fs';
import path from 'path';
import { Telemetry } from '../src/telemetry.js';
import { metricsFrom } from '../src/analysis.js';
import { METRIC_KEYS } from '../src/targets.js';
const dir = process.argv[2] || 'round3'; let fails = 0;
const ok = (name, cond, extra = '') => { if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); };
const SPEC = 't,x,y,heading,speed,yaw_rate,lat_g,long_g,roll_deg,pitch_deg,front_load_share,steer,throttle,brake,handbrake,phase,cam_dist,cam_height,cam_fov,cam_lag,wfl_x,wfl_y,wfr_x,wfr_y';
const STAGES = { D1: ['run'], D2: ['approach', 'brake'], D3: ['approach', 'lock'], D4: ['approach', 'cones', 'exit'], D5: ['approach', 'step', 'release'], D6: ['circle', 'recover'], D7: ['approach', 'turn', 'stop'], D8: ['rest', 'run'] };
const NAME = /^(D1|D2-(wet-)?(30|50|70)|D3|D4-(30|32|34|36|38|40|42|44|46|48|50)|D5|D6|D7|D8)$/;
const res = JSON.parse(fs.readFileSync(path.join(dir, 'results.json'), 'utf8'));
ok('results.json has car, format, target_set, metrics and nothing else', JSON.stringify(Object.keys(res)) === JSON.stringify(['car', 'format', 'target_set', 'metrics']) && res.car === 'browser-round3' && res.format === 'ledger-driving-result-1');
ok('metrics has exactly the 37 keys of the spec, in order', JSON.stringify(Object.keys(res.metrics)) === JSON.stringify(METRIC_KEYS), Object.keys(res.metrics).length + ' keys');
const runs = {}, files = fs.readdirSync(path.join(dir, 'telemetry')).filter((f) => f.endsWith('.csv')); let rows = 0, worst = '';
for (const f of files) {
  const name = f.slice(0, -4), text = fs.readFileSync(path.join(dir, 'telemetry', f), 'utf8'), lines = text.split('\n'), T = Telemetry.fromCSV(name, text);
  runs[name] = T; rows += T.n;
  const head = lines.find((l) => l && l[0] !== '#'), c = T.c; let bad = [];
  if (!NAME.test(name)) bad.push('file name');
  if (head !== SPEC) bad.push('columns');
  if (!(T.meta.max_steer_deg > 0) || !(T.meta.wheelbase > 0)) bad.push('meta');
  if (lines.filter((l) => l && l[0] !== '#').length - 1 !== T.n) bad.push('row count');
  for (let i = 0; i < T.n; i++) {
    if (Math.abs(c.t[i] - i / 120) > 6e-7) { bad.push('t at row ' + i); break; }
    if (c.speed[i] < 0) { bad.push('negative speed'); break; }
    if (c.handbrake[i] !== 0 && c.handbrake[i] !== 1) { bad.push('handbrake'); break; }
    if (c.steer[i] < -1 || c.steer[i] > 1 || c.throttle[i] < 0 || c.throttle[i] > 1 || c.brake[i] < 0 || c.brake[i] > 1 || c.front_load_share[i] < 0 || c.front_load_share[i] > 1) { bad.push('range at row ' + i); break; }
    for (const k in c) if (!isFinite(c[k][i])) { bad.push('not a number: ' + k); break; }
  }
  const st = STAGES[name.slice(0, 2)]; for (const p of T.phases) if (!st.includes(p)) bad.push('stage ' + p);
  if (c.x[0] !== 0 || c.y[0] !== 0 || c.heading[0] !== 0 || c.speed[0] !== 0) bad.push('start state');
  if (T.toCSV() !== text) bad.push('does not round-trip');
  if (bad.length) { fails++; worst += ' ' + name + ':' + bad.join('/'); }
}
ok(`${files.length} telemetry files: names, header, meta, one row per 1/120 s, ranges, stages, start at rest at 0,0`, !worst, worst || rows + ' rows');
const m = metricsFrom(runs), diff = METRIC_KEYS.filter((k) => m[k] !== res.metrics[k]);
ok('every result worked out again from the files equals results.json', diff.length === 0, diff.map((k) => k + ': ' + m[k] + ' vs ' + res.metrics[k]).join('; '));
// every run starts from the same reset state: row 0 must be identical in all files apart from the script's first inputs
const row0 = (T) => ['pitch_deg', 'roll_deg', 'front_load_share', 'cam_dist', 'cam_height', 'cam_fov', 'wfl_x', 'wfl_y', 'wfr_x', 'wfr_y'].map((k) => T.c[k][0]).join(',');
const r0 = new Set(Object.values(runs).map(row0));
ok('every run starts from the same reset state', r0.size === 1, [...r0][0]);
console.log(fails ? fails + ' FAILED' : 'all passed');
process.exit(fails ? 1 : 0);
