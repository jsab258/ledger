// What people know, and only what some eye, ear or mouth brought them. A deed is what happened; a hold is one person's piece
// of it: how he has it (saw, heard, found, told, read, felt, did), from whom, where, when, how sure, and how much of the doer
// he has: 0 nobody, 1 a shape, 2 a mark (a coat, a car), 3 a face he could point at, 4 the name.
// Owns: deeds, holds, fresh, traces.
import { DAY, dayOf, minOf, light, weather, clamp, isDark } from './time.js';
import { metres, outdoors, minutes } from './map.js';
import { note, use, plan, chance } from './record.js';
import { where, asleep, alive, street, level } from './people.js';
import { tie } from './bonds.js';
export const start = (W) => { W.deeds = {}; W.holds = {}; W.fresh = []; W.traces = {}; W.heardTalk = {}; };
export const has = (W, p, d) => (W.holds[p] ?? []).find((h) => h.d === d);
export const about = (W, D, p, who, least = 0) => (W.holds[p] ?? []).filter((h) => h.who >= least && W.deeds[h.d].by === who);
// a deed enters the world: what, by whom, on whom, where, how grave (0 to 1) and which entry it is
export function deed(W, x) { let id = `${x.k}.${x.by}.${x.on ?? x.at}.${Math.round(W.now)}`; while (W.deeds[id]) id += "'"; W.deeds[id] = { id, k: x.k, by: x.by, on: x.on ?? null, at: x.at, m: W.now, sev: x.sev, lvl: x.lvl ?? 1, e: x.e, men: x.men ?? [], loss: x.loss ?? 0, thing: x.thing ?? null, manner: x.manner ?? 1, wash: 0, kind: x.kind ?? null }; return id; }
const KEEP = ['d', 'how', 'from', 'at', 'm', 'sure', 'who', 'hop'];
// a person comes to hold something, or to hold it better. What he had before stays as the way he came to it.
export function learn(W, D, p, h) {
  if (!alive(W, p) && p !== D.roles.me) return null; const l = (W.holds[p] ??= []), old = l.find((x) => x.d === h.d); h = { ...h, m: W.now, sure: Math.round(clamp(h.sure) * 100) / 100, hop: h.hop ?? 0 };
  if (old) { if (h.who <= old.who && h.sure <= old.sure + 0.05) return null; const was = Object.fromEntries(KEEP.map((k) => [k, old[k]])); (old.was ??= []).push(was); if (old.was.length > 3) old.was.shift(); const better = h.who > old.who; if (better) Object.assign(old, h, { sure: Math.max(h.sure, old.sure * 0.9) }); else old.sure = Math.min(0.95, Math.max(old.sure, h.sure) + 0.03); if (better) W.fresh.push([p, h.d]); use(W, 'memory.weighed'); W.learned?.(p, old); return old; }
  l.push(h); W.fresh.push([p, h.d]); use(W, 'memory.hold'); use(W, 'memory.' + h.how); W.learned?.(p, h); return h;
}
// whoever saw his face when it was done knows him when he stands before him again by light, days later or the same evening
export function faceAgain(W, D, one) { const me = D.roles.me, at = W.me.where.at, l = one ? [one] : at ? D.ids.filter((p) => (W.holds[p] ?? []).some((h) => h.who === 3) && alive(W, p) && where(W, D, p).at === at && !asleep(W, D, p)) : []; for (const p of l) for (const h of W.holds[p] ?? []) { const x = W.deeds[h.d]; if (h.who !== 3 || x.by !== me || !['saw', 'felt'].includes(h.how) || h.sure < 0.4 || W.now - x.m < 45 || W.now - x.m > 14 * DAY) continue; if (h.tried === dayOf(W.now)) continue; h.tried = dayOf(W.now); if (chance(W, `face|${p}|${h.d}|${dayOf(W.now)}`) >= D.n.face_again) continue; const e = note(W, { r: 'memory.face', k: 'knows.face', who: p, to: me, at: one ? null : at, n: { deed: h.d }, knows: [h.d], b: [x.e], v: 2 }); learn(W, D, p, { d: h.d, how: 'saw', from: p, at: one ? null : at, sure: Math.max(0.7, h.sure), who: 4, e }); use(W, 'memory.face'); } }
export const takeFresh = (W) => W.fresh.splice(0); export const refresh = (W, l) => { W.fresh.push(...l); };
// how far off, in the light and weather of the moment, a figure still reads as something
export const eff = (D, W, dist, lit) => dist / (Math.sqrt(lit) * (D.sky[weather(D, W.seed, W.now)].sight ?? 1));
// who can see or hear a deed. o: open (nobody can miss it), quiet 0 to 1 (how little there is to notice), noise in metres by day,
// lit (a light value), mask, car (which names itself), known (give-away factors multiplied), here (people who are part of it)
export function perceive(W, D, id, o = {}) {
  const x = W.deeds[id], me = D.roles.me, lit = o.lit ?? light(D, W.now, x.at, o.how), out = outdoors(D, x.at), x0 = minOf(W.now), late = x0 >= 22 * 60 || x0 < 5 * 60, wx = weather(D, W.seed, W.now), saw = [], heard = [];
  const reach = (o.noise ?? 0) * (late ? D.t['noise.night_factor'] : 1) * (wx === 'rain' ? D.t['noise.rain_factor'] : wx === 'drizzle' ? D.t['noise.drizzle_factor'] : 1) * (late ? 1 : D.t['gun.sound.busy_factor']) * (W.today?.loud && x0 >= W.today.loud[0] && x0 <= W.today.loud[1] ? 0.3 : 1); if (o.noise) { use(W, 'memory.noise'); if (wx !== 'dry_overcast') use(W, 'memory.rainhush'); if (W.today?.loud && x0 >= W.today.loud[0] && x0 <= W.today.loud[1]) use(W, 'memory.drowned'); } if (o.car) x.car = true;
  for (const p of [x.by, ...x.men]) if (p) learn(W, D, p, { d: id, how: 'did', from: p, at: x.at, sure: 1, who: 4 });
  if (x.on && x.on !== x.by && o.felt !== false && D.people[x.on]) { const w = where(W, D, x.on); if (x.on === me || w.at === x.at) { const known = x.by === me ? !!W.knows[x.on] : D.people[x.by] && (tie(D, x.on, x.by) > 0 || level(D, x.by) === 1); learn(W, D, x.on, { d: id, how: 'felt', from: x.on, at: x.at, sure: 0.95, who: o.mask ? 2 : known ? 4 : lit > 0.2 ? 3 : 1 }); saw.push(x.on); } }
  for (const p of D.ids) { if (p === x.by || p === x.on || x.men.includes(p) || o.but?.includes(p) || !alive(W, p)) continue; const w = where(W, D, p); let dist, same = w.at === x.at;
    if (!w.at) { if (!w.to || w.kept || !out) continue; const d = metres(D, w.to, x.at); if (d > 30) continue; dist = 8 + chance(W, `pass|${p}|${id}`) * 40; if (chance(W, `by|${p}|${id}`) > 0.35) continue; use(W, 'memory.passer'); }
    else if (same) dist = 3 + chance(W, `dist|${p}|${id}`) * (out ? 22 : 7); else dist = metres(D, w.at, x.at);
    if (dist > 420) continue; const sleeps = w.at && asleep(W, D, p), indoors = w.at && !outdoors(D, w.at), window = indoors && out && !same;
    let who = -1; if (!sleeps && (same || (out && (!indoors || window) && dist <= 40))) { let e = eff(D, W, dist, lit) * (window ? 1.25 : 1); if (o.dog) e *= 0.8; const knows = x.by === me ? !!W.knows[p] : level(D, x.by) === 1 || tie(D, p, x.by) > 0; who = e <= 25 && knows && !o.mask ? 4 : e <= 8 ? (o.mask ? 2 : 3) : e <= 18 ? 2 : e <= 35 ? 1 : -1; if (o.car && who >= 1) { who = x.by === me && W.look?.strange > W.now ? 2 : 4; if (who === 2) use(W, 'cars.stranger'); } use(W, who === 4 ? 'memory.recognised' : 'memory.sight');
      const notice = o.open ? 1 : clamp((1 - (o.quiet ?? 0.5)) * (same ? 1 : 0.6) * (o.known ?? 1)); if (chance(W, `notice|${p}|${id}`) >= notice) who = -1; }
    if (who >= 0) { learn(W, D, p, { d: id, how: 'saw', from: p, at: w.at ?? x.at, sure: clamp(0.95 - eff(D, W, dist, lit) * 0.012 - (window ? 0.1 : 0) - (o.car && who === 4 ? 0.2 : 0), 0.35, 0.95), who }); saw.push(p); }
    else if (reach > 0) { const through = same ? 1 : indoors ? (o.loud ? 0.7 : 0.4) : 1; if (dist <= reach * through) { const cab = o.cab && dist <= 60 && chance(W, `lookout|${p}|${id}`) < o.cab; learn(W, D, p, cab ? { d: id, how: 'saw', from: p, at: w.at ?? x.at, sure: 0.6, who: x.by === me && W.look?.strange > W.now ? 2 : W.knows[p] ? 4 : 3 } : { d: id, how: 'heard', from: p, at: w.at ?? x.at, sure: 0.3, who: 0 }); (cab ? saw : heard).push(p); if (cab) { x.cab = true; use(W, W.look?.strange > W.now ? 'cars.stranger' : 'memory.cabatdoor'); } if (sleeps) use(W, 'memory.woken'); use(W, 'memory.sound'); } } }
  // the street: unnamed eyes. One of them goes to the nearest named person, or to a constable, with what he saw.
  if (out) { const n = street(W, D, x.at), eye = o.open ? 0.9 : clamp((1 - (o.quiet ?? 0.5)) * (o.known ?? 1)) * 0.7, seen = Math.round(n * eye * Math.min(1, lit + 0.15)); if (seen > 0) { const e = eff(D, W, 14, lit); W.deeds[id].crowd = seen; if (e <= 35) plan(W, W.now + 4 + Math.round(chance(W, `street|${id}`) * 20), 'memory.street', { key: id, d: id, who: o.car || (o.cab && chance(W, `plate|${id}`) < o.cab) ? (o.car || !(W.look?.strange > W.now) ? 4 : 2) : e <= 8 ? 3 : e <= 20 && !o.mask ? 3 : 1, sure: 0.6 }); use(W, 'memory.street'); } }
  if (!o.notrace && !saw.length) trace(W, D, id); W.ears?.(W, D, id, reach); return { saw, heard };
}
export const RUN = { 'memory.street': (W, D, a) => { const x = W.deeds[a.d]; if (!x) return; let best = null, bd = 1e9; for (const p of D.ids) { const w = where(W, D, p); if (!w.at || p === x.by || x.men.includes(p) || asleep(W, D, p) || has(W, p, a.d) || !alive(W, p)) continue; const d = metres(D, w.at, x.at) * (D.roles.officers.includes(p) ? 0.5 : 1); if (d < bd) { bd = d; best = p; } } if (best && bd <= 160) { const e = note(W, { r: 'memory.street', k: 'street.tells', to: best, at: where(W, D, best).at, n: { deed: a.d }, c: ['p:' + best], b: [x.e], v: 0 }); learn(W, D, best, { d: a.d, how: 'told', from: 'street', at: where(W, D, best).at, sure: a.sure, who: a.who === 3 && x.by === D.roles.me && W.name?.rung >= 2 ? 4 : a.who, hop: 1, e }); } },
  // an unseen deed is found by whoever's round brings him there next
  'memory.find': (W, D, a) => { const x = W.deeds[a.d], t = W.traces[a.d]; if (!x || !t || t.done) return; const w = where(W, D, a.who); if (w.at !== x.at || !alive(W, a.who)) { trace(W, D, a.d); return; } t.done = W.now; const e = note(W, { r: 'memory.find', k: 'found', who: a.who, at: x.at, n: { deed: a.d }, b: [x.e], v: 1 }); learn(W, D, a.who, { d: a.d, how: 'found', from: a.who, at: x.at, sure: 0.6, who: x.mark ? 2 : 0, e }); if (x.on === D.roles.me) W.harmTold?.(W, D, a.who, a.d, e); use(W, 'memory.find'); },
  'memory.talk': (W, D) => { talk(W, D); plan(W, W.now + 30, 'memory.talk', { key: 'talk' }); } };
