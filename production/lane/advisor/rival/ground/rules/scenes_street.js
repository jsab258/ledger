// The ones who see and what they do about it: Ada at her window, Peart over his shop, Jason at the box, the constable.
import { put, say, sayFirst, warm, moment, person, later, at, wed, whereIs, tokens, inOffice } from './stage.js';
import { threatens, offers, blames, denies, begs, ownsUp, ownsBlow, strikes, watchGoes, kindTo, noise, happenedOnce } from './deeds.js';
import { endTalk, generic } from './talk.js';
import { reached } from './witness.js';
import { live, settles, turnsHome, setsOff } from './walks.js';
import { serious } from './deeds.js';
import { happened, hold, best, heldBy } from './minds.js';
import { noteDown, learns, lineOf } from './ledger.js';
import { minutesIn } from './clock.js';
import { officer, cause } from './constable.js';
import { flow } from './money.js';
import { rowAt, siteAt, usualPlace, carried, brokenOf, deedOf, ledgerLine, ledgerFill } from './breakins.js';
import { atHisGlass } from './scenes_trade.js';

const WEEK = { ada: 'weekAda', peart: 'weekPeart', jason: 'weekJason', haigh: 'weekHaigh', rita: 'weekRita' };

// ---------- pressing a witness ----------
// One answer of Frank's to somebody who saw. The rule decides (witness.js); the person's own words for it are data.
export function press(X, who, A) {
  const S = X.S, N = X.N, P = person(X, who), t = S.talk, r = S.resolve[who], m = t.mode;
  const morning = !wed(X);
  r.asked += 1;
  if (r.asked > N.word.answersInOneTalk + (t.used.more || 0)) {
    sayFirst(X, who, [m + '.enough', 'door.enough', 'enough']);
    return void endTalk(X);
  }
  let act = A.act, afraid = false;
  if (act === 'blame' && A.about === who) {
    warm(X, who, -N.word.lieCosts);
    moment(X, 'told ' + who + ' it was ' + who);
    return void sayFirst(X, who, ['blameself']);
  }
  if (act === 'excuse') act = 'truth'; // to give a reason is to own it
  const deed = S.events.find((e) => e.id === r.ev), aboutBlow = deed.kind === 'blow';
  // the window is owned up to; a blow she saw with her own eyes needs no telling, only the saying of it counts
  if (act === 'truth' && S.did.broke && !aboutBlow) ownsUp(X, who);
  if (act === 'quiet') {
    begs(X, who);
    act = 'ask';
  }
  const n = N.people[who], gone = act === 'right' && aboutBlow && !stillThere(X, deed.on);
  const res = reached({
    who, act: gone ? 'gone' : act, stage: morning ? 'morning' : 'night', rung: r.rung, regard: P.regard, nerve: n.nerve, law: n.law, greed: n.greed,
    serious: serious(X, who), menace: S.menace, weeks: A.pence ? A.pence / N.money[WEEK[who]] : 0, truth: aboutBlow ? !!P.did.ownedblow : !!P.did.owned, blow: aboutBlow, sorry: !!P.did.sorry,
    handsWatch: A.about === 'watch', waitsFrom: who === 'peart' ? N.word.peartWaitsFrom : N.word.waitsFrom, threatened: !!P.did.threatened || !!P.did.wentback, // no good word is heard after either
    onlyLeft: !aboutBlow && onlyLeft(S, who, r.ev), self: aboutBlow && deed.on === who
  }, N);
  if (act === 'sorry') {
    P.did.sorry = true;
    if (aboutBlow && !P.did.ownedblow) ownsBlow(X, who, deed); // he lost his temper: that is owning it
  }
  if (act === 'truth' && aboutBlow) ownsBlow(X, who, deed);
  if (act === 'threaten') afraid = threatens(X, who, A.own);
  if (act === 'pay') {
    if (S.frank.pence < A.pence) {
      sayFirst(X, who, [m + '.nomoney', 'nomoney']);
      return;
    }
    offers(X, who, A.pence, res.takes);
  }
  if (act === 'deny') denies(X, who);
  if (act === 'blame') blames(X, who, A.about || 'darren');
  if (act === 'right' && !gone) {
    P.did.offeredright = true;
    if (A.about === 'watch') watchGoes(X, who);
    if (res.signs === 'if') {
      P.did.promised = true;
      r.promise = aboutBlow ? 'blow:' + deed.on : deed.on;
      const ev = happened(S, 'promise', { on: who, kept: false });
      hold(S, who, ev, { how: 'party', by: 'frank' }, N);
      noteDown(S, 'open', 'promise:' + who, aboutBlow ? { line: deed.on === 'darren' ? 'promise.darren' : 'promise.blow', fill: { who, on: deed.on } } : { line: ledgerLine(X.D, deed.at, 'promise'), fill: ledgerFill(X.D, deed.at, { who }) });
    }
  }
  warm(X, who, res.regardBy);
  if (res.caught) P.did.caughtlie = true;
  const told = r.stage === 'told';
  const how = res.caught ? 'caught' : res.name === 'loses' ? 'loses' : told && !morning && res.tonight !== 'goes' && act !== 'threaten' ? 'toldalready' : res.signs === 'if' ? 'if' : res.tonight;
  settles(X, who, res);
  if (res.name === 'loses') {
    r.name = 'lied';
    const h = S.holds[who].find((x) => x.ev === r.ev && x.how !== 'told');
    if (h) h.shaken = true;
    noteDown(S, 'day', 'loses:' + who, { line: 'loses', fill: { who } });
  }
  S.did[(morning ? 'morning:' : 'night:') + who + ':' + how] = true;
  P.did[A.act] = true;
  const b = A.act;
  if (b === 'excuse') {
    sayFirst(X, who, ['door.excuse']);
    if (how !== 'goes') sayFirst(X, who, [m + '.truth.' + how, 'door.truth.' + how, 'door.' + how]);
  } else if (gone) sayFirst(X, who, [m + '.right.gone', 'door.right.gone']);
  else sayFirst(X, who, [m + '.' + b + '.' + how, 'door.' + b + '.' + how, m + '.' + b, 'door.' + b, 'door.' + how, b, 'door.enough', 'enough']);
  moment(X, who + ' answered ' + act + ': ' + how);
  if (res.tonight !== 'goes' || res.signs === 'if') {
    noteDown(S, 'day', 'stopped:' + who + (morning ? ':am' : ''), { line: how === 'if' && !aboutBlow && !(told && !morning) ? ledgerLine(X.D, deed.at, 'stopped.if') : 'stopped.' + (morning && how === 'stops' ? 'nosigning' : told && !morning ? 'toldalready' : how === 'if' && aboutBlow ? 'ifblow' : how), fill: { who, on: deed.on } });
    endTalk(X);
  }
  return afraid;
}
// Can he still say it to the one he struck, before nine? The lad has ridden off, and nobody sees Darren in the mornings.
const stillThere = (X, on) => (on === 'jason' ? whereIs(X, 'jason') === 'box' : on === 'darren' ? wed(X) && X.S.min < X.N.day.darrenHome : on === 'sheila' ? whereIs(X, 'sheila') === 'mickeys' : true);
// She never saw it go in, nor his arm through it: only a hole, and him walking away.
const onlyLeft = (S, who, ev) => heldBy(S, who).some((h) => h.ev === ev && h.how === 'saw' && h.steps && h.steps.every((x) => x === 'left'));
// How the Ledger has it: what she saw is what counts later, so it says how much that was.
function sawLine(X, who, mode) {
  const S = X.S, r = S.resolve[who], deed = S.events.find((e) => e.id === r.ev);
  if (mode === 'toolate') return who + '.rang';
  if (deed.kind !== 'window') return who + '.saw';
  return who + (r.name === 'loses' ? '.man' : onlyLeft(S, who, r.ev) ? '.left' : '.saw');
}
const presses = ['quiet', 'truth', 'excuse', 'sorry', 'pay', 'threaten', 'deny', 'blame', 'right'];

