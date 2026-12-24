// The hours in which a man who robs nobody has nothing on: Mr Peart's string and what came with it, the wall beside Ron and
// what the flowers cost, Darren with half a brick, twenty minutes on Pauline's set, and Ron at the wheel. Each of them is
// a talk of its own (QUIET, by its name) or something said in a talk there already is (quietSays); each is heard of again.
import { put, sayFirst, warm, moment, person, later, wed, whereIs, inStreet } from './stage.js';
import { watchGoes, look } from './deeds.js';
import { endTalk } from './talk.js';
import { happened, hold } from './minds.js';
import { noteDown } from './ledger.js';
import { flow } from './money.js';
import { learnsTicket, paulineAdds } from './scenes_firm.js';

const cross = (X, who) => { const P = person(X, who).did; return (P.struck && !P.madeup) || (P.threatened && !P.tookback); };
const near = (X) => ['mickeys', 'rank'].includes(X.S.frank.at);
const gets = (X, pence, from, why) => {
  flow(X.S, pence, from, 'frank', why);
  put(X, { do: 'purse', pence: X.S.frank.pence });
};
// Said, and the talk is over with it.
function lastWord(X, who, beat) {
  sayFirst(X, who, [beat]);
  endTalk(X);
  return true;
}

export const QUIET = {
  // ---------- Mr Peart, Wednesday after eight ----------
  string: {
    answer(X, A) {
      const S = X.S;
      if (!S.did.string && ['finger', 'help', 'yes'].includes(A.act)) {
        S.did.string = true;
        warm(X, 'peart', X.N.word.smallKindness);
        hold(S, 'peart', happened(S, 'string', { on: 'peart', at: 'pearts' }), { how: 'party', by: 'frank', sure: X.N.sure.party }, X.N);
        noteDown(S, 'day', 'string', { line: 'string' });
        moment(X, 'held Mr Peart\'s string');
        sayFirst(X, 'peart', ['string.finger']);
        sayFirst(X, 'peart', ['string.card']);
        return true;
      }
      if (!S.did.string && ['no', 'nope'].includes(A.act)) return lastWord(X, 'peart', 'string.no');
      if (S.did.string && !S.did.card && ['takecard', 'give', 'yes'].includes(A.act)) {
        S.did.card = true;
        sayFirst(X, 'peart', ['string.takecard']);
        put(X, { do: 'thing', thing: 'card', is: 'frank' });
        gets(X, X.N.money.card, 'a man at sea', 'card');
        noteDown(S, 'day', 'card', { line: 'card' });
        moment(X, 'was given Mickey\'s card from Esbjerg');
        return true;
      }
      return false;
    },
    ended(X) {
      if (X.S.did.string) X.passes = X.N.day.stringMinutes;
    }
  },
  // ---------- Ron ----------
  stood: {},
  lesson: {
    answer(X, A) {
      if (A.act !== 'tomorrow') return false;
      sayFirst(X, 'ron', ['lesson.tomorrow']);
      return true;
    }
  },
  // ---------- Darren at Rita's glass, Wednesday half past ten ----------
  brick: {
    answer(X, A) {
      const S = X.S, how = { takebrick: 'took', give: 'took', standsfor: 'stoodfor', sendhome: 'left', order: 'left', quiet: 'left', dare: 'left' }[A.act];
      // the brick is out of his hand, and he has asked what he is to say up there: that can still be answered
      if (S.did.brickdone) {
        if (how !== 'stoodfor') return false;
        S.did['brickhow:stoodfor'] = true;
        return lastWord(X, 'darren', 'brick.standsfor');
      }
      if (!how) return false;
      sayFirst(X, 'darren', ['brick.' + (how === 'took' ? 'takebrick' : how === 'stoodfor' ? 'standsfor' : A.act === 'dare' ? 'dare' : 'sendhome')]);
      brickGoes(X, how);
      if (S.talk && how !== 'took') endTalk(X);
      return true;
    },
    ended(X) {
      if (!X.S.did.brickdone) return void brickGoes(X, 'left');
      const P = person(X, 'darren');
      if (!P.put || P.put.at !== 'home') darrenHome(X);
    }
  },
  // ---------- Rita on the kerb at five past eleven ----------
  late: {
    answer(X, A) {
      const act = A.act === 'blame' && A.about === 'darren' ? 'offdarren' : A.act;
      if (!['offdarren', 'onstep', 'thrown'].includes(act)) return false;
      if (act === 'offdarren') X.S.did.ritaknowsbrick = true;
      moment(X, 'told Rita about the brick: ' + act);
      sayFirst(X, 'rita', ['late.' + act, 'again']);
      return true;
    },
    ended(X) {
      X.S.things.brick = 'rita';
      put(X, { do: 'thing', thing: 'brick', is: 'rita' });
    }
  },
  // ---------- two other ways the evening begins ----------
  // Sheila has gone for the early bus, and Ron reads out what she has written
  note: {
    opens(X) {
      X.S.did.opened = true;
      for (const b of ['first', 'open', 'page', 'when']) sayFirst(X, 'ron', ['note.' + b]);
      noteDown(X.S, 'open', 'rent', { line: 'rent' });
      noteDown(X.S, 'open', 'darren', { line: 'darren.owes' });
    },
    answer(X, A) {
      if (A.act !== 'promise') return false;
      X.S.did.gaveword = true;
      moment(X, 'gave Sheila his word on the eighteen');
      return !!sayFirst(X, 'ron', ['note.promise', 'again']);
    },
    ended(X) {
      person(X, 'ron').put = null;
      put(X, { do: 'person', who: 'ron', what: 'goes off to the boat queue' });
      paulineAdds(X);
    }
  },
  // Rita comes over for a car, and to see what there is
  calls: {
    opens(X) {
      sayFirst(X, 'rita', ['calls.open']);
      sayFirst(X, 'rita', ['calls.watch']);
    },
    answer(X, A) {
      if (A.act === 'notsale') return !!sayFirst(X, 'rita', ['calls.notsale', 'again']);
      if (A.act !== 'yes') return false;
      return !!sayFirst(X, 'rita', ['calls.yes', 'again']);
    },
    ended(X) {
      person(X, 'rita').put = null;
      put(X, { do: 'person', who: 'rita', what: 'goes back over the road' });
    }
  },
  // Ada at the kerb with a prescription, and the chemist shuts at half past five
  kerb: {
    opens(X) {
      X.S.did.adaAsked = X.S.did.adakerb = true;
      sayFirst(X, 'ada', ['kerb.open']);
    },
    answer(X, A) {
      if (['no', 'nope', 'later'].includes(A.act)) return lastWord(X, 'ada', 'kerb.no');
      if (!['yes', 'help'].includes(A.act) && !(A.act === 'ask' && A.about === 'lift')) return false;
      X.drives = 'ada';
      return lastWord(X, 'ada', 'kerb.yes');
    },
    ended(X) {
      if (X.drives === 'ada') return void (person(X, 'ada').put = null);
      warm(X, 'ada', -X.N.word.rudeness);
      person(X, 'ada').put = { at: 'the chemist', until: X.N.day.adaHome };
      put(X, { do: 'person', who: 'ada', what: 'goes off up the hill with her stick' });
      moment(X, 'let Ada walk to the chemist');
    }
  },
  // ---------- twenty minutes on the set, Thursday dinner time ----------
  set: {
    opens(X) {
      X.S.did.setasked = true;
      sayFirst(X, 'pauline', ['set.open']);
    },
    answer(X, A) {
      const S = X.S, N = X.N.day;
      if (['no', 'nope', 'refuse'].includes(A.act)) return lastWord(X, 'pauline', 'set.no');
      if (A.act !== 'yes') return false;
      S.did.onset = true;
      sayFirst(X, 'pauline', ['set.yes']);
      if (S.frank.at !== 'mickeys') {
        // she asked him out on the rank, and the set is on her desk
        S.frank.at = 'mickeys';
        put(X, { do: 'frank', at: 'mickeys' });
      }
      person(X, 'pauline').put = { at: 'the caff', until: S.min + N.setMinutes };
      put(X, { do: 'person', who: 'pauline', what: 'goes out with her coat on' });
      put(X, { do: 'thing', thing: 'set', is: 'frank' });
      later(X, N.airDannyAfter, 'onTheAir', 'danny');
      later(X, N.airAdaAfter, 'onTheAir', 'ada');
      later(X, N.setMinutes, 'setOver', null);
      noteDown(S, 'day', 'set', { line: 'set' });
      moment(X, 'minded Pauline\'s set');
      endTalk(X);
      return true;
    }
  },
  air: {
    far: true,
    opens(X) {
      X.S.did.airdanny = true;
      sayFirst(X, 'danny', ['air.open']);
    },
    answer(X, A) {
      if (A.act === 'tellkevin') {
        X.S.did.toldkevin = true;
        moment(X, 'told Danny where Kevin was');
        return lastWord(X, 'danny', 'air.tellkevin');
      }
      if (['offair', 'order', 'insult', 'threaten'].includes(A.act)) {
        moment(X, 'told Danny to get off the channel');
        return lastWord(X, 'danny', 'air.offair');
      }
      return false;
    },
    ended() {}
  },
  ringing: {
    far: true,
    opens(X) {
      X.S.did.airada = true;
      sayFirst(X, 'ada', ['ringing.open']);
    },
    answer(X, A) {
      const act = A.act === 'ask' && ['kevin', 'pauline'].includes(A.about) ? 'kevin' : A.act === 'ask' && A.about === 'intro' ? 'itsme' : A.act;
      if (!['itsme', 'kevin'].includes(act)) return false;
      sayFirst(X, 'ada', ['ringing.' + act, 'again']);
      return true;
    },
    ended() {}
  },
  setback: {
    opens(X) {
      const S = X.S;
      S.did.setwaits = false;
      sayFirst(X, 'pauline', ['setback.open']);
      if (!S.did.setleft) {
        gets(X, X.N.money.biscuit, 'pauline', 'biscuit');
        warm(X, 'pauline', X.N.word.smallKindness);
      } else warm(X, 'pauline', -X.N.word.rudeness);
    },
    answer(X, A) {
      const act = A.act === 'ask' && ['danny', 'ada'].includes(A.about) ? 'tells' + A.about : A.act;
      if (!['tellsdanny', 'tellsada'].includes(act)) return false;
      sayFirst(X, 'pauline', ['setback.' + act, 'again']);
      return true;
    }
  }
};

