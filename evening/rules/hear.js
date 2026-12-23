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
// but: the one he is talking to. A name said to its owner's face calls him, it is not what is asked about.
export function topicOf(s, R, but) {
  let found = null, best = 0, where = -1;
  for (const t of R.topics) if (t.about !== but) for (const w of t.any) {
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
// Whom he names for it: the name that stands by the doing. 'It was Darren broke Rita's window' is Darren, and 'you told Danny it was off the nephew' is nobody.
function namedFor(s, R, W, but) {
  const words = s.trim().split(' '), spots = (list) => {
    const at = [];
    for (const p of list) { const q = p.split(' '); for (let i = 0; i + q.length <= words.length; i++) if (q.every((x, k) => words[i + k] === x)) at.push({ from: i, to: i + q.length }); }
    return at;
  };
  const after = spots(R.nameAfter), before = spots(R.nameBefore);
  // 'that lad Milner' is Milner: a name goes before what somebody is only called
  const plainly = (p) => p.any.filter((n) => !R.nick.includes(n)), named = R.people.some((p) => p.id !== 'frank' && p.id !== but && spots(plainly(p)).length);
  let best = null, near = W.nameNear + 1;
  for (const p of R.people) for (const n of spots(named ? plainly(p) : p.any)) {
    if (p.id === 'frank' || p.id === but) continue;
    if (p.id === 'stranger') return p.id;
    // whose it was is said with an s, and is not who did it
    const gap = Math.min(...after.map((a) => (n.from >= a.to ? n.from - a.to : W.nameNear)), ...before.map((b) => (b.from >= n.to ? b.from - n.to : W.nameNear)), W.nameNear);
    if (gap < W.nameNear && gap < near) {
      near = gap;
      best = p.id;
    }
  }
  return best;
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
  // the same without the calling: 'see you, Mrs Welburn' is see you
  const calls = R.people.filter((p) => p.id === t.who).flatMap((p) => p.any).concat(R.titles), uncalled = (x) => calls.reduce((y, n) => y.split(' ' + n + ' ').join(' '), x), bare = uncalled(s);
  const topic = topicOf(s, R, t.who), about = topic && topic.about, names = R.people.filter((p) => p.any.some((w) => hit(s, [w, w + 's']))), name = names.find((p) => p.id !== t.who) || names[0], doer = namedFor(s, R, W, t.who), sum = sumIn(s, R, N), asks = text.includes('?') || hit(s, R.asks);
  // he, or she, with nothing else in it to go by: the last one they spoke of
  const whom = topic || (name && name.id !== t.who) || !hit(s, R.refers) ? null : t.whom || (hit(s, R.was) ? R.wasHe : null);
  // what he states, apart from what he asks: only a statement owns up, names a man or says goodbye
  let told = ' ';
  for (const part of text.split(/(?<=[.?!])\s+/)) if (!part.trim().endsWith('?') && !hit(plain(part), R.asks)) told += plain(part).trim() + ' ';
  for (const [long, brief] of R.brief) told = told.split(' ' + long + ' ').join(brief ? ' ' + brief + ' ' : ' ');
  if (t.mode === 'count' && S.count && S.count.step === 'line' && !asks) return out('line');
  // in the talk where he is asked what he wants, any plain sentence is his answer
  if (t.mode === 'want' && !S.want.kind && !asks && !hit(s, R.leave) && !R.noWant.some((p) => fitsIn(s, p) || fitsIn(bare, p))) {
    const w = R.wants.find((x) => x.any.some((p) => fitsIn(s, p)) && !(x.not && hit(s, x.not)));
    return out('want', { about: w ? w.kind : 'own' });
  }
  // something said to somebody else while he is being asked is not his answer
  if (t.mode === 'want' && !S.want.kind && name && name.id !== t.who && R.noWant.some((p) => fitsIn(s, p))) return out('lost');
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
    if (r.when && (r.when[0] === '!' ? S.did[r.when.slice(1)] : !S.did[r.when])) continue; // the same word is another answer once he has been told
    const w = weightOf(r.plain ? told : s, r.any) || weightOf(r.plain ? uncalled(told) : bare, r.any);
    if (!w) continue;
    // what changes things for good is not taken from half a sentence, nor from what he says he will do if: he is asked did he mean it
    const all = wordsIn(s.trim()), deal = R.deals.includes(r.act), thin = deal && w < W.graveShare * all && all > W.shortEnough;
    if (thin && r.act === 'threaten') continue;
    const unsure = deal && !(r.act === 'give' && hit(s, R.holdsOut)) && ((hit(s, R.notYet) && !R.always.includes(r.act)) || thin || (R.money.includes(r.act) && all > W.fewEnough && w < W.sureShare * all));
    const own = (thin ? w / (1 + 1) : w) + (r.modes ? W.ownTalk : 0) + (r.with ? W.ownPerson : 0);
    if (r.modes && r.with && w > ownWords) ownWords = w;
    if (r.act === 'blame') {
      // said to his own face: 'it was Darren', and not 'it was me, Darren'
      if (name && name.id === t.who && name.any.some((n) => hit(s, R.saidOf.map((p) => p.replace('#', n))))) weigh(own + W.name, () => out('blame', { about: t.who }));
      else if (doer) weigh(own + W.name, () => out('blame', { about: doer, unsure: unsure && w + 1 + 1 < W.sureShare * all }));
    } else if (r.act === 'pay') weigh(own, () => out('pay', { pence: sum || Math.min(S.frank.pence, N.witness.jasonPrice), unsure: unsure || (!sum && !hit(s, R.holdsOut)) }));
    // hard words about somebody who is not here are talk of that somebody
    else if (r.act === 'insult' && name && name.id !== t.who && name.id !== 'frank') weigh(own, () => out('ask', { about: name.id }));
    else weigh(own, () => out(r.act, { about: r.about || about || null, unsure }));
  }
  // how much: of what, depends who he is looking at
  if (R.howMuch.any.includes(s.trim()) && R.howMuch.of[t.who]) return out('ask', { about: t.who === 'rita' && S.things && S.things.window && S.things.window !== 'whole' ? 'window' : R.howMuch.of[t.who] });
  // a sum held out is an offer, however he puts it
  if (sum && hit(s, R.offers) && !hit(s, R.offersNot) && (hit(s, R.moneyWords) || hit(s, R.holdsOut) || s.split(' ').some((x) => Number(x) > 0))) weigh(W.offer, () => out('pay', { pence: sum }));
  if (!asks && !hit(s, R.youNot)) weigh(weightOf(s, R.you) + W.name * (hit(s, R.you) ? 1 : 0), () => out('blame', { about: t.who }));
  if (asks) weigh(topic ? topic.words + (ownWords >= topic.words ? 0 : W.question) : W.anyQuestion, () => (about || (name && name.id !== t.who) ? out('ask', { about: about || name.id }) : out('lost')));
  if (asks && whom) weigh(whom === R.wasHe ? W.sureFrom : wordsIn(s.trim()), () => out('ask', { about: whom }));
  else if (topic) weigh(topic.words * W.mention, () => out('ask', { about }));
  // not enough of his words are known: the line most like it of those people have typed before. Two words, and one of them a name, need no more
  if (most < W.sureFrom && !(best && wordsIn(s.trim()) - (name && name.id === t.who ? 1 : 0) <= 1)) {
    const may = (act) => (act === 'pay' && !sum && !hit(s, R.moneyWords) && !hit(s, R.holdsOut) ? false : act === 'ask' || act === 'small' || (!(asks && act === 'leave') && !(wonders && !R.mayWonder.includes(act)) && R.acts.some((r) => r.act === act && !(r.not && hit(s, r.not)) && (!r.modes || r.modes.includes(t.mode)) && (!r.with || r.with.includes(t.who))) && !(asks && R.acts.filter((r) => r.act === act).every((r) => r.plain))));
    let l = likest(s, R, may, N);
    // what cannot be taken back is not guessed at
    if (l && R.onlyPlain.includes(l.act) && l.like < W.likeGraveFrom) l = likest(s, R, (act) => may(act) && !R.onlyPlain.includes(act), N);
    if (l && l.like >= (wordsIn(s.trim()) > W.fewWords ? W.likeFrom : W.likeFewFrom)) {
      const who = l.about || about || null;
      if (who === t.who && l.like < W.likeSmallFrom) return out('lost');
      if ((l.act === 'small' || (l.act === 'ask' && (who || 'other') === 'other')) && l.like < W.likeSmallFrom) return out('lost');
      // half a likeness is not enough to bind him with, nor to ask him about
      if (R.deals.includes(l.act) && l.like < W.likeSmallFrom) return out('lost');
      return out(l.act, { about: l.act === 'ask' ? who || 'other' : who, unsure: R.deals.includes(l.act) && l.like < W.likeSureFrom, pence: l.act === 'pay' ? sum || Math.min(S.frank.pence, N.witness.jasonPrice) : null });
    }
  }
  return best ? best() : out('lost');
}
// Did he say where the watch has gone, or only that it was him? The lines on the list say it.
// A yes to what he has just been asked, in more words than one, with nothing in it that takes it back.
export const agrees = (text, R, W) => { const s = plain(text); return wordsIn(s.trim()) <= W.shortEnough && !hit(s, R.sayNot) && !text.includes('?') && R.jobYes.some((p) => fitsIn(s, p)); };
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
