// What Frank does, with hands or words, and who holds it afterwards.
import { happened, hold, best, heldBy } from './minds.js';
import { put, later, witnessed, nearby, whereIs, awake, atWindow, metres, canSee, warm, indoorsOf, moment, person, wed } from './stage.js';
import { caught, hears, lightAt, RUNGS } from './senses.js';
import { minutesIn } from './clock.js';
import { yields, wouldReport } from './witness.js';
import { flow } from './money.js';
import { roll } from './base.js';
import { noteDown } from './ledger.js';
import { meansTo, wentBack } from './walks.js';
import { rowAt, siteAt, siteMade, usualPlace, deedOf, ledgerLine, ledgerFill } from './breakins.js';

// A noise: whoever is in reach and is not looking comes to a window or lifts his head; he holds that he heard it.
export function noise(X, what, place, ev) {
  const S = X.S, N = X.N, heard = [];
  put(X, { do: 'sound', what, at: place });
  for (const who in S.people) {
    if (S.people[who].down || S.people[who].away) continue;
    const here = whereIs(X, who), inside = indoorsOf[who] === here;
    if (!X.D.street.places[here] && who !== 'haigh') continue;
    if (who === 'haigh') continue;
    const m = metres(X, who, place);
    if (!hears({ what, metres: m, indoors: inside, asleep: !awake(X, who) }, S.min, N)) continue;
    heard.push(who);
    if (ev) hold(S, who, ev, { how: 'heard', by: null, rung: RUNGS.indexOf('a noise'), slots: { when: S.min } }, N);
    if (inside && !atWindow(X, who)) later(X, minutesIn(who === 'ada' ? N.sound.adaComesSeconds : N.sound.comesToWindowSeconds, N), 'comesToWindow', { who, ev: ev ? ev.id : null, wake: !awake(X, who) });
  }
  return heard;
}
// Everybody who has eyes on a place now, and what each one catches of Frank there.
export function look(X, place, o) {
  const S = X.S, N = X.N, list = [];
  for (const who in S.people) {
    if (S.people[who].down || (who === 'jason' && whereIs(X, who) === 'mickeys')) continue; // the lad by the fire has his back to the street
    const here = whereIs(X, who), inside = indoorsOf[who] === here;
    if (who === 'haigh') {
      if (!(X.officerNear || (S.officer && S.officer.at === place))) continue;
      list.push({ who, rung: RUNGS.indexOf('known') });
      continue;
    }
    if (!X.D.street.places[here] || !canSee(X, who, place)) continue;
    if (inside && !atWindow(X, who)) continue;
    if (!awake(X, who) && !(S.people[who].window > S.min)) continue;
    const eyes = X.eyes && X.eyes.find((e) => e.who === who);
    const light = eyes && eyes.light !== undefined ? eyes.light : lightAt(place, S.min, X.D.street, N, !!rowAt(X.D, place) && siteAt(S, X.D, place).lamp === 'out');
    let rung = caught({ metres: metres(X, who, place), light, knows: !!S.knows[who], turned: !!(o && o.turned) }, N);
    if (rung === RUNGS.indexOf('a face') && S.knows[who]) rung = RUNGS.indexOf('known');
    if (rung) list.push({ who, rung });
  }
  return list;
}
// The deed at the window as each watcher catches it, step by step: 'broke', 'reached', 'left'.
export function watched(X, step, place) {
  const S = X.S, N = X.N, ev = S.events.find((e) => e.id === siteAt(S, X.D, place).deed);
  if (!ev) return [];
  const seen = look(X, place);
  for (const w of seen) {
    const known = w.rung === RUNGS.indexOf('known');
    // the hour she gives is the hour she saw it first
    const had = heldBy(S, w.who).find((h) => h.ev === ev.id && h.how === 'saw'), slots = had && had.slots.when ? {} : { when: S.min };
    if (step === 'broke') slots.how = ev.how;
    if (step === 'reached' || (step === 'left' && ev.took)) slots.took = ev.took || 'nothing';
    if (step === 'putback') slots.took = 'nothing';
    const h = hold(S, w.who, ev, { how: 'saw', by: known ? 'frank' : null, rung: w.rung, slots }, N);
    h.steps = (h.steps || []).concat(step);
    if (S.frank.cut && step !== 'broke' && known) hold(S, w.who, happenedOnce(X, 'cut', {}), { how: 'saw', by: 'frank' }, N);
    meansTo(X, w.who, h);
    if (step === 'reached' && known) wentBack(X, w.who);
    if (whereIs(X, 'haigh') && w.who === 'haigh') S.officer.saw = true;
  }
  return seen;
}
export function happenedOnce(X, kind, o) {
  return X.S.events.find((e) => e.kind === kind && !(o && o.on && e.on !== o.on)) || happened(X.S, kind, o);
}

