// A2's oracles, all of them, each in its own process (STAGE-1-PROMPT heading 4; BUILD-METHOD 4.4 and 4.5 point 2).
//   node test/oracles/A2/run.mjs [--out RESULT.json] [--only O1,O3]
// O1 and O3 read the repository; O2 builds its own scratch copy of the game (outside the repository) with the
// game's build.mjs and the ready-made start (LEDGER_READY_START, default /home/claude/ready-start). Exit 0 only when
// every oracle passes. Verification runs this twice and compares the records.
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const ORACLES = [['O1', 'o1-dead-rules-zero.mjs'], ['O3', 'o3-town-goldens.mjs'], ['O2', 'o2-live-readers.mjs']];
const only = argOf('--only') ? argOf('--only').split(',') : null;
const results = [];
for (const [id, file] of ORACLES) {
  if (only && !only.includes(id)) continue;
  const r = spawnSync('node', [join(here, file)], { encoding: 'utf8', env: process.env, maxBuffer: 64 << 20, timeout: 3 * 3600 * 1000 });
  let line = null;
  try { line = JSON.parse((r.stdout || '').trim().split('\n').pop()); } catch { line = { oracle: id, pass: false, detail: 'no result line: ' + ((r.stderr || r.stdout || '').trim().split('\n').slice(-3).join(' | ')).slice(0, 400) }; }
  line.id = id;
  results.push(line);
  console.log(`${line.pass ? 'PASS' : 'FAIL'} ${id} ${line.oracle}`);
}
const out = argOf('--out');
if (out) writeFileSync(out, JSON.stringify({ step: 'A2', results }, null, 1) + '\n');
process.exit(results.length && results.every((r) => r.pass) ? 0 : 1);
