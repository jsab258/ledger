// The whole simulated world for one 120 Hz step: the cars on the full physics model (the player's, the police car,
// and traffic that has just been hit), traffic on its rails, pedestrians, and every collision between them.
import { Vehicle } from './vehicle.js';
import { Traffic, lanes, nodeConns, polyAt, NODES } from './traffic.js';
import { boxBox, boxCircle, resolve, M, HIT, CarProxy } from './collide.js';
import { queryColliders, buildPuddles, START, baseY, env, PUD } from './world.js';
import { Damage } from './damage.js';
import { SIGNAL_NODE, signalGroup, signalState, mayGo } from './signals.js';
import { clamp, angDiff, MPH } from './util.js';

export const STEP = 1 / 120;
const REST = { wall: 0.14, chain: 0.1, bollard: 0.12, lamp: 0.08, post: 0.08 }, FRIC = { wall: 0.42, chain: 0.5, bollard: 0.5, lamp: 0.45, post: 0.4 };
const sbox = { x: 0, z: 0, ux: 1, uz: 0, hu: 0, vx: 0, vz: 1, hv: 0 };
const EPISODE = 0.2;      // seconds without contact before the next contact counts as a new impact

// A car on the full physics model: the vehicle, its footprint for collisions, its damage, and what it hit this step.
// body: for the police car and for woken traffic, the flat body that stands for it among the rail traffic.
export class FullCar {
  constructor(params, kind) {
    this.veh = new Vehicle(params); this.proxy = new CarProxy(this.veh); this.kind = kind; this.dmg = new Damage();
    this.impacts = []; this.crushV = 0; this.touch = 9; this.touching = false; this.body = null; this.ai = null; this.lastHit = null;
    this.move = (dx, dz) => { this.veh.pos[0] += dx; this.veh.pos[2] += dz; };
  }
  // keep the flat stand-in where the real car is
  mirror() { const b = this.body, v = this.veh, q = this.proxy.box; b.x = q.x; b.z = q.z; b.yaw = Math.atan2(q.vx, q.vz); b.vx = v.vel[0]; b.vz = v.vel[2]; b.wy = v.w[1]; b.sync(); }
}

export class Sim {
  constructor(params, nAI = 8) {
    if (!PUD.data) buildPuddles();
    this.params = params;
    this.player = new FullCar(params, 'player'); this.car = this.player.veh; this.proxy = this.player.proxy; this.impacts = this.player.impacts;
    this.car.reset(START.x, START.z, START.heading);
    this.proxy.sync();
    this.cars = [this.player];                    // every full-physics car in play
    this.pool = [];                               // spare ones for traffic that gets hit, made when first needed
    this.spare = 3;
    this.visible = () => false;
    this.walker = null; this.police = null;       // set by whoever builds them
    this.events = [];                             // what happened this step, for sound, picture and the police: hits, horns, a red light run
    this.traffic = new Traffic(this, nAI);
    this.time = 0; this.scrape = 0; this.scrapeAt = [0, 0, 0]; this.revT = 0; this.sigIn = false;
  }
  // a spare full-physics car for a rail car that was hit, or null when all are in use
  borrow() { if (this.pool.length) return this.pool.pop(); if (this.spare > 0) { this.spare--; return new FullCar(this.params, 'ai'); } return null; }
  giveBack(F) { const i = this.cars.indexOf(F); if (i >= 0) this.cars.splice(i, 1); if (F.body) F.body.full = null; F.body = null; F.ai = null; F.impacts.length = 0; this.pool.push(F); }

