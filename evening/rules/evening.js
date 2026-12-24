// The evening from five on Wednesday to Sheila's count on Thursday. One door in (step) and one list out.
// step(state, input, data) gives { state, out }: a new state, and what a picture must show. Nothing here knows a page,
// a clock on a wall, or chance beyond the seed the evening began with.
import { deedIn } from './shape.js';
import { copy, roll, wobble } from './base.js';
import { minutesIn, reading, daylight } from './clock.js';
import { happened, hold, best, heldBy } from './minds.js';
import { tell, meet } from './travel.js';
import { put, later, at, wed, whereIs, awake, atWindow, person, inStreet, canSee, say, sayFirst, moment, warm, indoorsOf, inOffice } from './stage.js';
import { breaks, takesWatch, watchGoes, watched, look, strikes, noise } from './deeds.js';
import { setsOff, atTheBox, turnsHome, rings, called, tellsAll, tellsSeen, rodeOff, live, inHisSight } from './walks.js';
import { openTalk, menu, chosen, typed, answer } from './talk.js';
import { hurt, struckToday } from './scenes_street.js';
import { hisPost, jobNow, jobsNow, runs } from './scenes_firm.js';
import { ritaThinks, dannyHolds } from './scenes_trade.js';
import { noteDown, learns, lineOf } from './ledger.js';
import { flow, owe } from './money.js';
import { suspects } from './suspect.js';
import { HAPPENS, quietOpener, quietMode, seenLate } from './scenes_quiet.js';
import { COMES } from './scenes_word.js';
import { plain } from './hear.js';

export const VERSION = 1;

// ---------- the beginning ----------
// how: { opening }, which of the ways it can begin (OPENINGS, by number, and round again); without it the first of them.
export const OPENINGS = ['counter', 'kerb', 'note'];
export function begin(D, seed, how) {
  const N = D.numbers, C = N.day, opening = OPENINGS[((how && how.opening) || 0) % OPENINGS.length];
  const S = {
    v: VERSION, seed, opening, next: 1, min: N.clock.start, over: false, ending: '',
    frank: { at: 'mickeys', how: 'still', pence: 0, cut: false, asleep: false },
    things: { window: 'whole', how: null, watch: 'window', brokeAt: null, deed: null, car: 0, adaPhone: 'works', toldConstable: '' },
    want: { kind: null, words: null, own: false, message: null },
    people: {}, knows: {}, holds: {}, events: [], told: [], resolve: {}, menace: N.report.menace,
    officer: { calls: [], comesAt: null, at: null, named: false, described: false, done: false, asked: false, warned: false, missed: false, notes: [], rounds: [] },
    due: [], flows: [], owed: [], ledger: [], post: [], said: {}, asked: {}, put: {}, heardof: {}, did: {}, moments: [], faults: [], talk: null, trip: null, count: null, danny: null, brenda: null, shown: {}
  };
  for (const who in N.people) S.people[who] = { regard: N.people[who].regard, afraid: false, paid: 0, down: false, put: null, window: null, did: {} };
  for (const who of ['sheila', 'ron', 'pauline', 'darren', 'jason', 'brenda']) S.knows[who] = true;
  const X = { S, D, N, out: [] };
  flow(S, N.money.start, 'before', 'frank', 'start');
  // what was so before five o'clock
  const ticket = happened(S, 'ticket', { by: 'ron', on: null });
  hold(S, 'ron', ticket, { how: 'party', by: 'ron' }, N);
  hold(S, 'rita', ticket, { how: 'party', by: 'ron' }, N);
  const out = happened(S, 'ritaout', { by: 'rita', on: null });
  const mine = hold(S, 'rita', out, { how: 'party', by: 'rita' }, N);
  hold(S, 'darren', out, { how: 'told', from: 'rita', fromHold: mine.id, by: 'rita', sure: N.sure.heardSaid, hop: 1 }, N);
  hold(S, 'pauline', out, { how: 'told', from: 'rita', fromHold: mine.id, by: 'rita', sure: N.sure.heardSaid, hop: 1 }, N);
  S.officer.rounds = N.constable.beatAtGlass.map((m, i) => wobble(m, N.constable.beatWobble, seed, 'round' + i, N));
  S.did.bricknight = roll(seed, 'brick', N) < N.quiet.brickOneIn;
  for (const m of [C.rank - C.jasonTellsDannyAfter, C.rank, C.sheilaIn, C.setFrom, C.darrenBack]) at(X, m, 'now'); // somebody may be there to speak to him
  const day = { adaKnocks: C.adaKnocks, peartBoard: C.peartBoard, paulineSends: C.paulineSends, paulineAgain: C.paulineSendsAgain, ritaGivesUp: C.ritaWaitsUntil, rankOver: C.rankOver, jasonLeaves: C.jasonLeaves, ritaBack: C.ritaBack, darrenBox: C.darrenAtBox, constablesNote: C.constablesNote, ladCue: C.ladCue, workWed: C.workWed, workWedLate: C.workWedLate, workThu: C.workThu, workThuLate: C.workThuLate, adaThursday: C.adaThursday, stringCue: C.stringFrom, stringEnds: C.stringUntil, brickComes: C.brickFrom, brickAda: C.brickAda, brickEnds: C.brickUntil, brickTold: C.brickTold, dannyComes: C.danny, ritaUp: C.ritaUp, adasPaper: C.adasPaper, boardsUp: C.boardsUp, ritaTellsRon: C.ronRank, signersLeave: C.signersLeave, nine: N.clock.nine, darrenSells: C.darrenSells, dannyThinks: C.dannyThinks, dannyGoes: C.danny + C.dannyStays, afternoon: C.constableAfternoon, card: C.brenda - 1, brenda: C.brenda, brendaAgain: C.brendaAsksAgain, brendaGoes: C.brendaWaitsUntil, count: C.count, lastCount: N.clock.lastEnd };
  if (opening === 'kerb') delete day.adaKnocks;
  if (opening === 'kerb') day.adaKerb = C.adaKerb;
  if (opening === 'note') Object.assign(day, { ritaCalls: C.ritaCalls, adaKnocks: C.adaKnocksLate });
  for (const what in day) at(X, day[what], what);
  S.officer.rounds.forEach((m) => at(X, m, 'round'));
  for (const [list, name] of [[N.windows.adaAway, 'adaAway'], [N.windows.peartStands, 'peartStands']]) list.forEach((g, i) => {
    const from = wobble(g[0], N.windows.wobble, seed, name + i, N);
    at(X, from, 'glances');
    at(X, from + g[1], 'glances');
  });
  for (const m of [C.adaBed, C.peartBed, C.peartShuts, C.signersBack]) at(X, m, 'glances');
  C.wordAt.forEach((m, i) => at(X, m, 'wordComes', i));
  at(X, C.ronHome - 1, 'whoIsIn');
  at(X, C.adaBed - 1, 'whoIsIn');
  for (const m of D.people.meetings) if (m.chance === undefined || roll(seed, 'meets' + m.id, N) < m.chance) at(X, m.min, 'meeting', m.id);
  if (opening === 'kerb') {
    S.frank.at = 'rank';
    S.people.sheila.put = { at: 'rank', until: C.sheilaBus };
  }
  if (opening === 'note') {
    S.did.sheilaGone = true;
    S.people.ron.put = { at: 'rank', until: C.ronReads };
    openTalk(X, 'ron', 'note');
  } else openTalk(X, 'sheila', 'evening');
  offer(X);
  return { state: S, out: X.out };
}

