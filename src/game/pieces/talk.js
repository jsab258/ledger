// Builds: TP-02.2 (layer 2: a pure rule piece; every function is called by game code and every field it returns is read; A2).
// RULE PIECE: talk (DESIGN 11, A25, A30, A39). Pure. Unreal ports it and passes test/cases/talk.json.
// Talk never decides alone: every decision is the game's own yes and no, only a plain yes is taken, and what cannot
// be undone asks twice. A character says only what the simulation knows. Greetings by regard are how the rise is heard.
import { TUNE as T } from '../tune/ledgerx.js';
import { TUNE as E } from '../tune/econ.js';
import { num } from '../data.js';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_FEAR = num('code.pieces.talk.fear');
const N_GAME_MINUTES_PER_HOUR = num('clock.game_minutes_per_hour');
const N_N = num('code.pieces.talk.n');
const N_REGARD = num('code.pieces.talk.regard');
const N_RUNG = num('code.pieces.talk.rung');

// Greeting by regard (DESIGN 11, ER-RISE-03): which kind of greeting a person gives, from what they hold of him.
function greeting(p) {
  if (!p.knowsHim) return p.rung >= N_RUNG ? 'a nod to a man who matters' : 'neutral';
  if (p.fear >= N_FEAR) return 'afraid';
  if (p.regard <= -N_REGARD) return 'angry';
  if (p.regard >= N_REGARD) return 'knows and likes him';
  if (p.marked || p.coatByDay) return 'his appearance';
  return p.rung >= N_RUNG ? 'a door held' : 'neutral';
}
// Haggling without a meter (A30): three offers at most, only prices spoken. buyer: { purse, honestPrice, hot, likes }.
function haggle(buyer, state, move) {
  const base = Math.round(buyer.honestPrice * (buyer.fence ? E.fencePaysShareOfHonestPrice : 1) * (buyer.hot ? 1 - E.haggleHotGoodsCutShare : 1) * (1 + (buyer.likes ? E.haggleLikedAddsShare : 0)));
  const offerAt = (n) => Math.min(buyer.purse, Math.round(base * (1 + (n >= 2 ? E.haggleSecondOfferAddsShare : 0) + (n >= N_N ? E.haggleThirdOfferAddsShare : 0))));
  const s = state || { offers: 0, done: null };
  if (s.done) return { state: s, says: null, price: null };
  if (move === 'open') return { state: { offers: 1, done: null }, says: 'names a price', price: offerAt(1) };
  if (move === 'take') return { state: { offers: s.offers, done: 'sold' }, says: 'counts it out', price: offerAt(s.offers) };
  if (move === 'walk') return { state: { offers: s.offers, done: 'walked' }, says: buyer.likes && s.offers < E.haggleOffersAtMost ? 'calls him back' : 'lets him go, and remembers', price: buyer.likes && s.offers < E.haggleOffersAtMost ? offerAt(s.offers + 1) : null };
  if (move === 'more') {
    if (s.offers >= E.haggleOffersAtMost) return { state: { offers: s.offers, done: 'refused' }, says: 'that is his last word', price: offerAt(s.offers) };
    return { state: { offers: s.offers + 1, done: null }, says: s.offers + 1 >= E.haggleOffersAtMost ? 'his last price' : 'comes up a little', price: offerAt(s.offers + 1) };
  }
  return { state: s, says: null, price: null };
}
// Calling on people (A39): only where and when the routine allows; no score; a second call too soon is cooler.
function visit(p, t) {
  if (!p.routineAllows) return { door: 'nobody answers', score: null };
  const soon = p.lastVisitT != null && t - p.lastVisitT < T.visitAgainAfterGameHours * N_GAME_MINUTES_PER_HOUR;
  return { door: soon ? 'cooler: "you again"' : 'asked in', score: null, carries: p.knowsOfLastNight ? 'what they heard of last night' : null };
}
// Does this visit count towards the friendship? Only a true thing told, and one a game day at most (3.2.7).
const visitCounts = (v, t) => ({ counts: v.honest === true && (v.lastCountedT == null || t - v.lastCountedT >= T.visitCountsAgainAfterGameHours * N_GAME_MINUTES_PER_HOUR) });
// The friendship worth being honest for (3.2.5): it holds on honest visits and breaks on a lie caught.
const friendship = (f) => (f.lieCaught ? 'lost' : f.honestVisits >= T.friendshipHoldsAtVisits ? 'holds' : f.honestVisits > 0 ? 'begun' : 'none');
export const PIECE = { name: 'talk', fns: { greeting, haggle, visit, visitCounts, friendship } };
