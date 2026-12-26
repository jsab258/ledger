// The call. A noise in the evening or at night wakes somebody nobody knows, and he rings for the police. The car comes if it is
// out on its round, or the constable if he is near. Whoever is still inside has a lamp at the window and four ways out; whoever has
// just gone may be met on the road. What was left lying is found the same night.
// Owns nothing: it writes into the record and hands on to memory and law.
import { minOf, isDark, clamp } from './time.js';
import { minutes, isOpen } from './map.js';
import { note, use, chance, plan, put } from './record.js';
import { where, send, alive } from './people.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as C from './contest.js';
import * as L from './law.js';
const r2 = (x) => Math.round(x * 100) / 100;
// how far it carried, and at what hour, says how likely somebody rings
const ears = (W, D, id, reach) => { const x = W.deeds[id], m = minOf(W.now), day = m > 420 && m < 1080; if (reach <= 0 || (day && D.place[x.at].kind !== 'home')) return; if (chance(W, `rings|${id}`) < clamp(reach / 90) * D.n.rings) plan(W, W.now + 1 + Math.round(chance(W, `dials|${id}`) * 3), 'call.rings', { key: id, d: id }); };
export const WIRE = { ears };
export const RUN = {
  'call.rings': (W, D, a) => { const x = W.deeds[a.d], o = D.place[x.at].off ? null : L.onRoad(W, D, x.at) ?? L.officer(W, D), e = note(W, { r: 'call.rings', k: 'rings', who: null, to: o, at: null, n: { place: x.at, deed: a.d }, b: [x.e], v: x.by === D.roles.me ? 1 : 0 }); use(W, 'call.rings'); if (!o) return; const w = where(W, D, o), arr = send(W, D, o, x.at, W.now + 1 + minutes(D, w.at ?? w.to, x.at, o === D.roles.patrol ? 'car' : 'foot'), 15, 'comes to a call', 60); if (arr != null) plan(W, arr, 'call.comes', { key: a.d, d: a.d, o, e }); },
  'call.comes': (W, D, a) => { const x = W.deeds[a.d], o = a.o, me = D.roles.me, care = x.care ?? 'plain'; if (!alive(W, o) || where(W, D, o).at !== x.at) return; const e = note(W, { r: 'call.comes', k: 'lamp', who: o, at: x.at, n: { deed: a.d }, b: [a.e], v: x.by === me ? 2 : 0 }); use(W, 'call.comes'); M.learn(W, D, o, { d: a.d, how: 'found', from: o, at: x.at, sure: 0.6, who: 0, e }); if (!x.looked && x.left) { M.markDeed(W, a.d, 'looked', W.now); plan(W, W.now + 4, 'law.looks', { key: a.d, d: a.d, o, e }); } if (x.by !== me || W.ask) return;
    if (W.me.where.at === x.at && W.me.where.act !== 'in custody') { Me.cut(W); put(W, { kind: 'lamp', who: o, at: x.at, opts: ways(W, D, x, care), a: { d: a.d, o, e, at: x.at, care } }); return; }
    const s = W.me.segs.filter((q) => q.from === x.at && q.b > x.m).at(-1), gone = s ? W.now - s.a : 99, cab = s?.by === 'car', see = D.n.met_leaving[care] * (gone <= 20 ? 1 : 0); if (s && chance(W, `met|${a.d}`) < see) { const n = note(W, { r: 'call.met', k: 'meets.him', who: o, to: me, at: null, n: { deed: a.d, cab: cab || undefined, mins: gone }, b: [e], v: 2 }); M.learn(W, D, o, { d: a.d, how: 'saw', from: o, at: null, sure: 0.6, who: cab && W.look?.strange > W.now ? 2 : cab || W.knows[o] ? 4 : 3, e: n }); use(W, 'call.met'); if (cab && W.look?.strange > W.now) use(W, 'cars.stranger'); } },
};
const still = (W, D, care) => clamp(0.35 + (isDark(D, W.now) ? 0.15 : 0) + 0.25 * (W.me.skill.quiet ?? 0) + { careful: 0.15, plain: 0, careless: -0.15 }[care]);
const ways = (W, D, x, care) => [{ id: 'over the back wall', f: { risk: 0.4, tag: 'chase' } }, { id: 'lie still', f: { risk: r2(1 - still(W, D, care)), mins: 25, tag: 'sly' } }, { id: 'walk out to him', f: { risk: isOpen(D, x.at, W.now) ? 0.3 : 0.6, tag: 'bold' } }, { id: 'hands where he can see them', f: { risk: 0.9, tag: 'lawful' } }];
export const ANSWER = {
  lamp: (W, D, ask, o, b) => { const a = ask.a, x = W.deeds[a.d], me = D.roles.me, base = { r: 'call.lamp', who: me, to: a.o, at: a.at, b: [a.e, b], v: 2 }; use(W, 'call.lamp');
    if (o.id === 'over the back wall') { const r = C.run(W, D, { key: `lamp|${a.d}`, officer: true, start: 6, knows: W.me.cased[a.at] ? 0.8 : 0.4, care: a.care }), e = note(W, { ...base, k: r.away ? 'gets.away' : 'run.down', n: { secs: r.secs, end: r.end, p: r.p, deed: a.d } }); if (!r.away) { L.custody(W, D, { d: a.d, e, o: a.o, ran: true }); return; } M.learn(W, D, a.o, { d: a.d, how: 'saw', from: a.o, at: a.at, sure: 0.5, who: isDark(D, W.now) ? 1 : 3, e }); Me.soon(W, [{ go: r.end === 'over the edge' ? D.roles.edge : D.roles.ruin, how: 'foot' }, { stay: 40, why: 'out of sight' }]); return; }
    if (o.id === 'lie still') { const p = r2(still(W, D, a.care)), ok = chance(W, `still|${a.d}`) < p, e = note(W, { ...base, k: ok ? 'lies.still' : 'is.found', n: { p, deed: a.d } }); use(W, 'contest.hide'); if (ok) { Me.stay(W, 25, 'lies still'); return; } L.custody(W, D, { d: a.d, e, o: a.o }); return; }
    if (o.id === 'walk out to him') { const r = C.lie(W, D, a.o, { key: `lamp|${a.d}`, sure: 0.6, fit: isOpen(D, a.at, W.now) ? 0.6 : -0.3 }), e = note(W, { ...base, k: r.ok ? 'talks.past' : 'not.believed', n: { p: r.p, deed: a.d } }); if (r.ok) { M.learn(W, D, a.o, { d: a.d, how: 'saw', from: a.o, at: a.at, sure: 0.4, who: 3, e }); return; } L.custody(W, D, { d: a.d, e, o: a.o }); return; }
    const e = note(W, { ...base, k: 'gives.himself.up', n: { deed: a.d } }); L.custody(W, D, { d: a.d, e, o: a.o }); void x; },
};
