// What costs him something, or settles how the evening goes, is never done on a guess. Whatever has read his words (hear.js,
// or a model in its place) hands its reading in here first. It comes back as it was; or marked unsure, and then the other
// one asks him in words of their own before anything counts; or as something that costs nothing, when what it was taken for
// cannot be done here at all. What each act needs, and the words that leave no doubt of it, are data (reading.costs).
import { tokens, fits } from './stage.js';
import { plain } from './hear.js';
import { shapeOf, asksIn } from './shape.js';

const hits = (s, p) => (p[0] === '=' ? s === ' ' + p.slice(1) + ' ' : p[0] === '^' ? s.startsWith(' ' + p.slice(1) + ' ') : s.includes(' ' + p + ' '));
// Said so that nobody could take it for anything else: the words for it stand in a part of the sentence that is no question,
// has no if in it, and is not turned round by a not.
export function plainly(text, list, R) {
  return text.split(/(?<=[.?!,;:])\s+|\s+(?=but\s)/i).some((part) => {
    const s = plain(part), p = list.filter((x) => hits(s, x)).sort((a, b) => b.length - a.length)[0];
    if (!p || part.trim().endsWith('?') || R.shape.asks.some((w) => s.startsWith(' ' + w + ' '))) return false;
    const rest = s.split(' ' + p.replace(/[=^]/, '') + ' ').join(' ');
    return !R.costNot.some((w) => rest.includes(' ' + w + ' '));
  });
}
export function made(X, A, text) {
  const S = X.S, R = X.D.words.reading, t = S.talk, who = t.who, C = R.costs[A.act + ':' + who] || R.costs[A.act];
  const instead = () => Object.assign({}, A, { act: 'tail', about: shapeOf(text, R, who), pence: null, unsure: false });
  if (!C) return A;
  if (C.needs && !fits(C.needs, tokens(X, who))) return instead();
  const sure = C.plain && plainly(text, C.plain, R);
  if (C.only && !sure) return instead(); // hands on somebody: he does it, or he has not done it
  if (sure && !(C.asked && asksIn(text, R))) return Object.assign({}, A, { unsure: !!C.always });
  if (C.asked && asksIn(text, R)) return Object.assign({}, A, { act: 'ask', about: C.asked, pence: null, unsure: false });
  return Object.assign({}, A, { unsure: A.unsure || (A.like || 0) < X.N.talk.read.earNoDoubt });
}
