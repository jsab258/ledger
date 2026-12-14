// Runs C5b's oracles in order and writes one JSON line each (and RESULT.json when --out is given).
//   node test/oracles/C5b/run.mjs DIST [--out RESULT.json] [--only O1,O3]
// O1 runs before O2: O2 judges the keyframe sets O1 leaves (C5B_KEYFRAMES). Written by the advisor, 14 Dec 2026, for
// the verifier opening C5b. Read-only to the builder.
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const dist = args[0];
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const only = argOf('--only') ? new Set(argOf('--only').split(',')) : null;
const ORACLES = [
  ['O1', 'o1-stands-both-weathers.mjs'], ['O2', 'o2-judged-against-saltline.mjs'], ['O3', 'o3-cars-passed-or-absent.mjs'],
  ['O4', 'o4-brick-and-paving-colour.mjs'], ['O5', 'o5-far-street-not-haze.mjs'], ['O6', 'o6-glare-not-blown.mjs'],
  ['O7', 'o7-c5-and-a1-still-pass.mjs'],
];
const out = [];
for (const [id, file] of ORACLES) {
  if (only && !only.has(id)) continue;
  const r = spawnSync('node', [join(here, file), dist], { encoding: 'utf8', env: process.env, maxBuffer: 64 << 20, timeout: 6 * 3600 * 1000 });
  const line = (r.stdout || '').trim().split('\n').pop() || JSON.stringify({ oracle: id, pass: false, detail: (r.stderr || 'no output').slice(-400) });
  console.log(line);
  try { out.push(JSON.parse(line)); } catch { out.push({ oracle: id, pass: false, detail: line.slice(0, 400) }); }
}
if (argOf('--out')) writeFileSync(argOf('--out'), JSON.stringify(out, null, 1));
process.exit(out.length && out.every((o) => o.pass) ? 0 : 1);
