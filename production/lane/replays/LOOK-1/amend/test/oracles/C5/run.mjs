// Runs C5's oracles in order and writes one JSON line each (and RESULT.json when --out is given).
//   node test/oracles/C5/run.mjs DIST [--out RESULT.json] [--only O1,O3]
// Written by the verifier hb-20261210-0246-verify, opening C5. Read-only to the builder.
// Amended (proposed) 16 Dec 2026 by the verifier checking LOOK-1 (production/lane/replays/LOOK-1/CHECK.md, ruling 7): each
// oracle's cap raised to 90 minutes. On the cloud's software renderer (llvmpipe), where every verifier and builder
// session runs these, LOOK-1's frame costs 1.6 to 2.3 times the head's, and the S01 walk with pictures no longer ends
// inside the old cap ({"oracle":"O3","pass":false,"detail":"no output"} for a walk that was never judged).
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
  ['O1', 'o1-adaptation-never-brightens.mjs'], ['O2', 'o2-pin-and-grade-from-data.mjs'], ['O3', 'o3-street-to-shop-settles.mjs'],
  ['O4', 'o4-no-black-frame-s01.mjs'], ['O5', 'o5-period-lettering.mjs'], ['O6', 'o6-grey-day-rubric.mjs'],
  ['O7', 'o7-nothing-unruled.mjs'], ['O8', 'o8-cues-colour-blind.mjs'],
];
const out = [];
for (const [id, file] of ORACLES) {
  if (only && !only.has(id)) continue;
  const r = spawnSync('node', [join(here, file), dist], { encoding: 'utf8', timeout: 5400000 });
  const line = (r.stdout || '').trim().split('\n').pop() || JSON.stringify({ oracle: id, pass: false, detail: (r.stderr || 'no output').slice(-400) });
  console.log(line);
  try { out.push(JSON.parse(line)); } catch { out.push({ oracle: id, pass: false, detail: line.slice(0, 400) }); }
}
if (argOf('--out')) writeFileSync(argOf('--out'), JSON.stringify(out, null, 1));
process.exit(out.every((o) => o.pass) ? 0 : 1);
