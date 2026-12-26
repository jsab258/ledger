// The proof under everything else: who saw, who was told, by whom, and what changed on the way.
//   node check/facts-proof.mjs [evenings]
// facts.js makes one row of every telling. This file shares no code with it: for each row it goes to the rules' own records
// and asks whether that one holds it, from that mouth, at that minute, with that name and those parts, and whether nobody is
// left out. At the end it spoils rows on purpose and must catch it.
import { chance, KIND_NAMES } from './chance.mjs';
import { open, accounts } from '../facts.js';

const all = (S) => Object.values(S.holds).flat();
function name(h, by) { // whom he takes it to have been
  if (h.shaken || !h.by) return h.how === 'guess' && !h.by ? 'either' : h.rung > 1 ? 'a man' : 'no name';
  if (h.by !== 'frank' || h.how === 'guess') return h.by;
  return h.sure >= by.name ? 'frank' : h.sure >= by.firm ? 'the firm' : 'a man';
}
// what is wrong with a row, or nothing
export function faults(e, a, r) {
  const S = e.state, bad = [], h = all(S).find((x) => x.id === r.h.id), ev = S.events.find((x) => x.id === r.h.ev);
  if (!h || h.who !== r.who) return ['he does not hold it'];
  if (!ev || !a.kinds.includes(ev.kind) || !a.ids.includes(ev.id)) bad.push('of another event');
  if (r.min !== h.min || h.min < ev.min - 0.01) bad.push('the minute');
  if (r.by !== name(h, e.first.by)) bad.push('the name');
  if (h.how === 'told') {
    const src = all(S).find((x) => x.id === h.fromHold);
    if (!r.via) bad.push('no road');
    if (!src || src.who !== h.from || src.ev !== h.ev || src.min > h.min + 0.01) bad.push('the teller did not have it');
    const met = S.told.some((t) => t.a === h.from && t.b === r.who && t.ev === h.ev && Math.abs(t.min - h.min) < 0.01), law = r.who === 'haigh' && S.events.some((x) => ['called', 'signed'].includes(x.kind) && x.by === h.from && Math.abs(x.min - h.min) < 0.01), desk = h.from === 'danny' && ['sheila', 'pauline', 'ron'].includes(r.who) && (S.did.dannycame || S.did.dannymissed);
    if (r.via && !{ met, rang: law, signed: law, counter: desk, told: !met && !law && !desk }[r.via.how]) bad.push('the road');
    // a part is as the teller had it, or it is on the list of what was lost on the way
    // (his own hour he may have had better since: only an hour that has gone into the night counts as changed)
    if (src) for (const p in h.slots) if (src.slots[p] !== undefined && src.slots[p] !== h.slots[p] && !h.lost.includes(p) && !(p === 'when' && typeof h.slots.when === 'number')) bad.push('changed and nobody knows where: ' + p);
  } else if (r.via) bad.push('a road where nobody told him');
  // wrong is what is not as it was, and all of it
  const was = { how: a.key === 'window' ? S.things.how : ev.how, took: a.key === 'window' ? (S.events.find((x) => x.id === S.things.deed).took || 'nothing') : undefined, hit: ev.hit, sum: ev.sum, words: a.kind === 'want' ? S.want.words || 'gist' : undefined };
  for (const p of ['how', 'took', 'hit', 'sum']) {
    const has = r.slots[p], off = has !== undefined && was[p] !== undefined && has !== was[p];
    if (off && r.wrong[p] !== has && !(a.kind === 'blow' && a.events.length > 1)) bad.push('wrong and not said: ' + p);
    if (r.wrong[p] !== undefined && !off) bad.push('said wrong and is right: ' + p);
    if (has !== undefined && h.slots[p] !== has && !(p === 'took' && r.who === 'brenda')) bad.push('not what he holds: ' + p);
  }
  if ((r.wrong.when === 'small hours') !== (h.slots.when === 'small hours')) bad.push('the hour');
  if (!r.knew && S.ledger.some((l) => l.key === 'knows:' + r.who) && ['window'].includes(a.kind)) bad.push('Frank did know');
  return bad;
}
export function whole(e, a) { // nobody left out, nobody put in
  const have = Object.keys(e.state.holds).filter((w) => e.state.holds[w].some((h) => a.ids.includes(h.ev)));
  return have.length === a.people.length && have.every((w) => a.people.includes(w)) && a.missed.every((w) => !have.includes(w));
}
if (process.argv[1] && process.argv[1].endsWith('facts-proof.mjs')) {
  const many = Number(process.argv[2] || 400);
  let rows = 0, told = 0, wrong = 0, accs = 0, spoilt = 0, caught = 0, roll = 7;
  const bad = [], rnd = (n) => { roll = (roll * 48271) % 2147483647; return roll % n; };
  for (let i = 0; i < many; i++) {
    const e = chance(KIND_NAMES[i % KIND_NAMES.length], 5000 + i);
    for (const a of accounts(open(e))) {
      accs++;
      if (!whole(e, a)) bad.push([e.name, a.key, 'somebody left out or put in']);
      for (const r of a.rows) {
        rows++;
        if (r.via) told++;
        if (Object.keys(r.wrong).length) wrong++;
        for (const b of faults(e, a, r)) bad.push([e.name, a.key, r.who, b]);
        // spoil it
        const s = Object.assign({}, r, { slots: Object.assign({}, r.slots), wrong: Object.assign({}, r.wrong) }), k = rnd(5);
        if (k === 0) s.who = ['ada', 'peart', 'brenda', 'danny'].find((w) => w !== r.who);
        else if (k === 1) s.min = r.min + 1 + rnd(60);
        else if (k === 2) s.by = r.by === 'frank' ? 'the firm' : 'frank';
        else if (k === 3) s.via = r.via ? null : { how: 'met' };
        else if (r.wrong.when) delete s.wrong.when; else s.wrong.when = 'small hours';
        spoilt++;
        if (faults(e, a, s).length) caught++;
      }
    }
  }
  console.log(many + ' evenings, ' + accs + ' things that went round, ' + rows + ' rows: ' + told + ' tellings, ' + wrong + ' with something wrong in them.');
  console.log(bad.length + ' not proved. ' + spoilt + ' spoilt on purpose, ' + caught + ' caught.');
  for (const b of bad.slice(0, 12)) console.log('  ' + b.join(' | '));
  process.exit(bad.length || caught < spoilt ? 1 : 0);
}
