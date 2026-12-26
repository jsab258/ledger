// What a witness does with what she has seen. Ada goes to the telephone in her hall. Peart stands a minute, then walks
// to the box. Jason rides off to Danny. Rita, when it is her own glass and she is upstairs, comes down. Ron looks the
// other way. Until a call is made or a statement signed, nothing is on paper, and Frank can still reach them.
import { happened, hold, best, heldBy } from './minds.js';
import { put, later, wed, whereIs, person, metres, moment, inStreet, canSee, at, warm } from './stage.js';
import { minutesIn } from './clock.js';
import { RUNGS } from './senses.js';
import { noteDown, learns, lineOf, strikeOut } from './ledger.js';
import { tellsPolice } from './deeds.js';
import { comes } from './constable.js';
import { ownedBy } from './breakins.js';

const known = (h) => h.rung >= RUNGS.indexOf('known') || (h.how === 'party' && h.by === 'frank');
export const live = (r) => !!r && ['means', 'waits', 'going', 'calling'].includes(r.stage);
// Can Frank see somebody from where he stands?
export function inHisSight(X, who) {
  const S = X.S;
  if (S.frank.asleep || !(inStreet(X, S.frank.at) || S.frank.at === 'mickeys')) return false;
  return canSee(X, who, S.frank.at) || person(X, who).put !== null;
}
function notices(X, who, line) {
  if (inHisSight(X, who)) learns(X.S, who, 'looks', line, {});
}
export function meansTo(X, who, h) {
  const S = X.S, N = X.N, old = S.resolve[who];
  if (h.rung && h.rung < RUNGS.indexOf('a shape')) return null;
  if (old && old.ev === h.ev) {
    old.rung = Math.max(old.rung, h.rung);
    if (known(h) && old.name !== 'lied') old.name = 'keeps';
    return old;
  }
  if (old && live(old)) return old;
  if (old && person(X, who).afraid && old.stage === 'stopped') return old; // he was told what happens to people who talk
  const start = (stage) => {
    S.resolve[who] = { who, ev: h.ev, rung: h.how === 'found' ? 0 : h.rung || RUNGS.indexOf('known'), name: known(h) ? 'keeps' : 'loses', stage, signs: 'yes', since: S.min, tries: 0, asked: 0, blocks: 0, kept: false, called: false };
    return S.resolve[who];
  };
  if (who === 'ron') {
    if (S.did.ronlooked === h.ev) return null;
    S.did.ronlooked = h.ev;
    put(X, { do: 'person', who, what: 'looks away' });
    notices(X, who, 'saw.ron');
    return null;
  }
  if (who === 'ada' || who === 'peart') {
    if (!tellsPolice(X, who, h.how === 'party' || ownedBy(S, h, who))) return null;
    const r = start('means');
    put(X, { do: 'person', who, what: 'stands quite still and looks', at: whereIs(X, who) });
    notices(X, who, 'saw.' + who);
    person(X, who).window = S.min + minutesIn(N.witness.adaWaitsForHimSeconds, N);
    later(X, minutesIn(who === 'ada' ? N.walk.standsFirstSeconds : N.witness.peartHesitatesSeconds, N), 'setsOff', who);
    return r;
  }
  if (who === 'jason') {
    const r = start('means');
    put(X, { do: 'person', who, what: 'stands up straight and looks' });
    notices(X, who, 'saw.jason');
    later(X, minutesIn(N.witness.jasonLooksSeconds, N), 'setsOff', who);
    return r;
  }
  if (who === 'darren') {
    const rank = whereIs(X, who) === 'rank';
    put(X, { do: 'person', who, what: rank ? 'stops talking and looks' : 'stands up straight and looks' });
    notices(X, who, rank ? 'saw.darren.rank' : 'saw.darren');
  }
  if (who === 'rita') notices(X, who, 'saw.rita');
  return null;
}
// He gave her his word, or she gave him the night, and then she watches him go back and put his arm in. That is the end of that.
export function wentBack(X, who) {
  const S = X.S, N = X.N, r = S.resolve[who];
  if (!r || !['ada', 'peart'].includes(who) || !['stopped', 'waiting'].includes(r.stage) || person(X, who).afraid || r.kept) return;
  Object.assign(r, { stage: 'means', signs: 'yes', promise: null, wentback: true });
  person(X, who).did.wentback = true;
  S.did['wentback:' + who] = true;
  warm(X, who, -N.word.lieCosts);
  put(X, { do: 'person', who, what: 'is back at the window, and sees', at: whereIs(X, who) });
  if (inHisSight(X, who)) noteDown(S, 'day', 'wentback:' + who, { line: 'wentback', fill: { who }, ink: false });
  for (const key of ['promise:' + who, 'stopped:' + who]) strikeOut(S, key, 'wentback');
  later(X, minutesIn(who === 'ada' ? N.walk.standsFirstSeconds : N.witness.peartHesitatesSeconds, N), 'setsOff', who);
  moment(X, who + ' watched him go back for the watch after his word');
}
// Her mind made up, she goes.
export function setsOff(X, who) {
  const S = X.S, N = X.N, r = S.resolve[who];
  if (!r || (r.stage !== 'means' && r.stage !== 'waits')) return;
  if (who === 'ada') {
    if (r.stage === 'means' && !r.wentback && person(X, 'ada').regard >= N.word.waitsFrom && best(S, 'ada', 'window')) {
      r.stage = 'waits';
      put(X, { do: 'person', who, what: 'stays at her window, looking at him' });
      later(X, minutesIn(N.witness.adaWaitsForHimSeconds, N), 'setsOff', who);
      return;
    }
    r.stage = 'going';
    person(X, 'ada').window = null;
    put(X, { do: 'person', who, what: S.things.adaPhone === 'works' ? 'goes to her telephone' : 'goes next door' });
    if (S.things.adaPhone !== 'works') return void later(X, minutesIn(N.witness.tellsNextDoorSeconds, N), 'tellsNextDoor', who);
    later(X, minutesIn(N.witness.adaRingsAfterSeconds, N), 'rings', who);
  } else if (who === 'peart') {
    r.stage = 'going';
    person(X, 'peart').window = null;
    const walk = metres(X, 'peart', 'box') / N.walk.witnessMetresPerSecond;
    const lasts = inHisSight(X, 'peart') ? Math.max(walk, N.walk.atLeastSecondsInHisSight) : walk;
    r.leftAt = S.min;
    r.dueAt = S.min + minutesIn(lasts, N);
    person(X, 'peart').put = { at: 'pearts', until: null, walking: true };
    put(X, { do: 'person', who, what: 'comes out and walks to the phone box', to: 'box', seconds: lasts });
    if (inHisSight(X, 'peart')) learns(S, who, 'looks', 'saw.peart', {});
    later(X, minutesIn(lasts, N), 'atTheBox', who);
  } else if (who === 'jason') {
    r.stage = 'going';
    put(X, { do: 'person', who, what: 'gets on his bike', seconds: N.witness.jasonRidesSeconds });
    later(X, minutesIn(N.witness.jasonRidesSeconds, N), 'rodeOff', who);
  }
}
// At the box: free, he rings. Frank in it or in front of it, he waits, and goes home in the end.
export function atTheBox(X, who) {
  const S = X.S, r = S.resolve[who];
  if (!r || r.stage !== 'going') return;
  if (S.frank.at === 'box') {
    r.blocks += 1;
    put(X, { do: 'person', who, what: 'stops outside the box and waits' });
    moment(X, 'stood in the phone box');
    S.did.stoodinbox = true;
    X.meets = { who, mode: 'street' };
    r.stage = 'atbox';
    return;
  }
  r.stage = 'calling';
  put(X, { do: 'person', who, what: 'is in the phone box with the door pulled to' });
  later(X, minutesIn(X.N.witness.callSeconds, X.N), 'called', who);
}
export function turnsHome(X, who) {
  const S = X.S, r = S.resolve[who];
  r.stage = 'home';
  person(X, who).put = null;
  put(X, { do: 'person', who, what: 'turns round and goes home' });
  later(X, minutesIn(X.N.witness.ownShopAfterSeconds, X.N), 'ringsFromHome', who);
}
export function rings(X, who) {
  const r = X.S.resolve[who];
  if (!r || (r.stage !== 'going' && r.stage !== 'home')) return;
  r.shop = r.stage === 'home';
  r.stage = 'calling';
  put(X, { do: 'person', who, what: 'is on the telephone' });
  later(X, minutesIn(X.N.witness.callSeconds, X.N), 'called', who);
}
// Whatever else of his they have seen goes down the same wire, or onto the same sheet.
export function tellsSeen(X, who, but, named) {
  const S = X.S;
  for (const x of heldBy(S, who)) if (x.ev !== but && ['window', 'blow', 'wire'].includes(x.kind) && ['saw', 'party', 'heard'].includes(x.how) && !heldBy(S, 'haigh').some((h) => h.ev === x.ev && h.from === who)) hold(S, 'haigh', S.events.find((e) => e.id === x.ev), { how: 'told', from: who, fromHold: x.id, by: named ? x.by : null, rung: x.rung, sure: x.sure, hop: 1, slots: x.slots }, X.N);
}
// What Frank said to them about it goes with it: a threat, money, another name, that he owned up, that he promised.
export function tellsAll(X, who) {
  const S = X.S;
  for (const x of heldBy(S, who)) if (SAIDTOTHEM.includes(x.kind) && x.how === 'party' && !heldBy(S, 'haigh').some((h) => h.ev === x.ev && h.from === who)) hold(S, 'haigh', S.events.find((e) => e.id === x.ev), { how: 'told', from: who, fromHold: x.id, by: x.by, rung: x.rung, sure: x.sure, hop: 1, slots: x.slots }, X.N);
}
const SAIDTOTHEM = ['threat', 'bribe', 'blame', 'denied', 'begged', 'owned', 'ownedblow', 'promise', 'help'];
// The call is made: the station has what she could say, and the constable is on his way.
export function called(X, who) {
  const S = X.S, N = X.N, r = S.resolve[who];
  if (!r || r.stage !== 'calling') return;
  r.stage = 'told';
  r.called = true;
  person(X, who).put = null;
  const h = S.holds[who].find((x) => x.ev === r.ev), named = known(h) && r.name === 'keeps';
  happened(S, 'called', { by: who, on: null, named });
  hold(S, 'haigh', S.events.find((e) => e.id === r.ev), { how: 'told', from: who, fromHold: h.id, by: named ? 'frank' : null, rung: h.rung, sure: h.sure, hop: 1, slots: h.slots }, N);
  tellsSeen(X, who, r.ev, named);
  if (named) tellsAll(X, who);
  const claim = best(S, who, 'blame');
  if (claim && r.name !== 'keeps') hold(S, 'haigh', S.events.find((e) => e.id === claim.ev), { how: 'told', from: who, fromHold: claim.id, by: 'frank', sure: claim.sure, hop: 1, slots: claim.slots }, N);
  put(X, { do: 'person', who, what: 'puts the telephone down', at: who === 'ada' && S.things.adaPhone !== 'works' ? 'pearts' : who === 'peart' && !r.shop ? 'box' : 'home' });
  if (lineOf(S, 'knows:' + who) && !S.frank.asleep && (S.frank.at === 'mickeys' || inStreet(X, S.frank.at))) noteDown(S, 'day', 'rang:' + who, { line: who === 'ada' && S.things.adaPhone !== 'works' ? 'rang.nextdoor' : 'rang', fill: { who }, ink: false });
  S.did['rang:' + who] = true;
  const O = S.officer;
  if (!wed(X)) {
    // by day it is taken down there and then: it stands as a signature does
    S.did.signed = true;
    S.did['signed:' + who] = true;
    S.did.anotherdeed = true;
    if (named) S.did.signednamed = true;
    r.stage = 'signed';
    moment(X, who + ' rang the police by day' + (named ? ' with his name' : ''));
    return;
  }
  O.calls.push({ by: who, named, min: S.min });
  const knew = O.named;
  if (named) O.named = true;
  else O.described = true;
  // he has been and gone, and now there is a name, or somebody hurt: he comes back
  if (O.done && named && !O.second && !S.did.arrested && (!knew || S.did['hit:' + who])) {
    Object.assign(O, { second: true, done: false, asked: false, warned: false, comesAt: comes({ calledMin: S.min }, N) });
    at(X, O.comesAt, 'officer', 'again');
  }
  if (!O.done && O.comesAt === null) {
    O.comesAt = comes({ calledMin: S.min }, N);
    at(X, O.comesAt, 'officer', 'call');
  }
  moment(X, who + ' rang the police' + (named ? ' with his name' : ''));
}
// Jason is out of reach: Danny has it within the quarter hour.
export function rodeOff(X) {
  const S = X.S, r = S.resolve.jason;
  if (!r || r.stage !== 'going') return;
  r.stage = 'told';
  S.did.jasonGone = true;
  put(X, { do: 'person', who: 'jason', what: 'rides off up the lane' });
  later(X, X.N.day.jasonTellsDannyAfter, 'jasonTellsDanny', null);
  moment(X, 'the lad rode off to Danny');
}
// Somebody is stopped, or waits till morning.
export function settles(X, who, res) {
  const S = X.S, r = S.resolve[who];
  if (!r) return;
  r.signs = res.signs;
  if (res.name === 'loses') r.name = 'lied';
  const beforeCall = live(r) || r.stage === 'atbox' || r.stage === 'home';
  if (res.tonight === 'stops' || res.tonight === 'waits') {
    for (const w of ['setsOff', 'rings', 'atTheBox', 'called', 'rodeOff', 'ringsFromHome', 'tellsNextDoor']) S.due = S.due.filter((d) => !(d.what === w && d.arg === who) && !(w === 'rodeOff' && who === 'jason' && d.what === w));
    if (beforeCall) r.stage = res.tonight === 'stops' ? 'stopped' : 'waiting';
    if (person(X, who).put && person(X, who).put.walking) {
      person(X, who).put = null;
      put(X, { do: 'person', who, what: 'turns round and goes home' });
    }
    moment(X, who + (res.tonight === 'stops' ? ' was stopped' : ' will sleep on it'));
  }
}