  // Driver input to the player's car. With the automatic gearbox, holding the brake at a standstill selects reverse.
  drive(inp, dt) {
    const car = this.car, c = car.ctl;
    // a hand on the keys or the stick gets steering help; the demo driver asks for a wheel angle outright
    if (inp.direct) { c.steer = inp.steer; car.hand = car.steer; } else c.steer = car.handSteer(inp.steer, !!inp.analog, dt);
    c.handbrake = inp.handbrake || 0;
    let thr = inp.throttle, brk = inp.brake;
    if (car.auto) {
      const v = car.speed;
      if (car.gearSel === -1) {
        if (thr > 0.3 && v > -0.8) { car.requestShift(1); } else { const t = thr; thr = brk; brk = t; }
        this.revT = 0;
      } else {
        if (car.gearSel === 0 && car.shiftT <= 0) car.requestShift(1);
        if (brk > 0.5 && thr < 0.05 && Math.abs(v) < 0.5) { this.revT += dt; if (this.revT > 0.4) { car.requestShift(-1); this.revT = 0; } } else this.revT = 0;
      }
    } else { if (inp.up) c.shiftUp = true; if (inp.down) c.shiftDown = true; }
    c.throttle = thr; c.brake = brk;
  }
  // The player's car left standing while they are on foot: held on its brakes.
  park() { const c = this.car.ctl; c.throttle = 0; c.brake = 1; c.handbrake = 1; c.steer = this.car.steerN; }

  step(dt = STEP) {
    this.time += dt; this.events.length = 0;               // events live until the next step: read them after this call, or before the next
    for (const C of this.cars) C.impacts.length = 0;       // the same goes for each car's list of contacts
    for (const C of this.cars) { C.veh.steerBias = C.dmg.pull; C.veh.powerScale = C.dmg.power; C.veh.step(dt); C.proxy.sync(); C.touch += dt; if (C.body) C.mirror(); }
    this.traffic.step(dt);
    this.collide(dt);
    this.redLight();
  }

  // Record a contact of car C (HIT holds what the solver just did to the first car of the pair; sign = -1 when C is
  // the second). The first touch of an impact decides its damage stage from the closing speed.
  note(C, kind, yc, other, sign = 1) {
    const car = C.veh, o = C.proxy.o, R = car.R, nx = HIT.nx * sign, nz = HIT.nz * sign;
    const dx = HIT.px - o[0], dy = yc - o[1], dz = HIT.pz - o[2], lx = dx * R[0] + dy * R[1] + dz * R[2], lz = dx * R[6] + dy * R[7] + dz * R[8];
    let st = -1, mph = 0;
    if (kind !== 'crate' && HIT.vn > 0.3) {
      if (C.touch > EPISODE) { mph = HIT.vn * MPH; st = C.dmg.hit(mph, lx, lz); C.lastHit = { st, mph, kind, t: this.time }; this.events.push({ type: 'hit', car: C, other, kind, st, mph, x: HIT.px, z: HIT.pz }); }
      C.touch = 0;
    }
    if (HIT.jn > 60 || st >= 0) C.impacts.push({ kind, j: HIT.jn, v: HIT.vn, st, mph, lx, ly: dx * R[3] + dy * R[4] + dz * R[5], lz, dx: nx * R[0] + nz * R[2], dz: nx * R[6] + nz * R[8], wx: HIT.px, wy: yc, wz: HIT.pz, body: other });
    if (C === this.player && HIT.vt > 1.2 && kind !== 'crate') { const s = clamp(HIT.vt / 9, 0, 1); if (s > this.scrape) { this.scrape = s; this.scrapeAt[0] = HIT.px; this.scrapeAt[1] = yc; this.scrapeAt[2] = HIT.pz; } }
  }