// ---------- the door in ----------
export function step(state, input, D) {
  const S = copy(state), X = { S, D, N: D.numbers, out: [], eyes: input.eyes || null };
  if (S.over) return { state: S, out: [] };
  let left = 0;
  if (input.choose) {
    if (S.talk) chosen(X, input.choose);
  } else if (input.say !== undefined) {
    if (S.talk) typed(X, String(input.say));
    else overheard(X, String(input.say));
  } else if (input.hands) left = hands(X, input);
  else if (input.frank) frank(X, input.frank);
  else if (input.crash) crash(X, input.crash);
  else if (input.arrived) arrived(X, input.arrived);
  else if (input.time) left = advance(X, minutesIn(input.time, X.N));
  else if (input.until) left = advance(X, Math.max(0, input.until - S.min), true);
  settle(X);
  windows(X);
  offer(X);
  const r = { state: S, out: X.out };
  if (left) r.left = left;
  return r;
}
// Whatever a talk or a deed has set going: somebody else speaks to him, a drive begins, a night at the station passes.
function settle(X) {
  const S = X.S;
  for (;;) {
    if (S.over) return;
    if (S.talk) return;
    if (X.passes) {
      const m = X.passes;
      X.passes = null;
      advance(X, m);
      continue;
    }
    if (X.drives) {
      S.trip = { who: X.drives, how: 'steady', going: false };
      S.did.ritaGone = S.did.ritaGone || X.drives === 'rita';
      S.frank.at = 'car';
      if (X.drives === 'rita') {
        S.did.drove = true;
        hold(S, 'rita', happened(S, 'fare', { on: 'rita' }), { how: 'party', by: 'frank' }, X.N);
        hold(S, 'pauline', happened(S, 'fare', { on: 'rita' }), { how: 'party', by: 'frank' }, X.N);
      }
      put(X, { do: 'drive', who: X.drives, to: X.drives === 'rita' ? 'sisters' : 'fairview' });
      const who = X.drives;
      X.drives = null;
      openTalk(X, who, 'ride');
      continue;
    }
    if (X.tripGoes) {
      X.tripGoes = false;
      if (S.trip) {
        S.trip.going = true;
        put(X, { do: 'person', who: S.trip.who, what: 'sits back', to: 'frank' });
      }
      return;
    }
    if (X.skipTo) {
      const to = X.skipTo;
      X.skipTo = null;
      S.frank.at = 'station';
      put(X, { do: 'skip', until: to, why: X.skipWhy });
      advance(X, Math.max(0, to - S.min), true);
      S.frank.at = 'mickeys';
      put(X, { do: 'frank', at: 'mickeys' });
      if (!S.talk) opener(X);
      continue;
    }
    if (!opener(X)) return;
  }
}

// ---------- time ----------
function advance(X, minutes, skip) {
  const S = X.S, until = S.min + minutes;
  X.skipping = !!skip;
  for (;;) {
    if (S.talk || S.over || X.meets) break;
    let next = null;
    for (const d of S.due) if (d.min <= until && (!next || d.min < next.min || (d.min === next.min && d.n < next.n))) next = d;
    if (!next) {
      S.min = until;
      break;
    }
    S.min = Math.max(S.min, next.min);
    S.due = S.due.filter((d) => d !== next);
    const had = X.out.length;
    if (WHAT[next.what]) WHAT[next.what](X, next.arg);
    else if (HAPPENS[next.what]) HAPPENS[next.what](X, next.arg);
    else if (COMES[next.what]) COMES[next.what](X, next.arg);
    windows(X);
    if (X.out.length > had) X.out.splice(had, 0, clockOut(X));
    if (!S.talk && !S.over && S.frank.at !== 'station') {
      const told = X.out.length, hour = clockOut(X);
      if (opener(X)) {
        X.out.splice(told, 0, hour); // the hour first, then who speaks
        break;
      }
      if (X.stops && !skip) break;
      if (X.stops && S.frank.asleep === false && skip) break;
    }
  }
  X.stops = false;
  put(X, clockOut(X));
  return Math.max(0, until - S.min);
}

// Who stands at a window over the street, told whenever it changes. A man waiting by the pawnshop for his moment is
// told at once: the wait ends there.
function windows(X) {
  const S = X.S;
  for (const who in S.people) {
    const P = S.people[who];
    if (P.put && P.put.until !== null && S.min >= P.put.until) P.put = null; // back from where he had gone
  }
  for (const who of ['ada', 'peart']) {
    const there = atWindow(X, who);
    if (!!S.shown[who] === there) continue;
    S.shown[who] = there;
    put(X, { do: 'person', who, what: there ? 'takes a place at the window' : 'leaves the window', lit: awake(X, who) });
    if (inStreet(X, S.frank.at) && ['ritas', 'lane', 'box'].includes(S.frank.at) && !S.did.broke && wed(X) && daylight(S.min, X.N) !== 'day') X.stops = true;
  }
}
function clockOut(X) {
  const S = X.S, r = reading(S.min, X.N);
  return { do: 'clock', min: S.min, day: r.day, hour: r.hour, minute: r.minute, light: daylight(S.min, X.N), runs: !S.talk };
}

function offersWork(X, who) {
  const S = X.S, P = person(X, who).did, job = jobNow(X);
  if (!job || S.did['offered:' + job] || S.did.arrested || !S.want.kind || !['rank', 'mickeys'].includes(S.frank.at) || !inOffice(X, who) || (P.struck && !P.madeup) || (P.threatened && !P.tookback)) return;
  S.did['offered:' + job] = S.did.offersnow = true;
  X.meets = { who, mode: who === 'ron' ? 'door' : 'idle' };
}

// ---------- who speaks to him next ----------
function opener(X) {
  const S = X.S, N = X.N, C = N.day, a = S.frank.at, m = S.min, here = a === 'mickeys' || a === 'rank';
  if (S.talk || S.over) return false;
  if (X.meets) {
    const w = X.meets;
    X.meets = null;
    openTalk(X, w.who, w.mode, w);
    return true;
  }
  if (S.frank.asleep || a === 'station' || a === 'car') return false;
  const go = (who, mode, o) => {
    openTalk(X, who, mode, o);
    return true;
  };
  if (wed(X)) {
    const back = S.did.farepaid || S.did.farerefused || S.did.ritabus;
    if (here && back && m >= C.rank - C.jasonTellsDannyAfter && whereIs(X, 'darren') === 'rank' && !S.did.darrendone) return go('darren', 'debt');
    if (here && back && m >= C.rank && whereIs(X, 'ron') === 'rank' && !S.want.kind && !S.did.rankdone) return go('ron', 'want');
    if (S.officer.missed && !S.officer.done && here) {
      S.officer.missed = false;
      return go('haigh', a === 'mickeys' ? 'knock' : 'glass');
    }
    return quietOpener(X, go);
  }
  if (a === 'ritas' && m >= C.ritaUp && !S.did.ritaboards) return go('rita', 'boards');
  if (!here) return false;
  if (a === 'mickeys') hisPost(X, whereIs(X, 'sheila') === 'mickeys' ? 'sheila' : 'pauline');
  if (S.did.dannywaits && !S.did.dannycame && whereIs(X, 'danny') === 'mickeys') return go('danny', 'counter');
  if (a === 'mickeys' && m >= C.sheilaIn && whereIs(X, 'sheila') === 'mickeys' && !S.did.sheilamorning && m < C.count) {
    S.did.sheilamorning = true;
    return go('sheila', 'morning');
  }
  if (m >= N.clock.nine && S.did.ritatoldron && !S.did.ronstold && whereIs(X, 'ron') === 'rank') return go('ron', 'ticket');
  if (whereIs(X, 'darren') === 'rank' && !S.did.darrenback && darrenHasBusiness(X)) return go('darren', 'back');
  if (S.did.constablewaits) {
    S.did.constablewaits = false;
    return go('haigh', 'afternoon');
  }
  if (S.did.countwaits) {
    S.did.countwaits = false;
    return go(S.did.sheilaleft ? 'pauline' : 'sheila', 'count');
  }
  return quietOpener(X, go);
}
function darrenHasBusiness(X) {
  const S = X.S;
  return S.things.watch === 'frank' || !!best(S, 'darren', 'blame', (h) => h.slots.of === 'darren') || !!person(X, 'darren').did.struck || S.did.sold || (!S.did.darrendone && !S.did.debtdone) || !!S.did['debt:workoff'];
}