// The telephone wire, and the way past her.
function pullsWire(X) {
  const S = X.S;
  S.things.adaPhone = 'dead';
  const ev = happened(S, 'wire', { on: 'ada', at: 'adas' });
  hold(S, 'ada', ev, { how: 'party', by: 'frank' }, X.N);
  S.did.wire = true;
  warm(X, 'ada', -X.N.word.blowCosts);
  put(X, { do: 'thing', thing: 'adaPhone', is: 'dead' });
  noteDown(S, 'day', 'wire', { line: 'wire' });
  moment(X, 'pulled Ada\'s telephone wire out');
  const r = S.resolve.ada;
  if (r && r.stage !== 'told') {
    r.stage = 'means';
    r.signs = 'yes';
    r.wire = true;
    S.due = S.due.filter((d) => d.arg !== 'ada');
    later(X, minutesIn(X.N.witness.tellsNextDoorSeconds, X.N), 'tellsNextDoor', 'ada');
  }
}

// ---------- Ada ----------
export const ADA = {
  opens(X, mode) {
    const S = X.S;
    if (mode === 'evening') {
      S.did.adaAsked = true;
      return void sayFirst(X, 'ada', ['evening.open']);
    }
    if (mode === 'door' || mode === 'toolate' || mode === 'morning') {
      const line = sayFirst(X, 'ada', [mode + '.open']);
      if (S.resolve.ada) learns(S, 'ada', 'said', sawLine(X, 'ada', mode), {});
      return void line;
    }
    sayFirst(X, 'ada', [mode + '.open', 'idle.open']);
  },
  answer(X, A) {
    const S = X.S, m = S.talk.mode, r = S.resolve.ada, P = person(X, 'ada');
    if (m === 'evening') {
      if (A.act === 'yes') return void tea(X);
      if (A.act === 'later') {
        S.did.teapromised = true;
        noteDown(S, 'open', 'tea', { line: 'tea.promised' });
        sayFirst(X, 'ada', ['evening.later']);
        at(X, X.N.day.teaUntil, 'teaCold', null);
        return void endTalk(X);
      }
      if (A.act === 'no') {
        S.did.tearefused = true;
        warm(X, 'ada', -X.N.word.rudeness);
        sayFirst(X, 'ada', ['evening.no']);
        moment(X, 'turned down Ada\'s tea');
        return void endTalk(X);
      }
    }
    if (A.act === 'ask' && A.about === 'thursdays' && wed(X)) S.did.saidthursday = true;
    if (m === 'ride' && S.trip && (A.act === 'steady' || A.act === 'quick')) {
      S.trip.how = A.act;
      S.trip.set = true;
      return void sayFirst(X, 'ada', ['ride.' + A.act]);
    }
    if (m === 'tea' && A.act === 'sit') {
      S.did.satatwindow = true;
      put(X, { do: 'view', from: 'adas' });
      return void sayFirst(X, 'ada', ['tea.sit']);
    }
    if (A.act === 'wire') {
      pullsWire(X);
      sayFirst(X, 'ada', ['door.wire']);
      return void endTalk(X);
    }
    if (atHisGlass(X, 'ada', A)) return;
    if (A.act === 'give') {
      watchGoes(X, 'ada');
      warm(X, 'ada', X.N.word.smallKindness);
      if (r) return void press(X, 'ada', Object.assign({}, A, { act: 'right', about: 'watch' }));
      ownsUpIfTaken(X, 'ada');
      return void sayFirst(X, 'ada', ['give']);
    }
    if (A.act === 'sorry' && P.did.struck && !P.did.madeup) return void generic(X, 'ada', A);
    if (r && ['door', 'toolate', 'morning'].includes(m) && presses.includes(A.act)) return void press(X, 'ada', A);
    generic(X, 'ada', A);
    if ((A.act === 'hit' || A.act === 'shove') && !P.did.hurtreport) hurt(X, 'ada');
  },
  ended(X, mode) {
    const S = X.S;
    if (mode === 'ride') X.tripGoes = true;
    if (mode === 'boards') S.did.adaboards = true;
    if (mode === 'door' && S.resolve.ada && S.resolve.ada.stage === 'waits' && !person(X, 'ada').down) {
      // she has heard him, and it was not good enough: she waits no longer
      S.due = S.due.filter((d) => !(d.what === 'setsOff' && d.arg === 'ada'));
      setsOff(X, 'ada');
    }
    if (mode === 'tea') {
      const thursday = !wed(X), ev = happened(S, 'tea', { on: null, by: 'frank' });
      warm(X, 'ada', S.did.tea ? X.N.word.smallKindness : X.N.word.tea);
      S.did.tea = true;
      if (thursday) S.did.thursdaytea = true;
      hold(S, 'ada', ev, { how: 'party', by: 'frank' }, X.N);
      // Mickey's hour, and Mickey's door: whoever is on the fish shop's step has seen him go in
      if (thursday && whereIs(X, 'brenda') === 'laveracks') hold(S, 'brenda', ev, { how: 'saw', by: 'frank', sure: X.N.sure.known }, X.N);
      noteDown(S, 'day', thursday ? 'teathursday' : 'tea', { line: thursday ? 'tea.thursday' : 'tea.taken' });
      moment(X, thursday ? 'took Mickey\'s Thursday tea' : 'took tea with Ada');
      X.passes = thursday ? X.N.day.thursdayMinutes : X.N.day.teaMinutes;
    }
  }
};
function tea(X) {
  const S = X.S;
  S.talk.mode = 'tea';
  S.talk.used = {};
  put(X, { do: 'talk', who: 'ada', mode: 'tea', open: true });
  sayFirst(X, 'ada', ['tea.open']);
}
function ownsUpIfTaken(X, who) {
  if (X.S.did.broke && !X.S.did['owned:' + who]) ownsUp(X, who);
}
// Somebody he has put on the floor: whatever was stopped is not stopped any more.
export function hurt(X, who) {
  const S = X.S, r = S.resolve[who], ev = S.events.filter((e) => e.kind === 'blow' && e.on === who).pop();
  person(X, who).did.hurtreport = true;
  person(X, who).put = null;
  S.due = S.due.filter((d) => d.arg !== who || d.what === 'getsUp');
  if (who === 'jason') {
    S.resolve.jason = { who, ev: ev.id, rung: X.N.sight.knownRung, name: 'keeps', stage: 'going', signs: 'no', since: S.min, tries: 0, asked: 0, blocks: 0, kept: false, called: false };
    return void later(X, minutesIn(X.N.witness.jasonRidesSeconds, X.N), 'rodeOff', who);
  }
  if (who !== 'ada' && who !== 'peart') return;
  const told = r && r.stage === 'told';
  S.resolve[who] = { who, ev: ev.id, rung: X.N.sight.knownRung, name: 'keeps', stage: told ? 'told' : 'home', signs: 'yes', since: S.min, tries: 0, asked: 0, blocks: 0, kept: false, called: told };
  if (!told) later(X, minutesIn(X.N.witness.ownShopAfterSeconds, X.N), S.things.adaPhone !== 'works' && who === 'ada' ? 'tellsNextDoor' : 'ringsFromHome', who);
}