  collide(dt) {
    const T = this.traffic, cars = this.cars;
    for (const C of cars) { if (!C.touching) C.crushV *= 0.85; C.touching = false; }
    for (let i = 0; i < cars.length; i++) this.collideCar(cars[i], dt);              // may wake rail traffic, which joins the list
    for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) this.collidePair(cars[i], cars[j], dt);
    // ---- shoved flat bodies against the town and each other
    for (const o of T.bodies) {
      if (!o.awake || o.kin || o.full) continue;
      const ob = o.box, r = Math.max(o.hw, o.hl) + 0.3, mv = (mx, mz) => { o.x += mx; o.z += mz; o.sync(); };
      queryColliders(ob.x - r, ob.x + r, ob.z - r, ob.z + r, (c) => {
        let n;
        if (c.t === 0) { sbox.x = c.cx; sbox.z = c.cz; sbox.hu = c.hx; sbox.hv = c.hz; n = boxBox(ob, sbox); } else n = boxCircle(ob, c.x, c.z, c.r);
        if (n) resolve(o, null, 0.1, 0.4, mv);
      });
      for (const q of T.bodies) {
        if (q === o || q.full) continue; const dx = q.x - o.x, dz = q.z - o.z; if (dx * dx + dz * dz > 30) continue;
        if (!boxBox(ob, q.box)) continue;
        resolve(o, q, 0.1, 0.45, mv, (mx, mz) => { q.x += mx; q.z += mz; q.sync(); });
        if (q.kind === 'ai' && q.kin) T.crash(T.ai[q.idx]);
      }
    }
  }
  // crumple zone: a car is brought to rest at 40 g or more over up to about 0.45 m instead of in one step
  cap(C, dt) { return C.veh.d.m * Math.max(40 * 9.81, C.crushV * C.crushV / 0.9) * dt; }

  // One full-physics car against walls, bollards, posts and the quay chain, then against the flat bodies.
  collideCar(C, dt) {
    const px = C.proxy, T = this.traffic, cap = this.cap(C, dt);
    let b = px.sync();
    const lowY = px.o[1] + 0.12;
    queryColliders(b.x - 2.4, b.x + 2.4, b.z - 2.4, b.z + 2.4, (c) => {
      let n;
      if (c.t === 0) { sbox.x = c.cx; sbox.z = c.cz; sbox.hu = c.hx; sbox.hv = c.hz; n = boxBox(b, sbox); } else n = boxCircle(b, c.x, c.z, c.r);
      if (!n) return;
      const gy = baseY(M.px[0], M.pz[0]);
      if (lowY > gy + c.h) return;                        // the car is above it (airborne or on its roof somewhere odd)
      px.yc = gy + Math.min(0.46, c.h * 0.7);
      resolve(px, null, REST[c.kind], FRIC[c.kind], C.move, null, cap, 0.012, C.crushV > 2 ? REST[c.kind] * C.crushV : 0);
      if (HIT.vn > C.crushV) C.crushV = HIT.vn; C.touching = true;
      this.note(C, c.kind, px.yc, null);
      b = px.sync();
    });
    for (const o of T.bodies) {
      if (o.full) continue;                               // the stand-in of a full-physics car: that pair is handled car to car
      const dx = o.x - b.x, dz = o.z - b.z; if (dx * dx + dz * dz > 30) continue;
      if (!boxBox(b, o.box)) continue;
      if (o.kind === 'ai' && o.kin && T.wake(T.ai[o.idx])) continue;      // a rail car that is hit goes on to full physics; the pair pass below takes this contact
      px.yc = baseY(M.px[0], M.pz[0]) + Math.min(0.46, o.h * 0.7);
      resolve(px, o, o.kind === 'crate' ? 0.2 : 0.12, 0.45, C.move, (mx, mz) => { o.x += mx; o.z += mz; o.sync(); }, o.kind === 'crate' ? 1e12 : cap, 0.02, o.kind !== 'crate' && C.crushV > 2 ? 0.1 * C.crushV : 0);
      if (o.kind !== 'crate') { if (HIT.vn > C.crushV) C.crushV = HIT.vn; C.touching = true; }
      if (o.kind === 'ai') { if (o.kin) T.crash(T.ai[o.idx]); T.struck(T.ai[o.idx], HIT.vn * MPH); }
      if (HIT.jn > o.hit) o.hit = HIT.jn;
      this.note(C, o.kind, px.yc, o);
      b = px.sync();
    }
  }
  // Two full-physics cars against each other.
  collidePair(A, B, dt) {
    const a = A.proxy.box, b = B.proxy.box, dx = b.x - a.x, dz = b.z - a.z; if (dx * dx + dz * dz > 30) return;
    if (!boxBox(a, b)) return;
    const yc = baseY(M.px[0], M.pz[0]) + 0.46; A.proxy.yc = yc; B.proxy.yc = yc;
    const cv = Math.max(A.crushV, B.crushV);
    resolve(A.proxy, B.proxy, 0.12, 0.45, A.move, B.move, Math.min(this.cap(A, dt), this.cap(B, dt)), 0.02, cv > 2 ? 0.1 * cv : 0);
    if (HIT.vn > A.crushV) A.crushV = HIT.vn; if (HIT.vn > B.crushV) B.crushV = HIT.vn; A.touching = B.touching = true;
    this.note(A, B.kind, yc, B, 1); this.note(B, A.kind, yc, A, -1);
    A.proxy.sync(); B.proxy.sync();
  }

  // The player driving into the signalled junction against a red light: one event per crossing.
  redLight() {
    const N = NODES[SIGNAL_NODE], o = this.proxy.o, dx = o[0] - N[0], dz = o[2] - N[1], inside = Math.abs(dx) < 4.9 && Math.abs(dz) < 4.9;
    if (inside && !this.sigIn && this.sigFrom && Math.hypot(this.car.vel[0], this.car.vel[2]) > 2) {
      if (signalState(this.time, signalGroup(this.sigFrom)) === 'red') this.events.push({ type: 'redlight', x: o[0], z: o[2], from: this.sigFrom });
    }
    // which arm the car is on while outside the junction: the nearest of the four
    if (!inside) this.sigFrom = Math.abs(dx) > Math.abs(dz) ? (dx < 0 ? 'G' : 'I') : (dz < 0 ? 'J' : 'E');
    this.sigIn = inside;
  }

  // Put the player's car back on its wheels on the nearest lane.
  recover() {
    const car = this.car, o = this.proxy.o; let best = null, bs = 0, bd = 1e9; const t = [0, 0];
    for (const id in lanes) { const L = lanes[id]; for (let s = 2; s < L.len - 2; s += 2) { polyAt(L, s, t); const d = Math.hypot(t[0] - o[0], t[1] - o[2]); if (d < bd) { let clear = true; for (const q of this.traffic.bodies) if (Math.hypot(q.x - t[0], q.z - t[1]) < 6) { clear = false; break; } if (clear) { bd = d; best = L; bs = s; } } } }
    if (!best) return;
    polyAt(best, bs, t); car.reset(t[0], t[1], Math.atan2(best.dx, best.dz)); this.proxy.sync();
  }
}

