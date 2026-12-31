// A cell is not the end of a day. He has one telephone call: whoever he rings asks for him at the counter, if he thinks enough of him,
// and takes one errand away again. And whoever sits in the next cell knocks on the wall.
// Owns: bars (whom he rang, who knocked, for this stay).
import { DAY, minOf } from './time.js';
import { note, use, plan, put, openDue } from './record.js';
import { where, send, alive, asleep } from './people.js';
import { like } from './bonds.js';
import { tells } from './life.js';
export const start = (W) => { W.bars = { rang: null, came: null, wall: null }; };
const inside = (W, D) => W.me.where.at === D.roles.station && W.me.where.act === 'in custody';
const his = (W, D) => [...new Set([D.roles.right_hand, ...D.roles.firm, ...Object.keys(W.crew.men), ...D.roles.friends])].filter((p) => p !== D.roles.me && alive(W, p) && !D.roles.officers.includes(p));
// who could be rung now: somebody of his who is up, and sits by a telephone or in the office
const near = (W, D) => his(W, D).filter((p) => { const w = where(W, D, p); return w.at && !w.kept && !D.place[w.at].off && !asleep(W, D, p) && W.hasLine?.(W, D, p, w.at); }).sort((a, b) => W.regard[b] - W.regard[a] || (a < b ? -1 : 1)).slice(0, 3);
// the hours he will miss: whoever waits for him then
const missed = (W, D) => Object.values(W.dues).filter((d) => d.what === 'head' && openDue(W, d.id) && d.at > W.now + 60 && d.at < W.me.until + 30 && W.me.keeps[d.id] && d.a?.id && W.matters[d.a.id]?.open && !d.a.blind && !d.a.man).sort((a, b) => a.at - b.at).slice(0, 2);
export const RUN = {
  'bars.call': (W, D, a) => { if (!inside(W, D) || W.me.until - W.now < 100 || (W.weeks && W.bars.m > W.now - 16 * 60)) return; const x = minOf(W.now), again = (m) => { if (a.t < 6 && W.now + m < W.me.until - 100) plan(W, W.now + m, 'bars.call', { ...a, t: a.t + 1 }); }; if (W.ask) { again(15); return; } if (x < 450 || x > 1320) { again(x > 1320 ? DAY - x + 455 : 455 - x); return; } const l = near(W, D); if (!l.length) { again(60); return; }
    put(W, { kind: 'onecall', who: null, at: D.roles.station, a: { e: a.e }, opts: [...l.map((p) => ({ id: 'ring ' + p, a: { p }, f: { gain: Math.round(400 + 900 * W.regard[p]), know: 0.4, tag: 'send' } })), { id: 'ring nobody', f: { gain: 0, tag: 'cold' } }] }); },
  // he is out before whoever he rang could be there, or that one never came: he hears it as he goes
  'bars.missed': (W, D, a) => { if (inside(W, D)) { if ((a.n ?? 0) < 6) plan(W, W.me.until + 2, 'bars.missed', { ...a, n: (a.n ?? 0) + 1 }); return; } if (!alive(W, a.p)) return; const e = note(W, { r: 'bars.missed', k: 'no.comer', who: a.p, to: D.roles.me, at: null, n: { why: a.why }, b: [a.e], v: 1 }); if (a.why === 'out') like(W, a.p, 0.02, e); use(W, 'bars.missed'); },
  'bars.comes': (W, D, a) => { const p = a.p, w = where(W, D, p), late = () => { note(W, { r: 'bars.comes', k: 'no.comer', who: p, at: null, n: { why: w.kept ? 'held' : 'late' }, c: ['p:' + D.roles.me], b: [a.e], v: 1 }); }; if (!inside(W, D)) return; const arr = w.kept || !w.at ? null : send(W, D, p, D.roles.station, W.now + 5, 25, 'asks for him at the counter', 90); if (arr == null || arr > W.me.until - 15) { if (W.face) plan(W, W.me.until + 2, 'bars.missed', { key: a.key, e: a.e, p, why: arr != null ? 'out' : w.kept ? 'held' : 'late' }); else late(); return; } plan(W, arr + 1, 'bars.sits', { key: a.key, e: a.e, p, t: 0 }); },
  'bars.sits': (W, D, a) => { const p = a.p; if (!inside(W, D) || where(W, D, p).at !== D.roles.station) return; if (W.ask) { if (a.t < 3) plan(W, W.now + 6, 'bars.sits', { ...a, t: a.t + 1 }); return; } W.bars.came = p; use(W, 'bars.sits'); const can = !!W.stand?.(W, D), P = W.planMissed?.(W, D);
    put(W, { kind: 'bars', who: p, at: D.roles.station, a: { e: a.e }, opts: [...(can ? missed(W, D).map((d) => ({ id: 'somebody to ' + d.who, a: { due: d.id, p: d.who }, f: { gain: 900, risk: -0.05, tag: 'send' } })) : []), ...(can && P ? [{ id: 'a man at their hour', a: { plan: true }, f: { gain: 1200, tag: 'send' } }] : []), { id: 'what is being said', f: { know: 1, tag: 'plain' } }, { id: 'home, and mind the cars', f: { gain: 200, warm: 0.03, tag: 'mild' } }] }); },
  // the next cell
  'bars.knocks': (W, D, a) => { if (!inside(W, D) || W.me.until - W.now < 20) return; const p = D.ids.find((q) => { const w = where(W, D, q); return q !== D.roles.me && w.at === D.roles.station && w.kept && alive(W, q) && !D.roles.officers.includes(q); }), x = minOf(W.now); if (!p || W.ask || x < 360) { if (a.t < 8) plan(W, W.now + 55, 'bars.knocks', { ...a, t: a.t + 1 }); return; } W.bars.wall = p; use(W, 'bars.wall'); put(W, { kind: 'wall', who: p, at: D.roles.station, a: { e: a.e }, opts: [{ id: 'talk to him', f: { know: 0.8, warm: 0.04, tag: 'open' } }, { id: 'let him knock', f: { tag: 'cold' } }] }); },
};
export const ANSWER = {
  onecall: (W, D, ask, o, b) => { const me = D.roles.me, p = o.a?.p ?? null, ok = p && W.regard[p] >= 0.2, e = note(W, { r: 'bars.call', k: 'one.call', who: me, to: p, at: D.roles.station, n: { ok: ok || undefined, deaf: (p && !ok) || undefined, phone: true }, b: [ask.a.e, b], v: 2 }); W.bars.rang = p; if (W.weeks) W.bars.m = W.now; use(W, 'bars.call'); if (!p) return; if (!ok) { use(W, 'bars.alone'); return; } plan(W, W.now + 8, 'bars.comes', { key: e, e, p }); },
  bars: (W, D, ask, o, b) => { const me = D.roles.me, p = ask.who, how = o.a?.due ? 'somebody' : o.id, e = note(W, { r: 'bars.sits', k: 'bars.sits', who: p, to: me, at: D.roles.station, n: { how, of: o.a?.p, hour: o.a?.due ? W.dues[o.a.due].at : undefined, plan: o.a?.plan ? W.planMissed?.(W, D)?.at : undefined }, b: [ask.a.e, b], v: 2 }); like(W, p, how.startsWith('home') ? 0.04 : 0.02, e); if (o.a?.due) W.sendTo?.(W, D, o.a.due, e); if (o.a?.plan) { use(W, 'bars.plan'); W.planManned?.(W, D, e); } if (how === 'what is being said') tells(W, D, p, e, D.roles.station); },
  wall: (W, D, ask, o, b) => { const p = ask.who, e = note(W, { r: 'bars.wall', k: 'wall', who: p, to: D.roles.me, at: D.roles.station, n: { how: o.id }, b: [ask.a.e, b], v: 2 }); if (o.id !== 'talk to him') return; like(W, p, 0.06, e); tells(W, D, p, e, D.roles.station); },
};
// the door shuts: from here on
const jailed = (W, D, a) => { W.bars = { rang: null, came: null, wall: null }; if (a.hours < 5) return; W.daysIn?.(W, D, a); plan(W, a.from + 85, 'bars.call', { key: a.e, e: a.e, t: 0 }); plan(W, a.from + 170, 'bars.knocks', { key: a.e, e: a.e, t: 0 }); };
export const WIRE = { jailed };
