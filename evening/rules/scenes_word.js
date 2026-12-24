// What he did comes back to him while there is still something he can do about it. On the Thursday, twice between the
// morning and the count, somebody who holds it says to his face what is going round: in the version that he or she holds
// (minds.js, travel.js), and nobody knows more of it than he was told. A wrong version is worth something. He can let it
// stand, put it right, be in his bed by the hour that it gives, or turn it on somebody; and at the count Sheila asks him
// once. Of a man who has done nothing it is what he asked about on the Wednesday that comes back.
import { put, say, sayFirst, passesOn, has, warm, moment, person, later, inStreet, whereIs, awake } from './stage.js';
import { ownsUp, denies, blames } from './deeds.js';
import { endTalk } from './talk.js';
import { happened, hold, heldBy, eventOf } from './minds.js';
import { tell } from './travel.js';
import { noteDown, lineOf } from './ledger.js';
import { roll } from './base.js';

const DONE = ['window', 'blow', 'wire'], WINDOW = ['window', 'owned'], BYEYE = ['saw', 'heard', 'party', 'found'];
const SPEAKERS = ['ada', 'peart', 'rita', 'darren', 'pauline', 'brenda'];
export const didSomething = (S) => S.events.some((e) => e.by === 'frank' && DONE.includes(e.kind));
const crossWith = (X, who) => { const P = person(X, who).did; return (P.struck && !P.madeup) || (P.threatened && !P.tookback) || P.hurtreport; };
// In reach of him, and on speaking terms.
const about_ = (X, who) => { const at = whereIs(X, who); return awake(X, who) && !person(X, who).down && !crossWith(X, who) && (at === 'mickeys' || at === 'caff' || inStreet(X, at)); };
const outside = (X) => X.S.frank.at !== 'mickeys' && X.S.frank.at !== 'rank';

// Which part of what this one holds is not as it was: the hour, what was taken, or what went through the glass.
export function wrongIn(X, h) {
  const S = X.S, ev = S.things.deed && eventOf(S, S.things.deed);
  if (!h || !ev || !WINDOW.includes(h.kind)) return null;
  const was = { when: S.things.brokeAt, took: ev.took || 'nothing', how: S.things.how };
  return ['when', 'took', 'how'].find((p) => h.slots[p] !== undefined && h.slots[p] !== was[p]) || null;
}
const sets = (X, who, h, wrong) => { X.S.word = { who, hold: h ? h.id : null, kind: h ? h.kind : null, wrong }; };
// Who says it: whoever holds it and has a word for it, one that has not come to him with it before; a wrong version first,
// until he has heard one.
function speaker(X, beat, but) {
  const S = X.S, was = S.word;
  const list = SPEAKERS.filter((w) => !S.did['word:' + w] && w !== but && about_(X, w)).flatMap((w) => heldBy(S, w).filter((h) => DONE.includes(h.kind) && h.how !== 'guess').map((h) => ({ w, h, wrong: wrongIn(X, h) }))).filter((x) => {
    sets(X, x.w, x.h, x.wrong);
    return has(X, x.w, beat + '.' + x.h.kind);
  });
  S.word = was || null;
  const worth = (x) => (x.wrong && !S.did.wordwrong ? 1 + 1 : 0) + (x.w === 'brenda' ? 1 - X.N.day.brendaBusy : 1) + (S.things.deed && x.h.kind === 'window' ? 1 : 0) + roll(S.seed, 'word' + x.w + x.h.ev, X.N);
  return list.sort((a, b) => worth(b) - worth(a))[0] || null;
}
function comesOver(X, who, mode) {
  const S = X.S;
  if (whereIs(X, who) !== S.frank.at && !(who === 'pauline' && !outside(X))) {
    person(X, who).put = { at: S.frank.at, until: S.min + X.N.day.wordStays };
    put(X, { do: 'person', who, what: 'comes over to him' });
  }
  X.meets = { who, mode };
}
const goesHome = (X, who) => { const P = person(X, who); if (P.put && P.put.at === X.S.frank.at) P.put = null; };

