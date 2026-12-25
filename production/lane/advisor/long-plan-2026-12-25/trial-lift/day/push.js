// A matter left over from another day. Whoever was wronged, or saw it, pushes it in his own way (data/days.json, push): a
// price and an hour, a word before others, the constable, or that it be made good. At its hour it comes to a head, and what
// he answers settles it or turns it into the next. No person is named here; what they are like is in the numbers.
import { happened, hold, heldBy, eventOf } from './minds.js';
import { meet } from './travel.js';
import { yields } from './witness.js';
import { flow, glassLeft } from './money.js';
import { noteDown } from './ledger.js';
import { put, at, later, warm, person, moment, nearby, sumWords, clockWords, nameOf } from './stage.js';
import { threatens, watchGoes } from './deeds.js';
import { rowAt, carried } from './breakins.js';
import { openTalk, endTalk } from './talk.js';

export const numbersOn = (S, D) => (S.day ? Object.assign({}, D.numbers, { day: Object.assign({}, D.numbers.day, D.days.hours) }) : D.numbers);
const atHis = (X) => ['mickeys', 'rank'].includes(X.S.frank.at);
const facing = (S) => (S.heads || []).find((h) => h.state === 'faced');
const hisThing = (X, h) => carried(X.S, X.D).find((p) => rowAt(X.D, p).owner === h.who);
// An entry that names the entries it comes from.
const entry = (S, page, key, line, fill, because) => Object.assign(noteDown(S, page, key, { line, fill }), { because: because.filter((k) => S.ledger.some((l) => l.key === k)) });
const roots = (S, who, ev) => S.ledger.filter((l) => l.past && ((l.deed || '') === ev.id || l.key.split('/').some((k) => k.split(':').includes(who) && !k.startsWith('fare') && !k.startsWith('heads')))).map((l) => l.key);