// ---------- the window ----------
export function breaks(X, how, place) {
  const S = X.S, row = rowAt(X.D, place), T = siteMade(S, X.D, place);
  T.window = 'broken';
  T.how = how;
  T.brokeAt = Math.round(S.min);
  const ev = happened(S, 'window', { at: place, on: row.owner, how, took: null });
  T.deed = ev.id;
  S.did.broke = true;
  put(X, { do: 'thing', thing: row.window, is: 'broken', how });
  noteDown(S, 'day', row.usual ? 'window' : 'window:' + place, { line: ledgerLine(X.D, place, 'window.' + how), fill: ledgerFill(X.D, place) });
  noise(X, how === 'stone' ? 'glassStone' : 'glassCoat', place, ev);
  watched(X, 'broke', place);
  // an owner who stood at the window and watched it go comes down to it as one who only heard it does
  if (atWindow(X, row.owner)) later(X, minutesIn(X.N.sound.comesToWindowSeconds, X.N), 'comesToWindow', { who: row.owner, ev: ev.id });
  if (row.lamp && how === 'stone' && roll(S.seed, 'lamp', X.N) < X.N.hands.stoneTakesLightOneIn) {
    T.lamp = 'out';
    put(X, { do: 'thing', thing: row.lamp, is: 'out' });
    moment(X, 'the brick took the light out');
  }
  later(X, minutesIn(X.N.sound.looksOutSeconds, X.N), 'nobodySaw', null);
  moment(X, 'broke ' + row.short + '\'s window with ' + how);
  return ev;
}
export function takesWatch(X, careful, place) {
  const S = X.S, row = rowAt(X.D, place), T = siteAt(S, X.D, place), ev = S.events.find((e) => e.id === T.deed);
  ev.took = row.thing;
  T.watch = 'frank';
  S.did.took = true;
  put(X, { do: 'thing', thing: row.thing, is: 'frank' });
  noteDown(S, 'day', row.thing, { line: ledgerLine(X.D, place, 'watch.taken'), fill: ledgerFill(X.D, place) });
  if (!careful) {
    S.frank.cut = true;
    put(X, { do: 'thing', thing: 'hand', is: 'cut' });
    noteDown(S, 'day', 'cut', { line: ledgerLine(X.D, place, 'cut') });
  }
  watched(X, 'reached', place);
  moment(X, 'took the ' + row.thing + (careful ? '' : ' and cut his hand'));
}
// The watch, or whatever came out of the window at that place, changes hands or place. Whoever is given it holds that Frank had it.
export function watchGoes(X, to, place) {
  const S = X.S, from = place || usualPlace(X.D), thing = rowAt(X.D, from).thing;
  siteAt(S, X.D, from).watch = to;
  put(X, { do: 'thing', thing, is: to });
  moment(X, 'the ' + thing + ' went to ' + to);
}