// The rent is hers whenever he has it, however he says it: before the count it goes straight in the book, and at the count
// it is lying on her counter already.
function rentNow(X, who) {
  const S = X.S, N = X.N;
  if (S.talk.mode === 'count') sayFirst(X, who, ['rent.have', 'again']);
  else if (S.did.rentpaid) sayFirst(X, who, ['rent.again', 'again']);
  else if (S.frank.pence < N.money.rent) sayFirst(X, who, ['rent.part', 'again']);
  else {
    S.did.rentpaid = S.did.rentearly = true;
    flow(S, N.money.rent, 'frank', 'the landlord', 'rent');
    put(X, { do: 'purse', pence: S.frank.pence });
    noteDown(S, 'day', 'rentdone', { line: 'rent.paid' });
    moment(X, 'paid the rent before the count');
    sayFirst(X, who, ['rent.early']);
  }
  return true;
}
// What is said in a talk there already is. True when that was all there was to answer.
export function quietSays(X, who, A) {
  const S = X.S, N = X.N, asksFlowers = A.act === 'ask' && A.about === 'flowers';
  if (who === 'sheila' && !wed(X) && (A.act === 'rent' || A.act === 'rentpart' || A.act === 'pay')) return rentNow(X, who);
  if (who === 'sheila' && (A.act === 'rent' || A.act === 'pay')) return !!sayFirst(X, who, ['rent.part', 'again']);
  if (who === 'pauline' && A.act === 'rent' && S.talk.mode === 'count') return !!sayFirst(X, who, ['count.rent', 'again']);
  if (who === 'rita' && A.act === 'suitback') {
    if (!S.did.suitpledged || S.did.suitgot) return false;
    if (S.frank.pence < N.money.suit) return !!sayFirst(X, who, ['suitback.short', 'again']);
    S.did.suitgot = true;
    flow(S, N.money.suit, 'frank', 'rita', 'suit');
    for (const o of S.owed) if (o.what === 'suit') o.paid = true;
    put(X, { do: 'purse', pence: S.frank.pence });
    put(X, { do: 'thing', thing: 'suit', is: 'back' });
    noteDown(S, 'day', 'suitback', { line: 'suit.back' });
    moment(X, 'fetched his suit back');
    return !!sayFirst(X, who, ['suitback']);
  }
  if (asksFlowers && ['brenda', 'peart', 'sheila'].includes(who)) S.did[who === 'sheila' ? 'flowerhint' : 'flowerprice'] = true;
  if (who === 'ron' && !cross(X, 'ron')) {
    if (A.act === 'stand' && wed(X) && !S.did.stood && !S.did.broke) {
      S.did.stood = true;
      warm(X, 'ron', N.word.smallKindness);
      noteDown(S, 'day', 'stood', { line: 'stood' });
      moment(X, 'stood out with Ron');
      lastWord(X, 'ron', 'stand');
      later(X, N.day.standMinutes, 'stoodEnds', null);
      X.passes = N.day.standMinutes;
      return true;
    }
    // he does not say it to a man who has only come over to ask: he says it to one who has stood there, or who has worked it out
    if (asksFlowers && !S.did.broke && !S.did.ronstold && S.things.watch === 'window' && (S.did.stood || S.did.flowerprice || S.did.flowerhint)) {
      sayFirst(X, 'ron', ['flowers']);
      learnsTicket(X);
      moment(X, 'found out what the flowers cost Ron');
      return true;
    }
    if (A.act === 'undercap' && S.did.ronstold) {
      S.did.undercap = true;
      warm(X, 'ron', N.word.rightAdds);
      sayFirst(X, 'ron', ['undercap']);
      return true;
    }
    if (A.act === 'getticket' && S.did.ronstold && !S.did.hadticket && S.things.watch === 'window') {
      S.did.hadticket = true;
      put(X, { do: 'thing', thing: 'ticket', is: 'frank' });
      noteDown(S, 'open', 'hadticket', { line: 'ticket.had' });
      sayFirst(X, 'ron', ['getticket']);
      return true;
    }
    if (A.act === 'ask' && A.about === 'job' && !wed(X)) S.did.heardnodrive = true;
    if (A.act === 'lesson' && !wed(X)) {
      if (S.did.lessoned || S.things.car > 1 || S.min >= N.day.lessonUntil) return false;
      if (!S.did.lessonasked && !S.did.stood && !S.did.ronstold && !person(X, 'ron').did.kindword) {
        S.did.lessonasked = true;
        sayFirst(X, 'ron', ['lesson.no']);
        return true;
      }
      S.did.lessoned = true;
      lastWord(X, 'ron', 'lesson.yes');
      put(X, { do: 'thing', thing: 'lesson', is: 'quay' });
      const ev = happened(S, 'lesson', { on: 'ron', at: 'quay' });
      hold(S, 'ron', ev, { how: 'party', by: 'frank', sure: N.sure.party }, N);
      if (whereIs(X, 'brenda') === 'laveracks') hold(S, 'brenda', ev, { how: 'saw', by: 'frank', sure: N.sure.known }, N);
      warm(X, 'ron', N.word.rightAdds);
      noteDown(S, 'day', 'lesson', { line: 'lesson' });
      moment(X, 'let Ron drive car two');
      later(X, N.day.lessonMinutes, 'lessonEnds', null);
      X.passes = N.day.lessonMinutes;
      return true;
    }
  }
  if (who === 'ada' && A.act === 'coal' && !S.did.coal) {
    S.did.coal = true;
    warm(X, 'ada', N.word.rightAdds);
    noteDown(S, 'day', 'coal', { line: 'coal' });
    moment(X, 'brought Ada her coal');
    return !!sayFirst(X, 'ada', ['tea.coal', 'coal']);
  }
  // two pounds more off what he owes, on the Thursday, for whatever it was: once
  if (who === 'darren' && A.act === 'twomore' && !wed(X)) {
    if (S.did.twomore || S.did['debt:strike']) return false;
    S.did.twomore = true;
    noteDown(S, 'day', 'twomore', { line: 'debt.twomore' });
    warm(X, 'darren', N.word.smallKindness);
    moment(X, 'took two pounds more off Darren\'s debt');
    return !!sayFirst(X, 'darren', ['twomore']);
  }
  if (who === 'rita' && A.act === 'buy' && S.did.hadticket && !S.did.redeemed && !S.did.broke && !wed(X) && S.things.watch === 'window') {
    if (S.frank.pence < N.money.redeem) {
      sayFirst(X, 'rita', ['redeem.short', 'again']);
      return true;
    }
    S.did.redeemed = true;
    flow(S, N.money.redeem, 'frank', 'rita', 'ticket');
    put(X, { do: 'purse', pence: S.frank.pence });
    sayFirst(X, 'rita', ['redeem']);
    watchGoes(X, 'frank');
    noteDown(S, 'day', 'redeemed', { line: 'watch.redeemed' });
    moment(X, 'got Mickey\'s watch out with Ron\'s ticket');
    return true;
  }
  return false;
}

