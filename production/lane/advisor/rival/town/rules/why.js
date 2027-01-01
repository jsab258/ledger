// He can find out why. Behind a door that is shut to him, a no, a price that is higher for him than for others and a word to the police stands what
// somebody knows of him or what he did to that one. Whoever says no to his face says why, or lets him stand there, by temper. What is not said goes round all
// the same: whoever stood by has heard it, and it goes on every half hour from mouth to mouth. Whoever of them is for him tells him when they meet; whom he
// asks tells him what he has heard; and the police lay what is signed on the table. Who saw it is whoever did not have it from another; who told is
// the mouth that one had it from. Nothing of it stands on a page before somebody has told him.
// Owns: why.
import { DAY, dayOf, minOf } from './time.js';
import { metres } from './map.js';
import { note, use, chance, plan, put } from './record.js';
import { where, alive, asleep, hold } from './people.js';
import { like, refuses, tie } from './bonds.js';
import { onHim } from './purse.js';
import * as M from './memory.js';
import * as Me from './me.js';
import { on } from './on.js';
const me0 = (D) => D.roles.me, T = (D, p) => D.people[p].temper, N = (D) => D.why.n;
export function start(W, D) { void D; if (on(W, 'why')) W.why = { list: {}, day: -1, told: 0, asked: {}, freed: 0 }; }
export const first = (W) => { if (W.why) plan(W, W.now + 25, 'why.goes', { key: 'why' }); };
const his = (W, D, p) => D.roles.firm.includes(p) || !!W.crew?.men[p] || W.near?.p === p, open = (W, z) => !z.got && z.ears && W.now - Math.max(z.m, W.why.freed) < 3 * DAY;
// ---- what stands behind it ----
// the way a piece of knowledge came to somebody: who told, and who at the far end did not have it from another
export function trail(W, D, p, d) {
  const h = M.has(W, p, d), me = me0(D); if (!h) return { saw: null, told: null }; if (h.how !== 'told') return { saw: p, told: null, how: h.how }; const told = h.from; if (told === me) return { saw: null, told: me };
  let q = told; for (let i = 0; i < 9; i++) { if (!D.people[q]) return { saw: 'street', told }; const g = M.has(W, q, d); if (!g || g.how !== 'told' || g.from === q) return { saw: q, told, how: g?.how }; if (g.from === me) return { saw: null, told }; q = g.from; } return { saw: 'street', told };
}
// the heaviest thing that one holds against him: a deed, or something between the two of them; else it lies in the one who says no
function behind(W, D, p, e) {
  const me = me0(D), x = W.deeds[e.n?.deed]; if (x?.by === me) return { d: x.id }; if (e.k === 'left.holds') return { s: e.id }; if (!D.people[p]) return { trait: 'bank' };
  const t = T(D, p), hs = (W.holds[p] ?? []).filter((h) => W.deeds[h.d].by === me && h.who >= 3 && h.how !== 'did' && W.now - W.deeds[h.d].m < 21 * DAY).map((h) => [W.deeds[h.d].sev * h.sure * (0.35 + 0.8 * t.law), h.d]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1))[0];
  const l = (W.close[p] ?? []).filter((q) => q[1] <= -0.03 && W.log[W.index[q[2]]] && W.now - q[0] < 21 * DAY).sort((a, b) => a[1] - b[1])[0], E = l && W.log[W.index[l[2]]], by = E && (W.deeds[E.n?.deed]?.by === me ? E.n.deed : Object.keys(W.deeds).find((k) => W.deeds[k].e === E.id && W.deeds[k].by === me));
  if (l && -l[1] * 2.2 >= (hs?.[0] ?? 0)) return by && M.has(W, p, by) ? { d: by } : { s: E.id }; if (hs && hs[0] >= 0.14 && W.regard[p] < 0.45) return { d: hs[1] };
  return { trait: W.regard[p] < 0.2 && !W.knows[p] ? 'far' : t.nerve < 0.4 ? 'nerve' : t.law >= 0.6 ? 'law' : W.regard[p] < 0.2 ? 'far' : t.greed < 0.35 ? 'greed' : 'own' };
}
// ---- somebody nobody knows has rung: it was whoever lives nearest and was woken by it ----
function caller(W, D, x, e) {
  const l = D.ids.filter((p) => p !== me0(D) && p !== x.on && alive(W, p) && !x.men.includes(p) && !his(W, D, p) && !D.roles.officers.includes(p) && !where(W, D, p).kept && where(W, D, p).at && !D.place[where(W, D, p).at].off && T(D, p).law >= 0.3 && D.people[p].kind !== 'rival_man').map((p) => [metres(D, where(W, D, p).at, x.at), p]).sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1)); const p = l[0]?.[1] ?? null;
  if (p && !M.has(W, p, x.id)) M.learn(W, D, p, { d: x.id, how: 'heard', from: p, at: where(W, D, p).at, sure: 0.4, who: 1, e: e.id }); return p;
}
// ---- every entry goes by here once ----
export function sees(W, D, e) {
  const Y = W.why; if (!Y) return; const me = me0(D), K = D.why.kinds[e.k] ?? (Object.values(W.shut).some((s) => s.why === e.id && s.until > W.now) ? { as: 'door', p: 'who' } : null);
  if (e.k === 'told.of') { const o = W.log[W.index[e.n.of]]; if (o?.k === 'why.known') { const z = Y.list[o.n.of]; if (z && !z.got) learns(W, D, z, o.n.by, e.id); } else if (Y.list[e.n.of]) knowsOf(W, D, Y.list[e.n.of], e.id); return; }
  if (e.k === 'shows') { if (e.n.step !== 'refuse') return; const z = Object.values(Y.list).findLast((q) => q.p === e.who && q.as === 'door'); if (z) { if (!z.aware) knowsOf(W, D, z, e.id); return; } }
  if (e.k === 'door.shut') { const z = Object.values(Y.list).filter((q) => q.p === e.who && q.as === 'door').at(-1); if (z) { knowsOf(W, D, z, e.id); if (!z.got) says(W, D, z, e.id, true); } return; }
  if (e.k === 'arrested' && W.deeds[e.n?.deed]) { plan(W, W.now + 45, 'why.paper', { key: e.id, d: e.n.deed, e: e.id }); return; }
  if (!K || (K.if && !Object.entries(K.if).every(([k, v]) => e.n?.[k] === v))) return; const x = W.deeds[e.n?.deed]; if (K.as === 'police' && x?.by !== me) return;
  const p = K.p === 'caller' ? caller(W, D, x, e) : K.p === 'nobody' ? null : e[K.p]; if (K.as === 'police' && Object.values(Y.list).some((z) => z.as === 'police' && z.p === p && z.d === x.id)) return;
  if (p === me) return; const at = p ? where(W, D, p).at : e.at, r = behind(W, D, p, e), ears = {}; if (at && K.p !== 'caller') for (const q of D.ids) if (q !== p && q !== me && !D.roles.officers.includes(q) && alive(W, q) && where(W, D, q).at === at && !asleep(W, D, q)) ears[q] = p;
  const z = (Y.list[e.id] = { id: e.id, as: K.as, k: e.k, p, m: W.now, d: r.d ?? null, s: r.s ?? null, trait: r.trait ?? null, ears, aware: null, got: null }); for (const q in ears) ear(W, z, q, p); use(W, 'why.' + K.as);
  if (p) plan(W, W.now + 90 + Math.round(chance(W, `home|${e.id}`) * 300), 'why.home', { key: e.id, z: e.id });
  if (K.as === 'police') return; const face = (K.p === 'nobody' || e.to === me || e.who === me || e.here?.includes(me)) && W.me.where.at && (K.p === 'nobody' || e.who === me || at === W.me.where.at) && !Me.held(W); if (!face) { if (e.to === me && e.k === 'poached') knowsOf(W, D, z, e.id); return; }
  knowsOf(W, D, z, e.id); if (e.k === 'left.holds' || e.k === 'refuses.job' || (e.k === 'loan.refused' && e.n.over)) { learns(W, D, z, p, e.id); return; } if (e.k !== 'asks.more' && !z.got) says(W, D, z, e.id);
}
// what that one holds against him he has been told before: then he need not be told it again
const before = (W, z) => (W.face && z.d && z.p ? Object.values(W.why.list).find((q) => q !== z && q.p === z.p && q.d === z.d && q.got && !q.got.part) : null);
const knowsOf = (W, D, z, e) => { if (!z.aware) { z.aware = W.now; z.by = e; } const o = !z.got && before(W, z); if (o) learns(W, D, z, o.got.by, o.got.e); if (z.k === 'left.holds' && !z.got) learns(W, D, z, z.p, e); };
function learns(W, D, z, by, e, part) {
  const me = me0(D), w = z.d ? trail(W, D, z.p, z.d) : {}; z.got = { m: W.now, by, e, part: part || undefined, saw: w.saw ?? null, told: part ? null : w.told ?? null, how: w.how }; delete z.ears; use(W, 'why.learnt'); if (!z.aware) z.aware = W.now;
  if (z.d && D.people[w.saw] && w.saw !== me) { M.heardOf(W, z.d, w.saw); if (!part && D.people[w.told] && w.told !== me) W.gaveAway?.(W, D, w.told, z.d, z.p, e); }
}
// whoever says why knows by then what it was about: he has it from whom he heard it, and that one from the next, back to the one who would not
// whoever hears the reason has heard it from somebody (the checks listen in here)
const ear = (W, z, r, q) => { z.ears[r] = q; W.heardWhy?.(r, { d: `why:${z.id}`, how: 'told', from: q, sure: 1, who: 0, e: z.id, ...(W.why.freed > z.m ? { c: ['p:' + W.rivals.me] } : {}) }); /* after a cell it is whispered on for longer */ };
function passedOn(W, D, z, q) { if (!z.d || !z.ears || q === z.p || M.has(W, q, z.d)) return; const l = [q]; for (let i = 0; i < 9 && l[0] !== z.p && !M.has(W, l[0], z.d); i++) { const f = z.ears[l[0]]; if (!f || l.includes(f)) break; l.unshift(f); } for (let i = 1; i < l.length; i++) { const h = M.has(W, l[i - 1], z.d); if (!h) continue; if (!M.has(W, l[i], z.d)) M.learn(W, D, l[i], { d: z.d, how: 'told', from: l[i - 1], at: null, sure: Math.max(0.3, h.sure * 0.8), who: h.who, e: z.id }); }
  /* a mouth on the way has fallen silent since: then it is what the street says */ if (!M.has(W, q, z.d)) M.learn(W, D, q, { d: z.d, how: 'told', from: 'street', at: null, sure: 0.4, who: 4, e: z.id }); }
