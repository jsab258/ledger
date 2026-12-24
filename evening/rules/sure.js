// What costs him something, or settles how the evening goes, is never done on a guess. Whatever has read his words (hear.js,
// or a model in its place) hands its reading in here first. It comes back as it was; or marked unsure, and then the other
// one asks him in words of their own before anything counts; or as something that costs nothing, when what it was taken for
// cannot be done here at all. What each act needs, and the words that leave no doubt of it, are data (reading.costs).
import { tokens, fits } from './stage.js';
import { plain, briefly, sumIn } from './hear.js';
import { shapeOf, asksIn } from './shape.js';

const hits = (s, p) => (p[0] === '=' ? s === ' ' + p.slice(1) + ' ' : p[0] === '^' ? s.startsWith(' ' + p.slice(1) + ' ') : s.includes(' ' + p + ' '));
// a # in a phrase is somebody: him, her, you, or a name
const withNames = (list, R) => list.flatMap((p) => (p.includes('#') ? ['him', 'her', 'you'].concat(R.people.flatMap((x) => x.any)).map((n) => p.replace('#', n)) : [p]));
// Said so that nobody could take it for anything else: the words for it stand in a part of the sentence that is no question,
// has no if in it, and is not turned round by a not.
export function plainly(text, list, R) {
  return text.split(/(?<=[.?!,;:])\s+|\s+(?=but\s)/i).some((part) => {
    const s = briefly(plain(part), R), p = withNames(list, R).filter((x) => hits(s, x)).sort((a, b) => b.length - a.length)[0];
    if (!p || part.trim().endsWith('?') || R.shape.asks.some((w) => s.startsWith(' ' + w + ' '))) return false;
    const rest = s.split(' ' + p.replace(/[=^]/, '') + ' ').join(' ');
    return !R.costNot.some((w) => rest.includes(' ' + w + ' '));
  });
}
// He holds out what this act wants: a word of giving and a word for the thing in one part of what he says, and nothing in
// all of it that turns it into talk about it. It may be a question: may I pay it now is as good as here it is.
const holdsOut = (text, C, R) => { const all = plain(text); return !C.bar.some((w) => all.includes(' ' + w + ' ')) && text.split(/(?<=[?!;])\s+/).some((part) => { const s = plain(part); return C.gives.some((w) => hits(s, w)) && C.what.some((w) => hits(s, w)); }); };
// Is this act there to be done, with this one, now?
function thereFor(X, k, text) {
  const R = X.D.words.reading, t = X.S.talk, C = R.costs[k], [act, who] = k.split(':');
  if ((who && who !== t.who) || (C.with && !C.with.includes(t.who)) || (C.modes && !C.modes.includes(t.mode)) || (C.not && C.not.some((w) => plain(text).includes(' ' + w + ' ')))) return null;
  if (!R.acts.some((a) => a.act === act && (!a.with || a.with.includes(t.who)) && (!a.modes || a.modes.includes(t.mode)))) return null;
  return !C.needs || fits(C.needs, tokens(X, t.who)) ? act : null;
}
// What he has said outright is so, whatever it was read as: that the lad owes nothing, that the suit is hers, that the
// twenty goes back in its owner's pocket, that this here is the rent.
function outright(X, text) {
  const R = X.D.words.reading;
  for (const k in R.costs) {
    const C = R.costs[k];
    // (owned to first and something asked after it: it was me, what of it)
    if (((C.outright && plainly(text, C.outright, R) && (!asksIn(text, R) || (C.first && plainly(text, C.first, R)))) || (C.gives && holdsOut(text, C, R))) && thereFor(X, k, text)) {
      // it was me, and here it is back: he hands it over, and that owns to it
      const back = k === 'truth' && thereFor(X, 'give', text) && plainly(text, R.costs.give.plain, R);
      return back ? 'give' : thereFor(X, k, text);
    }
  }
  return null;
}
export function made(X, read, text) {
  const S = X.S, R = X.D.words.reading, t = S.talk, who = t.who, does = outright(X, text);
  const A = does && does !== read.act ? Object.assign({}, read, { act: does, about: null, pence: does === 'glass' ? sumIn(plain(text), R, X.N) : null, unsure: false }) : read, C = R.costs[A.act + ':' + who] || R.costs[A.act];
  const instead = () => Object.assign({}, A, { act: 'tail', about: shapeOf(text, R, who, t.whom), pence: null, unsure: false });
  // he may be holding it out, and it is not said what: that is asked, sooner than passed over
  if (A.act !== 'ask') for (const k in R.costs) if (R.costs[k].perhaps && thereFor(X, k, text) && R.costs[k].perhaps.some((w) => hits(plain(text), w))) return Object.assign({}, A, { act: k, about: null, pence: null, unsure: true });
  // nobody is ever struck, shoved or taken hold of by what is typed: that is done with the hands, off the list, or not at
  // all. Said in so many words it is a thing to say to somebody, and he answers to that.
  if (R.fists.includes(A.act)) return plainly(text, C.plain, R) ? Object.assign({}, A, { act: 'fists', about: null, pence: null, unsure: false }) : instead();
  if (!C) return A;
  // held out, and not there to be held out: some have a word for that
  if (C.needs && !fits(C.needs, tokens(X, who))) {
    const L = C.lacks;
    return L && (!L.with || L.with.includes(who)) && (!L.if || fits(L.if, tokens(X, who))) && (does === A.act || !C.plain || plainly(text, C.plain, R)) ? Object.assign({}, A, { act: L.act, about: null, unsure: false }) : instead();
  }
  if (does === A.act) return Object.assign({}, A, { unsure: false });
  const sure = C.plain && plainly(text, C.plain, R);
  if (sure && !(C.asked && asksIn(text, R))) return Object.assign({}, A, { unsure: !!C.always });
  if (C.asked && asksIn(text, R)) return Object.assign({}, A, { act: 'ask', about: C.asked, pence: null, unsure: false });
  return Object.assign({}, A, { unsure: A.unsure || (A.like || 0) < X.N.talk.read.earNoDoubt });
}
