// What a sentence is, whatever it is about: does it ask, and after whom, or tell, or ask for something to be done. When no
// kind of remark fits it (hear.js), this is what is left to answer to: a person who has nothing to say on a thing still
// answers a when with a when. The words it goes by are data (reading.shape).
import { plain } from './hear.js';
const starts = (s, list) => list.some((p) => s.startsWith(' ' + p + ' '));
const inside = (s, list) => list.some((p) => s.includes(' ' + p + ' '));
// The part of it that wants an answer: the last sentence that asks, and else the last one he says.
export function clauseOf(text, R) {
  const parts = text.split(/(?<=[.?!])\s+/).filter((x) => /[a-z]/i.test(x)), H = R.shape;
  const asks = (x) => x.trim().endsWith('?') || starts(withoutCalls(x, R), H.asks);
  const asked = parts.filter(asks), last = asked[asked.length - 1], before = asked[asked.length - 1 - 1];
  // 'have you never driven anything? not even at the docks?' is the first of the two
  if (before && starts(plain(last), H.onlyAdds) && plain(last).trim().split(' ').length <= H.fewWords) return before;
  return last || parts[parts.length - 1] || text;
}
// Without the well and the so and the name it begins with.
export function withoutCalls(x, R) {
  let s = plain(x), had = null;
  const calls = R.people.flatMap((p) => p.any).concat(R.titles, R.shape.fillers);
  while (s !== had) {
    had = s;
    for (const w of calls) if (s.startsWith(' ' + w + ' ') && s.length > w.length + 1 + 1) s = s.slice(w.length + 1);
  }
  return s;
}
export const asksIn = (text, R) => { const c = clauseOf(text, R); return c.trim().endsWith('?') || starts(withoutCalls(c, R), R.shape.asks); };
// whom: the one he is talking to. him: the man they have been speaking of, if it is known who.
export function shapeOf(text, R, whom, him) {
  const H = R.shape, c = clauseOf(text, R), s = withoutCalls(c, R), all = plain(c), tag = (list) => list.some((p) => s.endsWith(' ' + p + ' ') && s !== ' ' + p + ' '), tagged = tag(H.tagsYou) ? 'you' : tag(H.tagsIt) ? 'guess' : null, words = s.trim().split(' ');
  const asks = c.trim().endsWith('?') || starts(s, H.asks) || !!tagged, whyIn = inside(s, H.whyInside);
  const who = () => {
    if (inside(s, H.herWords)) return 'her';
    if (inside(s, H.hisWords)) return 'him';
    const p = R.people.find((x) => x.id !== whom && x.any.some((n) => inside(s, [n, n + 's'])));
    return p ? (H.women.includes(p.id) ? 'her' : 'him') : null;
  };
  // the uncle is dead, and nobody can go and ask him
  const dead = () => inside(s, H.dead) || (who() === 'him' && !R.people.some((p) => p.id !== 'frank' && p.id !== whom && p.any.some((n) => inside(s, [n, n + 's']))) && (him === 'mickey' || (!him && inside(s, H.past))));
  // a word of the other one's, given back with a what: six more what
  if (words.length > 1 && !starts(s, H.why) && words[words.length - 1] === 'what' && !inside(s, H.forWhat)) return 'meant';
  if (words.length > 1 && words[words.length - 1] === 'who') return 'who';
  if (whyIn) return inside(s, H.yours) && !who() ? 'whyyou' : 'why';
  if (!asks) {
    if (starts(s, H.can)) return 'can';
    if (starts(s, H.plan)) return 'plan';
    if (starts(s, H.gives) || starts(all, H.gives)) return 'can';
    if (starts(s, H.bids) || starts(all, H.bids)) return 'bid';
    if (starts(s, H.ofyouWords)) return 'ofyou';
    if (starts(s, H.selfWords)) return 'self';
    return 'told';
  }
  if (starts(s, H.meant)) return 'meant';
  if (starts(s, H.can)) return 'can';
  if (starts(s, H.mewas)) return 'mewas';
  if (starts(s, H.me)) return 'me';
  if (starts(s, H.howmuch)) return 'howmuch';
  if (inside(s, H.forWhat)) return inside(s, H.yours) && !who() ? 'whyyou' : 'why';
  for (const k of ['when', 'why', 'where', 'who', 'how', 'what']) if (starts(s, H[k])) return ['how', 'what'].includes(k) && dead() ? 'dead' : !inside(s, H.yours) || who() ? k : k === 'why' ? 'whyyou' : ['how', 'what'].includes(k) ? 'yours' : k;
  if (tagged && !starts(s, H.youdid)) return starts(s, H.ofyouWords) || tagged === 'you' ? 'you' : tagged;
  if (starts(s, H.youdid)) return 'youdid';
  if (starts(s, H.you)) return 'you';
  if (starts(s, H.guess)) return 'guess';
  const w = who();
  if (starts(s, H.isHe) && w) return dead() ? 'dead' : w;
  for (const k of ['when', 'why', 'where', 'who', 'how', 'what']) if (inside(s, H[k])) return k;
  if (w) return dead() ? 'dead' : w;
  if (inside(s, H.youWords)) return 'you';
  if (inside(s, H.meWords)) return 'me';
  return 'guess';
}