// She does not get into the car of a man who has had his hands on her, or said what he would do: she goes in the other one.
function ritaWont(X) {
  const S = X.S, P = person(X, 'rita').did;
  if (!((P.struck && !P.madeup) || (P.threatened && !P.tookback))) return false;
  S.did.ritabus = S.did.ritawont = S.did.ritaGone = true;
  put(X, { do: 'person', who: 'rita', what: 'gets into the other car' });
  if (inStreet(X, S.frank.at) || S.frank.at === 'mickeys') sayFirst(X, 'pauline', ['fare.hers'], { aloud: 'street' });
  noteDown(S, 'day', 'farelost', { line: 'fare.hers' });
  moment(X, 'Rita would not get in his car');
  X.stops = true;
  return true;
}
// ---------- the evening's own events ----------
const WHAT = {
  now() {},
  // the hour at which one of the two may come to a window or leave it: windows() says which
  glances() {},
  adaKnocks(X) {
    const S = X.S;
    if (person(X, 'ada').did.struck && !person(X, 'ada').did.madeup) return; // she has seen enough of him
    S.knows.ada = true;
    if (S.did.adaAsked) return; // he has been over already
    S.did.adaknocked = true;
    if (S.frank.at === 'station' || !(inStreet(X, S.frank.at) || S.frank.at === 'mickeys')) return;
    put(X, { do: 'sound', what: 'knock on glass', at: 'adas' });
    put(X, { do: 'person', who: 'ada', what: 'knocks on her window and points at her door' });
    X.stops = true;
  },
  peartBoard(X) {
    const S = X.S;
    S.knows.peart = true;
    put(X, { do: 'person', who: 'peart', what: 'takes in his board' });
    if (inStreet(X, S.frank.at) || S.frank.at === 'mickeys') sayFirst(X, 'peart', ['evening.greets'], { aloud: 'street' });
    X.stops = true;
  },
  paulineSends(X) {
    if (X.S.frank.at === 'car') return;
    if (ritaWont(X)) return;
    X.meets = { who: 'pauline', mode: 'fare' };
  },
  paulineAgain(X) {
    const S = X.S;
    if (S.did.faretaken || S.did.farerefused || S.did.ritabus) return;
    if (ritaWont(X)) return;
    X.meets = { who: 'pauline', mode: 'fare' };
  },
  ritaGivesUp(X) {
    const S = X.S;
    if (S.did.faretaken || S.did.ritawont) return;
    S.did.ritabus = true;
    S.did.ritaGone = true;
    put(X, { do: 'person', who: 'rita', what: 'looks at her watch and goes for the bus' });
    if (inStreet(X, S.frank.at) || S.frank.at === 'mickeys') sayFirst(X, 'pauline', ['fare.gone'], { aloud: 'street' });
    noteDown(S, 'day', 'farelost', { line: 'fare.lost' });
  },
  rankOver(X) {
    const S = X.S;
    if (S.did.darrendone || S.want.kind) return;
    S.did.stoodup = true;
    hold(S, 'darren', happened(S, 'stoodup', { on: null }), { how: 'party', by: 'frank' }, X.N);
  },
  // Ron does not ask for things. He says what he has seen from the door.
  ladCue(X) {
    const S = X.S;
    if (S.did.broke || S.did.ladin || whereIs(X, 'jason') !== 'box' || whereIs(X, 'ron') !== 'rank' || !['rank', 'mickeys'].includes(S.frank.at) || !S.want.kind) return;
    if (['ron', 'jason'].some((w) => (person(X, w).did.struck && !person(X, w).did.madeup) || person(X, w).did.threatened)) return;
    S.did.ladcue = true;
    X.meets = { who: 'ron', mode: 'door' };
  },
  // Honest work does not have to be asked for. Ron says what is on the spike, and by day Pauline shouts it, to a man who is
  // stood there with nothing on.
  workWed: (X) => offersWork(X, 'ron'),
  workWedLate: (X) => offersWork(X, 'ron'),
  workThu: (X) => offersWork(X, 'pauline'),
  workThuLate: (X) => offersWork(X, 'pauline'),
  ladBack(X) {
    const S = X.S, P = person(X, 'jason');
    if (P.put && P.put.at === 'mickeys') P.put = null;
    S.did.ladback = true;
    if (whereIs(X, 'jason') === 'box') put(X, { do: 'person', who: 'jason', what: 'is at the phone box' });
  },
  swept(X) {
    const S = X.S, ev = S.events.filter((e) => e.kind === 'debt').pop();
    S.did.swept = true;
    if (whereIs(X, 'ron') === 'rank') hold(S, 'ron', ev, { how: 'saw', by: 'frank', slots: { how: 'workoff' } }, X.N);
    noteDown(S, 'day', 'swept', { line: S.did.twomore || S.did.twooff ? 'debt.sweptmore' : 'debt.swept' });
    moment(X, 'Darren swept the yard');
  },
  // Half past two on a Thursday. She has nothing against him that she knows of, and she puts the kettle on.
  adaThursday(X) {
    const S = X.S, r = S.resolve.ada, P = person(X, 'ada').did;
    if ((r && !r.kept) || P.struck || (P.threatened && !P.tookback) || P.hurtreport || S.did.wire || S.did.arrested) return; // what she has only been told she does not hold against him
    S.did.adathursday = true;
    if (S.frank.at === 'station' || !(inStreet(X, S.frank.at) || S.frank.at === 'mickeys')) return;
    put(X, { do: 'sound', what: 'knock on glass', at: 'adas' });
    put(X, { do: 'person', who: 'ada', what: 'knocks on her window and points at her door' });
    X.stops = true;
  },
  jasonLeaves(X) {
    const S = X.S, r = S.resolve.jason;
    if (S.did.jasonGone || (r && live(r))) return;
    S.did.jasonGone = true;
    put(X, { do: 'person', who: 'jason', what: 'rides off up the lane' });
    later(X, X.N.day.jasonTellsDannyAfter, 'jasonTellsDanny', null);
  },
  jasonTellsDanny(X) {
    const S = X.S, paid = person(X, 'jason').paid >= X.N.witness.jasonPrice;
    for (const h of heldBy(S, 'jason').slice()) {
      const K = X.D.facts.kinds[h.kind];
      if (!K || (!K.travels && !['begged', 'denied', 'insult'].includes(h.kind)) || h.how === 'guess') continue; // the lad leaves nothing out
      if (paid && (h.kind === 'window' || h.kind === 'bribe')) continue;
      tellOwn(X, 'jason', 'danny', h, 'the lock-ups');
    }
  },
  // his chips are gone, and he is by the box for twenty minutes: whoever has waited there for him sees him come
  darrenBox(X) {
    if (whereIs(X, 'darren') !== 'box' || X.S.frank.at !== 'box') return;
    put(X, { do: 'person', who: 'darren', what: 'comes round the corner with his chips' });
    X.stops = true;
  },
  ritaBack(X) {
    if (X.S.frank.at === 'ritas') X.stops = true; // he waited for her, and there she is
    const S = X.S;
    put(X, { do: 'person', who: 'rita', what: 'comes home and a light goes on over her shop' });
    if (S.things.window !== 'whole') ritaFinds(X);
    else if (seenLate(X)) X.meets = { who: 'rita', mode: 'late' };
  },
  // He has a man for it, and her watch in an envelope as like as not: he puts a line through her door before he goes home.
  constablesNote(X) {
    const S = X.S, h = best(S, 'haigh', 'owned') || best(S, 'haigh', 'window', (x) => x.by === 'frank');
    if (!S.did.nightin && !S.did.cautioned) return;
    if (!h || S.things.window === 'whole') return;
    if (!best(S, 'rita', 'window')) hold(S, 'rita', S.events.find((e) => e.id === S.things.deed), { how: 'found', by: null }, X.N);
    tellOwn(X, 'haigh', 'rita', h, 'a note through her door');
    S.did.ritanote = true;
  },
  // Darren first, wherever he is at that hour; and at the lock-ups Danny is sat beside him.
  haighAsks(X) {
    const S = X.S, h = best(S, 'haigh', 'blame', (x) => x.slots.of === 'darren' && x.how === 'party');
    if (!h || S.did.arrested) return;
    const up = S.min < X.N.day.darrenLeaves;
    S.did[up ? 'haighatlockups' : 'haighatdoor'] = true;
    tellOwn(X, 'haigh', 'darren', h, up ? 'the lock-ups' : 'his mother\'s door');
    if (!up) return;
    tellOwn(X, 'haigh', 'danny', h, 'the lock-ups');
    if (S.things.brokeAt >= X.N.day.darrenAtDanny) {
      const al = happened(S, 'darrenin', { by: 'darren', on: null }), his = hold(S, 'darren', al, { how: 'party', by: 'darren' }, X.N);
      hold(S, 'haigh', al, { how: 'told', from: 'darren', fromHold: his.id, by: 'darren' }, X.N);
    }
  },
  // anybody else he was sent to: that night if they are up, or on his way home in the morning
  haighAsksOf(X, of) {
    const S = X.S, h = best(S, 'haigh', 'blame', (x) => x.slots.of === of && x.how === 'party');
    if (!h || S.did.arrested) return;
    if (S.min < X.N.day.haighAsksMorning && !(of === 'ron' ? whereIs(X, 'ron') === 'rank' : of === 'ada' || of === 'peart' ? awake(X, of) : false)) return void at(X, X.N.day.haighAsksMorning, 'haighAsksOf', of);
    S.did['haighasked:' + of] = true;
    tellOwn(X, 'haigh', of, h, 'their own door');
  },
  dannyAsks(X) {
    const h = best(X.S, 'danny', 'blame', (x) => x.slots.of === 'darren' && x.how === 'party');
    if (h) tellOwn(X, 'danny', 'darren', h, 'the lock-ups');
  },
  // What was done or said to her today, or whose name she was given: she has a man for that, and he has a telephone.
  ritaRingsOf(X, kind) {
    const h = heldBy(X.S, 'rita').filter((x) => x.kind === kind && x.how === 'party').pop();
    if (h) tellOwn(X, 'rita', 'danny', h, 'the telephone');
  },
  ritaUp(X) {
    if (X.S.things.window !== 'whole' && !best(X.S, 'rita', 'window')) ritaFinds(X);
  },
  ritaRings(X) {
    const S = X.S;
    const h = best(S, 'rita', 'window', (x) => x.how !== 'guess');
    put(X, { do: 'person', who: 'rita', what: 'is on the telephone' });
    if (h) tellOwn(X, 'rita', 'danny', h, 'the telephone');
    const o = S.things.brokeAt < X.N.day.ritaBack ? best(S, 'rita', 'ritaout') : null; // it was done over her head: who knew she was out is neither here nor there
    if (o) tellOwn(X, 'rita', 'danny', o, 'the telephone');
    const f = o ? best(S, 'rita', 'fare') : null;
    if (f) tellOwn(X, 'rita', 'danny', f, 'the telephone');
    const w = best(S, 'rita', 'owned');
    if (w) tellOwn(X, 'rita', 'danny', w, 'the telephone');
    moment(X, 'Rita rang Danny');
  },
  // Ada is not out of doors that morning: her paper is brought in to her, and Peart has it all from her own chair.
  adasPaper(X) {
    if (!person(X, 'ada').did.hurtreport) return;
    for (const h of heldBy(X.S, 'ada').slice()) if (['blow', 'window', 'wire'].includes(h.kind)) tellOwn(X, 'ada', 'peart', h, 'her front room');
  },
  boardsUp(X) {
    const S = X.S;
    if (S.things.window !== 'broken') return;
    S.things.window = 'boarded';
    put(X, { do: 'thing', thing: 'ritaWindow', is: 'boarded' });
  },
  ritaTellsRon(X) {
    const S = X.S, W = S.things.watch;
    if (S.things.window === 'whole' || ['window', 'rita'].includes(W)) return;
    const h = best(S, 'rita', 'window', (x) => x.how !== 'guess');
    if (!h) return;
    tellOwn(X, 'rita', 'ron', Object.assign({}, h, { by: null }), 'the rank'); // that it is gone; she does not say who, whatever she has heard
    S.did.ritatoldron = true;
    if (canSee(X, 'ron', S.frank.at) && !S.frank.asleep) put(X, { do: 'person', who: 'rita', what: 'talks to', to: 'ron' });
  },
  meeting(X, id) {
    const S = X.S, m = X.D.people.meetings.find((x) => x.id === id);
    if (person(X, 'ada').did.hurtreport && (m.a === 'ada' || m.b === 'ada')) return; // she is not out of doors with that hip; Peart opens his shop whatever has been done to him
    if (whereIs(X, m.a) === 'road' || whereIs(X, m.b) === 'road') return;
    const told = meet(S, X.D, m);
    if (id === 'overthewall') for (const h of heldBy(S, 'brenda').filter((x) => x.kind === 'denied' && x.how === 'party')) tellOwn(X, 'brenda', 'sheila', h, m.at); // she said she would tell them he says so
    if (told.length) moment(X, m.a + ' and ' + m.b + ' talked: ' + told.map((t) => t.kind).join(' '));
    if (told.length && (m.seen || []).includes(S.frank.at) && !S.frank.asleep) {
      put(X, { do: 'person', who: m.a, what: 'talks to', to: m.b });
      noteDown(S, 'day', 'heads:' + m.id, { line: 'heads', fill: { a: m.a, b: m.b }, ink: false });
    }
  },
  comesToWindow(X, arg) {
    const S = X.S, P = person(X, arg.who);
    if (P.down || P.put) return;
    P.window = S.min + minutesIn(X.N.sound.looksOutSeconds, X.N);
    put(X, { do: 'person', who: arg.who, what: 'comes to the window' });
    if (S.frank.at === 'ritas' && S.things.deed) watched(X, S.things.watch === 'frank' ? 'left' : 'broke');
    if (arg.who === 'rita' && S.things.deed) {
      if (!best(S, 'rita', 'window', (h) => h.how === 'found')) ritaFinds(X);
      if (S.frank.at === 'ritas') X.meets = { who: 'rita', mode: 'step' };
    }
    X.stops = true;
  },
  nobodySaw(X) {
    const S = X.S;
    if (S.ledger.some((l) => l.key.startsWith('knows:') && l.key !== 'knows:ron')) return; // Ron saw, and Ron is not somebody who saw
    noteDown(S, 'day', 'nobody', { line: 'nobody' });
  },
  setsOff(X, who) {
    setsOff(X, who);
    X.stops = true;
  },
  rings(X, who) {
    rings(X, who);
  },
  ringsFromHome(X, who) {
    rings(X, who);
  },
  atTheBox(X, who) {
    atTheBox(X, who);
    X.stops = true;
  },
  boxStillTaken(X, who) {
    const S = X.S, r = S.resolve[who];
    if (!r || r.stage !== 'atbox') return;
    if (S.frank.at === 'box') return void turnsHome(X, who);
    r.stage = 'going';
    atTheBox(X, who);
  },
  called(X, who) {
    called(X, who);
    X.stops = true;
  },
  rodeOff(X) {
    rodeOff(X);
  },
  tellsNextDoor(X, who) {
    const S = X.S, r = S.resolve[who];
    if (!r || r.stage === 'told') return;
    put(X, { do: 'person', who, what: 'bangs on Mr Peart\'s door' });
    for (const h of heldBy(S, who).slice()) if (['wire', 'blow', 'window'].includes(h.kind)) tellOwn(X, who, 'peart', h, 'his door');
    r.stage = 'calling';
    if (S.min < X.N.clock.wake) S.did.nextdoor = true;
    later(X, minutesIn(X.N.witness.callSeconds, X.N), 'called', who);
    moment(X, 'Ada went next door to ring');
  },
  getsUp(X, who) {
    person(X, who).down = false;
    put(X, { do: 'person', who, what: 'gets up' });
  },
  teaCold(X) {
    const S = X.S;
    if (S.did.tea) return;
    S.did.teaforgotten = true;
    warm(X, 'ada', -X.N.word.teaForgotten);
    if (lineOf(S, 'tea')) lineOf(S, 'tea').struck = { min: S.min, why: 'forgotten' };
    noteDown(S, 'day', 'teacold', { line: 'tea.forgotten' });
    moment(X, 'left Ada\'s tea to go cold');
  },
  round(X) {
    const S = X.S, O = S.officer;
    if (O.done && S.did.arrested) return;
    if (S.things.window === 'broken' && !O.done && O.comesAt === null) {
      O.comesAt = S.min;
      return void WHAT.officer(X, 'round');
    }
    put(X, { do: 'person', who: 'haigh', what: 'walks past and tries Mickey\'s door' });
    if (O.done || S.did.beatmet || S.frank.asleep || O.comesAt !== null) return;
    if (inStreet(X, S.frank.at) || S.frank.at === 'mickeys') {
      S.did.beatmet = true;
      put(X, { do: 'sound', what: 'a cough round the corner', at: S.frank.at });
      X.meets = { who: 'haigh', mode: 'beat' };
    }
  },
  officer(X, why) {
    const S = X.S, O = S.officer;
    if (O.done) return;
    if (why === 'again') return WHAT.knocks(X); // he has seen the glass; it is the door he wants
    // to the hole if there is one; else to whoever rang
    const rang = O.calls.length ? O.calls[0].by : 'ada';
    O.at = S.did.broke ? 'ritas' : rang === 'peart' ? 'pearts' : 'adas';
    if (S.did.broke) S.did.torch = true;
    put(X, { do: 'person', who: 'haigh', what: S.did.broke ? 'shines his torch on the glass' : rang === 'peart' ? 'goes in at Mr Peart\'s' : 'goes in at Ada Vane\'s', at: O.at });
    const near = S.frank.at === O.at || S.frank.at === 'box';
    if (near && !S.frank.asleep) X.meets = { who: 'haigh', mode: 'glass' };
    else {
      later(X, X.N.constable.torchMinutes, 'knocks', null);
      X.stops = true;
    }
  },
  knocks(X) {
    const S = X.S, O = S.officer;
    if (O.done) return;
    O.at = 'rank';
    if (S.frank.at === 'mickeys') {
      S.frank.asleep = false;
      put(X, { do: 'sound', what: 'a knock at Mickey\'s door', at: 'mickeys' });
      X.meets = { who: 'haigh', mode: 'knock' };
      return;
    }
    if (inStreet(X, S.frank.at) && !['quay', 'lane'].includes(S.frank.at)) {
      X.meets = { who: 'haigh', mode: 'glass' };
      return;
    }
    O.missed = true;
    put(X, { do: 'sound', what: 'a knock at Mickey\'s door', at: 'mickeys' });
    if (whereIs(X, 'ron') === 'rank') hold(S, 'ron', happened(S, 'found', { on: null, by: 'haigh' }), { how: 'party', by: 'haigh' }, X.N);
    moment(X, 'the constable knocked and Frank was not there');
  },
  signersLeave(X) {
    const S = X.S;
    for (const who of ['ada', 'peart']) {
      const r = S.resolve[who];
      if (!r || !['yes', 'morning', 'if'].includes(r.signs) || r.kept) continue;
      if (person(X, who).did.hurtreport) continue;
      r.stage = 'signing';
      person(X, who).put = { at: 'road', until: X.N.day.signersBack, walking: true };
      put(X, { do: 'person', who, what: 'goes off towards the station with a hat on' });
      if (inHisSight(X, who) || ['mickeys', 'rank'].includes(S.frank.at)) noteDown(S, 'day', 'leaves:' + who, { line: who === 'peart' ? 'signing.peart' : 'signing', fill: { who }, ink: false });
      X.stops = true;
    }
  },
  nine(X) {
    const S = X.S;
    for (const who of ['ada', 'peart']) {
      const r = S.resolve[who];
      if (!r || !(r.stage === 'signing' || (person(X, who).did.hurtreport && r.signs === 'yes'))) continue;
      r.stage = 'signed';
      const h = heldBy(S, who).find((x) => x.ev === r.ev), named = r.name === 'keeps';
      happened(S, 'signed', { by: who, on: null, named });
      hold(S, 'haigh', S.events.find((e) => e.id === r.ev), { how: 'told', from: who, fromHold: h.id, by: named ? 'frank' : null, rung: h.rung, sure: h.sure, hop: 1, slots: h.slots }, X.N);
      tellsSeen(X, who, r.ev, named);
      if (named) tellsAll(X, who);
      S.did.signed = true;
      S.did['signed:' + who] = true;
      if (named) S.did.signednamed = true;
      if (who === 'ada' && S.things.watch === 'ada') {
        // she takes what she was given up there with her; he hears of it from the constable
        S.things.watch = 'police';
        S.did.adabrought = true;
      }
      moment(X, who + ' signed' + (named ? ' with his name' : ''));
    }
  },
  darrenSells(X) {
    const S = X.S;
    if (S.things.watch !== 'darren') return;
    watchGoes(X, 'danny');
    tellOwn(X, 'darren', 'danny', best(S, 'darren', 'sold'), 'the lock-ups');
  },
  // Darren's own part of it, as he has it ready for whoever sent him
  brickTold(X) {
    const h = best(X.S, 'darren', 'brick');
    if (h) tellOwn(X, 'darren', 'danny', h, 'the lock-ups');
  },
  dannyThinks(X) {
    const S = X.S, N = X.N, ev = S.events.find((e) => e.id === S.things.deed);
    if (person(X, 'jason').paid >= N.witness.jasonPrice) hold(S, 'danny', happened(S, 'fiver', { on: 'jason', by: null }), { how: 'saw', by: null, sure: N.sure.known }, N);
    S.did.dannywaits = true;
    const w = best(S, 'danny', 'window', (h) => h.how === 'told');
    if (!ev || !w || w.by || S.things.brokeAt >= N.day.ritaBack) return;
    const why = [w.id], out = best(S, 'danny', 'ritaout'), fare = best(S, 'danny', 'fare');
    const F = [], Dn = [];
    if (out) {
      why.push(out.id);
      Dn.push('knewSheWasOut', 'wantedWatchBefore');
    }
    if (fare) {
      why.push(fare.id);
      F.push('knewSheWasOut');
    }
    if (S.things.brokeAt >= N.day.darrenAtDanny && S.things.brokeAt < N.day.darrenLeaves) {
      const al = happened(S, 'darrenin', { by: 'darren', on: null });
      why.push(hold(S, 'danny', al, { how: 'party', by: 'darren' }, N).id);
      Dn.push(-N.suspect.elsewhere);
    } else if (out && roll(S.seed, 'dannyasks', N) < N.suspect.dannyAsksDarrenOneIn) {
      // he had Darren in front of the heater and asked him
      const no = happened(S, 'denied', { by: 'darren', on: 'danny' });
      why.push(hold(S, 'danny', no, { how: 'party', by: 'darren' }, N).id);
      Dn.push(-N.suspect.askedAndDenied);
    }
    const s = suspects({ frank: F, darren: Dn }, N);
    const g = hold(S, 'danny', Object.assign({}, ev, { id: ev.id + '?' }), { how: 'guess', by: s.who === 'either' ? null : s.who, sure: N.sure.guess, because: why, slots: { took: ev.took || 'nothing' } }, N);
    g.ev = ev.id;
  },
  dannyGoes(X) {
    const S = X.S;
    if (S.did.dannycame) return;
    // nobody to say it to: he says it to Sheila, and leaves the note
    S.did.dannymissed = true;
    S.did.twentylies = true;
    S.did.dannygone = true;
    S.post.push({ say: 'twenty', page: 'day', key: 'twenty', line: 'twenty.missed' });
    moment(X, 'Danny came and Frank was not there');
    for (const key of ['ladhit', 'ritahit', 'watch', 'message', 'ladsaw', 'reasoned', 'told', 'crash', 'want', 'stoodup']) {
      const h = dannyHolds(X, key);
      if (h) {
        for (const w of ['sheila', 'pauline']) if (inOffice(X, w)) hold(S, w, S.events.find((e) => e.id === h.ev), { how: 'told', from: 'danny', fromHold: h.id, by: h.by, rung: h.rung, sure: h.sure * X.N.tell.hopTimes, hop: h.hop + 1, slots: h.slots, lost: h.lost }, X.N);
        break;
      }
    }
  },
  afternoon(X) {
    const S = X.S;
    if (S.did.arrested && !S.did.anotherdeed && !struckToday(X)) return;
    if (S.did.signednamed || S.officer.calls.length || S.did.signed) S.did.constablewaits = true;
  },
  card(X) {
    const S = X.S;
    if (!S.did.constablewaits) return;
    S.did.constablewaits = false;
    S.did.cardleft = true;
    if (S.did.signednamed) S.did.friday = true;
    S.post.push({ say: 'card', page: 'open', key: 'friday', line: S.did.signednamed ? 'card.signed' : 'card.unsigned' });
    moment(X, 'the constable left a card');
  },
  brenda(X) {
    if (X.S.frank.at === 'station') return;
    X.meets = { who: 'pauline', mode: 'last' };
  },
  brendaAgain(X) {
    const S = X.S;
    if (S.did.lasttaken || S.did.lastrefused || S.frank.at === 'station') return;
    X.meets = { who: 'pauline', mode: 'last' };
  },
  brendaGoes(X) {
    const S = X.S;
    if (S.did.lasttaken) return;
    S.did.onfoot = true;
    if (['mickeys', 'rank', 'laveracks'].includes(S.frank.at)) X.meets = { who: 'brenda', mode: 'ride' };
    noteDown(S, 'day', 'lastlost', { line: 'last.lost' });
  },
  count(X) {
    X.S.did.countwaits = true;
  },
  lastCount(X) {
    const S = X.S;
    if (!S.did.countwaits && S.count) return;
    S.did.countwaits = false;
    S.did.radio = true;
    S.did.sheilaleft = true; // whoever counts, it is Pauline who reads it over the air
    X.meets = { who: 'pauline', mode: 'count', how: 'radio' };
  }
};
// Told to somebody's own people, whatever the mouth: his lad to Danny, Rita to Danny, Rita to Ron.
function tellOwn(X, a, b, h, where) {
  const S = X.S, K = X.D.facts.kinds[h.kind];
  if (K.travels) return tell(S, X.D, a, b, h, where);
  const ev = S.events.find((e) => e.id === h.ev);
  S.told.push({ min: S.min, a, b, ev: ev.id, kind: ev.kind, where });
  return hold(S, b, ev, { how: 'told', from: a, fromHold: h.id, by: h.by, sure: h.sure * X.N.tell.hopTimes, hop: h.hop + 1, slots: h.slots, lost: h.lost }, X.N);
}
function ritaFinds(X) {
  const S = X.S, ev = S.events.find((e) => e.id === S.things.deed);
  hold(S, 'rita', ev, { how: 'found', by: null, slots: { took: ev.took || 'nothing' } }, X.N);
  ritaThinks(X);
  put(X, { do: 'person', who: 'rita', what: 'stands at the broken glass' });
  if (S.things.watch === 'window' && !S.did.watchin) {
    // she is not going to leave it lying there
    S.did.watchin = true;
    put(X, { do: 'person', who: 'rita', what: 'takes the watch in' });
    noteDown(S, 'day', 'watchin', { line: 'watch.in', ink: S.frank.at === 'ritas' });
    moment(X, 'Rita took the watch in');
  }
  later(X, X.N.day.ritaRingsAfter, 'ritaRings', null);
}

