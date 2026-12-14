// Grid sweep for tuning:  node test/sweep2.mjs D5,D7 base=k:v,k:v  k=v1,v2,v3  k2=a,b   (prints the drives' metrics per combination)
import { mkRig } from './drives.mjs';
import { runAll } from '../src/drives.js';
import { METRICS, checkTarget } from '../src/targets.js';
const args = process.argv.slice(2), ids = args[0].split(','), base = {}, grid = [];
let only = null;
for (const a of args.slice(1)) { const [k, v] = a.split('='); if (k === 'only') { only = new RegExp(v); continue; } if (k === 'base') { for (const kv of v.split(',')) { const [kk, vv] = kv.split(':'); base[kk] = Number(vv); } } else grid.push([k, v.split(',').map(Number)]); }
const keys = METRICS.filter((m) => ids.includes(m.drive) && m.key !== 'M2.top_speed_settled' && (!only || only.test(m.key))).map((m) => m.key);
const short = (k) => k.replace(/^M\d+\./, '').replace(/_deg|_s$|_m$|_mph|_pct|_at_0_\dg/g, '').slice(0, 9);
console.log(grid.map((g) => g[0].slice(0, 9).padStart(9)).join(' ') + ' | ' + keys.map((k) => short(k).padStart(9)).join(' '));
const rec = (i, cur) => {
  if (i === grid.length) { const S = runAll(mkRig({ ...base, ...cur }), ids), m = S.metrics();
    console.log(grid.map((g) => String(cur[g[0]]).padStart(9)).join(' ') + ' | ' + keys.map((k) => { const v = m[k], st = checkTarget('ordinary', k, v); return ((v == null ? 'null' : v.toFixed(3)) + (st === 'out' ? '!' : st === 'in' ? ' ' : '.')).padStart(9); }).join(' ')); return; }
  for (const v of grid[i][1]) rec(i + 1, { ...cur, [grid[i][0]]: v });
};
rec(0, {});
