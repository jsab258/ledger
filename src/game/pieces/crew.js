// Builds: TP-02.2 (layer 2: a pure rule piece; every function is called by game code and every field it returns is read; A2).
// RULE PIECE: crew (DESIGN 12, A16, A40). Pure. Unreal ports it and passes test/cases/crew.json.
// His power is people. Crew act on orders; an accomplice is the risk, not the alibi; the sign comes before the break.
import { TUNE as T } from '../tune/crew.js';
import { num } from '../data.js';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_LOYALTY = num('code.pieces.crew.loyalty');
const N_NERVE = num('code.pieces.crew.nerve');

// An order in the field: two inputs at most, answered within a second; a man who cannot do it says why (ER-CREW-01).
function order(what, man, s = {}) {
  if (!T.orders.includes(what)) return { ok: false, says: 'no such order' };
  if (!man || man.gone) return { ok: false, says: 'nobody there to tell' };
  if (what === 'drive' && !man.drives) return { ok: false, says: '"I never learned, boss."' };
  if (what === 'lean on him' && man.nerve < N_NERVE) return { ok: false, says: '"Not me. Get Ron."' };
  if (what === 'take this there' && !s.thing) return { ok: false, says: '"Take what?"' };
  return { ok: true, says: 'a nod' };
}
// A sent verb (Act II): each goes through a named man and leaves a chain the town can trace; the accomplice knows.
function send(verb, through, target, s = {}) {
  if (!T.verbs.includes(verb)) return { ok: false, why: 'not one of the eight' };
  if (!through) return { ok: false, why: 'every sending goes through a named man' };
  if (T.verbsCannotBeUndone.includes(verb) && !s.toldTwice) return { ok: false, why: 'asks twice: this cannot be undone', asksTwice: true };
  return { ok: true, why: null, chain: [{ who: 'tom', how: 'gave the order' }, { who: through, how: 'did it' }].concat(target ? [{ who: target, how: 'it was done to' }] : []), knows: [through], line: `${through} was sent: ${verb}${target ? ', ' + target : ''}.`, shownAtLength: false };
}
// Recruiting (the two roads): meet a need (slow, holds) or spend a hook (quick, brittle).
function recruit(id, road, s = {}) {
  const m = T.men[id];
  if (!m || m.inherited) return { ok: false, why: 'not a recruit' };
  if (road === 'need') return s.needMet ? { ok: true, loyalty: T.needRoadLoyaltyStart, ceiling: m.loyaltyCeiling, brings: m.use, holds: 'slow and holds' } : { ok: false, why: 'his need is not met: ' + (m.need || 'none he will name') };
  if (road === 'hook') return s.hookHeld ? { ok: true, loyalty: T.hookRoadLoyaltyStart, ceiling: Math.min(m.loyaltyCeiling, T.hookRoadLoyaltyCeiling), brings: m.use, holds: 'quick and brittle' } : { ok: false, why: 'he holds no hook on him' };
  return { ok: false, why: 'two roads only' };
}
// How near a man is to breaking: the load of what he knows against his nerve. The sign comes first (ER-CREW-03).
function strain(man, s = {}) {
  const load = (s.knows || 0) * T.loadPerThingHeKnows + (s.frightened ? T.loadWhenFrightened : 0) + (s.arrested ? T.loadWhenArrested : 0) - man.loyalty * T.loadEasedByLoyalty;
  const share = load / man.nerve;
  const shows = share >= T.signAtShareOfNerve;
  const breaks = share >= 1 && !!s.signShown; // never before his sign has been shown
  return { sign: shows ? T.signs[s.paidShort ? 1 : s.arrested ? 2 : 0] : null, breaks, to: breaks ? (s.arrested ? 'talks to the police' : s.rivalNear ? 'talks to a rival' : 'frightened off') : null };
}
// A man at his side (A16): one more man in the odds, a witness seen with him, never in the doorway.
const atSide = (men) => ({ hisSide: 1 + men.length });
// Every fate is reached by a state, never a roll.
function fate(man, s) {
  if (s.killed) return 'killed';
  if (s.arrested && s.broke) return 'talks to the police';
  if (s.arrested) return 'arrested';
  if (s.broke && s.rivalNear) return 'talks to a rival';
  if (s.broke) return 'frightened off';
  if (s.rivalOffer && man.loyalty < N_LOYALTY) return 'poached';
  return 'holds';
}
export const PIECE = { name: 'crew', fns: { order, send, recruit, strain, atSide, fate } };
