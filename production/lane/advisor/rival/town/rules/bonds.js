// How the town stands to him, one person at a time: regard, fear, whether they know his face, what they call him, and what
// they will not do for him any more. Regard moves by deeds, kindness and amends, never by itself.
// Owns: regard, fear, knows, calls, shut, close.
import { clamp } from './time.js';
import { use, plan } from './record.js';
export const start = (W, D) => { W.regard = {}; W.fear = {}; W.knows = {}; W.calls = {}; W.shut = {}; W.close = {}; for (const p of D.ids) { W.regard[p] = D.people[p].regard; W.fear[p] = 0; W.calls[p] = 0; } for (const p of D.roles.firm) { W.knows[p] = { m: 0, how: 'works for him' }; W.calls[p] = 2; } W.knows[D.roles.heir] = { m: 0, how: 'is of his family' }; };
// regard: small steps, slower the nearer the end of the scale
// (whoever was not in it, does not hold it and has not been told feels nothing about it yet: that waits until a mouth brings it, in hearsay.js)
const strange = (W, p, why) => { const e = typeof why === 'string' ? W.log[W.index[why]] : null; if (!e || e.r === 'hearsay.comes' || e.r === 'evening.gives') return false; if ([e.who, e.to, e.n?.on, e.n?.about, e.n?.whose, e.n?.p].includes(p) || e.here?.includes(p) || (Array.isArray(e.n?.men) && e.n.men.includes(p))) return false; return !(W.holds?.[p] ?? []).some((k) => k.d === e.n?.deed || k.d === e.n?.of || e.knows?.includes(k.d) || W.deeds[k.d]?.e === why); };
const waits = (W, p, by, fear, why) => { plan(W, W.now + 1, 'hearsay.comes', { key: `${p}|${why}|${by}|${fear}`, p, by, fear, e: why, t: 0 }); use(W, 'bonds.waits'); };
export function like(W, p, by, why, sure) { if (W.regard[p] == null || !by || W.dead[p]) return 0; if (!sure && strange(W, p, why)) { waits(W, p, by, 0, why); return 0; } const was = W.regard[p], room = by > 0 ? 1 - was : was + 1; W.regard[p] = Math.round(clamp(was + by * Math.min(1, room + 0.25), -1, 1) * 1000) / 1000; use(W, 'bonds.regard'); (W.close[p] ??= []).push([W.now, Math.round((W.regard[p] - was) * 1000) / 1000, why]); if (W.close[p].length > 14) W.close[p].shift(); W.liked?.(p, by, why); return W.regard[p] - was; }
export const scare = (W, D, p, by, why, sure) => { if (W.fear[p] == null || !by || W.dead[p]) return; if (!sure && why && strange(W, p, why)) { waits(W, p, 0, by, why); return; } W.fear[p] = Math.round(clamp(W.fear[p] + by * (1.2 - D.people[p].temper.nerve)) * 1000) / 1000; use(W, 'bonds.fear'); W.scared?.(p, by); };
export const calm = (W, p, by) => { if (W.fear[p] != null) W.fear[p] = Math.round(Math.max(0, W.fear[p] - by) * 1000) / 1000; };
export const settle = (W) => { for (const p in W.fear) W.fear[p] = Math.round(W.fear[p] * 0.93 * 1000) / 1000; };
// what makes a person know him for good: spoken to, ridden with, named in his sight, or seen close by day at the office twice
export const meet = (W, p, how) => { if (W.knows[p]) return false; W.knows[p] = { m: W.now, how }; use(W, 'bonds.knows'); if (!W.calls[p]) W.calls[p] = 0; return true; };
// what they call him climbs with his name in the town, one step at a time, and only for those who know him
export function rename(W, D, p, rung) { const want = Math.min(3, rung - 1 + (W.regard[p] >= 0.55 ? 1 : 0)); if (W.knows[p] && W.calls[p] < want) { W.calls[p]++; use(W, 'bonds.name'); return true; } return false; }
// a door closed to him: no fare, no tea, no credit, until it is lifted or it wears off
export const refuse = (W, p, until, why) => { W.shut[p] = { from: W.now, until, why }; use(W, 'bonds.refuse'); };
export const forgive = (W, p) => { delete W.shut[p]; };
export const refuses = (W, p, m = W.now) => W.shut[p] && W.shut[p].until > m;
export const stands = (W, p) => { const r = W.regard[p] ?? 0, f = W.fear[p] ?? 0; return f >= 0.45 && r < 0.5 ? 'afraid of him' : r >= 0.6 ? 'a friend' : r >= 0.4 ? 'warm' : r >= 0.2 ? 'civil' : r >= 0 ? 'cool' : 'against him'; };
export const tie = (D, a, b) => D.tie[a]?.[b] ?? 0;
export const kin = (D, p, least = 0.6) => Object.entries(D.tie[p] ?? {}).filter(([, s]) => s >= least).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(([q]) => q);
