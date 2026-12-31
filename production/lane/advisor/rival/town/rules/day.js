// A trouble that begins on a free morning and is over the same evening. Somebody he has to do with comes to him with a thing that is true in the town:
// what was taken from them lies at somebody's and goes away tonight; they are blamed for what another did, and perhaps he himself; they have seen too
// much; a statement is signed in the morning; they are a man short; money is wanted by six. Whoever has it in hand wants something for it, and what that
// is lies in the temper, the purse, the liking and what he knows. Three places at the most, an answer at each, and in the evening it ends to his face,
// or it really happens. Not more than every second or third day.
// Owns: eve.
import { DAY, dayOf, minOf, wday, clamp } from './time.js';
import { metres, minutes } from './map.js';
import { note, use, chance, plan } from './record.js';
import { where, send, alive, asleep, hold, keep } from './people.js';
import { move, owe, lower } from './purse.js';
import { like, refuses } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as Mt from './matters.js';
import * as Dd from './deeds.js';
import * as Th from './threads.js';
import * as Tg from './things.js';
import * as Law from './law.js';
import * as Life from './life.js';
import { firmOf } from './rivals.js';
import { inPlay } from './known.js';
import { on } from './on.js';
const me0 = (D) => D.roles.me, N = (D) => D.eve.n, tp = (D, p) => D.people[p].temper, homeOf = (D, p) => D.people[p].home, tied = (D, p, q) => D.tie[p]?.[q] ?? 0, officer = (D, p) => D.roles.officers.includes(p);
const round = (x, to = 50) => Math.max(to, Math.round(x / to) * to), at0 = (W, x) => dayOf(W.now) * DAY + x, purse = (W, p) => W.money['p:' + p] ?? 0;
export const start = (W) => { if (on(W, 'weeks')) W.eve = { n: 0, next: 1, cur: null, list: {}, kinds: [], wants: [] }; };
export const first = (W) => { if (W.eve) plan(W, DAY + 500, 'day.tick', { key: 'tick' }); };
const cur = (W) => (W.eve?.cur ? W.eve.list[W.eve.cur] : null), used = (W, k, id) => Object.values(W.eve.list).some((T) => T[k] === id), lately = (W, D, p) => Object.values(W.eve.list).some((T) => (T.p === p || T.q === p) && W.now - T.m < N(D).last * DAY);
// ---- whom it can happen to, and who can have it in hand ----
const asks = (W, D, K, p) => !!D.people[p] && p !== me0(D) && alive(W, p) && !officer(D, p) && !refuses(W, p) && !where(W, D, p).kept && !asleep(W, D, p) && (W.knows[p] || K[p] >= 0.5) && W.regard[p] > -0.35 && !lately(W, D, p);
const found = (W, D, q) => !!D.people[q] && q !== me0(D) && alive(W, q) && !officer(D, q) && !refuses(W, q) && !lately(W, D, q) && [W.now + 30, at0(W, 780), at0(W, 960)].filter((m) => { const w = where(W, D, q, m); return w.at && !w.kept && !D.place[w.at].off && !asleep(W, D, q, m); }).length >= 2;
// where somebody is at the hour at which he can be there: the place they are at now is of no use when they leave it in ten minutes
const spot = (W, D, p) => { const w = where(W, D, p, W.now + 10); let at = w.at ?? w.to; for (let i = 0; i < 2 && at && !D.place[at].off; i++) { const z = where(W, D, p, W.now + Me.eta(W, D, at) + 3); if (z.at === at) return at; at = z.at ?? z.to ?? at; } return at && !D.place[at].off ? at : homeOf(D, p); };
const doer = (W, D, d, q) => { const x = W.deeds[d], me = me0(D); return x.by === me ? { mine: true } : M.has(W, me, d)?.who === 4 && x.by !== q ? { thief: x.by } : {}; };
let kept = null; const keepers = (D) => { if (kept?.D !== D) kept = { D, l: new Set(Object.values(D.place).filter((x) => x.owner && x.hours?.length).map((x) => x.owner)) }; return kept.l; }; // whoever keeps a shop has something on every working day
const ASKS_NOBODY = new Set(['short', 'owes', 'blame']); // whoever leads a firm has people for that
const BLOWS = new Set(['beating', 'mug', 'threat', 'holdup', 'killing', 'shooting', 'gun']); // nobody lays such a thing at the door of a timid man
// ---- the six kinds, each read out of the record ----
const KINDS = {
  thing: (W, D, K) => Object.values(W.things).filter((t) => t.owner && t.d && W.now - t.m < 16 * DAY && within(t.worth, N(D).worth) && (N(D).goods.includes(t.what) || N(D).big.includes(t.what)) && (t.gone ? t.gone.how === 'sold' && t.buyer : t.by !== me0(D)) && !used(W, 't', t.id) && asks(W, D, K, t.owner) && M.has(W, t.owner, t.d)).map((t) => ({ p: t.owner, q: t.gone ? t.buyer : t.by, t: t.id, d: t.d, pay: t.worth * 0.45, f: { what: t.what, big: N(D).big.includes(t.what) || undefined, since: W.deeds[t.d].m, ...doer(W, D, t.d, t.gone ? t.buyer : t.by) } })),
  blame: (W, D, K) => Object.values(W.deeds).filter((x) => D.people[x.on] && x.by !== x.on && fresh(W, D, x) && D.place[x.at]?.xy && !used(W, 'd', x.id) && (W.knows[x.on] || K[x.on] >= 0.5) && (M.has(W, x.on, x.id)?.who ?? 9) < 3).flatMap((x) => { const l = D.ids.filter((p) => p !== x.by && p !== x.on && asks(W, D, K, p) && tp(D, p).law <= 0.65 && (!BLOWS.has(x.k) || tp(D, p).nerve >= 0.55) && tied(D, p, x.on) < 0.4 && M.has(W, p, x.id)?.who !== 4 && D.place[homeOf(D, p)]?.xy).map((p) => [metres(D, homeOf(D, p), x.at) * (0.6 + tp(D, p).law), p]).filter(([m]) => m < N(D).near).sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1)).slice(0, 6).map(([, p]) => p); return l.filter((p) => where(W, D, p, x.m).at === homeOf(D, p)).map((p) => ({ p, q: x.on, d: x.id, pay: x.loss || 1500 + 2500 * x.sev, f: { over: x.id, ...doer(W, D, x.id) } })); }),
  seen: (W, D, K) => D.ids.filter((p) => asks(W, D, K, p)).flatMap((p) => (W.holds[p] ?? []).filter((h) => { const x = W.deeds[h.d], t = D.people[x.by]?.temper; return h.how === 'saw' && h.who === 4 && !h.hush && t && x.by !== p && ![p, me0(D)].includes(x.on) && fresh(W, D, x) && !x.men?.includes(p) && !used(W, 'd', h.d) && tied(D, p, x.by) < 0.4 && !W.law.reports.some((r) => r.p === p && r.d === h.d) && (D.people[x.by].kind === 'rival_man' || (t.law < 0.45 && (t.nerve >= 0.45 || t.grudge >= 0.5))); }).map((h) => ({ p, q: W.deeds[h.d].by, d: h.d, pay: 1000 + 2000 * tp(D, W.deeds[h.d].by).greed, f: { over: h.d, upright: tp(D, p).law >= 0.5 || undefined } }))),
  signed: (W, D, K) => Object.values(W.deeds).filter((x) => D.people[x.by] && x.by !== me0(D) && alive(W, x.by) && fresh(W, D, x) && !used(W, 'd', x.id)).flatMap((x) => { const l = [x.by, ...D.ids.filter((p) => tied(D, p, x.by) >= N(D).fam)].filter((p) => asks(W, D, K, p)); if (!l.length) return []; const q = D.ids.filter((k) => { const h = M.has(W, k, x.id); return h && ['saw', 'felt'].includes(h.how) && h.who === 4 && !h.hush && k !== x.by && !x.men?.includes(k) && tp(D, k).law >= 0.45 && !officer(D, k) && !W.law.reports.some((r) => r.p === k && r.d === x.id); }).sort((a, b) => tp(D, b).law - tp(D, a).law || (a < b ? -1 : 1))[0]; return q ? l.filter((p) => p !== q && tied(D, p, q) < 0.5).map((p) => ({ p, q, o: x.by, d: x.id, pay: (x.loss || 2000) * 0.7, f: { over: x.id, own: p === x.by || undefined } })) : []; }),
  short: (W, D, K) => D.ids.filter((o) => { const k = where(W, D, o).kept; return k || !alive(W, o); }).flatMap((o) => D.ids.filter((p) => p !== o && tied(D, p, o) >= N(D).fam && asks(W, D, K, p)).flatMap((p) => D.ids.filter((q) => q !== p && q !== o && purse(W, q) < 12000 && D.people[q].age < 64 && D.people[q].kind !== 'rival_man' && !W.hisMan?.(W, D, q) && !keepers(D).has(q) && tied(D, p, q) < 0.5).map((q) => { const why = String(W.kept[o]?.at(-1)?.why ?? ''); return { p, q, o, pay: N(D).wage[0] + (N(D).wage[1] - N(D).wage[0]) * tp(D, q).greed, f: { why: /infirmary/i.test(why) ? 'infirmary' : /custody|remand|inside/.test(why) ? 'cell' : /hurt|laid/.test(why) ? 'hurt' : /gone/.test(why) ? 'gone' : 'away' } }; }))),
  owes: (W, D, K) => [...W.debts.filter((b) => b.open && b.what === 'money' && b.pence >= 1000 && b.pence <= 12000 && D.people[b.to] && !used(W, 'debt', b.id) && asks(W, D, K, b.who) && purse(W, b.who) < b.pence * 0.8).map((b) => ({ p: b.who, q: b.to, debt: b.id, pay: b.pence, f: {} })), ...Object.values(W.deeds).filter((x) => x.loss >= 1000 && fresh(W, D, x) && !used(W, 'd', x.id) && D.people[x.on] && asks(W, D, K, x.on)).map((x) => ({ p: x.on, q: lender(W, D, x.on), d: x.id, pay: x.loss * 0.8, f: { lost: x.id } })).filter((c) => c.q && purse(W, c.p) < Math.min(c.pay, N(D).pay[1]) * 0.8)],
};
const within = (x, r) => x >= r[0] && x <= r[1], fresh = (W, D, x) => x.sev >= 0.25 && W.now - x.m < N(D).days * DAY && W.now - x.m > 300;
// who lends in this town: somebody with money who likes to have more of it
const lender = (W, D, p) => D.ids.filter((q) => q !== p && purse(W, q) >= 15000 && tp(D, q).greed >= 0.5 && tied(D, p, q) < 0.4 && found(W, D, q)).map((q) => [tp(D, q).greed + 0.5 * chance(W, `lends|${q}`), q]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1))[0]?.[1] ?? null;
// first what it is about, seldom the same as the last few times; then who, and that is whoever he has most to do with
function cast(W, D) {
  const K = inPlay(W, D) ?? {}, d = dayOf(W.now), late = W.eve.kinds.slice(-4), order = D.eve.kinds.map((k, i) => [chance(W, `kind|${d}|${k.id}`) - 0.45 * late.filter((z) => z === k.id).length - (late.at(-1) === k.id ? 0.4 : 0), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (const [, i] of order) {
    const k = D.eve.kinds[i]; if (late.at(-1) === k.id && d < W.eve.next + 2) continue; const l = KINDS[k.id](W, D, K).filter((c) => c.q && c.p !== c.q && !(ASKS_NOBODY.has(k.id) && Object.values(W.rivals.firms).some((f) => f.head === c.p))).map((c) => ({ ...c, kind: k.id, v: i })).map((c) => [0.9 * (K[c.p] ?? 0) + 0.5 * (K[c.q] ?? 0) + 0.3 * W.regard[c.p] + (W.knows[c.q] ? 0.2 : 0) + 0.7 * chance(W, `day|${d}|${k.id}|${c.p}|${c.q}`) + (c.f.mine ? 0.25 : 0), c]).sort((a, b) => b[0] - a[0] || (a[1].p + a[1].q < b[1].p + b[1].q ? -1 : 1));
    for (const [, c] of l.slice(0, 14)) { if (!Th.canCome(W, D, c.p) || !found(W, D, c.q)) continue; const w = wants(W, D, c); if (w) return { ...c, ...w }; }
  }
  return null;
}
// ---- what the one who has it in hand wants for it: out of temper, purse, liking and what he knows ----
const unsolved = (W, D, c) => { const me = me0(D), ok = (d) => { const x = W.deeds[d], h = M.has(W, c.q, d); return h && h.who < 3 && x.by !== c.q && x.by !== c.p && (x.by === me || M.has(W, me, d)?.who === 4) && (x.on === c.q || D.place[x.at]?.owner === c.q || tied(D, c.q, x.on) >= 0.5); }; if (c.kind === 'blame') return ok(c.d) ? c.d : null; return (W.holds[c.q] ?? []).filter((h) => W.now - W.deeds[h.d].m < 12 * DAY && W.deeds[h.d].sev >= 0.25 && ok(h.d)).map((h) => h.d).sort((a, b) => W.deeds[b].sev - W.deeds[a].sev || (a < b ? -1 : 1))[0] ?? null; };
const presses = (W, D, c) => { const k = firmOf(W, D, c.q), h = k && W.rivals.firms[k]?.head, l = [h, ...W.debts.filter((b) => b.open && b.who === c.q).map((b) => b.to), ...D.ids.filter((p) => tied(D, p, c.q) >= 0.4 && tp(D, p).nerve > tp(D, c.q).nerve + 0.1).sort((a, b) => tied(D, b, c.q) - tied(D, a, c.q) || (a < b ? -1 : 1))]; return l.find((p) => p && p !== c.p && p !== c.q && p !== c.o && found(W, D, p)) ?? null; };
const signs = (W, D, c) => ['priest', 'doctor', 'teacher'].filter((r) => { const p = D.roles[r]; return p !== c.p && p !== c.q && found(W, D, p) && W.regard[p] > -0.2; }).sort((a, b) => chance(W, `signs|${a}|${c.q}`) - chance(W, `signs|${b}|${c.q}`))[0] ?? null;
function wants(W, D, c) {
  const t = tp(D, c.q), z = unsolved(W, D, c), pw = presses(W, D, c), role = signs(W, D, c), late = W.eve.wants.slice(-3), S = { cash: 0.15 + 0.9 * t.greed, sorry: c.kind === 'signed' && !c.f.own ? null : 0.1 + t.grudge, news: z ? 0.35 + 0.6 * t.mouth : null, word: W.regard[c.q] >= 0.2 ? 0.2 + 0.9 * W.regard[c.q] : null, pressed: pw ? 0.75 - 0.7 * t.nerve : null, hours: 0.42, paper: role && t.law >= 0.5 ? 0.1 + 0.7 * t.law : null };
  const l = D.eve.kinds[c.v].wants.filter((k) => S[k] != null).map((k) => [S[k] + 0.35 * chance(W, `wants|${W.eve.n}|${c.q}|${k}`) - 0.55 * late.filter((x) => x === k).length, k]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1)); if (!l.length) return null; const want = l[0][1];
  return { want, z: want === 'news' ? z : null, w: want === 'pressed' ? pw : want === 'paper' ? D.roles[role] : null, role: want === 'paper' ? role : null };
}
// ---- what stands in the words of a place ----
const whom = (T) => (T.at === 'p' ? T.p : T.at === 'w' ? T.w : T.q);
function facts(W, D, T) {
  const me = me0(D), room = W.nextWord(W) - W.now, far = Me.eta(W, D, spot(W, D, T.q)), f = { kind: T.kind, h: T.q, no: T.no || undefined, end: T.end, pay: T.pay, half: round(T.pay / 2), some: round(clamp(T.pay * 0.4, 400, 2000)), five: 500, money: ['thing', 'owes', 'short'].includes(T.kind) || undefined, far: Math.max(1, far), now: room > far + 25 || undefined, time: room > 135 || undefined, o: T.o ?? undefined, ...T.f, ...T.said };
  if (T.kind === 'thing') f.lies = D.eve.lies[T.f.big ? 1 : 0]; if (T.kind === 'owes') f.has = purse(W, T.p); if (T.kind === 'short') { f.load = pick(W, D, T, 'loads'); f.man = W.stand?.(W, D) ?? undefined; } if (T.kind === 'signed') { const t = tp(D, T.q); f.felt = W.deeds[T.d].on === T.q || undefined; f.tip = t.grudge >= 0.5 ? 'sorry' : t.greed >= 0.55 ? 'cash' : 'other'; }
  if (T.w) { const wat = spot(W, D, T.w); Object.assign(f, { w: T.w, wat, whome: wat === homeOf(D, T.w) || undefined, wfar: Math.max(1, Me.eta(W, D, wat)), more: round(T.pay * 1.6), cut: round(clamp(T.pay * 0.7, 500, 4000)), h: T.q }); if (T.role) f.cause = D.eve.cause[T.role]; } if (T.want === 'sorry') { const a = spot(W, D, T.p); f.twice = Math.max(2, Me.eta(W, D, a) + minutes(D, a, spot(W, D, T.q), 'car')); } if (T.want === 'hours') { const c = pick(W, D, T, 'chores'); f.chore = c[0]; f.chored = c[1]; f.van = 700; }
  if (T.kind === 'signed' && !T.f.own) f.other = true; if (W.me.where.at && D.place[W.me.where.at]?.indoor) f.in = true; if (T.z) { const x = W.deeds[T.z]; f.z = T.z; if (T.z === T.d) f.same = true; if (x.by === me) f.zmine = true; else f.zx = x.by; } return f;
}
const pick = (W, D, T, k) => { const l = D.eve[k]; return l[Math.floor(chance(W, `${k}|${T.id}`) * l.length)]; };
// ---- the morning ----
const roomy = (W) => { if (W.nextWord(W) - W.now < 115) return false; let n = 0; for (const u of Object.values(W.dues)) if (!u.by && u.asks && u.place && W.me.keeps[u.id] !== false && u.at > W.now && u.at < at0(W, 1080)) n++; return n < 2; };
const ends = (W, D) => N(D).ends.find((x) => !Object.values(W.dues).some((u) => !u.by && u.asks && W.me.keeps[u.id] !== false && Math.abs(u.at - at0(W, x)) < 50)) ?? N(D).ends[0];
// what somebody comes with he has to know himself
const tells = (W, D, T, e) => { const me = me0(D), d = T.d; if (!d || M.has(W, me, d)) return; const h = M.has(W, T.p, d); if (h) M.learn(W, D, me, { d, how: 'told', from: T.p, at: where(W, D, T.p).at === W.me.where.at ? W.me.where.at : null, sure: Math.round(h.sure * 90) / 100, who: h.who, hop: (h.hop ?? 0) + 1, e }); };
function begins(W, D, c) {
  const S = W.eve, id = `dy.${S.n++}`, T = { id, kind: c.kind, v: c.v, p: c.p, q: c.q, w: c.w, o: c.o ?? null, role: c.role, want: c.want, z: c.z, d: c.d ?? null, t: c.t ?? null, debt: c.debt ?? null, pay: c.debt ? c.pay : round(clamp(c.pay, ...N(D).pay), c.kind === 'short' ? 50 : 100), f: Object.fromEntries(Object.entries(c.f).filter(([, x]) => x !== undefined)), said: {}, m: W.now, end: at0(W, ends(W, D)), stage: 'comes', at: 'q', no: 0, tries: 0 };
  const e = note(W, { r: 'day.starts', k: 'day.starts', who: c.p, to: c.q, at: null, n: { q: c.q, kind: c.kind, want: c.want, day: id }, b: [c.d && W.deeds[c.d].e, c.t && W.things[c.t].gone?.e, c.o && W.kept[c.o]?.at(-1)?.e, c.debt && W.debts.find((b) => b.id === c.debt)?.from, `row:thread:dy.${c.kind}`].filter(Boolean), v: 0 }); T.e = e; if (T.d && !M.has(W, T.p, T.d)) M.learn(W, D, T.p, { d: T.d, how: 'told', from: 'street', at: null, sure: 0.5, who: 0, e });
  S.list[id] = T; const t = Th.brings(W, D, Th.rowOf(D, `dy.${T.kind}`), { p: T.p, q: T.q, more: { f: facts(W, D, T), eve: id, prev: e } }); if (!t) { delete S.list[id]; return false; } T.th = t.id; if (T.stage === 'comes') S.cur = id; return true;
}
// it is before him now: from here on it has its hour
const asked = (W, D, t) => { const S = W.eve, T = S.list[t.eve]; if (!T || T.stage !== 'comes') return; T.stage = 'asked'; S.cur = T.id; S.next = dayOf(W.now) + N(D).every[0] + (chance(W, `next|${T.id}`) < 0.5 ? 0 : N(D).every[1] - N(D).every[0]); S.kinds.push(T.kind); S.wants.push(T.want); T.e = t.e; if (T.kind === 'owes' && !T.debt) T.debt = owe(W, { who: T.p, to: T.q, what: 'money', pence: T.pay, why: 'lay ready until it was taken', from: t.e }); tells(W, D, T, t.e); plan(W, T.end - 60, 'day.before', { key: T.id, id: T.id }); plan(W, T.end, 'day.ends', { key: T.id, id: T.id }); use(W, 'day.' + T.kind); use(W, 'day.wants.' + T.want); };
// he goes there, and whoever it is waits for him
function off(W, D, T, b) {
  const p = whom(T); let at = null; T.tries++; for (const x of [...new Set([spot(W, D, p), homeOf(D, p)])]) { if (!x || D.place[x].off) continue; const m = W.now + Me.eta(W, D, x); if ((where(W, D, p).at === x && hold(W, D, p, m + 30, 'is there still')) || send(W, D, p, x, Math.max(W.now + 1, m - 2), 40, 'is there at that hour', 30) != null) { at = x; break; } }
  Me.steps(W, [{ go: at ?? spot(W, D, p) }, { run: 'day.there', a: { id: T.id, p, b } }]);
}
// when and where somebody can be found next, as those who stand about there know it
const nextAt = (W, D, p, end) => { for (let m = W.now + 10; m < end - 25; m += 10) { const w = where(W, D, p, m); if (w.at && !w.kept && !D.place[w.at].off && !asleep(W, D, p, m) && W.now + Me.eta(W, D, w.at) <= m + 5) return { place: w.at, hour: m }; } return {}; };
const settled = (T, how, e) => { T.how = how; T.stage = 'done'; T.e = e; };
// ---- what comes of an answer ----
const DOES = {
  on: (W, D, T, t, e, now) => { T.stage = 'on'; T.took = true; T.at = 'q'; if (now) off(W, D, T, e); }, no: (W, D, T) => { T.stage = 'left'; }, leaves: (W, D, T) => { T.stage = 'left'; }, shuts: (W, D, T) => { T.stage = 'left'; T.shut = true; use(W, 'day.shuts'); },
  again: (W, D, T, t, e, flag) => { T.said[flag] = true; T.no++; if (T.no > 3) T.stage = 'left'; else Me.steps(W, [{ run: 'day.there', a: { id: T.id, p: t.p, b: e } }]); },
  settles: (W, D, T, t, e, how) => { settled(T, how, e); T.paid = ['paid', 'half'].includes(how); use(W, 'day.settles.' + how.replace(/ /g, '')); }, third: (W, D, T, t, e) => { T.at = 'w'; off(W, D, T, e); }, fetches: (W, D, T, t, e) => { T.at = 'p'; off(W, D, T, e); },
  // the name that somebody wants to hear is known from then on, with all that follows from it
  names: (W, D, T, t, e) => M.learn(W, D, T.q, { d: T.z, how: 'told', from: me0(D), at: W.me.where.at, sure: 0.9, who: 4, hop: 1, e }), owns: (W, D, T, t, e) => M.learn(W, D, T.q, { d: T.z, how: 'told', from: me0(D), at: W.me.where.at, sure: 1, who: 4, hop: 1, e }),
  word: (W, D, T, t, e) => { if (!['thing', 'owes', 'short'].includes(T.kind)) return; owe(W, { who: me0(D), to: T.q, what: 'money', pence: T.pay, why: 'his word for somebody else', from: e }); owe(W, { who: T.p, to: me0(D), what: 'money', pence: T.pay, why: 'he stood for it', from: e }); note(W, { r: 'day.word', k: 'day.word', who: me0(D), to: T.q, at: null, n: { q: T.p, pence: T.pay }, b: [e], v: 0 }); },
  // his word is paid out, or it is taken back
  wordpaid: (W, D, T, t, e) => { const b = W.debts.find((x) => x.open && x.who === me0(D) && x.to === t.p && x.why === 'his word for somebody else'); if (b) lower(W, b.id, b.pence, e); }, wordoff: (W, D, T, t, e) => { for (const b of W.debts) if (b.open && ((b.who === me0(D) && b.to === t.p && b.why === 'his word for somebody else') || (b.who === t.q && b.to === me0(D) && b.why === 'he stood for it'))) lower(W, b.id, b.pence, e); },
  // what was settled with money comes undone: he goes to the police with it after all, or tells it at the counters
  undone: (W, D, T, t, e) => { if (T.d && ['blame', 'signed'].includes(T.kind) && M.has(W, T.q, T.d)) plan(W, W.now + 130, 'law.tell', { key: `dy2|${T.q}|${T.d}`, who: T.q, d: T.d, e }); else for (const p of D.ids) if (p !== T.q && p !== T.p && alive(W, p) && where(W, D, p).at === where(W, D, T.q).at && !D.roles.officers.includes(p) && p !== me0(D)) like(W, p, -0.03, e); use(W, 'day.undone'); },
  confess: (W, D, T, t, e, keeps) => { M.learn(W, D, t.p, { d: T.d, how: 'told', from: me0(D), at: W.me.where.at, sure: 1, who: 4, hop: 1, e }); if (keeps) M.hush(W, t.p, T.d, e); }, tellsp: (W, D, T, t, e) => M.learn(W, D, t.p, { d: T.d, how: 'told', from: me0(D), at: W.me.where.at, sure: 0.9, who: 4, hop: 1, e }),
  hushes: (W, D, T, t, e) => { if (T.d && M.has(W, t.p, T.d)) M.hush(W, t.p, T.d, e); }, speaks: (W, D, T, t, e) => { const p = t.q, at = spot(W, D, p); if (where(W, D, p).at === at) hold(W, D, p, W.now + Me.eta(W, D, at) + 30, 'is there still'); Me.steps(W, [{ go: at }, { run: 'day.spoken', a: { id: T.id, p, e } }]); },
  crosses: (W, D, T, t, e) => like(W, T.w, -0.1, e), owed: (W, D, T, t, e) => { owe(W, { who: me0(D), to: T.w, what: 'favour', why: 'a hand taken away', from: e }); },
  gave: (W, D, T) => { T.stage = 'left'; T.gave = true; }, alibi: (W, D, T, t, e) => settled(T, 'alibi', e), self: (W, D, T, t, e) => settled(T, 'self', e), lent: (W, D, T, t, e) => settled(T, 'lent', e), man: (W, D, T, t, e) => { const m = t.f.man; if (m) send(W, D, m, spot(W, D, T.p), W.now + 15, 100, 'does some work there', 60); settled(T, 'man', e); },
  quiet: (W, D, T, t, e) => { M.hush(W, T.p, T.d, e); settled(T, 'quiet', e); }, sign: (W, D, T, t, e) => { T.stage = 'on'; T.took = true; T.said.signed = true; plan(W, W.now + 40, 'law.tell', { key: `dy|${T.p}|${T.d}`, who: T.p, d: T.d, e }); },
  work: (W, D, T, t, e) => { T.stage = 'on'; T.took = true; Me.steps(W, [{ go: spot(W, D, T.p) }, { stay: 100, why: 'has a load to carry' }, { run: 'day.worked', a: { id: T.id, b: e } }]); },
  turn: (W, D, T, t, e) => { owe(W, { who: T.p, to: me0(D), what: 'favour', why: 'one evening that ended well', from: e }); use(W, 'day.turn'); }, even: (W, D, T, t, e) => { const q = W.matters[T.mt]; if (q?.open) Mt.shut(W, D, q, 'thanked', e, 'a hand held out'); use(W, 'day.even'); }, eased: (W, D, T, t, e) => { const P = W.foe?.plan; if (P) W.foeEased(W, P.n, 0.35, e); use(W, 'day.eased'); },
};
export const DO = { 'day.goes': (W, D, a, b) => { const T = W.eve.list[a.id]; if (T?.stage === 'on') off(W, D, T, b); } };
export const OFFERS = [(W, D) => { const T = cur(W); if (T?.stage !== 'on' || Me.held(W)) return []; const p = whom(T); if (!alive(W, p) || where(W, D, p).kept) return []; const at = spot(W, D, p), far = Me.eta(W, D, at); return W.now + far > T.end - 8 ? [] : [{ id: `see to ${T.id} (${T.at}${T.tries})`, do: 'day.goes', a: { id: T.id, p, at }, f: { mins: far + 12, warm: 0.35, gain: 900, tag: 'help' } }]; }];
// ---- the places, and the evening ----
export const RUN = {
  'day.tick': (W, D) => { plan(W, W.now + 20, 'day.tick', { key: 'tick' }); const S = W.eve, x = minOf(W.now), T = cur(W); if (T?.stage === 'comes') { if (W.threads.minor[T.th] && W.now - T.m < 60) return; delete S.list[T.id]; S.cur = null; } if (S.cur || W.me.until - W.now > 25 /* he has something to do until then */ || dayOf(W.now) < S.next || wday(W.now) === 6 || dayOf(W.now) > 47 || x < N(D).from || x > N(D).to || W.ask || Me.held(W) || !roomy(W)) return; const c = cast(W, D); if (c) begins(W, D, c); },
  'day.there': (W, D, a) => {
    const T = W.eve.list[a.id], p = a.p, here = W.me.where.at; if (T?.stage !== 'on' || W.now > T.end || Me.held(W) || !here) return; if (W.ask) { Me.steps(W, [{ run: 'day.there', a }]); return; }
    if (where(W, D, p).at !== here) { const n = a.waits ?? 0, z = (W.errands[p] ?? []).find((x) => x.at === here && x.from > W.now && x.from - W.now <= 40), arr = n > 1 ? null : z ? z.from : send(W, D, p, here, W.now + 2, 30, 'comes in', 45); if (arr != null && arr < T.end - 10) { if (!n) note(W, { r: 'day.waits', k: 'day.waits', who: me0(D), to: p, at: here, b: [T.e, a.b], v: 1 }); Me.stay(W, Math.max(1, Math.ceil(arr - W.now)), 'waits at the door'); Me.steps(W, [{ run: 'day.there', a: { ...a, waits: n + 1 } }]); return; } note(W, { r: 'day.nobody', k: 'day.nobody', who: me0(D), to: p, at: here, n: nextAt(W, D, p, T.end), b: [T.e, a.b], v: 1 }); use(W, 'day.nobody'); Me.stay(W, 5, 'finds nobody'); return; }
    if (T.at === 'p') { comes(W, D, T, a); return; } const row = Th.rowOf(D, T.at === 'w' ? `dy.by.${T.want}` : T.at === 'face' ? 'dy.by.sorry' : `dy.at.${T.want}`), t = Th.opens(W, D, row, { p, q: T.p }, true, { f: facts(W, D, T), v: T.v, eve: T.id, prev: a.b && !String(a.b).startsWith('choice:') ? a.b : T.e }); hold(W, D, p, W.now + 30, 'talks with him'); Th.asks(W, D, t, row.s['1'], p); T.e = t.e; use(W, `day.at.${T.at}`);
  },
  'day.worked': (W, D, a) => { const T = W.eve.list[a.id]; if (T?.stage !== 'on') return; const e = note(W, { r: 'day.worked', k: 'day.work', who: me0(D), to: null, at: W.me.where.at, b: [a.b], v: 1 }); settled(T, 'himself', e); use(W, 'day.worked'); },
  // half an hour before the time whoever means it sets out
  'day.before': (W, D, a) => { const T = W.eve.list[a.id]; if (!T || T.how || !['seen', 'owes'].includes(T.kind) || !alive(W, T.p) || !alive(W, T.q)) return; const w = where(W, D, T.p, T.end), at = T.kind === 'owes' ? homeOf(D, T.p) : w.at && !D.place[w.at].off ? w.at : homeOf(D, T.p); T.place = at; if (where(W, D, T.q).at === at) hold(W, D, T.q, T.end + 10, 'has something to do there'); else send(W, D, T.q, at, T.end - 1, 12, 'has something to do there', 25); if (where(W, D, T.p).at === at) hold(W, D, T.p, T.end + 10, 'is at home'); else send(W, D, T.p, at, T.end - 4, 25, 'waits there', 25); },
  'day.ends': (W, D, a) => {
    const S = W.eve, T = S.list[a.id]; if (!T || T.stage === 'over') return; const c = chance(W, `ends|${T.id}`), t = tp(D, T.q), u = tp(D, T.p), gone = !alive(W, T.p) || !alive(W, T.q) || where(W, D, T.p).kept || where(W, D, T.q).kept; T.stage = 'over'; S.cur = null; if (gone) { use(W, 'day.nothing'); return; }
    if (T.how === 'alibi' && c > clamp(0.62 + 0.3 * W.regard[T.q] - 0.3 * t.law + (T.f.mine ? 0 : 0.05), 0.15, 0.9)) { const e = note(W, { r: 'day.lied', k: 'day.lied', who: T.p, to: T.q, at: null, c: ['p:' + me0(D)], b: [T.e], v: 0 }); T.how = null; T.e = e; like(W, T.q, -0.1, e); use(W, 'day.lied'); }
    if (T.how === 'self') { const ok = c < clamp(0.42 + 0.25 * u.nerve - 0.3 * t.grudge + 0.2 * tied(D, T.p, T.q), 0.1, 0.8), e = note(W, { r: 'day.self', k: 'day.self', who: T.p, to: T.q, at: null, n: { ok }, c: ['p:' + me0(D)], b: [T.e], v: 0 }); T.e = e; if (!ok) T.how = null; use(W, 'day.self'); }
    if (!T.how && !T.took && c < 0.16) { T.how = 'alone'; const e = note(W, { r: 'day.gets', k: 'day.gets', who: T.p, to: null, at: null, n: { away: true }, c: ['p:' + me0(D)], b: [T.e], v: 0 }); W.tellHim?.(W, D, e, null); use(W, 'day.alone'); return; } if (T.how) well(W, D, T); else ill(W, D, T); morrow(W, D, T);
  },
  // the day after: whoever gave way, whoever has his word, whoever was named or was sent away comes with what has become of it
  'day.after': (W, D, a) => {
    const T = W.eve.list[a.id], x = minOf(W.now); if (!T || !alive(W, a.who) || where(W, D, a.who).kept || x > 1000) return; if (W.ask || Me.held(W) || x < 550 || W.nextWord(W) - W.now < 25 || cur(W) || !Th.canCome(W, D, a.who)) { plan(W, W.now + 25, 'day.after', a); return; }
    const t = Th.opens(W, D, Th.rowOf(D, `dy.next.${a.how}`), { p: a.who, q: a.q }, true, { f: { ...facts(W, D, T), z: T.z ?? undefined, first: T.p }, eve: T.id, stays: true, until: at0(W, 1330) }); t.prev = T.e; t.k = 0; Th.goes(W, D, t, '1'); use(W, 'day.after.' + a.how);
  },
  // he goes to whoever tells it, and has it said to his face
  'day.spoken': (W, D, a) => { const me = me0(D), here = W.me.where.at, there = where(W, D, a.p).at === here, ok = there && chance(W, `spoken|${a.p}|${a.id}`) < clamp(0.75 - 0.5 * tp(D, a.p).nerve + 0.4 * W.regard[a.p] + 0.3 * W.fear[a.p], 0.15, 0.9), e = note(W, { r: 'day.spoken', k: !there ? 'day.nobody' : ok ? 'day.stops' : 'day.again', who: there ? a.p : me, to: there ? me : a.p, at: here, n: there ? {} : nextAt(W, D, a.p, W.now + 400), b: [a.e], v: 1 }); Me.stay(W, 6, 'has a word'); if (there) { like(W, a.p, ok ? -0.02 : -0.05, e); } use(W, 'day.spoken'); },
  'day.out': (W, D, a) => { const T = W.eve.list[a.id], e = note(W, { r: 'day.out', k: 'day.out', who: T.p, to: null, at: null, c: ['p:' + me0(D)], b: [a.e], v: 0 }); like(W, T.p, T.took ? -0.03 : -0.08, e); W.tellHim?.(W, D, e, null); use(W, 'day.out'); plan(W, Math.max(W.now + 50, dayOf(W.now) * DAY + 575), 'day.after', { key: T.id + '|o', id: T.id, how: 'out', who: T.p, q: T.q }); },
};
// who comes the day after, and with what; on a Sunday nobody does
function morrow(W, D, T) {
  const me = me0(D), z = T.z && W.deeds[T.z], c = T.how === 'leaned' ? ['leaned', T.q, T.p] : T.how === 'word' ? ['word', T.q, T.p] : T.how === 'name' && z && z.by !== me && D.people[z.by] && z.by !== T.q ? ['name', z.by, T.q] : T.how === 'lied' && T.z ? ['lied', T.q, T.p] : T.how === 'forged' && T.w ? ['forged', T.w, T.q] : T.how === 'risked' && T.w ? ['risked', T.w, T.q] : T.how === 'third' && T.want === 'paper' && T.w ? ['line', T.w, T.q] : T.how === 'third' && T.want === 'pressed' && T.said.with_said ? ['with', T.q, T.w] : T.how === 'paid' && tp(D, T.q).greed >= 0.45 && chance(W, `more|${T.id}`) < 0.6 ? ['more', T.q, T.p] : ['paid', 'half'].includes(T.how) ? ['told', T.p, T.q] : !T.how && !T.took && ['thing', 'signed', 'short', 'owes'].includes(T.kind) ? ['left', T.p, T.q] : !T.how && T.hit && !T.took ? ['hit', T.p, T.q] : null;
  const d = dayOf(T.end) + 1; if (!c || d > 48 || wday(d * DAY) === 6) return; plan(W, d * DAY + 575 + Math.round(170 * chance(W, `after|${T.id}`)), 'day.after', { key: T.id, id: T.id, how: c[0], who: c[1], q: c[2] });
}
// he asks the one whose trouble it is to come along, and drives them there
function comes(W, D, T, a) {
  const t = tp(D, T.p), ok = chance(W, `along|${T.id}`) < clamp(0.62 + 0.3 * t.nerve + 0.25 * W.regard[T.p] - 0.4 * t.grudge, 0.15, 0.95), to = spot(W, D, T.q); if (!ok) { const e = note(W, { r: 'day.wont', k: 'day.wont', who: T.p, to: me0(D), at: W.me.where.at, n: { q: T.q }, b: [T.e, a.b], v: 2 }); T.e = e; T.said.wont = true; T.at = 'q'; Me.stay(W, 8, 'talks to a shut door'); use(W, 'day.wont'); return; }
  const e = note(W, { r: 'day.along', k: 'day.along', who: T.p, to: me0(D), at: W.me.where.at, n: { q: T.q }, b: [T.e, a.b], v: 1 }); T.e = e; T.at = 'face'; if (where(W, D, T.q).at === to) hold(W, D, T.q, W.now + Me.eta(W, D, to) + 40, 'is there still'); const late = Th.sets(W, D, { p: T.p }, to, 45, 'was driven there by him'); Me.steps(W, [...(late ? [{ stay: late, why: 'opens the door' }] : []), { run: 'day.there', a: { id: T.id, p: T.q, b: e } }]); use(W, 'day.along');
}
// whoever comes to him in the evening, with what became of it
function face(W, D, T, good, e, more) { const f = { ...facts(W, D, T), ...more, how: T.how ?? undefined, said: (!good && T.took) || undefined }, t = Th.opens(W, D, Th.rowOf(D, good ? 'dy.good' : 'dy.bad'), { p: T.p, q: T.q }, true, { f, eve: T.id, prev: e, stays: true }); t.e = e; plan(W, W.now + 3, 'threads.turn', { key: `${t.id}|1`, id: t.id, k: 1 }); }
// what whoever was helped has to give: the first of these that is there
function gives(W, D, T) {
  const p = T.p, me = me0(D), q = Object.values(W.matters).find((z) => z.open && z.by === p && z.on === me && !Object.values(W.dues).some((u) => !u.by && u.mt === z.id)); if (q) { T.mt = q.id; return { gives: 'even' }; } const k = firmOf(W, D, p); if (k && W.foe?.plan?.k === k) return { gives: 'eased' }; if (Life.toTell(W, D, p)) return { gives: 'knows' }; const x = purse(W, p); return x >= 3000 ? { gives: 'money', gift: round(clamp(0.12 * x, 300, 2500)) } : { gives: 'turn' };
}
const base = (W, D, T, k, x) => ({ r: 'day.' + k, k: 'day.' + k, who: T.q, to: T.p, at: null, c: ['p:' + me0(D)], b: [T.e], v: 0, ...x, n: { kind: T.kind, q: T.q, ...x?.n } });
function well(W, D, T) {
  const e = note(W, base(W, D, T, 'good', { n: { what: T.f.what, how: T.how } })); use(W, 'day.good.' + T.kind); if (T.took || T.how !== 'quiet') like(W, T.p, 0.05, e, true);
  if (T.kind === 'thing' && W.things[T.t]) { Tg.lose(W, T.t, 'given back', e); for (const z of Object.values(W.matters)) if (z.open && z.by === T.p && z.on === me0(D) && z.d.includes(T.d)) Mt.shut(W, D, z, 'has been said', e); } if (T.kind === 'signed') M.hush(W, T.q, T.d, e); if (T.kind === 'short') move(W, { ...base(W, D, T, 'earns', { who: T.p, to: null, b: [e] }), n: { pence: 2500 } }, [['town', 'p:' + T.p, 2500]]);
  if (T.kind === 'owes') { if (T.how === 'lent' && purse(W, T.p) >= T.pay) move(W, { ...base(W, D, T, 'pays', { who: T.p, to: T.q, b: [e] }), n: { pence: T.pay } }, [['p:' + T.p, 'p:' + T.q, T.pay]]); const b = W.debts.find((z) => z.id === T.debt); if (b?.open) lower(W, T.debt, b.pence, e); } face(W, D, T, true, e, gives(W, D, T));
}
function ill(W, D, T) {
  const me = me0(D), p = T.p, q = T.q, both = T.place && where(W, D, p).at === T.place && where(W, D, q).at === T.place; use(W, 'day.ill.' + T.kind); let e, more = {};
  if (T.kind === 'thing') { const g = W.things[T.t], x = round((g?.worth ?? 1000) * 0.6); e = move(W, base(W, D, T, 'sells', { n: { what: T.f.what, hour: T.end } }), [['town', 'p:' + q, x]]); if (g) Tg.lose(W, T.t, 'sold on', e); }
  else if (T.kind === 'blame') { const o = Law.officer(W, D), a = note(W, base(W, D, T, 'names', { to: o, n: { deed: T.d, q: p }, knows: [T.d] })); e = note(W, base(W, D, T, 'taken', { who: p, to: null, b: [a] })); keep(W, D, p, D.roles.station, 840, 'in custody'); plan(W, W.now + 860, 'day.out', { key: T.id, id: T.id, e }); }
  else if (T.kind === 'seen') { if (!both || W.oftenDone?.(W, D, 'beating', [T.e])) { e = note(W, base(W, D, T, 'nobody.came', {})); W.tellHim?.(W, D, e, null); return; } e = note(W, base(W, D, T, 'comes', { at: T.place, n: { deed: T.d }, knows: [T.d] })); const d = Dd.newDeed(W, D, { k: 'beating', by: q, on: p, at: T.place, sev: 0.45, lvl: 2, e }); W.harmed(W, D, p, 1, e, q, d); T.hit = d; }
  else if (T.kind === 'signed') { e = note(W, base(W, D, T, 'shut', {})); plan(W, W.now + 45, 'law.tell', { key: `dy|${q}|${T.d}`, who: q, d: T.d, e }); } else if (T.kind === 'short') { const x = Math.min(2000, purse(W, p)); e = (x >= 100 && move(W, { ...base(W, D, T, 'lost', { who: p, to: null }), n: { pence: x } }, [['p:' + p, 'town', x]])) || note(W, { ...base(W, D, T, 'lost', { who: p, to: null }), n: { pence: 0 } }); }
  else { const loot = pick(W, D, T, 'loot'); e = note(W, base(W, D, T, 'fetches', { at: both ? T.place : null, n: { loot } })); Tg.add(W, { what: loot, worth: round(T.pay * 1.2), owner: p, by: q, at: null }); const b = W.debts.find((z) => z.id === T.debt); if (b?.open) lower(W, T.debt, b.pence, e); more = { loot }; }
  if (T.kind === 'blame' || !T.took) { like(W, p, -0.04, e, true); W.tellHim?.(W, D, e, null); return; } face(W, D, T, false, e, more);
}
// what was brought back through him: nobody asks for it any more, but whoever hears who had taken it has something to say
function back(W, D, p, d) {
  const T = W.eve && Object.values(W.eve.list).find((z) => z.kind === 'thing' && z.d === d && z.p === p && z.how); if (!T) return false; if (!T.knew && W.deeds[d]?.by === me0(D) && M.has(W, p, d)?.who === 4) { T.knew = true; plan(W, W.now + 40, 'day.after', { key: T.id + '|k', id: T.id, how: 'knew', who: p, q: T.q }); } return true;
}
export const WIRE = { eveBack: back, eveAsked: asked, eveDoes: (W, D, t, e, what, ...x) => { const T = W.eve.list[t.eve]; if (T) DOES[what](W, D, T, t, e, ...x); } };
