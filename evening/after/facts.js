// What happened, read out of the rules' own state and out of what was put out while he played. Nothing is guessed here:
// each thing found carries, under rests, the names of the records it was read from ('hold:h97', 'log:182'), and
// check/proof.mjs goes back to those records and proves the sentence made of it.
import { EVERYBODY } from './words.js';

const ROOTS = ['saw', 'heard', 'found', 'party'];
const GLASS = /\b(window|windows|glass|pane|elbow|brick)\b/i;

export function open(evening) {
  const S = evening.state, log = evening.log || [], first = evening.first || {}, by = first.by || { name: 0.5, firm: 0.3, rent: 1800 };
  const F = { evening, S, log, first, by, D: S.did || {}, whole: log.length > 0 };
  F.event = (id) => S.events.find((e) => e.id === id) || null;
  F.events = (kind, test) => S.events.filter((e) => e.kind === kind && (!test || test(e)));
  F.held = (who) => S.holds[who] || [];
  F.hold = (who, id) => F.held(who).find((h) => h.id === id) || null;
  F.line = (key) => S.ledger.find((l) => l.key === key) || null;
  F.lines = (start) => S.ledger.filter((l) => l.key.startsWith(start));
  F.deed = F.event(S.things.deed);
  F.says = (test, from) => log.findIndex((l, i) => i >= (from || 0) && l.do === 'say' && l.who !== 'frank' && test(l));
  F.end = S.min;
  return F;
}

// ---------- what a name in somebody's head is still worth (as rules/minds.js has it) ----------
export function believes(F, h) {
  if (!h) return null;
  if (h.shaken || !h.by) return h.rung > 1 ? 'a man' : 'no name';
  if (h.by !== 'frank') return h.by;
  if (h.how === 'guess') return 'frank';
  return h.sure >= F.by.name ? 'frank' : h.sure >= F.by.firm ? 'the firm' : 'a man';
}
const WORTH = { frank: 5, darren: 4, 'the firm': 3, 'a man': 2, 'no name': 1 };

// ---------- has Frank been told? ----------
// tokens: 'k:window|k:owned !k:frank' as the words ask for them. What is asked for with ! was not claimed.
const asks = (l) => ((l.c || '') + ' ' + (l.i || '')).split(/[ |]/).filter((t) => t && t[0] !== '!');
// Somebody who has it said something of it to him, or it stands in his Ledger that they know, or a third one said so.
export function knewOf(F, who, kinds, since, about) {
  const from = since === undefined ? 0 : Math.floor(since);
  if (kinds.some((k) => ['window', 'owned', 'blow', 'sold'].includes(k))) {
    const l = F.S.ledger.find((x) => x.key === 'knows:' + who || x.key === 'knows:' + who + '/sure');
    if (l) return 'ledger:' + l.key;
  }
  const said = F.says((l) => l.who === who && l.min >= from && (asks(l).some((t) => { const p = t.split(':'); return (p[0] === 'k' && kinds.includes(p[1].split(/[>=?]/)[0])) || (['from', 'names'].includes(p[0]) && (p.length < 3 || kinds.includes(p[2]))); }) || (kinds.includes('window') && GLASS.test(l.text)) || (about && l.text.includes(about))));
  if (said >= 0) return 'log:' + said;
  // somebody else names this one as a mouth it came from
  const third = F.S.ledger.find((l) => l.fill && l.fill.from === who && l.min >= from);
  if (third) return 'ledger:' + third.key;
  const named = F.says((l) => l.who !== who && l.min >= from && asks(l).some((t) => t.startsWith('from:' + who + ':') && kinds.includes(t.split(':')[2])));
  return named >= 0 ? 'log:' + named : null;
}

