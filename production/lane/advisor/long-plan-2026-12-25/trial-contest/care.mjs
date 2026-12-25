import { begin, act, tick, where, placeOf, ACT, SHOW } from './town.mjs';
import fs from 'node:fs';
const KN = { sheila_dunn: 1, ron_kirby: 1, darren_milner: 1, pauline_kitching: 1, kevin_needham: 1, terry_hodgson: 1, ada_vane: 1 }; // who knows the player at the start: data, as in the blueprint
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const WEEK = [[8.5, 'mickeys'], [10, 'laveracks'], [11, 'mickeys'], [12, 'caff'], [13, 'rank_mickeys'], [15, 'newsagent'], [16, 'rank_mickeys'], [18, 'mickeys'], [19, 'phone_parade'], [20, 'adas'], [21, 'mickeys']];
function frank(S) { const h = (S.min % 1440) / 60; const w = WEEK.findLast(x => x[0] <= h) ?? WEEK.at(-1); const p = placeOf(w[1]) ?? placeOf('mickeys'); S.frank.p = { x: p.x + 2, y: p.y + 1.5 }; S.frank.in = h < 8.5 || h > 22 ? null : w[1]; if (h < 8.5 || h > 22.5) S.frank.p = { x: -9e3, y: 0 }; }
// find moments in the town's own week where some people stand about, anywhere
function moments(seed) { const S = begin(seed, KN), out = []; for (let d = 1; d < 4; d++) for (let h = 9; h < 23; h += 0.5) { S.min = d * 1440 + h * 60; const W = Object.values(S.people).map(P => ({ P, w: where(S, P) })).filter(q => q.w.awake && (q.w.out || q.w.window) && q.w.x > -999); for (const q of W) { const near = W.filter(r => dist(r.w, q.w) < 32); if (near.length >= 3 && near.length <= 7) out.push({ min: S.min, p: { x: q.w.x + 4, y: q.w.y + 3 }, street: q.w.s, n: near.length }); } } return out; }
// Where in the town does care pay? For every door on the map, five evenings, every quarter of an hour from 18.00 to 05.00: who would catch him, loud and quiet.
const M = JSON.parse(fs.readFileSync('/home/claude/lane/production/lane/blueprint/data/map.json')), P = JSON.parse(fs.readFileSync('/home/claude/lane/production/lane/blueprint/data/places.json')).places;
import { lightAt } from './town.mjs';
const S = begin(1, KN); const doors = M.doors.filter(d => d.x !== undefined); const res = [];
for (const d of doors) { const p = { x: d.x, y: d.y }; let slots = [];
  for (let day = 2; day < 6; day++) for (let q = 72; q < 116; q++) { S.min = day * 1440 + q * 15; let loud = 0, quiet = 0, home = 0; const L = lightAt(p, S.min);
    for (const id in S.people) { const w = where(S, S.people[id]); if (w.x < -999) continue; const m = dist(w, p); if (m > 60) continue; const eyes = w.awake && (w.out || w.window); const sees = eyes && m <= 18 * Math.max(L, .3); const inHere = !w.out && m < 5; if (inHere) home++; if (sees) { loud++; quiet++; } else if (m < 45 * (w.out ? 1 : .5)) loud++; else if (0) quiet++; if (!sees && m < 10 * (w.out ? 1 : .5) && (w.awake || m < 4)) quiet++; }
    slots.push({ loud, quiet, home }); }
  const n = slots.length, ql = slots.filter(s => s.loud === 0).length / n, qq = slots.filter(s => s.quiet === 0 && s.home === 0).length / n; let best = 0, run = 0; for (const s of slots) { run = s.quiet === 0 && s.home === 0 ? run + 1 : 0; best = Math.max(best, run); }
  res.push({ id: d.id, street: d.street, careless: ql, careful: qq, longest: best * 15 }); }
const c = f => res.filter(f).length; console.log('doors', res.length);
console.log('nobody ever catches even a careless man (no risk):', c(r => r.careless > .85));
console.log('even the careful man never finds a free half hour (no chance):', c(r => r.longest < 30));
console.log('care decides (careless caught at least half the time, careful has a free half hour or more, but not always):', c(r => r.careless < .5 && r.longest >= 30 && r.careful < .95));
console.log('the rest:', res.length - c(r => r.careless > .85) - c(r => r.longest < 30) - c(r => r.careless < .5 && r.longest >= 30 && r.careful < .95 ));
const by = {}; for (const r of res) (by[r.street] ??= []).push(r); for (const s in by) console.log(s, by[s].length, 'doors; care decides at', by[s].filter(r => r.careless < .5 && r.longest >= 30 && r.careful < .95).length, '; no risk', by[s].filter(r => r.careless > .85).length, '; no chance', by[s].filter(r => r.longest < 30).length);
