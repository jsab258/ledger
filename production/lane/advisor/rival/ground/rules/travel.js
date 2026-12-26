// How a thing travels and thins. Two people meet; the one who holds something passes it on when he is sure enough of
// it, close enough to the other, and has the mouth for it. Each telling is weaker, and loses one part of the truth:
// the hearer fills the hole with what most people would suppose. A name goes last.
import { roll } from './base.js';
import { hold, heldBy, eventOf } from './minds.js';
import { fillsFor } from './breakins.js';

// Does he pass it on? s: { sure, tie (0..1, or null for a stranger), mouth }
export function passes(s, N) {
  const T = N.tell;
  const tie = s.tie || (s.mouth >= T.tellsStrangersFromMouth ? T.strangerTie : 0);
  if (s.mouth <= T.closedMouth && tie < T.closedNeedsTie) return false;
  return s.sure * tie * (T.mouthBase + T.mouthShare * s.mouth) >= T.floor;
}
// What is left of it after one more telling. order: which parts can go, given by the thing's kind in the data.
export function thinned(h, order, fills, seedRoll, N) {
  const left = order.filter((part) => h.slots[part] !== undefined && !h.lost.includes(part));
  const slots = Object.assign({}, h.slots), lost = h.lost.slice();
  const wrong = left.filter((part) => slots[part] !== fills[part]);
  if (wrong.length) {
    const part = wrong[Math.floor(seedRoll * wrong.length)];
    slots[part] = fills[part];
    lost.push(part);
  }
  return { slots, lost, sure: h.sure * N.tell.hopTimes, hop: h.hop + 1 };
}
// A witness who has been stopped, or is sleeping on it, says nothing of that night to anybody. Once Frank has kept his
// word the story is that he went over and said so; what she saw that night she keeps.
export function holdsTongue(S, a, h) {
  const r = S.resolve[a];
  if (!r || (r.stage !== 'stopped' && r.stage !== 'waiting')) return false;
  if (r.kept) return r.ev === h.ev;
  return r.ev === h.ev || ['owned', 'ownedblow', 'denied', 'begged', 'blame', 'bribe', 'promise'].includes(h.kind);
}
export function tell(S, D, a, b, held, where) {
  const h = held.shaken ? Object.assign({}, held, { by: null }) : held; // what he is no longer sure of he does not pass on
  const N = D.numbers, K = D.facts.kinds[h.kind];
  if (!K || !K.travels) return null;
  if (heldBy(S, b).some((x) => x.ev === h.ev && x.how !== 'guess' && ((x.by && !x.shaken) || !h.by))) return null; // he has it already; that it happened is not yet who did it, and what he was talked out of he can be told again
  const ev = eventOf(S, h.ev);
  if (ev.by === b || (ev.on === b && !h.by)) return null; // nobody tells a woman her own window is in; who did it is another matter
  if (holdsTongue(S, a, h)) return null;
  if (h.told.includes(b)) return null;
  // whoever came on it himself knows what is gone, and says so right
  const t = h.how === 'found' ? { slots: Object.assign({}, h.slots), lost: [], sure: h.sure * N.tell.hopTimes, hop: h.hop + 1 } : thinned(h, K.thins || [], fillsFor(D, ev, K.fills), roll(S.seed, 'thin' + a + b + h.ev, N), N);
  h.told.push(b);
  const got = hold(S, b, ev, { how: 'told', from: a, fromHold: h.id, by: h.by, rung: h.rung, sure: t.sure, hop: t.hop, slots: t.slots, lost: t.lost }, N);
  S.told.push({ min: S.min, a, b, ev: ev.id, kind: ev.kind, where: where || null });
  return got;
}
// One meeting: each tells the other what is worth telling, the heaviest first.
export function meet(S, D, m) {
  const N = D.numbers, out = [];
  const pair = [[m.a, m.b], [m.b, m.a]];
  for (const [a, b] of pair) {
    const A = N.people[a], P = D.people[a];
    if (m.only && m.only !== a) continue;
    if ((P.neverTells || []).includes(b)) continue;
    const stories = heldBy(S, a)
      .filter((h) => D.facts.kinds[h.kind] && D.facts.kinds[h.kind].travels && h.how !== 'guess' && !(P.keeps || []).includes(h.kind))
      .filter((h) => !(P.ownFirm && !D.people[b].ownFirm && D.facts.kinds[h.kind].againstHim && h.kind !== 'want'))
      .sort((x, y) => D.facts.kinds[y.kind].weight * y.sure - D.facts.kinds[x.kind].weight * x.sure || (x.id < y.id ? -1 : 1));
    let n = 0;
    for (const h of stories) {
      if (n >= N.tell.storiesAtOneMeeting) break;
      if (!passes({ sure: h.sure, tie: m.tie, mouth: A.mouth }, N)) continue;
      if (tell(S, D, a, b, h, m.at)) {
        n += 1;
        out.push({ a, b, kind: h.kind });
      }
    }
  }
  return out;
}
