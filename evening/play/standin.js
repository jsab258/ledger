// The stand-in for a picture: it walks him from place to place, drives the fares, and says what stands in the street,
// all from the plain numbers in data/street.json. A real picture replaces this file and nothing else.
import { knownOf, thoughtOf, newIn } from '../rules/ledger.js';
import { roll, far } from '../rules/base.js';
import { plain } from '../rules/hear.js';
import { whereIs, inOffice, inStreet, atWindow } from '../rules/stage.js';
const GO = ['mickeys', 'rank', 'laveracks', 'adas', 'pearts', 'ritas', 'lane', 'box', 'quay'];
export function placesFrom(S, D) {
  if (S.talk || S.trip || S.over || S.frank.at === 'station') return [];
  return GO.filter((p) => p !== S.frank.at);
}
// Late, and nothing keeping him: bed is one press away, wherever he stands.
export const bedtime = (S, D) => !S.talk && !S.trip && !S.over && S.frank.at !== 'station' && S.min >= D.numbers.day.ronHome && S.min < D.numbers.clock.dayAgain;
// Typed where nobody is talking to him, 'go to Ada Vane's door' is a way to go, 'wait' is a wait and 'to bed' is bed. The
// names of the places as a player may put them are G.goWords (stage.json).
export function wayTyped(text, S, D, G) {
  if (S.talk || S.trip || S.over) return null;
  const s = plain(text), W = G.goWords, starts = (l) => l.some((w) => s.startsWith(' ' + w + ' ')), has = (l) => l.some((w) => s.includes(' ' + w + ' '));
  if (bedtime(S, D) && starts(W.bed)) return { bed: true };
  if (starts(W.wait) && s.trim().split(' ').length <= W.wait.length) return { wait: true };
  if (!starts(W.go)) return null;
  const to = placesFrom(S, D).find((p) => has(W.places[p]));
  return to ? { go: to, run: has(W.run) } : null;
}
// One thing the player does, as the inputs the rules take (door/DOOR.md).
export function inputsFor(action, S, D) {
  const list = inputsOf(action, S, D);
  return action.eyes ? list.map((i) => Object.assign({}, i, { eyes: action.eyes })) : list; // a picture's own measuring rides along
}
function inputsOf(action, S, D) {
  const N = D.numbers, St = D.street.places;
  if (action.go) {
    const from = St[S.frank.at] || St.way, away = from.away, secs = away ? N.drive.fareBackSeconds : far(from, St[action.go]) / (action.run ? N.walk.runMetresPerSecond : N.walk.metresPerSecond);
    return [{ frank: { at: 'way', how: away ? 'car' : action.run ? 'run' : 'walk' } }, { time: Math.max(1, Math.round(secs)) }, { frank: { at: action.go, how: 'still' }, ifFree: true }];
  }
  if (action.bed) return (S.frank.at === 'mickeys' ? [] : inputsFor({ go: 'mickeys' }, S, D)).concat({ hands: 'sleep', ifFree: true, at: 'mickeys' });
  // an hour at the most, and less when something comes: nobody's morning goes by in one press
  if (action.wait === true && S.min >= N.clock.nine) return [{ until: S.min + N.clock.minutesPerHour }];
  if (action.wait) return [{ time: action.wait === true ? N.clock.realSecondsPerGameHour : action.wait }];
  if (action.until) return [{ until: action.until }];
  return [action];
}
const HITS = ['lamp post', 'bins', 'gatepost', 'van'];
export function drives(S, D) {
  const t = S.trip, N = D.numbers;
  if (!t || !t.going) return [];
  const quick = t.how === 'quick', out = [{ time: Math.round(N.drive.fareOutSeconds * (quick ? N.drive.quickSaves : 1)) }];
  if (quick && roll(S.seed, 'hits' + t.who, N) < N.drive.quickHitsOneIn) {
    const m = N.drive.quickMph, mph = Math.round(m[0] + roll(S.seed, 'mph' + t.who, N) * (m[1] - m[0]));
    out.unshift({ crash: { hit: HITS[Math.floor(roll(S.seed, 'thing' + t.who, N) * HITS.length)], mph, at: roll(S.seed, 'where' + t.who, N) < N.drive.nearHomeOneIn ? 'box' : 'chapel' } });
  }
  out.push({ arrived: t.who === 'rita' ? 'sisters' : 'fairview' });
  return out;
}
// Where windows can be learnt by standing still.
export const canStay = (S, D) => !S.talk && !S.trip && !S.over && ['lane', 'ritas', 'box'].includes(S.frank.at) && S.min >= D.numbers.clock.dusk && S.min < D.numbers.day.adaBed && !S.did.broke;
// Play one action through the rules and gather all they said.
export function play(step, S, action, D, each) {
  let state = S, out = [];
  // an hour stood still: what comes and goes at the windows is told as it comes, and he is not asked in between
  if (action.stay) {
    for (let n = 0; n < 40 && state.min < S.min + D.numbers.clock.minutesPerHour && canStay(state, D); n++) {
      const r = play(step, state, { until: S.min + D.numbers.clock.minutesPerHour }, D, each);
      state = r.state;
      out = out.concat(r.out);
    }
    return { state, out };
  }
  const feed = (input) => {
    if (input.ifFree && (state.talk || state.over || state.trip || state.frank.at === 'station' || state.frank.at !== (input.at || 'way'))) return;
    const r = step(state, input, D);
    if (each) each(state, r.state, r.out);
    state = r.state;
    out = out.concat(r.out);
  };
  for (const i of inputsFor(action, state, D)) feed(i);
  let guard = 0;
  while (state.trip && state.trip.going && !state.talk && guard < 4) {
    guard += 1;
    for (const i of drives(state, D)) feed(i);
  }
  return { state, out };
}

