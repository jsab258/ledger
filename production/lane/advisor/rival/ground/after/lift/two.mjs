// Two windows in one evening: does it run, and whose is spoken of?
import { loadData } from '../../check/load.mjs';
import { begin, step } from '../../rules/evening.js';
import { play } from '../../play/standin.js';
import { heldBy } from '../../rules/minds.js';
const D = loadData(); let S = begin(D, 3, { open: ['ritas', 'pearts', 'adas'] }).state, last;
const one = (a) => { const r = play(step, S, a, D); S = r.state; last = r.out; let g = 0; while (S.talk && g++ < 9) { const c = last.filter((o) => o.do === 'choices').pop().talk, x = c.find((y) => y.leave) || c[c.length - 1]; const q = play(step, S, { choose: x.id }, D); S = q.state; last = q.out; } };
const until = (m) => { let g = 0; while (S.min < m && g++ < 200 && !S.over) one({ until: m }); };
until(1180);
for (const p of ['pearts', 'ritas', 'adas']) { one({ go: p }); one({ hands: 'break', on: 'window', how: 'coat' }); one({ go: 'mickeys' }); until(S.min + 5); }
until(1450); one({ hands: 'sleep' }); until(2490);
console.log('over', S.over, 'windows', S.things.window, JSON.stringify(S.sites), 'faults', S.faults.length);
for (const w in S.holds) console.log(w, S.holds[w].filter((h) => h.kind === 'window').map((h) => S.events.find((e) => e.id === h.ev).at + ' ' + h.how).join(', '));
