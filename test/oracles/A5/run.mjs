// Runs A5's oracles: one talk per seed through the builder's driver, judged as O1 to O4 (a5lib.mjs judge), one JSON
// line each (and RESULT.json when --out is given).
//   node test/oracles/A5/run.mjs DIST [--out RESULT.json] [--route P|S|R|pick] [--seed N]
// --route sets LEDGER_ROUTE: the verifier's second route (4.5 point 3), applied by harness/perturb.mjs under the
// driver, untold; pick chooses P, S or R by each seed.
// Written by the verifier hb-20261209-1243-verify, opening A5. Read-only to the builder.
import { writeFileSync } from 'node:fs';
import { distOf } from '../A1/lib.mjs';
import { SEEDS, talk, judge } from './a5lib.mjs';
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
if (argOf('--route')) process.env.LEDGER_ROUTE = argOf('--route');
const dist = distOf(process.argv);
const SOURCES = {
  O1: 'A5 Finish "the use key at Sheila opens talk"; 1.6.8; S01 Must happen (every person he walks up to has a prompt); 5.2.4 (about 1.5 m); 1.1.1 ER-INPUT-01, 8.11.2 (6 steps)',
  O2: 'A5 Finish "suggested lines carry S01\'s opening acts"; 6.7 (suggested lines, Leave always there); data/lines/frank.json suggest.greet; S01 Does 4, Must happen (Leave always offered, typing never moves Tom)',
  O3: 'A5 Finish "Escape leaves; no key swallowed afterwards"; BUILD-METHOD 5 table A5 "no key swallowed after it"; 1.1.1 ER-INPUT-01; VERB-BOOK "Esc pauses"',
  O4: 'A5 Finish "each line shows its subtitle, and is heard once its file has come"; 6.1.2 and AX-01 (24 units, speaker\'s name on); AX-02; 3.6.1, 5.6.3, 8.6.1 (2 s or the written line); BUILD-METHOD 4.13',
};
const seeds = argOf('--seed') ? [Number(argOf('--seed'))] : SEEDS;
const recs = [];
for (const seed of seeds) recs.push(await talk(dist, seed));
const verdicts = recs.map(judge);
const out = [];
for (const id of ['O1', 'O2', 'O3', 'O4']) {
  const line = { oracle: `A5-${id}`, pass: verdicts.every((v) => v[id]), source: SOURCES[id], detail: recs.map((r, i) => ({ seed: r.seed, pass: verdicts[i][id] })) };
  console.log(JSON.stringify(line)); out.push(line);
}
console.log(JSON.stringify({ records: recs }));
if (argOf('--out')) writeFileSync(argOf('--out'), JSON.stringify({ verdicts: out, records: recs }, null, 1));
process.exit(out.every((o) => o.pass) ? 0 : 1);
