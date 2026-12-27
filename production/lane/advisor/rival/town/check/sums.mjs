// The sums of a fight and of a chase, held against the bands of the plan (BLUEPRINT-01: FIT-P18, DP5-C02): `node check/sums.mjs [how many]`.
// Two against one stays deadly, a careful man wins most fights against one, a man who only hammers away loses most; half the chases are over soon.
// Where the plan gives one figure (79, 19 and 78 in a hundred) the band is fifteen to each side of it, twelve for the masher.
import { loadTown } from '../load.mjs';
import { begin } from '../rules/town.js';
import * as C from '../rules/contest.js';
const D = loadTown(), N = Number(process.argv[2] ?? 400), me = D.roles.me, bad = [], place = D.roles.ruin;
// the plan's figures are for men who do not fight for a living
const men = D.ids.filter((p) => p !== me && D.people[p].sex === 'm' && D.people[p].age < 60 && !D.people[p].fights && !D.roles.officers.includes(p)), won = (mine, k, care) => { let n = 0; for (let i = 0; i < N; i++) { const W = begin(D, 1 + (i % 40)); W.now = (3 + (i % 20)) * 1440 + 20 * 60; W.me.where = { at: place }; const l = []; for (let j = 0; l.length < k; j++) { const p = men[(i * 7 + j * 13) % men.length]; if (!l.includes(p) && !mine.includes(p)) l.push(p); } if (C.fight(W, D, { key: `sum|${care}|${k}|${mine.length}|${i}`, mine: [me, ...mine], theirs: l, care, at: place }).won) n++; } return Math.round((100 * n) / N); };
const row = (what, got, lo, hi) => { console.log(`${what}: ${got} in 100 (the plan: ${lo} to ${hi})`); if (got < lo || got > hi) bad.push(what); };
row('one man, a careful fighter', won([], 1, 'careful'), 64, 94); row('one man, a masher', won([], 1, 'careless'), 7, 31);
row('two men, a careful fighter', won([], 2, 'careful'), 15, 35); row('two men, a masher', won([], 2, 'careless'), 0, 10);
row('two against two, with his right hand beside him', won([D.roles.right_hand], 2, 'careful'), 63, 93); row('three men, a careful fighter', won([], 3, 'careful'), 0, 8);
const t = { foot: [], car: [] }; for (let i = 0; i < N; i++) { const W = begin(D, 1 + (i % 40)); W.now = (2 + (i % 40)) * 1440 + [11, 15, 21, 26][i % 4] * 60; W.me.where = { at: place }; const care = ['careful', 'plain', 'careless'][i % 3]; t.foot.push(C.run(W, D, { key: `sum|${i}`, start: 6, knows: 0.6, load: i % 2 === 0, officer: i % 5 < 2, care }).secs); t.car.push(C.drive(W, D, { key: `sum|${i}`, care, others: 0.6 }).secs); }
for (const k in t) { const l = t[k].sort((a, b) => a - b); console.log(`a chase by ${k}: half are over in ${l[N >> 1]} seconds, nine in ten in ${l[Math.floor(N * 0.9)]}`); }
console.log(bad.length ? 'OUTSIDE THE PLAN: ' + bad.join('; ') : 'All inside the plan.'); process.exit(bad.length ? 1 : 0);
