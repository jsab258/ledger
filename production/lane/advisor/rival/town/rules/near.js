// The one who stands by him. In the first days somebody comes who likes him, wants little for it and lives near by; from then on that one does
// something for him every week, and sometimes asks for an hour of his. Once it is said aloud what this one will not put up with: it follows from the
// temper, and from what has been heard of him by then. From that evening on every answer that crosses the line says so beforehand. Nobody else can
// take this one from him, no blow and no fire; only what he himself chooses can, and he knows it when he chooses.
// Owns: near.
import { DAY, dayOf, minOf, wday } from './time.js';
import { metres } from './map.js';
import { note, use, chance, plan } from './record.js';
import { where, alive, forGood, keep, asleep, free, send, hold as holdUp } from './people.js';
import { worth } from './purse.js';
import { like, kin } from './bonds.js';
import * as M from './memory.js';
import * as Dd from './deeds.js';
import * as L from './law.js';
import * as Th from './threads.js';
import * as Life from './life.js';
import { on } from './on.js';
const me0 = (D) => D.roles.me, T = (D, p) => D.people[p].temper, named = (D) => Object.keys(D.roles).filter((k) => !D.near.n.roles.includes(k)).flatMap((k) => [D.roles[k]].flat());
export function start(W, D) { if (on(W, 'lose')) { const N = D.near.n; W.near = { p: null, line: null, step: 'first', next: N.from[0] * DAY + N.from[1] + Math.round((N.wait[0] + (N.wait[1] - N.wait[0]) * chance(W, 'near|first')) * DAY), scene: null, told: null, word: false, key: false, strikes: 0, promised: 0, miss: 0, stake: 0, faced: 0, sundays: false, sat: -1, used: {}, not: [], seen: [], due: [], marks: {}, reck: N.reckon[0] + Math.round((N.reckon[1] - N.reckon[0]) * chance(W, 'near|reckon')), reckoned: null, lost: null, e: null }; } }
export function first(W, D) { if (W.near) plan(W, D.near.n.from[0] * DAY + D.near.n.from[1], 'near.tick', { key: 'tick' }); }
// ---- who it is ----
// somebody of the quarter with no post of his own in the story, who does not do things for money: how he stands to him, what he has had from him already, how near he lives
function picks(W, D) {
  const N = D.near.n, posts = named(D), l = D.ids.filter((p) => { const q = D.people[p], h = D.place[q.home]; return N.kinds.includes(q.kind) && !posts.includes(p) && !W.near.not.includes(p) && alive(W, p) && !where(W, D, p).kept && h?.xy && !h.off && h.kind !== 'soft_edge' && T(D, p).greed <= N.greed && T(D, p).mouth <= N.mouth && !W.crew?.men?.[p] && !Object.values(W.deeds).some((x) => x.by === me0(D) && x.on === p); });
  const had = (p) => (W.close[p] ?? []).some((c) => c[1] > 0), best = l.map((p) => [1.2 * W.regard[p] + 1.2 * chance(W, `near|${p}`) + (had(p) ? 0.2 : 0) - 0.5 * T(D, p).greed + (metres(D, D.people[p].home, D.roles.office) < 260 ? 0.15 : 0), p]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1))[0]?.[1]; if (!best) return; W.near.p = best; use(W, 'near.picks');
}
// what this one will not put up with: the temper, the trade, and what has been heard of him already
const shopOf = (D, p) => Object.keys(D.place).some((id) => D.place[id].owner === p && D.threads.n.shops.includes(D.place[id].kind));
const crosses = (D, line, x) => D.near.deeds[line].includes(x.k) || (line === 'robs' && x.k === 'store' && D.threads.n.shops.includes(D.place[x.at]?.kind));

