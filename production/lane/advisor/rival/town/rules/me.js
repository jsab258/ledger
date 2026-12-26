// His own hours. He is in one place or on the way; every minute of the seven weeks belongs to one stretch, and the stretches
// join without a gap. What he sets out to do is a row of steps; between two rows he is free, and is asked.
// Owns: me.
import { DAY, dayOf, minOf, band } from './time.js';
import { minutes, metres, SPEED } from './map.js';
import { use } from './record.js';
export const start = (W, D) => { W.me = { where: { at: D.roles.landing, act: 'off the boat' }, until: W.now, steps: [], segs: [{ a: W.now, b: W.now, at: D.roles.landing, why: 'off the boat' }], car: null, carAt: D.roles.rank_home, coat: 'jacket', coats: ['jacket'], kit: [], woke: W.now, ate: W.now, slept: W.now, counted: -1, skill: { hand: 0.1, wheel: 0.25, quiet: 0.1 }, keeps: {}, plan: null, cased: {}, bed: D.roles.flat, did: {}, last: null, gone: 0 }; };
export const steps = (W, l) => { W.me.steps.push(...l); }; export const clearSteps = (W) => { W.me.steps = []; W.me.plan = null; };
export const nextStep = (W) => W.me.steps.shift(); export const first = (W, s) => { W.me.steps.unshift(s); };
const seg = (W, s) => { const l = W.me.segs, z = l.at(-1); if (z && z.at === s.at && z.b === s.a && z.why === s.why && s.at) z.b = s.b; else l.push(s); };
// stay where he is for some minutes
export function stay(W, mins, why) { const a = Math.max(W.now, W.me.until), b = a + Math.max(0, Math.round(mins)); seg(W, { a, b, at: W.me.where.at, why }); W.me.where = { at: W.me.where.at, act: why }; W.me.until = b; }
// how he would get there, and how long it takes: the car if it stands where he is and the way is worth it
export function route(W, D, place, how) { const at = W.me.where.at, m = metres(D, at, place), near = metres(D, at, W.me.carAt) <= 45, hurry = m > 45 && m <= 140 && near && (W.mustBe?.(W)?.at ?? 1e12) - W.now < 150, car = how !== 'foot' && !W.me.nocar && near && (m > 140 || hurry || D.place[place]?.off || D.place[at]?.off || how === 'car'); const m1 = at === place ? 0 : Math.max(1, minutes(D, at, place, car ? 'car' : 'foot')); return { by: car ? 'car' : 'foot', mins: car && m1 > 2 && band(D, W.now).startsWith('busy') ? Math.ceil(m1 * 1.12) : m1 }; }
// his car is not where he is: somebody from the firm brings it round, or picks him up, if that is quicker than his feet
export function fetch(W, D, place) { const at = W.me.where.at; if (!at || at === place) return 0; const r = route(W, D, place); if (r.by === 'car' || r.mins < 45 || (!W.me.nocar && metres(D, at, W.me.carAt) <= 45)) return 0; const c = W.firm?.cars.find((q) => !q.his && q.off <= W.now && (q.day || q.night)); if (!c) return 0; const wait = 8 + (W.me.nocar ? 6 : minutes(D, W.me.carAt, at, 'car')), by = minutes(D, at, place, 'car'); return wait + by < r.mins ? wait : 0; }
// on his way there already, and nearly there: whoever waits for him sees the lamps
export const coming = (W, at, mins = 30) => !W.me.where.at && W.me.where.to === at && W.me.where.arrive - W.now <= mins; export const held = (W) => ['in custody', 'laid up'].includes(W.me.where.act);
export const eta = (W, D, place) => { const at = W.me.where.at ?? W.me.where.to; if (at === place) return 0; const w = W.me.where.at ? fetch(W, D, place) : 0; return w ? w + minutes(D, at, place, 'car') : route(W, D, place).mins; };
export const brought = (W) => { if (W.me.nocar) W.me.lift = true; else W.me.carAt = W.me.where.at; use(W, 'me.brought'); };
export function go(W, D, place, how) { const at = W.me.where.at; if (at === place) return 0; const lift = W.me.lift; W.me.lift = false; const r = lift ? { by: 'cab', mins: Math.max(1, minutes(D, at, place, 'car')) } : route(W, D, place, how), a = Math.max(W.now, W.me.until), b = a + r.mins; seg(W, { a, b, from: at, to: place, by: r.by }); W.me.until = b; W.me.where = { at: null, from: at, to: place, by: r.by, arrive: b }; if (r.by === 'car') { W.me.carAt = place; use(W, 'me.drive'); if (r.mins > 2 && band(D, W.now).startsWith('busy')) use(W, 'me.traffic'); } else use(W, r.by === 'cab' ? 'me.passenger' : 'me.walk'); use(W, D.place[place].off ? 'me.off' : 'me.zone.' + D.place[place].zone.replace(/^z_/, '')); return r.mins; }
export const arrive = (W) => { const w = W.me.where; if (!w.at && W.now >= w.arrive) W.me.where = { at: w.to, act: 'come in' }; };
// taken somewhere by others: a cell, a bed
export function carried(W, D, place, mins, why) { clearSteps(W); const at = W.me.where.at ?? W.me.where.from, a = Math.max(W.now, W.now), l = W.me.segs, z = l.at(-1); if (z.b > W.now) { z.b = W.now; if (z.a >= z.b) l.pop(); } const t = at === place ? 0 : Math.max(1, minutes(D, at, place, 'car')); if (t) l.push({ a, b: a + t, from: at, to: place, by: 'car' }); l.push({ a: a + t, b: a + t + mins, at: place, why }); W.me.where = { at: place, act: why }; W.me.until = a + t + mins; return a + t; }
export const cut = (W) => { const z = W.me.segs.at(-1); if (z.at && z.b > W.now) { z.b = W.now; W.me.until = W.now; if (z.a === z.b && W.me.segs.length > 1) W.me.segs.pop(); } };
export const set = (W, k, v) => { W.me[k] = v; };
export const mark = (W, k, v = W.now) => { W.me.did[k] = v; };
export const learnBy = (W, k, by) => { W.me.skill[k] = Math.min(1, Math.round(((W.me.skill[k] ?? 0) + by) * 1000) / 1000); use(W, 'me.skill'); };
// what he has on him: two things under the coat at the most, a third in the boot of a car that stands near; the rest lies at the office
export const onMan = (W) => (W.me.on ?? W.me.kit.slice(0, 2)).filter((k) => W.me.kit.includes(k)).slice(0, 2);
export const boot = (W, D) => (W.me.boot && W.me.kit.includes(W.me.boot) && !W.me.nocar && W.me.where.at && metres(D, W.me.where.at, W.me.carAt) <= 60 ? W.me.boot : null);
export const carries = (W, D, k) => onMan(W).includes(k) || boot(W, D) === k;
export const takeKit = (W, k) => { if (W.me.on && W.me.on.length < 2) W.me.on = [...W.me.on, k]; else if (W.me.on && !W.me.boot) W.me.boot = k; if (!W.me.kit.includes(k)) W.me.kit.push(k); }; export const loseKit = (W, k) => { W.me.kit = W.me.kit.filter((x) => x !== k); };
export const wear = (W, coat) => { if (!W.me.coats.includes(coat)) W.me.coats.push(coat); if (W.me.coat !== coat) { W.me.coat = coat; W.me.changed = W.now; use(W, 'me.coat'); } };
export const loseCoat = (W, coat) => { W.me.coats = W.me.coats.filter((c) => c !== coat); if (W.me.coat === coat) W.me.coat = W.me.coats[0] ?? 'shirt sleeves'; };
export const keepWord = (W, due, yes) => { W.me.keeps[due] = yes; };
export { DAY, dayOf, minOf, SPEED };
