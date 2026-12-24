// Every written line happens in play, and here is the evening. node check/hunt.mjs [tries a line] [part/parts]
// Lines the ten kinds say are taken from cases/lines.json, where each line has one evening that says it; the rest are
// hunted: a player who is after one line plays evening after evening until he hears it. --check plays the listed
// evenings again and fails on a line that no longer comes.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { loadData, PEOPLE } from './load.mjs';
import { evening, KIND_NAMES } from './players.mjs';
import { HARD, hard } from './hard.mjs';
import { typed, sentencesFor, WAYS } from './typist.mjs';
import { said, harvest } from './said.mjs';
const D = loadData(), args = process.argv.slice(2), check = args.includes('--check'), file = new URL('../cases/lines.json', import.meta.url);
const tries = Number(args.find((a) => /^\d+$/.test(a)) || 60), part = (args.find((a) => /^\d+\/\d+$/.test(a)) || '0/1').split('/').map(Number);
const book = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { note: 'One evening for every written line: [kind, seed] or [hunter, seed, the line he is after], or [typed, seed, the line, the way there, what he types, how often], or [said, kind, seed, opening, the moment, what he types there].', lines: {} };
const L = {};
for (const w of PEOPLE) for (const l of D.words.lines[w]) L[l.id] = Object.assign({ who: w }, l);
function goalOf(l) {
  const needs = {}, parts = l.b.split('.');
  for (const c of ((l.if || '') + ' ' + (l.c || '')).split(' ')) if (c) for (const t of c.split('|').slice(0, 1)) needs[t] = true;
  const MODES = new Set(D.words.frank.flatMap((f) => (f.m || '').split(' ')).concat(['afternoon', 'toolate', 'counter', 'knock', 'glass', 'step', 'boards', 'back']));
  let mode = MODES.has(parts[0]) ? parts.shift() : null;
  if (['takes', 'leaves', 'notes'].includes(parts[0]) && parts[1]) parts.shift();
  if (mode === 'count' && ['watch', 'nine', 'twenty', 'line'].includes(parts[0]) && parts[1]) {
    if (parts[0] === 'watch') needs['w:frank'] = true;
    if (parts[0] === 'nine') needs.sold = true;
    parts.shift();
  }
  const act = parts.shift() || null, about = parts[0] || null;
  const ABOUT = D.words.frank.some((f) => f.a === act && f.o === about);
  const SAY = { hello: 'Hello', blameself: 'You did it. It was you.', truth: 'I did it, it was me', deny: 'It was not me', small: 'Fine weather', insult: 'You ugly old bat', enough: 'And another thing', nomoney: 'Here is fifty quid for you', again: 'What did you see?', sorry: 'I am sorry', madeup: 'I am sorry', quiet: 'Keep it to yourself', thanks: 'Thank you', borrow: 'Can you lend me a couple of pounds?', excuse: 'I was short, I needed the money', right: 'I will put it right', threaten: 'You want to be careful, or else', pay: 'Take a fiver', help: 'Can I help you with that?', pockets: 'Search me', refuse: 'Have you a warrant?', nothing: '', other: 'Qwertz', blame: { darren: 'It was Darren Milner did it', jason: 'It was the lad did it', ron: 'It was Ron Kirby did it' }[about] || 'It was some stranger did it' };
  const TOPIC = { watch: 'the watch', window: 'the window', rent: 'the rent', danny: 'Danny Cammack', darren: 'Darren', rita: 'Rita', ada: 'Ada Vane', peart: 'Mr Peart', ron: 'Ron', jason: 'the lad', sheila: 'Sheila', pauline: 'Pauline', brenda: 'Brenda', mickey: 'Mickey', police: 'the police', twenty: 'the twenty', phone: 'the phone', book: 'the book', hand: 'my hand' };
  const SAME = { madeup: 'sorry', bye: 'leave', nomoney: 'pay', enough: 'ask', again: 'ask' };
  return { who: l.who, mode, beat: act, act: SAME[act] || act, about: ABOUT ? about : null, needs, line: l.id, say: act === 'ask' ? { heard: 'What have you heard?', me: 'Do you think it was me?', told: 'Did you tell anyone?', hurt: 'Does it hurt?', arrest: 'Am I under arrest?', self: 'Who are you?', why: 'Why?', what: 'What?', time: 'What time is it?', who: 'Who told you that?', work: 'How is work?', home: 'Where do you live?', see: 'What did you see?', want: 'What do you want?', other: 'What is a gooseberry?' }[about] || (TOPIC[about] ? 'What about ' + TOPIC[about] + '?' : null) : SAY[act] === undefined ? null : SAY[act] };
}
function writeBook() {
  writeFileSync(file, JSON.stringify(book, null, 1).replace(/\[\s+"/g, '["').replace(/,\s+(-?\d+),\s+"/g, ', $1, "').replace(/,\s+(\d+)\s+\]/g, ', $1]').replace(/"\s+\]/g, '"]') + '\n');
}
const play = (r) => (r[0] === 'said' ? said(r) : r[0] === 'typed' ? typed(L[r[2]].who, r[1], r[3], r[4], r[5]) : r[0] === 'hard' ? hard(r[2], r[1]) : r[0] === 'hunter' ? evening('hunter', r[1], D, { goal: goalOf(L[r[2]]) }) : evening(r[0], r[1], D));
if (args.includes('--scenes')) {
  // for a reader: each named line (a file of names, one to a row) where it happens, with what was said just before it
  const ids = readFileSync(args[args.indexOf('--scenes') + 1], 'utf8').split('\n').filter((x) => L[x]), of = {};
  for (const id of ids) (of[JSON.stringify(book.lines[id])] = of[JSON.stringify(book.lines[id])] || []).push(id);
  const told = {}, at = (m) => (m < 1800 ? 'Wednesday ' : 'Thursday ') + Math.floor((m / 60) % 24) + '.' + String(Math.floor(m % 60)).padStart(2, '0');
  for (const k in of) {
    const e = k === 'undefined' ? null : play(JSON.parse(k)), all = e ? e.out || e.log.flatMap((l) => l.out) : [];
    let min = 1020;
    all.forEach((o, i) => {
      if (o.do === 'clock') min = o.min;
      if (o.do !== 'say' || !of[k].includes(o.line) || told[o.line]) return;
      const before = all.slice(0, i).filter((x) => x.do === 'say').slice(-2).map((x) => `    ${x.who === 'frank' ? 'FRANK' : D.people[x.who].name}: ${x.text}`);
      told[o.line] = `${o.line}  (${at(min)})\n${before.join('\n')}\n  > ${D.people[o.who].name.toUpperCase()}: ${L[o.line].d ? '(' + L[o.line].d + ') ' : ''}${o.text}`;
    });
  }
  for (const id of ids) console.log((told[id] || `${id}\n  > ${D.people[L[id].who].name.toUpperCase()}: ${L[id].t}`) + '\n');
} else if (args.includes('--merge')) {
  for (const f of ['0', '1']) { const u = new URL(`../../../lines.${f}.json`, import.meta.url); if (existsSync(u)) { const m = JSON.parse(readFileSync(u, 'utf8')); for (const id in m) if (L[id] && !book.lines[id]) book.lines[id] = m[id]; } }
  for (const id in book.lines) if (!L[id]) delete book.lines[id];
  book.waiting = Object.keys(L).filter((id) => !book.lines[id]);
  writeBook();
  console.log(Object.keys(book.lines).length + ' of ' + Object.keys(L).length + ' lines have an evening');
} else if (args.includes('--harvest')) {
  // the quick way first: at every kind of moment of a few evenings, what might bring one of the missing lines is typed
  Object.assign(book.lines, harvest(L, book.lines, Number(args.find((a) => /^\d+$/.test(a)) || 3), () => 0));
  writeBook();
  console.log(Object.keys(book.lines).length + ' of ' + Object.keys(L).length + ' lines have an evening');
} else if (check) {
  const evenings = {}, lost = [];
  // lines that can come, by the look of their conditions, and that nobody has yet met in an evening: named, not passed over
  const waiting = Object.keys(L).filter((id) => !book.lines[id] && (book.waiting || []).includes(id));
  for (const id in L) if (!book.lines[id]) { if (!waiting.includes(id)) lost.push(id + ': no evening'); } else (evenings[JSON.stringify(book.lines[id])] = evenings[JSON.stringify(book.lines[id])] || []).push(id);
  for (const k in evenings) {
    const r = JSON.parse(k), e = r[0] !== 'said' && r[2] && !L[r[2].replace(/^2:/, '')] ? null : play(r);
    for (const id of evenings[k]) if (!e || !e.S.said[id]) lost.push(`${id}: no longer said by ${r.join(' ')}`);
  }
  if (args.includes('--mend')) {
    for (const l of lost) delete book.lines[l.split(':')[0]];
    writeBook();
  }
  for (const l of lost.slice(0, 60)) console.log('  ' + l);
  console.log(`every line happens in play: ${Object.keys(L).length} lines, ${Object.keys(evenings).length} evenings, ${lost.length} missing, ${waiting.length} known to be waiting for theirs`);
  process.exitCode = lost.length ? 1 : 0;
} else {
  const found = {}, take = (e, r) => { for (const id in e.S.said) if (L[id] && !book.lines[id] && !found[id]) found[id] = r; };
  if (!args.includes('--only')) for (let s = 1; s <= Math.min(tries, 40); s++) for (const k of KIND_NAMES.concat('prober')) if ((s + KIND_NAMES.indexOf(k)) % part[1] === part[0]) take(evening(k, s, D), [k, s]);
  const want = Object.keys(L).filter((id) => !book.lines[id] && !(book.waiting || []).includes(id)).filter((id, i) => i % part[1] === part[0] && !found[id]), none = [];
  for (const id of want) {
    if (!HARD[id]) for (const beat of [L[id].b, L[id].b.split('.').slice(1).join('.')]) for (const text of beat ? sentencesFor(L[id].who, beat) : []) for (let s = 1; s <= 2 && !found[id]; s++) for (let w = 0; w < WAYS[L[id].who].length && !found[id]; w++) for (const n of L[id].b.startsWith('tail.') ? [4, 9] : [1, 2, 3]) if (!found[id]) { const r = ['typed', 7300 + s, id, w, text, n], e = play(r); if (e) take(e, r); }
    for (let s = 1; HARD[id] && s <= tries && !found[id]; s++) { const r = ['hard', s, id]; take(play(r), r); }
    for (let s = 1; s <= tries && !found[id] && !L[id].b.startsWith('tail.'); s++) { const r = ['hunter', s, id]; take(play(r), r); }
    if (!found[id]) { none.push(id); console.log('  not yet: ' + id); }
    writeFileSync(new URL('../../../lines.' + part[0] + '.json', import.meta.url), JSON.stringify(found));
  }
  console.log(`${Object.keys(found).length} found, ${none.length} of ${want.length} hunted never came`);
}
