// His own hours. He is in one place or on the way; every minute of the seven weeks belongs to one stretch, and the stretches
// join without a gap. What he sets out to do is a row of steps; between two rows he is free, and is asked.
// Owns: me.
import { DAY, dayOf, minOf, band } from './time.js';
import { minutes, metres, SPEED } from './map.js';
import { use } from './record.js';
export const start = (W, D) => { W.me = { where: { at: D.roles.landing, act: 'off the boat' }, until: W.now, steps: [], segs: [{ a: W.now, b: W.now, at: D.roles.landing, why: 'off the boat' }], car: null, carAt: D.roles.rank_home, coat: 'jacket', coats: ['jacket'], kit: [], woke: W.now, ate: W.now, slept: W.now, counted: -1, skill: { hand: 0.1, wheel: 0.25, quiet: 0.1 }, keeps: {}, plan: null, cased: {}, been: { [D.roles.landing]: 1, [D.roles.flat]: 1 }, bed: D.roles.flat, did: {}, last: null, gone: 0 }; };
export const steps = (W, l) => { W.me.steps.push(...l); }; export const takeSteps = (W) => { const l = W.me.steps; W.me.steps = []; return l; };
export const clearSteps = (W) => { W.me.steps = []; W.me.plan = null; };
// what follows at once from what he has just done goes before whatever else he had in mind
export const soon = (W, l) => { W.me.steps.unshift(...l); };
// what he is at when nobody can come up to him: asleep, in somebody's house, or keeping out of sight
export const BUSY = /asleep|inside|at it|out of sight|the gap|off the boat|stands still|his breath|a drawer|inner door|after a runner|dark/;
export const nextStep = (W) => W.me.steps.shift(); export const first = (W, s) => { W.me.steps.unshift(s); };
const seg = (W, s) => { const l = W.me.segs, z = l.at(-1); if (z && z.at === s.at && z.b === s.a && z.why === s.why && s.at) z.b = s.b; else l.push(s); };
// where he is just now is the stretch this minute belongs to; where he ends is the last one laid down
const ends = (W) => { const z = W.me.segs.at(-1); return z.at ?? z.to; };
export const arrive = (W) => { const l = W.me.segs; let i = l.length - 1; while (i > 0 && l[i].a > W.now) i--; const s = l[i]; W.me.where = s.at ? { at: s.at, act: s.why } : W.now >= s.b ? { at: s.to, act: s.why ?? 'come in' } : { at: null, from: s.from, to: s.to, by: s.by, arrive: s.b, ...(s.why ? { act: s.why } : {}) }; };
// stay where he is for some minutes
export function stay(W, mins, why) { const a = Math.max(W.now, W.me.until), b = a + Math.max(0, Math.round(mins)); seg(W, { a, b, at: ends(W), why }); W.me.until = b; arrive(W); }
// how he would get there, and how long it takes: the car if it stands where he is and the way is worth it
// a house he has never been to has to be found: he reads the numbers, or asks; with somebody beside him who knows the street he does not
export const finds = (W, D, place) => (D.place[place]?.kind === 'home' && !W.me.been[place] && !(W.beside?.(W, D) ?? []).length ? D.n.finds_way : 0);
export function route(W, D, place, how) { const at = ends(W), m = metres(D, at, place), near = metres(D, at, W.me.carAt) <= 45, hurry = m > 45 && m <= 140 && near && (W.mustBe?.(W)?.at ?? 1e12) - W.now < 150, car = how !== 'foot' && !W.me.nocar && near && (m > 140 || hurry || D.place[place]?.off || D.place[at]?.off || how === 'car'); const m1 = at === place ? 0 : Math.max(1, minutes(D, at, place, car ? 'car' : 'foot')); return { by: car ? 'car' : 'foot', mins: (car && m1 > 2 && band(D, W.now).startsWith('busy') ? Math.ceil(m1 * 1.12) : m1) + (at === place ? 0 : finds(W, D, place)) }; }
// his car is not where he is: somebody from the firm brings it round, or picks him up, if that is quicker than his feet
export function fetch(W, D, place) { const at = W.me.where.at; if (!at || at === place) return 0; const r = route(W, D, place); if (r.by === 'car' || r.mins < 45 || (!W.me.nocar && metres(D, at, W.me.carAt) <= 45)) return 0; const c = W.firm?.cars.find((q) => !q.his && q.off <= W.now && (q.day || q.night)); if (!c) return 0; const wait = 8 + (W.me.nocar ? 6 : minutes(D, W.me.carAt, at, 'car')), by = minutes(D, at, place, 'car'); return wait + by < r.mins ? wait : 0; }
// on his way there already, and nearly there: whoever waits for him sees the lamps
export const coming = (W, at, mins = 30) => !W.me.where.at && W.me.where.to === at && W.me.where.arrive - W.now <= mins; export const held = (W) => ['in custody', 'laid up', LENT].includes(W.me.where.act);
export const eta = (W, D, place) => { const at = W.me.where.at ?? W.me.where.to; if (at === place) return 0; const w = W.me.where.at ? fetch(W, D, place) : 0; return w ? w + minutes(D, at, place, 'car') : route(W, D, place).mins; };
export const brought = (W) => { if (W.me.nocar) W.me.lift = true; else W.me.carAt = W.me.where.at; use(W, 'me.brought'); };
export function go(W, D, place, how) { const at = ends(W); if (at === place) return 0; const lift = W.me.lift; W.me.lift = false; if (!lift && finds(W, D, place)) use(W, 'me.findsway'); const r = lift ? { by: 'cab', mins: Math.max(1, minutes(D, at, place, 'car')) } : route(W, D, place, how), a = Math.max(W.now, W.me.until), b = a + r.mins; seg(W, { a, b, from: at, to: place, by: r.by }); W.me.until = b; W.me.been[place] = 1; arrive(W); if (r.by === 'car') { W.me.carAt = place; use(W, 'me.drive'); if (r.mins > 2 && band(D, W.now).startsWith('busy')) use(W, 'me.traffic'); } else use(W, r.by === 'cab' ? 'me.passenger' : 'me.walk'); use(W, D.place[place].off ? 'me.off' : 'me.zone.' + D.place[place].zone.replace(/^z_/, '')); return r.mins; }

