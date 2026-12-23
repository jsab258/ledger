// The constable. He knows what a caller told him, what he found, and what he is shown. He never says who told him.
// cause: 'victim' (the one who gave the name is the one he knocked down), 'named' (somebody gave him Frank's name), 'strong' (a man described, and blood on Frank's hand), 'weak'
// (a man described), 'none' (only the glass).
export function cause(s) {
  if (s.victim) return 'victim';
  if (s.named) return 'named';
  if (s.cut && (s.described || s.foundOnly)) return 'strong';
  return s.described ? 'weak' : 'none';
}
// What he does with one answer. s: { cause, act, watchOn, cut, warned, asked }
// does: 'takes' (to the station), 'pockets' (asks him to turn them out), 'hand' (asks about the hand), 'warns', 'notes', 'leaves'
export function officer(s) {
  if (s.act === 'hit' || s.act === 'shove') return { does: 'takes', hard: true, writes: 'struck an officer' };
  if (s.act === 'pay') return s.warned ? { does: 'takes', hard: false, writes: 'offered money twice' } : { does: 'warns', writes: 'offered money' };
  if (s.cause === 'victim') return { does: 'takes', hard: false, writes: 'taken on the word of the one he hit' };
  if (s.act === 'truth' || s.act === 'right') return { does: 'takes', hard: false, owned: true, writes: 'owned up' };
  if (s.act === 'pockets') return s.watchOn ? { does: 'takes', hard: false, writes: 'found on him' } : { does: 'leaves', writes: 'nothing on him' };
  if (s.act === 'run') return s.watchOn ? { does: 'takes', hard: false, writes: 'ran, and it was on him' } : { does: 'notes', writes: 'ran' };
  const asksFirst = !s.asked && (s.cause === 'named' || s.cause === 'strong');
  if (s.act === 'refuse' || s.act === 'nothing') return { does: 'notes', writes: s.act === 'refuse' ? 'would not turn out his pockets' : 'would not say' };
  if (asksFirst) return { does: s.cut && s.cause === 'strong' ? 'hand' : 'pockets', writes: s.act === 'blame' ? 'gave another name' : 'says he was in' };
  return { does: 'leaves', writes: s.act === 'blame' ? 'gave another name' : 'says he was in' };
}
// When he comes: minutes after a call, or on his next round past the glass.
export function comes(s, N) {
  if (s.calledMin !== undefined && s.calledMin !== null) return s.calledMin + (s.calledMin < N.constable.beatFrom ? N.constable.comesAfterMinutesEarly : N.constable.comesAfterMinutesOnBeat);
  const next = s.rounds.find((m) => m >= s.brokenMin);
  return next === undefined ? null : next;
}
