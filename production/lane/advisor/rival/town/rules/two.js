// Two want him. On most evenings two people whom he knows by name want the same hours of him, and each has something to give for them that the
// other has not: money, a thing worth knowing, a good name, somebody's liking, a danger less. He can be with one of them. He hears of both beforehand;
// he gives his word to one, or to neither, sends a man to the second, or leaves it open until the hour. What either of them wants stands in
// data/two.json; who they are comes out of tempers, purses, ages, streets and debts. An hour that he has been given already counts as the first.
// Owns: two.
import { DAY, dayOf, minOf } from './time.js';
import { metres } from './map.js';
import { note, use, chance, plan, promise, put, openDue } from './record.js';
import { where, send, alive, asleep, hold, withdraw } from './people.js';
import { move, owed, lower } from './purse.js';
import { like, meet, refuses } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as F from './firm.js';
import * as Dd from './deeds.js';
import * as Th from './threads.js';
import { badName, goodName } from './fares.js';
import { on } from './on.js';
const me0 = (D) => D.roles.me, homeOf = (D, p) => D.people[p].home, shopOf = (D, p) => Object.keys(D.place).find((id) => D.place[id].owner === p && !D.place[id].off && D.place[id].access === 'hours' && D.threads.n.shops.includes(D.place[id].kind)) ?? null;
export function start(W, D) { if (on(W, 'two')) W.two = { n: 0, list: {}, used: {}, met: {}, done: {}, want: D.two.n.first, again: [] }; }
export function first(W, D) { if (W.two) for (const m of D.two.n.looks) plan(W, m > minOf(W.now) ? dayOf(W.now) * DAY + m : (dayOf(W.now) + 1) * DAY + m, 'two.looks', { key: String(m), m }); }
// ---- who wants what ----
// what somebody saw him do and has not yet taken to the police; what somebody has been told of him, and by whom
const saw = (W, D, p) => (W.holds[p] ?? []).filter((h) => h.how === 'saw' && h.who === 4 && !h.hush && W.now - h.m < 6 * DAY && W.deeds[h.d].by === me0(D) && W.deeds[h.d].on !== p && W.deeds[h.d].sev >= 0.3 && !W.law.reports.some((r) => r.p === p && r.d === h.d) && W.mayRaise?.(W, D, p, h.d) !== false).sort((a, b) => W.deeds[b.d].sev - W.deeds[a.d].sev || (a.d < b.d ? -1 : 1))[0]?.d ?? null;
const told = (W, D, p) => (W.holds[p] ?? []).filter((h) => h.how === 'told' && h.who >= 3 && D.people[h.from] && h.from !== me0(D) && h.from !== p && W.deeds[h.d].by === me0(D) && W.now - h.m < 8 * DAY && !W.two.done[`${h.d}|${h.from}`] && W.mayRaise?.(W, D, p, h.d) !== false).sort((a, b) => W.deeds[b.d].sev - W.deeds[a.d].sev || (a.d < b.d ? -1 : 1))[0] ?? null;
const debtOf = (W, D, p) => owed(W, p, me0(D), 'money').filter((d) => d.pence >= 500).sort((a, b) => b.pence - a.pence)[0] ?? null;
const busy = (W, p) => Object.values(W.threads?.list ?? {}).some((t) => !t.end && (t.p === p || t.q === p)) || Object.values(W.dues).some((d) => !d.by && d.asks && d.who === p && d.at > W.now);
// whoever stands by him from the first week does not go off with a boat by chance: that one is lost by his own choice or not at all
const forGood = (r) => /"leaves"/.test(JSON.stringify(r));
const can = (W, D, p, posts, again, sore) => alive(W, p) && p !== me0(D) && !refuses(W, p) && !where(W, D, p).kept && !D.roles.officers.includes(p) && D.people[p].kind !== 'rival_man' && (posts ? D.people[p].kind !== 'officer' : ['regular', 'minor', 'firm'].includes(D.people[p].kind)) && (sore || W.regard[p] > -0.1) && !(W.near?.p === p && W.near.lost) && (again || !(W.two.met[p] > W.now - 5 * DAY)) && !busy(W, p) && !Object.values(W.matters).some((q) => q.open && q.by === p && q.on === me0(D));
const spotOf = (W, D, r, p, q) => (r.at === 'home' ? homeOf(D, p) : r.at === 'shop' ? shopOf(D, p) : r.at === 'qshop' ? shopOf(D, q) : r.at === 'quay' ? D.roles.water[Math.floor(chance(W, `quay|${r.id}|${dayOf(W.now)}`) * D.roles.water.length)] : D.roles[r.at]);
function cast(W, D, r, not) {
  const key = `two|${dayOf(W.now)}`, { roles, ...who } = r.who, near = (p) => (W.near?.p === p && !W.near.lost && ['liking', 'name'].includes(r.good) ? 1 : 0), l = (r.again ? [r.again.p] : roles ? roles.map((k) => D.roles[k]) : D.ids).filter((p) => !not.includes(p) && !(W.near?.p === p && forGood(r)) && can(W, D, p, !!roles || !!r.again, !!r.again, !!who.regard) && Th.fits(W, D, p, who) && (r.needs !== 'owes' || debtOf(W, D, p)) && (r.needs !== 'talk' || told(W, D, p)) && (r.needs !== 'saw' || saw(W, D, p))).map((p) => [(who.regard ? 0 : 0.7) * W.regard[p] + chance(W, `${key}|${r.id}|${p}`) + 0.35 * near(p) + (W.knows[p] ? 0.25 : 0), p]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1)).slice(0, 4);
  for (const [, p] of l) { const c = r.two ? Th.cast(W, D, { ...r, who }, [p], key) : { p, q: null }; if (!c || not.includes(c.q)) continue; const at = spotOf(W, D, r, p, c.q); if (!at || !D.place[at]?.xy || D.place[at].off) continue; return { p, q: c.q ?? null, at, deed: r.needs === 'saw' ? saw(W, D, p) : r.needs === 'talk' ? told(W, D, p).d : null }; } return null;
}
// ---- the evening ahead ----
const evening = (W, D) => { const N = D.two.n, d = dayOf(W.now) * DAY; return Object.values(W.dues).filter((u) => !u.by && u.asks && u.at >= d + N.from && u.at <= d + N.to); };
// an hour that is his already: a person by name, at a place in the town, whom he has not turned down
const known = (W, D, u) => { const p = u.who === me0(D) ? u.to : u.who; return D.people[p] && alive(W, p) && u.place && !D.place[u.place]?.off && W.me.keeps[u.id] !== false && !['court', 'service', 'questions', 'hearing', 'big', 'blow', 'the favour', 'early'].includes(u.what) ? p : null; };
const goodOf = (D, u) => D.two.cards[u.a?.c]?.good ?? D.two.hours[u.what]?.good ?? 'peace';
// whoever is told in time that he will not come does not wait for him: the hour is lifted there and then
function eveningDown(W, D, id, e, b, back) {
  const u = W.dues[id]; if (!W.two || !u || u.by || u.what !== 'evening') return; const p = u.who, t = Th.get(W, u.a?.id), s = Object.values(W.two.list).flatMap((z) => z.sides).find((q) => q.due === id);
  for (const k of [p, t?.q].filter(Boolean)) if (W.errands[k]) for (const x of W.errands[k].filter((y) => y.at === u.place && ['waits for him', 'is there as well'].includes(y.why) && y.leave > W.now + 5)) withdraw(W, k, u.place, x.from);
  const x = note(W, { r: 'two.no', k: 'two.no', who: p, to: me0(D), at: null, n: { th: t?.id, row: t?.row, place: u.place }, lifts: id, b: [e, b], v: 0 }); if (t) Th.goesOn(t, x); if (s) s.end = 'no'; use(W, 'two.no'); like(W, p, back ? -0.04 : -0.01, x, true);
  if (!on(W, 'left')) { if (t && !t.end) Th.goes(W, D, t, 'end:did without him'); } else W.leftOut(W, D, { key: id, p, e: x, hour: u.at, how: back ? 'back' : 'no', th: t?.id, row: t?.row, kind: 'evening' });
}
const side = (W, D, p, at, o) => ({ p, at, heard: false, said: null, ...o });
function opens(W, D, day, hour, a, b, own) {
  const X = W.two, id = `two.${X.n++}`, z = { id, day, hour, sides: [a, b], how: null, own: own || undefined, m: W.now }; X.list[id] = z; X.want = false; use(W, own ? 'two.first' : 'two.both'); return z;
}
// whoever wants the hour stands there, says so, and has something that he would like to have
function wants(W, D, r, c, hour) {
  const t = Th.opens(W, D, r, { p: c.p, q: c.q, deed: c.deed }, true, { two: true, f: { place: c.at, hour, ...(r.needs === 'owes' ? { owing: debtOf(W, D, c.p).pence } : {}), ...(c.q && W.firmOf?.(W, D, c.q) ? { firm: W.firmOf(W, D, c.q) } : {}), ...(r.again ? { again: r.again.k } : {}) } }), wp = where(W, D, c.p);
  const e = note(W, { r: 'two.word', k: 'word', who: c.p, to: me0(D), at: wp.at, n: { head: 'an evening', place: c.at, hour, th: t.id, row: r.id, s: '1', p: c.p, q: c.q ?? undefined, deed: c.deed ?? undefined, v: t.v || undefined, f: { ...t.f } }, knows: c.deed && M.has(W, c.p, c.deed) ? [c.deed] : [], b: [t.e, `row:thread:${r.id}`, r.needs === 'owes' ? debtOf(W, D, c.p).from : null].filter(Boolean), v: 0 });
  Th.goesOn(t, e); const due = promise(W, { at: hour, what: 'evening', who: c.p, to: me0(D), place: c.at, from: e, asks: true, run: 'two.hour', a: { id: t.id, at: c.at } }); (W.two.used[r.id] ??= []).push(W.now); W.two.met[c.p] = W.now; if (r.again) { W.two.again = W.two.again.filter((x) => x !== r.again); use(W, 'two.secondtime'); } use(W, `two.row.${r.id.slice(4)}`); return side(W, D, c.p, c.at, { th: t.id, row: r.id, due, good: r.good, e });
}
// whoever has let him off asks once more, some days later; then comes whatever has not been asked for a while
const rows = (W, D) => [...W.two.again.filter((x) => W.now >= x.from && W.now < x.to && alive(W, x.p)).map((x) => ({ ...D.two.rows.find((r) => r.id === x.row), again: x })), ...D.two.rows.filter((r) => { const u = W.two.used[r.id] ?? []; return u.length < (r.once ? 1 : 3) && !(u.at(-1) > W.now - D.two.n.rest * DAY); }).map((r) => [chance(W, `two|${r.id}|${dayOf(W.now)}`) * (r.w ?? 1) - 0.4 * (W.two.used[r.id]?.length ?? 0), r]).sort((a, b) => b[0] - a[0] || (a[1].id < b[1].id ? -1 : 1)).map(([, r]) => r)];
const stays = (W, D, c, hour) => { const arr = send(W, D, c.p, c.at, hour - 4, 75, 'waits for him', 3); if (arr == null) return null; if (c.q && c.at !== shopOf(D, c.q)) { if (send(W, D, c.q, c.at, hour - 2, 70, 'is there as well', 3) == null) { withdraw(W, c.p, c.at, arr); return null; } } else if (c.q && where(W, D, c.q, hour).at !== c.at) { withdraw(W, c.p, c.at, arr); return null; } return arr; };
// one for an hour that stands already, or two for an hour of their own
function looks(W, D) {
  const X = W.two, N = D.two.n, d = dayOf(W.now), x = minOf(W.now); if (d > N.last || Me.held(W) || Object.values(X.list).some((z) => z.day === d)) return;
  const l = evening(W, D), bound = l.some((u) => ['big', 'blow', 'court', 'service'].includes(u.what)) || Object.values(W.dues).some((u) => !u.by && ['big'].includes(u.what) && dayOf(u.at) === d); if (bound) return;
  const have = l.map((u) => [u, known(W, D, u)]).filter(([, p]) => p).sort((a, b) => a[0].at - b[0].at), twice = have.find(([u, p]) => have.some(([v, q]) => v !== u && q !== p && Math.abs(v.at - u.at) <= 45 && v.place !== u.place && goodOf(D, v) !== goodOf(D, u)));
  if (twice) { const [u, p] = twice, [v, q] = have.find(([w, k]) => w !== u && k !== p && Math.abs(w.at - u.at) <= 45 && w.place !== u.place), z = opens(W, D, d, Math.min(u.at, v.at), side(W, D, p, u.place, { due: u.id, good: goodOf(D, u), old: true, e: u.from }), side(W, D, q, v.place, { due: v.id, good: goodOf(D, v), old: true, e: v.from }), true); use(W, 'two.byitself'); plan(W, W.now + 5, 'two.told', { key: z.id, id: z.id }); return; }
  if (!X.want && chance(W, `two|${d}`) > N.share) return;
  const all = rows(W, D), other = (u) => l.some((v) => v !== u && Math.abs(v.at - u.at) < 80);
  for (const [u, p] of have) { if (u.at < W.now + 150 || other(u)) continue; for (const r of all) { if (r.good === goodOf(D, u) || !within(minOf(u.at), r.h)) continue; const c = cast(W, D, r, [p]); if (!c || c.at === u.place || stays(W, D, c, u.at) == null) continue; const s = wants(W, D, r, c, u.at), z = opens(W, D, d, u.at, side(W, D, p, u.place, { due: u.id, good: goodOf(D, u), old: true, e: u.from }), s, true); brings(W, D, z, 1, 0); return; } }
  for (const r of all) { const a = cast(W, D, r, []); if (!a) continue; const h0 = Math.ceil(Math.max(r.h[0], x + 170) / 15) * 15; for (const o of all) { if (o === r || o.good === r.good) continue; const h1 = Math.max(h0, Math.ceil(o.h[0] / 15) * 15), h2 = Math.min(r.h[1], o.h[1]), hs = []; for (let m = h1; m <= h2; m += 15) if (!l.some((v) => Math.abs(v.at - d * DAY - m) < 80)) hs.push(m); if (!hs.length) continue; const b = cast(W, D, o, [a.p, a.q].filter(Boolean)); if (!b || b.at === a.at) continue; hs.sort((m, n) => chance(W, `two|${d}|${m}`) - chance(W, `two|${d}|${n}`));
    for (const m of hs.slice(0, 5)) { const hour = d * DAY + m, one = stays(W, D, a, hour); if (one == null) continue; if (stays(W, D, b, hour) == null) { withdraw(W, a.p, a.at, one); if (a.q) W.errands[a.q] = (W.errands[a.q] ?? []).filter((e) => !(e.at === a.at && e.why === 'is there as well' && e.leave > W.now)); continue; } const z = opens(W, D, d, hour, wants(W, D, r, a, hour), wants(W, D, o, b, hour)); const late = chance(W, `late|${z.id}`) < N.late; brings(W, D, z, 0, 0, late); brings(W, D, z, 1, late ? 70 + Math.round(100 * chance(W, `later|${z.id}`)) : 12); return; } } if (++looks.n > 9) break; }
}
looks.n = 0;
const within = (x, r) => x >= r[0] && x <= r[1];
// the word of each goes its own way to him: over the radio, to his face, by the telephone, or it lies on the counter
function brings(W, D, z, i, wait, due) { plan(W, W.now + wait + 1, 'two.sends', { key: `${z.id}|${i}`, id: z.id, i, due: due || undefined }); }
export const RUN = {
  'two.looks': (W, D, a) => { plan(W, (dayOf(W.now) + 1) * DAY + a.m, 'two.looks', { key: String(a.m), m: a.m }); looks.n = 0; looks(W, D); if (a.m === D.two.n.looks.at(-1) && !Object.values(W.two.list).some((z) => z.day === dayOf(W.now))) W.two.want = true; for (const k in W.two.list) if (W.two.list[k].day < dayOf(W.now) - 2) delete W.two.list[k]; },
  'two.sends': (W, D, a) => { const z = W.two.list[a.id], s = z?.sides[a.i]; if (!s || !openDue(W, s.due) || z.how) return; if (!alive(W, s.p)) return; W.wordTo?.(W, D, { e: s.e, p: s.p, hour: z.hour, ...(a.due ? { due: s.due } : {}), then: { run: 'two.told', a: { key: `${z.id}|${a.i}`, id: z.id, i: a.i } } }); use(W, 'two.sends'); },
  // both have reached him, or it is nearly time and only one has: now it is his turn
  'two.told': (W, D, a) => { const z = W.two.list[a.id]; if (!z || z.how) return; if (a.i != null) { z.sides[a.i].heard = true; z.sides[a.i].e = a.e ?? z.sides[a.i].e; } for (const s of z.sides) if (s.old) s.heard ||= W.me.keeps[s.due] !== undefined || W.log.some((e) => e.k === 'hears' && e.b.includes(W.dues[s.due].from)); if (z.sides.every((s) => s.heard)) { both(W, D, z); return; } if (!z.wait) { z.wait = true; plan(W, Math.max(W.now + 10, z.hour - 100), 'two.told', { key: z.id, id: z.id, last: true }); } else if (a.last) both(W, D, z); },
  'two.asks': (W, D, a) => { const z = W.two.list[a.id]; if (z && (!z.how || z.how === 'open')) both(W, D, z, a.last); },
  // the hour has struck
  'two.hour': (W, D, a) => {
    if (!openDue(W, a.due)) return; const X = W.two, t = Th.get(W, a.id), z = Object.values(X.list).find((q) => q.sides.some((s) => s.due === a.due)), s = z?.sides.find((q) => q.due === a.due), me = me0(D), b = [W.dues[a.due].from, s?.e]; if (!t || !s) { note(W, { r: 'two.lapse', k: 'lapses', who: null, to: null, n: { why: 'it was settled otherwise', of: W.dues[a.due].who }, settles: a.due, b: [W.dues[a.due].from], v: 0 }); return; } const p = t.p, there = where(W, D, p).at === a.at, ok = W.me.where.at === a.at && W.me.where.act !== 'asleep' && !Me.held(W);
    if (!there) { note(W, { r: 'two.lapse', k: 'lapses', who: alive(W, p) ? p : null, to: null, n: { why: 'did not get there', of: p }, settles: a.due, b, v: 0 }); s.end = 'gone'; Th.goes(W, D, t, 'end:nobody was there'); return; }
    if (ok) { const e = note(W, { r: 'two.hour', k: 'two.comes', who: me, to: p, at: a.at, n: { th: t.id, row: t.row }, settles: a.due, b, v: 0 }); Th.goesOn(t, e); s.end = 'met'; meet(W, p, 'came when he was asked'); hold(W, D, p, W.now + 20, 'talks with him'); use(W, 'two.hour'); Th.asks(W, D, t, Th.rowOf(D, t.row).s['1'], p); return; }
    if (a.man && W.stand?.(W, D, a.man, a.at)) { const e = note(W, { r: 'two.byman', k: 'two.byman', who: a.man, to: p, at: a.at, n: { th: t.id, row: t.row }, settles: a.due, b: [...b, W.crew?.men[a.man]?.standE].filter(Boolean), v: 1 }); like(W, p, 0.02, e, true); use(W, 'two.byman'); s.end = 'man'; W.tellHim?.(W, D, e, a.man); Th.goes(W, D, t, 'end:one of his men was there'); return; }
    const said = W.me.keeps[a.due], held = Me.held(W) || undefined, e = note(W, { r: 'two.vain', k: 'two.vain', who: p, to: me, at: a.at, n: { th: t.id, row: t.row, place: a.at, how: said ? 'said' : said === false ? 'no' : 'none', held }, settles: a.due, b, v: said === false ? 0 : 1 }); Th.goesOn(t, e); s.end = 'vain'; s.vain = e; use(W, 'two.vain'); like(W, p, held ? -0.01 : said ? -0.07 : said === false ? -0.01 : -0.04, e, true); if (!on(W, 'left')) Th.goes(W, D, t, 'end:did without him'); else W.leftOut(W, D, { key: a.due, p, e, hour: W.now, how: said ? 'said' : said === false ? 'no' : 'none', th: t.id, row: t.row, kind: 'evening' });
  },
};
// ---- his turn ----
// what an answer gives, as far as he can tell beforehand: the best that the scene may bring, or what an hour of that kind is worth
const pull = (D, s) => { if (!s.row) return D.two.hours[s.kind]?.f ?? { gain: 200, risk: -0.1 }; const o = Th.rowOf(D, s.row).s['1'].o, top = (k) => Math.max(0, ...o.map((q) => q.f[k] ?? 0)); return { mins: Math.max(...o.map((q) => q.f.mins ?? 0)), gain: top('gain'), warm: top('warm'), know: top('know') }; };
function both(W, D, z, last) {
  const ready = z.sides.filter((s) => s.heard && openDue(W, s.due) && alive(W, s.p) && W.me.keeps[s.due] !== false); if (!ready.length || W.now > z.hour - 8) return; if (W.ask || Me.held(W) || W.me.where.act === 'asleep' || Me.BUSY.test(W.me.where.act ?? '')) { if (W.now < z.hour - 20) plan(W, W.now + 8, 'two.asks', { key: z.id, id: z.id, last }); return; }
  if (ready.length === 1 && W.me.keeps[ready[0].due] === true) return; const L = z.sides.map((s, i) => ({ ...s, i, kind: W.dues[s.due].what })).filter((s) => ready.some((q) => q.due === s.due)), man = W.stand?.(W, D) ?? null, opts = [];
  for (const s of L) { const o = L.find((q) => q !== s), given = o && W.me.keeps[o.due] === true, f = pull(D, s); opts.push({ id: `goes to the ${s.i ? 'second' : 'first'}`, a: { i: s.i }, f: { mins: f.mins ?? 45, gain: Math.round((f.gain ?? 0) * 0.7), warm: Math.round(((f.warm ?? 0) * 0.7 - (o ? 0.015 : 0) - (given ? 0.03 : 0)) * 1000) / 1000, know: f.know || undefined, risk: Math.round(((f.risk ?? 0) + (given ? 0.12 : 0.02)) * 100) / 100, tag: 'keep' } }); }
  if (man && L.length === 2) for (const s of L) { const o = L.find((q) => q !== s); if (o.old && !['card', 'job', 'head'].includes(o.kind)) continue; if (o.row && !Th.rowOf(D, o.row).man) continue; if (o.kind === 'card' && !W.dues[o.due].a?.job) continue; opts.push({ id: `goes to the ${s.i ? 'second' : 'first'}, and sends a man`, a: { i: s.i, man }, f: { mins: 45, gain: Math.round((pull(D, s).gain ?? 0) * 0.7) - 300, warm: (pull(D, s).warm ?? 0) * 0.7 || undefined, risk: 0.06, tag: 'send' } }); }
  if (!last && L.length === 2 && z.how !== 'open' && !L.some((s) => W.me.keeps[s.due] === true) && z.hour - W.now > 150) opts.push({ id: 'leaves it open', a: {}, f: { risk: 0.08, tag: 'plain2' } }); opts.push({ id: L.length > 1 ? 'goes to neither' : 'does not go', a: {}, f: { mins: 0, risk: 0.1, warm: -0.05, tag: 'cold' } });
  put(W, { kind: 'either', who: L.at(-1).p, at: W.me.where.at, a: { id: z.id, e: L.at(-1).e, last: !!last || z.how === 'open' || undefined, sides: L.map((s) => ({ i: s.i, p: s.p, at: s.at, due: s.due, row: s.row, th: s.th, kind: s.kind, good: s.good, given: W.me.keeps[s.due] })) }, opts }); use(W, 'two.asks');
}
export const ANSWER = { either: (W, D, ask, o, b) => {
  const z = W.two.list[ask.a.id], me = me0(D), S = ask.a.sides, go = S.find((s) => s.i === o.a.i) ?? null, rest = S.filter((s) => s !== go); if (!z) return; if (o.id === 'leaves it open') { z.how = 'open'; const e = note(W, { r: 'two.open', k: 'two.open', who: me, to: S[0].p, at: W.me.where.at, n: { other: S[1]?.p, hour: z.hour }, b: [ask.a.e, b], v: 1 }); z.e = e; use(W, 'two.open'); const far = Math.max(...S.map((s) => Me.eta(W, D, s.at))); plan(W, Math.max(W.now + 30, z.hour - Math.max(45, far + 25)), 'two.asks', { key: z.id, id: z.id, last: true }); return; }
  z.how = go ? 'one' : 'none'; const broke = rest.find((s) => s.given === true), e = note(W, { r: 'two.either', k: 'two.either', who: me, to: go?.p ?? S[0].p, at: W.me.where.at, n: { how: go ? (o.a.man ? 'man' : rest.length ? 'one' : 'only') : S.length > 1 ? 'none' : 'not', other: (go ? rest[0]?.p : S[1]?.p) ?? undefined, hour: z.hour, place: go?.at, man: o.a.man ?? undefined, broke: broke ? broke.p : undefined, turned: rest.map((s) => s.p) }, c: rest.map((s) => 'p:' + s.p), b: [...S.map((s) => W.dues[s.due].from), b], v: 1 }); z.e = e; use(W, 'two.either'); if (go) Me.keepWord(W, go.due, true);
  for (const s of rest) { if (o.a.man && go) { Me.keepWord(W, s.due, false); W.sendTo?.(W, D, s.due, b); continue; } Me.keepWord(W, s.due, false); if (s.kind === 'evening') { eveningDown(W, D, s.due, e, b, s.given === true); if (s.given === true) use(W, 'two.breaks'); continue; } W.turnsDown?.(W, D, s.due, e, b); W.rideDown?.(W, D, s.due, e, b); if (!['head', 'visit'].includes(s.kind)) W.leftOut?.(W, D, { key: s.due, p: s.p, e, hour: z.hour, how: s.given === true ? 'back' : 'no', th: s.th, row: s.row, kind: s.kind, card: W.dues[s.due].a?.c }); if (s.given === true) { like(W, s.p, -0.04, e, true); use(W, 'two.breaks'); } }
} };
// ---- the small moves that only these scenes make ----
const feels = (W, p, by, e) => { if (p && alive(W, p)) like(W, p, by, e, true); };
const DOES = {
  payback: (W, D, t, e, part) => { const d = debtOf(W, D, t.p); if (!d) return; const x = Math.min(Math.round(d.pence * part), d.pence), g = move(W, { r: 'two.payback', k: 'pays.back', who: t.p, to: me0(D), at: W.me.where.at, n: { pence: x }, b: [e, d.from], v: 1 }, [['town', 'pocket', x]]); if (g) lower(W, d.id, x, g); use(W, 'two.payback'); },
  spent: (W, D, t, e) => { const x = Math.min(debtOf(W, D, t.p)?.pence ?? 0, W.money['p:' + t.p] ?? 0); if (x >= 100) move(W, { r: 'two.spent', k: 'two.spent', who: t.p, at: null, n: { pence: x }, b: [e], v: 0 }, [['p:' + t.p, 'town', x]]); use(W, 'two.spent'); },
  othercab: (W, D, t, e) => { void e; badName(W); use(W, 'two.othercab'); }, badname: (W) => { badName(W); use(W, 'two.badname'); }, goodname: (W) => { goodName(W); use(W, 'two.goodname'); },
  // it comes from the mouth of one who knows: who has been talking, and to whom he can go with it
  reveals: (W, D, t, e) => { const h = told(W, D, t.p); if (!h) return; W.two.done[`${h.d}|${h.from}`] = W.now; const x = note(W, { r: 'two.reveals', k: 'two.reveals', who: t.p, to: me0(D), at: W.me.where.at, n: { from: h.from, deed: h.d }, knows: [h.d], b: [e, h.e].filter(Boolean), v: 2 }); if (!W.heardTalk[`${h.d}|${h.from}`]) M.heardOf(W, h.d, h.from); W.gaveAway?.(W, D, h.from, h.d, t.p, x); use(W, 'two.reveals'); },
  // whoever stands under the lamp has seen something, or has been told to stand there
  watcher: (W, D, t, e) => { const l = D.ids.filter((p) => alive(W, p) && p !== t.p && !where(W, D, p).kept && (W.holds[p] ?? []).some((h) => h.how === 'saw' && h.who === 4 && W.deeds[h.d].by === me0(D) && W.now - h.m < 10 * DAY && W.deeds[h.d].sev >= 0.2 && W.mayRaise?.(W, D, t.p, h.d) !== false)).map((p) => [chance(W, `watcher|${t.id}|${p}`) - W.regard[p], p]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1)); if (!l.length) { note(W, { r: 'two.watcher', k: 'two.watcher', who: t.p, to: me0(D), at: W.me.where.at, n: {}, b: [e], v: 1 }); return; } const p = l[0][1], h = W.holds[p].filter((k) => k.how === 'saw' && k.who === 4 && W.deeds[k.d].by === me0(D) && W.mayRaise?.(W, D, t.p, k.d) !== false).sort((a, b) => W.deeds[b.d].sev - W.deeds[a.d].sev)[0], d = h.d; if (!M.has(W, t.p, d)) M.learn(W, D, t.p, { d, how: 'told', from: p, at: where(W, D, t.p).at, sure: h.sure * 0.85, who: h.who, hop: (h.hop ?? 0) + 1, e }); note(W, { r: 'two.watcher', k: 'two.watcher', who: t.p, to: me0(D), at: W.me.where.at, n: { seen: p, deed: d }, knows: [d], c: ['p:' + p], b: [e, W.deeds[d].e], v: 2 }); if (!W.heardTalk[`${d}|${p}`]) M.heardOf(W, d, p); use(W, 'two.watcher'); },
  passes: (W, D, t, e) => { const h = told(W, D, t.p), o = t.f.other; if (!h || !o || !alive(W, o) || M.has(W, o, h.d)?.who >= h.who) return; M.learn(W, D, o, { d: h.d, how: 'told', from: t.p, at: where(W, D, o).at, sure: h.sure * 0.9, who: h.who, hop: (h.hop ?? 0) + 1, e }); use(W, 'two.passes'); },
  hurts: (W, D, t, e) => W.harmed(W, D, t.p, 1, e, null, null),
  glass: (W, D, t, e) => { const at = shopOf(D, t.p); if (at && t.q && alive(W, t.q)) Dd.newDeed(W, D, { k: 'window', by: t.q, on: t.p, at, sev: 0.35, lvl: 1, e, loss: 3500, quiet: 0.6 }); },
  paysq: (W, D, t, e, x) => { const y = Math.min(x, W.money['p:' + t.p] ?? 0); if (y >= 100 && t.q) move(W, { r: 'two.paysq', k: 'two.paysq', who: t.p, to: t.q, at: null, n: { pence: y }, b: [e], v: 0 }, [['p:' + t.p, 'p:' + t.q, y]]); },
  getother: (W, D, t, e, x) => { if (x && t.f.other) move(W, { r: 'two.getother', k: 'two.getother', who: t.f.other, at: null, n: { pence: x }, b: [e], v: 0 }, [['town', 'p:' + t.f.other, x]]); },
  quitp: (W, D, t, e) => { const c = W.firm.cars.find((q) => q.day === t.p || q.night === t.p); if (!c) return; note(W, { r: 'two.quits', k: 'driver.leaves', who: t.p, to: me0(D), n: { car: c.id }, b: [e], v: 0 }); F.unseat(W, t.p); use(W, 'two.quits'); },
  skill: (W, D, t, e, k, by) => { void e; Me.learnBy(W, k, by); },
};
export const WIRE = { eveningDown, twoDoes: (W, D, t, e, what, ...x) => DOES[what](W, D, t, e, ...x) };
export { feels, asleep, metres };