// what an entry of these carries: whom it is about, what it goes back to, who saw it and who told
const words = (W, D, z, more = {}) => { const w = z.d ? trail(W, D, z.p, z.d) : {}; return { of: z.id, as: z.as, did: z.k, p: z.p ?? undefined, deed: z.d ?? undefined, slight: z.s ?? undefined, trait: z.trait ?? undefined, saw: w.saw ?? undefined, told: w.told ?? undefined, how: w.how, named: z.as === 'police' ? !!W.log[W.index[z.id]]?.n?.named || W.law.signed.some((s) => s.d === z.d && s.p === z.p) : undefined, ...more }; };
// ---- to his face: whoever says no says why, or does not ----
function says(W, D, z, e, again) {
  const p = z.p, me = me0(D), t = p ? T(D, p) : { nerve: 1, mouth: 1 }, at = !p || where(W, D, p).at === W.me.where.at ? W.me.where.at : null, /* else it is said down a telephone */ s = 0.55 * t.nerve + 0.35 * t.mouth + 0.5 * Math.max(0, W.regard[p] ?? 0) - 0.8 * (W.fear[p] ?? 0) + 0.25 * chance(W, `says|${z.id}|${again ? 1 : 0}`);
  if (!z.trait && s < N(D).says) { note(W, { r: 'why.silent', k: 'why.silent', who: p, to: me, at, n: { of: z.id, as: z.as }, b: [e], v: 1 }); use(W, 'why.silent'); return false; }
  const w = z.d ? trail(W, D, p, z.d) : {}, keeps = D.people[w.told] && w.told !== me && tie(D, p, w.told) >= N(D).keeps && t.mouth < 0.6 && (W.regard[p] ?? 0) < 0.35, x = note(W, { r: 'why.says', k: 'why.says', who: p, to: me, at, n: words(W, D, z, keeps ? { keeps: true, told: undefined, saw: w.saw === w.told ? undefined : w.saw } : {}), b: [e, z.d ? W.deeds[z.d].e : z.s], v: 2 }); use(W, 'why.says');
  if (keeps) { z.part = x; return true; } learns(W, D, z, p, x); return true;
}
// ---- it goes round ----
// whom somebody would ask or tell: those he is close to, and those he sees every day
export const near = (W, D, p, f) => D.ids.filter((r) => r !== p && r !== me0(D) && alive(W, r) && !where(W, D, r).kept && !D.roles.officers.includes(r) && f(r) && (tie(D, p, r) >= 0.3 || (his(W, D, p) && his(W, D, r)) || D.people[r].home === D.people[p].home)).sort((a, b) => tie(D, p, b) - tie(D, p, a) || (a < b ? -1 : 1));
const ears = (W, D, z, at) => D.ids.filter((q) => q in z.ears && alive(W, q) && where(W, D, q).at === at && !asleep(W, D, q));
const forHim = (W, D, q) => (his(W, D, q) || W.regard[q] >= 0.4) && !refuses(W, q) && !D.roles.officers.includes(q), willing = (W, D, q) => !refuses(W, q) && !D.roles.officers.includes(q) && D.people[q].kind !== 'rival_man' && (his(W, D, q) || W.regard[q] >= 0.12 || W.fear[q] >= 0.3 || (T(D, q).mouth >= 0.55 && W.regard[q] > -0.15));
function tells(W, D, q, z, b, asked) { passedOn(W, D, z, q); const x = note(W, { r: 'why.tells', k: 'why.tells', who: q, to: me0(D), at: W.me.where.at, n: words(W, D, z, { asked }), b: [z.id, ...b], v: 2 }); use(W, asked ? 'why.asked' : 'why.unasked'); learns(W, D, z, q, x); return x; }
export const RUN = {
  'why.goes': (W, D) => {
    const Y = W.why, me = me0(D); plan(W, W.now + N(D).every, 'why.goes', { key: 'why' }); if (Me.held(W)) Y.freed = W.now; for (const z of Object.values(Y.list)) if (z.ears && !open(W, z)) delete z.ears; const l = Object.values(Y.list).filter((z) => open(W, z) && (z.p || z.k === 'rings')); if (!l.length) return;
    const room = {}; for (const p of D.ids) { if (p === me || !alive(W, p) || D.roles.officers.includes(p)) continue; const w = where(W, D, p); if (w.at && !w.kept && !D.place[w.at].off && !asleep(W, D, p)) (room[w.at] ??= []).push(p); }
    for (const z of l) for (const at in room) { const know = room[at].filter((q) => q === z.p || q in z.ears); for (const q of know) for (const r of room[at]) if (r !== z.p && !(r in z.ears) && (tie(D, q, r) >= 0.3 || T(D, q).mouth >= 0.5 || his(W, D, q)) && chance(W, `why|${z.id}|${q}|${r}`) < 0.3 + 0.6 * T(D, q).mouth) { ear(W, z, r, q); use(W, 'why.goes'); } }
    // whoever is for him and has heard it says so when they meet; one of his own at the office does not wait for that
    if (Y.day !== dayOf(W.now)) { Y.day = dayOf(W.now); Y.told = 0; } if (Y.told >= N(D).perday || Me.held(W)) return; const at = W.me.where.at, sev = (z) => (z.as === 'police' ? 1 : 0.6) + (z.aware ? 0.3 : 0) + (z.d ? W.deeds[z.d].sev : 0);
    if (at && !W.ask && W.me.where.act !== 'asleep') for (const z of l.sort((a, b) => sev(b) - sev(a) || (a.id < b.id ? -1 : 1))) { if (W.tooOften?.(W, D, z.p, z.d)) continue; const q = ears(W, D, z, at).find((r) => forHim(W, D, r) && T(D, r).mouth >= 0.2 && z.ears[r] !== undefined); if (q) { Y.told++; tells(W, D, q, z, ['row:number:regard']); return; } }
    const x = minOf(W.now); if (x < 480 || x > 1380) return; for (const z of l) { if (z.sent || W.now - z.m < 60 || W.tooOften?.(W, D, z.p, z.d)) continue; const q = D.roles.firm.find((r) => r in z.ears && alive(W, r) && !where(W, D, r).kept && !refuses(W, r) && where(W, D, r).at === D.roles.office && at !== D.roles.office); if (!q) continue; Y.told++; z.sent = W.now; passedOn(W, D, z, q); const y = note(W, { r: 'why.known', k: 'why.known', who: z.p ?? null, at: null, n: words(W, D, z, { by: q }), c: ['p:' + q, 'p:' + me], b: [z.id], v: 1 }); W.tellHim?.(W, D, y, q); use(W, 'why.known'); return; }
  },
  'why.home': (W, D, a) => { const z = W.why.list[a.z]; if (!z?.ears || !alive(W, z.p)) return; const p = a.p ?? z.p, n = a.n ?? 0; if (!alive(W, p) || where(W, D, p).kept) return; const l = near(W, D, p, (r) => r !== z.p && !(r in z.ears)).slice(0, 1 + (T(D, p).mouth >= 0.5 ? 1 : 0)), q = l.length ? l : neighbours(W, D, p, z.ears).filter((r) => r !== z.p).slice(0, 1); for (const r of q) { ear(W, z, r, p); use(W, 'why.home'); if (n < 3 && T(D, r).mouth >= 0.25) plan(W, W.now + 200 + Math.round(chance(W, `home|${z.id}|${r}`) * 420), 'why.home', { key: `${z.id}|${r}`, z: z.id, p: r, n: n + 1 }); } },
  // whoever was asked and had heard nothing has listened round, and sends word
  'why.brings': (W, D, a) => { const q = a.q; if (!alive(W, q) || where(W, D, q).kept || refuses(W, q)) return; const l = Object.values(W.why.list).filter((z) => open(W, z) && z.p !== q && (q in z.ears || near(W, D, q, (r) => r in z.ears || r === z.p).length)).sort((x, y) => (y.aware ? 1 : 0) - (x.aware ? 1 : 0) || x.m - y.m).slice(0, 2); for (const z of l) { if (!(q in z.ears)) ear(W, z, q, near(W, D, q, (r) => r in z.ears || r === z.p)[0]); passedOn(W, D, z, q); const y = note(W, { r: 'why.known', k: 'why.known', who: z.p ?? null, at: null, n: words(W, D, z, { by: q }), c: ['p:' + q], b: [z.id, a.e], v: 1 }); W.tellHim?.(W, D, y, q); use(W, 'why.brings'); } },
  // what is signed lies on the table: whoever has gone to the police with a name stands under it
  'why.paper': (W, D, a) => { if (!Me.held(W)) return; const l = Object.values(W.why.list).filter((z) => z.as === 'police' && !z.got && z.p && (z.d === a.d || (W.law.signed.some((s) => s.d === z.d) && !(W.face && W.deeds[z.d]?.settled)))).sort((x, y) => (y.d === a.d ? 1 : 0) - (x.d === a.d ? 1 : 0) || y.m - x.m); for (const z of l.slice(0, 3)) { const x = note(W, { r: 'why.paper', k: 'why.paper', who: null, to: me0(D), at: W.me.where.at, n: { ...words(W, D, z), ...(a.book ? { book: true } : {}) }, b: [a.e, z.id], v: 2 }); learns(W, D, z, 'paper', x); use(W, 'why.paper'); } },
  'why.sits': (W, D, a) => {
    const q = a.q, Y = W.why, at = W.me.where.at; if (where(W, D, q).at !== at || asleep(W, D, q) || !alive(W, q)) { note(W, { r: 'life.misses', k: 'misses', who: me0(D), to: q, at, b: [a.b], v: 0 }); Me.stay(W, 5, 'finds nobody'); return; } hold(W, D, q, W.now + 14, 'talks to him'); Me.stay(W, 14, 'asks'); Y.asked[q] = W.now;
    const l = Object.values(Y.list).filter((z) => open(W, z) && (q in z.ears || q === z.p)).sort((x, y) => (a.z === y.id ? 1 : 0) - (a.z === x.id ? 1 : 0) || (y.aware ? 1 : 0) - (x.aware ? 1 : 0) || x.m - y.m).slice(0, 2); let e = null; for (const z of l) e = tells(W, D, q, z, [a.b], true);
    if (e) like(W, q, 0.01, e); else { const some = Object.values(Y.list).some((z) => open(W, z) && near(W, D, q, (r) => r in z.ears || r === z.p).length), willing1 = ready(W, D, q), x = note(W, { r: 'why.nothing', k: 'why.nothing', who: q, to: me0(D), at, n: { p: a.p ?? undefined, did: a.did, listens: willing1 || undefined, ...(W.weeks && a.d && W.deeds[a.d] ? talk(W, D, q, W.deeds[a.d]) : {}) }, b: [a.b], v: 1 }); use(W, 'why.nothing'); if (some && willing1) plan(W, W.now + 100 + Math.round(chance(W, `listens|${q}|${Math.round(W.now)}`) * 260), 'why.brings', { key: q, q, e: x }); like(W, q, 0.01, x); }
  },
};
// what they say there of the thing itself: whether it has come out, whose it was, and who has been asked about it
function talk(W, D, q, x) { const o = x.on && x.on !== q && D.people[x.on] ? x.on : undefined; return { off: true, place: x.at, owner: o, loud: (o && M.has(W, o, x.id)) ? true : undefined, police: W.law.reports.some((r) => r.d === x.id) || undefined }; }
// who does more than answer: who is his, likes him, likes to talk, or is afraid of him
const ready = (W, D, q) => his(W, D, q) || W.regard[q] >= 0.2 || W.fear[q] >= 0.3 || T(D, q).mouth >= 0.5;
// would asking this one lead to it, at once or by word before the day is over
export const leads = (W, D, q, z) => !!z.ears && !z.got && open(W, z) && (q in z.ears || q === z.p || (ready(W, D, q) && near(W, D, q, (r) => r in z.ears || r === z.p).length > 0));
// whoever has nobody of his own has a neighbour who has seen him go out, and asks
const neighbours = (W, D, p, ears) => D.ids.filter((r) => r !== p && r !== me0(D) && !(r in ears) && alive(W, r) && !where(W, D, r).kept && !D.roles.officers.includes(r) && D.people[r].kind !== 'rival_man').map((r) => [metres(D, D.people[r].home, D.people[p].home), r]).sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1)).map(([, r]) => r);
// ---- he asks: somebody who may have heard ----
// how far somebody lives or works from the place where it happened
const far = (W, D, p, at) => Math.min(...[D.people[p].home, reach(W, D, p)].filter((q) => D.place[q] && !D.place[q].off).map((q) => metres(D, q, at)), 9999);
// whom one would ask first: who talks, who is for him, who sees many people, who is close by
const ask1 = (W, D, q) => T(D, q).mouth + W.regard[q] + (his(W, D, q) ? 0.5 : 0) + Math.min(0.5, Object.keys(D.people[q].ties ?? {}).length * 0.05) + (reach(W, D, q) === W.me.where.at ? 0.4 : 0) - (W.why.asked[q] > W.now - 2 * DAY ? 0.6 : 0) + (Object.values(W.why.list).some((z) => leads(W, D, q, z)) ? 0.7 : 0);
const reach = (W, D, q) => { const w = where(W, D, q, W.now + 12); return alive(W, q) && w.at && !w.kept && !w.side && !D.place[w.at].off && !asleep(W, D, q, W.now + 12) ? w.at : null; };
// what they have already had out with each other he need not ask anybody about
const ownFault = (W, D, p) => Object.values(W.matters).some((q) => q.by === p && q.on === me0(D) && W.now - q.m < 20 * DAY);
export const OFFERS = [(W, D) => {
  if (!W.why || W.nextWord(W) - W.now < 35 || Me.held(W) || minOf(W.now) < 420 || minOf(W.now) > 1350) return []; const l = Object.values(W.why.list).filter((z) => open(W, z) && !(W.weeks && z.p && ownFault(W, D, z.p))), best = (z, q) => (q in z.ears ? 1 : 0) + 0.5 * W.regard[q] + (his(W, D, q) ? 0.3 : 0) + (reach(W, D, q) === W.me.where.at ? 0.4 : 0), free = D.ids.filter((q) => q !== me0(D) && W.knows[q] && !(W.why.asked[q] > W.now - 7 * 60) && willing(W, D, q)), out = [];
  const z = l.filter((x) => x.aware && !x.got).sort((a, b) => b.aware - a.aware || (a.id < b.id ? -1 : 1)).find((x) => free.some((q) => q in x.ears && q !== x.p && reach(W, D, q)));
  if (z) { const q = free.filter((r) => r in z.ears && r !== z.p && reach(W, D, r)).sort((a, b) => best(z, b) - best(z, a) || (a < b ? -1 : 1))[0]; out.push({ id: `ask ${q} about ${z.p ?? 'the call'}`, do: 'why.asks', a: { q, z: z.id, p: z.p, did: z.as === 'door' || z.as === 'price' || z.as === 'police' ? z.as : z.k }, f: { mins: 25, know: 0.7, risk: -0.06, warm: 0.01, tag: 'open' } }); }
  else { const d = Object.values(W.deeds).some((x) => x.by === me0(D) && x.sev >= 0.1 && W.now - x.m < 10 * DAY && W.now - x.m > 60); if (d && !(W.why.asked.round > W.now - 7 * 60)) { const can = free.filter((r) => reach(W, D, r) && ready(W, D, r) && (!W.weeks || knows(W, D, r) > (W.why.asked.round > W.now - 2 * DAY ? 1 : 0))), q = [...can].sort((a, b) => (W.weeks ? knows(W, D, b) - knows(W, D, a) : 0) || ask1(W, D, b) - ask1(W, D, a) || (a < b ? -1 : 1))[0], x = Object.values(W.deeds).filter((y) => y.by === me0(D) && y.sev >= 0.2 && W.now - y.m < 4 * DAY && !D.place[y.at]?.off).sort((a, b) => b.m - a.m)[0], r = x && (!W.weeks || (W.traces[x.id]?.done && !W.why.asked['there|' + x.id])) /* only where it has been found, and once */ && D.ids.filter((k) => k !== me0(D) && k !== q && k !== x.on && !(W.why.asked[k] > W.now - 7 * 60) && willing(W, D, k) && reach(W, D, k) && ready(W, D, k)).sort((a, b) => far(W, D, a, x.at) - far(W, D, b, x.at) || (a < b ? -1 : 1))[0]; if (q) out.push({ id: `ask ${q} what is said`, do: 'why.asks', a: { q, round: true }, f: { mins: 25, know: 0.55, risk: -0.05, warm: 0.01, tag: 'open' } }); if (r && far(W, D, r, x.at) < 260) out.push({ id: `ask ${r} what is said there`, do: 'why.asks', a: { q: r, round: true, d: x.id }, f: { mins: 25, know: 0.5, risk: -0.04, warm: 0.01, tag: 'open' } }); } }
  return out;
}];
// 2: has heard something that he does not know; 1: lives close to somebody who has, and can listen round; 0: knows of nothing
function knows(W, D, q) { const l = Object.values(W.why.list).filter((z) => open(W, z)); return l.some((z) => q in z.ears || q === z.p) ? 2 : l.some((z) => near(W, D, q, (r) => r in z.ears || r === z.p).length) ? 1 : 0; }
export const DO = { 'why.asks': (W, D, a, b) => { if (a.round) W.why.asked.round = W.now; if (W.weeks && a.d) W.why.asked['there|' + a.d] = W.now; Me.steps(W, [{ go: reach(W, D, a.q) ?? W.me.where.at }, { run: 'why.sits', a: { ...a, b } }]); } };
// ---- a price that is not the same for everybody ----
// whoever cannot stand him, or holds something against him and with the law, asks more of him than of others
export function dearer(W, D, p, pence) { if (!W.why || !p || !D.people[p] || his(W, D, p) || !pence || where(W, D, p).at !== W.me.where.at) return pence; const r = W.regard[p], k = r < -0.04 ? N(D).dearer : r < 0.25 && T(D, p).law >= 0.5 && (W.holds[p] ?? []).some((h) => W.deeds[h.d].by === me0(D) && h.who === 4 && W.deeds[h.d].sev >= 0.3 && W.now - W.deeds[h.d].m < 14 * DAY) ? N(D).dear : 1; return k === 1 ? pence : Math.round((pence * k) / 50) * 50; }
// at the counter: he hears the price, and can pay it, ask first, or leave it there
export function asksMore(W, D, x) { const e = note(W, { r: 'why.dearer', k: 'asks.more', who: x.p, to: me0(D), at: W.me.where.at, n: { what: x.what, pence: x.pence, usual: x.usual }, b: [x.b, W.close[x.p]?.at(-1)?.[2] ?? 'row:number:regard'], v: 1 }), can = onHim(W) >= x.pence; use(W, 'why.dearer'); put(W, { kind: 'price', who: x.p, at: W.me.where.at, a: { ...x, e }, opts: [...(can ? [{ id: 'pays it', f: { gain: -(x.pence - x.usual), warm: 0.01, tag: 'pay' } }, { id: 'asks why, and pays', f: { gain: -(x.pence - x.usual), know: 0.6, mins: 3, tag: 'open' } }] : []), { id: 'leaves it there', f: { gain: 0, warm: -0.02, tag: 'cold' } }] }); return e; }
export const ANSWER = { price: (W, D, ask, o, b) => { const x = ask.a, z = W.why.list[x.e]; if (o.id === 'asks why, and pays') { if (z) says(W, D, z, x.e); Me.stay(W, 3, 'asks'); } if (o.id === 'leaves it there') { note(W, { r: 'why.leaves', k: 'leaves.it', who: me0(D), to: x.p, at: ask.at, n: { what: x.what, pence: x.pence }, b: [x.e, b], v: 1 }); like(W, x.p, -0.01, x.e); Me.stay(W, 3, 'at a counter'); return; } Me.steps(W, [{ run: x.then.run, a: { ...x.then.a, price: x.pence, b } }]); } };
// what he has met or been told of in two weeks: the page has nothing that no mouth and no paper brought him
export const known = (W) => (W.why ? Object.values(W.why.list).filter((z) => (z.got || z.aware) && W.now - Math.max(z.got?.m ?? 0, z.aware ?? 0) < 14 * DAY).sort((a, b) => (b.got?.m ?? b.aware) - (a.got?.m ?? a.aware) || (a.id < b.id ? -1 : 1)) : []);
export const WIRE = { dearer, asksMore };
