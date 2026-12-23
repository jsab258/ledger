// Everything, one after another: node check/all.mjs [quick]
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { HOME } from './load.mjs';
const quick = process.argv.includes('quick'), n = (few, many) => String(quick ? few : many);
const RUN = [
  ['pure.mjs'], // the rules know nothing but data
  ['cases.mjs'], // cases another language can run, whole evenings among them
  ['mends.mjs'], // what the first two players ran into
  ['answers.mjs'], // every answer a witness can give has her own words
  ['words.mjs'], // the rulings that bind the words
  ['gate.mjs', n(4, 12)], // written lines through the gate, and planted lies
  ['live.mjs'], // what a model would be told
  ['door.mjs', n(25, 60)], // nothing said that is not on the list
  ['never.mjs', n(20, 60)], // EVENING-1, never without an answer
  ['changes.mjs', n(12, 60)], // each answer to a witness changes the night or the day after
  ['clear.mjs', n(10, 60)], // the Ledger alone tells what he did and who made what of it
  ['voices.mjs'], // how well a word counter can tell the eleven apart
  ['hunt.mjs', '--check'], // every line happens in play
  ['bots.mjs', n(20, 200)] // the players
];
let failed = 0;
// the same cases in a second language, where there is one
const py = spawnSync('python3', [join(HOME, 'check/other.py')], { encoding: 'utf8' });
if (!py.error) { failed += py.status ? 1 : 0; console.log(`${py.status ? 'FAILS' : 'holds'}  other.py\n       ${py.stdout.trim().split('\n').slice(-3).join('\n       ')}`); }
for (const [f, ...a] of RUN) {
  const t = Date.now(), r = spawnSync(process.execPath, [join(HOME, 'check', f), ...a], { encoding: 'utf8', maxBuffer: 1 << 28 }), lines = r.stdout.trim().split('\n');
  if (r.status) failed += 1;
  console.log(`${r.status ? 'FAILS' : 'holds'}  ${f} ${a.join(' ')} (${Math.round((Date.now() - t) / 1000)} s)`);
  for (const l of r.status || f === 'bots.mjs' ? lines.slice(0, 40) : lines.slice(-1)) console.log('       ' + l);
  if (r.stderr) console.log(r.stderr.slice(0, 800));
}
console.log(failed ? failed + ' of ' + RUN.length + ' fail' : 'all ' + RUN.length + ' hold');
process.exitCode = failed ? 1 : 0;