export const untrace = (W, id) => { if (W.traces[id]) W.traces[id].done = W.now; };
// marks a deed carries, set by whoever finds them out, written only here
export const markDeed = (W, d, k, v) => { const x = W.deeds[d]; if (x) x[k] = v; }; export const addTo = (W, d, k, v) => { const x = W.deeds[d]; if (x) (x[k] ??= []).push(v); };
export const heardOf = (W, d, p) => { W.heardTalk[`${d}|${p}`] = W.now; };
export const markHold = (W, p, d, k, v) => { const h = has(W, p, d); if (h) h[k] = v; };
// whom a person holds to blame: the hand that did it, or the man who sent it when they know whose man it was
export const blames = (W, D, p, x) => (x.sent && x.by !== x.sent && (W.knows[p] || (D.people[p] && level(D, p) === 1)) && W.hisMan?.(W, D, x.by) ? x.sent : x.by);
function trace(W, D, id) { const x = W.deeds[id], p0 = D.place[x.at]; if (!p0) return; for (let t = W.now + 5; t < W.now + 3 * DAY; t += 15) { for (const p of [x.on, ...D.ids]) { if (!p || p === x.by || x.men.includes(p) || !D.people[p] || p === D.roles.me) continue; const w = where(W, D, p, t); if (w.at === x.at && !w.kept && alive(W, p) && !(asleep(W, D, p, t) && isDark(D, t) && t < W.now + 60)) { W.traces[id] = { who: p, at: t }; plan(W, t, 'memory.find', { key: id, d: id, who: p }); return; } } } }
// how long the town still talks of a kind of deed, in days
export const cools = (D, x) => (x.sev >= 1 ? 999 : x.sev >= 0.7 ? 7 : x.lvl >= 2 ? D.t['cool.break_in_game_days'] : x.sev >= 0.4 ? D.t['cool.lift_game_days'] : D.t['cool.scuffle_game_days']);
const FEAR = 0.5;
// talk: every half hour, whoever is together passes on one thing, if sureness, tie and mouth carry it
export function talk(W, D) {
  const room = {}; for (const p in W.holds) { if (p === D.roles.me || !D.people[p]) continue; const w = where(W, D, p); if (w.at && !asleep(W, D, p) && alive(W, p)) (room[w.at] ??= []); } const all = {}; for (const p of D.ids) { const w = where(W, D, p); if (w.at && room[w.at] && alive(W, p) && !w.kept && !asleep(W, D, p)) (all[w.at] ??= []).push(p); }
  const mine = W.me?.where?.at;
  for (const place in all) { const l = all[place]; if (l.length < 2 && place !== mine) continue; for (const p of l) { const hs = W.holds[p]; if (!hs) continue; const t = D.people[p].temper; for (const q of l) { if (q === p) continue; const b = tie(D, p, q) || (t.mouth >= 0.7 ? 0.15 : 0); if (!b || (t.mouth <= 0.2 && b < 0.5)) continue; let best = null, bs = 0; for (const h of hs) { const x = W.deeds[h.d]; if (h.hop > 4 || W.now - x.m > cools(D, x) * DAY || h.hush) continue; if (h.how === 'did' && (x.by === D.roles.me || b < 0.5 || D.roles.officers.includes(q) || (x.on && tie(D, q, x.on) >= 0.4) || chance(W, `owns up|${h.d}|${q}`) >= 0.15 + 0.5 * t.mouth)) continue; const o = has(W, q, h.d); if (o && o.who >= h.who) continue; if (x.by === q || x.men.includes(q)) continue; const mine2 = x.by === D.roles.me; if (mine2 && (W.fear[p] >= FEAR ? b < 0.7 : false)) continue; const pass = h.sure * b * (0.5 + 0.9 * t.mouth); if (x.sev >= 1 || pass >= 0.2) { const s = x.sev + h.sure * 0.2 + h.who * 0.02; if (s > bs) { bs = s; best = h; } } }
        if (!best) continue; const x = W.deeds[best.d], loyal = x.by === D.roles.me && best.who === 4 && (W.regard[p] >= 0.55 || D.people[p].quiet === 'owner') && t.mouth < 0.8; learn(W, D, q, { d: best.d, how: 'told', from: p, at: place, sure: best.sure * (b >= 0.6 ? 0.85 : 0.75), who: loyal ? Math.min(2, best.who) : best.who, hop: best.hop + 1 }); use(W, best.how === 'did' ? 'memory.ownsup' : 'memory.told');
        if (place === mine && chance(W, `over|${best.d}|${p}|${Math.floor(W.now / 30)}`) < 0.6) overhear(W, D, p, q, best); } } }
}
// what he overhears where he sits: who is telling whom, and of what. It is how he learns who holds something on him.
function overhear(W, D, p, q, h) { const me = D.roles.me, x = W.deeds[h.d]; use(W, 'memory.overheard'); if (has(W, me, h.d) && !(x.by === me)) return; const key = `${h.d}|${p}`; if (W.heardTalk[key]) return; W.heardTalk[key] = W.now; const e = note(W, { r: 'memory.overheard', k: 'overhears', who: me, to: p, at: W.me.where.at, n: { deed: h.d, about: q }, b: [x.e], v: x.by === me ? 2 : 1 }); if (x.by !== me) learn(W, D, me, { d: h.d, how: 'told', from: p, at: W.me.where.at, sure: h.sure * 0.8, who: h.who, hop: h.hop + 1, e }); }
// shedding what a witness holds: a changed coat, a barber, a respray take the mark away from those who only had the mark
export function shed(W, D, slot, b) { let n = 0; const l = [], me = D.roles.me; for (const p in W.holds) for (const h of W.holds[p]) if (h.who === 2 && h.how !== 'did' && W.deeds[h.d].by === me && !h.shed) { h.who = 1; h.shed = slot; n++; if (!l.includes(p)) l.push(p); } if (n) note(W, { r: 'memory.shed', k: 'sheds', who: me, at: W.me.where.at, n: { how: slot, holds: n }, c: l.map((p) => 'p:' + p), b, v: 1 }); return n; }
export const hush = (W, p, d, e) => { const h = has(W, p, d); if (h) { h.hush = e; use(W, 'memory.hush'); } };
export const doubt = (W, p, d, by) => { const h = has(W, p, d); if (h) { h.sure = Math.max(0.1, Math.round((h.sure - by) * 100) / 100); use(W, 'memory.doubt'); } };
export const knowers = (W, D, d, least = 4, sure = 0.4) => D.ids.filter((p) => { const h = has(W, p, d); return h && h.who >= least && h.sure >= sure && !h.hush; });
export { minutes };
