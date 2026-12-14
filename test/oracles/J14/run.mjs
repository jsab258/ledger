// J14's oracles, each in its own process: the four small screen faults of J10's FINDINGS-DRAFT, one test each.
//   node test/oracles/J14/run.mjs DIST [--out RESULT.json] [--only O1,O3]
// DIST: the folder the game's own build writes (index.html and what it loads). Exit 0 only when every oracle
// passes. Written for job J14; the oracles are read-only to the builder once they are red.
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = args[0] && !args[0].startsWith('--') ? args[0] : '';
const ORACLES = [
  ['O1', 'o1-title-fits.mjs'],
  ['O2', 'o2-talk-words.mjs'],
  ['O3', 'o3-small-window.mjs'],
  ['O5', 'o5-page-keys.mjs'],
];
const only = argOf('--only') ? argOf('--only').split(',') : null;
const results = [];
for (const [id, file] of ORACLES) {
  if (only && !only.includes(id)) continue;
  const r = spawnSync('node', [join(here, file), dist], { encoding: 'utf8', env: process.env, maxBuffer: 64 << 20, timeout: 3 * 3600 * 1000 });
  let line = null;
  try {
    line = JSON.parse((r.stdout || '').trim().split('\n').pop());
  } catch {
    line = { oracle: id, pass: false, detail: 'no result line: ' + ((r.stderr || r.stdout || '').trim().split('\n').slice(-3).join(' | ')).slice(0, 600) };
  }
  line.id = id;
  results.push(line);
  console.log(`${line.pass ? 'PASS' : 'FAIL'} ${id} ${line.oracle}`);
}
const out = argOf('--out');
if (out) writeFileSync(out, JSON.stringify({ step: 'J14', results }, null, 1) + '\n');
process.exit(results.length && results.every((r) => r.pass) ? 0 : 1);
