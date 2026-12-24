// A talk, whoever it is with: what Frank may say or do next, his answer taken in, the other's line given. The clock
// stands while it is open. Every talk can be left. What an answer does is settled in scenes*.js by the rules, never by the words.
import { put, hearsOf, tokens, fits, say, sayFirst, sayOneOf, has, heard, warm, moment, person, later, sumWords } from './stage.js';
import { threatens, offers, blames, denies, ownsUp, strikes, makesUp } from './deeds.js';
import { SCENES } from './scenes.js';
import { QUIET, quietSays } from './scenes_quiet.js';
import { WORD, wordSays, asksAfter } from './scenes_word.js';
import { minutesIn } from './clock.js';
import { jobsNow, doesWork } from './scenes_firm.js';
import { happened, hold } from './minds.js';
import { plain, read, agrees } from './hear.js';
import { made, plainly } from './sure.js';
import { shapeOf, deedIn } from './shape.js';
import { roll, copy } from './base.js';

// The talks that are the same thing whoever it is with: the quiet hours, and what comes back to him on the Thursday.
const ofMode = (m) => QUIET[m] || WORD[m];
export function openTalk(X, who, mode, o) {
  const S = X.S;
  S.talk = { who, mode, used: {}, n: 0, idle: 0, how: (o && o.how) || 'met' };
  const quiet = ofMode(mode) || {};
  if (!quiet.far) S.knows[who] = true;
  if (S.resolve[who]) S.did['faced:' + who] = true;
  put(X, { do: 'talk', who, mode, open: true });
  put(X, { do: 'clock', runs: false });
  const scene = SCENES[who];
  if (quiet.opens) quiet.opens(X, mode);
  else if (ofMode(mode)) sayFirst(X, who, [mode + '.open', 'idle.open']);
  else if (scene.opens) scene.opens(X, mode);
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
  if (ofMode(t.mode)) { if (ofMode(t.mode).ended) ofMode(t.mode).ended(X); } else if (SCENES[t.who].ended) SCENES[t.who].ended(X, t.mode);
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
  // the freshest of what he has been told comes before the older
  const rank = (c) => (c.k || 0) + (c.h ? S.hearsay[c.h].min / X.N.clock.lastEnd : 0), by = (a, b) => rank(b) - rank(a) || (a.n < b.n ? -1 : 1);
  const said = (c) => ' ' + plain((c.s || '') + ' ' + [].concat(c.t || '').join(' ')) + ' ', known = (c) => Object.keys(X.D.words.phrases.mustHear).every((k) => k === t.who || S.heardof[k] || !X.D.words.phrases.mustHear[k].some((w) => said(c).includes(' ' + w + ' ')));
  // he does not ask after somebody he has never heard of
  const says = all.filter((c) => !c.hands && c.a !== 'leave' && known(c)).sort(by).slice(0, X.N.talk.choicesAtMost);
  const does = all.filter((c) => c.hands).sort(by);
  // the first on the list is what a man presses without reading: never what cannot be taken back
  if (says.length > 1 && X.D.words.reading.onlyPlain.includes(says[0].a)) says.push(says.shift());
  const leave = all.filter((c) => c.a === 'leave').sort(by).slice(0, 1);
  // four of them and the way out; the rest are one press further (page)
  const page = (c) => (c.hands || c.a === 'leave' ? 0 : Math.floor(says.indexOf(c) / X.N.talk.choicesAtOnce));
  return says.concat(leave, does).map((c) => ({ id: c.id, says: spoken(X, c) || c.s, words: spoken(X, c), hands: !!c.hands, leave: c.a === 'leave', page: page(c) }));
}
// The very words he will say, and no others: what stands on the button is what is said.
function spoken(X, c) {
  if (!c.t) return null;
  const S = X.S, t = Array.isArray(c.t) ? c.t[Math.floor(roll(S.seed, c.id + ((S.asked[c.id] || 0) + 1), X.N) * c.t.length)] : c.t;
  // what he is short of is said as it stands now, and what he passes on, with whom he has it from
  return t.replace('{short}', sumWords(Math.max(0, X.N.money.rent - S.frank.pence), X.D)).replace('{wordsrc}', S.did['heard:when'] ? calledBy(X, S.did['heard:when']) : '').replace(/\{from:([a-z]+)\}/, (_, k) => (S.hearsay && S.hearsay[k] ? calledBy(X, S.hearsay[k].from) : ''));
}
const calledBy = (X, who) => { const c = X.D.people[who].called; return c[0].toUpperCase() + c.slice(1); };
// Taking one of them, or his own words read into the same shape (hear.js).
export function chosen(X, id) {
  const c = X.D.words.frank.find((x) => x.id === id);
  if (!c) return false;
  const words = spoken(X, c);
  X.S.talk.used[c.id] = X.S.talk.pressed = true;
  X.S.asked[c.id] = (X.S.asked[c.id] || 0) + 1;
  answer(X, { act: c.a, about: c.o || null, pence: c.p === 'all' ? X.S.frank.pence : c.p ? X.N.money[c.p] || X.N.witness[c.p] : null, words, hands: !!c.hands, id: c.id });
  return true;
}
// His own words. Said as they stand on the list, they are that line; else they are read (hear.js), and a question he has
// put in his own way is not offered to him again.
export function typed(X, text) {
  const S = X.S, s = plain(text), same = menu(X).find((c) => !c.hands && (plain(c.says || '') === s || (c.words && plain(c.words) === s)));
  if (same) return void chosen(X, same.id);
  const t = X.S.talk, R = X.D.words.reading;
  const yes = saysAll(s, R.meansYes) || agrees(text, R, X.N.talk.read), words = text.trim(), act = (a) => ({ act: a, about: null, pence: null, words });
  t.pressed = false;
  if (t.maybe && yes && !saysAll(s, R.meansNo)) return void answer(X, act('meant'));
  if (t.maybe && (saysAll(s, R.meansNo) || takesBack(s, R, X.N))) return void answer(X, act('notmeant'));
  // the very next thing he says may be a bare no to it; later in the same talk it has to be said what is taken back
  if (t.undo && !t.maybe && ((t.undoAt === t.n && saysAll(s, R.meansNo)) || takesBack(s, R, X.N))) return void answer(X, act('notmeant'));
  if (!t.job && ['ron', 'pauline'].includes(t.who)) t.job = jobsNow(X).find((j) => S.did['offered:' + j] && takesOn(text, R, R.jobNames[j])) || t.job;
  // spoken for, or too late for today: they say so
  const gone = ['ron', 'pauline'].includes(t.who) && !t.job && Object.keys(R.jobNames).find((j) => S.did['offered:' + j] && !jobsNow(X).includes(j) && takesOn(text, R, R.jobNames[j]) && R.jobTakes.some((w) => s.includes(' ' + w + ' ')));
  if (gone && has(X, t.who, 'work.gone')) {
    frankSays(X, act('lost'));
    return void sayFirst(X, t.who, ['work.gone']);
  }
  // or he goes to whoever's they are
  const theirs = { brenda: 'boxes', peart: 'returns' }[t.who];
  if (theirs && jobsNow(X).includes(theirs) && S.did['offered:' + theirs] && R.jobNames[theirs].some((w) => s.includes(' ' + w + ' ')) && R.jobTakes.some((w) => s.includes(' ' + w + ' '))) {
    t.job = theirs;
    frankSays(X, act('yes'));
    return void doesWork(X);
  }
  // what he said last was meant to hurt, and he says that he did not mean it: that is what it is to be sorry
  if (takesBack(s, R, X.N) && R.unsaid.includes(t.lastAct)) return void answer(X, act('sorry'));
  // a yes and a no to the same thing in one breath is neither: he is asked what he said, and nothing of it is kept
  if (R.conflicts.some(([a, b]) => says_(text, a) && says_(text, b))) return void answer(X, act('lost'));
  if (t.job && (yes || takesOn(text, R, R.jobWords))) return void answer(X, act('yes'));
  const heard_ = read(text, X.S, X.D), A = made(X, t.mode === 'want' && !S.want.kind && heard_.act === 'lost' ? heard_ : partsWay(heard_, text, R), text); // (said to Darren, while Ron waits for his answer, it is no goodbye)
  // what he does is not said aloud: it is done, if it is a thing that can be done here, and else nothing comes of it and the other one waits
  if (deedIn(text, R)) {
    if (!R.deedsDo.includes(A.act)) return void put(X, { do: 'does', who: 'frank', to: t.who, text: words, held: false });
    A.deed = true;
  }
  if (t.mode === 'count' && (S.did.sheasks || S.did.shestops)) A.unsure = false; // she has asked him plainly, and this is his answer to that
  // asked did he mean it, he says it again, or says that he does: then he means it
  // (yes, but only if you can spare it: that is a yes)
  if (t.maybe && ((!R.costNot.some((w) => s.includes(' ' + w + ' ')) && A.act === t.maybe.act) || (!text.includes('?') && !R.confirmNot.some((w) => s.includes(' ' + w + ' ')) && R.confirms.some((w) => s.startsWith(' ' + w + ' '))))) return void answer(X, act('meant'));
  // no, and then more: it is a no first of all, unless what comes after it is something that can be answered by itself
  if (t.maybe && A.act !== t.maybe.act && R.startsNo.some((w) => s.startsWith(' ' + w + ' ')) && ['tail', 'lost', 'nope', 'no'].includes(A.act)) return void answer(X, act('notmeant'));
  hearsOf(X, text);
  for (const c of X.D.words.frank) if (c.w === t.who && c.a === A.act && (c.o || null) === (A.about || null) && !c.hands) {
    t.used[c.id] = true;
    if (c.a === 'ask') X.S.asked[c.id] = (X.S.asked[c.id] || 0) + 1;
  }
  answer(X, A);
}
// It is said short, or it is the first thing he says; in the middle of a long sentence it is about something else.
const takesBack = (s, R, N) => R.takesBack.some((p) => s.startsWith(' ' + p + ' ') || (s.includes(' ' + p + ' ') && s.trim().split(' ').length <= p.split(' ').length + N.talk.read.fewEnough));
// He takes the work: said in any part of it that asks nothing and has no not in it.
const takesOn = (text, R, list) => plainly(text, list, R);
const says_ = (text, list) => text.split(/[.?!,;:]+|\s+but\s+/i).some((x) => { const s = plain(x); return list.some((p) => s.endsWith(' ' + p + ' ')); });
// A word of parting anywhere in what he says, and nothing asked in it, is a parting, whatever else he puts round it.
function partsWay(A, text, R) {
  const s = plain(text);
  if (A.act === 'leave') return A;
  if (text.includes('?') || R.costs[A.act] || R.bidsNot.some((p) => s.includes(' ' + p + ' ')) || !R.bids.some((p) => s.includes(' ' + p + ' '))) return A;
  return Object.assign({}, A, { act: 'leave', about: null, pence: null, unsure: false });
}
// That is not what he said: the money goes back where it came from, and everything is as it was before he was misheard.
function goesBack(X) {
  const S = X.S, was = S.talk.undo;
  for (const k in S) delete S[k];
  Object.assign(S, was);
  put(X, { do: 'purse', pence: S.frank.pence });
  moment(X, 'was misheard, and it was put right');
}
const saysAll = (s, list) => list.some((p) => s === ' ' + p.slice(1) + ' ');
const frankSays = (X, A) => put(X, A.deed ? { do: 'does', who: 'frank', to: X.S.talk.who, text: A.words, held: true } : { do: 'say', who: 'frank', to: X.S.talk.who, text: A.words, aloud: 'talk' });
export function answer(X, given) {
  const S = X.S, t = S.talk, M = t && t.maybe;
  let A = given;
  if (!t) return;
  t.n += 1;
  t.maybe = null;
  // a name given for something that never happened needs no asking back
  if (A.act === 'blame' && !S.did.broke && !S.did.blow) A = Object.assign({}, A, { unsure: false });
  // nor money held out with no sum named
  if (A.act === 'pay' && !A.pence) A = Object.assign({}, A, { unsure: false });
  if (A.act === 'sorry') person(X, t.who).did.saidsorry = true;
  // it might be a promise, a payment or a name given, and it might not: the other one asks before anything counts
  if (A.unsure && has(X, t.who, 'askback') && (X.D.words.phrases.deals[A.act + ':' + t.who] || X.D.words.phrases.deals[A.act])) {
    t.maybe = Object.assign({}, A, { unsure: false, asked: true });
    frankSays(X, A);
    moment(X, t.who + ' asked did he mean: ' + A.act);
    return void sayFirst(X, t.who, ['askback']);
  }
  if (A.act === 'meant' || A.act === 'notmeant') {
    put(X, { do: 'say', who: 'frank', to: t.who, text: A.words, aloud: 'talk' });
    if (!M && t.undo) goesBack(X);
    if (!M || A.act === 'notmeant') return void sayFirst(X, t.who, ['notthat']);
    A = M;
  }
  if (A.words && !A.asked) frankSays(X, A);
  t.said = A.words || null;
  t.lastAct = A.act;
  t.about = A.about || null;
  if (A.act === 'ask' && X.D.words.reading.speaksOf.includes(A.about)) t.whom = A.about;
  if (A.act === 'deny') for (const k of heard(X, t.said)) S.did['saidto:' + t.who + ':' + k] = true; // what he said it was, kept for when it comes up again
  X.replying = t.who;
  if (A.past) return void (generic(X, t.who, A), tires(X, t, A));
  if (A.act === 'blame' && A.about !== t.who && !S.did.broke && !S.did.blow) return void (generic(X, t.who, { act: 'blamesnothing' }), tires(X, t, A));
  // what costs money, or lets somebody off some, and was typed: until he says the next thing he can still say it was not that
  const was = !A.id && X.D.words.reading.undoes.includes(A.act) ? copy(S) : null;
  if (was) was.talk.undo = null;
  const quiet = ofMode(t.mode) || {};
  asksAfter(X, A);
  // over the air, or down a telephone, there is nothing his hands can do
  if (quiet.far && X.D.words.reading.byHand.includes(A.act)) A = Object.assign({}, A, { act: 'lost', about: null });
  // he has told this one already, and it is not news a second time
  const known = A.act === 'truth' && S.did.broke && person(X, t.who).did.owned && !(S.did.blow && !person(X, t.who).did.ownedblow) && !['count', 'door', 'street'].includes(t.mode) && sayFirst(X, t.who, ['truth.known']);
  if (!known && !(quiet.answer && quiet.answer(X, A)) && !(S.talk === t && (quietSays(X, t.who, A) || (S.talk === t && wordSays(X, t.who, A)))) && S.talk === t) {
    if (quiet.far) generic(X, t.who, A);
    else SCENES[t.who].answer(X, A);
  }
  if (S.talk === t && was) {
    t.undo = was;
    t.undoAt = t.n;
  }
  tires(X, t, A);
}
// Nobody stands there for ever while nothing comes of it.
function tires(X, t, A) {
  if (!X.S.talk || X.S.talk !== t || t.idle <= (A.id ? X.N.talk.patience : X.N.talk.patienceTyped)) return;
  sayFirst(X, t.who, [t.mode + '.enough', 'enough']);
  endTalk(X);
}
// The answers that are the same whoever it is. Each has the person's own words for it.
// About Danny one can ask a dozen things. That he has been told one of them does not mean he has been told this one: only
// where he puts it in words that he has used before is it the same question.
function askedBefore(X, who, A) {
  const names = X.D.words.reading.people.filter((p) => p.id === A.about || p.id === who).flatMap((p) => p.any).join(' ').split(' '), key = who + '.' + A.about, had = X.S.put[key];
  const now = plain(A.words || '').trim().split(' ').filter((w) => w.length >= X.N.talk.read.tellingFrom && !names.includes(w)), same = now.filter((w) => had && had.includes(w));
  X.S.put[key] = (had || []).concat(now.filter((w) => !had || !had.includes(w)));
  return !!had && (!now.length || same.length * (1 + 1) >= now.length);
}
export function generic(X, who, given) {
  // how somebody is: asked of one he has hurt it is about that, asked of anybody else it is kindness
  const A = given.act === 'ask' && given.about === 'hurt' && !person(X, who).did.struck ? Object.assign({}, given, { act: 'care', about: null }) : given.act === 'care' && person(X, who).did.struck && !person(X, who).did.madeup ? Object.assign({}, given, { act: 'ask', about: 'hurt' }) : given;
  const S = X.S, t = S.talk, P = person(X, who), m = t ? t.mode : 'idle';
  const speak = (...beats) => sayFirst(X, who, beats.flatMap((b) => [m + '.' + b, b])) || sayFirst(X, who, ['again', 'enough']);
  // nothing particular to say to it: what a person says to a when, a who, a thing asked of him or only told him
  const shrug = () => sayOneOf(X, who, X.D.words.reading.tails[A.act === 'tail' && A.about ? A.about : shapeOf(A.words || '', X.D.words.reading, who, t && t.whom)]) || speak('ask.other');
  // a yes, a no or a later, where nobody has offered him anything: it was only said
  if (A.act === 'tail' || X.D.words.reading.toOffers.includes(A.act)) {
    t.idle += 1;
    return void shrug();
  }
  if (A.act === 'leave') {
    // in the car he has said goodbye before they are there
    const byes = (m === 'ride' && !A.id && !S.did.onfoot && X.D.words.reading.bids.some((p) => plain(A.words || '').includes(' ' + p + ' ')) ? ['ride.notyet'] : []).concat([m + '.bye'], X.D.words.reading.byes);
    // somebody who has said goodbye once can say it again
    if (byes.some((b) => has(X, who, b))) sayFirst(X, who, byes);
    else sayOneOf(X, who, X.D.words.reading.byes);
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
    if (A.about === 'plan' && !S.did.broke) S.did['plan' + who] = true; // he has said beforehand what he would do
    const before = askedBefore(X, who, A), said = X.D.words.lines[who].some((l) => (l.b === 'ask.' + A.about || l.b === m + '.ask.' + A.about) && S.said[l.id] !== undefined);
    t.idle += 1;
    // somebody he has put on the floor, and the one he asks has heard of it
    if (A.about !== who && tokens(X, who)['k:blow>' + A.about]) speak('ask.struck', 'again');
    // what has been answered once is not answered with an I don't know the second time
    else if (said && !has(X, who, m + '.ask.' + A.about) && !has(X, who, 'ask.' + A.about)) before || A.id ? speak('again') : shrug();
    // nobody has a line for everything: what comes nearest to it, and then what he would say to anything of that shape
    else if (![m + '.ask.' + A.about, 'ask.' + A.about].concat([].concat(X.D.words.reading.instead[A.about] || []).flatMap((b) => [m + '.' + b, b])).some((b) => has(X, who, b) && sayFirst(X, who, [b]))) shrug();
    return;
  }
  if (A.act === 'threaten') {
    threatens(X, who, A.own);
    warm(X, who, -X.N.word.threatCosts);
    speak('threaten');
  } else if (A.act === 'truthnothing') {
    // owned up to, and nothing has happened
    speak('truth.nothing', 'other');
  } else if (A.act === 'nogive') {
    speak('nogive', 'other');
  } else if (A.act === 'fists') {
    // he says that he hits, and does not: it is taken as said, and nothing comes of it but that
    t.idle += 1;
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
  } else if (X.D.words.reading.light.includes(A.act)) {
    // a joke, a half sentence, a no, a groan: heard as what it is, and answered lightly as often as he likes
    t.idle += 1;
    kindWord(X, who, A.act);
    speak(A.act, 'small');
  } else {
    t.idle += 1;
    kindWord(X, who, A.act);
    // asked how they are, or can he help, a second time: they have said
    if (X.D.words.lines[who].some((l) => (l.b === A.act || l.b === m + '.' + A.act) && S.said[l.id] !== undefined) && A.act !== 'small') speak(A.act, A.act + '.again', 'again');
    else speak(A.act, A.act === 'small' ? 'small' : 'other');
  }
}
// A kind word is worth a little, the first time. That he asked how somebody was is remembered as that and nothing else.
function kindWord(X, who, act) {
  const P = person(X, who);
  if (!X.D.words.reading.kind.includes(act)) return;
  if (!P.did.kindword) warm(X, who, X.N.word.teaPromised);
  P.did.kindword = true;
  if (act === 'care') P.did.cared = true;
}
