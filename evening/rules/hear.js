// Frank's typed words read into one of the acts the lists hold: what he does by saying it, about whom, and for how much.
// Words and phrases are data (words/reading.json). A model may stand in here later; it must hand back the same shape,
// and it decides nothing.
import { partsHeard, likeliest, unslipped } from './ear.js';
import { shapeOf, clauseOf, asksIn } from './shape.js';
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
export const briefly = (s, R) => R.brief.reduce((x, [long, brief]) => x.split(' ' + long + ' ').join(brief ? ' ' + brief + ' ' : ' '), s);
// the long ways of saying it made short, and a slip of the finger put right
const mended = (s, R) => briefly(' ' + briefly(s, R).trim().split(' ').map((w) => unslipped(w, R.ear)).join(' ') + ' ', R);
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
// What had just been said to him, for the ear: the words of the whole line as it is written, and which moment it is of.
export function heardBefore(D, t) {
  const l = t.lastLine && D.words.lines[t.who].find((x) => x.id === t.lastLine);
  return { who: t.who, mode: t.mode, heard: briefly(plain(l ? l.t.replace(/\{[^}]*\}/g, ' ') : t.last || ''), D.words.reading), beat: l ? l.b.split('.').slice(-1 - 1).join('.') : null };
}
// Where there is one thing to be done, a word of it is enough: the string wants a finger, the brick wants taking off him.
// Which words, in which talk, is data (reading.scenes).
function sceneSays(text, S, R, N) {
  const day = S.min >= N.clock.dayAgain, is = (w) => (w === 'thu' ? day : w === 'wed' ? !day : S.did[w]);
  const both = (x) => { const s = plain(x), b = briefly(s, R); return s === b ? s : s + b; }; // as he types it, and as it is written out
  const t = S.talk, all = both(text), told = text.split(/(?<=[.?!,;:])\s+/).map(both).filter((s) => !R.wonders.some((w) => fitsIn(s, w[0] === '^' ? w : '^' + w)));
  return R.scenes.find((r) => r.modes.includes(t.mode) && r.with.includes(t.who) && (r.when || '').split(' ').every((w) => !w || (w[0] === '!' ? !is(w.slice(1)) : is(w))) && !(r.not || []).some((w) => all.includes(' ' + w + ' ')) && (r.about ? [all] : told).some((s) => r.any.some((w) => s.includes(' ' + w + ' '))));
}
// What he may be saying, in the talk he is in. Every act that fits is weighed by how many of his words are its own.
export function read(text, S, D) {
  const R = D.words.reading, N = D.numbers, W = N.talk.read, t = S.talk;
  let s = plain(text);
  const mute = s === ' ';
  s = mended(s, R);
  let open = null;
  const out = (act, o) => Object.assign({ act, about: null, pence: null, words: text.trim(), own: text.trim(), hands: false, id: null }, o || {});
  if (mute) return out('nothing', { words: null });
  // where he was before the boat is never said, whatever is typed
  if (hit(s, R.past)) return out('past', { words: D.words.phrases.turnedaside, own: null, past: true });
  const here = sceneSays(text, S, R, N);
  if (here) return out(here.act, { about: here.about || null });
  // the same without the calling: 'see you, Mrs Welburn' is see you
  const calls = R.people.filter((p) => p.id === t.who).flatMap((p) => p.any).concat(R.titles), uncalled = (x) => calls.reduce((y, n) => y.split(' ' + n + ' ').join(' '), x), bare = uncalled(s);
  // good morning is hello when it opens a talk, and goodbye when the talk has been going on and nothing comes after it
  if (t.n && R.partings.some((p) => bare.endsWith(' ' + p + ' ') && (t.n > 1 || wordsIn(bare.trim()) > wordsIn(p) + 1)) && !text.trim().endsWith('?')) return out('leave');
  const topic = topicOf(s, R, t.who), about = topic && topic.about, names = R.people.filter((p) => p.any.some((w) => hit(s, [w, w + 's']))), name = names.find((p) => p.id !== t.who) || names[0], doer = namedFor(s, R, W, t.who), sum = sumIn(s, R, N), asks = text.includes('?') || hit(s, R.asks);
  // he, or she, with nothing else in it to go by: the last one they spoke of
  const whom = topic || (name && name.id !== t.who) || !hit(s, R.refers) ? null : t.whom || (hit(s, R.was) ? R.wasHe : null);
  // what he states, apart from what he asks: only a statement owns up, names a man or says goodbye
  let told = ' ';
  for (const part of text.split(/(?<=[.?!])\s+/)) if (!part.trim().endsWith('?') && !hit(plain(part), R.asks)) told += mended(plain(part), R).trim() + ' ';
  if (t.mode === 'count' && S.count && S.count.step === 'line' && !asks) return out('line');
  // in the talk where he is asked what he wants, any plain sentence is his answer
  if (t.mode === 'want' && !S.want.kind && !asks && !asksIn(text, R) && !hit(s, R.leave) && !R.noWant.some((p) => fitsIn(s, p) || fitsIn(bare, p))) {
    const w = R.wants.find((x) => x.any.some((p) => fitsIn(s, p)) && !(x.not && hit(s, x.not)));
    return out('want', { about: w && !(w.kind === 'nothing' && wordsIn(s.trim()) > W.fewEnough) ? w.kind : 'own' });
  }
  // something said to somebody else while he is being asked is not his answer
  if (t.mode === 'want' && !S.want.kind && name && name.id !== t.who && R.noWant.some((p) => fitsIn(s, p))) return out('lost');
  // who somebody is, asked by name and with nothing else in it
  const asked = R.people.find((p) => ![t.who, 'frank', 'stranger'].includes(p.id) && p.any.some((n) => R.whoIs.some((q) => s === ' ' + q + ' ' + n + ' ') || R.whoSo.some((q) => s.startsWith(' ' + q + ' ' + n + ' '))));
  if (asked) return out('ask', { about: asked.id });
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
  const got = weighedBoth(best ? best() : null), c = clauseOf(text, R);
  // a thank you, a sorry or a good evening that comes before a question is not what he wants answered
  if (R.beforeAsk.includes(got.act) && c.trim() !== text.trim() && asksIn(c, R) && wordsIn(plain(c).trim()) > W.fewEnough) {
    const next = read(c, S, D);
    if (next.act !== 'lost' && next.act !== 'tail') return Object.assign(next, { words: got.words, own: got.own });
  }
  return got;

  // What the phrases say and what the ear says (ear.js) are held against each other. Where they agree it is so. Where they do
  // not, the one that is surer is taken; what cannot be taken back is asked about first; and where neither is sure, he is
  // told that he was not understood.
  function weighedBoth(P0) {
    const got = weighed(P0);
    // so much towards the glass is so much, and not the whole of it
    if (R.namedSum.includes(got.act) && !got.pence) got.pence = sum;
    // what he would do if she would do something is not a promise yet
    // to ask after somebody is not to say that he did it
    if (got.act === 'blame' && text.trim().endsWith('?') && got.about !== 'stranger' && !hit(s, R.itWas)) return out('ask', { about: got.about });
    // nor does he promise or sell anything by asking
    if (R.notAsked.includes(got.act) && (text.includes('?') || hit(s, R.asks))) got.unsure = true;
    // and what if he put it right is a question: it is answered, and he has not said that he will
    if (R.ifOnly.includes(got.act) && hit(s, R.notYet) && (asks || breaksOff())) return out('ask', { about: 'ifback' });
    return got;
  }
  function weighed(P0) {
    // what only these words ask for: where somebody is, what the Hook is, that somebody is going to do Rita's window
    if (P0 && R.byPhrase.includes(P0.about)) return P0;
    // 'it was Pauline', 'Darren broke it': that gives a name, whatever else is said about them on other days
    const accused = asks ? null : R.people.find((p) => ![t.who, 'frank'].includes(p.id) && p.any.some((n) => R.saidOf.some((q) => { const x = ' ' + q.replace('#', n) + ' '; return (q[0] === '#' && s.startsWith(x) && wordsIn(s.trim()) <= wordsIn(x.trim()) + 1) || (!q.endsWith('#') && s.startsWith(x)) || [s, bare].includes(x); })));
    if (accused && mayMean('blame')) return out('blame', { about: accused.id });
    const P = P0 && P0.act === 'pay' && about === 'farepay' ? null : P0; // what a thing pays or costs is no offer
    const all = wordsIn(s.trim()), heard = inParts(), first = heard[0], likeOf = (kind) => (heard.find((x) => x.kind === kind) || { like: 0 }).like;
    const Pk = P && P.act !== 'lost' && kindOf(P), stops = breaksOff(), nothingFits = () => out('tail', { about: shapeOf(text, R, t.who, t.whom) });
    // owning up, or a threat, said in so many words is not lost among what he says around it
    if (Pk && !P.unsure && R.onlyPlain.includes(P.act) && !asks && stops !== 'surely' && saidOutright(Pk)) return P;
    if (stops && !(first && first.like >= W.earSure && (stops === 'perhaps' || first.kind.startsWith('ask:')))) return out('goon');
    // words that nobody here has ever used are not guessed at
    const strange = s.trim().split(' ').filter((x) => !R.ear.often[x] && x.length > 1).length;
    if (!first || (strange * W.fewWords > all && all > 1)) return Pk && most >= W.sureFrom ? P : out('lost');
    // his phrase covers all he said, or nearly, and the ear has nothing against it
    if (Pk && most >= W.phraseShare * all && (likeOf(Pk) >= W.earLeast || first.like < W.earHalf || (all <= W.fewWords && first.like < W.earCertain))) return P;
    if (Pk && Pk === first.kind) return P;
    // he, or she, is the one they have just spoken of, whoever else it might be
    if (asks && whom && whom !== R.wasHe && !topic && R.ofHim.includes(first.kind)) return out('ask', { about: whom });
    if (first.like >= W.earFrom) return meant(first);
    // the ear is in two minds, and one of the two is what his words say
    if (Pk && !R.deals.includes(P.act) && likeOf(Pk) >= W.earTwin * first.like && first.kind !== 'tail') return P;
    // a joke, a dig or a groan: which of them it is matters less than that it asks nothing
    const remark = heard.filter((x) => R.remarks.includes(x.kind)).reduce((n, x) => n + x.like, 0), other = heard.find((x) => !R.remarks.includes(x.kind));
    if (!asks && remark >= W.earFrom && remark >= (1 + 1) * (other ? other.like : 0)) return out('remark');
    // it is one of a few that lie close together, and which of them matters less than that it is one of them
    const kin = R.kin.find((g) => g.includes(first.kind));
    if (kin && heard.reduce((n, x) => n + (kin.includes(x.kind) ? x.like : 0), 0) >= W.earSure) return meant(first);
    if (first.like >= W.earHalf && first.like >= W.earTwice * (heard[1] || { like: 0 }).like && !R.deals.includes(first.kind)) return meant(first);
    return nothingFits();
  }
  function ofWords(x, asked) { return likeliest(partsHeard(x, asked.includes('?'), R.ear, heardBefore(D, t)), R.ear, mayMean); }
  // Two things said in one breath: the part that wants an answer counts for most (a question before what he says beside it,
  // what comes after a but before what came before it, the last before the first), and the whole for the rest.
  function inParts() {
    const whole = ofWords(bare.trim() ? bare : s, text), c = clauseOf(text, R), after = c.split(/,?\s+but\s/i).pop(), said = [after, c].filter((x, i, l) => l.indexOf(x) === i && x.trim() !== text.trim() && wordsIn(plain(x).trim()) > 1);
    if (!said.length) return whole;
    const parts = said.map((x) => ofWords(uncalled(mended(plain(x), R)), x)), share = {};
    for (const h of whole) share[h.kind] = (share[h.kind] || 0) + h.like * W.wholeShare;
    for (const l of parts) for (const h of l) share[h.kind] = (share[h.kind] || 0) + (h.like * (1 - W.wholeShare)) / parts.length;
    return Object.keys(share).map((kind) => ({ kind, like: share[kind] })).sort((x, y) => y.like - x.like);
  }
  function saidOutright(kind) {
    return text.split(/(?<=[.?!,;])\s+|\s+(?=(?:but|and)\s)/i).some((x) => { const l = ofWords(uncalled(briefly(plain(x), R)), x); return l.length && l[0].kind === kind && l[0].like >= W.earSure; });
  }
  function kindOf(A) { return A.act === 'ask' ? 'ask:' + (A.about || 'other') : A.act; }
  // which kinds there are to be meant, with this one, in this talk
  function mayMean(kind) {
    if (!open) {
      open = { can: {}, listed: {} };
      for (const r of R.acts) {
        const k = r.about ? r.act + ':' + r.about : r.act;
        open.listed[k] = true;
        if (!open.can[k] && (!r.modes || r.modes.includes(t.mode)) && (!r.with || r.with.includes(t.who)) && !(r.not && hit(s, r.not)) && !(r.when && (r.when[0] === '!' ? S.did[r.when.slice(1)] : !S.did[r.when]))) open.can[k] = true;
      }
      for (const x of R.topics) open.can['ask:' + x.about] = true;
    }
    const [act, on] = kind.split(':');
    if (act === 'tail' || R.light.includes(act)) return true;
    // nothing has been done yet: there is nothing to own, or to put right
    if (R.afterwards.includes(act) && !S.did.broke && !S.did.blow && !S.did.wire) return false;
    if (on === t.who || (R.only[on || act] && !R.only[on || act].includes(t.who))) return false;
    return !!open.can[kind] || (act === 'ask' && !open.listed[kind]);
  }
  // the kind the ear is surest of, made into the same shape
  function meant(h) {
    const rest = () => out('tail', { about: shapeOf(text, R, t.who, t.whom) });
    const [act, on] = h.kind.split(':'), deal = R.deals.includes(act), others = names.filter((p) => p.id !== t.who && p.id !== 'frank'), backed = R.acts.some((r) => r.act === act && weightOf(s, r.any)) || hit(s, R.backs[act] || []), unsure = deal && ((!backed && (h.like < W.earNoDoubt || R.onlyPlain.includes(act) || R.money.includes(act))) || h.like < W.earSure || hit(s, R.notYet) || (asks && R.onlyPlain.includes(act)));
    if (act === 'tail') return out('tail', { about: shapeOf(text, R, t.who, t.whom) });
    // to go is the end of a talk: a word of parting must be in it, or no doubt about it
    if (act === 'leave' && !backed && h.like < W.earCertain) return out(h.like < W.earSure ? 'tail' : 'small', h.like < W.earSure ? { about: shapeOf(text, R, t.who, t.whom) } : null);
    // a bare no is an answer to what he was asked, where there was something to say no to
    if (act === 'nope' && wordsIn(s.trim()) <= W.fewEnough) for (const no of ['no', 'refuse']) if (R.acts.some((r) => r.act === no && r.modes && r.modes.includes(t.mode) && (!r.with || r.with.includes(t.who)) && !(r.when && (r.when[0] === '!' ? S.did[r.when.slice(1)] : !S.did[r.when])))) return out(no);
    if (act === 'blame') {
      const of = doer || (others[0] && others[0].id) || (hit(s, R.somebody) ? 'stranger' : null);
      return of ? out('blame', { about: of, unsure }) : rest();
    }
    if (R.onlyPlain.includes(act) && asks && h.like < W.earSure) return rest();
    // is Darren all right: that is asked of Darren, and not of whoever it mostly is
    if (on === 'ritaok' && others.length && !others.some((p) => p.id === 'rita')) return out('ask', { about: others[0].id });
    // a denial is held against him if it is a lie: it is not made out of a guess
    if (act === 'deny' && !backed && h.like < W.earSure) return rest();
    if (act === 'pay' && about === 'farepay') return out('ask', { about });
    if (act === 'pay') return out('pay', { pence: sum || Math.min(S.frank.pence, N.witness.jasonPrice), unsure: true });
    return out(act, { about: on || (act === 'ask' ? 'other' : about) || null, unsure, like: h.like });
  }
  // he stops before he has said it: on a word that nobody ends on, or with dots
  function breaksOff() {
    const raw = text.trim(), x = plain(text), last = x.trim().split(' ').pop(), end = raw[raw.length - 1], ends = (list) => list.some((p) => x.endsWith(' ' + p + ' '));
    if (raw.endsWith('...') || end === ',' || end === '\u2026') return 'surely';
    if (end === '.' || end === '?' || end === '!' || wordsIn(x.trim()) <= 1) return null;
    if (R.hangs.includes(last) || ends(R.hangsPairs)) return 'surely';
    return !asks && !hit(x, R.askWords) && !ends(R.tags) && R.hangsUnasked.includes(last) ? 'perhaps' : null;
  }
}
// A yes to what he has just been asked, in more words than one, with nothing in it that takes it back.
export const agrees = (text, R, W) => { const s = plain(text); return wordsIn(s.trim()) <= W.shortEnough && !hit(s, R.sayNot) && !text.includes('?') && R.jobYes.some((p) => fitsIn(s, p)); };
// Did he say where the watch has gone, or only that it was him? The lines on the list say it.
export const saysWhere = (X, A) => !!A.id || hit(plain(A.words || ''), X.D.words.reading.where);
// A word without its ending, for whoever counts words (gate.js).
export function rootOf(w, N) {
  const L = N.talk.read.rootLongerThan;
  if (w.length <= L) return w;
  for (const e of ['ing', 'ed', 's']) if (w.endsWith(e) && !w.endsWith('ss')) return w.slice(0, -e.length);
  return w;
}
