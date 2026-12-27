// Objects carry an owner and a story. What is taken lies somewhere, can be found there, given back, sold to a fence at a
// third of its worth, or laid at another man's door. The fence remembers who brought it.
// Owns: things, tills, guard, broken, scars.
import { DAY, dayOf, wday, minOf, clamp } from './time.js';
import { isOpen } from './map.js';
import { note, use, chance, plan } from './record.js';
import { where, send, alive, free } from './people.js';
import { move } from './purse.js';
import { like, refuses, meet } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
export const start = (W) => { W.things = {}; W.tills = {}; W.guard = {}; W.broken = {}; W.scars = []; };
// who buys what: a car goes to the car lot, lead to the scales, and everything else to the pawnbroker's back room
export const buyer = (D, what) => { const [r, at] = D.n.buyers[what] ?? D.n.buyers.else; return { p: D.roles[r], at: D.roles[at], r }; };
export const buys = (D, p) => Object.values(D.n.buyers).some(([r]) => D.roles[r] === p);
export const add = (W, t) => { let id = `t.${t.d ?? t.what}`; while (W.things[id]) id += "'"; W.things[id] = { id, what: t.what, worth: t.worth, owner: t.owner ?? null, d: t.d ?? null, by: t.by, at: t.at, m: W.now, gone: null }; use(W, 'things.owner'); return id; };
export const held = (W, who) => Object.values(W.things).filter((t) => !t.gone && t.by === who); export const ofDeed = (W, d) => Object.values(W.things).filter((t) => t.d === d);
export const hand = (W, id, to, e) => { const t = W.things[id]; t.by = to; t.e = e; t.at = null; }; export const lose = (W, id, how, e) => { const t = W.things[id]; t.gone = { how, m: W.now, e }; };
export const putAt = (W, id, at) => { W.things[id].at = at; };
// what a till holds now: the day's share of the week, less what he has already had out of it; a robbed keeper leaves less
export function till(W, D, place, m = W.now) { const wk = D.till[place] ?? 0; if (!wk) return 0; const x = minOf(m), h = D.place[place].hours.find((q) => q.days.includes(wday(m))), sofar = h ? clamp((x - h.a) / (h.b - h.a), 0.08, 1) : 0.25, open = isOpen(D, place, m), k = `${place}|${dayOf(m)}`; use(W, 'things.till'); const less = W.today?.tills[1] > m ? W.today.tills[0] : 1; if (less !== 1) use(W, 'days.tills'); return Math.max(0, Math.round(((wk * less / 6) * (open ? sofar : 0.45) * Math.pow(0.65, W.guard[place]?.n ?? 0) - (W.tills[k] ?? 0)) / 10) * 10); }
export const emptied = (W, place, pence) => { const k = `${place}|${dayOf(W.now)}`; W.tills[k] = (W.tills[k] ?? 0) + pence; };
// every repeated way of making money teaches somebody: a better lock, less in the till, somebody sitting up
export const teach = (W, on) => { const g = (W.guard[on] ??= { n: 0, m: 0 }); g.n++; g.m = W.now; use(W, 'things.learner'); return g.n; };
export const guarded = (W, on) => { const g = W.guard[on]; return g ? Math.max(0, g.n - Math.floor((W.now - g.m) / (10 * DAY))) : 0; };
export const broken = (W, place, m = W.now) => W.broken[place]?.until > m;
export const breakIt = (W, place, what, days) => { W.broken[place] = { what, until: W.now + days * DAY, m: W.now }; use(W, 'things.broken'); }; export const mendIt = (W, place) => { delete W.broken[place]; };
// what stays: every matter that ends leaves one thing changed in the town
export const scar = (W, D, x) => { W.scars.push({ m: W.now, at: x.at ?? null, who: x.who ?? null, what: x.what, e: x.e }); use(W, 'things.scar'); };
export const OFFERS = [(W, D) => { if (W.nextWord(W) - W.now < 50) return []; const l = {}; for (const t of held(W, D.roles.me)) { const b = buyer(D, t.what); if (t.owner !== b.p) (l[b.r] ??= { ...b, worth: 0 }).worth += t.worth; } return Object.values(l).filter((b) => isOpen(D, b.at, W.now + 20) && alive(W, b.p) && !refuses(W, b.p) && !(W.holds[b.p] ?? []).some((h) => { const x = W.deeds[h.d]; return h.who === 4 && x.by === D.roles.me && x.on === b.p && x.sev >= 0.3 && W.now - x.m < 10 * DAY; })).map((b) => ({ id: b.r === 'fence' ? 'sell to the fence' : 'sell to the ' + b.r, do: 'things.fence', a: { f: b.p, at: b.at }, f: { mins: 25, gain: Math.round(b.worth * 0.3), risk: 0.04, heat: 0.05, tag: 'fence' } })); }];
export const DO = { 'things.fence': (W, D, a, b) => Me.steps(W, [{ go: a.at }, { run: 'things.sold', a: { f: a.f, b } }]) };
export const RUN = {
  // other people sell what they have taken, and to the same counter
  'things.theirs': (W, D, a) => { const t = W.things[a.t], { p: f, at } = buyer(D, t?.what), p = t?.by; if (!t || t.gone || p === D.roles.me || p === f || !D.people[p] || !alive(W, p) || !alive(W, f)) return; if (a.sell) { const x = W.deeds[t.d]; if (where(W, D, p).at !== at || where(W, D, f).at !== at) return; const pence = Math.round((t.worth * 0.33) / 50) * 50, e = move(W, { r: 'things.theirs', k: 'sells.goods', who: p, to: f, at, n: { what: t.what, pence, worth: t.worth }, b: [x?.e, a.e], v: 0 }, [['p:' + f, 'p:' + p, pence]]); if (!e) return; lose(W, a.t, 'sold', e); W.things[a.t].buyer = f; if (t.d) { M.learn(W, D, f, { d: t.d, how: 'told', from: p, at, sure: 0.8, who: 4, hop: 1, e }); M.hush(W, f, t.d, e); } use(W, 'things.theirs'); return; }
    const arr = isOpen(D, at, W.now + 30) && free(W, p) ? send(W, D, p, at, W.now + 30, 12, 'sells something', 60) : null; if (arr == null) { if (a.n < 20) plan(W, W.now + 200, 'things.theirs', { ...a, key: a.t, n: a.n + 1 }); return; } plan(W, arr + 3, 'things.theirs', { ...a, key: a.t, sell: 1 }); }, 'things.sold': (W, D, a) => { const f = a.f, me = D.roles.me; if (where(W, D, f).at !== W.me.where.at && !(f === D.roles.fence && where(W, D, D.roles.fence_hand).at === W.me.where.at)) { Me.stay(W, 5, 'finds nobody to buy'); return; } let k = 0; for (const t of held(W, me).filter((q) => q.owner !== f && buyer(D, q.what).p === f).sort((x, y) => y.worth - x.worth).slice(0, 4)) { const x = W.deeds[t.d], hot = x && M.has(W, f, t.d) && W.now - x.m < D.n.hot_goods.days * DAY; if (hot && x.sev >= D.n.hot_goods.not_at && W.now - x.m < D.n.hot_goods.not_for * DAY) { note(W, { r: 'things.toohot', k: 'will.not.buy', who: where(W, D, f).at === W.me.where.at ? f : null, to: me, at: W.me.where.at, n: { what: t.what, met: t.d }, b: [a.b, x.e], v: 1 }); use(W, 'things.toohot'); continue; } if (hot) use(W, 'things.hot'); const share = clamp((D.n.fetches[t.what] ?? D.n.fetches.else) * Math.pow(0.8, k) * (hot ? D.n.hot_goods.times : 1) + 0.1 * (W.regard[f] - 0.3), 0.12, 0.42), p = Math.round((t.worth * share) / 50) * 50, e = move(W, { r: 'things.fence', k: 'fenced', who: me, to: f, at: W.me.where.at, n: { what: t.what, pence: p, worth: t.worth, hot: hot || undefined }, b: [a.b, W.deeds[t.d]?.e], v: 1 }, [['p:' + f, 'dirty', p]]); lose(W, t.id, 'sold', e); W.things[t.id].buyer = f; if (t.d) M.learn(W, D, f, { d: t.d, how: 'told', from: me, at: W.me.where.at, sure: 0.8, who: 4, hop: 1, e }); if (t.d) M.hush(W, f, t.d, e); like(W, f, 0.02, e); k++; } meet(W, f, 'bought from him'); Me.stay(W, 15, 'sells'); use(W, 'things.fence'); } };
// goods handed over for a debt: they are his by right, and worth more to him than to the man who owed
export const WIRE = { takeGoods: (W, D, p, pence, e) => { const id = add(W, { what: 'goods for a debt', worth: Math.round(pence * 1.4), owner: null, by: D.roles.me, at: 'office' }); W.things[id].e = e; use(W, 'things.goods'); return id; } };
export { chance };
