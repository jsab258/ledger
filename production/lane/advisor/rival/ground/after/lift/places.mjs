// Does anybody stand in two places, or go on after he has left? Looked at after every step of both evenings.
import { evening, KIND_NAMES } from '../../check/players.mjs'; import { next } from '../../rules/days.js'; import { D, first } from './pair.mjs'; import { whereIs } from '../../rules/stage.js'; import { numbersOn } from '../../rules/push.js'; import { eventOf } from '../../rules/minds.js';
const FAR = ['air', 'ringing', 'count', 'fare', 'last', 'idle'], R = {}, inc = (k) => (R[k] = (R[k] || 0) + 1); const gaps = { Wed: [], Thu: [] }, byKind = {}; let undone = 0, stepTalks = {};
const watch = (day) => { let told = 0, last = null; return (S, a, out) => {
  const X = { S, D, N: numbersOn(S, D), out: [] };
  if (S.talk) { const w = whereIs(X, S.talk.who), f = S.frank.at; if (!(w === f || [w, f].every((p) => ['mickeys', 'rank'].includes(p)) || w === 'the beat' || f === 'car')) inc(day + ' talks to somebody who is elsewhere: ' + S.talk.who + ' ' + S.talk.mode + ' (he at ' + f + ', the other ' + w + ')'); }
  for (const V of [S.told, S.past ? S.past.told : []]) for (const t of V) if (t.min > (last === null ? -1e9 : last) && S.day) for (const w of [t.a, t.b]) { const P = S.people[w]; if (P && P.gone && t.min > P.gone) inc('told after he had left: ' + w); if (P && P.put && S.heads.some((h) => h.with === w && h.state !== 'set' && h.hour <= t.min && P.put.until >= t.min) && t.min > 1035 && !['his own'].includes(t.where)) inc('tells at ' + t.where + ' while he stands at Mickey\'s: ' + w); }
  last = S.min;
  for (const o of out) if (o.do === 'say' && S.day && S.people[o.who] && S.people[o.who].gone && S.people[o.who].gone < S.min - 1) inc('speaks after he has left: ' + o.who + ' ' + o.line);
}; };
const stretch = (log, from) => { let at = from, big = 0, m = from, quiet = [0, 0]; for (const l of log) for (const o of l.out) { if (o.do === 'clock' && o.min) m = o.min; if ((o.do === 'say' && o.who !== 'frank') || o.do === 'skip') { const w = m - at - Math.max(0, Math.min(m, 1935) - Math.max(at, 1380)); if (w > 30) { const e = Math.max(0, Math.min(m, 1380) - Math.min(at, 1380)); quiet[0] += e; quiet[1] += w - e; } at = m; } } return quiet; };
for (const k of KIND_NAMES) for (let s = 1; s <= 6; s++) {
  const a = evening(k, s, D, { opening: s % 3, each: watch('Wed') }); if (!a.S.over) continue; const b = evening(k, s, D, { from: next(a.S, D), first: first(k), each: watch('Thu') });
  gaps.Wed.push(stretch(a.log, 1020)); gaps.Thu.push(stretch(b.log, 1035)); undone += b.S.heads.filter((h) => h.undone).length;
  const n = (log) => log.reduce((x, l) => x + l.out.filter((o) => o.do === 'say' && o.who !== 'frank').length, 0); (byKind[k] = byKind[k] || []).push(n(a.log) + '/' + n(b.log));
  const st = b.log.reduce((x, l) => x + l.out.filter((o) => o.do === 'talk' && o.open && o.mode === 'step').length, 0); if (st) stepTalks[k + s] = st;
  if (b.S.faults.length) console.log('fault', k, s, JSON.stringify(b.S.faults));
}
console.log(R); const mean = (l) => [0, 1].map((i) => Math.round(l.reduce((x, y) => x + y[i], 0) / l.length)).join(' of the evening and of the next day '); console.log('minutes in stretches of over half an hour with not a word said to him (awake, five to bedtime and next day): first', mean(gaps.Wed), 'second', mean(gaps.Thu)); console.log('lies undone by gossip', undone); console.log(byKind, stepTalks);
