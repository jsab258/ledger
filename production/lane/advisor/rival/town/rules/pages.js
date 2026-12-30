// The Ledger, page by page: what he believes. Nothing stands on a page that no eye, ear or mouth brought him, and where he
// only supposes, the page says so. Reading changes nothing but the count of how often each page had something to say.
// Owns: nothing.
import { DAY, dayOf, minOf, light, isDark, hhmm, NAMES } from './time.js';
import { metres, outdoors } from './map.js';
import { use } from './record.js';
import { where, alive } from './people.js';
import { stands, refuses } from './bonds.js';
import * as M from './memory.js';
import * as T from './things.js';
import { known } from './why.js';
const me = (D) => D.roles.me, mine = (W, D, d) => W.deeds[d]?.by === me(D), seenBy = (W, D, d) => { const x = W.deeds[d], i = W.index[x.e] ?? 0; for (let j = i; j < Math.min(W.log.length, i + 40); j++) if (W.log[j].k === 'eyes' && W.log[j].b.includes(x.e)) return W.log[j].n.saw; return []; };
// the people he has met: how they stood to him when he last saw them, not how they stand now
export const people = (W, D) => Object.keys(W.knows).filter((p) => p !== me(D)).map((p) => { const s = W.shown[p]; return { p, met: W.knows[p].how, called: D.n.called[Math.min(3, W.calls[p] ?? 0)], last: s ? { m: s.m, step: s.step } : null, shut: (W.why ? refuses(W, p) && known(W).some((z) => z.as === 'door' && z.p === p) : refuses(W, p)) || undefined, owes: W.debts.filter((q) => q.open && q.who === p && q.to === me(D)).reduce((a, q) => a + q.pence, 0) || undefined, dead: !alive(W, p) || undefined }; });
// the day book: what he did, and what was done or said to his face
export const daybook = (W, D, d = dayOf(W.now)) => W.log.filter((x) => dayOf(x.m) === d && x.v >= 1 && (x.who === me(D) || x.to === me(D)));
// what is open: hours he gave or was given, and matters that somebody has put to him
export const open = (W, D) => Object.values(W.dues).filter((q) => !q.by && q.at >= W.now && (q.who === me(D) || q.to === me(D) || q.asks)).sort((a, b) => a.at - b.at).slice(0, 12).map((q) => ({ at: q.at, what: q.what, who: q.who === me(D) ? q.to : q.who, place: q.place, word: !!W.me.keeps[q.id] }));
// what he has, what he owes by Friday and who owes him: he always knows, and never to the penny what lies in the tin
export const money = (W, D) => { const me = D.roles.me, rent = Math.round((D.t['econ.rent_pounds'] ?? 45) * 100), days = (4 - (dayOf(W.now) % 7) + 7) % 7, cars = W.firm.cars.reduce((s, c) => s + (c.terms?.left > 0 ? c.terms.week : 0), 0), loan = W.hold.loan?.week ?? 0, sums = (l, k) => { const o = {}; for (const d of l) o[d[k]] = (o[d[k]] ?? 0) + d.pence; return Object.entries(o).filter(([, v]) => v > 0).map(([p, pence]) => ({ p, pence })).sort((a, b) => b.pence - a.pence || (a.p < b.p ? -1 : 1)); }, friday = rent + cars + loan, open = W.debts.filter((d) => d.open && d.what === 'money'); return { pocket: W.money.pocket, tin: Math.round((W.money.tin + W.money.bank) / 1000) * 1000, night: Math.round((W.money.night + W.money.dirty) / 1000) * 1000, rent, cars, loan, days, short: Math.max(0, friday - W.money.tin - W.money.bank - W.money.pocket), owed: sums(open.filter((d) => d.to === me), 'who'), owes: sums(open.filter((d) => d.who === me), 'to') }; };
// his own reading: for each thing he did lately, who saw him, who was heard to speak of it, who looked a beat too long;
// and one guess, marked as a guess
export const reading = (W, D) => Object.values(W.deeds).filter((x) => mine(W, D, x.id) && W.now - x.m < 14 * DAY && x.sev >= 0.15).sort((a, b) => b.sev - a.sev).slice(0, 8).map((x) => { const saw = seenBy(W, D, x.id), said = Object.keys(W.heardTalk).filter((k) => k.startsWith(x.id + '|')).map((k) => k.slice(x.id.length + 1)), looks = Object.keys(W.shown).filter((p) => W.shown[p].d === x.id), sure = [...new Set([...saw, ...said, ...looks])], next = sure.flatMap((p) => Object.entries(D.tie[p] ?? {}).filter(([, s]) => s >= 0.6).map(([q]) => q)).find((q) => q !== me(D) && !sure.includes(q)); return { d: x.id, saw, said, looks, guess: next ?? null }; });
export const holdings = (W) => ({ cars: W.firm.cars.length, fronts: Object.keys(W.hold.fronts), rounds: Object.keys(W.hold.rounds), posts: Object.keys(W.hold.posts).filter((k) => W.hold.posts[k].man), away: W.hold.away.length, loan: !!W.hold.loan, contract: !!W.hold.contract.on, shop: W.trade?.open ? W.trade.k : null });
export const arrangements = (W) => ({ weekly: W.street.weekly.filter((q) => !q.done).map((q) => ({ who: q.who, what: q.what, pence: q.pence })), turned: Object.values(W.rivals.turned).map((q) => q.p), allies: Object.keys(W.rivals.allies), tribute: Object.keys(W.rivals.firms).filter((k) => W.rivals.firms[k].tribute), desk: W.hold.desk?.who ?? W.hold.desk?.p ?? null, bought: Object.keys(W.law.bought ?? {}) });
// what he holds on others, and what it might be good for
export const claims = (W, D) => (W.holds[me(D)] ?? []).filter((h) => W.deeds[h.d] && !mine(W, D, h.d) && h.who >= 3 && W.deeds[h.d].sev >= 0.2 && W.now - W.deeds[h.d].m < 28 * DAY).sort((a, b) => W.deeds[b.d].sev - W.deeds[a.d].sev).slice(0, 8).map((h) => ({ d: h.d, on: W.deeds[h.d].by, from: h.from, how: h.how, sure: h.sure }));
// the paper map: only what he has walked or been told of
export const map = (W, D) => { const l = new Set(); for (const s of W.me.segs) { if (s.at) l.add(s.at); if (s.to) l.add(s.to); } return { been: [...l], cased: Object.keys(W.me.cased), told: [...new Set(Object.values(W.dues).map((q) => q.place).filter((q) => q && !l.has(q)))] }; };
// the way to a place he has never been to is asked for, from somebody who stands there
export const way = (W, D, place) => { const been = W.me.segs.some((s) => s.at === place || s.to === place); if (been) return null; const at = W.me.where.at, p = at && D.ids.find((q) => where(W, D, q).at === at && alive(W, q) && !refuses(W, q)); return { place, from: p ?? 'a board on the quay', metres: Math.round(metres(D, at, place)) }; };
// how he knows the hour: the office clock, the chapel's bell on the hour, a shop's radio, the light
export const hour = (W, D) => { const at = W.me.where.at, x = minOf(W.now); return { by: at === D.roles.office ? 'the office clock' : x % 60 < 6 && x >= 420 && x <= 1320 ? 'the chapel bell' : at && !outdoors(D, at) ? 'a clock on a wall' : isDark(D, W.now) ? 'the lamps' : 'the light', says: `${NAMES[dayOf(W.now) % 7]}, ${hhmm(W.now)}` }; };
// what the light and the ear tell him where he stands
export const cues = (W, D) => { const at = W.me.where.at; if (!at) return null; const l = light(D, W.now, at), eyes = D.ids.filter((p) => p !== me(D) && where(W, D, p).at === at && alive(W, p)).length; return { lit: l >= 0.9 ? 'plain to see' : l >= 0.6 ? 'under a lamp' : l >= 0.2 ? 'a shape' : 'nobody', eyes }; };
// one line of belief under a question: what he thinks it hangs on
export const belief = (W, D, ask) => { if (!ask) return null; const p = ask.who, s = p && W.shown[p]; if (ask.kind === 'scene') return { eyes: ask.a.eyes, k: ask.a.eyes ? 'eyes' : 'nobody about' }; if (s) return { k: 'showed', step: s.step, p }; if (p && W.knows[p]) return { k: 'thinks', stands: stands(W, p) === 'against him' ? 'no friend' : 'nothing against him', p }; return null; };
// who would not, who asks more, who has been to the police: and, as far as somebody has told him, who saw it and who told
export const whys = (W) => known(W).slice(0, 8);
const PAGES = { people, daybook, open, money, reading, holdings, arrangements, claims, map, hour, cues };
export const page = (W, D, name) => { const r = PAGES[name](W, D), full = Array.isArray(r) ? r.length : r && Object.values(r).some((v) => (Array.isArray(v) ? v.length : v)); if (full) use(W, 'pages.' + name); return r; };
export const all = (W, D) => { const o = {}; for (const k in PAGES) o[k] = page(W, D, k); return o; };
export const told = (W, D) => { const r = whys(W, D); if (r.length) use(W, 'pages.whys'); return r; };
export const under = (W, D, ask) => { const r = belief(W, D, ask); if (r) use(W, 'pages.belief'); return r; };
export const asks = (W, D, place) => { const r = way(W, D, place); if (r) use(W, 'pages.way'); return r; };
export { T, M };
