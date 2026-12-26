// What becomes of him when he loses, and of the town when somebody dies. He is never out of the game: he wakes somewhere,
// poorer, with hours gone. The dead stay dead: they are found, asked after, mourned on a day, and their matters pass on.
// Owns: dead.
import { DAY, dayOf } from './time.js';
import { note, use, plan, promise, chance } from './record.js';
import { where, send, alive } from './people.js';
import { move } from './purse.js';
import { like, kin, scare } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as B from './body.js';
import * as Mt from './matters.js';
export const start = (W) => { W.dead = {}; };
export const WIRE = {
  beaten: (W, D, lvl, e) => { const n = B.beatings(W, D.roles.me), at = W.me.where.at ?? W.me.where.from; if (W.me.where.act === 'in custody') return; use(W, 'fate.beaten'); if (lvl <= 1) { Me.clearSteps(W); Me.stay(W, 20, 'gets his breath'); return; } const to = lvl === 3 ? D.roles.infirmary : chance(W, `wakes|${W.now}`) < 0.5 ? D.roles.flat : D.roles.doctor_house, hrs = lvl === 3 ? 14 : 7; Me.carried(W, D, to, hrs * 60, 'laid up'); const by = n >= 3 && alive(W, D.roles.right_hand) ? D.roles.right_hand : null, e2 = note(W, { r: 'fate.wakes', k: 'wakes', who: D.roles.me, to: by, at: null, n: { place: to, hours: hrs, times: n }, b: [e], v: 2 }); if (to !== D.roles.flat) { const fee = lvl === 3 ? 0 : D.t['doctor.stitch_fee_pounds'] * 100; if (fee) move(W, { r: 'fate.doctor', k: 'stitched', who: D.roles.me, to: D.roles.doctor, n: { pence: Math.min(fee, W.money.tin) }, b: [e2], v: 1 }, [['tin', 'p:' + D.roles.doctor, Math.min(fee, W.money.tin)]]); use(W, 'fate.doctor'); } if (n >= 3) use(W, 'fate.third'); use(W, 'fate.wakes'); void at; },
  died: (W, D, p, by, e) => { if (W.dead[p]) return; let d = dayOf(W.now) + 4; while (d % 7 > 4) d++; W.dead[p] = { m: W.now, by, e }; for (const q of Mt.open(W)) if (q.by === p) Mt.shut(W, D, q, 'dead', e, 'an empty chair'); promise(W, { at: d * DAY + 660, what: 'funeral', who: p, place: D.roles.chapel, from: e, run: 'fate.funeral', a: { p } }); for (const q of kin(D, p, 0.5)) { like(W, q, by === D.roles.me && M.about(W, D, q, by, 4).length ? -0.3 : 0, e); } use(W, 'fate.death'); W.succeeds?.(W, D, p, e); plan(W, W.now + 12 * 60, 'fate.inquiry', { key: p, p, e }); },
  wrecked: (W, D, e) => { W.offRoad?.(W, D, W.me.carAt, e); },
};
export const RUN = {
  'fate.funeral': (W, D, a) => { const l = kin(D, a.p, 0.4).filter((p) => alive(W, p)).slice(0, 8).filter((p) => where(W, D, p).at === D.roles.chapel || send(W, D, p, D.roles.chapel, W.now, 60, 'at the funeral', 20) != null), here = W.me.where.at === D.roles.chapel, e = note(W, { r: 'fate.funeral', k: 'funeral', who: a.p, at: D.roles.chapel, n: { mourners: l, came: here || undefined }, settles: a.due, b: [W.dues[a.due].from], v: 2 }); use(W, 'fate.funeral'); if (here) for (const p of l) like(W, p, 0.05, e); },
  // a death that is nobody's yet is asked into: statements, and what links it
  'fate.inquiry': (W, D, a) => { const x = Object.values(W.deeds).find((q) => q.e === a.e || q.on === a.p && q.sev >= 1), k = x ? M.knowers(W, D, Object.keys(W.deeds).find((i) => W.deeds[i] === x), 4, 0.5) : [], e = note(W, { r: 'fate.inquiry', k: 'inquiry', who: D.roles.detective, to: a.p, n: { knowers: k.length }, b: [a.e], v: 2 }); use(W, 'fate.inquiry'); for (const p of k.slice(0, 2)) scare(W, D, p, 0.05); void e; },
};
