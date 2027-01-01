// Three levels of people. Those with a card of their own act; the other named ones live their routine, carry talk and lend a
// hand to someone they are tied to; everybody else is the street: counted by zone and hour, seen, and never remembered.
// Where a person is follows from his routine, his errands and where he is kept: it is worked out, never set by hand.
// Owns: errands, kept (custody, hospital, away, dead), along (whoever goes about with him), duty.
import { DAY, dayOf, minOf, wday, band, pick, weather, clamp } from './time.js';
import { minutes, metres, outdoors, shutGood } from './map.js';
import { chance, use } from './record.js';
export const start = (W) => { W.errands = {}; W.kept = {}; W.along = {}; W.duty = {}; };
// work he gives a person: a car by day, a car by night, a post to stand at. From that day it takes the place of those hours of
// that person's own routine; the rest of the day stays his own.
const DUTY = new Map(), H6 = 360, H18 = 1080;
function dutyRows(D, p, q, d) {
  const key = `${p}|${q.as}|${q.at}|${q.a}|${q.b}|${d}`; let l = DUTY.get(key); if (l) return l; const own = D.day[p][d], home = D.people[p].home, at = (x) => { let i = own.length - 1; while (i > 0 && own[i].m > x) i--; return own[i]; }, A = q.a, B = q.b, act = q.as === 'post' ? 'stands at his post' : 'at the wheel';
  if (B > A) { l = [...own.filter((r) => r.m < A && !(q.as !== 'post' && r.m > 0 && r.at !== home)), { m: A, at: q.at, act }, ...(B - A > 420 ? [{ m: A + 390, at: q.rest, act: 'his break' }, { m: A + 435, at: q.at, act }] : []), { m: B, at: at(B).at, act: at(B).act }, ...own.filter((r) => r.m > B)]; if (l[0].m > 0) l.unshift({ m: 0, at: home, act: 'home' }); }
  else l = [{ m: 0, at: q.at, act: act + ' (the night)' }, { m: B, at: home, act: 'asleep' }, { m: Math.max(B + 480, 840), at: at(Math.max(B + 480, 840)).at, act: at(Math.max(B + 480, 840)).act }, ...own.filter((r) => r.m > Math.max(B + 480, 840) && r.m < A), { m: A, at: q.at, act: act + ' (the night)' }];
  DUTY.set(key, l); return l;
}
const dutyAt = (W, p, m) => { const l = W.duty[p]; if (l) for (let i = l.length - 1; i >= 0; i--) if (m >= l[i].from && (l[i].to == null || m < l[i].to)) return l[i]; return null; };
export const onDuty = (W, p) => { const l = W.duty[p]?.at(-1); return l && l.to == null ? l : null; };
// one piece of work a person: a new one ends the old one. It begins at the next midnight, so that nobody is moved in the middle of a day.
export function duty(W, D, p, q) { const l = (W.duty[p] ??= []), z = l.at(-1), from = (dayOf(W.now) + 1) * DAY; if (z && z.to == null) { if (q && z.as === q.as && z.at === q.at && z.a === q.a) return; z.to = from; if (z.from >= from) l.pop(); } if (q) { l.push({ from, to: null, rest: D.roles.caff, ...q }); use(W, 'people.duty'); }
  // from another post the way is another one: what he had promised for the days after is set off for from there (third round)
  if (D) anew(W, D, p, from); else W.anew?.(W, p, from); }
