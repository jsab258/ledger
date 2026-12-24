// What a sentence is, whatever it is about: does it ask, and after whom, or tell, or ask for something to be done. When no
// kind of remark fits it (hear.js), this is what is left to answer to: a person who has nothing to say on a thing still
// answers a when with a when. The words it goes by are data (reading.shape).
import { plain } from './hear.js';
const starts = (s, list) => list.some((p) => s.startsWith(' ' + p + ' '));
const inside = (s, list) => list.some((p) => s.includes(' ' + p + ' '));
// The part of it that wants an answer: the last sentence that asks, and else the last one he says.
export function clauseOf(text, R) {
  const H = R.shape, parts = text.split(/(?<=[.?!])\s+/).filter((x) => /[a-z]/i.test(x)).flatMap((x) => {
    // 'pauline says you lend, whats your terms': no mark, and it asks all the same, from the comma on
    if (x.trim().endsWith('?')) return [x];
    const at = x.split(/,\s+/), i = at.findIndex((y, n) => n > 0 && plain(y).trim().split(' ').length > 1 && starts(plain(y), H.whWords) && !starts(plain(y), H.asksNot));
    return i > 0 ? [at.slice(0, i).join(', '), at.slice(i).join(', ')] : [x];
  });
  const asks = (x) => asksHere(x, R);
  const asked = parts.filter(asks), last = asked[asked.length - 1], before = asked[asked.length - 1 - 1];
  // 'have you never driven anything? not even at the docks?' is the first of the two
  if (before && starts(plain(last), H.onlyAdds) && plain(last).trim().split(' ').length <= H.fewWords) return before;
  // 'soft? try me and see': the first is only the other one's word, and he goes on from there
  const end = parts[parts.length - 1];
  if (last && end !== last && plain(last).trim().split(' ').length <= H.echoWords && !starts(plain(last), H.asks)) return end;
  return last || end || text;
}
// 'I'll sit with him, all right?' asks nothing: the last words of it only want a nod.
const asksHere = (x, R) => { const s = withoutCalls(x, R), H = R.shape, nod = H.nods.find((p) => s.endsWith(' ' + p + ' ') && s !== ' ' + p + ' '); return (starts(s, H.asks) && !starts(s, H.asksNot)) || (x.trim().endsWith('?') && !(nod && /[,.!]\s*[a-z ]+\?$/i.test(x.trim()))); };
// He types what he does, and not what he says: I turn the card round, (nods), Frank looks out of the window.
export function deedIn(text, R, alone) {
  const raw = text.trim(), he = (p, w) => ['i ', 'i ' + R.deedWords.find((x) => p.startsWith(' i ' + x + ' ')) + ' '].some((b) => p.startsWith(' ' + b + w + ' ')) || p.startsWith(' frank ' + w.replace(/^\S+/, (v) => v + 's') + ' ');
  if (/^[(*[].+[)*\]]$/.test(raw)) return true;
  if (raw.includes('?') || inside(plain(raw), R.shape.yours)) return false;
  const parts = raw.split(/(?<=[.!])\s+/).filter((x) => /[a-z]/i.test(x));
  return !!parts.length && parts.every((x) => R.deeds.some((w) => he(plain(x), w) || (alone && plain(x).startsWith(' ' + w + ' ')))); // alone: nobody is there to be told to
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
export const asksIn = (text, R) => { const c = clauseOf(text, R); return asksHere(c, R); };
// What a sentence is that asks nothing.
function ofSaid(s, all, H, rest) {
  const i = starts(s, H.selfWords) || starts(s, H.plan) || inside(s, H.iWill);
  if (inside(s, H.stills)) return 'still';
  const not = starts(s, H.givesNot) || starts(all, H.givesNot);
  if (starts(s, H.can) && !not) return 'can';
  if ((starts(s, H.plan) && !starts(s, H.planNot)) || (i && inside(s, H.offers))) return 'plan';
  if ((starts(s, H.gives) || starts(all, H.gives)) && !not) return 'can';
  if (starts(s, H.bids) || starts(all, H.bids)) return 'bid';
  if (!rest) return null;
  return starts(s, H.ofyouWords) ? 'ofyou' : starts(s, H.selfWords) ? 'self' : 'told';
}
// whom: the one he is talking to. him: the man they have been speaking of, if it is known who.
export function shapeOf(text, R, whom, him) {
  const H = R.shape, c = clauseOf(text, R), s = withoutCalls(c, R), all = plain(c), tag = (list) => list.some((p) => s.endsWith(' ' + p + ' ') && s !== ' ' + p + ' '), tagged = tag(H.tagsYou) ? 'you' : tag(H.tagsIt) ? 'guess' : null, words = s.trim().split(' ');
  const asks = asksHere(c, R) || !!tagged, whyIn = inside(s, H.whyInside);
  const who = () => {
    if (inside(s, H.herWords)) return 'her';
    if (inside(s, H.hisWords)) return 'him';
    const p = R.people.find((x) => x.id !== whom && x.any.some((n) => inside(s, [n, n + 's'])));
    return p ? (H.women.includes(p.id) ? 'her' : 'him') : null;
  };
  // the uncle is dead, and nobody can go and ask him
  const dead = () => inside(s, H.dead) || (who() === 'him' && !R.people.some((p) => p.id !== 'frank' && p.id !== whom && p.any.some((n) => inside(s, [n, n + 's']))) && (him === 'mickey' || (!him && inside(s, H.past))));
  // a word of the other one's, given back with a what: six more what
  if (words.length > 1 && !starts(s, H.why) && words[words.length - 1] === 'what' && !inside(s, H.forWhat) && !inside(s, H.orWhat)) return 'meant';
  if (words.length > 1 && words[words.length - 1] === 'who') return 'who';
  if (whyIn) return inside(s, H.yours) && !who() ? 'whyyou' : 'why';
  // he only says it: what he offers, or wants done, counts for more than what he says beside it, whichever comes first
  if (!asks) {
    const said = text.split(/(?<=[.?!,])\s+/).filter((x) => /[a-z]/i.test(x)).map((x) => ofSaid(withoutCalls(x, R), plain(x), H));
    return ofSaid(s, all, H) || said.reverse().find((x) => x) || ofSaid(s, all, H, true);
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