// ---------- an account: one thing that went round, and who has it ----------
// Of everything one of them holds about it, the one that gave them what they believe now: the best name, the earliest.
function chosen(F, who, ids) {
  let got = null, worth = 0;
  const list = F.held(who).filter((h) => ids.includes(h.ev));
  const names = list.some((h) => h.how !== 'guess' && believes(F, h) === 'frank');
  for (const h of list) {
    if (names && h.how === 'guess') continue; // who knows no longer guesses
    const w = (WORTH[believes(F, h)] || 4) + (h.how === 'guess' ? 0.5 : 0);
    if (!got || w > worth || (w === worth && h.min < got.min)) {
      got = h;
      worth = w;
    }
  }
  return got;
}
// By what road: the telephone and the signature are not in S.told, nor is what Danny said out loud over the counter.
export function road(F, who, h) {
  if (h.how !== 'told') return null;
  const i = F.S.told.findIndex((t) => t.a === h.from && t.b === who && t.ev === h.ev && Math.abs(t.min - h.min) < 0.001);
  if (i >= 0) return { how: 'met', where: F.S.told[i].where, rests: 'told:' + i };
  if (who === 'haigh') {
    const e = F.S.events.find((x) => ['called', 'signed'].includes(x.kind) && x.by === h.from && Math.abs(x.min - h.min) < 0.001);
    if (e) return { how: e.kind === 'called' ? 'rang' : 'signed', rests: 'event:' + e.id };
  }
  if (h.from === 'danny' && ['sheila', 'pauline', 'ron'].includes(who) && (F.S.danny || F.D.dannymissed)) return { how: 'counter', rests: F.D.dannycame ? 'did:dannycame' : 'did:dannymissed' };
  return { how: 'told', rests: 'hold:' + h.id };
}
// What of a telling is not as it was. A part he was never told is no mistake.
function wrongs(slots, truth) {
  const w = {}, h = { slots };
  for (const part of ['how', 'took', 'hit', 'sum', 'words']) if (h.slots[part] !== undefined && truth[part] !== undefined && h.slots[part] !== truth[part]) w[part] = h.slots[part];
  if (h.slots.when === 'small hours') w.when = 'small hours';
  return w;
}
// One line for each telling that mattered: when it first came to somebody, and, where that was another time, when he was
// given what he believes now. Everything on a line is of that telling and no other.
export function account(F, key, kinds, events, truth) {
  const ids = events.map((e) => e.id), rows = [], final = {};
  for (const who of EVERYBODY) {
    const h = chosen(F, who, ids);
    if (!h) continue;
    const mine = F.held(who).filter((x) => ids.includes(x.ev)).sort((a, b) => a.min - b.min || (ROOTS.includes(b.how) ? 1 : 0) - (ROOTS.includes(a.how) ? 1 : 0)), f = mine[0].min < h.min ? mine[0] : h;
    final[who] = beliefOf(F, h);
    for (const x of f === h ? [h] : [f, h]) {
      const via = road(F, who, x), ev = F.event(x.ev);
      // done or said to their own face by him, or by Danny over the counter with him stood there: he knows that they know
      const face = x.how === 'party' && ev.by === 'frank' ? 'event:' + x.ev : F.D.dannycame && via && via.how === 'counter' ? 'did:dannycame' : null, knew = face || knewOf(F, who, kinds, x.min), slots = Object.assign({}, x.slots), rests = [];
      // what Brenda leaves out she fills in when she tells it to him: that he had nothing
      if (F.S.brenda && F.S.brenda.hold === x.id && slots.took === undefined && truth.took) {
        const i = F.says((l) => l.who === 'brenda' && /^ride\.story/.test(l.beat || '') && /nothing at all/.test(l.text));
        if (i >= 0) { slots.took = 'nothing'; rests.push('log:' + i); }
      }
      rows.push({ who, h: x, ev, via, min: x.min, slots, again: x !== f, last: x === h, by: beliefOf(F, x), wrong: wrongs(slots, truth), knew, rests: ['hold:' + x.id, 'event:' + x.ev].concat(via ? [via.rests] : [], rests, knew ? [knew] : []) });
    }
  }
  rows.sort((a, b) => a.min - b.min || (ROOTS.includes(b.h.how) ? 1 : 0) - (ROOTS.includes(a.h.how) ? 1 : 0) || Number(a.h.id.slice(1)) - Number(b.h.id.slice(1)));
  return { key, kinds, events, ids, truth, rows, final, people: Object.keys(final), missed: EVERYBODY.filter((w) => !final[w]) };
}
const beliefOf = (F, h) => (h.how === 'guess' && !h.by ? 'either' : believes(F, h));
// Every account of the evening that had more than one mouth, the heaviest first.
const WEIGHT = { window: 100, blow: 60, wire: 40, crash: 24, want: 22, threat: 20, sold: 18, taken: 16, blame: 15, message: 12, debt: 10, twenty: 8, bribe: 8, tea: 7, help: 6, indoors: 6, stoodup: 5 };
export function accounts(F) {
  const S = F.S, list = [];
  if (F.deed) {
    const events = [F.deed].concat(F.events('owned'));
    list.push(account(F, 'window', ['window', 'owned'], events, { how: F.deed.how, took: F.deed.took || 'nothing' }));
  }
  const on = {};
  for (const e of F.events('blow')) (on[e.on] = on[e.on] || []).push(e);
  for (const who in on) list.push(Object.assign(account(F, 'blow:' + who, ['blow'], on[who], { how: on[who].length === 1 ? on[who][0].how : undefined }), { on: who }));
  for (const kind of ['wire', 'crash', 'want', 'threat', 'sold', 'taken', 'blame', 'message', 'debt', 'twenty', 'bribe', 'tea', 'help', 'indoors', 'stoodup']) {
    const all = F.events(kind);
    if (!all.length) continue;
    // of several of one kind, the one that got furthest
    const one = all.map((e) => account(F, kind + ':' + e.id, [kind], [e], kind === 'crash' ? { hit: e.hit } : kind === 'bribe' ? { sum: e.sum } : kind === 'want' ? { words: S.want.words || 'gist' } : {})).sort((a, b) => b.people.length - a.people.length)[0];
    list.push(Object.assign(one, { on: one.events[0].on || null }));
  }
  return list.filter((a) => a.rows.length).map((a) => Object.assign(a, { kind: a.key.split(':')[0], weight: WEIGHT[a.key.split(':')[0]] * (a.key === 'window' ? 1 : 0.5 + a.people.length / 11) })).sort((a, b) => b.weight - a.weight);
}

// ---------- who stood at a window when, as it was put out ----------
export function atGlass(F, who) {
  const list = [];
  F.log.forEach((l, i) => {
    if (l.do !== 'person' || l.who !== who) return;
    if (l.what === 'takes a place at the window') list.push({ min: l.min, there: true, i });
    if (l.what === 'leaves the window') list.push({ min: l.min, there: false, i });
  });
  return list;
}

// Who saw a thing done with their own eyes.
export function saw(F, ev) {
  if (!ev) return [];
  return ['ada', 'peart', 'jason', 'darren', 'rita', 'haigh', 'pauline', 'brenda', 'sheila', 'ron', 'danny'].map((who) => ({ who, h: F.held(who).find((h) => h.ev === ev.id && h.how === 'saw') })).filter((x) => x.h);
}
// Did somebody ever pass on any of these?
export const passedOn = (F, who, ids) => Object.keys(F.S.holds).some((w) => F.S.holds[w].some((h) => h.from === who && ids.includes(h.ev)));