export function anew(W, D, p, from) { const later = W.weeks ? (W.errands[p] ?? []).filter((x) => x.leave >= from && x.to > x.from) : []; if (later.length) { W.errands[p] = W.errands[p].filter((x) => !later.includes(x)); for (const x of later) send(W, D, p, x.at, x.from, x.to - x.from, x.why, 5); use(W, 'people.duty.later'); } }
const rowsOf = (W, D, p, m) => { const q = W.duty[p] ? dutyAt(W, p, m) : null; return q ? dutyRows(D, p, q, wday(m)) : D.day[p][wday(m)]; };
export const level = (D, p) => (['principal', 'firm', 'rival_man', 'officer'].includes(D.people[p]?.kind) ? 1 : D.people[p] ? 2 : 3);
const how = (D, a, b) => (metres(D, a, b) <= 200 ? 'foot' : 'bike');
export const legs = (D, a, b) => minutes(D, a, b, how(D, a, b));
// the routine's place at minute m, or null while he is on his way to it
// a shop that is shut for good is on nobody's way any more: that hour is spent at home
const open = (D, p, r, m) => (shutGood(r.at, m) ? { ...r, at: D.people[p].home } : r);
function routine(W, D, p, m) { const l = rowsOf(W, D, p, m), x = minOf(m); let i = l.length - 1; while (i > 0 && l[i].m > x) i--; const now = open(D, p, l[i], m), back = open(D, p, i ? l[i - 1] : m >= DAY ? rowsOf(W, D, p, m - DAY).at(-1) : D.day[p][(wday(m) + 6) % 7].at(-1), m), since = x - now.m, t = back.at === now.at ? 0 : legs(D, back.at, now.at); return since < t ? { at: null, to: now.at, from: back.at, act: 'on the way' } : { at: now.at, act: now.act }; }
const plain = (W, D, p, m) => { const r = routine(W, D, p, m); return r.at ?? r.to; };
export function keptAt(W, p, m = W.now) { const k = W.kept[p]; if (!k) return null; for (let i = k.length - 1; i >= 0; i--) if (m >= k[i].from && m < k[i].to) return k[i]; return null; }
export function where(W, D, p, m = W.now) {
  if (p === D.roles.me) return W.me ? W.me.where : { at: null };
  // in the evening that was there before the town, eleven people stand where that evening has them
  const v = W.lent; if (v && m >= v.from && m < v.until && v.at[p] !== undefined) return { at: v.at[p], act: 'in an evening of its own' };
  const k = keptAt(W, p, m); if (k) return { at: k.at, act: k.why, kept: true };
  const s = W.along[p]; if (s && m >= s.from && m < s.to) return m >= W.now ? { ...W.me.where, side: true } : { at: null, to: W.me.where.at, act: 'with him' };
  const l = W.errands[p]; if (l) for (let i = l.length - 1; i >= 0; i--) { const e = l[i]; if (m >= e.from && m < e.to) return { at: e.at, act: e.why, errand: true }; if (m >= e.leave && m < e.from) return { at: null, to: e.at, act: 'on the way', errand: true }; if (m >= e.to && m < e.to + 1500) { const to = plain(W, D, p, m); if (m < e.to + legs(D, e.at, to)) return { at: null, to, act: 'on the way' }; break; } }
  return routine(W, D, p, m);
}
// every named person lives the coming day by a routine of his own
export const daily = (W, D) => { use(W, 'people.day', D.ids.filter((p) => alive(W, p) && !where(W, D, p, W.now + 1).kept).length); };
// whoever has gone from the Hook for good acts here no more than the dead do (in the new town; the old one never asked)
export const forGood = (W, p) => (W.kept[p] ?? []).some((k) => k.why === 'dead' || (W.on && k.why === 'gone from the Hook'));
// and whoever has been sent out of the town for two weeks acts here no more until he is back
export const alive = (W, p) => !forGood(W, p) && !(W.why && (W.kept[p] ?? []).some((k) => k.why === 'out of the town' && k.to > W.now));
const away = (W, p, a) => W.lent && a < W.lent.until && W.lent.at[p] !== undefined;
export const free = (W, p, a = W.now, b = a) => { if (away(W, p, a)) return false; for (const k of W.kept[p] ?? []) if (k.from < b + 1 && k.to > a) return false; for (const e of W.errands[p] ?? []) if (e.leave < b + 1 && e.to > a) return false; return true; };
const clear = (W, p, a, b) => { if (away(W, p, a)) return false; for (const k of W.kept[p] ?? []) if (k.from < b && k.to > a) return false; for (const e of W.errands[p] ?? []) if (e.leave < b + 120 && e.to > a) return false; return true; };
// send a person somewhere for a while. He sets off from wherever he will then be; if he cannot be there in time he comes
// later, up to "latest" minutes; if not at all, null comes back and whoever asked must do without him.
export function send(W, D, p, place, at, stay, why, latest = 90) {
  if (!alive(W, p)) return null; const t0 = Math.max(at, W.now);
  for (let arr = t0; arr <= t0 + latest; arr += 5) { if (!clear(W, p, arr, arr + stay)) continue; const h = where(W, D, p, arr); if (h.at === place) { put(W, p, { leave: arr, from: arr, to: arr + stay, at: place, why }); use(W, 'people.errand'); return arr; }
    for (let L = arr; L >= W.now; L -= 5) { const w = where(W, D, p, L); if (!w.at) continue; if (L + legs(D, w.at, place) <= arr) { if (!clear(W, p, L, arr + stay)) break; put(W, p, { leave: L, from: arr, to: arr + stay, at: place, why }); use(W, 'people.errand'); return arr; } } }
  return null;
}
// he breaks off where he stands and goes on from there, by car if there is one to be had
export function onward(W, D, p, place, at, stay, why, latest = 30) {
  const e = (W.errands[p] ?? []).find((k) => k.from <= W.now && k.to > W.now); if (!alive(W, p) || !e || e.at === place) return null; const to = e.to, arr = Math.max(at, W.now + Math.min(legs(D, e.at, place), 4 + minutes(D, e.at, place, 'car'))); if (arr > at + latest) return null; e.to = W.now;
  if (!clear(W, p, W.now, arr + stay)) { e.to = to; return null; } put(W, p, { leave: W.now, from: arr, to: arr + stay, at: place, why }); use(W, 'people.onward'); return arr;
}
// an errand that has him there already is made longer; one that came to nothing is taken back, and only that one
export function stretch(W, p, place, m, until) { for (const e of W.errands[p] ?? []) if (e.at === place && e.from <= m && e.to > m) { if (e.to >= until) return true; if (!clear(W, p, e.to + 1, until)) return false; e.to = until; use(W, 'people.longer'); return true; } return false; }
// what somebody is at is cut short, because something else weighs more: the last evening
export const cuts = (W, p, m) => { for (const e of W.errands[p] ?? []) if (e.from <= m && e.to > m) e.to = m; use(W, 'people.cuts'); };
export const withdraw = (W, p, place, arr) => { W.errands[p] = (W.errands[p] ?? []).filter((e) => !(e.at === place && e.from === arr)); };
const put = (W, p, e) => { (W.errands[p] ??= []).push(e); W.errands[p].sort((a, b) => a.leave - b.leave || a.to - b.to); };