// ---------- how the player keeps hold of what Frank has: three ways, by a switch ----------
// one: he looks at somebody, or at a window, and one thought comes to him. Typed, that is 'look at Brenda'.
export function lookedAt(text, D, G) {
  const s = plain(text);
  if (!G.goWords.look.some((w) => s.startsWith(' ' + w + ' '))) return null;
  const p = D.words.reading.people.find((x) => D.people[x.id] && x.any.some((n) => s.includes(' ' + n + ' ') || s.includes(' ' + n + 's ')));
  return p ? p.id : null;
}
// Whom he can look at from where he stands, who matters most first: the one he is talking to, else four at the most of
// those who are there or at a window. (Typed, he may think of anybody.)
export function inHisEye(S, D) {
  if (S.talk) return D.people[S.talk.who] ? [S.talk.who] : [];
  if (S.trip || S.over || !D.street.places[S.frank.at] || D.street.places[S.frank.at].away) return [];
  const X = { S, D, N: D.numbers }, here = (who) => whereIs(X, who) === S.frank.at || (inOffice(X, who) && ['mickeys', 'rank'].includes(S.frank.at)) || (inStreet(X, S.frank.at) && atWindow(X, who));
  return Object.keys(D.people).filter((who) => S.people[who] && here(who)).map((who) => ({ who, l: knownOf(S, D, who) })).filter((x) => x.l.length && x.who !== 'haigh').map((x) => Object.assign(x, thoughtOf(S, D, x.who))).sort((a, b) => b.w - a.w || b.min - a.min).slice(0, D.numbers.talk.choicesAtOnce).map((x) => x.who);
}
// two: written. What is new stands there for a moment, one line of it; beside a talk stand the three newest of whoever he talks to.
export const learntNow = (was, S, D) => newIn(was, S, D)[0] || null;
export const besideTalk = (S, D) => (S.talk ? knownOf(S, D, S.talk.who).slice(0, D.numbers.talk.notesBeside) : []);
