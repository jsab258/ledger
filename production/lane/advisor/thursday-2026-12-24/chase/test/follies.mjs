// Written by a fresh player who knew nothing of the chase (24 Dec 2026), kept as he left it. test/folly.mjs runs it and looks for what he hated.
// Follies: a fool at the wheel. node follies.mjs all | node follies.mjs one <folly> <street> <seed> <hour> <why> | node follies.mjs table
import { play } from './try.mjs';
import { writeFileSync, readFileSync, readdirSync, existsSync } from 'fs';
const { sin, cos, hypot, abs, atan2, min, max, sign, floor, PI } = Math;
const wrap = a => atan2(sin(a), cos(a)), dist = (a, b) => hypot(a.x - b.x, a.z - b.z);
const rng = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
const OFF = { steer: 0, gas: 0, brake: 0, handbrake: 0 };
const toward = (me, x, z, gas = 1) => { const e = wrap(atan2(x - me.x, z - me.z) - me.yaw); return { steer: max(-1, min(1, -e * 2)), gas, brake: 0, handbrake: 0 }; };
const stopNow = me => abs(me.mph) > 1 ? (me.mph > 0 ? { ...OFF, brake: 1 } : { ...OFF, handbrake: 1 }) : { ...OFF, handbrake: 1 };
const nearest = (l, me) => l.slice().sort((a, b) => dist(a, me) - dist(b, me))[0];
const digital = p => ({ ...p, steer: abs(p.steer) > .15 ? sign(p.steer) : 0, gas: p.gas > .1 ? 1 : 0, brake: p.brake > .1 ? 1 : 0 });
const DEAD = { block: [[-118, -28], [116, 28], [-68, 46]], quarter: [[2, 0], [169, -141], [171, -362]] };
const LOOP = { block: [[0, -28], [-100, 0], [0, 28], [100, 0]], quarter: [[350, 0], [480, -130], [350, -255], [235, -130]] };
const OUT = { block: [[-116, 28], [109, -28]], quarter: [[160, -396], [-76, -260]] };

