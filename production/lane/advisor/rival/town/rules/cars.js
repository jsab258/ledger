// The cab as the street knows it: a colour, a sign on the roof, a plate somebody wrote down. Paint and new plates make it a
// stranger for a fortnight. Only his own car can strike anybody; it hurts and never kills, and then he stops, or drives on.
// Owns: look.
import { DAY, dayOf, minOf, pick, wetness } from './time.js';
import { metres, outdoors, isOpen } from './map.js';
import { note, use, chance, plan, put } from './record.js';
import { where, alive, asleep, send } from './people.js';
import { spend, onHim } from './purse.js';
import { like, refuses } from './bonds.js';
import { badName } from './fares.js';
import * as M from './memory.js';
import * as Me from './me.js';
export const start = (W) => { W.look = { strange: 0, n: 0, hits: 0, at: -1e9 }; };
export const strange = (W) => W.look.strange > W.now;
export const OFFERS = [(W, D) => { const r = D.world.paint, x = minOf(W.now); if (strange(W) || W.me.nocar || !W.me.where.at || metres(D, W.me.where.at, W.me.carAt) > 45 || x < 480 || x > 990 || W.now - W.look.at < 12 * DAY || !alive(W, r.by) || refuses(W, r.by) || W.money.tin + W.money.pocket < r.pence + 1500 || W.nextWord(W) - W.now < 60) return []; const n = Object.values(W.deeds).filter((q) => q.by === D.roles.me && q.car && W.now - q.m < 9 * DAY).length + (W.law.plates.filter((m) => W.now - m < 9 * DAY).length > 1 ? 1 : 0); return n ? [{ id: 'has the cab painted', do: 'cars.paint', a: {}, f: { mins: 30, gain: -r.pence * 0.4, risk: -0.12, tag: 'sly' } }] : []; }];
export const DO = { 'cars.paint': (W, D, a, b) => Me.steps(W, [{ go: D.world.paint.at, how: 'car' }, { run: 'cars.painted', a: { b } }]) };
export const RUN = {
  'cars.painted': (W, D, a) => { const r = D.world.paint, got = send(W, D, r.by, r.at, W.now, 90, 'paints a car', 240), e = got == null || W.me.carAt !== W.me.where.at ? null : spend(W, { r: 'cars.paint', k: 'paints', who: r.by, to: D.roles.me, at: where(W, D, r.by).at, n: { place: r.at, pence: r.pence, plates: true }, b: [a.b], v: 1 }, r.pence, 'p:' + r.by, { office: true }); if (!e) { Me.stay(W, 5, 'finds the pit taken'); return; } W.look = { ...W.look, strange: (dayOf(W.now) + 1 + r.strange_days) * DAY, n: W.look.n + 1, at: W.now }; use(W, 'cars.paint'); M.shed(W, D, 'paint', [e]); Me.set(W, 'nocar', true); plan(W, (dayOf(W.now) + 1) * DAY + 480, 'cars.dry', { key: 'dry', e }); Me.stay(W, 10, 'looks at colours'); },
  'cars.dry': (W, D, a) => { Me.set(W, 'nocar', !!W.banned?.(W)); Me.set(W, 'carAt', D.world.paint.at); note(W, { r: 'cars.dry', k: 'dry', who: null, to: D.roles.me, at: D.world.paint.at, b: [a.e], v: 0 }); use(W, 'cars.mended'); },
  // somebody steps out from between two cars: by the speed he goes down, sits up, or lies there
  'cars.hit': (W, D, a) => { const at = W.me.where.at ?? W.me.where.to; if (!at || W.ask || Me.held(W)) return; const l = D.ids.filter((p) => { const w = where(W, D, p); return w.at && !w.kept && !w.side && alive(W, p) && !asleep(W, D, p) && !D.roles.officers.includes(p) && (outdoors(D, w.at) || isOpen(D, w.at, W.now)) && metres(D, w.at, at) <= 90; }), p = pick(l, `${W.seed}|who|${a.e}`); if (!p) return;
    // people look before they step out, so nobody does it nearer than a car at thirty miles an hour needs to stop. He was faster than that: what he
    // sees, how long his foot takes, the wet and the speed decide whether he stands before them or how hard he strikes them
    const v = 34 + Math.round(chance(W, `mph|${a.e}`) * 14), ms = v * 0.447, far = D.t['car.stopping_distance_30mph_m'] + Math.round(chance(W, `far|${a.e}`) * 14), sees = ms * (0.7 + 0.5 * Me.tired(W)), brakes = D.n.brakes_30mph_m * (v / 30) ** 2 * (1 + 0.45 * wetness(D, W.seed, W.now)), left = far - sees; use(W, 'cars.brakes');
    if (left >= brakes) { const e = note(W, { r: 'cars.brakes', k: 'stops.short', who: D.roles.me, to: p, at, n: { mph: v, far, short: Math.max(1, Math.round(left - brakes)) }, b: [a.e], v: 1 }); like(W, p, -0.02, e); return; }
    const mph = Math.max(6, Math.round((left <= 0 ? ms : ms * Math.sqrt(1 - left / brakes)) / 0.447)), lvl = mph < 10 ? 1 : mph <= 25 ? 2 : 3, fall = ['', 'staggers', 'sits up', 'lies still'][lvl], secs = [0, 1, 5, 20][lvl] - Math.round(chance(W, `still|${a.e}`) * [0, 0, 2, 9][lvl]), e = note(W, { r: 'cars.hit', k: 'knocks.down', who: D.roles.me, to: p, at, n: { mph, was: v, lvl, fall, secs }, b: [a.e], v: 2 }), d = W.newDeed(W, D, { k: 'knockdown', by: D.roles.me, on: p, at, sev: [0, 0.25, 0.4, 0.55][lvl], e, car: true, noise: 25 }); W.look = { ...W.look, hits: W.look.hits + 1 }; M.markDeed(W, d, 'car', true); use(W, 'cars.hit'); W.harmed(W, D, p, lvl, e, null, null); put(W, { kind: 'hit', who: p, at, a: { p, d, e, at, lvl, mph }, opts: [{ id: 'stops', f: { mins: 12, warm: 0.07, risk: 0.06, tag: 'kind' } }, { id: 'drives on', f: { risk: 0.25, heat: 0.25, warm: -0.08, tag: 'cold' } }] }); },
};
export const ANSWER = { hit: (W, D, ask, o, b) => { const a = ask.a, base = { r: 'cars.hit', who: D.roles.me, to: a.p, at: a.at, b: [a.e, b], v: 2 }; if (o.id === 'stops') { const e = note(W, { ...base, k: 'stops.for' }); M.learn(W, D, a.p, { d: a.d, how: 'saw', from: a.p, at: where(W, D, a.p).at ?? a.at, sure: 1, who: 4, e }); M.markDeed(W, a.d, 'manner', 0.5); like(W, a.p, 0.12, e); Me.stay(W, 12, 'by the kerb'); use(W, 'cars.stops'); if (a.lvl >= 2) plan(W, W.now + D.world.aid.ambulance_mins, 'aid.comes', { key: a.p, p: a.p, d: a.d, at: a.at, e, r: e, who: D.roles.me }); return; } const e = note(W, { ...base, k: 'drives.on' }); M.markDeed(W, a.d, 'sev', Math.min(0.9, W.deeds[a.d].sev + 0.22)); M.markDeed(W, a.d, 'ran', true); like(W, a.p, -0.2, e); badName(W); use(W, 'cars.runs'); plan(W, W.now + 14, 'aid.comes', { key: a.p, p: a.p, d: a.d, at: a.at, e, who: 'a neighbour' }); } };
export { onHim };
