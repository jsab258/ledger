// The ones who deal: Rita and her window, Darren who sells what he hears, Danny on the counter, Brenda who has it from everybody.
import { put, say, sayFirst, tokens, warm, moment, person, wed, has, later, inOffice, whereIs } from './stage.js';
import { watchGoes, ownsUp, blames, denies, kindTo, threatens } from './deeds.js';
import { endTalk, generic } from './talk.js';
import { happened, hold, best, heldBy, named } from './minds.js';
import { noteDown, strikeOut, learns, lineOf } from './ledger.js';
import { flow, owe, glassLeft } from './money.js';
import { suspects } from './suspect.js';
import { takesTwenty } from './scenes_firm.js';
import { heardWrong, wrongIn } from './scenes_word.js';
import { roll } from './base.js';
import { plain, saysWhere } from './hear.js';

// ---------- Rita ----------
// Whom she suspects, from what she holds, and nothing else. The guess is a record of its own, with its reasons.
export function ritaThinks(X) {
  const S = X.S, ev = S.events.find((e) => e.id === S.things.deed);
  const seen = (h) => h.how !== 'guess';
  if (!ev || !best(S, 'rita', 'window', seen)) return null;
  const sure = best(S, 'rita', 'window', (h) => h.by === 'frank' && h.how !== 'guess') || best(S, 'rita', 'owned');
  if (sure) return null;
  const F = [], Dn = [], why = [];
  const use = (list, reason, h) => {
    list.push(reason);
    if (h && !why.includes(h.id)) why.push(h.id);
  };
  why.push(best(S, 'rita', 'window', seen).id);
  const out = best(S, 'rita', 'ritaout'), fare = best(S, 'rita', 'fare'), home = S.things.brokeAt >= X.N.day.ritaBack;
  // who knew she was out is a reason only if it was done while she was out
  if (fare && !home) use(F, 'knewSheWasOut', fare);
  if (!home) use(Dn, 'knewSheWasOut', out);
  if (!home || ev.took === 'watch') use(Dn, 'wantedWatchBefore', out);
  for (const h of heldBy(S, 'rita')) {
    if (h.kind === 'asked') use(F, 'askedAboutWatch', h);
    if (h.kind === 'cut') use(F, 'cutHand', h);
    if (h.kind === 'blame') use(h.slots.of === 'darren' ? Dn : F, h.slots.of === 'darren' ? 'named' : 'denied', h);
    if (h.kind === 'denied') use(F, 'denied', h);
    if (h.kind === 'bribe' || (h.kind === 'help' && S.did.offeredglass)) use(F, 'offeredToPay', h);
  }
  if (!F.length && !Dn.length) return null;
  const s = suspects({ frank: F, darren: Dn }, X.N);
  const by = s.who === 'either' ? null : s.who;
  const old = S.holds.rita.find((h) => h.kind === 'window' && h.how === 'guess');
  if (old) S.holds.rita = S.holds.rita.filter((h) => h !== old);
  const g = hold(S, 'rita', Object.assign({}, ev, { id: ev.id + '?' }), { how: 'guess', by, sure: X.N.sure.guess, because: why, slots: { took: ev.took || 'nothing' } }, X.N);
  g.ev = ev.id;
  S.did['ritathinks:' + s.who] = true;
  return g;
}
function ritaLearnt(X) {
  const S = X.S, g = ritaThinks(X);
  if (!g) return;
  const line = g.by === 'frank' ? 'rita.you' : g.by === 'darren' ? 'rita.darren' : 'rita.either';
  const old = S.ledger.find((l) => l.key.startsWith('rita?') && !l.struck);
  if (old && old.line !== line) old.struck = { min: S.min, why: 'changed' };
  if (!old || old.line !== line) noteDown(S, 'day', 'rita?' + g.by, { line, ink: false, under: lineOf(S, 'nobody') ? 'nobody' : null });
}
export const RITA = {
  opens(X, mode) {
    const S = X.S;
    if (S.frank.cut && mode !== 'ride') hold(S, 'rita', S.events.find((e) => e.kind === 'cut') || happened(S, 'cut', {}), { how: 'saw', by: 'frank' }, X.N);
    if (mode === 'boards' || mode === 'step') ritaLearnt(X);
    const before = person(X, 'rita').did[mode + 'opened'];
    person(X, 'rita').did[mode + 'opened'] = true;
    sayFirst(X, 'rita', before && mode !== 'ride' && mode !== 'idle' ? [mode + '.again', 'boards.again', 'idle.open'] : [mode + '.open', 'idle.open']);
    if ((mode === 'boards' || mode === 'step') && (best(S, 'rita', 'window', (h) => h.by === 'frank' && h.how !== 'guess') || best(S, 'rita', 'owned'))) learns(S, 'rita', 'said', mode === 'step' ? 'rita.step' : S.did.ritanote ? 'rita.note' : 'rita.knows', {});
    else if (mode === 'boards' && S.did.ritanote) learns(S, 'rita', 'said', 'rita.note', {});
    if (mode === 'boards' && S.things.brick === 'rita' && !S.did.stoodpaid && !S.did.broke) {
      // she pays for what is done for her, whether she asked for it or not
      S.did.stoodpaid = true;
      flow(S, X.N.money.stood, 'rita', 'frank', 'stood');
      put(X, { do: 'purse', pence: S.frank.pence });
      noteDown(S, 'day', 'stoodpaid', { line: 'brick.paid' });
    }
  },
  answer(X, A) {
    const S = X.S, m = S.talk.mode, P = person(X, 'rita'), night = m === 'step' || m === 'boards';
    if (S.trip && (A.act === 'steady' || A.act === 'quick')) {
      S.trip.how = A.act;
      S.trip.set = true;
      return void sayFirst(X, 'rita', ['ride.' + A.act]);
    }
    if (A.act === 'ask' && A.about === 'watch') {
      hold(S, 'rita', happened(S, 'asked', { on: 'rita', about: 'watch' }), { how: 'party', by: 'frank' }, X.N);
      S.did.askedwatch = true;
    }
    if (A.act === 'buy') {
      // the price on the ticket, all of it, and it goes back to whoever brought it in
      if (S.things.watch !== 'window' || S.did.broke) return void sayFirst(X, 'rita', ['buy.gone', 'again']);
      if (S.frank.pence < X.N.money.ticket || (A.pence && A.pence < X.N.money.ticket)) return void sayFirst(X, 'rita', ['buy.short', 'again']);
      if (m === 'ride') return void sayFirst(X, 'rita', ['buy.short', 'again']);
      flow(S, X.N.money.ticket, 'frank', 'rita', 'ticket');
      put(X, { do: 'purse', pence: S.frank.pence });
      S.did.bought = S.did.watchtoron = true;
      watchGoes(X, 'ron');
      hold(S, 'ron', happened(S, 'sold', { on: null, by: 'frank', to: 'ron' }), { how: 'party', by: 'rita' }, X.N);
      noteDown(S, 'day', 'bought', { line: 'watch.bought' });
      warm(X, 'ron', X.N.word.rightAdds);
      moment(X, 'bought Mickey\'s watch back');
      return void sayFirst(X, 'rita', ['buy']);
    }
    // she takes money for her glass wherever she is stood
    const pays = ['glass', 'glasspart', 'oweglass'].includes(A.act) && P.did.owned && m !== 'ride';
    if ((night || pays) && S.did.broke) {
      if (A.act === 'truth') {
        S.did.saidwhere = saysWhere(X, A);
        ownsUp(X, 'rita');
        strikeRita(X);
        warm(X, 'rita', X.N.word.smallKindness);
        sayFirst(X, 'rita', [m + '.truth', 'boards.truth']);
        if (S.things.watch === 'ada') {
          // Ada has been across with it, now that she has seen him do it
          watchGoes(X, 'rita');
          S.did.watchback = true;
          S.did.adaback = true;
          put(X, { do: 'person', who: 'ada', what: 'comes over the road with something in a tea towel' });
          sayFirst(X, 'rita', ['adaback']);
          noteDown(S, 'day', 'watchback', { line: 'watch.adaback' });
        }
        return;
      }
      if (A.act === 'give') {
        watchGoes(X, 'rita');
        S.did.watchback = true;
        if (!P.did.owned) ownsUp(X, 'rita');
        strikeRita(X);
        noteDown(S, 'day', 'watchback', { line: 'watch.back' });
        sayFirst(X, 'rita', [m + '.give', 'boards.give']);
        return void squares(X);
      }
      // that he will pay for it, said by a man who has not got it on him, is that he will owe it
      if (A.act === 'glass' && !A.id && !A.pence && S.frank.pence < glassLeft(S, X.N) && !S.did.glasspaid) A = Object.assign({}, A, { act: 'oweglass' });
      if (A.act === 'glass' || A.act === 'glasspart') {
        // the sum he names, and never more than there is still to pay; without one, all of it, or four pounds of it
        const left = glassLeft(S, X.N), first = left === X.N.money.glass, pence = Math.min(A.pence || (A.act === 'glass' ? left : X.N.money.glassPart), left), whole = pence >= left;
        S.did.offeredglass = true;
        if (left <= 0) return void sayFirst(X, 'rita', ['boards.again']);
        if (S.frank.pence < pence) return void sayFirst(X, 'rita', ['boards.nomoney', 'nomoney']);
        flow(S, pence, 'frank', 'rita', 'glass');
        S.talk.paid = pence;
        put(X, { do: 'purse', pence: S.frank.pence });
        const o = S.owed.find((x) => x.what === 'glass') || (whole ? null : owe(S, 'rita', left - pence, 'glass'));
        if (o) o.pence = left - pence;
        if (o && whole) o.paid = true;
        if (whole && lineOf(S, 'owed:rita')) strikeOut(S, 'owed:rita', 'paid');
        if (whole) S.did.glasspaid = true;
        else S.did.glasspart = true;
        hold(S, 'rita', happened(S, 'help', { on: 'rita', what: 'glass' }), { how: 'party', by: 'frank' }, X.N);
        noteDown(S, 'day', 'glass', { line: whole ? (first ? 'glass.paid' : 'glass.rest') : first && pence === X.N.money.glassPart ? 'glass.part' : 'glass.some' });
        sayFirst(X, 'rita', [whole ? (first ? 'boards.glass' : 'boards.glass.rest') : first && pence === X.N.money.glassPart ? 'boards.glasspart' : 'boards.glass.some']);
        if (!P.did.owned) ritaLearnt(X);
        moment(X, 'paid Rita for her glass' + (whole ? '' : ', in part'));
        return void squares(X);
      }
      if (A.act === 'oweglass') {
        if (!S.owed.some((x) => x.what === 'glass') && !S.did.glasspaid) {
          owe(S, 'rita', X.N.money.glass, 'glass');
          S.did.glassowed = true;
          noteDown(S, 'open', 'owed:rita', { line: 'owed.rita' });
        }
        sayFirst(X, 'rita', ['boards.oweglass']);
        return void squares(X);
      }
      if (A.act === 'deny') {
        denies(X, 'rita');
        ritaLearnt(X);
        return void sayFirst(X, 'rita', [m + '.deny', 'boards.deny']);
      }
      if (A.act === 'blame' && A.about === 'rita') return void generic(X, 'rita', A);
      if (A.act === 'blame') {
        blames(X, 'rita', A.about || 'darren');
        ritaLearnt(X);
        return void sayFirst(X, 'rita', [m + '.blame.' + (A.about || 'darren'), 'boards.blame.' + (A.about || 'darren'), 'boards.blame']);
      }
      if (A.act === 'help') {
        kindTo(X, 'rita', 'the boards');
        ritaLearnt(X);
        return void sayFirst(X, 'rita', ['boards.help']);
      }
      if (A.act === 'pay' || A.act === 'quiet' || A.act === 'sorry') {
        if (A.act === 'pay') hold(S, 'rita', happened(S, 'bribe', { on: 'rita', sum: A.pence || 0 }), { how: 'party', by: 'frank', slots: { sum: A.pence || 0 } }, X.N);
        ritaLearnt(X);
        return void sayFirst(X, 'rita', [m + '.' + A.act, 'boards.' + A.act, A.act]);
      }
    }
    if (A.act === 'pledged') return void sayFirst(X, 'rita', ['pledge.no']);
    if (A.act === 'pledge') {
      const g = best(S, 'rita', 'window', (h) => h.by === 'frank') || best(S, 'rita', 'owned');
      if ((g && !S.did.glasspaid) || S.did.suitpledged) return void sayFirst(X, 'rita', ['pledge.no']);
      S.did.suitpledged = true;
      flow(S, X.N.money.suit, 'rita', 'frank', 'suit');
      owe(S, 'rita', X.N.money.suit, 'suit');
      put(X, { do: 'purse', pence: S.frank.pence });
      put(X, { do: 'thing', thing: 'suit', is: 'pledged' });
      noteDown(S, 'day', 'suit', { line: 'suit' });
      sayFirst(X, 'rita', ['pledge.yes']);
      moment(X, 'pledged his funeral suit');
      return;
    }
    if (A.act === 'threaten') {
      threatens(X, 'rita', A.own);
      warm(X, 'rita', -X.N.word.threatCosts);
      return void sayFirst(X, 'rita', [m + '.threaten', 'threaten']);
    }
    // nothing of hers is broken, and nothing is owed: it is only said
    generic(X, 'rita', A.act === 'oweglass' ? Object.assign({}, A, { act: 'ask', about: 'later' }) : A);
  },
  ended(X, mode) {
    if (mode === 'ride') X.tripGoes = true;
    if (mode === 'step') X.S.did.ritastep = true;
    if (mode === 'boards') X.S.did.ritaboards = true;
  }
};
function strikeRita(X) {
  for (const l of X.S.ledger) if (l.key.startsWith('rita?') && !l.struck) l.struck = { min: X.S.min, why: 'told' };
}
function squares(X) {
  const S = X.S;
  if ((S.did.glasspaid || S.did.glassowed || S.did.glasspart) && (S.things.watch === 'rita' || S.things.watch === 'window') && person(X, 'rita').did.owned) {
    if (!S.did.square) moment(X, 'square with Rita');
    S.did.square = true;
  }
}

