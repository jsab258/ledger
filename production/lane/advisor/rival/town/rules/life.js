// The plain things of a day: eating, sleeping, calling on people, the count at the counter, buying, waiting. They cost hours
// and pennies, and most of what he learns he learns while doing them.
// Owns: nothing of its own; it asks the owners.
import { DAY, dayOf, minOf, wday, clamp, hhmm } from './time.js';
import { isOpen, minutes, metres } from './map.js';
import { note, use, chance } from './record.js';
import { where, at, alive, asleep, level, hold } from './people.js';
import { move, spend, onHim, MINE } from './purse.js';
import { like, meet, refuses, stands, kin } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as B from './body.js';
const slack = (W) => W.nextWord(W) - W.now;
export const OFFERS = [
  // sleep: at the flat, or on the office floor when the flat is gone
  (W, D) => { const x = minOf(W.now), late = x >= 21 * 60 || x < 6 * 60, tired = W.now - W.me.woke > 19 * 60; if (!late && !tired) return []; if (W.nextWord(W) - W.now < 150 && !(W.now - W.me.woke > 24 * 60)) return []; const wake = late && x >= 12 * 60 ? (dayOf(W.now) + 1) * DAY + 450 : x < 6 * 60 ? dayOf(W.now) * DAY + Math.max(450, x + 330) : W.now + 360; return [{ id: 'sleep', do: 'life.sleep', a: { until: Math.min(Math.max(wake, W.now + 300), Math.max(W.now + 90, W.nextWord(W) - 40)) }, f: { mins: wake - W.now, tag: 'sleep', tired: (W.now - W.me.woke) / 60 } }]; },
  (W, D) => { if (W.now - W.me.ate < 300 || slack(W) < 45) return []; const o = [D.roles.caff, D.roles.chips, D.roles.stall].filter((p) => isOpen(D, p, W.now + minutes(D, W.me.where.at, p, 'car')) && !(D.place[p].owner && refuses(W, D.place[p].owner))); return o.length ? [{ id: 'eat', do: 'life.eat', a: { at: o[0] }, f: { mins: 35, gain: -250, tag: 'eat', hungry: (W.now - W.me.ate) / 60 } }] : []; },
  // the count: only where the book is and while the bookkeeper is at it
  (W, D) => { const bk = where(W, D, D.roles.bookkeeper), d = dayOf(W.now); if (W.me.counted === d || bk.at !== D.roles.office || minOf(W.now) < 15 * 60 || slack(W) < 25) return []; return [{ id: 'the count', do: 'life.count', a: {}, f: { mins: 20, tag: 'count' } }]; },
  // calling on somebody: a friend, a debtor, or whoever he has heard holds something
  (W, D) => { if (slack(W) < 60) return []; const x = minOf(W.now); if (x < 9 * 60 || x > 21 * 60 + 30) return []; const list = D.ids.filter((p) => alive(W, p) && !D.roles.officers.includes(p) && D.people[p].kind !== 'rival_man' && !(W.me.did['call|' + p] > W.now - 3 * DAY)).map((p) => { const w = where(W, D, p, W.now + 15); if (!w.at || w.kept || D.place[w.at].off || asleep(W, D, p)) return null; const s = (D.roles.friends.includes(p) ? 0.5 : 0) + (W.knows[p] ? 0.25 : 0) + (level(D, p) === 1 ? 0.2 : 0) + W.regard[p] * 0.3 - metres(D, W.me.where.at, w.at) / 900 + chance(W, `call|${p}|${dayOf(W.now)}`) * 0.5 + (M.about(W, D, p, D.roles.me, 4).length ? 0.35 : 0); return { p, at: w.at, s }; }).filter(Boolean).sort((a, b) => b.s - a.s || (a.p < b.p ? -1 : 1)).slice(0, 3); return list.map((l) => ({ id: 'call on ' + l.p, do: 'life.call', a: { who: l.p }, f: { mins: 35, warm: 0.05, know: 1, tag: 'call', friend: D.roles.friends.includes(l.p) } })); },
  (W, D) => [{ id: 'wait', do: 'life.wait', a: { mins: clamp(slack(W) - 5, 10, 60) }, f: { mins: 60, tag: 'wait' } }],
];
export const DO = {
  'life.sleep': (W, D, a, b) => { Me.steps(W, [{ go: W.me.bed }, { run: 'life.bed', a: { until: a.until, b } }]); },
  'life.eat': (W, D, a, b) => Me.steps(W, [{ go: a.at }, { run: 'life.meal', a: { b } }]),
  'life.count': (W, D, a, b) => Me.steps(W, [{ go: D.roles.office }, { run: 'life.counted', a: { b } }]),
  'life.call': (W, D, a, b) => { const w = where(W, D, a.who, W.now + 15); if (!w.at) { Me.stay(W, 10, 'waits'); return; } Me.steps(W, [{ go: w.at }, { run: 'life.called', a: { who: a.who, b, at: w.at } }]); },
  'life.wait': (W, D, a) => { Me.stay(W, a.mins, 'about the street'); use(W, 'life.wait'); },
};
export const RUN = {
  'life.bed': (W, D, a) => { const word = W.nextWord(W) - W.now, m = Math.max(60, Math.min(a.until, W.nextWord(W) - 15) - W.now); if (word < 80) { use(W, 'life.staysup'); Me.stay(W, Math.max(5, Math.round(word) - 10), 'sits up for it'); return; } note(W, { r: 'life.sleep', k: 'sleeps', who: D.roles.me, at: W.me.where.at, n: { until: W.now + m }, b: [a.b], v: 0 }); Me.stay(W, m, 'asleep'); Me.steps(W, [{ run: 'life.wake', a: {} }]); },
  'life.wake': (W, D) => { Me.set(W, 'woke', W.now); Me.set(W, 'slept', W.now); use(W, 'life.sleep'); },
  'life.meal': (W, D) => { const p = W.me.where.at, keeper = D.place[p].owner, b = [`row:number:meal`]; if (!isOpen(D, p, W.now)) { Me.stay(W, 5, 'finds it shut'); Me.set(W, 'ate', W.now - 180); return; } if (W.money.pocket < D.n.meal && W.money.tin >= 2000 && !W.me.tin1) { Me.set(W, 'tin1', true); Me.steps(W, [{ go: D.roles.office }, { run: 'life.draw', a: { b: b[0] } }, { go: p }, { run: 'life.meal' }]); return; } Me.set(W, 'tin1', undefined); const e = spend(W, { r: 'life.eat', k: 'eats', who: D.roles.me, to: keeper, at: p, n: { pence: D.n.meal }, b, v: 0 }, D.n.meal, keeper ? 'p:' + keeper : 'town'); Me.set(W, 'ate', W.now); if (!e) { note(W, { r: 'life.eat', k: 'hungry', who: D.roles.me, at: p, b, v: 1 }); Me.stay(W, 5, 'cannot pay for a meal'); return; } if (keeper && where(W, D, keeper).at === p) { if (meet(W, keeper, 'served him')) use(W, 'life.met'); like(W, keeper, 0.01, e); } Me.stay(W, 30, 'eats'); use(W, 'life.eat'); },
  // the count: what the wheel brought goes into the tin; what no fare explains is another matter
  'life.draw': (W, D, a) => { if (W.me.where.at !== D.roles.office || W.money.tin < 2000) return; move(W, { r: 'life.draw', k: 'draws', who: D.roles.me, at: D.roles.office, n: { pence: 2000 }, b: [a.b], v: 0 }, [['tin', 'pocket', 2000]]); use(W, 'life.draw'); Me.stay(W, 3, 'at the tin'); },
  'life.counted': (W, D, a) => { const bk = D.roles.bookkeeper, d = dayOf(W.now); if (where(W, D, bk).at !== D.roles.office) { Me.stay(W, 10, 'finds the counter shut'); return; } const keep = D.n.pocket_float, up = Math.max(0, W.money.pocket - keep), e = move(W, { r: 'life.count', k: 'count', who: D.roles.me, to: bk, at: D.roles.office, n: { pence: up, tin: W.money.tin + up, dirty: W.money.dirty || undefined }, b: [a.b], v: 1 }, [['pocket', 'tin', up]]); Me.set(W, 'counted', d); like(W, bk, 0.01, e); if (W.money.pocket < 500 && W.money.tin > 3000) move(W, { r: 'life.count', k: 'draws', who: D.roles.me, to: bk, at: D.roles.office, n: { pence: 1000 }, b: [e], v: 0 }, [['tin', 'pocket', 1000]]); Me.stay(W, 15, 'the count'); use(W, 'life.count'); W.counted?.(W, D, e); },
  'life.called': (W, D, a) => { const me = D.roles.me, p = a.who, w = where(W, D, p); if (w.at !== W.me.where.at) { note(W, { r: 'life.call', k: 'misses', who: me, to: p, at: W.me.where.at, b: [a.b], v: 0 }); Me.stay(W, 5, 'looks in'); Me.mark(W, 'call|' + p, W.now - 2 * DAY); return; } hold(W, D, p, W.now + 20, 'talks with him'); Me.mark(W, 'call|' + p); Me.mark(W, 'calls', (W.me.did.calls ?? 0) + 1);
    if (refuses(W, p)) { note(W, { r: 'bonds.refuse', k: 'door.shut', who: p, to: me, at: w.at, b: [a.b, W.shut[p].why], v: 1 }); Me.stay(W, 3, 'at a shut door'); return; } const first = meet(W, p, 'spoken to face to face'), warm = 0.05 * (stands(W, p) === 'against him' ? 0.3 : 1), e = note(W, { r: 'life.call', k: 'calls', who: me, to: p, at: w.at, n: { first: first || undefined, stands: stands(W, p) }, b: [a.b], v: 1 }); like(W, p, warm, e); Me.stay(W, 20, 'talks'); use(W, 'life.call'); if (D.roles.friends.includes(p)) use(W, 'life.friend');
    // what they hold about him, if they like him; else the town's news
    tells(W, D, p, e, w.at); W.afterCall?.(W, D, p, e); },
};
// one thing a person holds, told to him: about himself if they like him, else the town's news
export function tells(W, D, p, e, at0) { const me = D.roles.me, hs = (W.holds[p] ?? []).filter((h) => W.now - W.deeds[h.d].m < 8 * DAY && h.how !== 'did' && !h.hush), mine = hs.filter((h) => W.deeds[h.d].by === me && h.who >= 3 && W.deeds[h.d].sev >= 0.3 && W.deeds[h.d].on !== p && !Object.keys(W.heardTalk).some((k) => k.startsWith(h.d + '|'))), other = hs.filter((h) => W.deeds[h.d].by !== me && !M.has(W, me, h.d)), pickd = (W.regard[p] >= 0.35 ? mine.sort((x, y) => W.deeds[y.d].sev - W.deeds[x.d].sev)[0] : null) ?? other.sort((x, y) => W.deeds[y.d].sev - W.deeds[x.d].sev || (x.d < y.d ? -1 : 1))[0]; if (!pickd || D.people[p].temper.mouth < 0.2) return null; const own = W.deeds[pickd.d].by === me, t = note(W, { r: 'life.tells', k: own ? 'warns.him' : 'tells.him', who: p, to: me, at: where(W, D, p).at, n: { deed: pickd.d, from: pickd.from }, knows: [pickd.d], b: [e], v: own ? 2 : 1 }); if (own) M.heardOf(W, pickd.d, p); else M.learn(W, D, me, { d: pickd.d, how: 'told', from: p, at: at0, sure: pickd.sure * 0.85, who: pickd.who, hop: pickd.hop + 1, e: t }); return t; }
export { MINE, onHim, at, wday, hhmm, kin, B, clamp };