// ---------- Peart ----------
export const PEART = {
  opens(X, mode) {
    const S = X.S;
    sayFirst(X, 'peart', [mode + '.open', 'idle.open']);
    if (['door', 'street', 'morning', 'toolate'].includes(mode) && S.resolve.peart) learns(S, 'peart', 'said', sawLine(X, 'peart', mode), {});
  },
  answer(X, A) {
    const S = X.S, m = S.talk.mode, r = S.resolve.peart;
    if (A.act === 'help' && !(person(X, 'peart').did.struck && !person(X, 'peart').did.madeup)) {
      kindTo(X, 'peart', 'the board');
      sayFirst(X, 'peart', [m + '.help', 'help']);
      return;
    }
    if (A.act === 'block') {
      r.blocks += 1;
      S.did.blocked = true;
      moment(X, 'stood in Peart\'s way');
      if (r.blocks >= X.N.witness.blocksBeforeHome) {
        sayFirst(X, 'peart', ['street.blockagain']);
        turnsHome(X, 'peart');
        return void endTalk(X);
      }
      return void sayFirst(X, 'peart', ['street.block']);
    }
    if (A.act === 'sorry' && person(X, 'peart').did.struck && !person(X, 'peart').did.madeup) return void generic(X, 'peart', A);
    if (atHisGlass(X, 'peart', A)) return;
    if (r && ['door', 'street', 'morning', 'toolate'].includes(m) && presses.includes(A.act)) return void press(X, 'peart', A);
    generic(X, 'peart', A);
    if (A.act === 'hit' || A.act === 'shove') hurt(X, 'peart');
  },
  ended(X, mode) {
    const S = X.S, r = S.resolve.peart;
    if (mode === 'boards') S.did.peartboards = true;
    if ((mode === 'door' || mode === 'step') && r && r.stage === 'means' && !person(X, 'peart').down) {
      S.due = S.due.filter((d) => !(d.what === 'setsOff' && d.arg === 'peart'));
      setsOff(X, 'peart');
    }
    if (r && r.stage === 'atbox') {
      if (S.frank.at === 'box') later(X, minutesIn(X.N.witness.boxTakenWaitsSeconds, X.N), 'boxStillTaken', 'peart');
      else later(X, 0, 'boxStillTaken', 'peart');
    }
  }
};