// ---------- who has something against him, and how he goes about it ----------
export function matters(X) {
  const { S, D, N } = X, Q = D.days, P = S.past, list = [];
  for (const ev of P.events) if (Q.deeds[ev.kind] && ev.by === 'frank') for (const who in P.holds) {
    const h = heldBy(P, who).filter((x) => x.ev === ev.id && x.by === 'frank' && !x.shaken && x.sure >= N.sure.nameHoldsFrom).sort((a, b) => b.sure - a.sure)[0], his = ev.on === who, r = P.resolve[who], M = S.people[who];
    if (!h || !(his || h.how === 'saw') || who === 'frank' || who === Q.officer || D.people[who].ownFirm || M.afraid || M.did.madeup) continue;
    if ((his && ev.kind === 'window' && (P.did.square || S.sums.some((x) => x.to === who))) || (r && r.ev === ev.id && (r.kept || (r.stage === 'stopped' && !M.paid)))) continue; // it is settled, or he gave his word
    const signed = P.did['signed:' + who] && !P.did.arrested, ways = Object.keys(Q.push).map((t) => ({ t, s: Object.keys(Q.push[t].by).reduce((n, k) => n + Q.push[t].by[k] * N.people[who][k], 0) + (t === 'law' ? (signed ? 1 : P.did.arrested ? -1 : 0) : 0) + (t === 'price' && M.paid ? 1 : 0) })).sort((a, b) => b.s - a.s);
    list.push({ who, ev: ev.id, hold: h.id, how: h.how, rung: h.rung, his, ways: ways.map((w) => w.t), heavy: Q.deeds[ev.kind] * h.sure + (his ? 1 : 0) });
  }
  list.sort((a, b) => b.heavy - a.heavy || (a.who < b.who ? -1 : 1));
  const heads = [];
  for (const m of list) {
    const way = m.ways.find((t) => !heads.some((h) => h.way === t));
    if (heads.length >= Q.atMost || !way || heads.some((h) => h.who === m.who)) continue;
    const glass = m.his && eventOf(P, m.ev).kind === 'window', pence = glass ? glassLeft(S, N, m.who) : Math.round((N.witness[Q.price.witness] * (1 + N.people[m.who].greed)) / N.money.pound) * N.money.pound;
    heads.push({ n: heads.length, who: m.who, ev: m.ev, hold: m.hold, how: m.how, rung: m.rung, way, pence, hour: Q.push[way].hour, with: Q.push[way].officer ? Q.officer : m.who, state: 'set' });
  }
  return { heads, list };
}
const fillsOf = (X, h) => { const ev = eventOf(X.S.past, h.ev); return { who: nameOf(X.D, h.with), price: sumWords(h.pence, X.D), hour: clockWords(h.hour, X.D), deed: X.D.days.deedSaid[ev.kind].replace('{on}', ev.on === h.with ? 'me' : nameOf(X.D, ev.on)).replace("me's", 'my'), sold: h.sold || '' }; };
const puts = (t, F) => t.replace(/\{([a-z]+)\}/g, (_, k) => F[k]).replace(/(^\[|[.?!] )([a-z])/g, (_, a, b) => a + b.toUpperCase());
export function speak(X, who, beat, F) {
  X.S.said['day.' + beat + X.S.day + who] = X.S.min;
  put(X, { do: 'say', who, line: 'day.' + beat, beat: 'head.' + beat, text: puts(X.D.days.lines[beat], F), aloud: 'talk' });
}
// ---------- the hours ----------
export const DAY = {
  word(X, n) {
    const S = X.S, h = S.heads[n], P = S.past, way = X.D.days.push[h.way];
    if (way.officer && !heldBy(P, h.with).some((x) => x.ev === h.ev && x.by === 'frank')) { const H = heldBy(P, h.who).find((x) => x.id === h.hold); hold(P, h.with, eventOf(P, h.ev), { how: 'told', from: h.who, fromHold: H.id, by: H.by, sure: H.sure, hop: H.hop + 1, slots: H.slots }, X.N); }
    if (way.aloud || h.state !== 'set') return; // he says nothing beforehand
    if (!atHis(X) && S.min + X.D.days.waits < h.hour) return void later(X, X.D.days.waits, 'word', n); // it lies there until he comes in
    put(X, { do: 'thing', thing: 'note', is: h.with, text: puts(X.D.days.lines[h.way + '.word'], fillsOf(X, h)) });
    entry(S, 'open', S.day + '/word:' + n, 'day.word', Object.assign(fillsOf(X, h), { what: way.wants ? sumWords(h.pence, X.D) : 'a call' }), (h.after ? [h.after] : []).concat(roots(S, h.who, eventOf(P, h.ev))));
    X.stops = true;
  },
  head(X, n) {
    const S = X.S, h = S.heads[n], P = person(X, h.with);
    if (h.state !== 'set' || P.gone) return;
    h.state = 'here';
    P.put = { at: atHis(X) ? S.frank.at : 'rank', until: S.min + X.D.days.waits };
    put(X, { do: 'person', who: h.with, what: 'comes to Mickey\'s door and stands there' });
    later(X, X.D.days.waits, 'headOver', n);
    X.stops = true;
  },
  headOver: (X, n) => X.S.heads[n].state === 'here' && settled(X, X.S.heads[n], 'missed'),
  weigh(X) {
    const S = X.S, L = X.D.days.leaves;
    for (const who of X.D.days.men) {
      const P = person(X, who), seen = {};
      if (P.gone) continue;
      for (const [V, was] of [[S.past, true], [S, false]]) for (const h of heldBy(V, who)) { const ev = eventOf(V, h.ev); if (L[h.kind] && (h.kind !== 'soldout' || ev.on === who)) seen[ev.id] = { ev, was, by: L[h.kind] * (ev.on === who ? 1 + 1 : 1) }; }
      const all = Object.values(seen), left = P.regard - all.reduce((n, s) => n + s.by, 0) - (S.unpaid ? L.unpaid : 0);
      if (left >= L.bar) continue;
      P.gone = S.min;
      const why = happened(S, 'left', { by: who, on: null, because: all.map((s) => s.ev.id) });
      for (const w of nearby(X, 'rank', who)) hold(S, w, why, { how: 'saw', by: who, sure: X.N.sure.known }, X.N);
      if (atHis(X)) speak(X, who, S.unpaid ? 'left.unpaid' : 'left', {});
      put(X, { do: 'person', who, what: 'puts the keys on the counter and goes' });
      entry(S, 'open', 'left:' + who, 'day.left', { who }, all.flatMap((s) => (s.ev.entry ? [s.ev.entry] : S.ledger.filter((l) => l.past === s.was && l.key.includes(s.ev.kind + ':' + s.ev.on)).map((l) => l.key))).concat(S.unpaid ? ['unpaid'] : []));
      moment(X, who + ' left him');
    }
  },
  sumDue(X) {
    const S = X.S;
    for (const s of S.sums) if (!s.paid && !(s.why === 'wages' && X.D.days.men.every((w) => person(X, w).gone))) { // nobody left to pay
      const head = s.head === undefined ? null : S.heads[s.head];
      if (S.frank.pence >= s.pence) pays(X, s);
      else if (!head && s.why === 'wages') { S.unpaid = true; entry(S, 'day', 'unpaid', 'day.unpaid', {}, ['wages'].concat(S.ledger.filter((l) => l.key.startsWith('head:') && l.line === 'day.paid').map((l) => l.key))); } else { warm(X, s.to, -X.N.word.lieCosts); entry(S, 'day', 'owed:' + s.to, 'day.owed', { who: s.to }, s.because || (head ? ['head:' + s.head] : [])); if (head) aloud(X, head); }
    }
  },
  dayOver(X) { X.S.over = true; X.S.ending = 'day'; put(X, { do: 'end', paid: !X.S.unpaid, short: 0, owed: X.S.sums.filter((s) => !s.paid) }); }
};
function pays(X, s) {
  s.paid = true;
  flow(X.S, s.pence, 'frank', s.to, s.why);
  put(X, { do: 'purse', pence: X.S.frank.pence });
  entry(X.S, 'day', 'paid:' + s.to, s.why === 'wages' ? 'day.wages' : 'day.paid', { who: s.to, price: sumWords(s.pence, X.D) }, s.because || (s.head === undefined ? ['wages'] : ['head:' + s.head]));
}
// Said so that whoever is there has it, and carries it on.
function aloud(X, h) {
  const S = X.S, ev = happened(S, 'calledout', { by: h.who, on: 'frank', at: S.frank.at, because: [h.ev], entry: 'called:' + h.n });
  hold(S, h.who, ev, { how: 'party', by: h.who }, X.N);
  if (atHis(X)) for (const w of nearby(X, S.frank.at, h.who)) hold(S, w, ev, { how: 'heard', by: h.who, sure: X.N.sure.heardSaid }, X.N);
  entry(S, 'day', 'called:' + h.n, 'day.called', { who: h.who }, [S.day + '/word:' + h.n, 'head:' + h.n].concat(roots(S, h.who, eventOf(S.past, h.ev))));
}
// ---------- the head ----------
export function headHere(X) {
  const S = X.S, h = (S.heads || []).find((x) => x.state === 'here');
  if (!h || !atHis(X)) return false;
  h.state = 'faced';
  person(X, h.with).put.at = S.frank.at;
  openTalk(X, h.with, 'head');
  return true;
}
// What he knows that the one before him does not: the heaviest first.
function toSell(X, h) {
  const S = X.S, Q = X.D.days.sells, list = [];
  for (const V of [S.past, S]) for (const ev of V.events) if (Q[ev.kind] && !(Q[ev.kind].lawKnows && h.with === X.D.days.officer) && ev.by !== h.with && ev.on !== h.with && S.ledger.some((l) => l.key.split('/').some((k) => k.startsWith(Q[ev.kind].key))) && !heldBy(V, h.with).some((x) => x.ev === ev.id)) list.push({ V, ev, worth: Q[ev.kind].worth });
  return list.filter((x) => x.worth >= X.D.days.sellsFrom).sort((a, b) => b.worth - a.worth)[0] || null;
}
const marksOf = (X, h) => (X.S.talk.marks = { 'head:canpay': X.S.frank.pence >= h.pence, 'head:wants': true, 'head:has': !!hisThing(X, h), 'head:sells': !!toSell(X, h) });
export const HEAD = {
  opens(X) {
    const h = facing(X.S);
    marksOf(X, h);
    speak(X, h.with, h.way + '.open', fillsOf(X, h));
    if (X.D.days.push[h.way].aloud) aloud(X, h);
  },
  answer(X, A) {
    const S = X.S, N = X.N, h = facing(S), M = person(X, h.with), eyes = ['saw', 'party'].includes(h.how), does = (beat, how) => { speak(X, h.with, beat, fillsOf(X, h)); if (how) settled(X, h, how); return true; };
    if (A.act === 'h.pay') { flow(S, h.pence, 'frank', h.who, 'head'); put(X, { do: 'purse', pence: S.frank.pence }); warm(X, h.who, N.word.smallKindness); M.paid += h.pence; return does('pay', 'paid'); }
    if (A.act === 'h.hour') {
      if (S.past.people[h.who].did.promised || M.did.caughtlie || S.past.did.glassowed) return does('hour.no');
      S.sums.push({ to: h.who, pence: h.pence, at: X.D.days.sum.at, why: 'head', head: h.n });
      return does('hour', 'hour');
    }
    if (A.act === 'h.give') { watchGoes(X, h.with === h.who ? h.who : 'police', hisThing(X, h)); warm(X, h.who, N.word.rightAdds); return does('give', 'gave'); }
    if (A.act === 'h.lie') {
      const man = X.D.days.men.find((w) => nearby(X, S.frank.at, h.with).includes(w) && person(X, w).regard >= X.D.days.backs), ok = h.with === h.who && !eyes ? true : !!man && h.rung < N.sight.knownRung; // one of his own has to stand by him, and nobody who was looking at his face is talked out of it
      if (man) warm(X, man, -N.word.rudeness);
      if (!ok) { warm(X, h.with, -N.word.lieCosts); M.did.caughtlie = true; h.caught = true; return does(eyes && h.with === h.who ? 'lie.caught' : 'lie.told'); }
      for (const x of heldBy(S.past, h.who)) if (x.ev === h.ev) x.shaken = true;
      return does('lie', 'lie');
    }
    if (A.act === 'h.lean') { const ev = S.events.length; return threatens(X, h.with) && h.with === h.who ? does('lean', 'lean') : (S.events[ev].entry = 'head:' + h.n, does('lean.no', 'lean.no')); }
    if (A.act === 'h.sell') {
      const g = toSell(X, h), mine = hold(g.V, 'frank', g.ev, { how: 'party', by: g.ev.by }, N);
      hold(g.V, h.with, g.ev, { how: 'told', from: 'frank', fromHold: mine.id, by: g.ev.by, sure: N.sure.heardSaid, hop: 1 }, N);
      if (g.ev.by !== 'frank') hold(S, h.with, happened(S, 'soldout', { on: g.ev.by, because: [g.ev.id], entry: 'head:' + h.n }), { how: 'party', by: 'frank' }, N);
      h.sold = X.D.days.soldSaid[g.ev.kind].replace('{by}', nameOf(X.D, g.ev.by));
      return does('sell', 'sell');
    }
    return A.act === 'h.no' ? does('no', 'no') : false;
  },
  ended: (X) => { if (facing(X.S)) settled(X, facing(X.S), 'no'); }
};
function settled(X, h, how) {
  const S = X.S, way = X.D.days.push[h.way];
  h.state = 'done';
  h.outcome = how;
  entry(S, 'day', 'head:' + h.n, 'day.' + how, Object.assign(fillsOf(X, h), { who: h.with }), [S.day + '/word:' + h.n].concat(way.aloud ? ['called:' + h.n] : []));
  moment(X, h.with + ' ' + h.way + ': ' + how);
  if (person(X, h.with).put) person(X, h.with).put.until = S.min;
  if (S.talk) endTalk(X);
  if (!['no', 'missed', 'lean.no'].includes(how)) return;
  warm(X, h.who, -X.N.word.failedCosts);
  if (way.officer && how !== 'missed') { hold(S, h.with, happened(S, 'taken', { by: h.with, on: null, entry: 'head:' + h.n }), { how: 'party', by: h.with }, X.N); X.skipTo = S.min + X.N.constable.ownedUpHome; X.skipWhy = 'station'; return; }
  turns(X, h);
}
// It goes on another way: before others there and then, or at the next one's hour.
function turns(X, h) {
  const S = X.S, way = X.D.days.push[h.way], next = way.turns && !h.turned && X.D.days.push[way.turns];
  if (!next || S.heads.some((x) => x.way === way.turns)) return false;
  if (next.aloud) return aloud(X, h) || true;
  if (next.hour <= S.min) return false;
  S.heads.push(Object.assign({}, h, { n: S.heads.length, way: way.turns, turned: true, state: 'set', hour: next.hour, with: next.officer ? X.D.days.officer : h.who, after: 'head:' + h.n }));
  at(X, S.min + X.D.days.wordAfter, 'word', S.heads.length - 1);
  at(X, next.hour, 'head', S.heads.length - 1);
  return true;
}
// ---------- what else a day has: a fare off the rank, the men's money, and yesterday's news still going round ----------
export function dayHands(X) {
  const S = X.S, F = X.D.days.fare, W = X.D.days.sum, s = S.sums.find((x) => x.why === 'wages'), list = [];
  if (S.frank.at === 'rank' && S.min < F.until && S.fares < F.atMost) list.push({ act: 'fare', on: null });
  if (atHis(X) && !s.paid && S.min >= W.payFrom && S.min < W.at && S.frank.pence >= s.pence) list.push({ act: 'paymen', on: null });
  return list;
}
export function dayDoes(X, act, spend, goes) {
  const S = X.S, F = X.D.days.fare;
  if (act === 'paymen') pays(X, S.sums.find((x) => x.why === 'wages'));
  if (act !== 'fare') return 0;
  S.fares += 1;
  S.frank.at = 'fairview';
  goes(F.minutes);
  S.frank.at = 'rank';
  flow(S, F.pence, 'a man off the boats', 'frank', 'fare');
  put(X, { do: 'purse', pence: S.frank.pence });
  entry(S, 'day', 'fare:' + S.fares, 'day.fare', {}, []);
  return 0;
}
// The past is a small state of its own, and the rule by which people meet runs on it unchanged.
export const elsewhereNow = (X, m) => !!X.S.day && [m.a, m.b].some((w) => person(X, w).gone || X.S.heads.some((h) => h.with === w && ['here', 'faced'].includes(h.state)));
export function oldNews(X, m) {
  if (!X.S.day) return [];
  const S = X.S, P = S.past;
  P.min = S.min;
  const told = meet(P, X.D, m);
  // whom he had talked out of it has it again from somebody else: the lie is undone, and it goes on
  for (const h of S.heads) if (h.outcome === 'lie' && !h.undone && [m.a, m.b].includes(h.who) && heldBy(P, h.who).some((x) => x.ev === h.ev && x.by === 'frank' && !x.shaken && x.min === P.min)) { h.undone = true; person(X, h.who).did.caughtlie = true; warm(X, h.who, -X.N.word.lieCosts); if (turns(X, h)) moment(X, h.who + ' found out he had lied'); }
  return told;
}
