// The witness: whether she means to tell, and what each of Frank's answers does to it, tonight and before nine.
import { clamp } from './base.js';

// Does he tell the police of it? s: { law, nerve, regard, serious (0..1), ownStreet, victim, menace, afraid }
export function wouldReport(s, N) {
  const R = N.report;
  const serious = s.serious + (s.ownStreet ? R.ownStreet : 0) + (s.victim ? R.victimAdds : 0);
  const fear = s.afraid ? R.fearTimes * s.menace * (1 - s.nerve) : 0;
  const warm = Math.max(0, s.regard - R.regardFrom);
  return s.law + R.base + R.seriousTimes * (serious - R.seriousMiddle) - fear - warm >= R.bar;
}
// Does a threat work on him?
export const yields = (nerve, menace, N) => nerve < N.yield.nerveTimes * (N.yield.base + N.yield.menaceTimes * menace);
// Does he take money for it? weeks: the sum in weeks of his own money.
export function takesMoney(s, N) {
  const B = N.bribe;
  return s.greed + B.weekTimes * Math.min(s.weeks, B.weeksAtMost) >= B.bar + B.lawTimes * s.law * (B.weightBase + s.serious);
}
// One answer of Frank's to a witness who saw him.
// s: { who, act, stage ('night' | 'morning'), rung, regard, nerve, law, greed, serious, menace, weeks, truth, sorry,
//      handsWatch, waitsFrom, threatened, blow (what she saw was a man knocked down),
//      onlyLeft (she never saw it go in, nor his arm through it), self (she is the one he knocked down) }
// out: { tonight: 'stops' | 'waits' | 'goes', signs: 'no' | 'yes' | 'morning' | 'if', name: 'keeps' | 'loses',
//        regardBy, afraid, takes, caught }
export function reached(s, N) {
  const W = N.word;
  const out = (o) => Object.assign({ tonight: 'goes', signs: 'yes', name: 'keeps', regardBy: 0, afraid: false, takes: false, caught: false }, o);
  const known = s.rung >= N.sight.knownRung;
  if (s.act === 'threaten') {
    if (yields(s.nerve, s.menace, N)) return out({ tonight: 'stops', signs: 'no', afraid: true, regardBy: -W.threatCosts });
    return out({ regardBy: -W.threatCosts });
  }
  if (s.act === 'pay') {
    if (takesMoney(s, N)) return out({ tonight: 'stops', signs: 'no', takes: true });
    return out({ regardBy: -W.bribeCosts });
  }
  if (s.act === 'deny' || s.act === 'blame') {
    // she saw a hole, and him walking away from it: that is all she can swear to, and she knows it
    if (s.onlyLeft) return out({ name: 'loses' });
    if (s.self) return out({ caught: true, regardBy: -W.lieCosts }); // it was done to her face
    if (known && s.law >= N.sight.trustsOwnEyesFromLaw) return out({ caught: true, regardBy: -W.lieCosts });
    return out({ name: 'loses' });
  }
  if (s.threatened) return out({}); // after a threat no good word is heard
  if (s.act === 'ask' || s.act === 'truth' || s.act === 'sorry') {
    const score = s.regard - (s.blow ? W.blowSeenCosts : 0) + (s.truth || s.act === 'truth' ? W.truthAdds : 0) + (s.sorry || s.act === 'sorry' ? W.sorryAdds : 0);
    if (score >= W.stopsFrom) return out({ tonight: 'stops', signs: 'no' });
    if (score >= s.waitsFrom) return s.stage === 'morning' ? out({ tonight: 'stops', signs: 'if' }) : out({ tonight: 'waits', signs: 'morning' });
    return out({ regardBy: -W.failedCosts });
  }
  if (s.act === 'right') {
    const score = s.regard - (s.blow ? W.blowSeenCosts : 0) + W.truthAdds + W.rightAdds + (s.handsWatch ? W.watchHandedAdds : 0);
    return score >= s.waitsFrom ? out({ tonight: 'stops', signs: 'if' }) : out({ regardBy: -W.failedCosts });
  }
  if (s.act === 'insult') return out({ regardBy: -W.insultCosts });
  return out({});
}
export const feels = (regard, by) => clamp(regard + by, -1, 1);
