// Does Thursday differ because of Wednesday, and only where it should? The same Wednesday twice, once with the window put in and
// once with it left whole; then the same quiet Thursday after both (he sits in Mickey's, answers "no", goes to bed at eleven).
import { evening, KIND_NAMES } from '../../check/players.mjs'; import { next } from '../../rules/days.js'; import { step } from '../../rules/evening.js'; import { D } from './pair.mjs';
const thursday = (E) => { // one fixed Thursday: nothing he does hangs on what he meets
  let r = next(E, D), S = r.state, m = S.min; const out = r.out.map((o) => [S.min, o]), feed = (i) => { r = step(S, i, D); S = r.state; for (const o of r.out) { if (o.do === 'clock' && o.min) m = Math.round(o.min); out.push([m, o]); } };
  let g = 0; while (!S.over && g++ < 900) { if (S.talk) { const c = r.out.filter((o) => o.do === 'choices').pop().talk, x = c.find((y) => y.id === 'day.no') || c.find((y) => y.leave) || c[c.length - 1]; feed({ choose: x.id }); } else if (S.min >= 1380 && S.min < 1800 && S.frank.at === 'mickeys' && !S.frank.asleep) feed({ hands: 'sleep' }); else feed({ until: S.min + 30 }); }
  return { S, out: out.filter(([, o]) => !['clock', 'choices', 'purse'].includes(o.do) && !(o.do === 'say' && o.who === 'frank')).map(([m, o]) => m + ' ' + [o.do, o.who || o.thing || o.what || '', o.line || o.what || o.is || o.mode || '', o.open === undefined ? '' : o.open].join(' ')) };
};
// the same Wednesday with the window taken out of it and nothing else: the record, what is held of it, what was resolved about it, the glass and what is owed for it
const without = (E) => { const S = JSON.parse(JSON.stringify(E)), of = new Set(S.events.filter((e) => e.kind === 'window').map((e) => e.id)), rel = (h) => of.has(h.ev) || ['owned'].includes(h.kind); for (const w in S.holds) S.holds[w] = S.holds[w].filter((h) => !rel(h) && !(h.because || []).some((b) => E.holds[w].some((x) => x.id === b && rel(x)))); S.events = S.events.filter((e) => !of.has(e.id)); for (const w in S.resolve) if (of.has(S.resolve[w].ev)) delete S.resolve[w]; Object.assign(S.things, { window: 'whole', watch: 'window', deed: null, brokeAt: null }); for (const d of ['broke', 'signed', 'signednamed', 'signed:ada', 'signed:peart', 'square', 'glasspaid', 'glasspart', 'glassowed', 'arrested']) delete S.did[d]; S.owed = S.owed.filter((o) => o.what !== 'glass'); return S; };
const quietDiff = {}, T = {}, inc = (k) => (T[k] = (T[k] || 0) + 1), kinds = {}; let n = 0, same = 0, noheads = 0, a0 = 0;
for (const k of KIND_NAMES) for (let s = 1; s <= 12; s++) {
  const A = evening(k, s, D, { opening: s % 3 }); if (!A.S.did.broke || !A.S.over) continue;
  const B = process.argv[2] === 'played' ? evening(k, s, D, { opening: s % 3, whole: true }) : { S: without(A.S) };
  // everything but the window equal: what he has done to people, his purse and what was said are taken from A, only the window's own marks from B
  const a = thursday(A.S), b = thursday(B.S), a2 = thursday(A.S); n++; if (a.out.join() !== a2.out.join()) a0++;
  const d1 = a.out.filter((x) => !b.out.includes(x)), d2 = b.out.filter((x) => !a.out.includes(x)); if (!d1.length && !d2.length) same++;
  if (!a.S.heads.length) { noheads++; for (const x of d1.concat(d2)) { const y = x.replace(/^\d+ /, ''); quietDiff[y] = (quietDiff[y] || 0) + 1; } }
  for (const [l, d] of [['only after a window', d1], ['only after none', d2]]) for (const x of d) { const y = x.replace(/^\d+ /, '').replace(/\.\d+\b/, ''); (kinds[l] = kinds[l] || {})[y] = (kinds[l][y] || 0) + 1; }
  inc('heads after a window: ' + a.S.heads.length); inc('heads after none: ' + b.S.heads.length);
}
console.log(n, 'Wednesdays played twice; Thursday the same to the letter in', same, '; the same Thursday run twice came out different in', a0, '; a window and yet no matter in', noheads); console.log(JSON.stringify(T)); console.log('where no matter came of it, all that differs:', JSON.stringify(quietDiff));
for (const l in kinds) console.log('\n' + l + '\n' + Object.entries(kinds[l]).sort((x, y) => y[1] - x[1]).slice(0, 45).map((x) => '  ' + x[1] + ' x ' + x[0]).join('\n'));
