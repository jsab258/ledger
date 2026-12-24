// Which spoken lines are new, changed or gone since a commit, for whoever records the voices.
//   node check/since.mjs dc27d9347 > VOICES-CHANGED.txt
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOME, PEOPLE } from './load.mjs';
const from = process.argv[2], out = { new: [], changed: [], manner: [], gone: [] };
const words = (l) => (Array.isArray(l.t) ? l.t.join(' / ') : l.t) || '';
for (const who of PEOPLE.concat('frank')) {
  const p = 'data/words/' + who + '.json', was = {}, is = {};
  for (const l of JSON.parse(execFileSync('git', ['show', `${from}:evening/${p}`], { cwd: HOME, encoding: 'utf8', maxBuffer: 1 << 28 })).lines) was[l.id] = l;
  for (const l of JSON.parse(readFileSync(join(HOME, p), 'utf8')).lines) is[l.id] = l;
  for (const id in is) {
    if (!was[id]) out.new.push(id + '\t' + words(is[id]));
    else if (words(was[id]) !== words(is[id])) out.changed.push(id + '\t' + words(is[id]));
    else if ((was[id].d || '') !== (is[id].d || '')) out.manner.push(id + '\t(' + (is[id].d || '') + ') ' + words(is[id]));
  }
  for (const id in was) if (!is[id]) out.gone.push(id + '\t' + words(was[id]));
}
console.log(`Spoken lines since ${from}, by the name each has in data/words. A name keeps its line for good; what stands in braces is filled in play.`);
console.log(`${out.new.length} new, ${out.changed.length} with other words, ${out.manner.length} with the same words and another manner, ${out.gone.length} gone. Every other line stands as it was.`);
for (const [k, title] of [['new', 'NEW: to be recorded'], ['changed', 'OTHER WORDS: a recording of the old words is wrong'], ['manner', 'SAME WORDS, said while doing something else'], ['gone', 'GONE: never said any more']]) console.log(`\n${title} (${out[k].length})\n` + out[k].join('\n'));
