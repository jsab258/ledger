// What kind of thing he most likely means, when no phrase says it for certain. Some fourteen thousand sentences that
// people might type were sorted into kinds; what is left of them is a weight for each word and pair of words towards each
// kind (words/ear.json, held as reading.ear). Here they are only added up. It decides nothing: hear.js asks how sure it is.
export function partsHeard(s, asks, E, talk) {
  const w = s.trim().split(' ').filter((x) => x), out = {};
  w.forEach((x, i) => {
    out[x] = true;
    out[(i ? w[i - 1] : '^') + ' ' + x] = true;
    if (i > 1) out[w[i - 1 - 1] + ' _ ' + x] = true;
    // pieces of a word, so that a word spelt wrong is still like itself
    if (x.length > E.piece) for (let k = 0, y = '<' + x + '>'; k + E.piece <= y.length; k++) out['~' + y.slice(k, k + E.piece)] = true;
  });
  if (w.length) out[w[w.length - 1] + ' $'] = true;
  if (w.length && w.length <= E.piece) out['=' + w.join(' ')] = true;
  if (asks) out['?'] = true;
  // to whom, and in which talk
  if (talk) out['@' + talk.who] = out['@' + talk.who + ' ' + talk.mode] = true;
  // and the words of what had just been said to him: who asks how long, after a ticket, means the ticket
  if (talk && talk.heard) for (const x of talk.heard.trim().split(' ')) if (x.length > E.piece) out['&' + x] = true;
  if (talk && talk.beat) out['&#' + talk.beat] = true;
  return Object.keys(out);
}
// The likeliest first, each with how likely it is among the kinds that can be meant in this talk.
export function likeliest(parts, E, may) {
  const known = parts.filter((p) => E.words[p]), sum = E.lean.slice();
  if (!known.length) return [];
  // a word is written in signs, each worth its place among the digits: first its own weight, then three at a time a kind
  // and how far the word leans to it, counted from the middle
  // what he says is one length, and what was said to him another and a shorter one (E.past)
  const at = (w, i) => E.digits.indexOf(w[i]), own = known.map((p) => at(E.words[p], 0)), past = known.map((p) => p[0] === '&'), size = (side) => Math.sqrt(own.reduce((n, v, i) => n + (past[i] === side ? v * v : 0), 0)) || 1, long = size(false), longPast = size(true) / E.past;
  known.forEach((p, k) => {
    const w = E.words[p];
    for (let i = 1; i < w.length; i += E.signs) sum[at(w, i) * E.digits.length + at(w, i + 1)] += (own[k] / (past[k] ? longPast : long)) * (at(w, i + 1 + 1) - E.middle);
  });
  const list = E.kinds.map((kind, i) => ({ kind, v: sum[i] / E.scale, like: 0 })).filter((x) => may(x.kind));
  const top = list.reduce((n, x) => Math.max(n, x.v), list[0].v);
  let all = 0;
  for (const x of list) all += x.like = Math.exp(x.v - top);
  for (const x of list) x.like /= all;
  return list.sort((a, b) => b.like - a.like);
}
// A word nobody has typed before, one slip of the finger from a word that many have: waht, firday, wnidow.
export function unslipped(w, E) {
  if (w.length < E.piece || E.often[w] || E.often[w.slice(0, -1)]) return w; // a word with one letter more at its end is another word: nights, liked
  let best = w, most = 0;
  for (const x in E.often) if (E.often[x] >= E.many && E.often[x] > most && Math.abs(x.length - w.length) <= 1 && oneSlip(w, x, E)) {
    best = x;
    most = E.often[x];
  }
  return best;
}
function oneSlip(a, b, E) {
  let i = 0;
  while (i < a.length && a[i] === b[i]) i += 1;
  const x = a.slice(i), y = b.slice(i);
  if (x.length > 1 && x.length === y.length && x[0] === y[1] && x[1] === y[0] && x.slice(1 + 1) === y.slice(1 + 1)) return true; // two letters the wrong way about
  if (a.length <= E.piece) return false; // a short word is left alone else: too many are one letter apart
  return x.slice(1) === y.slice(1) || x === y.slice(1) || x.slice(1) === y;
}