// ---------- Jason ----------
export const JASON = {
  opens(X, mode) {
    sayFirst(X, 'jason', [mode + '.open']);
    if (mode === 'saw') learns(X.S, 'jason', 'said', 'jason.saw', {});
  },
  answer(X, A) {
    const S = X.S, m = S.talk.mode, r = S.resolve.jason, P = person(X, 'jason');
    if (A.act === 'ask' && ['jason', 'self'].includes(A.about)) S.did.ladnamed = true;
    if (A.act === 'light') {
      if (!P.did.helped) kindTo(X, 'jason', 'a light');
      return void sayFirst(X, 'jason', ['box.light', 'thanks']);
    }
    if (A.act === 'comein' && m === 'box' && wed(X) && whereIs(X, 'jason') === 'box' && S.min < X.N.day.ladUntil && !S.did.ladin) {
      // he is not to leave that corner; for somebody who has been decent to him, or who asks twice, he does
      if (P.did.helped || P.did.kindword || P.did.askedin) return void bythefire(X);
      P.did.askedin = true;
      return void sayFirst(X, 'jason', ['comein']);
    }
    if (A.act === 'message') {
      S.want.message = A.own || A.words;
      const ev = happened(S, 'message', { on: 'jason', words: S.want.message });
      hold(S, 'jason', ev, { how: 'party', by: 'frank', slots: { words: S.want.message } }, X.N);
      noteDown(S, 'day', 'message', { line: 'message' });
      sayFirst(X, 'jason', ['message']);
      moment(X, 'sent Danny word by the lad');
      return;
    }
    if (A.act === 'sorry' && P.did.struck && !P.did.madeup) return void generic(X, 'jason', A);
    if (m === 'saw' && r && live(r) && ['quiet', 'pay', 'threaten', 'deny', 'blame', 'right', 'truth', 'sorry'].includes(A.act)) {
      r.asked += 1;
      if (A.act === 'pay') {
        if (S.frank.pence < A.pence) return void sayFirst(X, 'jason', ['nomoney']);
        const enough = A.pence >= X.N.witness.jasonPrice;
        offers(X, 'jason', A.pence, true);
        if (enough) {
          settles(X, 'jason', { tonight: 'stops', signs: 'no', name: 'keeps' });
          noteDown(S, 'day', 'stopped:jason', { line: 'stopped.paid', fill: { who: 'jason' } });
          S.did['night:jason:stops'] = true;
          sayFirst(X, 'jason', ['saw.pay.stops']);
        } else sayFirst(X, 'jason', ['saw.pay.toolittle']);
        return void endTalk(X);
      }
      if (A.act === 'threaten') threatens(X, 'jason', A.own);
      if (A.act === 'quiet') begs(X, 'jason');
      if (A.act === 'blame') blames(X, 'jason', A.about || 'darren');
      if (A.act === 'deny') denies(X, 'jason');
      if (A.act === 'truth') S.events.find((e) => e.id === r.ev).kind === 'blow' ? ownsBlow(X, 'jason') : ownsUp(X, 'jason');
      sayFirst(X, 'jason', ['saw.' + A.act, 'saw.quiet', A.act]);
      if (r.asked >= X.N.word.answersInOneTalk) {
        sayFirst(X, 'jason', ['saw.enough']);
        endTalk(X);
      }
      return;
    }
    if (A.act === 'pay' && A.pence && S.frank.pence >= A.pence) {
      // money for nothing: he has it before he has asked what it is for
      offers(X, 'jason', A.pence, true);
      return void sayFirst(X, 'jason', ['pay']);
    }
    generic(X, 'jason', A);
    if (A.act === 'hit' || A.act === 'shove') {
      P.did.hurt = true;
      hurt(X, 'jason');
    }
  }
};

