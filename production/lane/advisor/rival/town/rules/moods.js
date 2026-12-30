// What the streets think of him, and what they do about it. Every evening each street is reckoned up out of the people who live in it or keep a shop
// there: how they stand to him, how many are afraid, how many know for certain of something grave. When that has turned for two evenings the street has
// turned, and he notices it when he is next there. Where they like to see him more people ride with him and shops give him their carrying by the week;
// where they know, they say so; where they are against him a list goes round; and whoever has been hit too often shuts up his shop, or goes.
// On the last evening all of it is counted: money, friends, streets, and what kind of end it is.
// Owns: street2, end2.
import { DAY, dayOf, minOf } from './time.js';
import { note, use, chance, plan, moveDue } from './record.js';
import { tableAt } from './map.js';
import { where, alive, keep } from './people.js';
import { worth } from './purse.js';
import { like } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as Dd from './deeds.js';
import * as Th from './threads.js';
import * as Hold from './hold.js';
import * as Street from './street.js';
import { flows } from './firm.js';
import { posts } from './near.js';
import { on } from './on.js';
const me0 = (D) => D.roles.me, r2 = (x) => Math.round(x * 100) / 100, OUT = /custody|remand|inside/;
// ---- the streets: who lives in each, and who keeps a shop there ----
const books = new WeakMap();
export function streets(D) {
  let b = books.get(D); if (b) return b; b = {}; const N = D.moods.n; for (const p of D.ids) { const z = D.place[D.people[p].home]?.zone; if (z && D.moods.streets[z] && !N.not.includes(D.people[p].kind)) (b[z] ??= { live: [], shops: [], all: [] }).live.push(p); }
  for (const [id, q] of Object.entries(D.place)) if (q.owner && D.people[q.owner] && b[q.zone] && N.shops.includes(q.kind) && !N.not.includes(D.people[q.owner].kind) && !b[q.zone].shops.some(([, o]) => o === q.owner)) b[q.zone].shops.push([id, q.owner]); for (const z in b) b[z].all = [...new Set([...b[z].live, ...b[z].shops.map(([, o]) => o)])]; books.set(D, b); return b;
}
const zoneOf = (D, p) => Object.keys(streets(D)).find((z) => streets(D)[z].shops.some(([, o]) => o === p)) ?? Object.keys(streets(D)).find((z) => streets(D)[z].live.includes(p)), shopOf = (D, p) => { for (const z in streets(D)) for (const [at, o] of streets(D)[z].shops) if (o === p) return at; return null; };
const his = (D, x) => x.by === me0(D) || x.sent === me0(D);
// what somebody knows for certain of him, and has not forgotten: the gravest first
const knows = (W, D, p) => (W.holds[p] ?? []).filter((h) => h.who === 4 && h.how !== 'did' && h.sure >= 0.5 && his(D, W.deeds[h.d]) && W.deeds[h.d].sev >= D.moods.n.grave && W.now - W.deeds[h.d].m < D.moods.n.forgets * DAY).sort((a, b) => W.deeds[b.d].sev - W.deeds[a.d].sev || (a.d < b.d ? -1 : 1));
function feels(W, D, z) { const s = streets(D)[z], S = W.street2, l = s.all.filter((p) => alive(W, p) && !S.gone.some((g) => g.p === p)), n = Math.max(1, l.length), doors = s.live.length + s.shops.length; return { r: l.reduce((a, p) => a + W.regard[p], 0) / n, f: l.reduce((a, p) => a + W.fear[p], 0) / n, k: l.filter((p) => knows(W, D, p).length).length / n, e: (s.shops.filter(([at]) => S.shut[at]?.p).length + S.gone.filter((g) => s.live.includes(g.p)).length) / Math.max(1, doors) }; }
const moodOf = (D, q) => { const N = D.moods.n; return q.e >= N.empty ? 'empty' : q.f >= N.afraid ? 'afraid' : q.r <= N.against ? 'against' : q.k >= N.knows ? 'knows' : q.r >= N.open ? 'open' : q.r < N.cold ? 'cold' : 'civil'; };
// what a mood stands on: the deeds most of them know, or the last things that moved somebody there
function why(W, D, z, m) {
  const l = streets(D)[z].all, bad = m !== 'open' && m !== 'civil'; if (bad) { const c = {}; for (const p of l) for (const h of knows(W, D, p)) c[h.d] = (c[h.d] ?? 0) + 1; const t = Object.keys(c).sort((a, b) => c[b] - c[a] || W.deeds[b].m - W.deeds[a].m || (a < b ? -1 : 1)).slice(0, 2); if (t.length) return { d: t[0], b: t.map((d) => W.deeds[d].e), p: [...new Set(t.flatMap((d) => [W.deeds[d].by, W.deeds[d].on]).filter((p) => D.people[p] && p !== me0(D)))] }; }
  const k = l.flatMap((p) => (W.close[p] ?? []).filter((c) => (bad ? c[1] < 0 : c[1] > 0) && W.index[c[2]] !== undefined).map((c) => [c[0], c[2], p])).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1)).slice(0, 3); return { d: null, b: k.length ? k.map((c) => c[1]) : ['row:number:regard'], p: [...new Set(k.map((c) => c[2]))] };
}
export function start(W, D) { if (!on(W, 'answers')) return; const N = D.moods.n; W.street2 = { mood: Object.fromEntries(Object.keys(streets(D)).map((z) => [z, 'civil'])), next: {}, turned: {}, known: {}, shut: {}, gone: [], left: -9 * DAY, word: {}, list: 0, custom: 1, scene: null, used: {}, met: {}, at: Math.round((N.from[0] + N.from[1] * chance(W, 'moods|first')) * DAY) }; }
// a street begins as it is: only what comes after is his doing
export function first(W, D) { if (!W.street2) return; for (const z in streets(D)) W.street2.mood[z] = moodOf(D, feels(W, D, z)); plan(W, W.now + 50, 'moods.look', { key: 'look' }); }
// ---- every evening ----
export function settleDay(W, D) {
  const S = W.street2; if (!S) return; const C = D.moods, N = C.n; leaves(W, D); broken(W, D); let sum = 0, all = 0;
  for (const z in streets(D)) {
    const m = moodOf(D, feels(W, D, z)), was = S.mood[z]; if (m === was) S.next[z] = null; else if (S.next[z]?.mood === m) S.next[z].n++; else S.next[z] = { mood: m, n: 1 };
    if (S.next[z]?.n >= N.evenings) { const y = why(W, D, z, m), e = note(W, { r: 'moods.turns', k: 'street.turns', who: null, to: null, at: null, n: { zone: z, mood: m, was }, c: ['p:' + me0(D), ...(y.p ?? []).map((p) => 'p:' + p)], b: y.b, v: 0 }); S.mood[z] = m; S.next[z] = null; S.turned[z] = { m: W.now, e, d: y.d, was, seen: false }; use(W, 'moods.turns'); use(W, 'moods.is.' + m); }
    const w = Math.sqrt(streets(D)[z].all.length); sum += w * (C.custom[S.mood[z]] ?? 1); all += w;
  }
  S.custom = r2(S.custom + N.pace * ((sum / all) * (1 - S.list) - S.custom));
  // an account hangs on what the street thinks of him
  for (const s of W.street.weekly) if (!s.done && s.pence > 0 && s.what === 'deliveries' && s.who && alive(W, s.who) && !['open', 'civil'].includes(S.mood[zoneOf(D, s.who)] ?? 'civil')) { const z = zoneOf(D, s.who); Street.stops(W, s); const e = note(W, { r: 'moods.account', k: 'account.ends', who: s.who, to: null, at: null, n: { zone: z }, c: ['p:' + me0(D)], b: [S.turned[z]?.e, s.e], v: 1 }); W.tellHim?.(W, D, e, s.who); use(W, 'moods.account'); }
}
// an hour that was to be at a table in there is kept at another table, and he is sent word of it
function elsewhere(W, D, shop, e) { const at = tableAt(D); for (const d of Object.values(W.dues)) if (!d.by && d.place === shop && ['head', 'card', 'visit', 'table'].includes(d.what)) { moveDue(W, d.id, at); use(W, 'moods.elsewhere'); const p = d.who === me0(D) ? d.to : d.who; if (p && W.me.keeps[d.id] !== undefined) W.tellHim?.(W, D, note(W, { r: 'moods.elsewhere', k: 'meets.elsewhere', who: p, to: me0(D), at: null, n: { shop, place: at, hour: d.at }, b: [e, d.from], v: 1 }), p); } }
// whoever has been hit too often, or is too much afraid, takes down the shutters for the last time
function leaves(W, D) {
  const S = W.street2, N = D.moods.n; if (W.now - S.left < N.apart * DAY || S.gone.length >= N.most) return; const hit = {}, me = me0(D); for (const x of Object.values(W.deeds)) if (his(D, x) && x.sev >= N.grave && W.now - x.m < N.window * DAY) { const o = D.people[x.on] ? x.on : D.place[x.at]?.owner; if (o && o !== me) (hit[o] ??= []).push(x); } const no = new Set(posts(D)), l = [];
  for (const z in streets(D)) for (const p of streets(D)[z].all) { if (no.has(p) || !hit[p] || l.some((q) => q.p === p) || !alive(W, p) || W.near?.p === p || W.trade?.p === p || W.crew.men[p] || (W.big?.jobs[W.big.cur] && !W.big.jobs[W.big.cur].end && D.place[W.big.jobs[W.big.cur].at]?.owner === p) || !['regular', 'minor'].includes(D.people[p].kind) || W.firm.cars.some((c) => c.day === p || c.night === p) || where(W, D, p).kept) continue; const at = shopOf(D, p), shop = at && !S.shut[at] && !W.hold.fronts[at] ? at : null; if (at && W.hold.fronts[at]) continue; const round = shop && W.hold.rounds[shop], weeks = round ? Math.floor((W.now - (W.log[W.index[round.e]]?.m ?? W.now)) / (7 * DAY)) : 0, n = hit[p].length + 0.7 * weeks; if (n >= N.hits || (W.fear[p] >= N.flees && W.regard[p] < 0.1)) l.push({ p, z, shop, n: n + W.fear[p] + 0.5 * chance(W, `leaves|${p}`) }); }
  const q = l.sort((a, b) => b.n - a.n || (a.p < b.p ? -1 : 1))[0]; if (!q || chance(W, `goes|${q.p}|${dayOf(W.now)}`) > N.goes) return; const x = hit[q.p].sort((a, b) => b.m - a.m || (a.id < b.id ? -1 : 1)).slice(0, 2), e = note(W, { r: 'moods.leaves', k: 'moves.away', who: q.p, to: null, at: null, n: { zone: q.z, shop: q.shop ?? undefined, n: hit[q.p].length }, c: ['p:' + me], b: x.map((y) => y.e), v: 2 });
  S.left = W.now; S.gone.push({ p: q.p, m: W.now, e, shop: q.shop, z: q.z }); if (q.shop) { S.shut[q.shop] = { m: W.now, e, p: q.p }; Hold.dropRound(W, q.shop); } keep(W, D, q.p, D.n.gone_to, 90 * DAY, 'gone from the Hook'); W.tellHim?.(W, D, e, null); if (q.shop) elsewhere(W, D, q.shop, e); use(W, 'moods.leaves'); if (q.shop) use(W, 'moods.shuts');
}
// he gave a street his word, and they have heard what it was worth
function broken(W, D) { const S = W.street2, N = D.moods.n; for (const z in S.word) { const g = S.word[z]; if (g.broke) continue; const l = streets(D)[z].all.filter((p) => alive(W, p) && !where(W, D, p).kept), d = Object.values(W.deeds).find((x) => his(D, x) && x.m > g.m && x.sev >= N.grave && (D.place[x.at]?.zone === z || streets(D)[z].all.includes(x.on)) && l.filter((p) => M.has(W, p, x.id)?.who === 4).length >= 2); if (!d) continue; const k = l.filter((p) => M.has(W, p, d.id)?.who === 4), who = k.includes(g.p) ? g.p : k[0]; g.broke = W.now; const e = note(W, { r: 'moods.word', k: 'street.word', who, to: null, at: null, n: { zone: z, deed: d.id }, knows: [d.id], c: ['p:' + me0(D)], b: [d.e, g.e], v: 2 }); for (const p of k) like(W, p, -0.08, e, true); W.tellHim?.(W, D, e, who); use(W, 'moods.word'); } }
// ---- he is there and sees it; and now and then somebody of a street comes to him because of it ----
export const RUN = {
  'moods.look': (W, D) => {
    plan(W, W.now + 20, 'moods.look', { key: 'look' }); const S = W.street2, at = W.me.where.at, z = at && !D.place[at].off ? D.place[at].zone : null, q = z && S.turned[z]; if (q && !q.seen && !Me.held(W) && W.me.where.act !== 'asleep' && !W.ask) { q.seen = true; S.known[z] = S.mood[z]; q.e2 = note(W, { r: 'moods.seen', k: 'street.seen', who: null, to: me0(D), at, n: { zone: z, mood: S.mood[z], was: q.was }, b: [q.e], v: 1 }); use(W, 'moods.seen'); }
    for (const y in S.turned) { const t = S.turned[y]; if (!t.seen && W.now - t.m > D.moods.n.told * DAY) { t.seen = true; S.known[y] = S.mood[y]; W.tellHim?.(W, D, t.e, null); use(W, 'moods.told'); break; } } comes(W, D);
  },
};
function comes(W, D) {
  const S = W.street2, C = D.moods, N = C.n, x = minOf(W.now); if (W.now < S.at || dayOf(W.now) > N.last || x < 500 || x > 1260 || W.ask) return; if (S.scene) { if (W.threads.minor[S.scene]) return; S.scene = null; S.at = W.now + 150; return; }
  const l = []; for (const r of C.rows) { if (S.used[r.id] > W.now - N.again * DAY) continue; for (const z in streets(D)) { if (!r.mood.includes(S.mood[z]) || (r.mood[0] !== 'civil' && !S.turned[z])) continue; const c = casts(W, D, r, z); if (c) l.push([(r.w ?? 1) * (0.3 + chance(W, `moods|${r.id}|${z}|${dayOf(W.now)}`)) - (S.used[r.id] ? 0.5 : 0), r, z, c]); } }
  const q = l.sort((a, b) => b[0] - a[0] || (a[1].id + a[2] < b[1].id + b[2] ? -1 : 1))[0]; if (!q) { S.at = W.now + 0.4 * DAY; return; } const [, r, z, c] = q, w = C.streets[z], t = Th.opens(W, D, r, c, true, { mood: z, prev: S.turned[z]?.e, f: { street: w.nm, in_st: w.in, shop: shopOf(D, c.p) ?? undefined, names: 11 + Math.floor(19 * chance(W, `names|${z}`)) } }); S.scene = t.id; plan(W, W.now, 'threads.turn', { key: `${t.id}|${t.k}`, id: t.id, k: t.k });
}
function casts(W, D, r, z) {
  const S = W.street2, me = me0(D), { holds, hurt, cool, open, ...rest } = r.who; if (hurt && !(W.hurt?.[me]?.times?.at(-1) > W.now - 5 * DAY)) return null; const can = (p) => alive(W, p) && !where(W, D, p).kept && W.near?.p !== p && !W.crew.men[p] && !W.firm.cars.some((c) => c.day === p || c.night === p) && ['regular', 'minor'].includes(D.people[p].kind) && !Object.values(W.threads.list).some((t) => !t.end && (t.p === p || t.q === p));
  const l = streets(D)[z].all.filter((p) => can(p) && !(S.met[p] > W.now - 16 * DAY) && (cool == null || W.regard[p] <= cool) && (!open || (shopOf(D, p) && !S.shut[shopOf(D, p)] && !W.street.weekly.some((s) => s.who === p && !s.done))) && (!holds || knows(W, D, p).some((h) => !h.hush && W.mayRaise?.(W, D, p, h.d) !== false)) && Th.fits(W, D, p, rest)).map((p) => [chance(W, `mood|${r.id}|${p}`), p]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1)); if (!l.length) return null; const p = l[0][1];
  let o = null; if (r.two) { o = streets(D)[z].all.filter((k) => k !== p && can(k) && (r.two.cool == null || W.regard[k] <= r.two.cool) && Th.fits(W, D, k, { ...r.two, cool: undefined })).map((k) => [chance(W, `mood2|${r.id}|${k}`), k]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1))[0]?.[1]; if (!o) return null; } return { p, q: o, deed: holds ? knows(W, D, p).find((h) => !h.hush && W.mayRaise?.(W, D, p, h.d) !== false).d : null };
}
// what follows from the scenes, where it touches the whole street
const DOES = {
  word: (W, D, t, e) => { W.street2.word[t.mood] = { m: W.now, e, p: t.p }; }, list: (W, D, t, e, by) => { W.street2.list = Math.min(0.25, r2(W.street2.list + by)); use(W, 'moods.list'); void e; },
  squeeze: (W, D, t, e, pence) => { const at = shopOf(D, t.p); if (!at || W.hold.rounds[at]) return; const d = Dd.newDeed(W, D, { k: 'squeeze', by: me0(D), on: t.p, at: W.me.where.at ?? at, sev: 0.45, lvl: 2, e, quiet: 0.8 }); W.rackets?.(W, D, at, t.p, pence, e, d); use(W, 'moods.squeeze'); },
};
export const WIRE = {
  // a share is worth what its street is worth
  // a shop that ends for another reason (the calendar, a story) is as shut as one whose keeper has left; the street does not hold it against him
  shopEnds: (W, D, at, e) => { const S = W.street2; if (!S || !at || S.shut[at]) return; S.shut[at] = { m: W.now, e, p: null }; Hold.dropRound(W, at); elsewhere(W, D, at, e); use(W, 'moods.ends'); },
  // where they know what he does they look at him twice, and at whoever looks like him
  knownThere: (W, D, at) => { const S = W.street2, h = S && D.moods.heed[S.mood[D.place[at]?.zone]]; if (h) use(W, 'moods.heed'); return h || 1; },
  custom: (W) => W.street2?.custom ?? 1, shopWorth: (W, D, at) => { const S = W.street2; return !S ? 1 : S.shut[at] ? 0 : D.moods.worth[S.mood[D.place[at]?.zone]] ?? 1; }, moodDoes: (W, D, t, e, what, ...x) => DOES[what](W, D, t, e, ...x),
  moodAsked: (W, D, t) => { const S = W.street2, N = D.moods.n; S.used[t.row] = W.now; S.met[t.p] = W.now; S.at = Math.round(W.now + (N.every[0] + N.every[1] * chance(W, `moods|${t.id}`)) * DAY); use(W, 'moods.comes'); },
};
// ---- the last evening ----
export function last(W, D) {
  const S = W.street2; if (!S) return; const N = D.moods.n, me = me0(D), E = Hold.estate(W, D), F = flows(W, 0).by, l = D.ids.filter((p) => alive(W, p) && !S.gone.some((g) => g.p === p)), up = l.filter((p) => W.regard[p] >= 0.45).sort((a, b) => W.regard[b] - W.regard[a] || (a < b ? -1 : 1)), down = l.filter((p) => W.regard[p] <= -0.2).sort((a, b) => W.regard[a] - W.regard[b] || (a < b ? -1 : 1)), fear = l.filter((p) => W.fear[p] >= 0.35), all = [...new Set(Object.values(streets(D)).flatMap((s) => s.all))].filter((p) => l.includes(p)), k = all.filter((p) => knows(W, D, p).length).length / Math.max(1, all.length), dark = Object.values(S.mood).filter((m) => m === 'afraid' || m === 'empty').length;
  const kind = down.length >= N.foes ? (E.all < 0 ? 'sold up' : dark >= 2 || fear.length >= 14 ? 'feared' : 'alone') : up.length >= N.friends && k < N.few ? (F.night >= N.dark ? 'friends who do not ask' : W.firm.cars.length >= 5 ? 'a firm among friends' : 'a cab among friends') : E.all >= N.rich ? 'money and no questions' : W.law.stage >= 2 ? 'still on the sheet' : 'greeted and watched';
  const cells = W.me.segs.filter((q) => OUT.test(q.why ?? '')).reduce((s, q) => s + q.b - q.a, 0); W.end2 = { kind, cash: worth(W), hidden: (W.money.dirty ?? 0) + (W.money.night ?? 0), all: E.all, wheel: F.wheel, cars: F.cars, night: F.night, up, down, fear: fear.length, knows: r2(k), cells: Math.round(cells / DAY) };
  note(W, { r: 'moods.ends', k: 'the.end', who: null, to: null, at: null, n: { kind }, c: ['p:' + me], b: [...Object.values(S.turned).sort((a, b) => b.m - a.m).slice(0, 3).map((q) => q.e), 'row:number:regard'], v: 0 }); use(W, 'moods.ends');
}
