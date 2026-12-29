// The town's calendar: what each date does to the day. Market, match, Sunday, and the dated ones: a sale, a march that takes
// the constables with it, a bonfire, two minutes at eleven, a wash-house that runs its last wash.
// Owns: today.
import { DAY, dayOf, minOf, pick } from './time.js';
import { outdoors } from './map.js';
import { note, use, chance, plan, put } from './record.js';
import { where, alive, send, asleep } from './people.js';
import * as P from './people.js';
import { spend } from './purse.js';
import { like, kin } from './bonds.js';
import * as Me from './me.js';
import * as T from './things.js';
import { tells } from './life.js';
export const start = (W) => { W.today = { day: -1, demand: 1, tobacco: [1, 0], tills: [1, 0], loud: null, crowd: [], ended: [], quietday: null }; };
export const first = (W) => { plan(W, W.now + 2, 'days.dawn', { key: 'dawn', first: true }); };
const rows = (D, d) => { const c = D.cal[Math.min(48, d)]; return [...c.events, ...c.recurring, ...(d % 7 === 5 ? ['match'] : [])].filter((k) => D.world.days[k]).map((k) => [k, D.world.days[k]]); };
export const RUN = {
  'days.dawn': (W, D, a) => {
    const d = dayOf(W.now), t = W.today; plan(W, (d + 1) * DAY + 360, 'days.dawn', { key: 'dawn' }); P.daily(W, D); t.day = d; t.demand = 1; t.loud = null; t.crowd = d % 7 === 5 ? [[855, 900, 1.6], [1000, 1060, 1.8]] : []; if (t.tills[1] < W.now) t.tills = [1, 0]; if (t.tobacco[1] < W.now) t.tobacco = [1, 0]; void a;
    for (const [k, r] of rows(D, d)) { if (r.ends && W.street2?.shut[r.ends]) continue; const e = note(W, { r: 'days.day', k: 'day', who: null, n: { what: k }, b: ['row:calendar:' + k], v: r.small ? 0 : 1 }); use(W, 'days.' + (r.small ? 'week' : 'date')); if (r.demand) t.demand *= r.demand; if (r.tobacco) t.tobacco = [r.tobacco, W.now + r.for * DAY]; if (r.tills) t.tills = [r.tills, W.now + r.for * DAY]; if (r.loud) t.loud = r.loud; if (r.crowd) t.crowd.push(r.crowd);
      if (r.gather) { const [at, m, mins, who] = r.gather, p0 = D.roles[who], l = [p0, ...kin(D, p0, 0.3), ...D.ids.filter((p) => D.people[p].temper.mouth >= 0.55 && !D.people[p].works?.includes('night'))]; plan(W, d * DAY + m - 90, 'days.gather', { key: k, k, at, m: d * DAY + m, mins, l: [...new Set(l)].slice(0, 9), e }); }
      if (r.police_away) plan(W, d * DAY + r.police_away[0] - 60, 'days.away', { key: k, k, from: d * DAY + r.police_away[0], mins: r.police_away[1] - r.police_away[0], e }); if (r.silence) plan(W, d * DAY + r.silence, 'days.silence', { key: k, e }); if (r.sparks) plan(W, d * DAY + 1240, 'days.sparks', { key: k, e, p: r.sparks }); if (r.ends) plan(W, d * DAY + 1380, 'days.ends', { key: k, at: r.ends, e }); if (r.chain) { const h = W.hold?.posts?.[r.chain]; if (h?.man) W.lostPost?.(W, D, r.chain, e); use(W, 'days.chain'); } if (r.coat && !W.me.coats.includes('dark')) t.sale = { until: W.now + 11 * 60, pence: r.coat, e }; }
  },
  'days.gather': (W, D, a) => { let n = 0; for (const p of a.l) if (p !== D.roles.me && alive(W, p) && send(W, D, p, a.at, a.m, a.mins, 'at the gathering', 20) != null) n++; if (n) use(W, 'days.gather'); },
  'days.away': (W, D, a) => { let n = 0; for (const o of D.roles.officers.filter((p) => p !== D.roles.detective)) if (alive(W, o) && send(W, D, o, D.roles.old_ring, a.from, a.mins, 'with the march', 30) != null) n++; if (n) { note(W, { r: 'days.away', k: 'no.constable', who: null, n: { until: a.from + a.mins, count: n }, c: D.roles.officers.map((o) => 'p:' + o), b: [a.e], v: 1 }); use(W, 'days.away'); W.tellHim?.(W, D, W.log.at(-1).id, D.roles.dispatcher); } },
  // the second chair by the stove: he said that he would come on Mondays
  'days.chair': (W, D, a) => { const p = a.p, me = D.roles.me; if (where(W, D, p).at !== W.me.where.at || asleep(W, D, p)) { Me.stay(W, 5, 'looks in'); return; } Me.mark(W, 'chair'); const e = note(W, { r: 'days.chair', k: 'chair', who: me, to: p, at: W.me.where.at, b: [a.b, W.flags[D.world.chair.flag]?.e], v: 2 }); like(W, p, 0.04, e); use(W, 'days.chair'); Me.stay(W, 35, 'by the stove'); tells(W, D, p, e, W.me.where.at); },
  'days.silence': (W, D, a) => { const w = W.me.where; if (!w.at || W.ask || Me.held(W) || w.act === 'asleep' || D.place[w.at].off) return; put(W, { kind: 'silence', at: w.at, a: { e: a.e }, opts: [{ id: 'stands still', f: { mins: 2, warm: 0.02, tag: 'kind' } }, { id: 'walks on', f: { warm: -0.03, tag: 'cold' } }] }); },
  'days.sparks': (W, D, a) => { if (chance(W, 'sparks') > a.p) return; const l = D.world.sparks_at.filter((q) => D.place[q] && !W.broken[q]); const at = pick(l, `${W.seed}|where`); if (at) W.burning?.(W, D, at, a.e, null, 'plain'); use(W, 'days.sparks'); },
  'days.ends': (W, D, a) => { if (W.street2?.shut[a.at]) return; T.breakIt(W, a.at, 'shut for good', 60); W.today.ended.push(a.at); const e = note(W, { r: 'days.ends', k: 'shuts.for.good', who: alive(W, D.place[a.at].owner) ? D.place[a.at].owner : null, at: alive(W, D.place[a.at].owner) ? where(W, D, D.place[a.at].owner).at : a.at, n: { place: a.at }, b: [a.e], v: 1 }); use(W, 'days.ends'); W.shopEnds?.(W, D, a.at, e); },
};
export const OFFERS = [(W, D) => { const s = W.today.sale; if (!s || s.until < W.now || minOf(W.now) < 600 || W.money.pocket < s.pence || W.nextWord(W) - W.now < 40) return []; return [{ id: 'the jumble sale', do: 'days.sale', a: {}, f: { mins: 25, gain: -s.pence, risk: -0.06, warm: 0.02, tag: 'sly' } }]; },
  (W, D) => { const c = D.world.chair, p = D.roles[c.who]; if (dayOf(W.now) % 7 !== 0 || !W.flags[c.flag]?.v || W.now - (W.me.did.chair ?? -1e9) < 3 * DAY || minOf(W.now) < 570 || minOf(W.now) > 1020 || W.nextWord(W) - W.now < 70 || !alive(W, p)) return []; const w = where(W, D, p, W.now + 12); if (!w.at || w.kept || D.place[w.at].owner !== p) return []; return [{ id: 'the second chair', do: 'days.sits', a: { p, at: w.at }, f: { mins: 40, warm: 0.07, know: 1.2, risk: -0.03, tag: 'kind', friend: true } }]; }];