// Twenty minutes in Mickey's: nobody at the phone box for as long as that, and he has seen the office from inside.
function bythefire(X) {
  const S = X.S, N = X.N;
  sayFirst(X, 'jason', ['box.fire']);
  S.did.ladin = true;
  if (S.min >= N.day.paulineHome) S.did.ladlate = true; // with nobody in the office to have seen it
  kindTo(X, 'jason', 'the fire');
  hold(S, 'jason', happened(S, 'indoors', { on: null, by: 'jason', at: 'mickeys' }), { how: 'party', by: 'jason' }, N);
  noteDown(S, 'day', 'fire', { line: 'fire' });
  endTalk(X);
  person(X, 'jason').put = { at: 'mickeys', until: S.min + N.day.fireMinutes };
  put(X, { do: 'person', who: 'jason', what: 'goes off up the street', to: 'mickeys' });
  later(X, N.day.fireMinutes, 'ladBack', null);
}

// ---------- the constable ----------
export function dropsCause(X) {
  const S = X.S, O = S.officer;
  return cause({ victim: O.calls.some((c) => c.named && S.did['hit:' + c.by]), named: O.named, described: O.described, foundOnly: !O.calls.length, cut: S.frank.cut && S.did.took });
}
export const HAIGH = {
  opens(X, mode) {
    const S = X.S, O = S.officer;
    O.cause = dropsCause(X);
    S.did['cause:' + O.cause] = true;
    if (mode === 'knock' || mode === 'glass') {
      S.did.knocked = true;
      if (S.did.broke) hold(S, 'haigh', happenedOnce(X, 'found', { on: null, by: null }), { how: 'found', by: null }, X.N);
      noteDown(S, 'day', O.second ? 'knock2' : 'knock', { line: O.second ? 'knock.again' : 'knock.' + O.cause });
      if (O.named && lineOf(S, 'nobody') && !lineOf(S, 'nobody').struck) learns(S, 'somebody', 'said', 'somebody.saw', {});
    }
    if (mode === 'afternoon' && S.did.signednamed) {
      // struck by daylight, or threatened on her own step: Friday is too far off for that
      if (struckToday(X)) S.did.fetched = S.did.fetchedblow = true;
      else if (best(S, 'haigh', 'threat')) S.did.fetched = S.did.fetchedthreat = true;
    }
    sayFirst(X, 'haigh', [mode + '.open']);
    if (S.did.flask && mode !== 'beat' && mode !== 'afternoon') say(X, 'haigh', 'knock.flask');
    if (S.did.planhaigh && S.did.broke && mode === 'knock') say(X, 'haigh', 'knock.planned');
    // he was told whom to watch, and by whom
    if (S.did.warnedhaigh && S.did.broke && mode === 'knock') say(X, 'haigh', 'knock.warned');
    // and what they told him Frank said to them about it
    if (mode === 'afternoon' && S.did.adabrought) noteDown(S, 'day', 'adabrought', { line: 'watch.adabrought' });
    if (mode === 'afternoon' ? S.did.signednamed && !S.did.fetched : O.named) say(X, 'haigh', (mode === 'afternoon' ? 'afternoon' : 'knock') + '.adds');
    if (mode === 'afternoon') {
      const paper = S.events.filter((e) => e.kind === 'signed').pop();
      if (paper) {
        hold(S, 'haigh', paper, { how: 'party', by: paper.by }, X.N);
        for (const w of ['sheila', 'pauline', 'ron']) if (inOffice(X, w)) hold(S, w, paper, { how: 'heard', by: null, sure: X.N.sure.heardSaid }, X.N);
      }
      noteDown(S, 'day', 'afternoon', { line: S.did.signednamed ? 'afternoon.signed' : S.did.signed ? 'afternoon.nameless' : 'afternoon.unsigned' });
      if (S.did.signednamed) learns(S, 'somebody', 'said', 'somebody.signed', {});
    }
  },
  answer(X, A) {
    const S = X.S, O = S.officer, m = S.talk.mode;
    if (A.act === 'ask' && A.about === 'warn' && wed(X) && !S.did.broke && !S.did.warnedhaigh) {
      S.did.warnedhaigh = true;
      moment(X, 'told the constable to watch the pawnshop');
    }
    if (m === 'beat' && A.act === 'flask') {
      if (!S.did.flask) {
        kindTo(X, 'haigh', 'a flask on the sill');
        noteDown(S, 'day', 'flask', { line: 'flask' });
        put(X, { do: 'thing', thing: 'flask', is: 'full' });
      }
      S.did.flask = true;
      return void sayFirst(X, 'haigh', ['beat.flask', 'thanks']);
    }
    if (m === 'beat' && A.act === 'ask' && A.about === 'mickey') S.did.heardflask = true;
    if (m === 'beat' && !['hit', 'shove'].includes(A.act)) return void generic(X, 'haigh', A);
    if (m === 'afternoon') return void afternoon(X, A);
    if (A.act === 'leave') A = Object.assign({}, A, { act: 'nothing' }); // nobody says goodbye to a constable with his book out
    if (!['pay', 'truth', 'right', 'pockets', 'run', 'refuse', 'nothing', 'deny', 'blame', 'hit', 'shove', 'mickeys'].includes(A.act)) {
      return void generic(X, 'haigh', A);
    }
    let act = A.act;
    if (act === 'mickeys') act = carried(S, X.D).length ? 'truth' : 'deny'; // the watch laid down as his uncle's: it is in his hand
    if (act === 'blame') blames(X, 'haigh', A.about || 'darren');
    if (act === 'deny') {
      denies(X, 'haigh');
      S.did.liedtolaw = S.did.broke;
      S.things.toldConstable = A.words || '';
    }
    if (act === 'truth' || act === 'right') ownsUp(X, 'haigh');
    if (act === 'hit' || act === 'shove') strikes(X, 'haigh', act);
    const does = officer({ cause: O.cause, act, watchOn: carried(S, X.D).length > 0, cut: S.frank.cut, warned: !!O.warned, asked: !!O.asked || !S.did.broke });
    O.notes.push(does.writes);
    moment(X, 'the constable ' + does.does + ' on ' + act + ' (' + O.cause + ')');
    if (act === 'pay') {
      const ev = happened(S, 'bribe', { on: 'haigh', sum: A.pence || 0 });
      hold(S, 'haigh', ev, { how: 'party', by: 'frank', slots: { sum: A.pence || 0 } }, X.N);
    }
    if (does.does === 'warns') {
      O.warned = true;
      return void sayFirst(X, 'haigh', ['pay.warns']);
    }
    if (does.does === 'pockets') {
      O.asked = true;
      return void sayFirst(X, 'haigh', [act + '.pockets', 'asks.pockets']);
    }
    if (does.does === 'hand') {
      O.asked = true;
      return void sayFirst(X, 'haigh', ['asks.hand']);
    }
    if (does.does === 'takes') {
      sayFirst(X, 'haigh', ['takes.' + act, 'takes']);
      return void taken(X, does);
    }
    sayFirst(X, 'haigh', [does.does + '.' + act, does.does]);
    O.done = true;
    endTalk(X);
  },
  ended(X, mode) {
    const O = X.S.officer;
    if (mode === 'knock' || mode === 'glass') O.done = true;
  }
};
// Has Frank put his hands on anybody since the morning came, where one of the two who sign things saw it or felt it?
export const struckToday = (X) => X.S.events.some((e) => e.kind === 'blow' && e.by === 'frank' && e.min >= X.N.clock.wake && e.on !== 'haigh' && e.on !== 'danny' && heldBy(X.S, 'haigh').some((h) => h.ev === e.id && h.by === 'frank'));
// To the station. Hours, never the game: the morning finds him at Mickey's again, or later when he struck somebody.
export function taken(X, does) {
  const S = X.S, N = X.N;
  const ev = happened(S, 'taken', { on: null, by: 'haigh', owned: !!does.owned });
  hold(S, 'haigh', ev, { how: 'party', by: 'haigh' }, N);
  for (const w of ['ada', 'peart', 'ron']) if (whereIs(X, w) === 'rank' || (person(X, w) && tokens(X, null)['here:' + w])) hold(S, w, ev, { how: 'saw', by: 'haigh' }, N);
  for (const w of ['ada', 'peart']) if (does.day ? ['adas', 'pearts'].includes(whereIs(X, w)) : S.min < N.day.adaBed) hold(S, w, ev, { how: 'saw', by: 'haigh' }, N);
  S.did.arrested = true;
  if (does.day) S.did.dayin = true;
  else if (!does.owned || does.hard) S.did.nightin = true;
  S.did[does.owned ? 'cautioned' : 'held'] = true;
  const his = carried(S, X.D);
  for (const p of his) {
    siteAt(S, X.D, p).watch = 'police';
    S.did.watchtaken = true;
    put(X, { do: 'thing', thing: rowAt(X.D, p).thing, is: 'police' });
  }
  S.officer.done = true;
  noteDown(S, 'day', does.day ? 'taken:day' : 'taken', { line: does.fetched ? (S.did.fetchedthreat ? 'taken.threat' : 'taken.fetched') : does.day ? 'taken.day' : does.owned ? (tokens(X, 'haigh').aftermidnight ? 'taken.owned.late' : 'taken.owned') : does.hard ? 'taken.hard' : 'taken' });
  for (const p of his.length ? his : S.things.watch === 'police' ? [usualPlace(X.D)] : []) noteDown(S, 'day', 'watchtaken', { line: ledgerLine(X.D, p, 'taken.watch'), fill: ledgerFill(X.D, p) });
  put(X, { do: 'person', who: 'haigh', what: 'takes him to the station' });
  moment(X, does.day ? 'spent the afternoon at the station' : 'spent the night at the station');
  endTalk(X);
  if (!does.owned || does.hard) {
    S.did.friday = true;
    noteDown(S, 'open', 'friday', { line: 'bail' });
  }
  X.skipTo = does.day ? N.constable.cellDay : does.owned && !does.hard ? Math.max(S.min + N.constable.ownedUpHome, S.min) : does.hard ? N.constable.cellUntilHard : N.constable.cellUntil;
  X.skipWhy = does.day ? 'stationday' : 'station';
}
function afternoon(X, A) {
  const S = X.S;
  if (S.did.fetched && !['hit', 'shove', 'ask', 'small', 'other', 'lost', 'insult', 'thanks'].includes(A.act)) {
    // somebody struck by daylight, and signed for: whatever he says, he is walked up there
    const act = A.act === 'leave' ? 'nothing' : A.act;
    if (act === 'truth' || act === 'right') ownsUp(X, 'haigh');
    if (act === 'blame') blames(X, 'haigh', A.about || 'darren');
    if (act === 'deny') denies(X, 'haigh');
    sayFirst(X, 'haigh', ['afternoon.fetched.' + act, 'afternoon.fetched']);
    return void taken(X, { hard: true, day: true, fetched: true });
  }
  if (A.act === 'leave' && S.did.signednamed) A = Object.assign({}, A, { act: 'nothing' }); // ten o'clock is ten o'clock, however he takes himself off
  // with his name on paper every answer ends in Friday; without it, only owning up does
  if (S.did.signednamed ? ['truth', 'right', 'deny', 'nothing', 'blame', 'pay', 'refuse'].includes(A.act) : ['truth', 'right'].includes(A.act) && (S.did.broke || S.did.blow)) {
    if (A.act === 'truth' || A.act === 'right') ownsUp(X, 'haigh');
    if (A.act === 'blame') blames(X, 'haigh', A.about || 'darren');
    if (A.act === 'deny') denies(X, 'haigh');
    S.did['friday:' + A.act] = true;
    S.did.friday = true;
    sayFirst(X, 'haigh', ['afternoon.' + A.act, 'afternoon.nothing']);
    noteDown(S, 'open', 'friday', { line: 'friday' });
    moment(X, 'was told to come on Friday, having said: ' + A.act);
    return void endTalk(X);
  }
  if (A.act === 'hit' || A.act === 'shove') {
    strikes(X, 'haigh', A.act);
    sayFirst(X, 'haigh', ['afternoon.hit']);
    return void taken(X, { hard: true, day: true });
  }
  generic(X, 'haigh', A);
}