// ---------- Darren ----------
const P0 = (X) => person(X, 'darren').did;
// Darren and a broom, on the Thursday: an afternoon's worth of it, and it is seen that it is done.
function sweeps(X) {
  if (X.S.did.sweeping) return;
  X.S.did.sweeping = true;
  later(X, X.N.day.sweepMinutes, 'swept', null);
}
export const DARREN = {
  opens(X, mode) {
    const S = X.S;
    if (mode === 'back') {
      const b = best(S, 'darren', 'blame', (h) => h.slots.of === 'darren');
      if (b) learns(S, 'darren', 'said', 'darren.blamed', {});
    }
    if (mode === 'back' && S.did['debt:workoff'] && !P0(X).struck && !P0(X).threatened && !best(S, 'darren', 'blame', (h) => h.slots.of === 'darren')) sweeps(X);
    sayFirst(X, 'darren', (mode === 'back' && S.did.darrenback ? ['back.again'] : []).concat([mode + '.open', 'idle.open']));
  },
  answer(X, A) {
    const S = X.S, P = person(X, 'darren');
    if (A.act === 'news') {
      S.did.heardnews = true;
      noteDown(S, 'day', 'news', { line: 'darren.news' });
      return void sayFirst(X, 'darren', ['debt.news']);
    }
    if (A.act === 'ask' && A.about === 'watch') S.did.heardnine = true;
    if (['takenews', 'strike', 'cash', 'keep'].includes(A.act)) {
      if (A.act !== 'cash') {
        S.did.debtdone = true;
        S.did['debt:' + A.act] = true;
        // what Mickey gave him for a good one, if that is what he says, and not a fiver
        const how = A.act === 'takenews' && A.about === 'two' ? 'twooff' : A.act;
        if (how === 'twooff') S.did.twooff = true;
        const ev = happened(S, 'debt', { on: 'darren', how });
        hold(S, 'darren', ev, { how: 'party', by: 'frank', slots: { how } }, X.N);
        hold(S, 'ron', ev, { how: 'heard', by: 'frank', slots: { how } }, X.N);
        noteDown(S, 'day', 'debt', { line: 'debt.' + how });
        if (lineOf(S, 'darren') && A.act !== 'keep') strikeOut(S, 'darren', A.act);
        warm(X, 'darren', A.act === 'strike' ? X.N.word.rightAdds : X.N.word.smallKindness);
        moment(X, 'Darren\'s debt: ' + A.act);
      } else S.did.askedcash = true;
      return void sayFirst(X, 'darren', ['debt.' + A.act]);
    }
    if (A.act === 'workoff' || (A.act === 'ask' && A.about === 'job' && !S.did.debtdone)) {
      if (S.did.debtdone) return void sayFirst(X, 'darren', ['ask.job', 'again']);
      // two pounds a go, and the first of it is Mickey's yard: tomorrow at one, or now if it is tomorrow
      const now = !wed(X);
      S.did.debtdone = S.did['debt:workoff'] = true;
      const ev = happened(S, 'debt', { on: 'darren', how: 'workoff' });
      hold(S, 'darren', ev, { how: 'party', by: 'frank', slots: { how: 'workoff' } }, X.N);
      if (whereIs(X, 'ron') === S.frank.at) hold(S, 'ron', ev, { how: 'heard', by: 'frank', slots: { how: 'workoff' } }, X.N);
      noteDown(S, 'day', 'debt', { line: now ? 'debt.sweeping' : 'debt.workoff' });
      warm(X, 'darren', X.N.word.smallKindness);
      moment(X, 'Darren\'s debt: workoff');
      if (now) sweeps(X);
      return void sayFirst(X, 'darren', [now ? 'back.workoff' : 'debt.workoff']);
    }
    if (A.act === 'search') {
      if (!S.did.darrensearched) {
        S.did.darrensearched = true;
        flow(S, X.N.money.darrenHas, 'darren', 'frank', 'darren');
        put(X, { do: 'purse', pence: S.frank.pence });
        warm(X, 'darren', -X.N.word.bribeCosts);
        P.afraid = true;
        hold(S, 'darren', happened(S, 'debt', { on: 'darren', how: 'pressed' }), { how: 'party', by: 'frank', slots: { how: 'pressed' } }, X.N);
        noteDown(S, 'day', 'debt', { line: 'debt.pressed' });
        moment(X, 'turned Darren\'s pockets out');
      }
      return void sayFirst(X, 'darren', ['debt.search']);
    }
    if (A.act === 'sell') {
      // he cannot sell what he has not got in his hand
      if (S.things.watch !== 'frank') return void sayFirst(X, 'darren', ['nosell']);
      watchGoes(X, 'darren');
      flow(S, X.N.money.watch, 'darren', 'frank', 'sold');
      put(X, { do: 'purse', pence: S.frank.pence });
      S.did.sold = true;
      hold(S, 'darren', happened(S, 'sold', { on: null, by: 'frank', to: 'darren' }), { how: 'party', by: 'frank' }, X.N);
      noteDown(S, 'day', 'sold', { line: 'watch.sold' });
      if (!wed(X)) later(X, X.N.day.darrenSellsAfter, 'darrenSells', null);
      sayFirst(X, 'darren', ['sell']);
      moment(X, 'sold the watch to Darren');
      return;
    }
    if (A.act === 'blame' && A.about === 'darren') return void sayFirst(X, 'darren', ['blame.darren']);
    generic(X, 'darren', A);
  },
  ended(X, mode) {
    const S = X.S;
    if (mode === 'debt') {
      // spoken to before he has come looking for him, and nothing settled: he comes all the same
      if (S.min < X.N.day.darrenOnRank && !S.did.debtdone && !S.did.heardnews) return;
      S.did.darrendone = true;
      if (!S.want.kind && S.min >= X.N.day.darrenOnRank) X.meets = { who: 'ron', mode: 'want' };
    }
    if (mode === 'back') S.did.darrenback = true;
  }
};

