// Every written line happens in play, and here is the evening. node check/hunt.mjs [tries a line] [part/parts]
// Lines the ten kinds say are taken from cases/lines.json, where each line has one evening that says it; the rest are
// hunted: a player who is after one line plays evening after evening until he hears it. --check plays the listed
// evenings again and fails on a line that no longer comes.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { loadData, PEOPLE } from './load.mjs';
import { evening, KIND_NAMES } from './players.mjs';
const D = loadData(), args = process.argv.slice(2), check = args.includes('--check'), file = new URL('../cases/lines.json', import.meta.url);
const tries = Number(args.find((a) => /^\d+$/.test(a)) || 60), part = (args.find((a) => /^\d+\/\d+$/.test(a)) || '0/1').split('/').map(Number);
const book = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { note: 'One evening for every written line: [kind, seed] or [hunter, seed, the line he is after].', lines: {} };
const L = {};
for (const w of PEOPLE) for (const l of D.words.lines[w]) L[l.id] = Object.assign({ who: w }, l);
function goalOf(l) {
  const needs = {}, parts = l.b.split('.');
  for (const c of ((l.if || '') + ' ' + (l.c || '')).split(' ')) if (c) for (const t of c.split('|').slice(0, 1)) needs[t] = true;
  const MODES = new Set(D.words.frank.flatMap((f) => f.m || []).concat(['afternoon', 'toolate', 'counter', 'knock', 'glass', 'step', 'boards', 'back']));
  let mode = MODES.has(parts[0]) ? parts.shift() : null;
  const act = parts.shift() || null, about = parts[0] || null;
  const ABOUT = D.words.frank.some((f) => f.a === act && f.o === about);
  const SAY = { blameself: 'You did it. It was you.', truth: 'I did it, it was me', deny: 'It was not me', small: 'Fine weather', insult: 'You ugly old bat', enough: 'And another thing', nomoney: 'Here is fifty quid for you', again: 'What did you see?' };
  const SAME = { bye: 'leave', nomoney: 'pay', enough: 'ask', again: 'ask' };
  return { who: l.who, mode, beat: act, act: SAME[act] || act, about: ABOUT ? about : null, needs, line: l.id, say: SAY[act] || (act === 'ask' ? { watch: 'What about the watch?', hand: 'Look at my hand', window: 'What about the window?', who: 'Who told you that?', rita: 'What about Rita?', police: 'What about the police?', work: 'How is work?', home: 'Where do you live?', mickey: 'Tell me about Mickey' }[about] : null) };
}
const play = (r) => (r[0] === 'hunter' ? evening('hunter', r[1], D, { goal: goalOf(L[r[2]]) }) : evening(r[0], r[1], D));
if (args.includes('--merge')) {
  for (const f of ['0', '1']) { const u = new URL(`../../../lines.${f}.json`, import.meta.url); if (existsSync(u)) { const m = JSON.parse(readFileSync(u, 'utf8')); for (const id in m) if (L[id] && !book.lines[id]) book.lines[id] = m[id]; } }
  for (const id in book.lines) if (!L[id]) delete book.lines[id];
  writeFileSync(file, JSON.stringify(book, null, 1).replace(/\[\s+"/g, '["').replace(/,\s+(-?\d+),\s+"/g, ', $1, "').replace(/,\s+(\d+)\s+\]/g, ', $1]').replace(/"\s+\]/g, '"]') + '\n');
  console.log(Object.keys(book.lines).length + ' of ' + Object.keys(L).length + ' lines have an evening');
} else if (check) {
  const evenings = {}, lost = [];
  for (const id in L) if (!book.lines[id]) lost.push(id + ': no evening'); else (evenings[JSON.stringify(book.lines[id])] = evenings[JSON.stringify(book.lines[id])] || []).push(id);
  for (const k in evenings) {
    const r = JSON.parse(k), e = r[2] && !L[r[2]] ? null : play(r);
    for (const id of evenings[k]) if (!e || !e.S.said[id]) lost.push(`${id}: no longer said by ${r.join(' ')}`);
  }
  for (const l of lost.slice(0, 60)) console.log('  ' + l);
  console.log(`every line happens in play: ${Object.keys(L).length} lines, ${Object.keys(evenings).length} evenings, ${lost.length} missing`);
  process.exitCode = lost.length ? 1 : 0;
} else {
  const found = {}, take = (e, r) => { for (const id in e.S.said) if (L[id] && !book.lines[id] && !found[id]) found[id] = r; };
  if (!args.includes('--only')) for (let s = 1; s <= Math.min(tries, 40); s++) for (const k of KIND_NAMES.concat('prober')) if ((s + KIND_NAMES.indexOf(k)) % part[1] === part[0]) take(evening(k, s, D), [k, s]);
  const want = Object.keys(L).filter((id) => !book.lines[id] && !found[id]).filter((_, i) => i % part[1] === part[0]), none = [];
  for (const id of want) {
    for (let s = 1; s <= tries && !found[id]; s++) { const r = ['hunter', s, id]; take(play(r), r); }
    if (!found[id]) { none.push(id); console.log('  not yet: ' + id); }
    writeFileSync(new URL('../../../lines.' + part[0] + '.json', import.meta.url), JSON.stringify(found));
  }
  console.log(`${Object.keys(found).length} found, ${none.length} of ${want.length} hunted never came`);
}
