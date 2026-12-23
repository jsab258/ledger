// A talk, whoever it is with: what Frank may say or do next, his answer taken in, the other's line given. The clock
// stands while it is open. Every talk can be left. What an answer does is settled in scenes*.js by the rules, never by the words.
import { put, tokens, fits, say, sayFirst, has, heard, warm, moment, person, later, sumWords } from './stage.js';
import { threatens, offers, blames, denies, ownsUp, strikes, makesUp } from './deeds.js';
import { SCENES } from './scenes.js';
import { minutesIn } from './clock.js';
import { happened, hold } from './minds.js';
import { plain, read, agrees } from './hear.js';
import { roll } from './base.js';

export function openTalk(X, who, mode, o) {
  const S = X.S;
  S.talk = { who, mode, used: {}, n: 0, idle: 0, how: (o && o.how) || 'met' };
  S.knows[who] = true;
  if (S.resolve[who]) S.did['faced:' + who] = true;
  put(X, { do: 'talk', who, mode, open: true });
  put(X, { do: 'clock', runs: false });
  const scene = SCENES[who];
  if (scene.opens) scene.opens(X, mode);
  else sayFirst(X, who, [mode + '.open', 'open']);
  if (X.shuts) {
    // said through a door that does not open
    X.shuts = false;
    endTalk(X);
  }
}
export function endTalk(X) {
  const S = X.S, t = S.talk;
  if (!t) return;
  // everything he had to say to them is said: nobody goes straight back to say goodbye again
  if (t.mode === 'idle' || t.mode === 'door' || t.mode === 'box') person(X, t.who).spent = menuEmpty(X, t) ? S.min : null;
  person(X, t.who).did.met = true;
  S.talk = null;
  put(X, { do: 'talk', who: t.who, mode: t.mode, open: false });
  put(X, { do: 'clock', runs: true });
  if (SCENES[t.who].ended) SCENES[t.who].ended(X, t.mode);
}
// Nothing left on the list but to go.
function menuEmpty(X, t) {
  return X.S.talk === t && !menu(X).some((c) => !c.hands && !c.leave);
}
// What he can say, and what he can do with his hands, in this talk now. The words are data; the picture only shows them.
export function menu(X) {
  const S = X.S, t = S.talk;
  if (!t) return [];
  const T = tokens(X, t.who);
  const all = X.D.words.frank.filter((c) => (c.w === t.who || (c.w === '*' && !(c.not || '').split(' ').includes(t.who))) && c.m.split(' ').some((m) => m === t.mode || m === '*') && fits(c.if, T) && (!t.used[c.id] || c.r) && !(c.a === 'ask' && S.asked[c.id]));
  const by = (a, b) => (b.k || 0) - (a.k || 0) || (a.n < b.n ? -1 : 1);
  const says = all.filter((c) => !c.hands && c.a !== 'leave').sort(by).slice(0, X.N.talk.choicesAtMost);
  const does = all.filter((c) => c.hands).sort(by);
  // the first on the list is what a man presses without reading: never what cannot be taken back
  if (says.length > 1 && X.D.words.reading.onlyPlain.includes(says[0].a)) says.push(says.shift());
  const leave = all.filter((c) => c.a === 'leave').sort(by).slice(0, 1);
  return says.concat(leave, does).map((c) => ({ id: c.id, says: c.s, words: own(X, Array.isArray(c.t) ? c.t[0] : c.t || null), hands: !!c.hands, leave: c.a === 'leave' }));
}
// What he is short of is said as it stands now.
const own = (X, t) => t && t.replace('{short}', sumWords(Math.max(0, X.N.money.rent - X.S.frank.pence), X.D));
// Taking one of them, or his own words read into the same shape (hear.js).
export function chosen(X, id) {
  const c = X.D.words.frank.find((x) => x.id === id);
  if (!c) return false;
  X.S.talk.used[c.id] = true;
  X.S.asked[c.id] = (X.S.asked[c.id] || 0) + 1;
  const words = Array.isArray(c.t) ? c.t[Math.floor(roll(X.S.seed, c.id + X.S.asked[c.id], X.N) * c.t.length)] : own(X, c.t || null);
  answer(X, { act: c.a, about: c.o || null, pence: c.p === 'all' ? X.S.frank.pence : c.p ? X.N.money[c.p] || X.N.witness[c.p] : null, words, hands: !!c.hands, id: c.id });
  return true;
}
// His own words. Said as they stand on the list, they are that line; else they are read (hear.js), and a question he has
// put in his own way is not offered to him again.
export function typed(X, text) {
  const s = plain(text), same = menu(X).find((c) => plain(c.says) === s || (c.words && plain(c.words) === s));
  if (same) return void chosen(X, same.id);
  const t = X.S.talk, R = X.D.words.reading;
  if (t.maybe && (saysAll(s, R.meansYes) || saysAll(s, R.meansNo))) return void answer(X, { act: saysAll(s, R.meansYes) ? 'meant' : 'notmeant', about: null, pence: null, words: text.trim() });
  if (t.maybe && s.startsWith(' yes ') && agrees(text, R, X.N.talk.read)) return void answer(X, { act: 'meant', about: null, pence: null, words: text.trim() });
  if (t.job && (saysAll(s, R.meansYes) || agrees(text, R, X.N.talk.read))) return void answer(X, { act: 'yes', about: null, pence: null, words: text.trim() });
  const A = read(text, X.S, X.D);
  for (const c of X.D.words.frank) if (c.w === t.who && c.a === A.act && (c.o || null) === (A.about || null) && !c.hands) {
    t.used[c.id] = true;
    if (c.a === 'ask') X.S.asked[c.id] = (X.S.asked[c.id] || 0) + 1;
  }
  answer(X, A);
}
const saysAll = (s, list) => list.some((p) => s === ' ' + p.slice(1) + ' ');
export function answer(X, given) {
  const S = X.S, t = S.talk, M = t && t.maybe;
  let A = given;
  if (!t) return;
  t.n += 1;
  t.maybe = null;
  // it might be a promise, a payment or a name given, and it might not: the other one asks before anything counts
  if (A.unsure && has(X, t.who, 'askback')) {
    t.maybe = Object.assign({}, A, { unsure: false, asked: true });
    put(X, { do: 'say', who: 'frank', to: t.who, text: A.words, aloud: 'talk' });
    moment(X, t.who + ' asked did he mean: ' + A.act);
    return void sayFirst(X, t.who, ['askback']);
  }
  if (A.act === 'meant' || A.act === 'notmeant') {
    put(X, { do: 'say', who: 'frank', to: t.who, text: A.words, aloud: 'talk' });
    if (!M || A.act === 'notmeant') return void sayFirst(X, t.who, ['notthat']);
    A = M;
  }
  if (A.words && !A.asked) put(X, { do: 'say', who: 'frank', to: t.who, text: A.words, aloud: 'talk' });
  t.said = A.words || null;
  t.about = A.about || null;
  if (A.act === 'ask' && X.D.words.reading.speaksOf.includes(A.about)) t.whom = A.about;
  if (A.act === 'deny') for (const k of heard(X, t.said)) S.did['saidto:' + t.who + ':' + k] = true; // what he said it was, kept for when it comes up again
  X.replying = t.who;
  if (A.past) return void generic(X, t.who, A);
  if (A.act === 'blame' && A.about !== t.who && !S.did.broke && !S.did.blow) return void generic(X, t.who, { act: 'blamesnothing' });
  SCENES[t.who].answer(X, A);
  if (S.talk && S.talk === t && t.idle > X.N.talk.patience) {
    sayFirst(X, t.who, [t.mode + '.enough', 'enough']);
    endTalk(X);
  }
}
// The answers that are the same whoever it is. Each has the person's own words for it.
export function generic(X, who, given) {
  // how somebody is: asked of one he has hurt it is about that, asked of anybody else it is kindness
  const A = given.act === 'ask' && given.about === 'hurt' && !person(X, who).did.struck ? Object.assign({}, given, { act: 'care', about: null }) : given.act === 'care' && person(X, who).did.struck && !person(X, who).did.madeup ? Object.assign({}, given, { act: 'ask', about: 'hurt' }) : given;
  const S = X.S, t = S.talk, P = person(X, who), m = t ? t.mode : 'idle';
  const speak = (...beats) => sayFirst(X, who, beats.flatMap((b) => [m + '.' + b, b])) || sayFirst(X, who, ['again', 'enough']);
  if (A.act === 'leave') {
    sayFirst(X, who, [m + '.bye', 'bye']);
    return void endTalk(X);
  }
  if (A.act === 'hit' || A.act === 'shove') {
    strikes(X, who, A.act);
    speak(A.act, 'hit');
    P.down = true;
    later(X, minutesIn(A.act === 'hit' ? X.N.hands.hitDownSeconds : X.N.hands.shoveDownSeconds, X.N), 'getsUp', who);
    return void endTalk(X);
  }
  // one he has put on the floor, with nothing said about it since, has that to talk to him about and nothing else
  if (P.did.struck && !P.did.madeup && !['sorry', 'threaten', 'rob', 'blame', 'blamesnothing', 'give'].includes(A.act)) {
    t.idle += 1;
    if (A.act === 'truth' && S.did.broke) ownsUp(X, who);
    if (sayFirst(X, who, ['sore.' + A.act + (A.act === 'ask' ? '.' + A.about : ''), 'sore.' + A.act, 'sore'])) return;
    t.idle -= 1;
  }
  if (A.act === 'ask') {
    t.idle += 1;
    // somebody he has put on the floor, and the one he asks has heard of it
    if (A.about !== who && tokens(X, who)['k:blow>' + A.about]) speak('ask.struck', 'ask.' + A.about, 'ask.other');
    // what has been answered once is not answered with an I don't know the second time
    else if (X.D.words.lines[who].some((l) => (l.b === 'ask.' + A.about || l.b === m + '.ask.' + A.about) && S.said[l.id] !== undefined)) speak('ask.' + A.about, 'again');
    else speak('ask.' + A.about, 'ask.other');
    return;
  }
  if (A.act === 'threaten') {
    threatens(X, who, A.own);
    warm(X, who, -X.N.word.threatCosts);
    speak('threaten');
  } else if (A.act === 'rob') {
    // asked for by force: there is nothing to have, and it is seen why, and it is a threat all the same
    threatens(X, who, A.own);
    warm(X, who, -X.N.word.threatCosts);
    speak('rob', 'threaten');
  } else if (A.act === 'pay') {
    if (!A.pence || S.frank.pence < A.pence) speak('nomoney', 'pay');
    else {
      offers(X, who, A.pence, false);
      speak('pay');
    }
  } else if (A.act === 'blame' && A.about === who) {
    warm(X, who, -X.N.word.lieCosts);
    moment(X, 'told ' + who + ' it was ' + who);
    speak('blameself');
  } else if (A.act === 'blamesnothing') {
    // a name given for something that never happened: it goes nowhere
    t.idle += 1;
    speak('blame.nothing');
  } else if (A.act === 'blame') {
    blames(X, who, A.about || 'darren');
    speak('blame.' + A.about, 'blame');
  } else if (A.act === 'truth' || A.act === 'excuse') {
    // to give a reason is to own it
    if (S.did.broke) {
      const before = P.did.owned;
      ownsUp(X, who);
      if (A.act === 'excuse' && before) speak('excuse.again', 'truth'); // he has said it already: this is only why
      else speak('truth');
    } else speak(m === 'after' ? 'truth' : 'truth.nothing', 'truth.nothing', 'other');
  } else if (A.act === 'deny') {
    if (S.did.broke) denies(X, who);
    speak('deny');
  } else if (A.act === 'insult') {
    const ev = happened(S, 'insult', { on: who, at: S.frank.at });
    hold(S, who, ev, { how: 'party', by: 'frank' }, X.N);
    warm(X, who, -X.N.word.insultCosts);
    speak('insult');
  } else if (A.act === 'sorry' && P.did.struck && !P.did.madeup) {
    makesUp(X, who);
    speak('madeup', 'sorry');
  } else if (A.act === 'sorry' && P.did.threatened && !P.did.tookback) {
    // what he said he would do to them is taken back, and heard
    P.did.tookback = true;
    warm(X, who, X.N.word.sorryAdds);
    moment(X, 'took back a threat to ' + who);
    speak('tookback', 'sorry');
  } else if (A.act === 'lost') {
    // not one of the things he can be understood to say: whoever it is says so, and the picture may show it
    t.idle += 1;
    put(X, { do: 'unheard', to: who });
    speak('other');
  } else if (A.act === 'thanks' || A.act === 'sorry') speak(A.act, 'small');
  else if (A.act === 'nothing') {
    t.idle += 1;
    speak('nothing', 'other');
  } else {
    t.idle += 1;
    // a kind word is worth a little, the first time
    if (X.D.words.reading.kind.includes(A.act) && !P.did.cared) {
      P.did.cared = true;
      warm(X, who, X.N.word.teaPromised);
    }
    // asked how they are, or can he help, a second time: they have said
    if (X.D.words.lines[who].some((l) => (l.b === A.act || l.b === m + '.' + A.act) && S.said[l.id] !== undefined) && A.act !== 'small') speak(A.act, A.act + '.again', 'again');
    else speak(A.act, A.act === 'small' ? 'small' : 'other');
  }
}
