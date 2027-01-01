// Somebody worth being honest for. Four people could stand by him at the end, and whether one does is read off five things: he has
// called on them three times; they hold one true thing out of his own mouth that could cost him; no lie of his stands between them that
// they have found out; their door was not shut at the last; and they do not know of a death by his hand. To confide is a risk: whoever
// talks may pass it on, and whoever minds the law is not the same afterwards.
// Owns: friend.
import { DAY } from './time.js';
import { note, use, plan, put } from './record.js';
import { where, alive, forGood, asleep, send, free } from './people.js';
import { like, refuse, refuses } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as Life from './life.js';
export const start = (W) => { W.friend = { told: {}, seen: {}, asked: {}, at: null, sunday: {} }; };
// The last Sunday, when the books are closed. The story has nothing more to say; but whoever likes him looks in, one after another,
// first the one who stood by him, and asks for nothing. He can sit down with them, or have a fare waiting. To some nobody comes.
export const first = (W, D) => plan(W, (D.cal.length - 1) * DAY + 625, 'friends.sunday', { key: 'sunday', i: 0, n: 0 });
const moved = (W, p, s) => (W.close[p] ?? []).filter((q) => q[1] * s > 0 && q[2]).sort((a, b) => (b[1] - a[1]) * s || b[0] - a[0])[0];
const guests = (W, D) => D.ids.filter((p) => p !== D.roles.me && alive(W, p) && !where(W, D, p).kept && !refuses(W, p) && !W.friend.sunday[p] && W.regard[p] >= D.n.looks_in && moved(W, p, 1)).map((p) => [D.roles.close.includes(p) && !stands(W, D, p).why ? 1 : 0, W.regard[p], p]).sort((a, b) => b[0] - a[0] || b[1] - a[1] || (a[2] < b[2] ? -1 : 1)).map((q) => q[2]);
// in the third round two come, not four: whoever stood by him, and then the one for whom he did most, who says so
const debt = (W, p) => Object.entries(W.book?.acts ?? {}).filter(([, a]) => a.p === p && a.by >= 0.05).sort((a, b) => b[1].by - a[1].by || b[1].m - a[1].m)[0] ?? null;
const comers = (W, D, i) => { const l = guests(W, D); if (!W.weeks) return i > 3 ? null : l; if (i > 1) return null; const x = l.map((p) => [debt(W, p)?.[1].by ?? 0, p]).filter((q) => q[0]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1)).map((q) => q[1]); return i ? x : D.roles.close.includes(l[0]) ? l : [...x, ...l.filter((p) => !x.includes(p))]; };
const his = (W, D) => Object.values(W.deeds).filter((x) => x.by === D.roles.me);
// what lies on his mind that this one does not know: the heaviest first
// whoever gave it to him, or came along, has nothing to ask
const inOn = (W, p, x) => (x.men ?? []).includes(p) || (W.log[W.index[x.e]]?.b ?? []).some((b) => { const c = W.log[W.index[b]]; return c && ['card', 'sends'].includes(c.k) && (c.to === p || c.who === p); });
const onMind = (W, D, p) => his(W, D).filter((x) => x.sev >= 0.15 && !(W.on && inOn(W, p, x)) && W.now - x.m < 25 * DAY && x.on !== p && M.has(W, p, x.id)?.who !== 4 && !(W.friend.told[p] ?? []).includes(x.id)).sort((a, b) => b.sev - a.sev || b.m - a.m)[0] ?? null;
const lied = (W, D, p) => (W.holds[p] ?? []).find((h) => { const x = W.deeds[h.d]; return h.lied && h.who === 4 && h.sure >= 0.5 && x.by === D.roles.me && !x.settled && W.now - h.m < 14 * DAY; }) ?? null;
const killed = (W, D, p) => (W.holds[p] ?? []).find((h) => { const x = W.deeds[h.d]; return h.who === 4 && h.sure >= 0.75 && x.by === D.roles.me && x.sev >= 1; }) ?? null;
// the five things, for one of the four; the first that fails is why he is not there
export function stands(W, D, p) { const s = W.friend.seen[p] ?? 0, t = (W.friend.told[p] ?? []).length, why = forGood(W, p) ? 'dead' : where(W, D, p).kept ? 'away' : killed(W, D, p) ? 'killing' : lied(W, D, p) ? 'lie' : refuses(W, p) ? 'door' : s < D.n.close_calls ? 'seldom' : !t ? 'untold' : null; return { p, seen: s, told: t, why, d: (killed(W, D, p) ?? lied(W, D, p))?.d }; }
export const close = (W, D) => { const l = D.roles.close.map((p) => stands(W, D, p)); W.friend.at = l.filter((q) => !q.why).sort((a, b) => (W.regard[b.p] ?? 0) - (W.regard[a.p] ?? 0) || (a.p < b.p ? -1 : 1))[0]?.p ?? null; return l; };
export const WIRE = {
  // he has sat with one of them; when there is something on his mind, it lies on his tongue
  calledOn: (W, D, p, e) => { if (!D.roles.close.includes(p)) return; W.friend.seen[p] = (W.friend.seen[p] ?? 0) + 1; use(W, 'friends.seen'); if (W.regard[p] < 0.25 || W.friend.asked[p] > W.now - 9 * DAY || !(onMind(W, D, p)?.sev >= ((W.friend.told[p] ?? []).length >= 2 ? 0.6 : 0))) return; plan(W, W.now + 1, 'friends.tongue', { key: p, p, e }); },
  confided: (W, D, p, d) => { if (D.roles.close.includes(p)) (W.friend.told[p] ??= []).push(d); },
};
export const RUN = {
  'friends.sunday': (W, D, a) => { const at = W.me.where.at, me = D.roles.me, l = W.weeks ? comers(W, D, a.i) ?? [] : guests(W, D), again = () => plan(W, W.now + 25, 'friends.sunday', { ...a, key: 'sunday', n: a.n + 1 });
    if (!l.length) { if (Object.keys(W.friend.sunday).length) return; if (W.now % DAY < 1140) return again(); const low = [D.roles.close, D.ids].map((l) => l.map((q) => [moved(W, q, -1), q]).filter((q) => q[0]).sort((x, y) => x[0][1] - y[0][1])[0]).find(Boolean); if (!low) return; if (!at) return again(); note(W, { r: 'friends.nobody', k: 'nobody.looks.in', who: me, at, c: ['p:' + low[1]], b: [low[0][2]], v: 1 }); use(W, 'friends.nobody'); return; }
    if (a.i > 3) return; if (!at || W.ask || D.place[at].off || Me.held(W) || Me.BUSY.test(W.me.where.act ?? '')) return again();
    // the first of them who can be there before he drives on
    let arr = null; const p = l.find((q) => !asleep(W, D, q) && (arr = where(W, D, q).at === at ? W.now : free(W, q) ? send(W, D, q, at, W.now + 2, 50, 'looks in on him', 30) : null) != null); if (!p) return again(); plan(W, arr, 'friends.looksin', { ...a, key: p, p, at }); },
  'friends.looksin': (W, D, a) => { const p = a.p, me = D.roles.me, b = [moved(W, p, 1)?.[2]]; if (where(W, D, p).at !== a.at) { plan(W, W.now + 25, 'friends.sunday', { key: 'sunday', i: a.i, n: a.n + 1 }); return; }
    if (W.me.where.at !== a.at || W.ask || Me.held(W) || Me.BUSY.test(W.me.where.act ?? '')) { note(W, { r: 'friends.sunday', k: 'finds.him.out', who: p, at: a.at, n: { of: me }, b, v: 0 }); plan(W, W.now + 25, 'friends.sunday', { key: 'sunday', i: a.i, n: a.n + 1 }); return; }
    W.friend.sunday[p] = W.now; plan(W, W.now + 150, 'friends.sunday', { key: 'sunday', i: a.i + 1, n: 0 });
    const e = note(W, { r: 'friends.sunday', k: 'looks.in', who: p, to: me, at: a.at, n: { act: W.weeks ? debt(W, p)?.[0] : undefined, stands: (W.near?.p ? p === W.near.p && !W.near.lost : D.roles.close.includes(p) && !stands(W, D, p).why) ? true : undefined, nth: a.i }, b, v: 2 }); use(W, 'friends.sunday'); Me.cut(W);
    put(W, { kind: 'sunday', who: p, at: a.at, a: { p, e, nth: a.i, ...(W.weeks ? { act: debt(W, p)?.[0], by: ![D.roles.office, D.roles.flat].includes(a.at) || undefined } : {}) }, opts: [{ id: 'sits down with', f: { warm: 0.3, tag: 'kind' } }, { id: 'has a fare waiting', f: { gain: 400, tag: 'plain' } }] }); },
  'friends.tongue': (W, D, a) => { const p = a.p, x = onMind(W, D, p), t = D.people[p].temper; if (!x || W.ask || !W.me.where.at || Me.held(W) || where(W, D, p).at !== W.me.where.at || asleep(W, D, p)) return;
    // not a third time in a week, and nobody asks about what another has asked him about this fortnight
    if (W.on?.includes('repeats')) { const l = (W.friend.lately ?? []).filter((z) => W.now - z.m < 14 * DAY); if (l.some((z) => z.d === x.id) || l.filter((z) => W.now - z.m < 7 * DAY).length >= 2) { use(W, 'often.confide'); return; } W.friend.lately = [...l, { m: W.now, d: x.id }]; }
    W.friend.asked[p] = W.now; put(W, { kind: 'confide', who: p, at: W.me.where.at, a: { p, d: x.id, e: a.e }, opts: [{ id: 'tells the truth about it', f: { warm: 0.07, risk: 0.04 + 0.25 * x.sev * Math.max(0, t.law - 0.25) + 0.15 * x.sev * t.mouth, tag: 'open' } }, { id: 'says that it is nothing', f: { tag: 'plain' } }] }); } };
