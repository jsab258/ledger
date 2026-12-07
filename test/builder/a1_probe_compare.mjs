// A1 builder's probe: compares two files written by a1_probe_week.mjs and names the first differences.
//   node test/builder/a1_probe_compare.mjs A.json B.json
import { readFileSync } from 'node:fs';
const [fa, fb] = process.argv.slice(2);
const a = JSON.parse(readFileSync(fa, 'utf8')), b = JSON.parse(readFileSync(fb, 'utf8'));
function diff(x, y, where, out) {
  if (out.length > 400) return;
  if (x === y) return;
  if (x && y && typeof x === 'object' && typeof y === 'object') { for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) diff(x[k], y[k], where + '.' + k, out); }
  else out.push(where + ': ' + String(JSON.stringify(x)).slice(0, 70) + ' | ' + String(JSON.stringify(y)).slice(0, 70));
}
const d1 = []; diff(a.readings, b.readings, 'readings', d1);
const d2 = []; diff(a.state, b.state, 'state', d2);
const first = d1.length ? d1[0].match(/^readings\.(\d+)/)[1] : null;
console.log(JSON.stringify({ readings: a.readings.length, recordSame: JSON.stringify(a.readings) === JSON.stringify(b.readings), saveBytes: [a.saveBytes, b.saveBytes], recordDifferences: d1.length, firstReadingThatDiffers: first, stateDifferences: d2.length }));
for (const l of d1.slice(0, 8)) console.log('  R', l);
for (const l of d2.slice(0, 14)) console.log('  S', l);
