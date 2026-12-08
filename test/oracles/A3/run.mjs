// A3's oracles, each in its own process (STAGE-1-PROMPT heading 4; BUILD-METHOD 4.4 and 4.5 point 2).
//   node test/oracles/A3/run.mjs [--out RESULT.json] [--only O1,O3]
// All four read the repository (A3 proves no story and plays nothing); O1 also asks esbuild, from the ready-made
// start's node_modules (LEDGER_NODE_MODULES, default /home/claude/ready-start/node_modules), which data files the
// game's bundle reads. Exit 0 only when every oracle passes. Verification runs this twice and compares the records.
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const ORACLES = [['O1', 'o1_spine.py'], ['O2', 'o2_numbers.py'], ['O3', 'o3_carried.py'], ['O4', 'o4_sweep.py']];
const only = argOf('--only') ? argOf('--only').split(',') : null;
const env = { ...process.env };
delete env.A3_DATA; delete env.A3_SRC; // calibration copies only, never in a check
const results = [];
for (const [id, file] of ORACLES) {
  if (only && !only.includes(id)) continue;
  const r = spawnSync('python3', [join(here, file)], { encoding: 'utf8', env, maxBuffer: 64 << 20, timeout: 3600 * 1000 });
  let line = null;
  try { line = JSON.parse((r.stdout || '').trim().split('\n').pop()); } catch { line = { oracle: id, pass: false, detail: 'no result line: ' + ((r.stderr || r.stdout || '').trim().split('\n').slice(-3).join(' | ')).slice(0, 400) }; }
  line.id = id;
  results.push(line);
  console.log(`${line.pass ? 'PASS' : 'FAIL'} ${id} ${line.oracle}: ${line.detail}`);
}
const out = argOf('--out');
if (out) writeFileSync(out, JSON.stringify({ step: 'A3', results }, null, 1) + '\n');
process.exit(results.length && results.every((r) => r.pass) ? 0 : 1);
