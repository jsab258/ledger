// A1's oracles, all of them, each in its own process (STAGE-1-PROMPT heading 4; BUILD-METHOD 4.4 and 4.5 point 2).
//   node test/oracles/A1/run.mjs DIST [--ready-start DIR] [--out RESULT.json] [--only O2,O4]
// DIST: the folder the game's own build writes (index.html and what it loads). Exit 0 only when every oracle passes.
// Verification runs this twice and compares the records (4.5 point 2): the pass list and every deterministic detail.
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = args[0] && !args[0].startsWith('--') ? args[0] : '';
const ORACLES = [
  ['O1', 'o1-start-hash.mjs', () => (argOf('--ready-start') ? [argOf('--ready-start')] : [])],
  ['O5', 'o5-determinism-lint.mjs', () => []],
  ['O8', 'o8-layers.mjs', () => []],
  ['O4', 'o4-game-hour.mjs', () => [dist]],
  ['O6', 'o6-faults-on-screen.mjs', () => [dist]],
  ['O2', 'o2-tick-budget.mjs', () => [dist]],
  ['O7', 'o7-reload-never-rerolls.mjs', () => [dist]],
  ['O3', 'o3-week-same-record.mjs', () => [dist]],
  ['O9', 'o9-input-moves-frank.mjs', () => [dist]],
  ['O10', 'o10-real-frames.mjs', () => [dist]],
  ['O11', 'o11-launch-on-load.mjs', () => [dist]],
];
const only = argOf('--only') ? argOf('--only').split(',') : null;
const results = [];
for (const [id, file, a] of ORACLES) {
  if (only && !only.includes(id)) continue;
  const r = spawnSync('node', [join(here, file), ...a()], { encoding: 'utf8', env: process.env, maxBuffer: 64 << 20, timeout: 3 * 3600 * 1000 });
  let line = null;
  try { line = JSON.parse((r.stdout || '').trim().split('\n').pop()); } catch { line = { oracle: id, pass: false, detail: 'no result line: ' + ((r.stderr || r.stdout || '').trim().split('\n').slice(-3).join(' | ')).slice(0, 400) }; }
  line.id = id;
  results.push(line);
  console.log(`${line.pass ? 'PASS' : 'FAIL'} ${id} ${line.oracle}`);
}
const out = argOf('--out');
if (out) writeFileSync(out, JSON.stringify({ step: 'A1', results }, null, 1) + '\n');
process.exit(results.length && results.every((r) => r.pass) ? 0 : 1);
