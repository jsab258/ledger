// Frank's typed words read into one of the acts the lists hold: what he does by saying it, about whom, and for how much.
// Words and phrases are data (words/reading.json). A model may stand in here later; it must hand back the same shape,
// and it decides nothing.
const LETTERS = 'abcdefghijklmnopqrstuvwxyz0123456789';
export function plain(text) {
  let s = ' ';
  for (const ch of text.toLowerCase()) {
    if (LETTERS.includes(ch)) s += ch;
    else if (ch === '\'' || ch === '\u2019') continue;
    else if (s[s.length - 1] !== ' ') s += ' ';
  }
  return s[s.length - 1] === ' ' ? s : s + ' ';
}
const hit = (s, phrases) => phrases.some((p) => (p[0] === '^' ? s.startsWith(' ' + p.slice(1) + ' ') : s.includes(' ' + p + ' ')));
export function topicOf(s, R) {
  let found = null, where = -1;
  for (const t of R.topics) for (const w of t.any) {
    const i = s.lastIndexOf(' ' + w + ' ');
    if (i > where) {
      where = i;
      found = t.about;
    }
  }
  return found;
}
export function sumIn(s, R, N) {
  for (const w of s.split(' ')) {
    const n = Number(w);
    if (w && n === n && n > 0) return n * N.money.pound;
    if (R.sums[w]) return R.sums[w] * N.money.pound;
  }
  return null;
}
// What he may be saying, in the talk he is in.
export function read(text, S, D) {
  const R = D.words.reading, N = D.numbers, s = plain(text), t = S.talk;
  const out = (act, o) => Object.assign({ act, about: null, pence: null, words: text.trim(), own: text.trim(), hands: false, id: null }, o || {});
  if (s === ' ') return out('nothing', { words: null });
  // where he was before the boat is never said, whatever is typed
  if (hit(s, R.past)) return out('past', { words: D.words.phrases.turnedaside, own: null, past: true });
  // in the talk where he is asked what he wants, any plain sentence is his answer
  const about = topicOf(s, R), name = R.people.find((p) => hit(s, p.any)), sum = sumIn(s, R, N), asks = text.includes('?') || hit(s, R.asks);
  if (t.mode === 'count' && S.count && S.count.step === 'line' && !asks) return out('line');
  if (t.mode === 'want' && !S.want.kind && !asks && !hit(s, R.leave)) {
    const w = R.wants.find((x) => hit(s, x.any));
    return out('want', { about: w ? w.kind : 'own' });
  }
  if (!asks && hit(s, R.you)) return out('blame', { about: t.who });
  for (const r of R.acts) {
    if (r.modes && !r.modes.includes(t.mode)) continue;
    if (r.with && !r.with.includes(t.who)) continue;
    if (!hit(s, r.any)) continue;
    if (r.and && !hit(s, r.and)) continue;
    if (r.not && hit(s, r.not)) continue;
    if (r.act === 'blame') {
      if (!name || name.id === 'frank') continue;
      return out('blame', { about: name.id });
    }
    if (r.act === 'pay') return out('pay', { pence: sum || Math.min(S.frank.pence, N.witness.jasonPrice) });
    return out(r.act, { about: r.about || about });
  }
  if (asks) return out('ask', { about: about || (name ? name.id : 'other') });
  if (name && hit(s, R.did)) return out('blame', { about: name.id });
  if (about) return out('ask', { about });
  return out('small');
}
