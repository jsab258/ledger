// What the street puts in his way: somebody locked out, a crate in the road, a person with something to ask, a letter on the
// counter, the evening paper. It happens where its row says, at its hours, to the people it names, and only if he is there
// to see it. The longer nothing has reached him, the likelier it is. Each choice leaves something behind with somebody.
// Owns: street.
import { DAY, dayOf, minOf, clamp, pick, weather } from './time.js';
import { metres } from './map.js';
import { note, use, chance, plan, put } from './record.js';
import { where, alive, asleep, keep } from './people.js';
import { move, owed } from './purse.js';
import { like } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as S from './story.js';
// an answer that settles a debt: is there one? (null: it settles none)
export const forDebt = (W, D, c) => { const x = (c.do ?? []).find((q) => q[0] === 'strike' && q[1] === 'debts'); return x ? owed(W, D.roles.debts[x[2]][0], D.roles.me).length > 0 : null; };
export const start = (W) => { W.street = { had: {}, side: -1e9, seen: -1e9, today: [0, 0], weekly: [], letter: -1, paper: W.now }; };
export const first = (W, D) => { plan(W, W.now + 25, 'street.look', { key: 'look' }); plan(W, 4 * DAY + 1020, 'street.weekly', { key: 'weekly' }); for (const c of D.cal) if (c.paper) plan(W, D.cal.indexOf(c) * DAY + 930, 'street.paper', { key: 'paper', issue: c.paper }); };
const PLAIN = ['free', 'fare', 'word', 'street', 'side']; const quiet = (W) => (W.now - Math.max(W.street.seen, W.choices.findLast((c) => !PLAIN.includes(c[1]))?.[0] ?? 0)) / 60;
const there = (W, D, p, at, m = 40) => { const w = where(W, D, p); return alive(W, p) && w.at && !w.kept && metres(D, w.at, at) <= m && !asleep(W, D, p); };
function happening(W, D, at, x, q) {
  const l = D.happen.filter((h) => { const a = h.a % DAY, b = h.b; return !W.street.had[h.id] && !(W.now - W.street.had['kind|' + h.kind] < (q > 5 ? 2 : 6) * DAY) && D.street.happen[h.id] && ((x >= a && x <= b) || (b > DAY && x <= b - DAY)) && metres(D, h.at, at) <= 45 + 12 * Math.min(8, q) + 40 * clamp(q - 5, 0, 6) && (h.who ?? []).every((p) => alive(W, p) && !where(W, D, p).kept && there(W, D, p, h.at, 60) && metres(D, where(W, D, p).at, at) <= 150); });
  if (!l.length || chance(W, `street|${Math.round(W.now)}`) > clamp(0.03 + 0.045 * (q - 1.5), 0.03, 0.8)) return false; const h = pick(l, `${W.seed}|happening|${Math.round(W.now)}`), who = h.who ?? [];
  const e = note(W, { r: 'street.' + h.kind, k: 'sees', who: D.roles.me, to: who[0] ?? null, at, n: { h: h.id, place: h.at }, b: ['row:happen:' + h.id], v: 0 }); W.street.had[h.id] = W.now; W.street.had['kind|' + h.kind] = W.now; W.street.seen = W.now; W.street.today[1]++; use(W, 'street.happening');
  put(W, { kind: 'street', who: who[0] ?? null, at, a: { h: h.id, who, e }, opts: h.choose.map((c) => ({ id: c, f: D.street.kinds[D.street.choices[c]].f })) }); return true;
}
function side(W, D, at, x, q) {
  if (W.now - W.street.side < 26 * 60 || x < 480 || x > 1380) return false; const act2 = dayOf(W.now) >= 7;
  const l = D.side.filter((s) => { const r = D.street.side[s.id]; if (!r || W.street.had[s.id] || (s.act === 'II' && !act2) || !S.fits(W, D, r.if) || (W.weeks && D.weeks.wet.includes(s.id) && weather(D, W.seed, W.now) === 'dry_overcast')) return false; const p = r.who ? D.roles[r.who] : s.giver; return there(W, D, p, at) && r.e.every((c) => c.do.flat().every((q) => !D.people[q] || (alive(W, q) && !where(W, D, q).kept))); });
  if (!l.length || chance(W, `side|${Math.round(W.now)}`) > clamp(0.12 + 0.06 * q, 0.12, 0.9)) return false; const s = l.sort((a, b) => chance(W, `s|${a.id}`) - chance(W, `s|${b.id}`))[0], r = D.street.side[s.id], p = r.who ? D.roles[r.who] : s.giver;
  const e = note(W, { r: 'street.side', k: 'asks.him', who: p, to: D.roles.me, at: where(W, D, p).at, n: { s: s.id }, b: ['row:side:' + s.id], v: 0 }); W.street.had[s.id] = W.now; W.street.side = W.now; W.street.seen = W.now; use(W, 'street.side'); const can = W.money.pocket + W.money.dirty + (metres(D, at, D.roles.office) < 60 ? W.money.tin + W.money.night : 0);
  const opts = r.e.map((c, i) => ({ id: c.n ?? s.ends[i].choice, a: { i }, f: c.f })).filter((o) => S.cost(r.e[o.a.i].do) <= can && !(W.on && forDebt(W, D, r.e[o.a.i]) === false)); put(W, { kind: 'side', who: p, at, a: { s: s.id, who: [p], e }, opts }); return true;
}
// the post: at the counter, once a day, whatever has become true
function letter(W, D, x) {
  const d = dayOf(W.now); if (W.street.letter === d || x < 500 || x > 1140) return; const l = D.street.letters.find((q) => !W.street.had[q.id] && d >= q.d[0] && d <= q.d[1] && S.fits(W, D, q.if) && (!q.away || !W.me.segs.some((s) => s.at === D.roles.office && s.b > W.now - 20 * 60 && s.b < W.now - 60))); if (!l) return;
  W.street.letter = d; W.street.had[l.id] = W.now; note(W, { r: 'street.letter', k: 'letter', who: null, to: D.roles.me, at: D.roles.office, n: { letter: l.id, about: l.t }, b: ['row:letter:' + l.id, ...S.why(W, l)], v: 1 }); use(W, 'street.post');
}
// a grave deed whose doer was seen by a face and by no name: the police give the paper a likeness, and whoever knows the man may see him in it
function appeal(W, D, p) { const r = W.law.reports.find((q) => !q.named && q.sev >= D.n.appeal_from && W.now - q.m < 4 * DAY && !W.street.had['f|' + q.d] && W.log[W.index[q.e]]?.n.face && !(W.face && W.deeds[q.d].settled) && !W.law.charges.some((c) => c.d === q.d)); if (!r || !alive(W, p)) return null; const o = W.log[W.index[r.e]].to; if (!M.has(W, o, r.d) || !alive(W, o)) return null; W.street.had['f|' + r.d] = W.now; const e = note(W, { r: 'law.appeal', k: 'appeal', who: o, to: p, at: null, n: { deed: r.d, phone: true }, knows: [r.d], b: [r.e], v: 1 }); M.learn(W, D, p, { d: r.d, how: 'told', from: o, at: null, sure: 0.6, who: 3, e }); use(W, 'law.appeal'); return { d: r.d, e }; }
function likeness(W, D, d, e, p) { const x = W.deeds[d], me = D.roles.me; for (const q of D.ids.filter((q) => q !== p && q !== x.by && alive(W, q) && !where(W, D, q).kept && !x.men.includes(q) && chance(W, `appeal|${d}|${q}`) < D.n.appeal_seen)) { const knows = x.by === me ? W.knows[q] : (D.tie[q]?.[x.by] ?? 0) >= 0.3, him = knows && chance(W, `like|${d}|${q}`) < D.n.left_known['a glove']; M.learn(W, D, q, { d, how: 'read', from: p, at: null, sure: 0.5, who: him ? 4 : 1, hop: 1, e }); if (him) use(W, 'law.likeness'); } }
// whoever he has had driven off with everything is gone from then on (in the new town)
const goes = (W, D, a) => { if (!alive(W, a.p)) return; keep(W, D, a.p, D.n.gone_to, 90 * DAY, 'gone from the Hook'); use(W, 'street.goes'); };
export const RUN = {
  'street.goes': goes,
  'street.look': (W, D) => {
    plan(W, W.now + 20, 'street.look', { key: 'look' }); const w = W.me.where, x = minOf(W.now), d = dayOf(W.now); if (W.street.today[0] !== d) W.street.today = [d, 0]; if (!w.at || W.ask || w.act === 'asleep' || Me.held(W) || D.place[w.at].off) return; if (w.at === D.roles.office) letter(W, D, x); const m = W.mustBe(W); if (m && m.at - W.now < 45 && m.place !== w.at) return; const q = quiet(W); if (q < 1.2) return; /* some of what people want of him is kept for the later weeks, unless he has been alone for long */ const many = q < D.n.quiet_hours * 0.7 && D.side.filter((s) => W.now - W.street.had[s.id] < 7 * DAY).length >= D.n.sides_week; if (!many && side(W, D, w.at, x, q)) return; if (W.street.today[1] < 3) happening(W, D, w.at, x, q);
  },
  // small standing orders, either way, once a week before the count
  'street.weekly': (W, D) => { plan(W, W.now + 7 * DAY, 'street.weekly', { key: 'weekly' }); for (const s of W.street.weekly) { if (s.done) continue; const ok = (!s.who || alive(W, s.who)) && move(W, { r: 'street.weekly', k: 'weekly', who: s.who, to: D.roles.me, at: null, n: { pence: Math.abs(s.pence), what: s.what, out: s.pence < 0 || undefined }, b: [s.e], v: 1 }, s.pence > 0 ? [['town', 'tin', s.pence]] : [['tin', 'town', -s.pence]]); if (!ok) { s.done = true; const e = note(W, { r: 'street.weekly', k: 'weekly.stops', who: D.roles.me, to: s.who, n: { what: s.what }, b: [s.e], v: 1 }); like(W, s.who, -0.1, e); } use(W, 'street.weekly'); } },
  // the evening paper prints what its reporter knows, names nobody who is not charged, and half the street reads it
  'street.paper': (W, D, a) => {
    // she rings the station for its list before she sits down to write
    for (const r of W.law.reports) { const o = W.log[W.index[r.e]]?.to; if (r.m > W.street.paper - DAY && r.sev >= 0.25 && o && alive(W, o) && alive(W, D.roles.reporter) && M.has(W, o, r.d) && !M.has(W, D.roles.reporter, r.d)) M.learn(W, D, D.roles.reporter, { d: r.d, how: 'told', from: o, at: null, sure: 0.7, who: Math.min(1, M.has(W, o, r.d).who), hop: 1, e: r.e }); }
    const p = D.roles.reporter, me = D.roles.me, h = (W.holds[p] ?? []).filter((k) => k.m > W.street.paper - DAY && W.deeds[k.d].sev >= 0.25 && !W.street.had['p|' + k.d] && W.mayRaise?.(W, D, 'paper', k.d) !== false).sort((x, y) => W.deeds[y.d].sev - W.deeds[x.d].sev || (x.d < y.d ? -1 : 1)).slice(0, 2), named = (d) => W.law.charges.some((c) => c.d === d); W.street.paper = W.now; const face = appeal(W, D, p);
    const e = note(W, { r: 'street.paper', k: 'paper', who: alive(W, p) ? p : null, at: D.roles.paper_shop_at ?? null, n: { issue: a.issue, face: face?.d, deeds: h.length ? h.map((k) => k.d) : undefined, named: h.some((k) => named(k.d)) || undefined, thin: h.length ? undefined : pick(['the tide tables', 'a drain in Copper Row', 'the brass band', 'a prize marrow', 'late boats', 'the price of coal'], a.issue + W.seed) }, knows: h.map((k) => k.d), b: [...h.map((k) => W.deeds[k.d].e), face?.e, 'row:calendar:' + a.issue], v: face ? 2 : 1 }); use(W, 'street.paper'); if (face) likeness(W, D, face.d, e, p); if (!h.length) return;
    for (const k of h) { W.street.had['p|' + k.d] = W.now; const l = D.ids.filter((q) => q !== p && alive(W, q) && !where(W, D, q).kept && D.people[q].temper.law >= 0.3 && !M.has(W, q, k.d)).sort((x, y) => chance(W, `reads|${k.d}|${x}`) - chance(W, `reads|${k.d}|${y}`)).slice(0, 9); for (const q of l) M.learn(W, D, q, { d: k.d, how: 'read', from: p, at: null, sure: 0.45, who: named(k.d) ? 4 : 0, hop: 1, e }); if (!M.has(W, me, k.d)) M.learn(W, D, me, { d: k.d, how: 'read', from: p, at: null, sure: 0.5, who: named(k.d) ? 4 : 0, hop: 1, e }); use(W, 'street.readers'); }
  },
};
export const WIRE = { hoursQuiet: (W) => quiet(W), standing: (W, s) => { W.street.weekly.push(s); use(W, 'street.standing'); } };
export const ANSWER = {
  street: (W, D, ask, o, b) => { const c = D.street.kinds[D.street.choices[o.id]]; S.carry(W, D, { r: 'street.choice', k: 'street', id: ask.a.h, row: c, n: { h: ask.a.h, did: o.id }, who: ask.a.who, at: ask.at, b: [ask.a.e, b], mins: c.f.mins ?? 2 }); use(W, 'street.' + D.street.choices[o.id]); },
  side: (W, D, ask, o, b) => { const s = ask.a.s, c = D.street.side[s].e[o.a.i], e = S.carry(W, D, { r: 'street.sideends', k: 'side', id: s, row: c, n: { s, did: o.a.i }, who: ask.a.who, at: ask.at, b: [ask.a.e, b], mins: c.mins ?? 6 }); for (const f of D.side.find((q) => q.id === s).ends[o.a.i].sets ?? []) S.setFlag(W, f, true, e); if (W.on && D.forms.goes[s]?.includes(o.a.i) && ask.a.who?.[0]) plan(W, (dayOf(W.now) + 1) * DAY + 300, 'street.goes', { key: s, p: ask.a.who[0], e }); },
};
// a standing order that has come to its end, though nobody has failed to pay
export const stops = (W, s) => { s.done = true; };
