// Where a window can be put in, whose it is and what stands in it: one row for each in data/facts.json (breakins.rows).
// The usual row is the evening as it was written: its state is S.things. Any other keeps the same few fields in S.sites.
// In both, watch is where the thing out of that window is now, whatever thing it is.
import { plain } from './hear.js';

const rowsOf = (D) => D.facts.breakins.rows;
export const rowAt = (D, place) => rowsOf(D)[place] || null;
export const usualPlace = (D) => Object.keys(rowsOf(D)).find((p) => rowsOf(D)[p].usual);
// Can it be done there this evening? begin() may say which places are open; else only the usual one is.
export const canBreakAt = (S, D, place) => (S.open || [usualPlace(D)]).includes(place) && !(S.boards || []).includes(place);
export function siteAt(S, D, place) {
  if (rowAt(D, place).usual) return S.things;
  return (S.sites && S.sites[place]) || { window: 'whole', how: null, watch: 'window', brokeAt: null, deed: null };
}
export function siteMade(S, D, place) {
  const T = siteAt(S, D, place);
  if (T !== S.things) S.sites = Object.assign({}, S.sites, { [place]: T });
  return T;
}
export const brokenPlaces = (S, D) => Object.keys(rowsOf(D)).filter((p) => siteAt(S, D, p).window !== 'whole');
// The places whose thing he has on him.
export const carried = (S, D) => Object.keys(rowsOf(D)).filter((p) => siteAt(S, D, p).watch === 'frank');
export const deedOf = (S) => S.events.filter((e) => e.kind === 'window').pop() || null;
// Is it his own window that this holding is of?
export const ownedBy = (S, h, who) => h.kind === 'window' && S.events.find((e) => e.id === h.ev).on === who;
// The place this person has a broken window at, if it is his that is broken.
export const brokenOf = (S, D, who) => brokenPlaces(S, D).find((p) => rowAt(D, p).owner === who) || null;
// The last window broken, when it is not the one the evening was written round.
export function elsewhere(S, D) {
  const ev = S.sites && deedOf(S);
  return ev && !rowAt(D, ev.at).usual ? ev.at : null;
}
// How the Ledger has it: the written line where it was written for that place, else the row's own.
export const ledgerLine = (D, place, id) => (rowAt(D, place).usual ? id : D.facts.breakins.ledger[id]);
export const ledgerFill = (D, place, fill) => (rowAt(D, place).usual ? fill : Object.assign({ on: rowAt(D, place).owner, thing: rowAt(D, place).says[rowAt(D, place).thing] }, fill));
// What the hearer puts in the hole, and how the thing is called when it is spoken of.
export const fillsFor = (D, ev, fills) => Object.assign({}, fills, (rowAt(D, ev.site || ev.at) || {}).fills);
export function thingSaid(D, thing) {
  const p = Object.keys(rowsOf(D)).find((x) => rowsOf(D)[x].says && rowsOf(D)[x].says[thing]);
  return p ? rowsOf(D)[p].says[thing] : null;
}

// ---------- words written for one place, said of another ----------
const hasWord = (s, list) => list.some((w) => s.includes(' ' + w + ' '));
export function namesAnother(D, place, text, who) {
  const s = plain(text), own = who === rowAt(D, place).owner ? [] : rowAt(D, place).words; // nobody says her window of her own
  return Object.keys(rowsOf(D)).some((p) => p !== place && hasWord(s, rowsOf(D)[p].words.filter((w) => !own.includes(w))));
}
// Does a line speak of what was done tonight? By what it asks for or claims, or by the talk it belongs to.
export function restsOnIt(D, l) {
  const B = D.facts.breakins, list = ((l.if || '') + ' ' + (l.c || '')).split(/[ |]/).filter((c) => c && c[0] !== '!');
  return list.some((c) => B.rests.some((r) => c === r || c.startsWith(r + ':'))) || (l.b || '').split('.').concat((l.m || '').split(' ')).some((b) => B.beats.includes(b));
}
// Does a line ask that a thing has not happened, when the past says that it has? (another day only)
export function pastSays(X, who, l) {
  const P = X.S.past, asks = (l.if || '').split(/[ |]/).filter((c) => c[0] === '!').map((c) => c.slice(1)).filter((c) => c === 'broke' || X.D.facts.breakins.rests.some((r) => c === r || c.startsWith(r + ':')));
  return asks.some((c) => P.did[c] || (P.did.broke && ['broken', 'boards'].includes(c)) || (c === 'gone' && P.things.watch !== 'window') || (c.startsWith('k:') && (P.holds[who] || []).some((h) => h.kind === c.split(':').pop())));
}
// A line that speaks of tonight's window and names the wrong one is not said; nor what an owner says over her own broken glass, by one whose glass is whole.
export function wrongPlace(X, who, l) {
  if (X.S.day && (hasWord(plain(l.t), X.D.days.wrong) || pastSays(X, who, l))) return true; // written for another day of the week
  const place = elsewhere(X.S, X.D);
  if (!place || !restsOnIt(X.D, l)) return false;
  return namesAnother(X.D, place, l.t, who) || (rowAt(X.D, place).owner !== who && X.D.facts.breakins.owners.includes((l.b || '').split('.')[0]));
}