// ---------- where Frank is ----------
function frank(X, f) {
  const S = X.S, was = S.frank.at;
  if (S.talk || S.trip) return;
  if (f.how) S.frank.how = f.how;
  if (f.at && f.at !== was && (X.D.street.places[f.at])) {
    if (was === 'ritas' && S.things.deed && wed(X)) watched(X, 'left');
    S.frank.at = f.at;
    S.frank.asleep = false;
    if (f.at === 'ritas') S.heardof.watch = true; // it is lying there with a light on it
  }
}
function crash(X, c) {
  const S = X.S, N = X.N;
  if (c.mph < N.drive.damageFromMph) return void put(X, { do: 'sound', what: 'a scrape', at: c.at || 'away' });
  const bad = c.mph >= N.drive.badFromMph, ev = happened(S, 'crash', { hit: c.hit, mph: c.mph, at: c.at || 'away', on: null });
  if (c.at && inStreet(X, c.at)) {
    for (const w of look(X, c.at)) hold(S, w.who, ev, { how: 'saw', by: 'frank', rung: w.rung, sure: N.sure.known, slots: { hit: c.hit } }, N);
    noise(X, 'crash', c.at, ev);
  } else put(X, { do: 'sound', what: 'crash', at: 'away' });
  if (S.things.car < (bad ? N.clock.half : 1)) S.things.car = bad ? N.clock.half : 1;
  put(X, { do: 'thing', thing: 'car', is: bad ? 'stove in' : 'dented', hit: c.hit });
  noteDown(S, 'day', bad ? 'crash:bad' : 'crash', { line: bad ? 'crash.bad' : 'crash', fill: { hit: c.hit } });
  S.owed = S.owed.filter((o) => o.what !== 'car');
  owe(S, 'the garage', bad ? N.drive.badPence : N.drive.dentPence, 'car');
  if (S.trip) {
    hold(S, S.trip.who, ev, { how: 'party', by: 'frank', slots: { hit: c.hit } }, N);
    say(X, S.trip.who, 'ride.crash');
  }
  moment(X, 'hit a ' + c.hit);
}
function arrived(X, place) {
  const S = X.S, N = X.N, t = S.trip;
  if (!t) return void frank(X, { at: place });
  S.trip = null;
  S.frank.at = place;
  sayFirst(X, t.who, ['ride.arrive'], { aloud: 'talk' });
  if (t.who === 'ada') {
    // she does not pay, and he is not to say so; she walks back
    person(X, 'ada').put = { at: 'the chemist', until: X.N.day.adaHome };
    warm(X, 'ada', X.N.word.tea);
    S.did.adalift = S.did.saidthursday = true;
    noteDown(S, 'day', 'fare:ada', { line: 'fare.ada' });
    return void moment(X, 'drove ada');
  }
  flow(S, N.money.fare, t.who, 'frank', t.who === 'rita' ? 'fare.rita' : 'fare.brenda');
  put(X, { do: 'purse', pence: S.frank.pence });
  noteDown(S, 'day', 'fare:' + t.who, { line: 'fare.' + t.who });
  S.did[t.who === 'rita' ? 'farepaid' : 'lastpaid'] = true;
  moment(X, 'drove ' + t.who);
}
// Said with no talk open: to whoever is there to be spoken to, or whose door it is; else to the street.
function overheard(X, text) {
  const near = handsHere(X).filter((h) => h.act === 'talk' || h.act === 'knock'), said = plain(text);
  // told to do a thing and not to say it: his hands do it, when it can be done here
  // (looked at is looked at, wherever the word stands; the rest is done only when it is all he says he does)
  const does = X.D.words.reading.handwords.find((h) => h.any.some((w) => (['see', 'look'].includes(h.act) ? said.includes(' ' + w + ' ') : ['', 'i ', 'frank ', 'he ', 'now ', 'then '].some((p) => said.startsWith(' ' + p + w + ' ')))));
  if (does) {
    const h = handsHere(X).find((x) => x.act === does.act && (x.on || null) === does.on);
    if (h) return void hands(X, { hands: h.act, on: h.on, how: h.how });
    return void put(X, { do: 'nothing', act: does.act, on: does.on });
  }
  const named = near.find((h) => X.D.words.reading.people.some((p) => p.id === h.on && p.any.some((w) => said.includes(' ' + w + ' ')))), to = named || near.find((h) => h.act === 'talk') || near[0];
  // a hand put up to a window gets one back, from whoever is at it and has nothing against him
  const waves = X.D.words.reading.waves.some((w) => said.includes(' ' + w + ' ')) && inStreet(X, X.S.frank.at) && ['ada', 'peart'].find((w) => atWindow(X, w) && !X.S.resolve[w] && !person(X, w).did.struck && !person(X, w).did.threatened && (w === 'ada' || !said.includes(' vane ')));
  if (waves) {
    put(X, { do: 'does', who: 'frank', to: null, text: text.trim(), held: true });
    return void put(X, { do: 'person', who: waves, what: 'lifts a hand to him' });
  }
  if (deedIn(text, X.D.words.reading, true) && !(named && X.D.words.reading.comesTo.some((w) => said.includes(' ' + w + ' ')))) return void put(X, { do: 'does', who: 'frank', to: null, text: text.trim(), held: false });
  if (to && !X.D.words.reading.leave.some((w) => said.includes(' ' + w.replace('^', '') + ' '))) {
    hands(X, { hands: to.act, on: to.on });
    if (X.S.talk && X.S.talk.who === to.on) return void typed(X, text);
    if (X.S.talk) return;
  }
  put(X, { do: 'say', who: 'frank', to: null, text, aloud: 'street' });
  // called by name, and she is on the other side of the glass
  const inside = !to && X.S.frank.at === 'rank' && ['sheila', 'pauline'].find((w) => whereIs(X, w) === 'mickeys' && X.D.words.reading.people.some((p) => p.id === w && p.any.some((n) => said.includes(' ' + n + ' '))));
  if (X.S.did.onset && X.S.did.setwaits === undefined && !X.S.did.setleft && !to) return void put(X, { do: 'nothing', act: 'say', on: 'kevin' });
  if (inside) return void put(X, { do: 'nothing', act: 'say', on: inside });
  if (!to) put(X, { do: 'nothing', act: 'say', on: X.D.words.reading.drives.some((w) => said.includes(' ' + w + ' ')) ? 'car' : null });
}

