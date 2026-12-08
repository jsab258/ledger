// A1 builder's probe: compares two files written by a1_probe_launch.mjs, stage by stage.
//   node test/builder/a1_probe_compare_stages.mjs A.json B.json
import { readFileSync } from 'node:fs';
const [fa, fb] = process.argv.slice(2);
const a = JSON.parse(readFileSync(fa, 'utf8')), b = JSON.parse(readFileSync(fb, 'utf8'));
function diff(x, y, where, out) {
  if (out.length > 300) return;
  if (x === y) return;
  if (x && y && typeof x === 'object' && typeof y === 'object') { for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) diff(x[k], y[k], where + '.' + k, out); }
  else out.push(where + ': ' + String(JSON.stringify(x)).slice(0, 60) + ' | ' + String(JSON.stringify(y)).slice(0, 60));
}
for (const s of Object.keys(a)) { const d = []; diff(a[s], b[s], '', d); console.log('after', s, 'steps:', d.length, 'differences'); for (const l of d.slice(0, Number(process.argv[4] || 6))) console.log('   ', l); }