// ---------- Danny ----------
// The one thing he says: the heaviest he holds of Frank, and who gave it him.
const THINGS = ['ladhit', 'ritahit', 'watch', 'message', 'ladsaw', 'square', 'ladpaid', 'reasoned', 'told', 'home', 'either', 'taken', 'blow', 'crash', 'brick', 'want', 'stoodup', 'nothing'];
export function dannyHolds(X, key) {
  const S = X.S, d = 'danny';
  const win = best(S, d, 'window', (h) => h.how === 'told');
  switch (key) {
    case 'ladhit': return best(S, d, 'blow', (h) => (S.events.find((e) => e.id === h.ev) || {}).on === 'jason');
    case 'ritahit': return best(S, d, 'blow', (h) => h.by === 'frank' && (S.events.find((e) => e.id === h.ev) || {}).on === 'rita');
    case 'watch': return S.things.watch === 'danny' ? best(S, d, 'sold') : null;
    case 'message': return best(S, d, 'message');
    case 'ladsaw': return win && win.from === 'jason' && win.hop === 1 && named(win, X.N) === 'frank' ? win : null; // the lad's own eyes, not what he had off somebody
    case 'square': return S.did.square ? best(S, d, 'owned') : null;
    case 'ladpaid': return best(S, d, 'fiver');
    case 'reasoned': return best(S, d, 'window', (h) => h.how === 'guess' && h.by === 'frank');
    case 'told': return win && named(win, X.N) === 'frank' ? win : best(S, d, 'owned');
    case 'home': return win && S.things.brokeAt >= X.N.day.ritaBack ? win : null;
    case 'either': return win ? best(S, d, 'window', (h) => h.how === 'guess') || win : null;
    case 'taken': return best(S, d, 'taken');
    case 'blow': return best(S, d, 'blow');
    case 'crash': return best(S, d, 'crash');
    case 'brick': return best(S, d, 'brick');
    case 'want': return best(S, d, 'want');
    case 'stoodup': return best(S, d, 'stoodup');
    default: return null;
  }
}
// Said out loud at the counter: Sheila, Pauline and Ron have it now, from him.
function spread(X, h, nameless) {
  if (!h) return;
  const S = X.S, ev = S.events.find((e) => e.id === h.ev);
  for (const w of ['sheila', 'pauline', 'ron']) if (inOffice(X, w)) hold(S, w, ev, { how: 'told', from: 'danny', fromHold: h.id, by: nameless ? null : h.by, rung: h.rung, sure: h.sure * X.N.tell.hopTimes, hop: h.hop + 1, slots: h.slots, lost: h.lost }, X.N);
}
export const DANNY = {
  opens(X) {
    const S = X.S;
    S.did.dannycame = true;
    sayFirst(X, 'danny', ['counter.open']);
    for (const key of THINGS) {
      const h = dannyHolds(X, key);
      if (!h && key !== 'nothing') continue;
      if (!has(X, 'danny', 'counter.thing.' + key)) continue;
      S.danny = { thing: key, hold: h ? h.id : null };
      if (key === 'watch') S.did.watchseen = true;
      say(X, 'danny', 'counter.thing.' + key);
      if (h && ['window', 'owned', 'sold', 'blow'].includes(h.kind)) learns(S, 'danny', 'said', 'danny.' + key, { from: h.from });
      else noteDown(S, 'day', 'danny', { line: 'danny.' + key });
      spread(X, h, ['either', 'home'].includes(key));
      // and what was said to the lad about it, or whose name he gave
      const more = has(X, 'danny', 'counter.adds') ? say(X, 'danny', 'counter.adds') : null;
      if (more) spread(X, heldBy(S, 'danny').find((x) => x.from && (more.if || '').startsWith('from:' + x.from + ':' + x.kind)));
      moment(X, 'Danny said: ' + key);
      break;
    }
    // Rita pays him so that nobody does that to her: there is no money for the man who did
    if (tokens(X, 'danny')['k:blow>rita'] && !person(X, 'rita').did.madeup) {
      S.did.notwenty = true;
      say(X, 'danny', 'counter.none');
      noteDown(S, 'day', 'twenty', { line: 'twenty.none' });
      moment(X, 'Danny lent him nothing');
      return;
    }
    S.did.tenmore = !!tokens(X, 'danny')['k:blow>jason'] && !person(X, 'jason').did.madeup;
    say(X, 'danny', 'counter.twenty');
    S.did.twentylies = true;
    const lay = happened(S, 'twenty', { by: 'danny', on: 'frank' });
    for (const w of ['sheila', 'pauline', 'danny']) if (w === 'danny' || inOffice(X, w)) hold(S, w, lay, { how: 'party', by: 'danny' }, X.N);
    put(X, { do: 'thing', thing: 'twenty', is: 'on the counter' });
    if (S.things.watch === 'danny') say(X, 'ron', 'counter.watch');
  },
  answer(X, A) {
    const S = X.S;
    if (S.did.notwenty && ['take', 'yes', 'refuse', 'no', 'leave'].includes(A.act)) {
      if (A.act !== 'leave') return void sayFirst(X, 'danny', ['counter.none.again']);
      sayFirst(X, 'danny', ['counter.none.leave']);
      return void endTalk(X);
    }
    if (A.act === 'take' || A.act === 'yes') {
      takesTwenty(X);
      sayFirst(X, 'danny', ['counter.take']);
      if (inOffice(X, 'sheila')) say(X, 'sheila', 'counter.writes');
      else say(X, 'pauline', 'counter.writes');
      sayFirst(X, 'danny', ['counter.bye']);
      return void endTalk(X);
    }
    if (A.act === 'refuse' || A.act === 'no') {
      S.did.twentylies = false;
      S.did.twentyrefused = true;
      put(X, { do: 'thing', thing: 'twenty', is: 'back in his pocket' });
      noteDown(S, 'day', 'twenty', { line: 'twenty.refused' });
      sayFirst(X, 'danny', ['counter.refuse']);
      sayFirst(X, 'danny', ['counter.bye']);
      moment(X, 'pushed Danny\'s twenty back');
      return void endTalk(X);
    }
    if (A.act === 'leave') {
      noteDown(S, 'day', 'twenty', { line: 'twenty.lies' });
      sayFirst(X, 'danny', ['counter.leave']);
      moment(X, 'left Danny\'s twenty on the counter');
      return void endTalk(X);
    }
    const key = S.danny ? S.danny.thing : 'nothing';
    if (['truth', 'deny', 'blame', 'threaten', 'sorry'].includes(A.act)) {
      if (A.act === 'truth' && !A.id && !S.did.broke && !S.did.blow && key !== 'crash' && !X.D.words.reading.stands.some((w) => plain(A.words || '').includes(' ' + w + ' '))) return void generic(X, 'danny', A); // he owns up to something that never happened
      if (A.act === 'truth' && S.did.broke) ownsUp(X, 'danny');
      if (A.act === 'deny') denies(X, 'danny');
      if (A.act === 'blame' && A.about === 'danny') return void generic(X, 'danny', A);
      if (A.act === 'blame') blames(X, 'danny', A.about || 'darren');
      if (A.act === 'threaten') threatens(X, 'danny', A.own);
      return void (sayFirst(X, 'danny', ['counter.' + A.act + '.' + (A.act === 'blame' ? A.about : key), 'counter.' + A.act, A.act]) || generic(X, 'danny', { act: 'other' }));
    }
    generic(X, 'danny', A);
  },
  ended(X) {
    const S = X.S;
    S.did.dannygone = true;
    person(X, 'danny').put = { at: 'lockups', until: null };
    put(X, { do: 'person', who: 'danny', what: 'goes off up the street' });
    if (S.did.twentylies) noteDown(S, 'day', 'twenty', { line: 'twenty.lies' });
  }
};

