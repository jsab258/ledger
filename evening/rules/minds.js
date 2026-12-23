// What each person holds, and from whom. A thing that happened is one record (events). What somebody holds of it is
// that person's own record (holds), and each one says how it got there: saw, heard, found, party (it was done or said
// to him, or he was in the room), told (by somebody, who holds it too), guess (from other things he holds).
import { sureOf } from './senses.js';
const ROOTS = ['saw', 'heard', 'found', 'party'];

export function happened(S, kind, o) {
  const ev = Object.assign({ id: 'e' + S.next, kind, min: S.min, at: null, by: 'frank' }, o || {});
  S.next += 1;
  S.events.push(ev);
  return ev;
}
export const eventOf = (S, id) => S.events.find((e) => e.id === id) || null;
export const heldBy = (S, who) => S.holds[who] || [];
export const holdOf = (S, who, id) => heldBy(S, who).find((h) => h.id === id) || null;

// o: { how, by (who he thinks did it; null when he cannot say), rung, sure, from, hop, slots, lost, because }
export function hold(S, who, ev, o, N) {
  if (!S.holds[who]) S.holds[who] = [];
  // from two mouths it is two tellings, each with its own way back; what he saw or heard himself is one
  const mine = S.holds[who].find((h) => h.ev === ev.id && ((h.how === o.how && (h.how !== 'told' || h.from === o.from)) || (ROOTS.includes(h.how) && ROOTS.includes(o.how))));
  const sure = o.sure === undefined ? sureOf(o.rung || 0, N) || N.sure[o.how] || N.sure.party : o.sure;
  // told again by the same mouth, and better: a telling of its own, for what was passed on before came from the first
  const again = mine && o.how === 'told' && ((o.by && !mine.by) || sure > mine.sure);
  if (mine && !again) {
    // the same thing caught better: it firms up, it never weakens
    if (o.by && !mine.by && sure >= mine.sure) mine.by = o.by;
    if (sure > mine.sure) Object.assign(mine, { sure, rung: o.rung || mine.rung, by: o.by || mine.by, how: o.how, fromMin: S.min });
    mine.slots = Object.assign({}, mine.slots, o.slots || {});
    return mine;
  }
  const h = { id: 'h' + S.next, ev: ev.id, kind: ev.kind, who, how: o.how, by: o.by === undefined ? ev.by : o.by, rung: o.rung || 0, sure, from: o.from || null, fromHold: o.fromHold || null, hop: o.hop || 0, min: S.min, slots: o.slots || {}, lost: o.lost || [], because: o.because || [], told: [] };
  S.next += 1;
  S.holds[who].push(h);
  return h;
}
// The best thing he holds of a kind: the surest first, the freshest between equals.
export function best(S, who, kind, test) {
  let b = null;
  for (const h of heldBy(S, who)) {
    if (h.kind !== kind || (test && !test(h))) continue;
    if (!b || h.sure > b.sure || (h.sure === b.sure && h.min > b.min)) b = h;
  }
  return b;
}
export const holdsAny = (S, who, kind, test) => !!best(S, who, kind, test);
// How a name survives in what he holds: the man, the firm he belongs to, or only a man.
export function named(h, N) {
  if (!h) return 'nobody';
  if (!h.by || h.shaken) return h.rung > 1 ? 'a man' : 'nobody'; // shaken: talked out of what his own eyes told him
  if (h.sure >= N.sure.nameHoldsFrom) return h.by;
  if (h.by === 'frank' && h.sure >= N.sure.firmHoldsFrom) return 'the firm';
  return 'a man';
}
// The chain behind a holding, from the person who has it back to the eyes, ears or hands it began with.
export function chain(S, who, id, seen) {
  const h = holdOf(S, who, id), past = seen || [];
  if (!h || past.includes(who + id)) return { ok: false, steps: [] };
  const step = { who, how: h.how, kind: h.kind, by: h.by, min: h.min, from: h.from, sure: h.sure, lost: h.lost, ev: h.ev };
  if (ROOTS.includes(h.how)) {
    const ev = eventOf(S, h.ev);
    return { ok: !!ev && ev.min <= h.min, steps: [step] };
  }
  if (h.how === 'told') {
    const up = chain(S, h.from, h.fromHold, past.concat(who + id));
    // the one who told him must have had it first, and must have had the name if he passed one on
    return { ok: up.ok && up.steps[0].min <= h.min && (!h.by || up.steps[0].by === h.by), steps: [step].concat(up.steps) };
  }
  if (h.how === 'guess') {
    const parts = h.because.map((b) => chain(S, who, b, past.concat(who + id)));
    return { ok: parts.length > 0 && parts.every((p) => p.ok), steps: [step].concat(...parts.map((p) => p.steps)) };
  }
  return { ok: false, steps: [step] };
}
