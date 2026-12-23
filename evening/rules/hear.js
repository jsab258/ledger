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
const wordsIn = (p) => p.split(' ').length;
// A phrase anywhere in the line; with ^ only at its beginning, with $ only at its end, with = only when it is all he says.
const fitsIn = (s, p) => (p[0] === '=' ? s === ' ' + p.slice(1) + ' ' : p[0] === '^' ? s.startsWith(' ' + p.slice(1) + ' ') : p.endsWith('$') ? s.endsWith(' ' + p.slice(0, -1) + ' ') : s.includes(' ' + p + ' '));
// How many of the line's words belong to these phrases. A phrase inside a longer one that also fits is not counted twice.
function weightOf(s, phrases) {
  const got = phrases.filter((p) => fitsIn(s, p)).map((p) => p.replace(/[\^$=]/g, ''));
  return got.filter((p, i) => !got.some((q, k) => k !== i && (' ' + q + ' ').includes(' ' + p + ' ') && (q !== p || k < i))).reduce((n, p) => n + wordsIn(p), 0);
}
export function topicOf(s, R) {
  let found = null, best = 0, where = -1;
  for (const t of R.topics) for (const w of t.any) {
    const i = w[0] === '=' ? (s === ' ' + w.slice(1) + ' ' ? 0 : -1) : s.lastIndexOf(' ' + w + ' ');
    if (i < 0) continue;
    if (wordsIn(w) > best || (wordsIn(w) === best && i > where)) {
      best = wordsIn(w);
      where = i;
      found = t.about;
    }
  }
  return found && { about: found, words: best };
}
export function sumIn(s, R, N) {
  for (const w of s.split(' ')) {
    const n = Number(w);
    if (w && n === n && n > 0) return n * N.money.pound;
    if (R.sums[w]) return R.sums[w] * N.money.pound;
  }
  return null;
}
// What he may be saying, in the talk he is in. Every act that fits is weighed by how many of his words are its own.
export function read(text, S, D) {
  const R = D.words.reading, N = D.numbers, W = N.talk.read, t = S.talk;
  let s = plain(text);
  for (const [long, brief] of R.brief) s = s.split(' ' + long + ' ').join(brief ? ' ' + brief + ' ' : ' ');
  const out = (act, o) => Object.assign({ act, about: null, pence: null, words: text.trim(), own: text.trim(), hands: false, id: null }, o || {});
  if (s === ' ') return out('nothing', { words: null });
  // where he was before the boat is never said, whatever is typed
  if (hit(s, R.past)) return out('past', { words: D.words.phrases.turnedaside, own: null, past: true });
  const heard = topicOf(s, R), topic = heard && heard.about === t.who && !text.includes('?') ? null : heard, about = topic && (topic.about === t.who ? 'self' : topic.about), name = R.people.find((p) => p.any.some((w) => hit(s, [w, w + 's']))), sum = sumIn(s, R, N), asks = text.includes('?') || hit(s, R.asks);
  // what he states, apart from what he asks: only a statement owns up, names a man or says goodbye
  let told = ' ';
  for (const part of text.split(/(?<=[.?!])\s+/)) if (!part.trim().endsWith('?') && !hit(plain(part), R.asks)) told += plain(part).trim() + ' ';
  for (const [long, brief] of R.brief) told = told.split(' ' + long + ' ').join(brief ? ' ' + brief + ' ' : ' ');
  if (t.mode === 'count' && S.count && S.count.step === 'line' && !asks) return out('line');
  // in the talk where he is asked what he wants, any plain sentence is his answer
  if (t.mode === 'want' && !S.want.kind && !asks && !hit(s, R.leave) && !R.noWant.some((p) => fitsIn(s, p))) {
    const w = R.wants.find((x) => x.any.some((p) => fitsIn(s, p)) && !(x.not && hit(s, x.not)));
    return out('want', { about: w ? w.kind : 'own' });
  }
  let best = null, most = 0, ownWords = 0;
  const weigh = (weight, a) => {
    if (weight > most) {
      most = weight;
      best = a;
    }
  };
  // a line that begins with who, why or where does nothing: it only asks
  const wonders = hit(s, R.wonders);
  for (const r of R.acts) {
    if (wonders && !R.mayWonder.includes(r.act)) continue;
    if ((r.modes && !r.modes.includes(t.mode)) || (r.with && !r.with.includes(t.who)) || (r.not && hit(s, r.not))) continue;
    const w = weightOf(r.plain ? told : s, r.any);
    if (!w) continue;
    const own = w + (r.modes ? W.ownTalk : 0) + (r.with ? W.ownPerson : 0);
    if (r.modes && r.with && w > ownWords) ownWords = w;
    if (r.act === 'blame') {
      // said to his own face: 'it was Darren', and not 'it was me, Darren'
      if (name && name.id === t.who && name.any.some((n) => hit(s, R.saidOf.map((p) => p.replace('#', n))))) weigh(own + W.name, () => out('blame', { about: t.who }));
      else if (name && name.id !== 'frank' && name.id !== t.who) weigh(own + W.name, () => out('blame', { about: name.id }));
    } else if (r.act === 'pay') weigh(own, () => out('pay', { pence: sum || Math.min(S.frank.pence, N.witness.jasonPrice) }));
    // hard words about somebody who is not here are talk of that somebody
    else if (r.act === 'insult' && name && name.id !== t.who && name.id !== 'frank') weigh(own, () => out('ask', { about: name.id }));
    else weigh(own, () => out(r.act, { about: r.about || about || null }));
  }
  // how much: of what, depends who he is looking at
  if (R.howMuch.any.includes(s.trim()) && R.howMuch.of[t.who]) return out('ask', { about: t.who === 'rita' && S.things && S.things.window && S.things.window !== 'whole' ? 'window' : R.howMuch.of[t.who] });
  // a sum held out is an offer, however he puts it
  if (sum && hit(s, R.offers) && !hit(s, R.offersNot)) weigh(W.offer, () => out('pay', { pence: sum }));
  if (!asks && !hit(s, R.youNot)) weigh(weightOf(s, R.you) + W.name * (hit(s, R.you) ? 1 : 0), () => out('blame', { about: t.who }));
  if (asks) weigh(topic ? topic.words + (ownWords >= topic.words ? 0 : W.question) : W.anyQuestion, () => out('ask', { about: about || (name ? (name.id === t.who ? 'self' : name.id) : 'other') }));
  else if (topic) weigh(topic.words * W.mention, () => out('ask', { about }));
  // not enough of his words are known: the line most like it of those people have typed before
  if (most < W.sureFrom) {
    const may = (act) => act === 'ask' || act === 'small' || (!(asks && act === 'leave') && !(wonders && !R.mayWonder.includes(act)) && R.acts.some((r) => r.act === act && !(r.not && hit(s, r.not)) && (!r.modes || r.modes.includes(t.mode)) && (!r.with || r.with.includes(t.who))) && !(asks && R.acts.filter((r) => r.act === act).every((r) => r.plain)));
    let l = likest(s, R, may, N);
    // what cannot be taken back is not guessed at
    if (l && R.onlyPlain.includes(l.act) && l.like < W.likeGraveFrom) l = likest(s, R, (act) => may(act) && !R.onlyPlain.includes(act), N);
    if (l && l.like >= (wordsIn(s.trim()) > W.fewWords ? W.likeFrom : W.likeFewFrom)) {
      const who = l.about || about || null;
      return out(l.act, { about: l.act === 'ask' ? who || 'other' : who, pence: l.act === 'pay' ? sum || Math.min(S.frank.pence, N.witness.jasonPrice) : null });
    }
  }
  return best ? best() : out('small');
}
// Did he say where the watch has gone, or only that it was him? The lines on the list say it.
export const saysWhere = (X, A) => !!A.id || hit(plain(A.words || ''), X.D.words.reading.where);
// ---------- the likest line ----------
export function rootOf(w, N) {
  const L = N.talk.read.rootLongerThan;
  if (w.length <= L) return w;
  for (const e of ['ing', 'ed', 's']) if (w.endsWith(e) && !w.endsWith('ss')) return w.slice(0, -e.length);
  return w;
}
function partsOf(s, N) {
  const w = s.trim().split(' ').map((x) => rootOf(x, N)), out = {};
  w.forEach((x, i) => {
    out[x] = true;
    if (i) out[w[i - 1] + ' ' + x] = true;
  });
  return Object.keys(out);
}
// Each line has its act; words that many lines share weigh little, a word only one has weighs most.
function likest(s, R, may, N) {
  const lines = R.heard.map((h) => ({ act: h.a, about: h.o || null, parts: partsOf(h.t, N) })), often = {};
  for (const l of lines) for (const p of l.parts) often[p] = (often[p] || 0) + 1;
  const weight = (p) => 1 / (1 + (often[p] || 0)), sum = (list) => list.reduce((n, p) => n + weight(p), 0), mine = partsOf(s, N), all = sum(mine);
  let best = null, like = 0;
  for (const l of lines) {
    if (!may(l.act)) continue;
    const both = sum(l.parts.filter((p) => mine.includes(p))), v = (both + both) / (all + sum(l.parts));
    if (v > like) {
      like = v;
      best = { act: l.act, about: l.about, like: v };
    }
  }
  return best;
}