// ---------- words that are acts ----------
// Somebody who is not in the talk has heard what he said: it is to be seen that they could, so that nothing comes back from nowhere.
export function couldHear(X, near) {
  for (const who of near || []) if (!X.S.talk || !(X.S.talk.ears || []).includes(who)) {
    if (X.S.talk) X.S.talk.ears = (X.S.talk.ears || []).concat(who);
    put(X, { do: 'person', who, what: 'is near enough to hear', at: whereIs(X, who) });
  }
}
export function threatens(X, who, own) {
  const S = X.S, ev = happened(S, 'threat', { on: who, at: S.frank.at }), near = nearby(X, S.frank.at, who);
  witnessed(X, ev, who, near);
  if (own) for (const w in S.holds) for (const h of heldBy(S, w)) if (h.ev === ev.id) h.slots = Object.assign({}, h.slots, { own: true, words: own });
  couldHear(X, near);
  S.menace = X.N.report.menace;
  person(X, who).did.threatened = true;
  person(X, who).afraid = yields(X.N.people[who].nerve, S.menace, X.N);
  if (who === 'rita') later(X, X.N.day.ritaRingsAfter, 'ritaRingsOf', 'threat');
  moment(X, 'threatened ' + who);
  return person(X, who).afraid;
}
export function offers(X, who, pence, taken) {
  const S = X.S, ev = happened(S, 'bribe', { on: who, at: S.frank.at, sum: pence });
  hold(S, who, ev, { how: 'party', sure: X.N.sure.party, slots: { sum: pence } }, X.N);
  for (const w of nearby(X, S.frank.at, who)) hold(S, w, ev, { how: 'heard', sure: X.N.sure.heardSaid, slots: { sum: pence } }, X.N);
  couldHear(X, nearby(X, S.frank.at, who));
  person(X, who).did.bribed = true;
  if (taken) {
    flow(S, pence, 'frank', who, 'quiet');
    person(X, who).paid += pence;
    put(X, { do: 'purse', pence: S.frank.pence });
  }
  moment(X, (taken ? 'paid ' : 'offered money to ') + who);
}
// He gives somebody else's name. The tale is his, and travels as his.
export function blames(X, who, of) {
  const S = X.S, ev = happened(S, 'blame', { on: null, to: who, of, at: S.frank.at });
  hold(S, who, ev, { how: 'party', by: 'frank', sure: X.N.sure.party, slots: { of } }, X.N);
  for (const w of nearby(X, S.frank.at, who)) hold(S, w, ev, { how: 'heard', by: 'frank', sure: X.N.sure.heardSaid, slots: { of } }, X.N);
  couldHear(X, nearby(X, S.frank.at, who));
  person(X, who).did.blamed = true;
  S.did.blamed = true;
  S.did['blamed:' + of] = true;
  noteDown(S, 'day', 'blame:' + of + ':' + who, { line: 'blamed', fill: { of, who } });
  // the constable says he'll have a word, Danny says he'll ask, and Rita has a telephone: they do
  if (who === 'haigh' && of === 'darren' && S.min < X.N.clock.wake) later(X, X.N.day.haighAsksAfter, 'haighAsks', null);
  else if (who === 'haigh' && X.D.facts.asked.includes(of) && S.min < X.N.clock.wake) later(X, X.N.day.haighAsksAfter, 'haighAsksOf', of);
  if (who === 'danny' && of === 'darren') later(X, X.N.day.dannyAsksAfter, 'dannyAsks', null);
  if (who === 'rita' && of === 'jason') later(X, X.N.day.ritaRingsAfter, 'ritaRingsOf', 'blame');
  moment(X, 'told ' + who + ' it was ' + of);
  return ev;
}
export function denies(X, who) {
  const S = X.S, ev = happened(S, 'denied', { on: who, at: S.frank.at });
  hold(S, who, ev, { how: 'party', by: 'frank', sure: X.N.sure.party }, X.N);
  person(X, who).did.denied = true;
  S.did['denied:' + who] = true;
  moment(X, 'denied it to ' + who);
}
// Only asking counts too: whoever is asked can say that he asked.
export function begs(X, who) {
  if (best(X.S, who, 'begged')) person(X, who).did.askedtwice = true;
  hold(X.S, who, happened(X.S, 'begged', { on: who, at: X.S.frank.at }), { how: 'party', by: 'frank', sure: X.N.sure.party }, X.N);
  moment(X, 'asked ' + who + ' to keep quiet');
}
export function ownsUp(X, who) {
  if (!X.S.did.broke) return ownsBlow(X, who);
  const S = X.S, deed = deedOf(S), T = siteAt(S, X.D, deed.at), slots = { how: T.how || 'stone', took: deed.took || 'nothing', when: T.brokeAt };
  const ev = happened(S, 'owned', { on: null, at: S.frank.at, site: deed.at });
  hold(S, who, ev, { how: 'party', by: 'frank', sure: X.N.sure.party, slots }, X.N);
  for (const w of nearby(X, S.frank.at, who)) hold(S, w, ev, { how: 'heard', by: 'frank', sure: X.N.sure.heardSaid, slots }, X.N);
  couldHear(X, nearby(X, S.frank.at, who));
  person(X, who).did.owned = true;
  S.did['owned:' + who] = true;
  S.did.owned = true;
  noteDown(S, 'day', 'owned:' + who, { line: 'owned', fill: { who } });
  if (who === deed.on) keepsHisWord(X);
  moment(X, 'owned up to ' + who);
  return ev;
}
// With no window broken there is only the blow to own.
export function ownsBlow(X, who, which) {
  const S = X.S, blow = which || S.events.filter((e) => e.kind === 'blow' && e.by === 'frank').pop();
  if (!blow) return null;
  const ev = happened(S, 'ownedblow', { on: blow.on, at: S.frank.at });
  hold(S, who, ev, { how: 'party', by: 'frank', sure: X.N.sure.party }, X.N);
  couldHear(X, nearby(X, S.frank.at, who));
  person(X, who).did.ownedblow = true;
  noteDown(S, 'day', 'ownedblow:' + who, { line: 'ownedblow', fill: { who, on: blow.on } });
  moment(X, 'owned to ' + who + ' that he hit somebody');
  return ev;
}
// He promised a witness he would tell Rita himself. Telling her, in any words that own it, keeps the promise.
export function keepsHisWord(X, to) {
  const S = X.S, deed = deedOf(S), told = to || deed.on;
  for (const who in S.resolve) {
    const r = S.resolve[who];
    if (r.signs === 'if' && !r.kept && (r.promise || (deed && deed.on)) === told) {
      r.kept = true;
      r.signs = 'no';
      const ev = happened(S, 'promise', { on: who, kept: true, to: !to ? told : S.events.find((e) => e.id === r.ev).on });
      if (canSee(X, who, S.frank.at) || who === 'peart') {
        hold(S, who, ev, { how: 'saw', by: 'frank', sure: X.N.sure.known }, X.N);
        // what the witness has to tell of now is that he went over and said it
        const said = S.events.filter((e) => e.kind === (!to ? 'owned' : 'sorry')).pop(), hers = S.holds[who].find((h) => h.ev === r.ev);
        if (said) hold(S, who, said, { how: 'saw', by: 'frank', sure: X.N.sure.known, slots: Object.assign({}, hers && hers.slots) }, X.N);
      }
      noteDown(S, 'day', 'kept:' + who, !to ? { line: ledgerLine(X.D, deed.at, 'promise.kept'), fill: ledgerFill(X.D, deed.at, { who }) } : { line: 'promise.keptblow', fill: { who, on: ev.to } });
      moment(X, 'kept his word to ' + who);
    }
  }
}

