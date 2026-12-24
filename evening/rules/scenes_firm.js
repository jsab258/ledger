// Mickey's own: Sheila and the count, Ron at the door, Pauline on the radio.
import { put, say, sayFirst, warm, moment, person, wed, whereIs, atWindow, knowsOf, has, nearby } from './stage.js';
import { watchGoes, ownsUp, blames, denies, kindTo } from './deeds.js';
import { alibiHolds } from './scenes_word.js';
import { endTalk, generic } from './talk.js';
import { happened, hold, best, heldBy } from './minds.js';
import { noteDown, learns, lineOf, strikeOut } from './ledger.js';
import { flow, owe, counted, sources } from './money.js';
import { saysWhere } from './hear.js';

// ---------- Sheila ----------
export const SHEILA = {
  opens(X, mode) {
    const S = X.S;
    if (mode === 'evening') {
      if (!S.did.opened) say(X, 'sheila', 'evening.first');
      S.did.opened = true;
      sayFirst(X, 'sheila', ['evening.open']);
      noteDown(S, 'open', 'rent', { line: 'rent' });
      noteDown(S, 'open', 'darren', { line: 'darren.owes' });
      return;
    }
    if (mode === 'morning') {
      if (S.frank.cut) hold(S, 'sheila', S.events.find((e) => e.kind === 'cut') || happened(S, 'cut', {}), { how: 'saw', by: 'frank' }, X.N);
      if (S.things.car) hold(S, 'sheila', S.events.find((e) => e.kind === 'crash'), { how: 'found', by: 'frank' }, X.N);
      if (S.things.window === 'boarded') hold(S, 'sheila', S.events.find((e) => e.id === S.things.deed), { how: 'found', by: null, slots: {} }, X.N);
      if (S.things.watch === 'office') {
        hold(S, 'sheila', happened(S, 'found', { on: null, by: null, what: 'watch' }), { how: 'found', by: null }, X.N);
        S.did.sheilafoundwatch = true;
      }
      const said = ((sayFirst(X, 'sheila', ['morning.open']) || {}).c || '').split(/[ |]/).map((c) => c.split(/[:>]/)[1]);
      // the Ledger has what she told him of, before anything else she may have heard
      for (const kind of said.concat('window', 'owned', 'crash', 'blow', 'taken')) {
        const h = X.D.words.ledger.what[kind] ? best(S, 'sheila', kind, (x) => x.how === 'told') : null;
        if (h) learns(S, 'sheila', 'said', 'sheila.heard', { what: X.D.words.ledger.what[kind], from: h.from });
      }
      return;
    }
    if (mode === 'count') return void countOpens(X);
    sayFirst(X, 'sheila', [mode + '.open', 'idle.open']);
  },
  answer(X, A) {
    const S = X.S, m = S.talk.mode;
    if (m === 'count') return void countAnswer(X, A);
    if (A.act === 'promise') {
      S.did.gaveword = true;
      sayFirst(X, 'sheila', ['evening.promise']);
      moment(X, 'gave Sheila his word on the eighteen');
      return;
    }
    if (A.act === 'give' || A.act === 'takeback') {
      if (A.act === 'takeback') watchGoes(X, 'frank');
      else watchGoes(X, 'office');
      return void sayFirst(X, 'sheila', [A.act]);
    }
    generic(X, 'sheila', A);
    if (A.act === 'hit' || A.act === 'shove') {
      S.did.sheilaleft = true;
      person(X, 'sheila').put = { at: 'home', until: null };
    }
  },
  ended(X, mode) {
    if (mode === 'evening') leaves(X);
    if (mode === 'count') countShuts(X);
  }
};
// Pauline has heard it, and does the sum for him: what a fare pays, that there are not enough of them, and who else has money.
export function paulineAdds(X) {
  const S = X.S;
  if (S.did.sum || whereIs(X, 'pauline') !== 'mickeys' || (person(X, 'sheila').did.struck)) return;
  S.did.sum = true;
  sayFirst(X, 'pauline', ['sum'], { aloud: 'street' });
  noteDown(S, 'open', 'sum', { line: 'sum' });
}
export function leaves(X) {
  const S = X.S;
  if (S.did.sheilaGone) return;
  S.did.sheilaGone = true;
  person(X, 'sheila').put = null;
  put(X, { do: 'person', who: 'sheila', what: 'goes for her bus' });
  paulineAdds(X);
}

