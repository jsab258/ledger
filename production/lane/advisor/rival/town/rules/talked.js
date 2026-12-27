// Somebody has given him away, and he has been told who. He can have it out with that person: ask why, stop a week's money, send him
// off, frighten him, pay him to forget it, or let him carry something false to the other side. Whoever has promised to hold his tongue
// holds it for a while; if he talks again, that is known too.
// Owns: talked (who gave him away, to whom, over what, and what came of it).
import { DAY } from './time.js';
import { note, use, chance, put } from './record.js';
import { where, alive, asleep, hold } from './people.js';
import { spend, onHim } from './purse.js';
import { like, scare, refuses } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
export const start = (W) => { W.talked = {}; };
const close = (W, D, p) => D.roles.firm.includes(p) || D.roles.friends.includes(p) || !!W.crew.men[p] || p === D.roles.fence || W.firm.cars.some((c) => c.day === p || c.night === p) || (W.regard[p] >= 0.4 && !W.firmOf?.(W, D, p));
const paidBy = (W, p) => W.crew.men[p]?.wage ?? 0;
// he hears at a table, or in a cab, from whom the other has it
export function gaveAway(W, D, p, d, to, e) { if (!p || p === D.roles.me || p === to || !D.people[p] || !alive(W, p) || D.roles.officers.includes(p) || W.deeds[d].on === p || D.roles.firm.includes(to) || W.crew.men[to] || !close(W, D, p) || !M.has(W, p, d)) return; const old = W.talked[p]; if (old && !old.how) return; if (old?.d === d) return; W.talked[p] = { d, to, e, m: W.now, n: (old?.n ?? 0) + 1, how: null, until: old?.until ?? 0, broke: (old?.until > W.now) || undefined }; use(W, 'talked.heard'); if (old?.until > W.now) use(W, 'talked.again'); }
export const holdsTongue = (W, p) => W.talked[p]?.until > W.now;
const free = (W, D, p) => { const w = where(W, D, p, W.now + 15); return w.at && !w.kept && !w.side && !D.place[w.at].off && !asleep(W, D, p) && alive(W, p) ? w.at : null; };
export const OFFERS = [(W, D) => { if (W.nextWord(W) - W.now < 50) return []; const p = Object.keys(W.talked).filter((q) => !W.talked[q].how && W.now - W.talked[q].m < 7 * DAY && !refuses(W, q) && !(W.me.did['talked|' + q] > W.now - 8 * 60) && free(W, D, q)).sort((a, b) => W.talked[b].m - W.talked[a].m || (a < b ? -1 : 1))[0]; if (!p) return []; return [{ id: 'has it out with ' + p, do: 'talked.goes', a: { p }, f: { mins: 20, know: 0.7, risk: -0.09, tag: 'bold' } }]; }];
export const DO = { 'talked.goes': (W, D, a, b) => { Me.mark(W, 'talked|' + a.p); const at = free(W, D, a.p); if (!at) { Me.stay(W, 5, 'waits'); return; } Me.steps(W, [{ go: at }, { run: 'talked.sits', a: { p: a.p, b } }]); } };
export const RUN = {
  'talked.sits': (W, D, a) => { const p = a.p, x = W.talked[p], w = where(W, D, p); if (!x || x.how || w.at !== W.me.where.at || W.ask || asleep(W, D, p)) { Me.stay(W, 5, 'looks in'); return; } hold(W, D, p, W.now + 20, 'has it out with him'); const wage = paidBy(W, p), t = D.people[p].temper, price = (p === D.roles.fence ? 2 : 1) * (1000 + 500 * Math.round(4 * t.greed)), can = onHim(W) >= price;
    put(W, { kind: 'talked', who: p, at: w.at, a: { p, b: a.b, price }, opts: [{ id: 'ask why', f: { know: 0.8, warm: 0.02, risk: -0.03, tag: 'open' } }, ...(wage ? [{ id: 'dock the week', f: { gain: wage, warm: -0.05, risk: -0.02, tag: 'cold' } }, { id: 'send off', f: { gain: 300, warm: -0.05, risk: 0.1, tag: 'cold' } }] : []), ...(can && t.greed >= 0.4 ? [{ id: 'pay to forget it', f: { gain: -price, risk: -0.09, tag: 'pay' } }] : []), { id: 'a hand on the collar', f: { hurt: 0.04, heat: 0.08, warm: -0.05, risk: -0.05, tag: 'violent' } }, ...(W.foe?.plan && !W.talked[p].broke && (W.regard[p] >= 0.35 || wage) ? [{ id: 'let them have something false', f: { gain: 900, risk: 0.03, tag: 'sly' } }] : []), { id: 'nothing said', f: { risk: 0.04, tag: 'mild' } }] }); },
};
// for some days nothing of his passes that person's lips
const hushes = (W, D, p, e, days) => { W.talked[p].until = W.now + days * DAY; for (const h of W.holds[p] ?? []) if (W.deeds[h.d].by === D.roles.me && !h.hush && h.d !== W.talked[p].d) M.markHold(W, p, h.d, 'hush', e); use(W, 'talked.hush'); };
export const ANSWER = {
  talked: (W, D, ask, o, b) => { const p = ask.who, me = D.roles.me, x = W.talked[p], t = D.people[p].temper, h = M.has(W, p, x.d), was = W.log[W.index[h?.e]]?.k, why = t.greed >= 0.65 ? 'paid' : was === 'asks' || t.nerve < 0.4 ? 'pressed' : t.law >= 0.65 ? 'the law' : 'slipped'; x.how = o.id;
    let ok = true; const keeps = o.id === 'ask why' && p !== D.roles.fence && W.regard[p] >= 0.35; if (o.id === 'let them have something false') ok = chance(W, `false|${p}|${x.d}`) < 0.3 + 0.45 * W.regard[p] + 0.2 * W.fear[p]; const base = { r: 'talked.out', k: 'has.it.out', who: me, to: p, at: ask.at, n: { how: o.id, deed: x.d, whom: x.to, why, loath: !ok || undefined, keeps: keeps || undefined, free: (o.id === 'ask why' && !keeps) || undefined, again: x.broke }, knows: [x.d], b: [x.e, ask.a.b, b], v: 2 };
    let e = null; if (o.id === 'pay to forget it') e = spend(W, base, ask.a.price, 'p:' + p, { dirty: true }); e ??= note(W, base); x.done = e; use(W, 'talked.out'); Me.stay(W, 12, 'has it out with somebody');
    if (o.id === 'ask why') { like(W, p, 0.05, e); if (keeps) hushes(W, D, p, e, 7); return; }
    if (o.id === 'pay to forget it') { like(W, p, 0.04, e); hushes(W, D, p, e, 18); return; }
    if (o.id === 'dock the week') { W.docks?.(W, D, p, e); like(W, p, -0.1, e); hushes(W, D, p, e, 14); return; }
    if (o.id === 'send off') { like(W, p, -0.2, e); W.leaves?.(W, D, p, e); return; }
    if (o.id === 'a hand on the collar') { W.newDeed(W, D, { k: 'threat', by: me, on: p, at: ask.at, sev: 0.3, e }); scare(W, D, p, 0.45); like(W, p, -0.15, e); hushes(W, D, p, e, 21); return; }
    if (o.id === 'let them have something false') { use(W, 'talked.false'); if (ok) { hushes(W, D, p, e, 10); W.foeOff?.(W, D, 'wrong door', e); } else like(W, p, -0.05, e); return; }
  },
};
export const WIRE = { gaveAway, holdsTongue };