// A driver that follows the lanes: the demo lap, the tests, and the police car on patrol and in pursuit. It asks for
// wheel angles directly (the car's own steering smoothing still applies, as it does to every input).
// who: the full-physics car it drives (the player's by default). urgent: a police car in pursuit, which does not wait
// at junctions or lights.
// a parked car that is still where it was parked (not one shoved out into the road)
export const atHome = (o) => !!o.home && Math.abs(o.x - o.home[0]) < 0.4 && Math.abs(o.z - o.home[1]) < 0.4;
export class Autopilot {
  constructor(sim, pace = 1, who = sim.player) { this.sim = sim; this.pace = pace; this.who = who; this.car = who.veh; this.px = who.proxy; this.urgent = false; this.side = 0; /* side: metres to the right of the route, to pass something stopped on it */ this.seg = null; this.s = 0; this.next = null; this.r = 12345; this.inp = { steer: 0, throttle: 0, brake: 0, handbrake: 0, direct: true }; this.t = [0, 0]; this.fixed = null; this.k = 0; this.agent = { b: { idx: -1 } }; this.wait = 0; this.stuck = 0; this.around = 0; this.blocker = null; this.backing = false; }
  rand() { this.r = (Math.imul(this.r, 1664525) + 1013904223) >>> 0; return this.r / 4294967296; }
  pick(P) { if (P.kind === 'conn') return lanes[P.node + P.to]; const opts = nodeConns[P.to].filter((c) => c.from === P.from); if (this.fixed && this.k < this.fixed.length) { const want = this.fixed[this.k++]; const c = opts.find((q) => q.to === want); if (c) return c; } return opts[Math.floor(this.rand() * opts.length)]; }
  // start on the lane nearest the car (or a named one)
  begin(laneId, route) {
    const o = this.px.o; this.fixed = route || null; this.k = 0;
    let best = null, bs = 0, bd = 1e9;
    if (laneId) { best = lanes[laneId]; const rx = o[0] - best.pts[0], rz = o[2] - best.pts[1]; bs = clamp(rx * best.dx + rz * best.dz, 0, best.len); }
    else for (const id in lanes) { const L = lanes[id]; if (Math.abs(angDiff(Math.atan2(L.dx, L.dz), this.car.heading)) > 1.2) continue; for (let s = 0; s < L.len; s += 1.5) { polyAt(L, s, this.t); const d = Math.hypot(this.t[0] - o[0], this.t[1] - o[2]); if (d < bd) { bd = d; best = L; bs = s; } } }
    for (const n in this.sim.traffic.resv) this.sim.traffic.resv[n].delete(this.agent);
    this.seg = best; this.s = bs; this.next = this.pick(best); this.stuck = 0; this.wait = 0;
  }
  ahead(dist, out) { let P = this.seg, s = this.s + dist; while (s > P.len) { s -= P.len; P = P === this.seg ? this.next : (P.kind === 'conn' ? lanes[P.node + P.to] : null); if (!P) { P = this.next; s = P.len; break; } } polyAt(P, s, out); return P; }
  update(dt) {
    const sim = this.sim, car = this.car, o = this.px.o, inp = this.inp, t = this.t, P = this.seg, mine = this.who === sim.player;
    // progress along the route
    if (car.gearSel < 1 && car.shiftT <= 0 && !this.backing) car.requestShift(1);      /* backing: whoever owns the car has it in reverse on purpose */
    let i = polyAt(P, this.s, t);
    for (let k = 0; k < 12 && i < P.n - 1; k++) { const sx = P.pts[i * 2 + 2] - P.pts[i * 2], sz = P.pts[i * 2 + 3] - P.pts[i * 2 + 1], l2 = sx * sx + sz * sz, u = ((o[0] - P.pts[i * 2]) * sx + (o[2] - P.pts[i * 2 + 1]) * sz) / l2; if (u > 1) { i++; this.s = Math.max(this.s, P.cum[i]); continue; } this.s = Math.max(this.s, P.cum[i] + clamp(u, 0, 1) * Math.sqrt(l2)); break; }
    if (this.s >= P.len - 0.1 || i >= P.n - 1) { if (P.kind === 'conn') sim.traffic.resv[P.node].delete(this.agent); this.seg = this.next; this.s = 0; this.next = this.pick(this.seg); }
    const seg = this.seg, v = Math.max(car.speed, 0), wetK = env.wet === 0 ? 1 : env.wet === 1 ? 0.74 : 0.66;
    // steering: pure pursuit, converted to the stick position that asks for that wheel angle
    const look = clamp(2.6 + 0.36 * v, 3.6, 12); this.ahead(look, t);
    // a driver ahead who has pulled in for the lights: go past on the crown of the road instead of sitting behind
    const pb = this.px.box, self = this.who.body; this.blocker = null; this.facing = false;
    if (this.urgent && seg.kind === 'lane') for (const a of sim.traffic.ai) {
      if (!a.aside || a.fx * pb.vx + a.fz * pb.vz < 0.5) continue;
      const ex = a.b.x - pb.x, ez = a.b.z - pb.z, f = ex * pb.vx + ez * pb.vz;
      if (f > -7 && f < 12 + v * 1.8 && Math.abs(ex * pb.ux + ez * pb.uz) < 3.2) { this.around = 0.6; break; }
    }
    if (this.around > 0) this.around -= dt;
    const side = this.side + (this.around > 0 ? 1.65 : 0);
    const rx = -Math.cos(car.heading) * side, rz = Math.sin(car.heading) * side; t[0] += rx; t[1] += rz;
    const tx = t[0] - o[0], tz = t[1] - o[2], td = Math.hypot(tx, tz) || 1, alpha = angDiff(Math.atan2(tx, tz), car.heading);
    const want = Math.atan(2 * car.d.L * Math.sin(alpha) / td);
    // the car's steering follows a command late, so the driver leads it: ask for more than is wanted by twice the
    // gap between what is wanted and where the wheels are now, which makes them arrive three times sooner
    const ask = want / car.d.lock; inp.steer = clamp(ask + (ask - car.steerN) * 2, -1, 1);
    // speed: lane limit, slower for the bend ahead, stop for traffic and the zebra
    const cp = this.cornerPace || this.pace;                 // junctions can be taken at a different pace from the straights
    let lim = seg.limit * (seg.kind === 'lane' ? this.pace * 1.1 : cp * wetK);
    const toEnd = seg.len - this.s;
    if (seg.kind === 'lane' && this.next) { const vc = this.next.limit * cp * wetK; lim = Math.min(lim, Math.sqrt(vc * vc + 2 * 2.2 * wetK * Math.max(0, toEnd - 2))); if (toEnd < 30 && nodeConns[seg.to].length > 2 && !this.urgent) {
        const R = sim.traffic.resv[seg.to], T = sim.traffic, sig = seg.to === SIGNAL_NODE, red = sig && !mayGo(sim.time, seg.from, toEnd - 1.5, v);
        if (!R.has(this.agent)) {
          let stop = red || T.mustYield({ seg, next: this.next, s: this.s, v, state: 'drive', b: this.agent.b }, mine) || !T.canEnter(this.agent, this.next);
          if (stop) { this.wait += dt; if (!red && this.wait > 4 && !T.junctionBusy(seg.to, this.agent) && T.canEnter(this.agent, this.next)) stop = false; } else this.wait = 0;
          if (stop) lim = Math.min(lim, Math.sqrt(2 * 2.5 * Math.max(0, toEnd - (seg.giveWay || sig ? 1.5 : 3.2)))); else if (toEnd < 8 + v * 1.6) { R.set(this.agent, this.next); this.wait = 0; }
        }
      } }
    if (this.urgent && seg.kind === 'lane' && this.next && toEnd < 30 && nodeConns[seg.to].length > 2) {
      // Lights and siren do not make a junction empty. An urgent driver does not wait for a give-way line or a red
      // light, but it does wait for anyone already crossing its path, and it claims the junction early so that
      // drivers still approaching hold back for it.
      const T = sim.traffic, R = T.resv[seg.to];
      if (!R.has(this.agent)) { if (T.canEnter(this.agent, this.next)) { if (toEnd < 12 + v * 2) R.set(this.agent, this.next); } else lim = Math.min(lim, Math.sqrt(2 * 3 * Math.max(0, toEnd - 1.5))); }
    }
    // in the wet, take the swerve round parked cars slowly enough that the tyres can do it
    if (seg.kind === 'lane' && seg.zones && (env.wet || this.urgent)) { const vz = env.wet === 0 ? 11 : env.wet === 1 ? 8.8 : 8; for (const z of seg.zones) { const d0 = z[0] - 6 - this.s; if (this.s < z[1] && d0 < 45) lim = Math.min(lim, d0 <= 0 ? vz : Math.sqrt(vz * vz + 2 * 1.5 * wetK * d0)); } }
    if (seg.kind === 'lane') { const dn = sim.traffic.narrowStop(seg, this.s, v, null, false); if (dn < 1e8 && v * v < 2 * 2.4 * wetK * Math.max(dn - 2.5, 0.05) + 1) lim = Math.min(lim, Math.sqrt(2 * 2.2 * wetK * Math.max(0, dn - 2.5))); }
    if (sim.traffic.zebraBusy && (seg.id === 'DE' || seg.id === 'ED')) { const d = (-33 - o[0]) * seg.dx - 4.6; if (d > -1 && d < 40) lim = Math.min(lim, Math.sqrt(2 * 2.5 * Math.max(0, d))); }
    // anything on the route ahead
    // Someone else's car on a calm drive (the police car on patrol) stops well back from a car left standing in the
    // lane, as the town's drivers do: a car cannot move sideways without moving forward, so going round it needs room.
    // It also holds well back from a driver coming the other way in its own lane (someone going round a parked car),
    // so that they have room to finish and get back to their side.
    const W = sim.walker, afoot = !!W && W.state !== 'drive' && !mine, calm = !mine && !this.urgent && seg.kind === 'lane', roomy = calm && toEnd > 14;
    const empty = !!W && W.state === 'foot' && Math.abs(sim.car.vel[0]) + Math.abs(sim.car.vel[2]) < 0.3;
    // Moving over to a wider line (to pass something), the car is not on that line yet: near the car the look ahead
    // follows where the car really is, so its own corner is not swung into what it is going round.
    this.ahead(0, t); const ux = -Math.cos(car.heading), uz = Math.sin(car.heading), cur = (o[0] - t[0]) * ux + (o[2] - t[1]) * uz, lag = side > 0.5 && side - cur > 0.3;
    for (let d = 3; d < Math.max(calm ? 21 : 0, 8 + v * 2 + v * v / 6); d += 1.5) {
      const on = this.ahead(d, t), k = lag ? cur + (side - cur) * Math.min(1, d / (5 + 0.9 * v)) : side;      /* it gets across in about 5 m at a crawl, further the faster it goes */ t[0] += ux * k; t[1] += uz * k; let hit = null;
      for (const q of sim.traffic.bodies) { if (q.kind === 'crate' || q === self) continue; const dx = t[0] - q.x, dz = t[1] - q.z; if (dx * dx + dz * dz > 12) continue; const qb = q.box; if (Math.abs(dx * qb.ux + dz * qb.uz) < qb.hu + 0.9 && Math.abs(dx * qb.vx + dz * qb.vz) < qb.hv + 0.8) { hit = q; break; } }
      // the player's car has no stand-in among the bodies: anyone else's driver looks for it directly
      if (!hit && !mine && !this.ignorePlayer) { const q = sim.proxy.box, dx = t[0] - q.x, dz = t[1] - q.z; if (Math.abs(dx * q.ux + dz * q.uz) < q.hu + 0.9 && Math.abs(dx * q.vx + dz * q.vz) < q.hv + 0.8) hit = { vx: sim.car.vel[0], vz: sim.car.vel[2], player: true }; }
      // the player on foot: nobody drives at a person
      if (!hit && afoot) { const dx = t[0] - W.x, dz = t[1] - W.z; if (dx * dx + dz * dz < 2.2) hit = { vx: W.vel[0], vz: W.vel[2], person: true }; }
      if (hit) {
        const vo = Math.max(0, hit.vx * pb.vx + hit.vz * pb.vz), left = roomy && (hit.player ? empty : hit.kin === false && !atHome(hit));      // left: left standing there, nobody driving it
        const facing = calm && on === seg && !left && hit.yaw !== undefined && hit.kind !== 'parked' && Math.sin(hit.yaw) * pb.vx + Math.cos(hit.yaw) * pb.vz < -0.5, back = left ? 10 : facing ? 16.5 : 4.5;
        lim = Math.min(lim, Math.sqrt(vo * vo + 2 * 2.6 * wetK * Math.max(0, d - back)));
        if (vo < 0.3 && d < back + 4.5) { this.blocker = hit; this.facing = facing; }       // blocker: what is standing in the way, for whoever drives this car
        break;
      }
    }
    const err = lim - v;
    // brake no harder than the road will take: there is no ABS, and locked front wheels do not steer
    const bmax = car.assists ? 1 - 0.25 * Math.min(1, Math.abs(ask)) : (env.wet === 0 ? 0.64 : env.wet === 1 ? 0.4 : 0.34) * (1 - 0.35 * Math.min(1, Math.abs(ask)));   // with anti-lock the pedal can go to the floor
    inp.throttle = clamp(err * 0.45 + (lim > 1 ? 0.1 : 0), 0, 0.85); inp.brake = err < -0.4 ? clamp(-err * 0.22, 0, bmax) : (lim < 0.3 && v < 0.6 ? 0.3 : 0);
    if (inp.brake > 0) inp.throttle = 0;
    else { const spin = Math.max(car.wheels[0].slipRatio, car.wheels[1].slipRatio); if (spin > 0.2) inp.throttle *= clamp(1 - (spin - 0.2) * 1.6, 0.35, 1); }   // feather it when the fronts spin
    // pushing against something and getting nowhere: the caller puts the car back on the road
    if (inp.throttle > 0.3 && Math.abs(car.speed) < 0.35) this.stuck += dt; else this.stuck = Math.max(0, this.stuck - dt * 2);
    return inp;
  }
}