// ---------- hands on people ----------
export function strikes(X, who, how) {
  const S = X.S, N = X.N, P = person(X, who);
  const ev = happened(S, 'blow', { on: who, at: S.frank.at, how });
  hold(S, who, ev, { how: 'party', by: S.knows[who] ? 'frank' : null, sure: N.sure.party, slots: { how } }, N);
  S.did.blow = true;
  S.did['hit:' + who] = true;
  S.menace = N.report.menaceAfterBlow;
  if (P.did.struck) P.did.struckbefore = true;
  P.did.struck = true;
  P.did.shoved = how !== 'hit' && (P.did.shoved || !P.did.struckbefore); // pushed over, and never a fist
  warm(X, who, -N.word.blowCosts);
  P.afraid = N.people[who].nerve < N.yield.nerveTimes;
  noise(X, 'blow', S.frank.at, null);
  if (who === 'rita') later(X, N.day.ritaRingsAfter, 'ritaRingsOf', 'blow'); // that is what she pays him for
  for (const w of look(X, S.frank.at)) {
    if (w.who === who) continue;
    const h = hold(S, w.who, ev, { how: 'saw', by: w.rung === RUNGS.indexOf('known') ? 'frank' : null, rung: w.rung, slots: { how } }, N);
    meansTo(X, w.who, h);
  }
  put(X, { do: 'person', who, what: how === 'car' ? 'jumps clear and goes down' : 'goes down', from: how });
  const before = !wed(X) && S.events.some((e) => e.kind === 'blow' && e.on === who && e.by === 'frank' && e.id !== ev.id && e.min < N.clock.thursdayFrom);
  noteDown(S, 'day', 'blow:' + who + ':' + how + (before ? ':again' : ''), { line: 'blow.' + how + (before ? '.again' : ''), fill: { who } });
  moment(X, how + ' ' + who);
  return ev;
}
// He says sorry to somebody he put on the ground.
export function makesUp(X, who) {
  const S = X.S, ev = happened(S, 'sorry', { on: who, at: S.frank.at });
  person(X, who).did.madeup = true;
  hold(S, who, ev, { how: 'party', by: 'frank', sure: X.N.sure.party }, X.N);
  for (const w of nearby(X, S.frank.at, who)) hold(S, w, ev, { how: 'heard', by: 'frank', sure: X.N.sure.heardSaid }, X.N);
  warm(X, who, X.N.word.smallKindness);
  keepsHisWord(X, 'blow:' + who);
  noteDown(S, 'day', 'sorry:' + who, { line: 'sorry', fill: { who } });
  moment(X, 'said sorry to ' + who);
}
export function kindTo(X, who, what, by) {
  const S = X.S, ev = happened(S, 'help', { on: who, what, at: S.frank.at });
  hold(S, who, ev, { how: 'party', by: 'frank', sure: X.N.sure.party }, X.N);
  person(X, who).did.helped = true;
  warm(X, who, by === undefined ? X.N.word.smallKindness : by);
  moment(X, 'helped ' + who + ' with ' + what);
}
export const serious = (X, who) => {
  const N = X.N.report;
  if (best(X.S, who, 'blow') || best(X.S, who, 'wire')) return N.assault;
  const h = best(X.S, who, 'window');
  return h && h.slots.took === rowAt(X.D, X.S.events.find((e) => e.id === h.ev).at).thing ? N.theft : N.damage;
};
export const tellsPolice = (X, who, victim) => wouldReport(Object.assign({ serious: serious(X, who), ownStreet: true, victim: !!victim, menace: X.S.menace, afraid: person(X, who).afraid, regard: person(X, who).regard }, { law: X.N.people[who].law, nerve: X.N.people[who].nerve }), X.N);
