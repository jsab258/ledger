// Runs A4a's oracles in order and writes one JSON line each (and RESULT.json when --out is given).
//   node test/oracles/A4a/run.mjs DIST [--out RESULT.json] [--only O1,O3]
// Written by the verifier hb-20261208-2343-verify, opening A4a. Read-only to the builder.
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const dist = args[0];
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const only = argOf('--only') ? new Set(argOf('--only').split(',')) : null;
const ORACLES = [['O1', 'o1-places-on-plots.mjs'], ['O2', 'o2-doors-whitelisted.mjs'], ['O3', 'o3-fixed-camera-keyframes.mjs'], ['O4', 'o4-no-black-frame.mjs']];
const out = [];
for (const [id, file] of ORACLES) {
  if (only && !only.has(id)) continue;
  const r = spawnSync('node', [join(here, file), dist], { encoding: 'utf8', timeout: 1200000 });
  const line = (r.stdout || '').trim().split('\n').pop() || JSON.stringify({ oracle: id, pass: false, detail: (r.stderr || 'no output').slice(-400) });
  console.log(line);
  try { out.push(JSON.parse(line)); } catch { out.push({ oracle: id, pass: false, detail: line.slice(0, 400) }); }
}
if (argOf('--out')) writeFileSync(argOf('--out'), JSON.stringify(out, null, 1));
process.exit(out.every((o) => o.pass) ? 0 : 1);
