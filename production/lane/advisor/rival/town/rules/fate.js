// What becomes of him when he loses, and of the town when somebody dies. He is never out of the game: he wakes somewhere,
// poorer, with hours gone. The dead stay dead: they are found, asked after, mourned on a day, and their matters pass on.
// Owns: dead.
import { DAY, dayOf } from './time.js';
import { metres } from './map.js';
import { note, use, plan, promise, chance } from './record.js';
import { where, send, alive } from './people.js';
import { move } from './purse.js';
import { like, kin, scare } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as B from './body.js';
import * as Mt from './matters.js';
export const start = (W) => { W.dead = {}; };
export const found = (W, p) => { if (W.dead[p]) W.dead[p].found = true; };
export const WIRE = {
  beaten: (W, D, lvl, e) => { const n = B.beatings(W, D.roles.me), at = W.me.where.at ?? W.me.where.from; if (W.me.where.act === 'in custody') return; use(W, 'fate.beaten'); if (lvl <= 1) { Me.clearSteps(W); Me.stay(W, 20, 'gets his breath'); return; } const to = lvl === 3 ? D.roles.infirmary : chance(W, `wakes|${W.now}`) < 0.5 ? D.roles.flat : D.roles.doctor_house, hrs = lvl === 3 ? 14 : 7; Me.carried(W, D, to, hrs * 60, 'laid up'); if (!W.me.nocar) Me.set(W, 'carAt', to); const by = n >= 3 && alive(W, D.roles.right_hand) ? D.roles.right_hand : null, e2 = note(W, { r: 'fate.wakes', k: 'wakes', who: D.roles.me, to: by, at: null, n: { place: to, hours: hrs, times: n }, b: [e], v: 2 }); if (to !== D.roles.flat) { const fee = lvl === 3 ? 0 : D.t['doctor.stitch_fee_pounds'] * 100; if (fee) move(W, { r: 'fate.doctor', k: 'stitched', who: D.roles.me, to: D.roles.doctor, n: { pence: Math.min(fee, W.money.tin) }, b: [e2], v: 1 }, [['tin', 'p:' + D.roles.doctor, Math.min(fee, W.money.tin)]]); B.mend(W, D.roles.me); use(W, 'fate.doctor'); use(W, 'body.mend'); } if (n >= 3) use(W, 'fate.third'); use(W, 'fate.wakes'); void at; },
  died: (W, D, p, by, e) => { if (W.dead[p]) return; let d = dayOf(W.now) + 4; while (d % 7 > 4) d++; const dd = Object.keys(W.deeds).filter((k) => W.deeds[k].on === p).sort((a, b) => W.deeds[b].m - W.deeds[a].m)[0] ?? null, x0 = dd && W.deeds[dd]; W.dead[p] = { m: W.now, by, e, d: dd, at: x0?.at ?? null, found: !x0 || M.knowers(W, D, dd, 0, 0).some((q) => q !== by && q !== p && alive(W, q) && ['saw', 'found'].includes(M.has(W, q, dd)?.how)), moved: false }; for (const q of Mt.open(W)) if (q.by === p) Mt.shut(W, D, q, 'dead', e, 'an empty chair'); promise(W, { at: d * DAY + 660, what: 'funeral', who: p, place: D.roles.chapel, from: e, run: 'fate.funeral', a: { p } }); for (const q of kin(D, p, 0.5)) { like(W, q, by === D.roles.me && M.about(W, D, q, by, 4).length ? -0.3 : 0, e); } use(W, 'fate.death'); W.succeeds?.(W, D, p, e); W.killing?.(W, D, p, by, e, dd); },
  wrecked: (W, D, e) => { W.offRoad?.(W, D, W.me.carAt, e); },
  // the dead man nobody has found is taken somewhere else: he is missed instead of mourned, for a while
  moveBody: (W, D, p, e) => { const x = W.dead[p]; if (!x || x.moved || x.found) return false; x.moved = e; x.at = D.roles.ruin; M.untrace(W, x.d); plan(W, W.now + 5 * DAY, 'fate.missed', { key: p, p, e }); use(W, 'fate.moved'); return true; },
};
export const RUN = {
  // out of the infirmary: thinner, with a stick, and he has had time to think
  'body.out': (W, D, a) => { if (!alive(W, a.who)) return; const e = note(W, { r: 'fate.out', k: 'comes.out', who: a.who, at: where(W, D, a.who).at, n: { place: D.roles.infirmary }, b: [a.e], v: 1 }); use(W, 'fate.out'); const x = Object.values(W.deeds).filter((q) => q.on === a.who && q.sev >= 0.5).sort((p, q) => q.m - p.m)[0]; if (x && x.by && x.by !== a.who && M.has(W, a.who, x.id)?.who === 4 && D.people[a.who].temper.grudge >= 0.45) Mt.pushOn(W, D, a.who, x.id, e); },
  'fate.missed': (W, D, a) => { const k = kin(D, a.p, 0.4).find((p) => alive(W, p)); const e = note(W, { r: 'fate.missed', k: 'missed', who: k ?? D.roles.window, to: a.p, n: { place: D.people[a.p].home }, b: [a.e], v: 2 }); use(W, 'fate.missed'); if (chance(W, `foundlate|${a.p}`) < 0.4) { W.dead[a.p].found = true; use(W, 'fate.foundlate'); } void e; },
  'fate.funeral': (W, D, a) => { const near = D.ids.filter((p) => p !== a.p && p !== D.roles.me).sort((p, q) => metres(D, D.people[p].home, D.people[a.p].home) - metres(D, D.people[q].home, D.people[a.p].home) || (p < q ? -1 : 1)).slice(0, 5), l = [...new Set([...kin(D, a.p, 0.4), ...(D.roles.officers.includes(a.p) ? D.roles.officers : []), ...near])].filter((p) => alive(W, p)).slice(0, 8).filter((p) => where(W, D, p).at === D.roles.chapel || send(W, D, p, D.roles.chapel, W.now, 60, 'at the funeral', 20) != null), here = W.me.where.at === D.roles.chapel, e = note(W, { r: 'fate.funeral', k: 'funeral', to: a.p, at: D.roles.chapel, here: l.filter((p) => where(W, D, p).at === D.roles.chapel), n: { mourners: l, walk: l.length || undefined, came: here || undefined }, settles: a.due, b: [W.dues[a.due].from], v: 2 }); use(W, 'fate.funeral'); if (here) for (const p of l) like(W, p, 0.05, e); },
};
export { scare };