// He has heard it with something in it that is not so, and from whom: he can say so to the next one.
export function heardWrong(X, who, wrong) {
  if (!wrong) return;
  X.S.did.wordwrong = true;
  X.S.did['heard:' + wrong] = who;
  passesOn(X, { when: 'hours', took: 'rings', how: 'brick' }[wrong], who);
}
// How it was put to him. Only what was said: the one thing that is wrong in it; from whom and the rest of it he has not been told.
export function toldAs(X, who, id, wrong) {
  const h = X.S.holds[who].find((x) => x.id === id), s = h ? h.slots : {}, part = { when: 'when', took: 'took', how: 'how' }[wrong];
  return part && s[part] ? { [part]: s[part] } : {};
}
// ---------- the talks ----------
export const WORD = {
  word: {
    opens(X) {
      const S = X.S, who = S.talk.who, W = S.word;
      S.did['word:' + who] = true;
      heardWrong(X, who, W.wrong);
      sayFirst(X, who, ['word.' + W.kind]);
      noteDown(S, 'day', 'word:' + who, { line: 'word', fill: Object.assign({ who }, toldAs(X, who, W.hold, W.wrong)) });
      moment(X, who + ' said it to his face: ' + W.kind + (W.wrong ? ', wrong about ' + W.wrong : ''));
    },
    ended(X) { goesHome(X, X.S.word.who); }
  },
  // one he has given a name to, or whose name he has given
  named: {
    opens(X) { sayFirst(X, X.S.talk.who, ['named.open']); },
    ended(X) { X.S.did.namedcame = true; }
  },
  // somebody has asked them where he was
  checked: {
    opens(X) { sayFirst(X, X.S.talk.who, [X.S.checks.ok ? 'checked.yes' : 'checked.no']); },
    ended(X) { goesHome(X, X.S.checks.of); }
  },
  matter: {
    opens(X) {
      const S = X.S, who = S.talk.who;
      S.did['matter:' + who] = true;
      sayFirst(X, who, ['matter.' + S.matter]);
      moment(X, who + ' came back to him about ' + S.matter);
    },
    ended(X) { goesHome(X, X.S.lastmatter); }
  }
};