// how long he has been up, in hours, and what it takes from him: nothing for eighteen, everything it can after thirty-two
export const awake = (W) => Math.max(0, W.now - W.me.woke) / 60; export const tired = (W) => Math.min(1, Math.max(0, (awake(W) - 18) / 14));
// taken somewhere by others: a cell, a bed
// (his hours are cut off at this minute, whatever he had begun; half way along a street he is at whichever end is nearer)
export function carried(W, D, place, mins, why) {
  clearSteps(W); const here = W.me.over?.m === W.now ? W.me.over.at : null, l = W.me.segs; let a = W.now; while (l.length > 1 && l.at(-1).a >= a) l.pop();
  if (here && l.at(-1).at && l.at(-1).at !== here) { if (l.at(-1).b > a) l.at(-1).b = a; const w = Math.max(1, minutes(D, l.at(-1).at, here, 'foot')); l.push({ a, b: a + w, from: l.at(-1).at, to: here, by: 'foot' }); a += w; } // he had only just stepped over there: that is where it happened, and from there he is carried away
  const z = l.at(-1), half = (z.a + z.b) / 2, zb = z.b; if (z.b > a) { z.b = a; if (!z.at) z.cut = 1; } const at = z.at ?? (z.cut && a < half ? z.from : z.to), rest = z.cut && zb > a ? Math.ceil(a < half ? a - z.a : zb - a) : 0, t = rest + (at === place ? 0 : Math.max(1, minutes(D, at, place, 'car'))); if (t) l.push({ a, b: a + t, from: at, to: place, by: 'car', why }); l.push({ a: a + t, b: a + t + mins, at: place, why }); W.me.until = a + t + mins; if (mins >= 240) W.me.woke = Math.max(W.me.woke, a + t + mins - 60); arrive(W); return a + t; }
