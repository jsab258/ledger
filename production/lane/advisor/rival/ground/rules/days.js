// Another evening out of the whole state of the last. The clock is put back by a day, so that every hour of the timetable
// means again what it meant; what people hold goes over into the past, a small state of its own (S.past), and the marks of
// the evening with it, but for those that stand for good (data/days.json, ever).
import { copy } from './base.js';
import { at, put } from './stage.js';
import { noteDown } from './ledger.js';
import { hours, offer } from './evening.js';
import { matters, numbersOn } from './push.js';
import { rowAt, siteAt, brokenPlaces } from './breakins.js';

const kept = (did, list) => Object.fromEntries(Object.entries(did).filter(([k]) => list.includes(k.split(':')[0])));
// every hour written down in it, one day further back
function back(o, by) {
  if (Array.isArray(o)) o.forEach((x) => back(x, by));
  else if (o && typeof o === 'object') for (const k in o) if (['min', 'fromMin', 'since', 'brokeAt', 'when'].includes(k) && typeof o[k] === 'number') o[k] -= by;
    else back(o[k], by);
}
export function next(E, D) {
  const O = copy(E), C = D.numbers.clock, by = C.minutesPerHour * C.hoursPerDay, Q = D.days, day = (O.day || 0) + 1, was = O.past;
  back(O, by);
  for (const k in O.said) O.said[k] = O.said[k] - by || 1; // when it was said; nought would read as never
  const past = { seed: O.seed, min: O.min, did: Object.assign({}, was && was.did, O.did), resolve: O.resolve, officer: O.officer, people: O.people, things: copy(O.things), events: (was ? was.events : []).concat(O.events.filter((e) => !Q.stands.includes(e.kind))), told: (was ? was.told : []).concat(O.told), holds: {}, next: O.next };
  const today = {};
  for (const w in O.holds) { today[w] = O.holds[w].filter((h) => Q.stands.includes(h.kind)); past.holds[w] = O.holds[w].filter((h) => !Q.stands.includes(h.kind)); }
  for (const w in was && was.holds) past.holds[w] = was.holds[w].concat(past.holds[w] || []);
  const S = Object.assign({}, O, {
    day, seed: O.seed + '/' + day, over: false, ending: '', past, holds: today, events: O.events.filter((e) => Q.stands.includes(e.kind)), told: [], resolve: {}, moments: [], faults: [], due: [], post: [], talk: null, trip: null, count: null, danny: null, brenda: null, shown: {}, missing: [], unpaid: false, fares: 0,
    did: kept(O.did, Q.ever), frank: Object.assign({}, O.frank, { at: 'mickeys', how: 'still', asleep: false }), people: {},
    officer: { calls: [], comesAt: null, at: null, named: false, described: false, done: false, asked: false, warned: false, missed: false, notes: O.officer.notes, rounds: [] }
  });
  const X = { S, D, N: numbersOn(S, D), out: [] };
  for (const w in O.people) S.people[w] = Object.assign({}, O.people[w], { down: false, window: null, spent: null, put: null, did: kept(O.people[w].did, Q.each) });
  for (const w in O.people) if (O.people[w].did.struck) S.people[w].did.struckbefore = true;
  S.did.sheilaGone = true;
  // paid for, it is mended; else there is a board up, and nobody puts a board in
  S.boards = brokenPlaces(O, D).filter((p) => siteAt(O, D, p).window !== 'mended' && !(rowAt(D, p).usual && past.did.glasspaid));
  for (const p of brokenPlaces(O, D)) {
    put(X, { do: 'thing', thing: rowAt(D, p).window, is: S.boards.includes(p) ? 'boarded' : 'mended' });
    Object.assign(siteAt(S, D, p), { window: 'whole', how: null, brokeAt: null, deed: null, lamp: null });
  }
  Object.assign(S.things, { adaPhone: 'works', toldConstable: '' });
  // yesterday's page of the Ledger is turned: the same thing may be written again
  const page = (k) => k && (O.ledger.find((l) => l.key === k) || {}).page === 'day' ? day - 1 + '/' + k : k;
  const deed = past.events.filter((e) => e.kind === 'window').pop();
  S.ledger = O.ledger.map((l) => Object.assign({}, l, { key: page(l.key), under: page(l.under), past: true }, l.because ? { because: l.because.map(page) } : null, deed && ['window', 'watch', 'glass'].includes(l.key) ? { deed: deed.id } : null, l.key.startsWith('blow:') ? { deed: (past.events.filter((e) => e.kind === 'blow' && l.key.includes(':' + e.on)).pop() || {}).id } : null));
  // what is owed is owed
  S.sums = [{ to: Q.sum.to, pence: Q.sum.pence, at: Q.sum.at, why: Q.sum.why }].concat(O.owed.filter((o) => !o.paid && D.people[o.to] && o.what === 'glass').map((o) => ({ to: o.to, pence: o.pence, at: Q.sum.at, why: 'glass', because: S.ledger.filter((l) => l.key.includes('glass') || l.key === 'owed:' + o.to).map((l) => l.key) })));
  noteDown(S, 'open', 'wages', { line: 'day.sum' });
  hours(X, null, S.min, Object.keys(Q.drop).filter((k) => !Q.drop[k] || S.did[Q.drop[k]]));
  S.did.bricknight = false;
  S.heads = matters(X).heads;
  S.heads.forEach((h, i) => { at(X, S.min + Q.wordAfter * (i + 1), 'word', i); at(X, h.hour, 'head', i); });
  for (const m of Q.leaves.at) at(X, m, 'weigh');
  S.due.unshift(...[{ min: Q.sum.at, n: 0, what: 'sumDue', arg: null }]); // the money first, and then who stays
  at(X, Q.ends, 'dayOver');
  put(X, { do: 'day', gone: day });
  offer(X);
  return { state: S, out: X.out };
}
// The past and today as one, for whoever asks how somebody came to know a thing.
export function whole(S) {
  if (!S.past) return S;
  const holds = {};
  for (const V of [S.past, S]) for (const w in V.holds) holds[w] = (holds[w] || []).concat(V.holds[w]);
  return { holds, events: S.past.events.concat(S.events) };
}
