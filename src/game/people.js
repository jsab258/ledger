// Builds: 2.14 2.4.1 2.5.2 (the dials of a person, read by the one set of rules).
// LEDGER, the whole game: who each of them is to the rules. A person of the street is a body and a mind (routines.js,
// events.js); what they are like is their file in data/people (the five dials: nerve, greed, mouth, law, grudge; how they
// first stand to him; whom they keep quiet for), and who they are close to is data/ties.json. This file hands those to
// pieces/folk.js, for the living town's own talk and reports, and to the compiled town (game/town.js), so that one
// person has one character, whichever of the two asks. No rule of its own.
import { G } from '../state.js';
import { hyp, clamp } from '../util.js';
import { KINDS } from '../kinds.js';
import { RULES } from '../rules.js';
import { personFiles, tieRows } from './spine.js';
import { PIECE as FOLK, RUNGS } from './pieces/folk.js';
import { PROTOTYPE_TO_CAST } from './sim/one-sim-bridge.mjs';

const N = RULES.game.folk,
  T = RULES.game.town,
  A_SHAPE = RUNGS.indexOf('a shape');
let FILES = null,
  TIES = null;
function fileOf(P) {
  if (!FILES) {
    FILES = new Map();
    const files = personFiles();
    for (const Q of G.named) {
      const cast = PROTOTYPE_TO_CAST[Q.id],
        f = files.find((d) => (cast ? d.cast_id === cast : d.id === T.personFileOf[Q.id] || d.name === Q.def.name));
      if (f) FILES.set(Q.id, f);
    }
  }
  return FILES.get(P.id) || null;
}
export const temperOf = (P) => (fileOf(P) || N.unknown).temper;
// The rest of the compiled town's cast, who have no body here: [cast id, file].
export const castWithoutBodies = () => personFiles().filter((d) => d.cast_id && !Object.values(PROTOTYPE_TO_CAST).includes(d.cast_id)).map((d) => [d.cast_id, d]);
// The compiled town's cast with the ties of data/ties.json, the one home of who is close to whom (its own list was older:
// it had no tie between Pauline and Sheila, who have shared an office for years).
export function castWithTies(text) {
  const cast = JSON.parse(text),
    ids = new Set(cast.people.map((p) => p.id)),
    castOf = new Map(personFiles().filter((d) => ids.has(d.cast_id)).map((d) => [d.id, d.cast_id]));
  cast.ties = tieRows().filter(([a, b]) => castOf.has(a) && castOf.has(b)).map(([a, b, w]) => [castOf.get(a), castOf.get(b), w]);
  return JSON.stringify(cast);
}
// How he stands to him, 0 to 1 as the rules count it: his file's word at the start, moved by all that has passed between
// them since (his mind keeps that as -1 to 1).
const firstRegard = (P) => (fileOf(P) || N.unknown).regard;
export function regardOf(P) {
  const b = firstRegard(P),
    r = P.mind.regard;
  return r < 0 ? b * (1 + r) : b + (1 - b) * r;
}
export function regardBy(P, by) {
  const b = firstRegard(P),
    v = clamp(regardOf(P) + by, 0, 1);
  P.mind.regard = clamp(v < b ? v / b - 1 : (v - b) / (1 - b), -1, 1);
}
export function tieOf(A, B) {
  if (!TIES) {
    const by = new Map();
    for (const P of G.named) if (fileOf(P)) by.set(fileOf(P).id, P.id);
    TIES = new Map();
    for (const [a, b, w] of tieRows()) if (by.has(a) && by.has(b)) TIES.set([by.get(a), by.get(b)].sort().join(' '), w);
  }
  return TIES.get([A.id, B.id].sort().join(' ')) || 0;
}
// How grave a deed is on the scale the report reads (2.5.2); 0 for one the scale has no row for.
export const seriousOf = (E) => N.report[N.graveness[E.kind]] || 0;
// Was it done on the street he lives on? His window looks on it, within the rule's metres.
export const ownStreet = (P, E) => !!(E && KINDS[E.kind].damage && P.win && hyp(P.win.x, P.win.z, E.x, E.z) <= N.report.ownStreetWithinMetres);
// How much he fears him, as the threat and the report read it.
export const menaceOf = (P) => N.report.menace + N.report.menaceFearedTimes * P.mind.fear;
// WHO GOES TO THE POLICE over a deed: somebody who saw it, found it or had it done to him, by the one rule of the witness (his law,
// his nerve, how he stands to him, how grave it is and how near it came), unless Frank has stopped him over it (paid,
// talked round, put right: his memory of it says so), or his file keeps him quiet about Mickey's own (ruling of 1 October).
export function meansToReport(P, E) {
  const m = P.mind.by[E.id];
  if (!m || m.noReport || (!m.aftermath && (m.src === 'told' || m.src === 'heard' || m.rung < A_SHAPE))) return false;
  const him = m.who === 'tom' || m.who === 'owner',
    f = fileOf(P),
    t = temperOf(P);
  if (him && f && f.keepsQuiet === 'owner') return false;
  const serious = seriousOf(E),
    afraid = P.mind.fear >= RULES.police.noStatementIfFearAtLeast;
  if (!serious || (afraid && E.kind === 'threat' && E.target === P.id)) return false; // the threat he gave way to has done its work
  return FOLK.fns.wouldReport({
    law: t.law,
    nerve: t.nerve,
    regard: him ? regardOf(P) : N.report.regardFrom, // nobody warms to a man he could not name
    serious,
    ownStreet: ownStreet(P, E),
    victim: E.target === P.id || E.owner === P.id,
    menace: menaceOf(P),
    threatened: !!P.mind.threatened,
    afraid,
  });
}
// ONE ANSWER OF FRANK'S to somebody who could go to the police: on the walk to the phone box (game/walks.js) or in any
// talk (talk.js). What comes of it is the one rule of the witness (pieces/folk.js reached); here it is written into the
// two of them: what he thinks of him now, his fear, his silence over this deed, and whether he still names him. A threat
// stops a report, never the street's talk (ruling of 3 October). E: the deed, or null when nothing is held against him.
// o: { pence, stage, armed }
export function answered(P, E, act, o = {}) {
  const m = E ? P.mind.by[E.id] : null,
    t = temperOf(P),
    own = m && (m.src === 'saw' || m.src === 'self');
  const r = FOLK.fns.reached({
    act,
    stage: o.stage || 'night',
    rung: own ? m.rung : 0,
    regard: regardOf(P),
    nerve: t.nerve,
    law: t.law,
    greed: t.greed,
    serious: E ? seriousOf(E) : 0,
    menace: Math.min(1, menaceOf(P) + (o.armed ? N.yield.shownWeaponAdds : 0)),
    weeks: (o.pence || 0) / N.bribe.weekPence,
    waitsFrom: N.word.waitsFrom,
    threatened: !!P.mind.threatened,
    blow: !!(E && E.target && E.target !== P.id && seriousOf(E) >= N.report.assault),
    onlyLeft: !!(m && m.aftermath),
    self: !!(E && (E.target === P.id || E.owner === P.id)),
  });
  regardBy(P, r.regardBy);
  if (act === 'threaten') P.mind.threatened = 1;
  if (r.afraid) P.mind.fear = Math.max(P.mind.fear, RULES.police.noStatementIfFearAtLeast);
  if (r.takes) P.mind.bought = 1;
  if (m && r.signs === 'no') m.noReport = act;
  if (m && r.name === 'loses') Object.assign(m, { who: 'man', shaken: 1 }); // he holds that somebody did it, and cannot now say who
  return r;
}