// a few steps over to where something is going on: whatever he was only standing about for is dropped; when he has a way before him he stays where he is
export function over(W, D, place) { const l = W.me.segs, a = W.now, q = l.filter((z) => z.b > a); if (!W.me.where.at || W.me.where.at === place || q.some((z) => !z.at)) return false; if (W.me.steps.length && !W.me.steps[0].go) W.me.steps.unshift({ go: W.me.where.at }); /* what he was about is still to be done where he was */ while (l.length > 1 && l.at(-1).a >= a) l.pop(); if (l.at(-1).b > a) l.at(-1).b = a; W.me.until = a; arrive(W); go(W, D, place, 'foot'); if (W.weeks) W.me.over = { m: a, at: place }; return true; }
export const cut = (W) => { const z = W.me.segs.at(-1); if (z.a > W.now) return; if (z.at && z.b > W.now) { z.b = W.now; W.me.until = W.now; if (z.a === z.b && W.me.segs.length > 1) W.me.segs.pop(); arrive(W); } };
// out of everybody's reach for some hours, and back again
const LENT = 'an evening of his own';
export const away = (W, until) => { cut(W); const l = W.me.segs; while (l.length > 1 && l.at(-1).a >= W.now) l.pop(); const z = l.at(-1); if (z.b > W.now) z.b = W.now; const at = ends(W); l.push({ a: W.now, b: until, from: at, to: at, by: 'foot', why: LENT }); W.me.until = until; arrive(W); };
// what he had laid out from here on falls away: he is where he is, at this minute, and so is his car
export const early = (W) => { const l = W.me.segs; while (l.length > 1 && l.at(-1).a >= W.now) l.pop(); const z = l.at(-1); if (z.b > W.now) z.b = W.now; W.me.until = W.now; arrive(W); if (!W.me.nocar) W.me.carAt = z.at ?? z.to; };
// he stands waiting, and the wait may last until that minute and no longer; what was laid out behind it falls away
export const until = (W, m) => { const l = W.me.segs; while (l.length > 1 && l.at(-1).a > W.now) l.pop(); const z = l.at(-1); if (!z.at) { if (W.weeks) W.me.until = Math.max(W.now, z.b); return; } if (z.b > m) z.b = Math.max(W.now, m); W.me.until = z.b; clearSteps(W); if (!W.me.nocar) W.me.carAt = z.at; arrive(W); };
// whoever stops him on his way makes the way longer by that much
// he stays where he stands: a way that was still before him is not gone
export const halt = (W) => { const s = W.me.segs; while (s.length > 1 && s.at(-1).a > W.now) s.pop(); W.me.steps = []; W.me.plan = null; W.me.until = s.at(-1).b; cut(W); };
export const longer = (W, mins) => { const z = W.me.segs.at(-1); if (z.at || z.a > W.now || z.b < W.now) return false; z.b += Math.round(mins); W.me.until = z.b; arrive(W); return true; };
export const back = (W, place) => { const z = W.me.segs.at(-1); z.b = W.now; z.to = place; W.me.until = W.now; arrive(W); if (!W.me.nocar) W.me.carAt = place; };
export const set = (W, k, v) => { W.me[k] = v; };
export const mark = (W, k, v = W.now) => { W.me.did[k] = v; };
export const learnBy = (W, k, by) => { W.me.skill[k] = Math.min(1, Math.round(((W.me.skill[k] ?? 0) + by) * 1000) / 1000); use(W, 'me.skill'); };
// what he has on him: two things under the coat at the most, a third in the boot of a car that stands near; the rest lies at the office
export const onMan = (W) => (W.me.on ?? W.me.kit.slice(0, 2)).filter((k) => W.me.kit.includes(k)).slice(0, 2);
export const boot = (W, D) => (W.me.boot && W.me.kit.includes(W.me.boot) && !W.me.nocar && W.me.where.at && metres(D, W.me.where.at, W.me.carAt) <= 60 ? W.me.boot : null);
export const carries = (W, D, k) => onMan(W).includes(k) || boot(W, D) === k;
export const takeKit = (W, k) => { if (W.me.on && W.me.on.length < 2) W.me.on = [...W.me.on, k]; else if (W.me.on && !W.me.boot) W.me.boot = k; if (!W.me.kit.includes(k)) W.me.kit.push(k); }; export const loseKit = (W, k) => { W.me.kit = W.me.kit.filter((x) => x !== k); };
export const drops = (W, coat) => { W.me.coats = W.me.coats.filter((c) => c !== coat); };
export const wear = (W, coat) => { if (!W.me.coats.includes(coat)) W.me.coats.push(coat); if (W.me.coat !== coat) { W.me.coat = coat; W.me.changed = W.now; use(W, 'me.coat'); } };
export const loseCoat = (W, coat) => { W.me.coats = W.me.coats.filter((c) => c !== coat); if (W.me.coat === coat) W.me.coat = W.me.coats[0] ?? 'shirt sleeves'; };
export const keepWord = (W, due, yes) => { W.me.keeps[due] = yes; };
export { DAY, dayOf, minOf, SPEED };
