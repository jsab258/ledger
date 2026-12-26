// One Wednesday and the Thursday after it, by one kind of player, and what can be asked of the two.
import { loadData } from '../../check/load.mjs';
import { evening } from '../../check/players.mjs';
import { next } from '../../rules/days.js';
import { roll } from '../../rules/base.js';
export const D = loadData();
// what each kind answers when a matter comes to a head, in order; and whether he drives of a Thursday, and pays his men
const LIKES = { honest: ['h.pay', 'h.give', 'h.hour'], careful: ['h.lie', 'h.hour', 'h.pay'], brutal: ['h.lean', 'h.no'], liar: ['h.lie', 'h.sell', 'h.no'], payer: ['h.pay', 'h.hour'], helper: ['h.give', 'h.pay', 'h.hour'], nothing: ['h.no'], everything: ['h.sell', 'h.lie', 'h.lean', 'h.pay', 'h.hour', 'h.no', 'h.give'], attacker: ['h.lean', 'h.no'], away: ['h.no'] };
const DRIVES = { honest: 1, careful: 0.7, payer: 1, helper: 1, liar: 0.5, everything: 0.5, brutal: 0.3 };
export function first(kind) {
  return (V) => {
    const S = V.S, h = (S.heads || []).find((x) => x.state === 'faced');
    if (S.talk && S.talk.mode === 'head' && h) {
      const c = V.talk.filter((x) => x.act.startsWith('h.')), l = kind === 'everything' ? [V.pick(LIKES[kind])] : LIKES[kind], x = l.map((a) => c.find((y) => y.act === a)).find(Boolean) || c.find((y) => y.act === 'h.no') || V.talk.find((y) => y.leave) || V.talk[0];
      return { choose: x.id };
    }
    if (S.talk) return null;
    const pay = V.hands.find((x) => x.act === 'paymen');
    if (pay && DRIVES[kind] && V.chance(0.5)) return { hands: 'paymen' };
    if (V.wed && S.min < 1380 && S.fares < 3 && DRIVES[kind] && kind !== 'away' && V.chance(DRIVES[kind])) return S.frank.at === 'rank' ? { hands: 'fare' } : V.places.includes('rank') ? { go: 'rank' } : null;
    // he keeps an hour he has been given
    const due = (S.heads || []).find((x) => x.state === 'set' && x.hour > S.min && x.hour - S.min < 20 && S.ledger.some((l) => l.key === S.day + '/word:' + x.n));
    if (due && kind !== 'away') return ['rank', 'mickeys'].includes(S.frank.at) ? { until: due.hour + 1 } : V.places.includes('rank') ? { go: 'rank' } : null;
    return null;
  };
}
export function pair(kind, seed, o) {
  const a = evening(kind, seed, D, { opening: seed % 3, whole: o && o.whole });
  if (!a.S.over) return { a, b: null };
  const from = next(a.S, D), b = evening((o && o.second) || kind, seed, D, { from, whole: o && o.whole2, first: o && o.first === null ? null : first((o && o.second) || kind) });
  return { a, b, from };
}