// is that one of the things that the one who stands by him will not put up with
export const overLine = (W, D, x) => !!W.near?.line && crosses(D, W.near.line, x);
const heardOf = (W, D, p, line) => (W.holds[p] ?? []).map((h) => [h, W.deeds[h.d]]).filter(([h, x]) => h.who >= 3 && x.by === me0(D) && crosses(D, line, x)).length;
function draws(W, D) { const p = W.near.p, w = D.near.weigh, t = T(D, p); return Object.keys(D.near.deeds).map((k) => [(w[k].base ?? 0) + ['law', 'nerve', 'greed', 'grudge', 'mouth'].reduce((s, q) => s + (w[k][q] ?? 0) * t[q], 0) + (shopOf(D, p) ? w[k].shop ?? 0 : 0) + (heardOf(W, D, p, k) ? w.known : 0) + w.luck * chance(W, `line|${k}`), k]).sort((a, b) => b[0] - a[0])[0][1]; }
// ---- what comes next ----
const rowOf = Th.rowOf, his = (W, D) => W.hurt?.[me0(D)];
function suits(W, D, r, x = {}) {
  const p = W.near.p, c = r.who, { me_poor, me_hurt, can, knows, law0, ...rest } = c; if (!Th.fits(W, D, p, rest)) return null; if (me_poor && worth(W) > 3500) return null; if (me_hurt && !(his(W, D)?.times?.at(-1) > W.now - 5 * DAY)) return null; if (can && (W.money['p:' + p] ?? 0) < can) return null; if (knows && W.weeks && !Life.toTell(W, D, p)) return null; if (knows && !(W.holds[p] ?? []).some((h) => h.how !== 'did' && !W.heardTalk?.[`${h.d}|${p}`] && W.now - h.m < 8 * DAY && W.deeds[h.d].by !== p)) return null;
  const out = { p, q: null, deed: x.deed ?? null }; if (law0) { const d = W.law.stage >= 1 ? W.law.reports.filter((q) => q.by === me0(D) && W.now - W.deeds[q.d].m < 12 * DAY && !W.deeds[q.d].settled && M.has(W, D.roles.detective, q.d)).sort((a, b) => W.deeds[b.d].m - W.deeds[a.d].m || (a.d < b.d ? -1 : 1))[0]?.d : null; if (!d) return null; out.deed = d; }
  if (r.two) { const c2 = r.two, l = D.ids.filter((q) => q !== p && q !== me0(D) && alive(W, q) && !where(W, D, q).kept && !D.roles.officers.includes(q) && (c2.presser ? Th.fits(W, D, q, { presser: true }) && sore(W, D, q) : ['regular', 'minor'].includes(D.people[q].kind) && (!c2.cold || W.regard[q] < 0.2) && (!c2.near || metres(D, D.people[q].home, D.people[p].home) <= c2.near) && !D.place[D.people[q].home]?.off)).map((q) => [chance(W, `near|${r.id}|${q}|${dayOf(W.now)}`), q]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1)); if (!l.length) return null; out.q = l[0][1]; }
  return out;
}
// one of a firm that has something against him: it is after him, or one of its own has a matter open
const sore = (W, D, q) => { const k = W.firmOf?.(W, D, q), f = k && W.rivals.firms[k]; return !!f && !f.fallen && (f.war || !!f.hitE || Object.values(W.matters).some((z) => z.open && z.on === me0(D) && W.firmOf(W, D, z.by) === k)); };
const oneOf = (W, D, ids) => { const N = W.near, l = ids.map((id) => ({ r: rowOf(D, id) })).filter(({ r }) => !(N.used[r.id] > W.now - 24 * DAY)).map((z) => ({ ...z, c: suits(W, D, z.r) })).filter((z) => z.c).map((z) => [(z.r.w ?? 1) * (0.3 + chance(W, `near|${z.r.id}|${dayOf(W.now)}`)) - (N.used[z.r.id] ? 0.8 : 0), z]).sort((a, b) => b[0] - a[0] || (a[1].r.id < b[1].r.id ? -1 : 1)); return l[0]?.[1] ?? null; };
function comes(W, D, z, f = {}) {
  const N = W.near, t = Th.opens(W, D, z.r, z.c, true, { near: true, prev: N.e ?? undefined, f: { ...(N.word ? { word: true } : {}), ...(N.key ? { key: true } : {}), ...f } }); N.scene = t.id; plan(W, W.now, 'threads.turn', { key: `${t.id}|${t.k}`, id: t.id, k: t.k }); return t;
}
// whoever is spoken of was there: first the visit at that one's door, and the word of it afterwards
function calls(W, D, z) {
  const N = W.near, p = N.p, at = D.people[p].home, h = D.near.visits[z.r.id], x = minOf(W.now), by = z.c.q ?? D.roles.detective, home = (m) => { const w = where(W, D, p, m); return w.at === at && !w.kept && !asleep(W, D, p, m); }; if (x < h[0] || x > h[1] || !home(W.now) || !home(W.now + 50) || !free(W, p) || !alive(W, by)) return;
  const arr = send(W, D, by, at, W.now + 5, 20, 'has something to ask there', 45); if (arr == null) return; note(W, { r: 'near.calls', k: 'goes.asking', who: by, to: p, at: where(W, D, by).at, n: { place: at }, b: [N.e, z.c.deed ? W.deeds[z.c.deed]?.e : null, `row:thread:${z.r.id}`].filter(Boolean), v: 0 }); holdUp(W, D, p, arr + 15, 'has somebody at the door'); N.scene = 'visit'; plan(W, arr + 2, 'near.visits', { key: z.r.id, row: z.r.id, by, at, deed: z.c.deed });
}
export const RUN = {
  'near.visits': (W, D, a) => {
    const N = W.near, p = N.p; N.scene = null; if (N.lost || where(W, D, p).at !== a.at || where(W, D, a.by).at !== a.at) return; const x = a.deed && W.deeds[a.deed], e = note(W, { r: 'near.visits', k: 'near.visit', who: a.by, to: p, at: a.at, n: { what: a.row.slice(5), deed: a.deed ?? undefined }, knows: x ? [a.deed] : [], b: [N.e, x?.e].filter(Boolean), v: 1 }); use(W, 'near.visits');
    if (x) M.learn(W, D, p, { d: a.deed, how: 'told', from: a.by, at: a.at, sure: Math.min(0.5, 0.9 * (M.has(W, a.by, a.deed)?.sure ?? 0.5)), who: Math.min(2, M.has(W, a.by, a.deed)?.who ?? 0), e }); N.e = e; N.scene = 'visit'; plan(W, W.now + 35, 'near.after.visit', { key: a.row, row: a.row, c: { p, q: a.row === 'near.enemy' ? a.by : null, deed: a.deed ?? null } });
  },
  'near.after.visit': (W, D, a) => { const N = W.near; N.scene = null; if (!N.lost) comes(W, D, { r: rowOf(D, a.row), c: a.c }); },
  // the man at the door is paid until midnight, or stays until two: whoever wanted to come finds him there, or does not
  'near.night': (W, D, a) => { const t = W.threads.minor[a.id]; if (!t) return; const stays = chance(W, `near|stays|${t.id}`) < 0.6, arr = stays || !alive(W, t.q) ? null : send(W, D, t.q, a.at, W.now + 5, 6, 'has something to do there', 90); if (arr == null) { Th.goes(W, D, t, 'quiet'); return; } plan(W, arr + 1, 'near.glass', a); },
  'near.glass': (W, D, a) => { const t = W.threads.minor[a.id]; if (!t) return; if (where(W, D, t.q).at !== a.at || W.oftenDone?.(W, D, 'window', [a.e])) { Th.goes(W, D, t, 'quiet'); return; } const e = note(W, { r: 'near.glass', k: 'thread.breaks', who: t.q, to: t.p, at: a.at, n: { th: t.id, row: t.row, w: 'glass' }, b: [a.e], v: 1 }); Dd.newDeed(W, D, { k: 'window', by: t.q, on: t.p, at: a.at, sev: 0.35, lvl: 1, e, loss: 2000 }); use(W, 'near.glass'); Th.goes(W, D, t, 'glass', e); },
  'near.tick': (W, D) => {
    plan(W, W.now + 30, 'near.tick', { key: 'tick' }); const N = W.near, C = D.near, n = C.n; if (N.lost) return; if (!N.p) { picks(W, D); return; }
    // whoever cannot come in the first days was not the one: somebody else does
    if (N.step === 'first' && !N.e && N.scene !== 'visit' && (where(W, D, N.p).kept || W.now > N.next + n.late * DAY)) { const t = N.scene && W.threads.minor[N.scene]; if (t) Th.goes(W, D, t, 'end:nobody came'); Object.assign(N, { not: [...N.not, N.p], p: null, scene: null, next: W.now }); use(W, 'near.another'); picks(W, D); return; }
    const p = N.p; if (W.weeks && !alive(W, p) && !forGood(W, p)) return; /* away for a few days is not dead */ if (!alive(W, p)) { loses(W, D, {}, W.log.findLast((e) => e.to === p && e.v >= 2)?.id ?? N.e, 'killed'); return; } if (N.scene) { if (N.scene === 'visit' || W.threads.minor[N.scene]) return; N.scene = null; } if (where(W, D, p).kept) return;
    // what does not touch the line is not held against him for long
    if (W.regard[p] < n.floor && N.e) { like(W, p, 0.03, N.e, true); }
    if (N.due.length) { const go = N.due.find((q) => q.goes), d = (go ?? N.due.findLast((q) => W.mayRaise?.(W, D, p, q.d) !== false) ?? N.due.at(-1)).d, x = W.deeds[d], mute = W.mayRaise?.(W, D, p, d) === false; N.due = []; comes(W, D, { r: rowOf(D, go ? 'near.leaves' : 'near.face'), c: { p, q: null, deed: d } }, { ...(x.on === p ? { own: true } : {}), ...(mute ? { mute: true } : {}) }); return; }
    if (W.now < N.next) return; const day = dayOf(W.now); if (N.step === 'first') { const z = oneOf(W, D, C.first); if (z) comes(W, D, z); else N.next = W.now + 90; return; } if (N.step === 'line') { N.line ??= draws(W, D); comes(W, D, { r: rowOf(D, 'near.line.' + N.line), c: { p, q: null, deed: null } }); return; }
    if (N.sundays) { if (wday(W.now) === 6 && N.sat !== day && minOf(W.now) >= 1080 && minOf(W.now) < 1230) { N.sat = day; comes(W, D, { r: rowOf(D, 'near.sunday'), c: { p, q: null, deed: null } }); return; } }
    if (!N.reckoned && day >= N.reck) { const [a, b, c] = C.reckon, z = [b, a, c].map((id) => ({ r: rowOf(D, id) })).map((q) => ({ ...q, c: suits(W, D, q.r) })).find((q) => q.c && (q.r.id === c || (day < N.reck + 6 && chance(W, `near|${q.r.id}`) < 0.75))); if (z?.r.id === c) { comes(W, D, z); return; } if (z) { calls(W, D, z); return; } }
    if (day > n.last) return; const wants = (Object.keys(N.used).filter((k) => C.wants.includes(k)).length + 1) * 1.35 <= Object.keys(N.used).filter((k) => C.gifts.includes(k)).length + 1, z = oneOf(W, D, wants ? C.wants : C.gifts) ?? oneOf(W, D, wants ? C.gifts : C.wants); if (z) comes(W, D, z); else N.next = W.now + 0.5 * DAY;
  },
  // some days after: something of that one's lies there, or a card comes
  'near.after': (W, D) => { const N = W.near; if (!N.lost) return; note(W, { r: 'near.after', k: 'near.after', who: N.p, to: null, at: null, n: { how: N.lost.how, key: N.key || undefined }, b: [N.lost.e], v: 2 }); use(W, 'near.after'); },
};
// ---- the line, and which answers cross it ----
const kindOf = (W, D, ask, o) => { if (ask.kind === 'thread') { const t = W.threads.list[ask.a.id] ?? W.threads.minor[ask.a.id], r = t && rowOf(D, t.row).s[t.stage]?.o[o.a.i]; return r && [r.do, r.win?.do, r.lose?.do].some((l) => (l ?? []).some((z) => z[0] === 'breakin')) ? { k: 'house', at: null, on: t.q } : (r?.do ?? []).some((z) => z[0] === 'in' && z[1] === 'names') ? { k: 'named', at: null, on: t.q } : null; } if (['bigtip', 'bignight'].includes(ask.kind)) { if (/^(say no|go home|steady)/.test(o.id)) return null; const j = ask.kind === 'bigtip' ? ask.a.x : W.big.jobs[ask.a.id], r = D.big.rows.find((q) => q.id === j?.row); return o.id.startsWith('go in and hold') ? { k: 'holdup', at: j?.at } : r ? { k: r.row, at: j.at } : null; } const key = ask.kind === 'free' ? o.do : ask.kind; for (const [w, f, v, k] of D.near.acts) if (w === key && (!f || String(f === 'id' ? o.id : o.a?.[f] ?? '').startsWith(v))) return { k, at: o.a?.at ?? ask.at, on: o.a?.on ?? o.a?.p ?? ask.who }; return null; };
function minds(W, D, ask) {
  const N = W.near; if (!N?.p || N.lost || ask.minded) return; ask.minded = true; const t = ask.kind === 'thread' ? W.threads?.minor[ask.a.id] : null, mark = (o, k, v) => ({ ...o, near: k, f: { ...o.f, near: v } }); if (t?.near) { ask.opts = ask.opts.map((o) => (o.id === 'no' && N.miss >= D.near.n.misses ? mark(o, 'again', 0.9) : o.f?.near ? mark(o, 'said', o.f.near) : o)); return; } if (!N.told) return;
  ask.opts = ask.opts.map((o) => { const x = kindOf(W, D, ask, o); if (!x) return o; const hers = x.on === N.p && D.near.deeds.hurts.concat(D.near.deeds.squeezes).includes(x.k); if (!hers && !crosses(D, N.line, x)) return o; use(W, 'near.minds'); return hers ? mark(o, 'hers', 0.9) : N.strikes ? mark(o, 'goes', 0.6) : mark(o, 'asks', 0.25); });
}
// he has chosen: what he knew when he did it stands beside the choice
function chose(W, D, ask, o, key) { const N = W.near; if (!N?.p || N.lost) return; if (o.near) N.marks[key] = o.near; if (o.near || (ask.kind !== 'free' && ask.opts.some((q) => q.near))) { N.faced++; N.stake = W.now; } }
// from the deed back to the answer it came from
function marked(W, id) { const N = W.near, seen = new Set(), l = [[id, 0]]; while (l.length) { const [k, n] = l.shift(); if (String(k).startsWith('choice:')) { if (N.marks[k]) return N.marks[k]; continue; } if (n > 7 || seen.has(k)) continue; seen.add(k); const e = W.log[W.index[k]]; for (const b of e?.b ?? []) l.push([b, n + 1]); } return null; }
export function heard(W, D, p, d) {
  const N = W.near; if (!N?.p || p !== N.p || N.lost) return; const x = W.deeds[d], h = M.has(W, p, d), me = me0(D); if (!x || !h || (x.by !== me && x.sent !== me)) return; if (N.e && !h.hush) M.hush(W, p, d, N.e); if (h.who < 4 || !N.told || N.seen.includes(d) || !(crosses(D, N.line, x) || x.on === p)) return; N.seen.push(d); if (x.m < N.told || x.m < N.promised) { use(W, 'near.old'); return; }
  const k = marked(W, x.e), goes = k === 'hers' || (k === 'goes' && N.strikes > 0); N.due.push({ d, goes }); use(W, goes ? 'near.crossed' : 'near.hears');
}
// ---- what follows from the scenes ----
function loses(W, D, t, e, how) {
  const N = W.near, p = N.p, x = t.deed && W.deeds[t.deed]; if (N.lost) return; const g = note(W, { r: 'near.goes', k: 'near.goes', who: p, to: me0(D), at: null, n: { how, line: N.line, deed: x ? t.deed : undefined, told: Math.round(N.told ?? 0) || undefined, word: N.word || undefined }, b: [e, ...(x ? [x.e] : [])], v: 2 }); N.lost = { m: W.now, e: g, how, line: N.line, d: t.deed ?? null, warned: how === 'crossed it' ? ['goes', 'hers'].includes(marked(W, x?.e)) : !!marked(W, e) }; use(W, 'near.goes'); use(W, 'near.goes.' + how.replace(/ /g, ''));
  if (how === 'let go' || how === 'said nothing') keep(W, D, p, D.n.gone_to, 90 * DAY, 'gone from the Hook'); if (how !== 'let go') { like(W, p, -(W.regard[p] + 0.12), g, true); for (const q of kin(D, p, 0.6)) if (alive(W, q)) plan(W, W.now + 1, 'hearsay.comes', { key: `${q}|${g}`, p: q, by: -0.06, fear: 0, e: g, t: 0 }); }
  // what was kept for his sake is kept no longer
  if (how !== 'let go') for (const h of W.holds[p] ?? []) if (W.deeds[h.d].by === me0(D) && h.hush) { M.markHold(W, p, h.d, 'hush', undefined); if (h.who === 4 && T(D, p).law >= 0.5 && W.deeds[h.d].lvl >= 2 && ['saw', 'felt', 'found'].includes(h.how) && !W.deeds[h.d].settled) L.setOff(W, D, p, h.d, 1); }
  const [a, b] = D.near.n.after; plan(W, (dayOf(W.now) + a + Math.floor(b * chance(W, 'near|after'))) * DAY + 555, 'near.after', { key: 'after' });
}
const DOES = {
  word: (W) => { W.near.word = true; W.near.key = true; }, heard: () => {}, denied: () => {}, sundays: (W) => { W.near.sundays = true; }, stands: () => {}, night: (W, D, t, e) => { const m = W.now, z = dayOf(m) * DAY + 1470; plan(W, z, 'near.night', { key: t.id, id: t.id, at: D.people[t.p].home, e }); },
  strike: (W) => { W.near.strikes++; W.near.promised = W.now; }, miss: (W, D, t, e) => { const N = W.near; N.miss++; if (N.miss > D.near.n.misses) loses(W, D, t, e, 'asked too often'); }, goes: (W, D, t, e, how) => loses(W, D, t, e, how),
  alibi: (W, D, t) => { L.ease(W, 1); M.markDeed(W, t.deed, 'alibi', t.p); }, noalibi: (W, D, t, e) => { L.find(W, t.deed, 'an evening that was not so', e); use(W, 'near.noalibi'); },
};
// a scene has been put to him: the next one keeps its distance
function onAsked(W, D, t) {
  const N = W.near, n = D.near.n, days = ([a, b], k) => Math.round((a + b * chance(W, `near|${k}|${t.id}`)) * DAY); N.used[t.row] = W.now; N.e = t.e; const far = W.now + days(n.every, 'every'); if (N.step === 'first') { N.step = 'line'; N.next = W.now + days([n.line[0], n.line[1] - n.line[0]], 'line'); return; } if (N.step === 'line' && t.row.startsWith('near.line.')) { N.step = 'weeks'; N.told = W.now; N.next = far; use(W, 'near.told'); return; } if (D.near.reckon.includes(t.row)) N.reckoned = t.row; N.next = Math.max(N.next, far);
}
// what is private is said where he is known: at the office, over it, at the rank, in the caff, or where that one lives and works
const spot = (W, D, t) => { const at = W.me.where.at, q = D.people[t.p], N = W.near; return !!at && ((N.step !== 'weeks' && W.now > N.next + D.near.n.anywhere * DAY) || at === q.home || D.place[at].owner === t.p || D.near.spots.some((k) => D.roles[k] === at)); };
export const WIRE = {
  nearSpot: spot, minds, chose, nearDoes: (W, D, t, e, what, ...a) => DOES[what](W, D, t, e, ...a), nearAsked: onAsked,
  // nobody else takes this one from him; and what this one hears of him goes neither to the law nor to a counter
  spared: (W, D, p, by) => !!W.near?.p && W.near.p === p && !W.near.lost && by !== me0(D), herself: (W, p) => !!W.near?.p && W.near.p === p && !W.near.lost,
};
export function last(W, D) { const N = W.near; if (!N?.p) return; const me = me0(D); note(W, { r: 'near.last', k: 'near.last', who: N.p, to: N.lost ? null : me, at: null, n: { how: N.lost?.how, day: N.lost ? dayOf(N.lost.m) + 1 : undefined, line: N.line, key: N.key || undefined, miss: N.miss || undefined }, b: [N.lost?.e ?? N.e ?? 'row:thread:near.first.uncle'], v: 2 }); }
// whoever has a post of his own in the town
export { named as posts };
