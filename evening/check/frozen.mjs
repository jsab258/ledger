// The voices are recorded from commit 17a67e6. Every line that stood there keeps its name, its words and how it is said, to
// the letter; this fails when one does not, unless it is on the short list below with its reason.
//   node check/frozen.mjs            checks
//   node check/frozen.mjs --write    checks, and writes VOICES-NEW.txt: every new line, who says it, the words, how it is meant
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOME, PEOPLE, loadData } from './load.mjs';
import { meant } from './meant.mjs';
const FROM = '17a67e6', D = loadData();
// In that commit four names stood for two lines each, so that one recording would have written over the other. The first
// line of the two keeps the name; the second has a new one, and not a letter of either is changed.
const TWICE = { 'ada.door.open.18': 'ada.door.open.21', 'haigh.glass.open.9': 'haigh.glass.open.11', 'haigh.knock.adds.6': 'haigh.knock.adds.7', 'haigh.afternoon.adds.21': 'haigh.afternoon.adds.23' };
// lines of that commit whose words had to change, and why: named here one by one
const YOUNG = 'Jason Pinder is 20, and the old words made him sound like a boy';
const CHANGED = { 'jason.saw.open.11': YOUNG, 'jason.sore.3': YOUNG, 'danny.counter.adds.13': YOUNG };
const bad = [], fresh = {}, words = (l) => (Array.isArray(l.t) ? l.t.join(' / ') : l.t) || '';
let stood = 0;
for (const who of PEOPLE.concat('frank')) {
  const p = 'data/words/' + who + '.json', is = {}, was = JSON.parse(execFileSync('git', ['show', `${FROM}:evening/${p}`], { cwd: HOME, encoding: 'utf8', maxBuffer: 1 << 28 })).lines;
  for (const l of JSON.parse(readFileSync(join(HOME, p), 'utf8')).lines) is[l.id] = l;
  const old = {};
  for (const l of was) {
    stood += 1;
    if (old[l.id] && TWICE[l.id]) l.id = TWICE[l.id];
    old[l.id] = true;
    if (CHANGED[l.id]) continue;
    if (!is[l.id]) bad.push(`gone: ${l.id}`);
    // Frank has no voice: his words stand on the buttons, and may be made shorter; only their names stay
    else if (who === 'frank') continue;
    else if (words(is[l.id]) !== words(l)) bad.push(`other words: ${l.id}: ${words(l)} / ${words(is[l.id])}`);
    else if ((is[l.id].d || '') !== (l.d || '')) bad.push(`said another way: ${l.id}`);
    else if (is[l.id].b !== l.b) bad.push(`moved to another moment: ${l.id}`);
  }
  fresh[who] = Object.values(is).filter((l) => !old[l.id]);
}
for (const b of bad.slice(0, 60)) console.log('  ' + b);
const n = PEOPLE.reduce((s, w) => s + fresh[w].length, 0);
console.log(`${stood} lines of ${FROM} stand letter for letter: ${bad.length} do not; ${n} new lines to be recorded, ${Object.keys(CHANGED).length} changed on purpose`);
if (process.argv.includes('--write')) {
  // how it is meant: what he does while he says it, and else the moment it belongs to
  const when = meant;
  const page = [`New spoken lines since ${FROM}, the commit the voices are recorded from. ${n} of them; every other line of that commit stands letter for letter, but for the few named next (node check/frozen.mjs).`, 'Each row: the name for the recording, who says it, how it is meant, and the words. What stands in braces is filled in play. Three dots are a pause.', '', `Other words than in ${FROM}: ${Object.keys(CHANGED).length ? '' : 'none.'}`].concat(Object.entries(CHANGED).map(([id, why]) => { const l = D.words.lines[id.split('.')[0]].find((x) => x.id === id); return `${id}\t${why}. It says now:\t${words(l)}`; }), '', `Another name, same words. In ${FROM} these four names stood for two lines each; the first keeps the name, the second is now:`, Object.entries(TWICE).map(([a, b]) => { const l = D.words.lines[a.split('.')[0]].find((x) => x.id === b); return `${a} -> ${b}\t${l.t}`; }).join('\n'));
  // what comes first: whatever is said in a scene; then what each of them says to anything that is typed; the rest is rare
  const asked = new Set(D.words.frank.filter((c) => c.a === 'ask').map((c) => 'ask.' + c.o)), GROUPS = [
    ['1. FIRST: the scenes. The openings, the quiet hours, what comes back on the Thursday, Sheila\'s question and her last sentence.', (l) => !/^(tail|ask|feel|low|remark|small|other|doubt|praise|reassure)(\.|$)/.test(l.b) || asked.has(l.b)],
    ['2. NEXT: what each of them says to a sentence of no particular kind, a when, a who, a thing only told. Whoever types hears one of these every third or fourth time.', (l) => l.b.startsWith('tail.')],
    ['3. CAN STAY AS TEXT UNTIL LATER: answers to typed questions that are asked seldom.', () => true]
  ], done = new Set();
  for (const [head, takes] of GROUPS) {
    const of = PEOPLE.map((w) => [w, fresh[w].filter((l) => !done.has(l.id) && takes(l))]);
    page.push('', '', `${head} ${of.reduce((s, [, l]) => s + l.length, 0)} lines.`);
    for (const [w, list] of of) if (list.length) { list.forEach((l) => done.add(l.id)); page.push('', `${D.people[w].name.toUpperCase()} (${list.length})`, ...list.map((l) => `${l.id}\t${D.people[w].name}\t${l.d ? l.d + '; ' : ''}${when(l)}\t${words(l)}`)); }
  }
  writeFileSync(join(HOME, 'VOICES-NEW.txt'), page.join('\n') + '\n');
}
process.exitCode = bad.length ? 1 : 0;