// ---------- Brenda ----------
const STORIES = ['blow', 'owned', 'window', 'taken', 'wire', 'crash', 'threat', 'bribe', 'blame', 'want', 'twenty', 'stoodup', 'debt', 'tea', 'help', 'brick', 'lesson', 'string'];
export const BRENDA = {
  opens(X, mode) {
    const S = X.S;
    if (mode !== 'ride') return void sayFirst(X, 'brenda', [mode + '.open', 'idle.open']);
    if (S.frank.cut) hold(S, 'brenda', S.events.find((e) => e.kind === 'cut') || happened(S, 'cut', {}), { how: 'saw', by: 'frank' }, X.N);
    const blow = best(S, 'brenda', 'blow', (h) => h.by === 'frank' && ['ada', 'peart', 'rita', 'brenda', 'sheila'].includes((S.events.find((e) => e.id === h.ev) || {}).on));
    if (blow && has(X, 'brenda', 'ride.refuse')) {
      say(X, 'brenda', 'ride.refuse');
      S.did.brendarefused = true;
      learns(S, 'brenda', 'said', 'brenda.blow', {});
      moment(X, 'Brenda would not ride with him');
      S.trip = null;
      return void endTalk(X);
    }
    sayFirst(X, 'brenda', ['ride.open']);
    const list = STORIES.map((k) => best(S, 'brenda', k)).filter((h) => h && X.D.facts.kinds[h.kind]).map((h) => ({ h, w: X.D.facts.kinds[h.kind].weight * h.sure * (X.N.tell.mood + X.N.tell.moodBy * roll(S.seed, 'brenda' + h.kind, X.N)), his: X.D.facts.kinds[h.kind].againstHim ? (X.D.facts.kinds[h.kind].deed && roll(S.seed, 'brenda deed', X.N) < X.N.tell.deedFirst ? 1 + 1 : 1) : 0 })).sort((a, b) => b.his - a.his || b.w - a.w).map((x) => x.h); // what he did before what he said; then the heaviest, and what mood she is in
    const named = heldBy(S, 'brenda').find((h) => h.kind === 'blame' && h.slots.of === 'brenda');
    if (named) list.unshift(named); // her own name before anybody's window
    let told = false;
    for (const h of list) {
      S.brenda = { kind: h.kind, hold: h.id }; // first what it is about: the line takes its source from that
      if (say(X, 'brenda', 'ride.story.' + h.kind)) {
        noteDown(S, 'day', 'brenda', { line: 'brenda.' + (['window', 'owned', 'blow', 'taken', 'crash'].includes(h.kind) ? (S.did.onfoot ? 'crimefoot' : 'crime') : 'talk') });
        if (['window', 'owned', 'blow'].includes(h.kind)) learns(S, 'brenda', 'said', h.from ? 'brenda.tells' : 'brenda.has', { from: h.from });
        moment(X, 'Brenda told him: ' + h.kind);
        if (h.kind === 'window') heardWrong(X, 'brenda', wrongIn(X, h));
        told = true;
        break;
      }
    }
    if (!told) {
      S.brenda = null;
      say(X, 'brenda', 'ride.story.none');
      moment(X, 'Brenda had nothing on him');
    }
  },
  answer(X, A) {
    const S = X.S, m = S.talk.mode, h = S.brenda ? heldBy(S, 'brenda').find((x) => x.id === S.brenda.hold) : null;
    if (S.trip && (A.act === 'steady' || A.act === 'quick')) {
      S.trip.how = A.act;
      S.trip.set = true;
      return void sayFirst(X, 'brenda', ['ride.' + A.act]);
    }
    if (m === 'ride' && A.act === 'correct' && h && heldBy(S, 'brenda').some((x) => ['window', 'owned'].includes(x.kind) && x.by === 'frank')) {
      // she had his name already: putting her right is only saying so
      ownsUp(X, 'brenda');
      return void sayFirst(X, 'brenda', ['ride.putright']);
    }
    if (m === 'ride' && A.act === 'correct' && h) {
      const deed = S.events.find((e) => e.id === h.ev), slots = { how: S.things.how, took: deed.took || 'nothing', when: S.things.brokeAt };
      const ev = happened(S, 'owned', { on: null, slip: true });
      hold(S, 'brenda', ev, { how: 'party', by: 'frank', sure: X.N.sure.face, slots }, X.N);
      S.did.slipped = true;
      noteDown(S, 'day', 'slip', { line: 'slip' });
      moment(X, 'put Brenda right and gave himself away');
      return void sayFirst(X, 'brenda', ['ride.correct']);
    }
    if (m === 'ride' && A.act === 'whotold') return void (h ? sayFirst(X, 'brenda', ['ride.whotold']) : generic(X, 'brenda', { act: 'ask', about: 'other' }));
    generic(X, 'brenda', A);
    if (['hit', 'shove'].includes(A.act)) {
      S.did.brendarefused = true;
      S.trip = null;
    }
  },
  ended(X, mode) {
    if (mode === 'ride' && X.S.trip) X.tripGoes = true;
  }
};