export const DO = { 'days.sits': (W, D, a, b) => Me.steps(W, [{ go: a.at }, { run: 'days.chair', a: { p: a.p, b } }]), 'days.sale': (W, D, a, b) => Me.steps(W, [{ go: D.world.sale_at }, { run: 'days.buys', a: { b } }]) };
RUN['days.buys'] = (W, D, a) => { const s = W.today.sale; if (!s) return; const e = spend(W, { r: 'days.sale', k: 'buys', who: D.roles.me, to: null, at: W.me.where.at, n: { what: 'an old dark coat', pence: s.pence }, b: [s.e, a.b], v: 1 }, s.pence, 'town'); if (!e) return; Me.wear(W, 'dark'); Me.wear(W, W.me.coats[0]); W.today.sale = null; use(W, 'days.sale'); Me.stay(W, 15, 'at the jumble sale'); };
export const ANSWER = { silence: (W, D, ask, o, b) => { const at = ask.at, l = D.ids.filter((p) => where(W, D, p).at === at && alive(W, p) && !asleep(W, D, p)).slice(0, 8), still = o.id === 'stands still', e = note(W, { r: 'days.silence', k: still ? 'stands.still' : 'walks.through', who: D.roles.me, at, n: { with: l.length || undefined }, b: [ask.a.e, b], v: 1 }); use(W, 'days.silence'); for (const p of l) like(W, p, still ? 0.02 : -0.05, e); if (still) Me.stay(W, 2, 'stands still'); } };
export { outdoors };