// hold a person who is on an errand now: he stays where he is until then
export const hold = (W, D, p, until, why) => { const w = where(W, D, p); if (!w.at || w.kept) return false; for (const e of W.errands[p] ?? []) if (e.from <= W.now && e.to > W.now) { e.to = Math.max(e.to, until); return true; } put(W, p, { leave: W.now, from: W.now, to: until, at: w.at, why }); return true; };
// kept somewhere whether he will or not: a cell, a hospital bed, away. It begins when he can have got there.
export function keep(W, D, p, at, mins, why) { const w = where(W, D, p), g = w.at ? null : (W.errands[p] ?? []).find((x) => x.leave <= W.now && x.from > W.now), from = W.now + (w.at ? minutes(D, w.at, at, 'car') : (g ? g.from - W.now : 20) + (w.to ? minutes(D, w.to, at, 'car') : 0)), later = why === 'dead' ? [] : (W.errands[p] ?? []).filter((x) => x.leave > W.now && x.from > from + mins + 20 && x.to > x.from), e = W.errands[p] = (W.errands[p] ?? []).filter((x) => x.leave <= W.now); for (const x of e) if (x.to > W.now) { x.to = W.now; if (x.from > W.now) x.from = W.now; }
  for (const k of W.kept[p] ?? []) if (k.to > W.now) k.to = W.now; (W.kept[p] ??= []).push({ from, to: from + mins, at, why }); put(W, p, { leave: W.now, from, to: from, at, why }); put(W, p, { leave: from + mins, from: from + mins, to: from + mins, at, why });
  // what he had promised for after that still stands, if he can get there from where they let him go
  for (const x of later) send(W, D, p, x.at, x.from, x.to - x.from, x.why, 5); return from; }