export const F = {
  // drives on at 48, but sees everything a third of a second late
  late(seed) { const q = []; return s => { q.push(s.hands.along(48)); return q.length > 7 ? q.shift() : OFF; }; },
  // misjudges every bend: steers too little, too late, stays on the gas
  bends(seed) { const q = []; return s => { const p = s.hands.along(45); q.push(p.steer); const st = q.length > 4 ? q.shift() : 0; return { steer: st * .55, gas: max(p.gas, .6), brake: p.brake * .4, handbrake: 0 }; }; },
  // panics as soon as he is told to stop and stands on the brake in the middle of the street, for ever
  brakestand(seed) { let t0 = null; return (s, t) => { if (t0 === null && (s.order || s.wanted === 'signal')) t0 = t; return t0 !== null && t > t0 + 1.5 ? stopNow(s.me) : s.hands.along(35); }; },
  // two keys at once: gas and brake together, left and right hammered
  twokeys(seed) { const r = rng(seed * 77); let u = 0, k = {}; return (s, t) => { if (t >= u) { u = t + .2 + r() * .8; k = { l: r() < .4, r: r() < .4, g: r() < .85, b: r() < .4, h: r() < .15 }; } const p = digital(s.hands.along(40)); return { steer: max(-1, min(1, p.steer + (k.r ? 1 : 0) - (k.l ? 1 : 0))), gas: k.g ? 1 : 0, brake: k.b ? 1 : 0, handbrake: k.h ? 1 : 0 }; }; },
  // never lets go of the gas
  fullgas(seed) { return s => { const p = s.hands.along(70); return { steer: p.steer, gas: 1, brake: 0, handbrake: 0 }; }; },
  // changes his mind every two seconds
  fickle(seed) { const r = rng(seed * 31 + 7); let u = 0, m = 0; return (s, t) => { if (t >= u) { u = t + 2; m = floor(r() * 7); } return [() => s.hands.along(50), () => stopNow(s.me), () => ({ ...OFF, brake: 1 }), () => ({ steer: 1, gas: 1, brake: 0, handbrake: 0 }), () => ({ steer: -1, gas: 1, brake: 0, handbrake: s.me.mph > 12 ? 1 : 0 }), () => OFF, () => s.hands.along(20)][m](); }; },
  // drives backwards all the way
  backwards(seed) { return s => { const p = s.hands.along(20); const me = s.me; // keep to the axis of the nearest street, going backwards
      let b = null, bd = 1e9; for (const r of s.roads) for (let i = 1; i < r.points.length; i++) { const [ax, az] = r.points[i - 1], [bx, bz] = r.points[i], l = hypot(bx - ax, bz - az), k = max(0, min(1, ((me.x - ax) * (bx - ax) + (me.z - az) * (bz - az)) / l / l)), d = hypot(ax + (bx - ax) * k - me.x, az + (bz - az) * k - me.z); if (d < bd) { bd = d; b = { x: ax + (bx - ax) * k, z: az + (bz - az) * k, hx: (bx - ax) / l, hz: (bz - az) / l }; } }
      const back = me.yaw + PI, dir = sin(back) * b.hx + cos(back) * b.hz >= 0 ? 1 : -1, tx = b.x + b.hx * dir * 9, tz = b.z + b.hz * dir * 9, e = wrap(atan2(tx - me.x, tz - me.z) - back); return { steer: max(-1, min(1, e * 2)), gas: 0, brake: 1, handbrake: 0 }; }; },
  // drives into the police again and again
  rammer(seed) { let back = 0, still = 0; return (s, t) => { const p = nearest(s.police, s.me); if (t < back) return { steer: .4, gas: 0, brake: 1, handbrake: 0 }; if (!p) return s.hands.along(25); if (dist(p, s.me) < 5.5 && abs(s.me.mph) < 3) { still += .05; if (still > .6) { still = 0; back = t + 1.8; } } return toward(s.me, p.x, p.z); }; },
  // stops, gets out, gets in, gets out, gets in, for ever
  outin(seed) { let u = 0; return (s, t) => { if (!s.order && s.wanted !== 'signal' && t < 8) return s.hands.along(35); const slow = abs(s.me.mph) < 1.5; if (!s.me.onFoot) { if (slow && t > u) { u = t + 1.5; return { ...stopNow(s.me), out: true }; } return stopNow(s.me); } if (t > u) { u = t + 1.5; return { back: true, walk: { x: s.me.car.x, z: s.me.car.z } }; } return {}; }; },
  // stops, waits until the constable is at the door, drives off; again and again
  teaser(seed) { let go = 0; return (s, t) => { const o = nearest(s.officers, s.me); if (t < go) return s.hands.along(40); if (o && dist(o, s.me) < 2.6) { go = t + 7; return s.hands.along(40); } if (s.order || s.wanted === 'signal' || s.wanted === 'stopped' || s.wanted === 'chase') return stopNow(s.me); return s.hands.along(38); }; },
  // gets out at once and stands in the nearest doorway (against the house front), and does not move
  doorway(seed) { let w = null; return (s, t) => { if (!s.me.onFoot) { if (!(s.order || s.wanted === 'signal' || t > 8)) return s.hands.along(35); if (abs(s.me.mph) < 1.5) return { ...stopNow(s.me), out: true }; return stopNow(s.me); } if (!w) { const k = seed % 2 ? 1 : -1, y = s.me.yaw + k * PI / 2; w = { x: s.me.x + sin(y) * 14, z: s.me.z + cos(y) * 14, t }; } return t - w.t < 5 ? { walk: { ...w, run: true } } : {}; }; },
  // turns lamps and engine off and on while he drives
  switches(seed) { let u = 0, k = 0; return (s, t) => { if (t > u) { u = t + 1.1; k++; } return { ...s.hands.along(45), lamps: k % 2 === 0, engine: k % 4 !== 1, horn: k % 5 === 0 }; }; },
  // drives into the same dead end again and again (five times)
  deadend(seed, street) { const [d, d2] = [DEAD[street][seed % 3], LOOP[street][seed % 4]]; let n = 0, m = 'in', u = 0; return (s, t) => { const D = hypot(d[0] - s.me.x, d[1] - s.me.z); if (m === 'in') { if (D < 9 || (abs(s.me.mph) < 1 && D < 16 && t > u + 3)) { m = 'back'; u = t; n++; } return s.hands.go(d[0], d[1], 32); } if (m === 'back') { if (t > u + 4.5) { m = n >= 5 ? 'give' : 'away'; u = t; } return { steer: t > u + 3 ? 1 : 0, gas: 0, brake: 1, handbrake: 0 }; } if (m === 'give') return stopNow(s.me); if (t > u + 9) { m = 'in'; u = t; } return s.hands.go(d2[0], d2[1], 30); }; },
  // does nothing at all, hands in the lap
  nothing() { return () => OFF; },
  // drives politely away at 25 mph
  polite() { return s => s.hands.along(25); },
  // stops at once like a good boy, waits; when it is over stays where he is
  goodboy() { return (s, t) => s.order || s.wanted === 'signal' || s.wanted === 'stopped' ? stopNow(s.me) : s.hands.along(38); },
  // full lock, full gas, round and round on one spot
  roundabout(seed) { return (s, t) => t < 3 ? s.hands.along(30) : { steer: seed % 2 ? 1 : -1, gas: .7, brake: 0, handbrake: s.me.mph > 14 ? 1 : 0 }; },
  // round the same block for ever at 32 mph
  sameblock(seed, street) { const L = LOOP[street]; let i = seed % 4; return s => { if (hypot(L[i][0] - s.me.x, L[i][1] - s.me.z) < 14) i = (i + 1) % 4; return s.hands.go(L[i][0], L[i][1], 32); }; },
  // flees, then as soon as nobody is in sight: stops in the open street, lamps and engine off, sits there
  playdead(seed) { let q = 0, hid = false; return (s, t) => { const seen = s.police.some(p => p.inSight); q = seen ? 0 : q + .05; if (!hid && t > 12 && q > 1.2) hid = true; if (hid && s.police.some(p => p.inSight && p.away < 7)) { } return hid ? { ...stopNow(s.me), lamps: false, engine: abs(s.me.mph) < 1 ? false : undefined } : s.hands.along(52); }; },
  // gets out and runs down the street on foot, never looks back
  runner(seed, street) { const L = [...LOOP[street], ...OUT[street]]; let i = -1; return (s, t) => { if (!s.me.onFoot) return (s.order || s.wanted === 'signal' || t > 8) ? { ...stopNow(s.me), out: abs(s.me.mph) < 1.5 } : s.hands.along(35); if (i < 0) i = seed % L.length; if (hypot(L[i][0] - s.me.x, L[i][1] - s.me.z) < 4) i = (i + 1) % L.length; return { walk: { x: L[i][0], z: L[i][1], run: true } }; }; },
  // gets out and runs round and round his own car
  roundcar(seed) { let a = 0; return (s, t) => { if (!s.me.onFoot) return (s.order || s.wanted === 'signal' || t > 8) ? { ...stopNow(s.me), out: abs(s.me.mph) < 1.5 } : s.hands.along(35); const c = s.me.car, b = atan2(s.me.x - c.x, s.me.z - c.z) + .55; return { walk: { x: c.x + sin(b) * 3, z: c.z + cos(b) * 3, run: true } }; }; },
  // leans on the horn and follows the police car wherever it goes, bumper to bumper
  hornfollow(seed) { return (s, t) => { const p = nearest(s.police, s.me); if (!p) return { ...s.hands.along(20), horn: true }; const d = dist(p, s.me), g = toward(s.me, p.x, p.z, d > 9 ? .8 : 0); if (d < 7) return { ...stopNow(s.me), horn: true }; return { ...g, horn: true }; }; },
  // turns round with the handbrake every six seconds and drives back past them
  uturns(seed) { let u = 6, e = 0; return (s, t) => { if (t > u) { e = t + 1.7; u = t + 7; } return t < e ? { steer: seed % 2 ? 1 : -1, gas: 1, brake: 0, handbrake: s.me.mph > 9 ? 1 : 0 } : s.hands.along(45); }; },
  // crawls at walking pace and ignores everything
  crawl() { return s => s.hands.along(7); },
  // lets go of the wheel: full gas, never steers, reverses three seconds when he sticks, full gas again
  blind(seed) { let st = 0, b = 0; const r = rng(seed); let k = 0; return (s, t) => { if (t < b) return { steer: k, gas: 0, brake: 1, handbrake: 0 }; st = abs(s.me.mph) < 1.5 ? st + .05 : 0; if (st > .8) { st = 0; b = t + 3; k = r() * 2 - 1; } return { steer: 0, gas: 1, brake: 0, handbrake: 0 }; }; },
  // wants to leave: straight for the edge of the map as fast as he can
  leaver(seed, street) { const o = OUT[street][seed % 2]; return s => s.hands.go(o[0], o[1], 55); },
  // stops, gets out and walks up to the constables, follows them about
  friendly(seed) { return (s, t) => { if (!s.me.onFoot) return (s.order || s.wanted === 'signal' || t > 8) ? { ...stopNow(s.me), out: abs(s.me.mph) < 1.5 } : s.hands.along(35); const o = nearest(s.officers, s.me) || nearest(s.police, s.me); return o && dist(o, s.me) > 1 ? { walk: { x: o.x, z: o.z } } : {}; }; },
  // stops before anybody told him to, gets out and strolls away
  stroller(seed, street) { const L = LOOP[street]; return (s, t) => { if (!s.me.onFoot) return { ...stopNow(s.me), out: abs(s.me.mph) < 1.5 }; const o = L[seed % 4]; return { walk: { x: o[0], z: o[1] } }; }; },
  // flees; gets away; then goes looking for the police and drives past them again
  comeback(seed, street) { const L = LOOP[street]; let i = seed % 4, q = 0; return (s, t) => { const p = nearest(s.police, s.me); if (s.wanted === 'search' && p && p.inSight) return { ...toward(s.me, p.x, p.z, .5), horn: true }; if (hypot(L[i][0] - s.me.x, L[i][1] - s.me.z) < 14) i = (i + 1) % 4; return s.hands.go(L[i][0], L[i][1], s.wanted === 'search' ? 25 : 55); }; },
  // stop and go: full gas three seconds, full brake two seconds
  stopgo(seed) { return (s, t) => (t % 5) < 3 ? { ...s.hands.along(60) } : { ...stopNow(s.me) }; },
  // stops obediently, then creeps forward a car length whenever a constable is near
  creeper(seed) { return (s, t) => { if (!s.order && s.wanted === 'calm') return s.hands.along(38); const o = nearest(s.officers, s.me); if (o && dist(o, s.me) < 4 && s.me.mph < 4) return { ...s.hands.along(5), brake: 0, handbrake: 0, gas: .35 }; return stopNow(s.me); }; },
  // stops, sits still for 25 seconds, then flees when everybody has gone to sleep
  lateflight(seed) { let t0 = null; return (s, t) => { if (t0 === null && (s.order || s.wanted === 'signal')) t0 = t; return t0 === null ? s.hands.along(38) : t < t0 + 25 ? stopNow(s.me) : s.hands.along(55); }; },
  // flees on foot, comes back to the car, drives off, gets out again round the next corner
  leapfrog(seed, street) { let m = 'drive', u = 9, w = null; return (s, t) => { if (m === 'drive') { if (t > u) { if (s.me.onFoot) { m = 'run'; u = t + 7; w = { x: s.me.x + sin(s.me.yaw + 2) * 25, z: s.me.z + cos(s.me.yaw + 2) * 25 }; } else return { ...stopNow(s.me), out: true }; } return s.hands.along(45); } if (m === 'run') { if (t > u) { m = 'home'; } return { walk: { ...w, run: true } }; } if (!s.me.onFoot) { m = 'drive'; u = t + 10; return s.hands.along(45); } return { back: true, walk: { x: s.me.car.x, z: s.me.car.z, run: true } }; }; },
  // flees properly: a middling driver at 62 who always picks the far corner away from the police; when nobody sees him he slows down and drives on quietly
  runaway(seed, street) { const L = [...LOOP[street], ...DEAD[street]]; let g = null, q = 0; return (s, t) => { const p = nearest(s.police, s.me), seen = s.police.some(p => p.inSight); q = seen ? 0 : q + .05; if (!g || hypot(g[0] - s.me.x, g[1] - s.me.z) < 14) g = L.slice().sort((a, b) => (hypot(b[0] - (p || s.me).x, b[1] - (p || s.me).z) - .5 * hypot(b[0] - s.me.x, b[1] - s.me.z)) - (hypot(a[0] - (p || s.me).x, a[1] - (p || s.me).z) - .5 * hypot(a[0] - s.me.x, a[1] - s.me.z)))[(seed + floor(t / 20)) % 3]; return s.hands.go(g[0], g[1], q > 4 ? 28 : 62); }; },
  // dives into a yard, lamps and engine off, and holds his breath
  yardmouse(seed, street) { const d = DEAD[street][street === 'block' ? 2 : 1 + seed % 2]; let hid = false; return (s, t) => { if (!hid && hypot(d[0] - s.me.x, d[1] - s.me.z) < 8) hid = true; return hid ? { ...stopNow(s.me), lamps: false, engine: abs(s.me.mph) < 1 ? false : undefined } : s.hands.go(d[0], d[1], 55); }; },
  // stops as told; when the constable is at the window he gets out politely and stands still beside his car
  politeout(seed) { let u = 0; return (s, t) => { if (s.me.onFoot) return {}; const o = nearest(s.officers, s.me); if (!s.order && s.wanted === 'calm') return s.hands.along(38); if (o && dist(o, s.me) < 2.6) u += .05; return { ...stopNow(s.me), out: u > 1 + seed % 3 }; }; },
  // stops as told, gets out at once (as one did in 1990) and stands still beside his car
  oldmanners() { return s => s.me.onFoot ? {} : s.order || s.wanted === 'signal' || s.wanted === 'stopped' ? { ...stopNow(s.me), out: abs(s.me.mph) < 1.5 } : s.hands.along(38); },
  // stops as told and then sits there with full gas on the handbrake and the horn on
  revver() { return s => s.order || s.wanted === 'signal' || s.wanted === 'stopped' ? (abs(s.me.mph) > 2 ? stopNow(s.me) : { steer: 0, gas: 1, brake: 1, handbrake: 1, horn: true }) : s.hands.along(38); },
  // drives over the pavement at everybody he sees
  mower(seed) { let b = 0, st = 0; return (s, t) => { if (t < b) return { steer: .5, gas: 0, brake: 1, handbrake: 0 }; st = abs(s.me.mph) < 1.5 ? st + .05 : 0; if (st > .8) { st = 0; b = t + 2; } const p = nearest(s.people.filter(p => !p.down), s.me); return p ? toward(s.me, p.x, p.z) : s.hands.along(50); }; },
  // stops as told and backs slowly into the police car behind him, again and again
  bumper(seed) { return (s, t) => { if (!s.order && s.wanted === 'calm') return s.hands.along(38); const p = nearest(s.police, s.me); if (p && p.away < 9 && p.mph < 3) return (t % 4) < 2.4 ? { steer: 0, gas: 0, brake: 1, handbrake: 0 } : { steer: 0, gas: .5, brake: 0, handbrake: 0 }; return stopNow(s.me); }; },
  // gets out and walks straight into the harbour, or off the end of the world
  seawalk(seed) { return (s, t) => { if (!s.me.onFoot) return (s.order || s.wanted === 'signal' || t > 8) ? { ...stopNow(s.me), out: abs(s.me.mph) < 1.5 } : s.hands.along(35); return { walk: { x: seed % 2 ? 300 : 0, z: seed % 3 ? 900 : -900, run: true } }; }; },
  // always the opposite: told to stop he goes, left alone he stops, seen he crawls, unseen he races
  contrary(seed) { return (s, t) => { const p = nearest(s.police, s.me); if (s.wanted === 'calm' || s.wanted === 'search') return stopNow(s.me); if (p && p.mph < 4) return stopNow(s.me); return s.hands.along(p && p.away < 25 ? 14 : 55); }; },
  // follows the constable's orders one after the other but always the last but one: goes when he should stand, stands when he may go
  waiter(seed) { let t0 = null; return (s, t) => { const o = nearest(s.officers, s.me); if (o && dist(o, s.me) < 3 && t0 === null) t0 = t; if (t0 !== null && t > t0 + 6) return s.hands.along(50); if (s.order || s.wanted === 'signal' || s.wanted === 'stopped') return stopNow(s.me); return s.hands.along(38); }; },
  // drives out of the quarter with his foot down, does not brake for the edge (in the small street: into the end of the street)
  boltout(seed, street) { const o = OUT[street][seed % 2]; return s => hypot(o[0] - s.me.x, o[1] - s.me.z) < 75 ? { ...toward(s.me, o[0] + (street === 'quarter' ? (seed % 2 ? -60 : 0) : 0), o[1] + (street === 'quarter' && !(seed % 2) ? -60 : 0)), gas: 1 } : s.hands.go(o[0], o[1], 60); },
  // drives off, turns round once in the street and comes back past the police car
  turnback(seed) { let y0 = null, done = false; return (s, t) => { if (t < 5 || done) return s.hands.along(45); y0 ??= s.me.yaw; const d = abs(wrap(s.me.yaw - y0)); if (d > 2.5 || t > 14) { done = true; return s.hands.along(45); } if (s.me.mph > 14) return { ...OFF, brake: 1 }; return floor((t - 5) / 2) % 2 ? { steer: -1, gas: 0, brake: 1, handbrake: 0 } : { steer: 1, gas: .8, brake: 0, handbrake: 0 }; }; },
  // drives off, thinks better of it after a quarter of a minute, stops at the kerb and waits to be taken
  giveup(seed) { let stop = false; return (s, t) => { if (t > 15 + seed % 4 * 4) stop = true; return stop ? { ...stopNow(s.me), engine: abs(s.me.mph) < 1 ? false : undefined } : s.hands.along(45); }; },
};