// ---------- what his hands can do here ----------
export function handsHere(X) {
  const S = X.S, a = S.frank.at, list = [], T = S.things, night = wed(X) && S.min >= X.N.clock.dusk;
  const can = (act, on, how) => list.push(how ? { act, on, how } : { act, on });
  if (S.talk || S.trip || S.over || a === 'station') return list;
  if (inStreet(X, a) && (night || daylight(S.min, X.N) !== 'day')) can('look', null);
  if (a === 'ritas' && night) {
    if (T.window === 'whole') {
      can('break', 'window', 'stone');
      can('break', 'window', 'coat');
    } else if (T.watch === 'window' && !S.did.watchin) {
      can('take', 'watch', 'straight');
      can('take', 'watch', 'careful');
    }
  }
  if (a === 'ritas' && T.window === 'broken' && T.watch === 'frank') can('putback', 'watch');
  for (const who in S.people) {
    if (S.people[who].down) continue;
    const again = S.people[who].spent && S.min - S.people[who].spent < X.N.talk.leaveAloneMinutes && !live(S.resolve[who]);
    if (whereIs(X, who) === a && inStreet(X, a) && !again && !(S.people[who].put && S.people[who].put.walking)) {
      if (indoorsOf[who] === a && a !== 'ritas') can('knock', who);
      else if (a !== 'ritas' || S.min < X.N.day.ritaBed || S.min >= X.N.day.ritaUp) can('talk', who);
    }
    const r = S.resolve[who], walking = r && ((who === 'peart' && r.stage === 'going') || (who === 'jason' && live(r)) || r.stage === 'signing');
    if (walking && (inStreet(X, a) || a === 'mickeys')) {
      if (who !== 'jason' || a !== 'box') can('catch', who);
      if (who !== 'jason') can('drive', who);
    }
  }
  // where Mickey went, at the hour at which he went there: for whoever has read of it or asked
  const Q = X.D.street.quayend;
  if (wed(X) && ['mickeys', 'rank', 'quay'].includes(a) && S.min >= Q.from && S.min < Q.until && !S.did.tenoclock && T.car < 1 + 1 && (S.did['saw:daybook'] || S.did['saw:room'] || (S.matters && S.matters.nights))) can('see', 'quayend');
  if (S.did.card && !S.did['saw:card']) can('see', 'card');
  if (T.watch === 'frank' && !S.did['saw:watch']) can('see', 'watch');
  // Mickey's list said coal, Thursday, and it is Thursday after dinner
  if (['mickeys', 'rank'].includes(a) && !wed(X) && S.min >= X.N.day.coalFrom && S.min < X.N.day.coalUntil && !S.did.coal && (S.did['saw:desk'] || (S.matters && S.matters.coal)) && !S.people.ada.did.struck && !S.people.ada.down) can('carry', 'coal');
  if (['mickeys', 'rank', 'laveracks'].includes(a) && S.things.car < 1 + 1 && !S.did.arrested) for (const job of jobsNow(X)) if (S.did['offered:' + job]) can('work', job);
  if (a === 'mickeys' && (S.did.sheilaGone || !wed(X)) && whereIs(X, 'danny') !== 'mickeys') for (const w of X.D.street.finds) if (!S.did['saw:' + w]) can('see', w);
  if (a === 'mickeys') {
    if (T.watch === 'frank') can('hide', 'watch');
    if (T.watch === 'office' && !S.did.sheilafoundwatch) can('fetch', 'watch');
    if (wed(X) && S.min >= X.N.clock.sleepFrom) can('sleep', null);
  }
  if (a === 'quay' && T.watch === 'frank') can('throw', 'watch');
  if (a === 'quay' && wed(X) && S.min >= X.N.clock.sleepFrom) can('sleepout', null);
  if (a === 'ritas' && T.window !== 'whole' && !wed(X) && T.watch === 'frank' && S.did.ritaboards) can('giveback', 'watch');
  return list;
}
function offer(X) {
  const S = X.S;
  put(X, { do: 'choices', talk: menu(X), hands: handsHere(X) });
}
function hands(X, h) {
  const S = X.S, N = X.N, H = N.hands;
  if (S.talk || S.trip) return 0;
  const ok = handsHere(X).some((c) => c.act === h.hands && (c.on || null) === (h.on || null) && (!c.how || c.how === h.how));
  if (!ok) {
    put(X, { do: 'nothing', act: h.hands, on: h.on || null });
    return 0;
  }
  const spend = (seconds) => {
    const left = advance(X, minutesIn(seconds, N));
    return !left && !S.talk && !X.meets;
  };
  switch (h.hands) {
    case 'see':
      // what there is of Mickey's to be looked at: it costs a few minutes, and some of it is of use to him with somebody else
      S.did['saw:' + h.on] = true;
      if (h.on === 'quayend') {
        // the street sees the lamps go by, and he is not in it while he is there
        const from = S.frank.at;
        S.did.tenoclock = true;
        S.matters = Object.assign({}, S.matters, { tenoclock: 'ada' });
        S.frank.at = 'car';
        advance(X, X.N.day.quayMinutes, true);
        S.frank.at = from === 'quay' ? 'quay' : 'rank';
        put(X, { do: 'frank', at: S.frank.at });
      } else advance(X, X.N.day.seeMinutes);
      put(X, { do: 'finds', what: h.on });
      noteDown(S, 'day', 'saw:' + h.on, { line: 'saw.' + h.on });
      moment(X, 'looked at: ' + h.on);
      return 0;
    case 'look':
      spend(H.lookSeconds);
      looksRound(X);
      return 0;
    case 'break': {
      if (!spend(h.how === 'stone' ? H.stoneSeconds : H.coatSeconds)) return 0;
      const near = officerNear(X);
      breaks(X, h.how);
      if (near && h.how === 'stone') caughtAtIt(X);
      return 0;
    }
    case 'take': {
      if (!spend(h.how === 'straight' ? H.reachStraightSeconds : H.pickOutSeconds) && (S.talk || X.meets)) return 0;
      takesWatch(X, h.how !== 'straight');
      return 0;
    }
    case 'putback':
      spend(H.putBackSeconds);
      watchGoes(X, 'window');
      S.did.putback = true;
      S.events.find((e) => e.id === S.things.deed).took = null; // from here on nothing is gone; who saw him take it and no more still thinks it is
      for (const w of watched(X, 'putback')) if (['ada', 'peart'].includes(w.who) && best(S, w.who, 'window')) {
        // whoever sees him put it back has that to weigh as well
        S.did['sawputback:' + w.who] = true;
        warm(X, w.who, X.N.word.smallKindness);
      }
      noteDown(S, 'day', 'putback', { line: 'watch.putback' });
      return 0;
    case 'giveback':
      openTalk(X, 'rita', 'boards');
      return 0;
    case 'knock':
      spend(H.knockSeconds);
      if (!S.talk && !X.meets) knocks(X, h.on);
      return 0;
    case 'work':
      runs(X, h.on);
      return 0;
    case 'carry':
      // who stops him on the way does not send him back for it: next time he has it in his arms
      if (!S.did.coalUp) {
        S.did.coalUp = true;
        advance(X, X.N.day.coalMinutes);
        if (S.talk || S.over || X.meets) return 0;
      }
      S.frank.at = 'adas';
      put(X, { do: 'frank', at: 'adas' });
      knocks(X, 'ada');
      if (S.talk && S.talk.who === 'ada') answer(X, { act: 'coal', about: null, pence: null, words: null, own: null, hands: false, id: null });
      return 0;
    case 'talk':
      knocks(X, h.on);
      return 0;
    case 'catch':
    case 'drive':
      return reaches(X, h.on, h.hands);
    case 'hide':
      watchGoes(X, 'office');
      noteDown(S, 'day', 'hid', { line: 'watch.hid' });
      return 0;
    case 'fetch':
      watchGoes(X, 'frank');
      return 0;
    case 'throw':
      watchGoes(X, 'dock');
      put(X, { do: 'sound', what: 'splash', at: 'quay' });
      noteDown(S, 'day', 'dock', { line: 'watch.dock' });
      return 0;
    case 'sleep':
    case 'sleepout': {
      S.frank.asleep = true;
      if (h.hands === 'sleepout') S.did.sleptout = true;
      put(X, { do: 'skip', until: N.clock.wake, why: h.hands });
      moment(X, h.hands === 'sleep' ? 'slept at Mickey\'s' : 'slept in the car on the quay');
      const left = advance(X, N.clock.wake - S.min, true);
      if (!left) S.frank.asleep = false;
      if (S.did.flask && !S.did.arrested && h.hands === 'sleep') put(X, { do: 'thing', thing: 'flask', is: 'empty' });
      return 0;
    }
    default:
      return 0;
  }
}
// Round the corner on his beat, or sat in the house over the road with whoever rang for him.
const inTheHouse = (X) => ['adas', 'pearts'].includes(X.S.officer.at) && !X.S.officer.done;
const officerNear = (X) => inTheHouse(X) || X.S.min >= X.N.constable.beatFrom && !X.S.officer.done && X.S.officer.rounds.some((r) => Math.abs(r - X.S.min) <= X.N.constable.passesFor);
function caughtAtIt(X) {
  const O = X.S.officer;
  X.S.did.inhouse = inTheHouse(X);
  O.named = true;
  O.saw = true;
  O.comesAt = X.S.min;
  const h = hold(X.S, 'haigh', X.S.events.find((e) => e.id === X.S.things.deed), { how: 'saw', by: 'frank', rung: X.N.sight.knownRung }, X.N);
  h.steps = (h.steps || []).concat('broke');
  later(X, minutesIn(X.N.constable.tellsHimSeconds, X.N), 'officer', 'saw');
  put(X, { do: 'sound', what: X.S.did.inhouse ? 'a door over the road' : 'a cough round the corner', at: 'box' });
}
function looksRound(X) {
  const S = X.S;
  for (const who of ['ada', 'peart']) if (canSee(X, who, S.frank.at)) put(X, { do: 'person', who, what: atWindow(X, who) ? 'is at the window' : 'is not at the window', lit: awake(X, who) });
  if (whereIs(X, 'jason') === 'box' && S.frank.at !== 'box') put(X, { do: 'person', who: 'jason', what: 'is at the phone box' });
  if (whereIs(X, 'darren') === 'box' && S.frank.at !== 'box') put(X, { do: 'person', who: 'darren', what: 'is at the phone box' });
  if (whereIs(X, 'ron') === 'rank' && S.frank.at !== 'rank') put(X, { do: 'person', who: 'ron', what: 'is at Mickey\'s door' });
  if (officerNear(X)) put(X, { do: 'sound', what: 'a cough round the corner', at: S.frank.at });
}
// Which talk it is, when he goes up to somebody.
function knocks(X, who) {
  const S = X.S, r = S.resolve[who], isWed = wed(X), C = X.N.day;
  let mode = 'idle';
  if (!isWed && r && live(r)) return void openTalk(X, who, 'day'); // a thing seen by day is rung about at once
  if (quietMode(X, who)) return void openTalk(X, who, quietMode(X, who));
  if (who === 'ada') {
    if (S.did.adathursday && !S.did.thursdaytea && S.min >= C.adaThursday && S.min < C.adaThursdayUntil) return void openTalk(X, 'ada', 'tea');
    if (isWed) {
      if (r && (live(r) || r.stage === 'home')) mode = 'door';
      else if (r && r.stage === 'told') mode = 'toolate';
      else if (S.did.teapromised && !S.did.tea && !S.did.teaforgotten) mode = 'tea';
      else if (!S.did.adaAsked && S.min < C.teaUntil) mode = 'evening';
    } else if (r && r.stage !== 'signed' && !r.kept && r.signs !== 'no' && S.min < X.N.clock.nine) mode = 'morning';
    else if (r && r.stage === 'signed') mode = 'after';
    if (isWed && !awake(X, 'ada')) return void put(X, { do: 'nothing', act: 'knock', on: who });
  } else if (who === 'peart') {
    if (isWed) {
      if (S.told.some((t) => t.a === 'ada' && t.b === 'peart')) return void openTalk(X, 'peart', 'door'); // she is in his back room
      if (r && (r.stage === 'means' || r.stage === 'home')) mode = 'door';
      else if (r && (r.stage === 'going' || r.stage === 'atbox')) mode = 'street';
      else if (r && (r.stage === 'told' || r.stage === 'calling')) mode = 'toolate';
      else if (S.min < C.peartShuts) mode = 'evening';
      if (!awake(X, 'peart')) return void put(X, { do: 'nothing', act: 'knock', on: who });
    } else if (r && r.stage !== 'signed' && !r.kept && r.signs !== 'no' && S.min < X.N.clock.nine) mode = 'morning';
    else if (r && r.stage === 'signed') mode = 'after';
  } else if (who === 'jason') mode = r && live(r) ? 'saw' : 'box';
  else if (who === 'ron') mode = isWed ? (S.want.kind || S.min < C.rank ? 'door' : 'want') : S.did.ritatoldron && !S.did.ronstold ? 'ticket' : 'idle';
  else if (who === 'darren') mode = isWed ? (S.min >= C.darrenLeaves ? 'night' : S.did.debtdone || S.did.darrendone ? 'idle' : 'debt') : 'back';
  else if (who === 'rita') mode = isWed ? (S.things.window !== 'whole' && S.min >= C.ritaBack ? 'step' : 'idle') : 'boards';
  else if (who === 'pauline') mode = !isWed && S.min >= C.brenda && !S.did.lasttaken && !S.did.lastrefused && S.min < C.brendaWaitsUntil ? 'last' : isWed && S.min >= C.paulineSends && !S.did.faretaken && !S.did.farerefused && !S.did.ritabus ? 'fare' : 'idle';
  else if (who === 'sheila') mode = isWed ? 'evening' : S.did.sheilamorning ? 'idle' : 'morning';
  if (who === 'sheila' && mode === 'morning') S.did.sheilamorning = true;
  openTalk(X, who, mode);
}
// Running after somebody who is on her way, or driving at him.
function reaches(X, who, how) {
  const S = X.S, r = S.resolve[who];
  if (how === 'drive') {
    advance(X, minutesIn(X.N.hands.driveAtSeconds, X.N));
    if (S.talk || X.meets) return 0;
    strikes(X, who, 'car');
    sayFirst(X, who, ['car', 'hit']);
    person(X, who).down = true;
    later(X, minutesIn(X.N.hands.shoveDownSeconds, X.N), 'getsUp', who);
    hurt(X, who);
    return 0;
  }
  const left = advance(X, minutesIn(X.N.hands.catchSeconds, X.N));
  if (S.talk || X.meets) return left;
  if (!live(r) && r.stage !== 'signing' && r.stage !== 'atbox') return 0; // too late to catch
  put(X, { do: 'sound', what: 'Oi!', at: S.frank.at });
  S.frank.at = r.stage === 'signing' ? 'pearts' : who === 'jason' ? 'box' : 'pearts';
  openTalk(X, who, who === 'jason' ? 'saw' : r.stage === 'signing' ? 'morning' : 'street');
  return 0;
}

// ---------- save and load ----------
export const save = (S) => JSON.stringify(S);
export function load(text) {
  const S = JSON.parse(text);
  if (S.v !== VERSION) throw new Error('a save of another version: ' + S.v);
  return S;
}