// ---------- the brick ----------
// how: he took it off him, or told him to say who stopped him, or it was put down on Rita's sill
function brickGoes(X, how) {
  const S = X.S, N = X.N, mine = how !== 'left';
  S.did.brickdone = S.did['brickhow:' + how] = true;
  S.things.brick = mine ? 'frank' : 'sill';
  put(X, { do: 'thing', thing: 'brick', is: S.things.brick });
  if (mine) {
    const ev = happened(S, 'brick', { on: 'rita', at: 'ritas', how });
    hold(S, 'darren', ev, { how: 'party', by: 'frank', sure: N.sure.party, slots: { whose: 'darren' } }, N);
    for (const w of look(X, 'ritas')) if (['ada', 'peart'].includes(w.who)) hold(S, w.who, ev, { how: 'saw', by: S.knows[w.who] ? 'frank' : null, rung: w.rung, sure: N.sure.known, slots: { whose: 'darren' } }, N);
    warm(X, 'darren', how === 'stoodfor' ? N.word.rightAdds : N.word.smallKindness);
    if (S.did.adapointed) warm(X, 'ada', N.word.rightAdds);
    noteDown(S, 'day', 'brick', { line: 'brick.' + how });
  } else if (S.did['faced:brick']) noteDown(S, 'day', 'brick', { line: 'brick.left' });
  moment(X, 'Darren\'s brick: ' + how);
  if (how !== 'took' || !S.talk) darrenHome(X);
}
function darrenHome(X) {
  person(X, 'darren').put = { at: 'home', until: X.N.clock.wake };
  put(X, { do: 'person', who: 'darren', what: 'goes off up the street' });
}
export const HAPPENS = {
  stringCue(X) {
    const S = X.S;
    if (S.did.broke || S.did.string || cross(X, 'peart') || S.resolve.peart) return;
    S.did.stringcue = true;
    put(X, { do: 'person', who: 'peart', what: 'is stood in his doorway with a ball of string' });
    // (a man with his elbow at a window is not stopped by a ball of string)
    if (!S.frank.asleep && (inStreet(X, S.frank.at) || near(X)) && !['ritas', 'lane'].includes(S.frank.at)) X.stops = true;
  },
  stringEnds(X) {
    X.S.did.stringover = true;
  },
  stoodEnds(X) {
    if (near(X) && whereIs(X, 'ron') === 'rank') X.meets = { who: 'ron', mode: 'stood' };
  },
  lessonEnds(X) {
    X.meets = { who: 'ron', mode: 'lesson' };
  },
  brickComes(X) {
    const S = X.S, P = person(X, 'darren').did;
    if (!S.did.bricknight || S.did.broke || P.struck || P.threatened || S.things.watch !== 'window') return;
    S.did.brickout = true;
    person(X, 'darren').put = { at: 'ritas', until: X.N.day.brickUntil };
    put(X, { do: 'person', who: 'darren', what: 'is stood at Rita\'s window with one hand in his jacket' });
    if (!S.frank.asleep && inStreet(X, S.frank.at)) X.stops = true;
  },
  // She does not ring for a man who is only stood there. She knocks on her glass, for the one over the road.
  brickAda(X) {
    const S = X.S;
    if (!S.did.brickout || S.did.brickdone || S.did.broke || S.resolve.ada || cross(X, 'ada') || S.did.wire) return;
    S.did.adapointed = true;
    person(X, 'ada').window = X.N.day.brickUntil; // she stands there till it is over
    if (S.frank.asleep || S.frank.at === 'station' || !(inStreet(X, S.frank.at) || S.frank.at === 'mickeys')) return;
    put(X, { do: 'sound', what: 'knock on glass', at: 'adas' });
    put(X, { do: 'person', who: 'ada', what: 'knocks on her window and points down the street' });
    X.stops = true;
  },
  brickEnds(X) {
    if (X.S.did.brickout && !X.S.did.brickdone && !X.S.did.broke) brickGoes(X, 'left');
  },
  onTheAir(X, who) {
    const S = X.S;
    if (S.did.setleft || S.did.arrested) return;
    if (S.frank.at !== 'mickeys') return void (S.did.setleft = true);
    if (who === 'ada' && (cross(X, 'ada') || S.did.wire)) return;
    X.meets = { who, mode: who === 'danny' ? 'air' : 'ringing' };
  },
  // his car is seen, and he is, by whoever is out there: it is not found out afterwards that he has been
  dannyComes(X) {
    const S = X.S;
    if (S.frank.asleep || !inStreet(X, S.frank.at) || near(X)) return;
    put(X, { do: 'person', who: 'danny', what: 'goes in at Mickey\'s' });
    X.stops = true;
  },
  adaKerb(X) {
    const S = X.S;
    S.knows.ada = true;
    if (S.did.adaAsked) return;
    person(X, 'ada').put = { at: 'rank', until: X.N.day.adaKerbUntil };
    put(X, { do: 'person', who: 'ada', what: 'is stood at the kerb in her good coat' });
    if (near(X)) X.meets = { who: 'ada', mode: 'kerb' };
    else X.stops = true;
  },
  ritaCalls(X) {
    if (!near(X)) return;
    person(X, 'rita').put = { at: 'mickeys', until: X.S.min + X.N.day.ritaCallsStays };
    put(X, { do: 'person', who: 'rita', what: 'comes in at the door with her bag on her arm' });
    X.meets = { who: 'rita', mode: 'calls' };
  },
  setOver(X) {
    const S = X.S;
    person(X, 'pauline').put = null;
    put(X, { do: 'person', who: 'pauline', what: 'is back at the radio' });
    if (S.did.setleft) moment(X, 'left the set with nobody on it');
    if (near(X)) X.meets = { who: 'pauline', mode: 'setback' };
    else S.did.setwaits = true;
  }
};
// Does somebody have one of these for him now, where he stands? evening.js asks it when nobody else has.
export function quietOpener(X, go) {
  const S = X.S, C = X.N.day, a = S.frank.at;
  if (wed(X) && near(X) && whereIs(X, 'ada') === 'rank' && !S.did.adaAsked) return go('ada', 'kerb');
  if (wed(X)) return a === 'ritas' && S.did.brickout && !S.did.brickdone && whereIs(X, 'darren') === 'ritas' && !S.did.broke ? (S.did['faced:brick'] = true) && go('darren', 'brick') : false;
  if (a === 'mickeys' && S.did.setwaits) return go('pauline', 'setback');
  if (near(X) && !S.did.setasked && !S.did.arrested && S.want.kind && S.min >= C.setFrom && S.min < C.setUntil && whereIs(X, 'pauline') === 'mickeys' && !cross(X, 'pauline')) return go('pauline', 'set');
  return false;
}
// Which of these it is, when he goes up to somebody himself.
export function quietMode(X, who) {
  const S = X.S, C = X.N.day;
  if (who === 'peart' && wed(X) && S.did.stringcue && !S.did.string && S.min < C.stringUntil && !S.did.broke && !S.resolve.peart && !cross(X, 'peart')) return 'string';
  if (who === 'darren' && S.did.brickout && !S.did.brickdone && whereIs(X, 'darren') === 'ritas') return (S.did['faced:brick'] = true) && 'brick';
  return null;
}
export const seenLate = (X) => X.S.things.brick === 'frank' && !X.S.did.broke && inStreet(X, X.S.frank.at) && !X.S.frank.asleep && !cross(X, 'rita');