export const ANSWER = {
  sunday: (W, D, ask, o, b) => { const { p, e: e0 } = ask.a, sits = o.id === 'sits down with', e = note(W, { r: 'friends.sits', k: sits ? 'sits.with' : 'fare.waiting', who: D.roles.me, to: p, at: ask.at, n: { nth: ask.a.nth }, b: [e0, b], v: 1 }); like(W, p, sits ? 0.05 : -0.03, e); use(W, 'friends.sits'); if (sits) Me.stay(W, 40, 'sits with somebody'); if (sits && W.weeks) Life.tells(W, D, p, e, ask.at); },
  confide: (W, D, ask, o, b) => {
  const { p, d, e: e0 } = ask.a, me = D.roles.me, x = W.deeds[d], t = D.people[p].temper; if (o.id !== 'tells the truth about it') { note(W, { r: 'friends.keeps', k: 'keeps.it.in', who: me, to: p, at: ask.at, n: { about: x.on ?? undefined }, b: [e0, b], v: 1 }); use(W, 'friends.keeps'); return; }
  const how0 = x.sev * Math.max(0, t.law - 0.2) * 0.35 + (x.sev >= 0.8 ? 0.4 : 0), e = note(W, { r: 'friends.confides', k: 'confides', who: me, to: p, at: ask.at, n: { deed: d, ...(W.weeks ? { own: x.on && x.on !== p && x.on !== me && (D.roles.firm.includes(x.on) || W.hisMan?.(W, D, x.on)) ? x.on : undefined, way: x.sev >= 0.8 && W.regard[p] + 0.08 - how0 < 0.2 ? 'turns' : how0 > 0.08 ? 'less' : 'more' } : {}) }, knows: [d], b: [e0, x.e, b], v: 2 }); M.learn(W, D, p, { d, how: 'told', from: me, at: ask.at, sure: 0.95, who: 4, hop: 1, e }); (W.friend.told[p] ??= []).push(d); use(W, 'friends.confides'); Me.stay(W, 15, 'tells somebody the truth');
  if (t.mouth < 0.7 || W.regard[p] >= 0.55) M.hush(W, p, d, e); else use(W, 'friends.risk'); const shock = x.sev * Math.max(0, t.law - 0.2) * 0.35 + (x.sev >= 0.8 ? 0.4 : 0); like(W, p, 0.08 - shock, e); if (x.sev >= 0.8 && W.regard[p] < 0.2) { refuse(W, p, W.now + 30 * DAY, e); use(W, 'friends.lost'); } } };