// ---------- what he can make of it ----------
// Said to somebody in any talk by day (talk.js asks here before the scene of whoever it is).
export function wordSays(X, who, A) {
  const S = X.S, m = S.talk.mode, W = S.word;
  if (m === 'count' || !didSomething(S)) return false;
  if (A.act === 'alibi' && S.things.deed) return weighsAlibi(X, who, A.about || 'ron');
  // passed on by him, the wrong hour is a claim like any other: whoever knows better says so, and whoever does not has it now
  if (A.act === 'retell') {
    const ok = alibiHolds(X, who), h = heldBy(S, who).filter((x) => x.kind === 'window').sort((a, b) => b.sure - a.sure)[0];
    if (ok && h) Object.assign(h, { slots: Object.assign({}, h.slots, { when: 'small hours' }), lost: h.lost.concat('when') });
    if (!ok) warm(X, who, -X.N.word.lieCosts);
    moment(X, 'told ' + who + ' that it was the small hours: ' + (ok ? 'taken' : 'not taken'));
    return !!sayFirst(X, who, [ok ? 'tail.told' : 'alibi.no', 'small']);
  }
  if (m !== 'word') return false;
  if (A.act === 'letstand') {
    person(X, who).did.stands = true;
    // a man who takes it so calmly in the wrong shape was never there: the name is off him with this one, until somebody who
    // has it right speaks to him or her (travel.js tells it again to whoever has been talked out of it)
    talkedOut(X, who);
    S.did.letstand = true;
    moment(X, 'let it stand with ' + who);
    return !!sayFirst(X, who, ['word.stands', 'remark']);
  }
  if (A.act === 'correct' && W.wrong) {
    ownsUp(X, who);
    person(X, who).did.putright = S.did.putright = true;
    warm(X, who, X.N.word.rightAdds);
    moment(X, 'put it right with ' + who);
    const said = sayFirst(X, who, ['word.putright', 'truth']), l = lineOf(S, 'word:' + who), h = S.holds[who].find((x) => x.id === W.hold);
    // told from whom she had it, he has that as well
    if (said && l && h && (said.if || '').includes('from:')) l.fill = Object.assign({}, l.fill, { from: h.from });
    return !!said;
  }
  // a plain no is weighed by whoever likes him, and has only been told
  if (A.act === 'deny' && person(X, who).regard >= X.N.word.waitsFrom) talkedOut(X, who);
  if (A.act === 'blame' && A.about && A.about !== who) {
    blames(X, who, A.about);
    later(X, X.N.day.namedAfter, 'namedHears', { who, of: A.about });
    return !!sayFirst(X, who, ['word.blame', 'blame.' + A.about, 'blame']);
  }
  return false;
}
// Only what was told goes; what somebody saw with his own eyes nobody talks him out of.
function talkedOut(X, who) {
  if (person(X, who).did.caughtout || heldBy(X.S, who).some((h) => WINDOW.includes(h.kind) && BYEYE.includes(h.how) && h.by === 'frank')) return;
  for (const h of heldBy(X.S, who)) if (WINDOW.includes(h.kind) && h.by === 'frank') h.shaken = true;
}
// By that hour he was in his bed, and there is somebody who can say so. It is held against what this one has: his own eyes,
// or the right hour from somebody, or Frank's own mouth, and it falls; else it stands, and the name is off him there.
export function alibiHolds(X, who) {
  const S = X.S, his = heldBy(S, who).filter((h) => WINDOW.includes(h.kind) && h.how !== 'guess');
  if (person(X, who).did.caughtout) return false; // who has caught him out once weighs his word below a stranger's
  if (S.did.signednamed && heldBy(S, who).some((h) => h.kind === 'signed')) return false; // somebody has put his name to it, up the hill
  return !his.some((h) => (BYEYE.includes(h.how) && h.by === 'frank' && !h.shaken) || h.slots.when === S.things.brokeAt);
}
export function weighsAlibi(X, who, of) {
  const S = X.S, ok = alibiHolds(X, who);
  denies(X, who);
  hold(S, who, happened(S, 'alibi', { on: who, of }), { how: 'party', by: 'frank', sure: X.N.sure.party, slots: { of } }, X.N);
  person(X, who).did.alibi = S.did.alibi = true;
  S.did['alibi:' + who] = ok ? 'holds' : 'falls';
  if (ok) {
    for (const h of heldBy(S, who)) if (WINDOW.includes(h.kind) && h.by === 'frank') h.shaken = true;
    if (who !== of) later(X, X.N.day.checksAfter, 'checksAlibi', { who, of });
  } else {
    person(X, who).did.caughtout = true;
    warm(X, who, -X.N.word.lieCosts);
  }
  moment(X, 'was in bed by then, he told ' + who + ', and it ' + (ok ? 'stood' : 'fell'));
  return !!sayFirst(X, who, [ok ? 'alibi.yes' : 'alibi.no', 'deny']);
}