// he stands there at this minute, and goes on from there to wherever his day has him
export const stood = (W, p, at, why) => put(W, p, { leave: W.now, from: W.now, to: W.now, at, why });
export function release(W, p) { for (const k of W.kept[p] ?? []) if (k.to > W.now && k.from <= W.now) { W.errands[p] = W.errands[p].filter((e) => !(e.leave === k.to && e.at === k.at)); k.to = W.now; put(W, p, { leave: W.now, from: W.now, to: W.now, at: k.at, why: 'let go' }); } }
export const asleep = (W, D, p, m = W.now) => { const x = minOf(m), w = where(W, D, p, m); if (/asleep/.test(w.act ?? '')) return true; return (x >= 23 * 60 || x < 6 * 60) && w.at === D.people[p].home && !/night|awake|shift/.test(w.act ?? ''); };
// at the edge of the town many people live behind one name: whoever is at home there is behind his own door, and not in a room with the rest
export const apart = (D, p, place) => D.place[place]?.kind === 'soft_edge' && D.people[p]?.home === place;
export const at = (W, D, place, m = W.now) => D.ids.filter((p) => where(W, D, p, m).at === place && alive(W, p) && !apart(D, p, place));
// the street: how many unnamed people are about, by zone, hour and weather
export function street(W, D, place, m = W.now) { const p = D.place[place]; if (!p || p.off) return 0; const zone = D.zones.find((z) => z.id === p.zone) ?? D.zones[0], b = zone.b[band(D, m)] ?? [0, 2]; const base = b[0] + chance(W, `street|${place}|${Math.floor(m / 30)}`) * (b[1] - b[0]); use(W, 'people.street'); const x = minOf(m), c = (W.today?.day === dayOf(m) ? W.today.crowd : []).find(([a, b]) => x >= a && x <= b), k = D.sky[weather(D, W.seed, m)].crowd ?? 1; if (k !== 1) use(W, 'people.weather'); return Math.round(base * k * (c ? c[2] : 1)); }
export { DAY, dayOf, pick, clamp, outdoors };
// carried by a cab: he leaves with it, arrives with it, and stays where it put him down until his own hours call him on
export function ride(W, D, p, leave, arr, place, stay, why) { if (!clear(W, p, leave, arr + stay)) return false; put(W, p, { leave, from: arr, to: arr + stay, at: place, why }); use(W, 'people.ride'); return true; }
export function until(W, D, p, place, m) { const l = rowsOf(W, D, p, m), x = minOf(m); for (const r of l) if (r.m >= x - 30 && r.m <= x + 100 && r.at === place) return Math.max(5, r.m - x + 5); return 40; }
// at his side: from the place they are both in, for some hours; then he goes his own way from wherever they stand
export function join(W, D, p, until) { const w = where(W, D, p); if (w.at !== W.me.where.at || !w.at || w.kept || !clear(W, p, W.now, until)) return false; W.along[p] = { from: W.now, to: until }; use(W, 'people.beside'); return true; }
export function part(W, D, p, at = W.me.where.at) { const s = W.along[p]; if (!s) return; delete W.along[p]; if (at) put(W, p, { leave: W.now, from: W.now, to: W.now, at, why: 'parts from him' }); }
export const longer = (W, p, m) => { const x = W.along[p]; if (x && clear(W, p, W.now, m)) x.to = Math.max(x.to, m); };
export const sided = (W) => Object.keys(W.along).filter((p) => W.along[p].to > W.now);
