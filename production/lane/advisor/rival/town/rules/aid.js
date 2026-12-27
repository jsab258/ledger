// Help that comes: an ambulance some ten minutes after somebody rings for it, a bed at the infirmary with its visiting hours,
// the brigade and the man who reads next morning how a fire began. Whoever leaves a man lying is remembered for it.
// Owns: aid.
import { DAY, dayOf, minOf, clamp, wetness } from './time.js';
import { metres, outdoors } from './map.js';
import { note, use, chance, plan, put } from './record.js';
import { where, alive, asleep, keptAt } from './people.js';
import { move, spend, onHim } from './purse.js';
import { like, scare, meet, kin } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as T from './things.js';
import * as B from './body.js';
import * as Mt from './matters.js';
export const start = (W) => { W.aid = { been: {}, fires: [], n: 0 }; };
const inBed = (W, p) => keptAt(W, p)?.why === 'in the infirmary'; const hours = (D, m) => D.world.aid.visiting.some(([a, b]) => minOf(m) >= a && minOf(m) < b - 15);
const rings = (W, D, a, mins) => plan(W, W.now + mins + D.world.aid.ambulance_mins, 'aid.comes', { key: a.p, ...a });
export const WIRE = {
  // somebody lies there who will not get up by himself: his doing and he stands over them, or else a neighbour rings
  lying: (W, D, p, e, by, d) => { const at = W.deeds[d]?.at, me = D.roles.me; if (!at || D.place[at]?.off || p === me) return; if (by === me && W.me.where.at === at) Me.steps(W, [{ run: 'aid.lying', a: { p, e, d, at } }]); else rings(W, D, { p, e, d, at, who: 'a neighbour' }, 4); },
  // fire: how far it gets hangs on what the place is made of, on the wind and the rain, and on how long the engine takes
  burning: (W, D, at, e, d, care) => {
    const F = D.world.fire, kind = D.place[at].kind, wind = chance(W, `wind|${dayOf(W.now)}`), grow = clamp((F.stuff[kind] ?? F.else) * (0.55 + 0.9 * wind) * (wetness(D, W.seed, W.now) > 0.7 && outdoors(D, at) ? 0.6 : 1) * (care === 'careless' ? 1.25 : 1)), far = grow < 0.35 ? 0 : grow < 0.68 ? 1 : 2, mins = Math.round(F.brigade_mins[0] + chance(W, `brigade|${at}|${dayOf(W.now)}`) * (F.brigade_mins[1] - F.brigade_mins[0]));
    const next = far === 2 && wind > 0.45 ? Object.keys(D.place).filter((q) => q !== at && D.place[q].indoor && !D.place[q].off && metres(D, q, at) <= 14).sort((x, y) => metres(D, x, at) - metres(D, y, at) || (x < y ? -1 : 1))[0] : null, in1 = D.ids.filter((p) => where(W, D, p).at === at && alive(W, p) && asleep(W, D, p) && far === 2);
    const b1 = note(W, { r: 'aid.fire', k: 'burns', who: null, to: D.place[at].owner ?? null, at, n: { how: ['a door and a floor', 'one room', 'the whole of it'][far], next: next ?? undefined, wind: wind > 0.6 ? 'in the wind' : undefined, deed: d ?? undefined }, b: [e], v: 2 }); use(W, 'aid.fire'); W.aid.fires.push({ at, m: W.now, d: d ?? null, e: b1, far }); T.breakIt(W, at, 'fire', F.days[far]); if (next) { T.breakIt(W, next, 'smoke', 4); use(W, 'aid.nextdoor'); }
    for (const p of in1) { W.harmed?.(W, D, p, 2, b1, null, null); use(W, 'aid.smoke'); } for (const p of D.ids) { const w = where(W, D, p); if (d && w.at && w.at !== at && alive(W, p) && !asleep(W, D, p) && metres(D, w.at, at) <= 120 && !M.has(W, p, d)) M.learn(W, D, p, { d, how: 'saw', from: p, at: w.at, sure: 0.5, who: 0 }); }
    plan(W, W.now + mins, 'aid.brigade', { key: at, at, e: b1, mins, d: d ?? null, care: care ?? 'plain' }); return b1;
  },
};
export const RUN = {
  'aid.lying': (W, D, a) => { if (W.me.where.at !== a.at || Me.held(W) || !alive(W, a.p)) { rings(W, D, { ...a, who: 'a neighbour' }, 6); return; } put(W, { kind: 'lying', who: a.p, at: a.at, a, opts: [{ id: 'stays till they come', f: { mins: 12, warm: 0.07, risk: 0.14, tag: 'kind' } }, { id: 'rings from the box', f: { mins: 5, warm: 0.04, risk: 0.05, gain: -10, tag: 'plain' } }, { id: 'leaves him lying', f: { heat: 0.12, warm: -0.05, tag: 'cold' } }] }); },
  'aid.comes': (W, D, a) => { if (!alive(W, a.p)) return; const here = W.me.where.at === a.at, e = note(W, { r: 'aid.ambulance', k: 'ambulance', who: null, to: a.p, at: a.at, n: { rang: a.who, mins: D.world.aid.ambulance_mins, here: here || undefined }, b: [a.r ?? a.e], v: 1 }); use(W, 'aid.ambulance'); W.aid.n++; if (here && a.d) M.learn(W, D, a.p, { d: a.d, how: 'felt', from: a.p, at: a.at, sure: 0.95, who: W.knows[a.p] ? 4 : 3, e }); },
  'aid.brigade': (W, D, a) => { const e = note(W, { r: 'aid.brigade', k: 'brigade', who: null, at: a.at, n: { mins: a.mins }, b: [a.e], v: 1 }); use(W, 'aid.brigade'); let m = (dayOf(W.now) + 1) * DAY + 600; plan(W, m, 'aid.seat', { ...a, key: a.at, e }); },
  // the seat of a fire, read next morning by fixed signs: set, or an accident
  'aid.seat': (W, D, a) => { const set = a.d && chance(W, `seat|${a.d}`) < ({ careless: 0.9, plain: 0.6, careful: 0.35 }[a.care] ?? 0.6), o = D.roles.detective, e = note(W, { r: 'aid.seat', k: 'seat.read', who: null, at: a.at, n: { how: set ? 'set' : 'an accident', deed: a.d ?? undefined }, b: [a.e], v: 1 }); use(W, 'aid.seat'); if (!a.d) return; M.markDeed(W, a.d, 'seat', set ? 'set' : 'an accident'); if (set && !M.has(W, o, a.d)) M.learn(W, D, o, { d: a.d, how: 'told', from: 'brigade', at: where(W, D, o).at, sure: 0.7, who: 0, e }); },
  'aid.bedside': (W, D, a) => { if (!inBed(W, a.p) || !hours(D, W.now)) { Me.stay(W, 5, 'finds the ward shut'); return; } const mine = Object.values(W.deeds).some((x) => x.on === a.p && x.by === D.roles.me && x.m > W.now - 40 * DAY && x.sev >= 0.3); W.aid.been[a.p] = W.now; use(W, 'aid.visit'); if (where(W, D, D.roles.nurse).at === W.me.where.at) use(W, 'aid.sister');
    const can = onHim(W) >= 2000; put(W, { kind: 'bedside', who: a.p, at: W.me.where.at, a: { ...a, mine }, opts: [mine ? { id: 'says that he is sorry', f: { warm: 0.1, risk: 0.02, tag: 'kind' } } : { id: 'sits with him', f: { warm: 0.09, tag: 'kind' } }, ...(can ? [{ id: 'twenty pounds under the water jug', f: { gain: -2000, warm: 0.12, risk: -0.05, tag: 'pay' } }] : []), ...(mine ? [{ id: 'a word, bending down', f: { heat: 0.3, warm: -0.1, risk: 0.05, tag: 'violent' } }] : [{ id: 'asks who it was', f: { know: 1, tag: 'sly' } }])] }); },
};
export const OFFERS = [(W, D) => { if (!hours(D, W.now + 14) || W.nextWord(W) - W.now < 80) return []; const l = D.ids.filter((p) => inBed(W, p) && alive(W, p) && !(W.aid.been[p] > W.now - 3 * DAY) && (W.knows[p] || M.about(W, D, D.roles.me, D.roles.me, 4).some((h) => W.deeds[h.d].on === p))); if (!l.length) return []; const his = (q) => (Object.values(W.deeds).some((x) => x.on === q && x.by === D.roles.me && x.sev >= 0.3 && W.now - x.m < 6 * DAY) ? 1 : 0), p = l.sort((x, y) => his(y) - his(x) || (W.regard[y] ?? 0) - (W.regard[x] ?? 0) || (x < y ? -1 : 1))[0]; return [{ id: 'visits ' + p, do: 'aid.go', a: { p }, f: { mins: 60, warm: 0.1, tag: 'call', friend: D.roles.friends.includes(p) || D.roles.firm.includes(p) } }]; }];
export const DO = { 'aid.go': (W, D, a, b) => Me.steps(W, [{ go: D.roles.infirmary }, { run: 'aid.bedside', a: { ...a, b } }]) };
export const ANSWER = {
  lying: (W, D, ask, o, b) => { const a = ask.a, me = D.roles.me, base = { r: 'aid.lying', who: me, to: a.p, at: a.at, b: [a.e, b], v: 2 }; use(W, 'aid.lying');
    if (o.id === 'leaves him lying') { const e = note(W, { ...base, k: 'left.lying' }); M.markDeed(W, a.d, 'manner', (W.deeds[a.d]?.manner ?? 1) * 1.25); for (const q of [a.p, ...kin(D, a.p, 0.6)]) like(W, q, -0.05, e); rings(W, D, { ...a, r: e, who: 'somebody who came by' }, 18 + Math.round(chance(W, `lies|${a.d}`) * 25)); use(W, 'aid.left'); return; }
    const stay = o.id === 'stays till they come', e = note(W, { ...base, k: stay ? 'stays.by' : 'rings.999', n: { box: stay ? undefined : true } }); M.markDeed(W, a.d, 'manner', (W.deeds[a.d]?.manner ?? 1) * (stay ? 0.65 : 0.85)); like(W, a.p, stay ? 0.14 : 0.05, e); if (stay) { M.learn(W, D, a.p, { d: a.d, how: 'saw', from: a.p, at: where(W, D, a.p).at ?? a.at, sure: 1, who: 4, e }); for (const q of kin(D, a.p, 0.6)) like(W, q, 0.03, e); Me.stay(W, D.world.aid.ambulance_mins + 2, 'stays with him'); use(W, 'aid.stays'); } else { if (W.money.pocket >= 10) move(W, { r: 'phone.box', k: 'box', who: me, at: a.at, n: { pence: 10 }, b: [e], v: 0 }, [['pocket', 'town', 10]]); Me.stay(W, 4, 'at the telephone box'); use(W, 'phone.999'); } rings(W, D, { ...a, r: e, who: me }, 1); },
  bedside: (W, D, ask, o, b) => { const a = ask.a, p = ask.who, me = D.roles.me, base = { r: 'aid.visit', k: 'bedside', who: me, to: p, at: ask.at, n: { how: o.id }, b: [a.b, b], v: 2 }, t = D.people[p].temper; Me.stay(W, 20, 'at the bedside'); meet(W, p, 'came to the bedside');
    if (o.id === 'a word, bending down') { const e = note(W, base); scare(W, D, p, 0.45); like(W, p, -0.1, e); W.newDeed?.(W, D, { k: 'threat', by: me, on: p, at: ask.at, sev: 0.5, e, quiet: 0.6 }); return; }
    if (o.id.startsWith('twenty')) { const e = spend(W, base, 2000, 'p:' + p, { dirty: true }) ?? note(W, base); like(W, p, 0.18, e); for (const q of Mt.open(W)) if (q.by === p && q.on === me && t.greed >= 0.35 && t.grudge < 0.75) { Mt.shut(W, D, q, 'half paid', e, 'a jug on a locker'); break; } return; }
    const e = note(W, base); like(W, p, a.mine ? 0.12 * (1.3 - t.grudge) : 0.12, e); if (o.id === 'asks who it was') { const h = (W.holds[p] ?? []).filter((q) => W.deeds[q.d].on === p && !M.has(W, me, q.d)).sort((x, y) => W.deeds[y.d].m - W.deeds[x.d].m)[0]; if (h) { const s = note(W, { r: 'aid.visit', k: 'tells.him', who: p, to: me, at: ask.at, n: { deed: h.d }, knows: [h.d], b: [e], v: 1 }); M.learn(W, D, me, { d: h.d, how: 'told', from: p, at: ask.at, sure: h.sure * 0.9, who: h.who, hop: h.hop + 1, e: s }); } } },
};
export { B };