export const COMES = {
  // Ron pulls the door to at eleven and Ada looks over once more at midnight: was he in, and was his light out
  whoIsIn(X) {
    const S = X.S;
    if (S.min < X.N.day.ronHome) S.did.inatronhome = S.frank.at === 'mickeys';
    else S.did.outbeforeada = S.frank.at === 'mickeys' && !!S.frank.asleep;
  },
  wordComes(X, n) {
    const S = X.S, C = X.N.day, again = () => { if (S.min + C.wordAgain < C.wordUntil[n]) later(X, C.wordAgain, 'wordComes', n); };
    if (S.frank.at === 'station') return again();
    if (S.frank.asleep || S.trip || !(inStreet(X, S.frank.at) || S.frank.at === 'mickeys')) return again();
    if (!didSomething(S)) return matterComes(X, again);
    // stood where nobody goes, he hears it said to somebody else, and nobody has seen him hear it
    if (outside(X) && !S.did.overheard) {
      const o = speaker(X, 'over');
      if (o) {
        S.did.overheard = S.did['word:' + o.w] = true;
        sets(X, o.w, o.h, o.wrong);
        heardWrong(X, o.w, o.wrong);
        put(X, { do: 'person', who: o.w, what: 'goes by, talking to somebody' });
        say(X, o.w, 'over.' + o.h.kind, { aloud: 'street' });
        noteDown(S, 'day', 'word:' + o.w, { line: 'over', fill: Object.assign({ who: o.w }, toldAs(X, o.w, o.h.id, o.wrong)) });
        moment(X, 'heard ' + o.w + ' tell it to somebody else');
        X.stops = true;
        return;
      }
    }
    const s = speaker(X, 'word');
    if (!s) return again();
    sets(X, s.w, s.h, s.wrong);
    comesOver(X, s.w, 'word');
  },
  // the name he gave gets to whose it is, from the one he gave it to
  namedHears(X, a) {
    const S = X.S, h = heldBy(S, a.who).filter((x) => x.kind === 'blame' && x.slots.of === a.of).pop();
    if (!h || !X.D.people[a.of] || a.of === 'danny') return void (a.of === 'danny' && h ? (S.did.dannynamed = true, later(X, X.N.day.namedComesAfter, 'namedComes', a.of)) : null);
    tell(S, X.D, a.who, a.of, h, 'the street');
    later(X, X.N.day.namedComesAfter, 'namedComes', a.of);
  },
  namedComes(X, of) {
    const S = X.S, C = X.N.day;
    if (S.did.namedcame || S.min >= C.count - C.wordAgain) return;
    if (S.frank.asleep || S.trip || !(inStreet(X, S.frank.at) || S.frank.at === 'mickeys')) return void later(X, C.wordAgain, 'namedComes', of);
    if (of === 'danny') {
      if (outside(X) || whereIs(X, 'pauline') !== 'mickeys') return void later(X, C.wordAgain, 'namedComes', of);
      S.did.namedcame = true;
      sayFirst(X, 'pauline', ['named.danny'], { aloud: 'street' });
      X.stops = true;
      return;
    }
    if (person(X, of).down || crossWith(X, of) || !has(X, of, 'named.open')) return;
    comesOver(X, of, 'named');
  },
  // whoever he told it to goes and asks the one he named
  checksAlibi(X, a) {
    const S = X.S;
    if (!S.checks) {
      // Ron shut the door on him at eleven, or did not; Ada saw his light go out before she went up, or did not
      const true_ = a.of === 'ada' ? !!S.did.outbeforeada && !S.resolve.ada : !!S.did.inatronhome;
      S.checks = { who: a.who, of: a.of, ok: true_ };
      if (!true_ && a.of === 'ada') {
        for (const h of heldBy(S, a.who)) if (h.shaken) h.shaken = false;
        person(X, a.who).did.caughtout = true;
        S.did['alibi:' + a.who] = 'falls';
      }
    }
    if (S.did.checked || S.min >= X.N.day.count - X.N.day.wordAgain) return;
    if (S.frank.asleep || S.trip || !(inStreet(X, S.frank.at) || S.frank.at === 'mickeys') || !about_(X, S.checks.of)) return void later(X, X.N.day.wordAgain, 'checksAlibi', a);
    S.did.checked = true;
    comesOver(X, S.checks.of, 'checked');
  }
};
// ---------- the man who has done nothing ----------
// What he asked on the Wednesday has been asked again by those he asked it of, and one of them has something. If he asked
// nothing, that has been noticed too.
const MATTERS = [['ada', 'tenoclock'], ['ron', 'tenoclock'], ['ron', 'nights'], ['ada', 'nights'], ['peart', 'salt'], ['brenda', 'salt'], ['rita', 'watch'], ['ada', 'coal'], ['darren', 'watch'], ['pauline', 'nights'], ['ron', 'none'], ['brenda', 'none']];
function matterComes(X, again) {
  const S = X.S, asked = S.matters || {};
  const m = MATTERS.filter(([w, k]) => (k === 'none' ? !S.did.matterscame : asked[k]) && !S.did['matter:' + w] && !S.did['matterof:' + k] && about_(X, w) && has(X, w, 'matter.' + k)).sort((a, b) => (a[1] === 'none') - (b[1] === 'none') || roll(S.seed, 'matter' + b[0] + b[1], X.N) - roll(S.seed, 'matter' + a[0] + a[1], X.N))[0];
  if (!m) return void again();
  S.matter = m[1];
  S.lastmatter = m[0];
  S.did.matterscame = S.did['matterof:' + m[1]] = true;
  comesOver(X, m[0], 'matter');
}
// What he asks about on the first evening, kept for the second.
export function asksAfter(X, A) {
  const S = X.S, k = { nights: 'nights', salt: 'salt', watch: 'watch', pawned: 'watch', whosewatch: 'watch', worth: 'watch', coal: 'coal' }[A.about];
  if (A.act !== 'ask' || !k || S.min >= X.N.clock.wake) return;
  S.matters = Object.assign({}, S.matters, { [k]: S.talk.who });
}