// What was left for him while he was out: said when he comes in, and only then in his Ledger.
export function hisPost(X, who) {
  const S = X.S;
  for (const p of S.post.splice(0)) {
    sayFirst(X, who, ['post.' + p.say], { aloud: 'street' });
    noteDown(S, p.page, p.key, { line: p.line });
  }
}

// ---------- the count ----------
// The steps, each asked only when there is something to ask: the watch among his money; pounds with no line in the
// book; Danny's twenty still lying there; then the rent, who is owed, who knows, and what the book says for Wednesday.
function countOpens(X) {
  const S = X.S, c = { step: 'open', purse: S.frank.pence, teller: S.did.sheilaleft ? 'pauline' : 'sheila' };
  S.count = c;
  put(X, { do: 'purse', pence: S.frank.pence, on: 'counter' });
  if (S.frank.cut) hold(S, 'sheila', S.events.find((e) => e.kind === 'cut') || happened(S, 'cut', {}), { how: 'saw', by: 'frank' }, X.N);
  sayFirst(X, c.teller, ['count.open']);
  hisPost(X, c.teller);
  if (S.things.watch === 'frank' && c.teller === 'sheila') {
    hold(S, 'sheila', happened(S, 'found', { on: null, by: null, what: 'watch' }), { how: 'saw', by: 'frank' }, X.N);
    S.did.watchoncounter = true;
    say(X, 'sheila', 'count.watch');
    c.step = 'watch';
    return;
  }
  nextCount(X);
}
// all of it still there: when some has gone on the glass there are no nine pounds to ask after
const loose = (X) => sources(X.S).filter((p) => p.why === 'sold' && X.S.flows.some((f) => f.why === 'sold' && f.pence === p.pence));
function nextCount(X) {
  const S = X.S, c = S.count, who = c.teller;
  if (!c.nine && loose(X).length) {
    c.nine = true;
    c.step = 'nine';
    return void sayFirst(X, who, ['count.nine']);
  }
  if (!c.twenty && S.did.twentylies && !S.did.rentpaid && counted(S.frank.pence, X.N).short) {
    c.twenty = true;
    S.did.askedtwenty = true;
    c.step = 'twenty';
    return void sayFirst(X, who, ['count.twenty']);
  }
  if (!c.rent) {
    c.rent = true;
    const early = S.did.rentpaid, r = early ? { paid: true, over: S.frank.pence, short: 0 } : counted(S.frank.pence, X.N);
    S.did[r.paid ? 'rentpaid' : 'rentshort'] = true;
    c.short = r.short;
    sayFirst(X, who, early ? ['count.paidearly', 'count.paid'] : [r.paid ? 'count.paid' : 'count.short']);
    if (r.paid && !early) {
      flow(S, X.N.money.rent, 'frank', 'the landlord', 'rent');
      put(X, { do: 'purse', pence: S.frank.pence });
    }
    noteDown(S, 'day', 'rentdone', { line: r.paid ? 'rent.paid' : 'rent.short', fill: { short: r.short } });
    if (S.did.gaveword) say(X, who, 'count.word');
    for (const o of S.owed) if (!o.paid) say(X, who, 'count.owed.' + o.what);
    if (S.did.swept && has(X, who, 'count.swept')) say(X, who, 'count.swept');
    let told = 0;
    for (const b of X.D.words.phrases.counts) if (told < X.N.talk.countsAtMost && has(X, who, 'count.' + b) && say(X, who, 'count.' + b)) told += 1;
    if (S.did.twentylies) say(X, who, 'count.twentylies');
    if ((S.did.bought || S.did.redeemed) && has(X, who, 'count.bought')) say(X, who, 'count.bought');
    knowsAll(X, who);
    c.step = 'line';
    return void sayFirst(X, who, ['count.line']);
  }
}
// Who knows, as far as she holds it herself: what was said at her counter, over the wall, or to her in the shop.
function knowsAll(X, who) {
  const S = X.S;
  let n = 0;
  for (const b of X.D.words.phrases.knows) {
    if (n >= X.N.talk.knowsAtMost) break;
    if (has(X, who, 'count.knows.' + b)) {
      say(X, who, 'count.knows.' + b);
      n += 1;
    }
  }
  if (!n) say(X, who, 'count.knows.nobody');
}
function countAnswer(X, A) {
  const S = X.S, c = S.count, who = c.teller;
  if (A.act === 'hit' || A.act === 'shove') {
    generic(X, who, A);
    person(X, who).down = false;
    S.ending = 'struck ' + who;
    return void ends(X);
  }
  if (c.step === 'watch') {
    if (A.act === 'truth') ownsUp(X, 'sheila');
    if (A.act === 'blame') blames(X, 'sheila', A.about || 'darren');
    if (A.act === 'deny') denies(X, 'sheila');
    if (A.act === 'give') watchGoes(X, 'office');
    if (A.act === 'ronshave') {
      watchGoes(X, 'ron');
      S.did.watchtoron = true;
    }
    sayFirst(X, 'sheila', ['count.watch.' + A.act, 'count.watch.nothing']);
    moment(X, 'the watch on Sheila\'s counter: ' + A.act);
    return void nextCount(X);
  }
  if (c.step === 'nine') {
    if (A.act === 'truth' || A.act === 'sold') {
      S.did.toldnine = true;
      if (S.did.broke) ownsUp(X, who);
    }
    sayFirst(X, who, ['count.nine.' + A.act, 'count.nine.nothing']);
    moment(X, 'nine pounds with no line: ' + A.act);
    return void nextCount(X);
  }
  if (c.step === 'twenty') {
    if (A.act === 'yes' || A.act === 'take') takesTwenty(X);
    else if (A.act === 'no' || A.act === 'refuse') {
      S.did.twentyrefused = true;
      S.did.twentylies = false;
      noteDown(S, 'day', 'twentyno', { line: 'twenty.no' });
    }
    else if (A.act === 'leave') return void nextCount(X);
    else return void generic(X, who, A);
    sayFirst(X, who, [A.act === 'yes' || A.act === 'take' ? 'count.twenty.yes' : 'count.twenty.no']);
    return void nextCount(X);
  }
  if (c.step === 'line') {
    if (['blank', 'line', 'truth', 'other', 'small', 'lost', 'nothing', 'deny', 'blame'].includes(A.act)) {
      c.line = A.act === 'blank' || A.act === 'nothing' ? null : asWritten(A.own || A.words);
      if (A.act === 'truth' && S.did.broke) ownsUp(X, who);
      if (A.act === 'blame') blames(X, who, A.about || 'darren');
      noteDown(S, 'day', 'lastline', { line: c.line ? 'last.words' : 'last.blank', fill: { words: c.line } });
      sayFirst(X, who, [c.line ? 'count.line.words' : 'count.line.blank']);
      moment(X, 'the line for Wednesday: ' + (A.id || 'his own words'));
      // what he has had put in the book may be his answer to what she has not asked yet
      if (!holdsDeed(X, who)) return void asksOnce(X);
      return void (A.act === 'truth' || (A.act === 'deny' && c.line) || A.act === 'blame' ? closes(X, { truth: 'true', deny: 'lie', blame: 'named' }[A.act], A.about) : asksOnce(X));
    }
    if (A.act === 'leave') {
      noteDown(S, 'day', 'lastline', { line: 'last.blank' });
      sayFirst(X, who, ['count.line.blank']);
      return void asksOnce(X);
    }
  }
  if (c.step === 'asks') {
    if (A.act === 'alibi' && S.things.deed) {
      const ok = alibiHolds(X, who);
      denies(X, who);
      S.did['alibi:' + who] = ok ? 'holds' : 'falls';
      sayFirst(X, who, [ok ? 'alibi.yes' : 'alibi.no', 'count.asks.lie']);
      return void closes(X, 'lie', null, ok);
    }
    const as = { truth: 'true', excuse: 'true', right: 'true', yes: 'true', deny: 'lie', no: 'lie', nope: 'lie', blame: 'named', blank: 'silence', nothing: 'silence', leave: 'silence', unsure: 'silence' }[A.act];
    if (as) return void closes(X, as, A.about);
    // she asks once. A question back she lets him have, and whatever he says after that is his answer, if it is none
    if (!c.back && has(X, who, 'count.asks.back')) {
      c.back = true;
      return void sayFirst(X, who, ['count.asks.back']);
    }
    return void closes(X, 'silence');
  }
  if (c.step === 'stops') {
    const as = { yes: 'yes', promise: 'yes', no: 'no', nope: 'no', later: 'unsure', unsure: 'unsure', leave: 'unsure', nothing: 'unsure' }[A.act];
    if (!as && !c.back) {
      c.back = true;
      return void sayFirst(X, who, ['count.stops.back']);
    }
    return void stays(X, as || 'unsure');
  }
  generic(X, who, A);
}
// She holds something of what he did, and he has not told her himself.
const holdsDeed = (X, who) => heldBy(X.S, who).some((h) => ['window', 'blow', 'wire'].includes(h.kind) && h.how !== 'guess');
// Once, and plainly. Whoever has a deed of his in her book asks was it him; whoever has not asks is he stopping.
function asksOnce(X) {
  const S = X.S, c = S.count, who = c.teller, hers = person(X, who).did;
  if (S.over) return;
  if (holdsDeed(X, who)) {
    if (hers.owned || hers.ownedblow) return void closes(X, 'true', null, true);
    c.step = 'asks';
    S.did.sheasks = true;
    return void sayFirst(X, who, ['count.asks']);
  }
  if (!has(X, who, 'count.stops')) return void ends(X);
  c.step = 'stops';
  S.did.shestops = true;
  sayFirst(X, who, ['count.stops']);
}
// What she writes, what she does about it, and the last thing she says. It is weighed against what she holds: whether she
// has his name for it, from somebody or from her own eyes.
function closes(X, how, of, held) {
  const S = X.S, c = S.count, who = c.teller, knows = (S.did.signednamed && heldBy(S, who).some((h) => h.kind === 'signed')) || heldBy(S, who).some((h) => ['window', 'owned', 'blow', 'wire'].includes(h.kind) && h.by === 'frank' && !h.shaken && h.how !== 'guess');
  const as = how === 'true' || how === 'silence' ? how : how + (knows && !held ? '.known' : '.unknown');
  if (how === 'true') ownsUp(X, who);
  if (how === 'lie' && !held) denies(X, who);
  if (how === 'named') blames(X, who, of && of !== who ? of : 'stranger');
  S.verdict = { how, knows, as };
  S.did['verdict:' + how] = S.did.verdict = true;
  noteDown(S, 'day', 'verdict', { line: 'verdict.' + how });
  moment(X, 'she asked him once: ' + as);
  sayFirst(X, who, ['count.writes.' + as, 'count.writes.' + how]);
  // whose name stands on the board, and whether he has the key of the drawer
  if (how === 'true' && who === 'sheila' && !S.did.rentshort) givesKey(X);
  c.board = as.endsWith('.known') ? 'left' : null;
  ends(X, 'count.last.' + as);
}
function stays(X, how) {
  const S = X.S, who = S.count.teller;
  S.did['stays:' + how] = true;
  moment(X, 'she asked was he stopping: ' + how);
  sayFirst(X, who, ['count.stops.' + how]);
  if (how === 'yes' && who === 'sheila' && !S.did.rentshort) givesKey(X);
  ends(X, 'count.last.' + how);
}
function givesKey(X) {
  X.S.did.key = true;
  sayFirst(X, 'sheila', ['count.key']);
  put(X, { do: 'thing', thing: 'key', is: 'frank' });
}
// What goes in the book is what he wants put there, without the telling her to.
function asWritten(words) {
  const w = String(words || '').trim().replace(/^(please )?(just )?put( down)?:? /i, '');
  return w ? w.slice(0, 1).toUpperCase() + w.slice(1) : null;
}
export function takesTwenty(X) {
  const S = X.S;
  flow(S, X.N.money.twenty, 'danny', 'frank', 'twenty');
  owe(S, 'danny', X.N.money.twenty + (S.did.tenmore ? X.N.money.tenMore : 0), 'danny');
  S.did.twentytaken = true;
  S.did.twentylies = false;
  put(X, { do: 'purse', pence: S.frank.pence });
  put(X, { do: 'thing', thing: 'twenty', is: 'taken' });
  noteDown(S, 'day', 'twentytaken', { line: 'twenty.taken' });
  noteDown(S, 'open', 'owed:danny', { line: S.did.tenmore ? 'owed.danny.more' : 'owed.danny' });
  moment(X, 'took Danny\'s twenty');
}
// However the talk over the counter comes to a stop, the rent is counted and the evening is over.
function countShuts(X) {
  const S = X.S, c = S.count;
  if (S.over) return;
  c.nine = true;
  c.twenty = true;
  if (!c.rent) nextCount(X);
  noteDown(S, 'day', 'lastline', { line: 'last.blank' });
  ends(X);
}
// last: the beat of the very last thing that is said. Nothing comes after it.
export function ends(X, last) {
  const S = X.S;
  if (!(S.ending || '').startsWith('struck')) {
    // short, and something of his goes in the envelope instead; paid, and his name goes up
    if (S.did.rentshort) {
      say(X, S.count.teller, 'count.cost');
      put(X, { do: 'thing', thing: 'board', is: 'rubbed' });
      noteDown(S, 'day', 'cost', { line: 'rent.cost' });
      S.did.lostcar = true;
    } else if (S.did.rentpaid) put(X, { do: 'thing', thing: 'board', is: S.count.board || 'named' });
    sayFirst(X, S.count.teller, (last ? [last] : []).concat('count.bye'));
  }
  S.over = true;
  endTalk(X);
  put(X, { do: 'end', paid: !!S.did.rentpaid, short: S.count.short || 0, owed: S.owed.filter((o) => !o.paid) });
}

