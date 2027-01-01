// The telephone: the desk's, three boxes, and some homes' own. A call costs a coin and no walk. A call without a name sends a
// constable to the far end of the Hook, until the station knows the voice. Whoever looked for him in vain leaves a message.
// Owns: phone.
import { DAY, dayOf, minOf, pick } from './time.js';
import { metres, outdoors, minutes } from './map.js';
import { note, use, chance, plan, put } from './record.js';
import { where, alive, asleep, send } from './people.js';
import { move } from './purse.js';
import { like, refuses } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as C from './contest.js';
import * as L from './law.js';
import * as Life from './life.js';
import * as R from './rivals.js';
export const start = (W) => { W.phone = { rung: {}, last: -1e9, wolf: 0, wolfM: -1e9, seenLog: 0 }; };
export const first = (W) => { plan(W, 17 * 60 + 20, 'phone.tape', { key: 'tape' }); };
const box = (W, D) => D.roles.phones.slice().sort((p, q) => metres(D, W.me.where.at, p) - metres(D, W.me.where.at, q) || (p < q ? -1 : 1))[0], line = (W, D) => [D.roles.office, D.roles.flat].includes(W.me.where.at);
const hasLine = (D, p, at) => at && !outdoors(D, at) && !D.place[at].off && (at !== D.people[p].home || D.people[p].temper.law >= 0.3 || at === D.roles.office); // chosen: in 1990 two homes in three had one; whoever has his papers in order has a telephone
const toPhone = (W, D) => (line(W, D) ? [] : [{ go: box(W, D) }]), coin = (W, D, e) => { if (!line(W, D) && W.money.pocket >= D.world.phone.box_pence) { move(W, { r: 'phone.box', k: 'box', who: D.roles.me, at: W.me.where.at, n: { pence: D.world.phone.box_pence }, b: [e], v: 0 }, [['pocket', 'town', D.world.phone.box_pence]]); } };
export const OFFERS = [
  // a call instead of a walk: somebody he has not spoken to for days
  (W, D) => { const x = minOf(W.now); if (W.now - W.phone.last < 36 * 60 || x < 540 || x > 1290 || W.nextWord(W) - W.now < 25 || !W.me.where.at || (!line(W, D) && metres(D, W.me.where.at, box(W, D)) > 150)) return []; const l = D.ids.filter((p) => W.knows[p] && alive(W, p) && !refuses(W, p) && !D.roles.officers.includes(p) && !(W.phone.rung[p] > W.now - 5 * DAY) && !(W.me.did['call|' + p] > W.now - 3 * DAY) && (W.regard[p] >= 0.35 || W.shown[p]?.d) && hasLine(D, p, where(W, D, p).at) && !(W.weeks && where(W, D, p).at === W.me.where.at) && !asleep(W, D, p)).sort((a, b) => (W.shown[b]?.d ? 0.4 : 0) + W.regard[b] - (W.shown[a]?.d ? 0.4 : 0) - W.regard[a] || (a < b ? -1 : 1)); return l.slice(0, 1).map((p) => ({ id: 'telephones ' + p, do: 'phone.ring', a: { p }, f: { mins: 8, gain: -10, warm: 0.04, know: 0.8, tag: 'call', friend: D.roles.friends.includes(p) } })); },
  // nine nine nine, and no name: the constable is wanted at the far end
  (W, D) => { const x = minOf(W.now), o = L.officer(W, D); if (!(x >= 1260 || x < 120) || W.now - W.phone.wolfM < 6 * DAY || W.phone.wolf >= D.world.phone.wolf || dayOf(W.now) < 5 || !o || !D.roles.officers.includes(o) || W.nextWord(W) - W.now < 60) return []; return [{ id: 'nine nine nine, and no name', do: 'phone.wolf', a: { o }, f: { mins: 12, risk: -0.06, gain: 250, heat: 0.04, tag: 'sly' } }]; },
  // the head of a firm, once he has met him and has the number
  (W, D) => { const x = minOf(W.now); if (x < 600 || x > 1260 || W.nextWord(W) - W.now < 25 || (W.me.did.ringhead > W.now - 9 * DAY)) return []; const k = Object.keys(W.rivals.firms).find((q) => { const f = W.rivals.firms[q]; return !f.fallen && f.rung >= 2 && W.knows[f.head] && alive(W, f.head) && !(f.hold > W.now) && !(f.truce > W.now); }); return k ? [{ id: 'rings the head of ' + k, do: 'phone.head', a: { k }, f: { mins: 10, risk: -0.05, know: 0.5, tag: 'sly' } }] : []; },
];
export const DO = {
  'phone.ring': (W, D, a, b) => Me.steps(W, [...toPhone(W, D), { run: 'phone.talks', a: { ...a, b } }]),
  'phone.wolf': (W, D, a, b) => Me.steps(W, [{ go: box(W, D) }, { run: 'phone.wolfs', a: { ...a, b } }]),
  'phone.head': (W, D, a, b) => { Me.mark(W, 'ringhead'); Me.steps(W, [...toPhone(W, D), { run: 'phone.heads', a: { ...a, b } }]); },
};
export const RUN = {
  'phone.talks': (W, D, a) => { const p = a.p, w = where(W, D, p); W.phone.last = W.now; W.phone.rung[p] = W.now; if (!w.at || asleep(W, D, p) || !hasLine(D, p, w.at)) { note(W, { r: 'phone.call', k: 'no.reply', who: D.roles.me, to: p, at: W.me.where.at, b: [a.b], v: 0 }); Me.stay(W, 3, 'on the telephone'); return; } const e = note(W, { r: 'phone.call', k: 'rings', who: D.roles.me, to: p, at: W.me.where.at, b: [a.b], v: 1 }); coin(W, D, e); like(W, p, 0.025, e); Me.stay(W, 7, 'on the telephone'); if (W.foeWarns?.(W, D, p, e, true)) return; Life.tells(W, D, p, e, null); },
  'phone.wolfs': (W, D, a) => { const f = D.world.phone.far, far = pick(f, `${W.seed}|far|${dayOf(W.now)}`), e = note(W, { r: 'phone.wolf', k: 'rings.wolf', who: D.roles.me, at: W.me.where.at, n: { far, law: true }, b: [a.b], v: 1 }); W.phone.wolf++; W.phone.wolfM = W.now; use(W, 'phone.wolf'); Me.stay(W, 3, 'on the telephone'); if (W.phone.wolf >= D.world.phone.wolf) { note(W, { r: 'phone.wolf', k: 'voice.known', who: L.officer(W, D), n: { far }, b: [e], v: 1 }); use(W, 'phone.voice'); return; } const got = send(W, D, a.o, far, W.now + 10, 50, 'called out', 40); if (got != null) { note(W, { r: 'phone.wolf', k: 'called.out', who: a.o, at: where(W, D, a.o).at, n: { until: got + 50, place: far }, b: [e], v: 0 }); } },
  'phone.heads': (W, D, a) => { const f = W.rivals.firms[a.k], x = C.lie(W, D, f.head, { key: `head|${a.k}|${dayOf(W.now)}`, sure: 0.45, fit: 0.1 * (W.name.rung - 2) }), e = note(W, { r: 'phone.head', k: 'rings.head', who: D.roles.me, to: f.head, at: W.me.where.at, n: { firm: a.k, how: x.ok ? 'waits' : 'does not wait' }, b: [a.b, f.e], v: 1 }); coin(W, D, e); Me.stay(W, 7, 'on the telephone'); use(W, 'phone.head'); if (x.ok) R.nudge(W, D, a.k, 'days', e); else if (W.weeks) W.headAsks?.(W, D, a.k, e); },
  // whoever left word and is not rung by the evening knows what that means
  'phone.unrung': (W, D, a) => { if (!alive(W, a.p) || W.phone.rung[a.p] > W.now - 240) return; like(W, a.p, -0.01, note(W, { r: 'phone.unrung', k: 'waits.for.ring', who: a.p, at: null, b: [a.e, a.b], v: 0 })); use(W, 'phone.unrung'); },
  // the machine at the office: who looked for him in vain since yesterday
  'phone.tape': (W, D) => { plan(W, W.now + DAY, 'phone.tape', { key: 'tape' }); let k = 0; for (let i = W.log.length - 1; i >= 0 && W.log[i].m > W.now - DAY; i--) { const x = W.log[i]; if (!['waited.in.vain', 'word.lost', 'misses', 'missed'].includes(x.k) || k >= 2) continue; const p = [x.who, x.to].find((q) => q && q !== D.roles.me && D.people[q] && alive(W, q)); if (!p || W.phone.rung[p] > W.now - DAY) continue; k++; note(W, { r: 'phone.message', k: 'message', who: p, to: D.roles.me, at: where(W, D, p).at, b: [x.id], v: 1 }); use(W, 'phone.message'); } if (k && W.me.where.at === D.roles.office && !W.ask && !W.me.steps.length) { const e = W.log.at(-1); put(W, { kind: 'message', who: e.who, at: D.roles.office, a: { p: e.who, e: e.id }, opts: [{ id: 'rings back', f: { mins: 5, warm: 0.05, tag: 'kind' } }, { id: 'lets it be', f: { warm: -0.01, tag: 'cold' } }] }); } },
};
// a horn outside a door brings the rider out; after ten at night it brings the street to its windows too
export const WIRE = { hasLine: (W, D, p, at) => hasLine(D, p, at), horn: (W, D, at, e) => { use(W, 'phone.horn'); const x = minOf(W.now); if (x < 22 * 60 && x > 7 * 60) return; for (const p of D.ids.filter((q) => { const w = where(W, D, q); return w.at && alive(W, q) && asleep(W, D, q) && metres(D, w.at, at) <= 60; }).slice(0, 2)) like(W, p, -0.006, e); } };
export const ANSWER = { message: (W, D, ask, o, b) => { const p = ask.who; if (o.id === 'lets it be') { plan(W, W.now + 240, 'phone.unrung', { key: p, p, e: ask.a.e, b }); return; } W.phone.rung[p] = W.now; const e = note(W, { r: 'phone.call', k: 'rings', who: D.roles.me, to: p, at: ask.at, n: { back: true }, b: [ask.a.e, b], v: 1 }); like(W, p, 0.05, e); Me.stay(W, 5, 'on the telephone'); use(W, 'phone.back'); } };
export { minutes, M };
