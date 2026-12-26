// What a model is told before it answers for one of the eleven: who he is, what he holds this minute and nothing else,
// what is settled, and how he sounds. The words are data (words/live.json). What comes back goes through the gate.
import { sheet, gate } from './gate.js';
import { roll } from './base.js';
import { tokens, fits, filled } from './stage.js';

const put2 = (text, fill) => text.replace(/\{([a-z]+)\}/g, (_, k) => fill[k] || '');
// Lines of his that are true on any day: nothing is asked of them, they claim nothing, and no name is filled in.
function sounds(S, D, who) {
  const N = D.numbers.talk, all = D.words.lines[who].filter((l) => !l.if && !l.c && !/(^|\.)ask\./.test(l.b) && !l.t.includes('{') && l.t.split(' ').length >= N.soundsFromWords);
  return all.map((l) => ({ t: l.t, at: roll(S.seed, 'sounds' + l.id, D.numbers) })).sort((a, b) => a.at - b.at).map((x) => x.t).filter((t) => gate(S, D, who, t).ok).slice(0, N.soundsAtMost);
}
// What he would say of the others and of the street, as it stands this minute.
function wouldSay(X, who) {
  const D = X.D, W = D.words.live, T = tokens(X, who), Y = Object.assign({}, X, { S: Object.assign({}, X.S, { faults: [] }) }), had = {}, out = [];
  for (const l of D.words.lines[who]) {
    const m = /(?:^|\.)ask\.([a-z]+)$/.exec(l.b), label = m && (D.people[m[1]] && m[1] !== who ? D.people[m[1]].name : W.about[m[1]]);
    if (!label || had[label] || !fits(l.if, T) || !fits(l.c, T)) continue;
    had[label] = true;
    out.push(label + ': ' + filled(Y, who, l.t));
  }
  return out;
}
export function liveBrief(S, D, who, words) {
  const W = D.words.live, P = sheet(S, D, who), T = tokens({ S, D, N: D.numbers, out: [] }, who), out = [];
  const fill = { name: P.name, now: P.now, day: W.days[T.wed ? 'wed' : 'thu'], calls: P.callsHim, speaks: P.speaks, wants: P.wants, never: P.never, hides: P.hides };
  const list = (head, lines) => lines.length && out.push([put2(head, fill)].concat(lines.map((l) => '- ' + l)).join('\n'));
  out.push(W.frame.map((l) => put2(l, fill)).concat(P.mood.map((m) => W.moods[m])).join('\n'));
  if (P.knows.length) list(W.knows, P.knows);
  else out.push(W.knowsNothing);
  list(W.decided, P.decided);
  list(W.street, wouldSay({ S, D, N: D.numbers, out: [] }, who));
  list(W.lately, P.lately);
  list(W.voice, sounds(S, D, who));
  out.push(W.how.join('\n'));
  return { who, brief: out.join('\n\n'), says: put2(W.says, { words }) };
}