// ---------- Ron ----------
export const RON = {
  opens(X, mode) {
    const S = X.S;
    if (mode === 'ticket') {
      sayFirst(X, 'ron', ['ticket.open']);
      learnsTicket(X);
      return;
    }
    // what he has come over to say is that there is work
    const offers = S.did.offersnow;
    S.did.offersnow = false;
    if (offers && asksWork(X, 'ron')) return;
    sayFirst(X, 'ron', [mode + '.open', 'idle.open']);
    // and who asks most, to a man who has not heard the name
    if (mode === 'want' && !S.heardof.danny) say(X, 'ron', 'want.asker');
  },
  answer(X, A) {
    const S = X.S, m = S.talk.mode, t = S.talk;
    if (A.act === 'want') return void wants(X, A);
    if (t.job && A.act === 'yes') return void doesWork(X);
    if (A.act === 'ask' && A.about === 'fare' && asksWork(X, 'ron')) return;
    if (A.act === 'carried') {
      sayFirst(X, 'ron', ['want.carried']);
      warm(X, 'ron', X.N.word.smallKindness);
      moment(X, 'told Ron the quieter thing');
      return;
    }
    if (A.act === 'give') {
      watchGoes(X, 'ron');
      S.did.watchtoron = true;
      hold(S, 'ron', happened(S, 'sold', { on: null, by: 'frank', to: 'ron' }), { how: 'party', by: 'frank' }, X.N);
      sayFirst(X, 'ron', ['give']);
      noteDown(S, 'day', 'watchron', { line: 'watch.ron' });
      learnsTicket(X);
      return;
    }
    if (A.act === 'keepit') {
      if (S.did.ronlent && !S.did.ronpaid && S.frank.pence >= X.N.money.ronHas) {
        S.did.ronpaid = true;
        flow(S, X.N.money.ronHas, 'frank', 'ron', 'ron');
        for (const o of S.owed) if (o.what === 'ron') o.paid = true;
        put(X, { do: 'purse', pence: S.frank.pence });
        if (lineOf(S, 'owed:ron')) strikeOut(S, 'owed:ron', 'paid');
        moment(X, 'gave Ron his two pounds back');
        return void sayFirst(X, 'ron', ['keepit.back']);
      }
      return void sayFirst(X, 'ron', ['keepit']);
    }
    if (A.act === 'borrow') {
      if (S.did.ronlent) return void sayFirst(X, 'ron', ['borrow.again']);
      S.did.ronlent = true;
      flow(S, X.N.money.ronHas, 'ron', 'frank', 'ron');
      owe(S, 'ron', X.N.money.ronHas, 'ron');
      hold(S, 'ron', happened(S, 'loan', { on: 'ron', pence: X.N.money.ronHas }), { how: 'party', by: 'frank' }, X.N);
      put(X, { do: 'purse', pence: S.frank.pence });
      noteDown(S, 'open', 'owed:ron', { line: 'owed.ron' });
      sayFirst(X, 'ron', ['borrow']);
      moment(X, 'borrowed Ron\'s dinner money');
      return;
    }
    if (A.act === 'about') {
      // who is about: only what he can see from the door this minute
      const seen = [];
      if (atWindow(X, 'ada')) seen.push('ada');
      if (atWindow(X, 'peart')) seen.push('peart');
      if (whereIs(X, 'jason') === 'box') seen.push('jason');
      if (S.officer.at) seen.push('haigh');
      let any = false;
      for (const w of ['ada', 'peart', 'jason', 'haigh']) if (say(X, 'ron', seen.includes(w) ? 'about.' + w : 'about.no.' + w)) any = true;
      if (!any) sayFirst(X, 'ron', ['again']);
      moment(X, 'asked Ron who was about');
      t.idle += 1;
      return;
    }
    if (A.act === 'alibi') {
      S.did.askedalibi = true;
      return void sayFirst(X, 'ron', ['alibi']);
    }
    if (A.act === 'truth' && S.did.broke) {
      S.did.saidwhere = saysWhere(X, A);
      ownsUp(X, 'ron');
      return void sayFirst(X, 'ron', [m + '.truth', 'truth']);
    }
    if (m === 'want' && A.act === 'leave' && !S.want.kind) return void wants(X, { act: 'want', about: 'nothing', words: null });
    generic(X, 'ron', A);
    if (A.act === 'hit' || A.act === 'shove') person(X, 'ron').down = false; // he does not go down
    if (t.n > X.N.talk.patience && S.talk) {
      sayFirst(X, 'ron', ['enough']);
      endTalk(X);
    }
  },
  ended(X, mode) {
    if (mode === 'want') X.S.did.rankdone = true;
  }
};
export function learnsTicket(X) {
  const S = X.S, ev = S.events.find((e) => e.kind === 'ticket');
  S.did.ronstold = true;
  for (const w of nearby(X, S.frank.at, 'ron')) hold(S, w, ev, { how: 'heard', by: 'ron', sure: X.N.sure.heardSaid }, X.N); // said in the doorway: whoever is in the office has it
  noteDown(S, 'day', 'ticket', { line: S.did.ritatoldron ? 'ticket.gone' : 'ticket' });
  return ev;
}
// Work, for whoever asks for it: Brenda's boxes in the evening, Peart's returns by day. Pauline gives it out, and Ron once she has gone home.
// Whatever of it he has been told of and has not done stays there, for as long as somebody would still be glad of it.
export function jobsNow(X) {
  const S = X.S, C = X.N.day, m = S.min, day = !wed(X) && m >= C.returnsFrom && m < C.returnsUntil;
  return [[day, 'returns'], [wed(X) ? m >= C.boxesFrom && m < C.boxesUntil : day && !!S.did['offered:boxes'], 'boxes']].filter(([open, job]) => open && !S.did[job]).map(([, job]) => job);
}
export function jobNow(X) {
  const jobs = jobsNow(X);
  return jobs.find((j) => !X.S.did['offered:' + j]) || jobs[0] || null;
}
export function asksWork(X, who) {
  const S = X.S, job = jobNow(X);
  if (!job) return false;
  S.talk.job = job;
  S.did['offered:' + job] = true; // said once is enough: nobody comes over with it a second time
  sayFirst(X, who, ['work.' + job]);
  return true;
}
export function doesWork(X) {
  const S = X.S, job = S.talk.job, who = S.talk.who;
  sayFirst(X, who, ['work.yes', 'help']);
  endTalk(X);
  runs(X, job);
}
export function runs(X, job) {
  const S = X.S;
  S.did[job] = true;
  put(X, { do: 'thing', thing: 'work', is: job });
  flow(S, X.N.money[job], job === 'boxes' ? 'brenda' : 'peart', 'frank', job);
  put(X, { do: 'purse', pence: S.frank.pence });
  noteDown(S, 'day', job, { line: 'work.' + job });
  warm(X, job === 'boxes' ? 'brenda' : 'peart', X.N.word.smallKindness);
  moment(X, 'did the ' + job);
  X.passes = X.N.day.workMinutes;
}
// What Frank wants, in his own words. Whoever is on the pavement has it too.
function wants(X, A) {
  const S = X.S;
  // said in his own words it is his own want, whatever it is like on the list: nobody quotes him with a line he never said
  S.want = Object.assign(S.want, { kind: A.own && A.about !== 'nothing' ? 'own' : A.about || 'own', words: A.own || A.words || null, own: !!A.own });
  const ev = happened(S, 'want', { on: 'ron', at: S.frank.at });
  const slots = { words: S.want.words || 'gist', kind: S.want.kind };
  hold(S, 'ron', ev, { how: 'party', by: 'frank', slots }, X.N);
  const here = ['darren', 'pauline'].filter((w) => ['rank', 'mickeys'].includes(whereIs(X, w)));
  for (const w of here) hold(S, w, ev, { how: 'heard', by: 'frank', sure: X.N.sure.heardSaid, slots }, X.N);
  noteDown(S, 'day', 'want', { line: S.want.kind === 'nothing' ? 'want.nothing' : 'want', fill: { words: S.want.words } });
  moment(X, 'said what he wants: ' + S.want.kind);
  if (here.includes('darren')) say(X, 'darren', 'want.jibe');
  sayFirst(X, 'ron', ['want.' + S.want.kind, 'want.own']);
  if (S.want.kind === 'nothing') return void endTalk(X);
}

