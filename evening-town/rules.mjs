// The evening's own names for its leaf rules, each answered by the town (src/game/pieces/folk.js). No rule here: only the
// order of the arguments, and the evening's own table of numbers handed on.
import { PIECE, RUNGS as TOWN_RUNGS } from '../src/game/pieces/folk.js';
const F = PIECE.fns;
const T = new WeakMap(); // the evening keeps the fold of its hash under its calendar
const table = (N) => {
  if (!T.has(N)) T.set(N, Object.assign({}, N, { hash: Object.assign({ fold: N.clock.firstDay - 1 }, N.hash) }));
  return T.get(N);
};
export const RUNGS = TOWN_RUNGS;
// base
export const roll = (seed, name, N) => F.roll(seed, name, table(N));
// the evening's timetables run a few minutes either way: its own arithmetic, on the town's draw
export const wobble = (value, by, seed, name, N) => value + Math.round((roll(seed, name, N) * 2 - 1) * by);
// clock
export const daylight = (min, N) => F.daylight(min, N);
export const quietStreet = (min, N) => F.quietStreet(min, N);
// senses: the street file says what lies on a place, the town how light that is
const far = (a, b) => Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.z - b.z) * (a.z - b.z));
export const lightAt = (place, min, street, N, out) => {
  const P = street.places[place];
  return F.lightOn({ when: F.daylight(min, N), doorway: !!P.doorway, window: !!P.light, windowOut: !!out, lamp: Object.values(street.lamps).some((l) => far(l, P) <= N.light.lampReaches) }, N);
};
export const caught = (s, N) => F.caught(s, N);
export const carries = (what, min, N) => F.carries(what, min, N);
export const hears = (s, min, N) => F.hears(s, min, N);
export const sureOf = (rung, N) => F.sureOf(rung, N);
// minds
export const named = (h, N) => F.named(h, N);
// travel
export const passes = (s, N) => F.passes(s, N);
export const thinned = (h, order, fills, r, N) => F.thinned(h, order, fills, r, N);
// stage
export const retold = (words, D) => F.retold(words, D.words.phrases.retell, D.numbers.talk.retoldWords, { name: 'Ron', calls: ['ron', 'boss'] }); // in the evening it is always Ron who carries them
// witness
export const wouldReport = (s, N) => F.wouldReport(s, N);
export const yields = (nerve, menace, N) => F.yields(nerve, menace, N);
export const takesMoney = (s, N) => F.takesMoney(s, N);
export const reached = (s, N) => F.reached(s, N);
// constable
export const cause = (s) => F.cause(s);
export const officer = (s) => F.officer(s);
export const comes = (s, N) => F.comes(s, N);
// suspicion
export const suspects = (s, N) => F.suspects(s, N);
// money
export const counted = (pence, N) => F.counted(pence, N);
export const sources = (S) => F.sources(S.flows);