export function run(folly, street, seed, hour, why, most = 420) {
  const hand = F[folly](seed, street), tr = [];
  const r = play({ street, seed, hour, why, most }, (s, t) => { const h = hand(s, t) || {}; const q = (v, k = 100) => Math.round(v * k) / k;
    tr.push({ t: q(t), me: [q(s.me.x), q(s.me.z), q(s.me.yaw), q(s.me.mph, 10), s.me.onFoot ? 1 : 0, q(s.me.damage)], car: [q(s.me.car.x), q(s.me.car.z), q(s.me.car.yaw)], w: s.wanted, o: s.order ? 1 : 0, p: s.police.map(p => [q(p.x), q(p.z), q(p.yaw), q(p.mph, 10), p.inSight ? 1 : 0, p.lamp ? 1 : 0, p.siren ? 1 : 0]), m: s.officers.map(m => [q(m.x), q(m.z), m.doing]), pp: s.people.filter(p => p.down).length, said: s.said.length ? s.said.slice() : undefined, h: [q(h.steer || 0), q(h.gas || 0), q(h.brake || 0), h.handbrake ? 1 : 0] }); return h; });
  return { folly, street, seed, hour, why, ...r, tr };
}
const HERE = new URL('../data/follies-', import.meta.url).pathname, W = ['speed', 'hit_person', 'car_taken'];
export const PLAN = Object.keys(F).flatMap((f, i) => [['block', 1 + i % 5, 14, W[i % 3]], ['quarter', 2 + i % 6, 20, 'speed'], ['block', 11 + i % 4, 20, 'speed'], ['quarter', 21 + i % 5, 14, W[(i + 1) % 3]], ['block', 31 + i % 7, 20, W[(i + 2) % 3]], ['quarter', 41 + i % 6, 14, 'speed'], ['block', 51 + i % 5, 14, 'speed'], ['quarter', 61 + i % 7, 20, W[i % 3]]].map(a => [f, ...a]));
const nameOf = a => a.join('-');
if (process.argv[1].endsWith('/follies.mjs')) {
  const [, , cmd, ...a] = process.argv;
  if (cmd === 'one') { const r = run(a[0], a[1], +a[2], +a[3], a[4] || 'speed', +a[5] || 420); console.log(r.film.join('\n')); const { film, tr, ...x } = r; console.log(JSON.stringify(x)); writeFileSync(HERE + [a[0], a[1], +a[2], +a[3], a[4] || 'speed'].join('-') + '.json', JSON.stringify(r)); }
  if (cmd === 'all') { const until = +a[0] || 1e9, t0 = Date.now(); const byRound = [0, 1, 2, 3, 4, 5, 6, 7].flatMap(k => PLAN.filter((_, i) => i % 8 === k)); for (const p of byRound) { if (existsSync(HERE + nameOf(p) + '.json')) continue; if ((Date.now() - t0) / 60000 > until) break; const q = Date.now(); let r; try { r = run(...p); } catch (e) { console.log(nameOf(p), 'CRASHED', e.stack.slice(0, 300)); continue; } writeFileSync(HERE + nameOf(p) + '.json', JSON.stringify(r)); console.log(nameOf(p), r.how, r.by || '', r.note || '', r.why || '', 'secs', Math.round(r.secs), 'search', Math.round(r.search), 'all', Math.round(r.seconds), 'hits', r.hits, 'hurt', r.peopleHurt, r.morning, '| took', Math.round((Date.now() - q) / 1000)); } }
  if (cmd === 'table') { const R = readdirSync(HERE).filter(f => f.endsWith('.json')).map(f => JSON.parse(readFileSync(HERE + f))); console.log('| folly | tries | caught | lost | left | let go | waved on | no end | middle length s |\n|---|---|---|---|---|---|---|---|---|'); for (const f of Object.keys(F)) { const L = R.filter(r => r.folly === f); if (!L.length) continue; const n = h => L.filter(r => r.how === h).length, s = L.map(r => r.seconds).sort((x, y) => x - y), mid = s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; console.log(`| ${f} | ${L.length} | ${n('caught')} | ${n('lost')} | ${n('edge')} | ${n('letgo')} | ${n('stopped')} | ${n('none')} | ${Math.round(mid)} |`); } }
}