// ---------- Pauline ----------
export const PAULINE = {
  opens(X, mode) {
    if (mode === 'count') return void countOpens(X);
    const offers = X.S.did.offersnow;
    X.S.did.offersnow = false;
    if (offers && asksWork(X, 'pauline')) return;
    sayFirst(X, 'pauline', [mode + '.open', 'idle.open']);
    person(X, 'pauline').did[mode + 'asked'] = true;
  },
  answer(X, A) {
    const S = X.S, m = S.talk.mode;
    if (m === 'count') return void countAnswer(X, A);
    if (m === 'fare' || m === 'last') {
      if (A.act === 'yes') {
        sayFirst(X, 'pauline', [m + '.yes']);
        S.did[m === 'fare' ? 'faretaken' : 'lasttaken'] = true;
        endTalk(X);
        X.drives = m === 'fare' ? 'rita' : 'brenda';
        return;
      }
      if (A.act === 'no') {
        sayFirst(X, 'pauline', [m + '.no']);
        S.did[m === 'fare' ? 'farerefused' : 'lastrefused'] = true;
        moment(X, 'refused the ' + (m === 'fare' ? 'first' : 'last') + ' fare');
        return void endTalk(X);
      }
      if (A.act === 'wait') {
        S.did.waited = true;
        sayFirst(X, 'pauline', [m + '.wait']);
        return void endTalk(X);
      }
    }
    if (S.talk.job && A.act === 'yes') return void doesWork(X);
    if (A.act === 'ask' && A.about === 'fare' && asksWork(X, 'pauline')) return;
    generic(X, 'pauline', A);
  },
  ended(X, mode) {
    if (mode === 'count') countShuts(X);
  }
};
