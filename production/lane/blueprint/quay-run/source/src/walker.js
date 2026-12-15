// The player on foot, and getting in and out of the car. Third person only: the camera follows the walker the
// way it follows the car. Pure logic, stepped at 120 Hz like everything else; the picture is drawn elsewhere.
//
// One button does it. On foot beside the car: walk to the door, open it, sit, close it, drive. In the car and
// stopped: open, step out, close. Getting in can be called off by moving away until the moment of sitting down.
// From the wrong side the player either gets in through the passenger door and slides across (the default) or
// walks round to the driver's door (a setting).
import { queryColliders, groundY, baseY } from './world.js';
import { clamp, clamp01, angDiff, approach, smoothstep, lerp } from './util.js';

export const WALK = 1.7, RUN = 4.3, TURN = 2.9;          // m/s, m/s, rad/s on the keys
export const T_IN = { open: 0.4, sit: 0.75, close: 0.4, slide: 0.55 };   // seconds for each part of getting in
export const T_OUT = { open: 0.4, out: 0.65, close: 0.4 };
const REACH = 2.4;            // m/s: the last steps to the door are walked for the player
const DOOR_RANGE = 2.2;       // how near a door the button works, metres
const R = 0.28;               // the walker's radius
const SEAT = [-0.36, -0.14], SEAT_L = [0.36, -0.14];     // driver's seat (on the right: right-hand drive) and passenger seat, car frame (x left, z forward)
const STAND = 0.2;            // where one stands at a door: this far forward of the car's middle
const hw = 0.82, hl = 1.98;   // the car's half width and half length

export class Walker {
  constructor(sim) {
    this.sim = sim; this.x = 0; this.z = 0; this.y = 0; this.heading = 0; this.v = 0;
    this.state = 'drive';     // drive | foot | in | out
    this.phase = ''; this.t = 0; this.total = 0; this.side = -1;      // side of the door in use: -1 the driver's (right), +1 the passenger's
    this.door = [0, 0];       // how far open each front door is, 0..1: [driver's, passenger's]
    this.sit = 1;             // 0 standing outside .. 1 in the seat (the picture and the camera blend on this)
    this.seatX = SEAT[0];     // where across the car the person is while inside
    this.moving = 0; this.gait = 0;                                   // 0 still, 1 walking, 2 running; walk cycle phase
    this.route = null;        // walking round the car: points still to pass
    this.last = null;         // { what: 'in' | 'out' | 'cancel', secs, side, how } of the last finished change
    // what the camera needs of anything it follows
    this.pos = [0, 0, 0]; this.vel = [0, 0, 0]; this.speed = 0; this.yawRate = 0; this.bodySlip = 0; this.steer = 0; this.accLat = 0; this.rideH = 0.95; this.wheels = [];
    this.focus = { pos: [0, 0, 0], vel: [0, 0, 0], heading: 0, speed: 0, yawRate: 0, bodySlip: 0, steer: 0, accLat: 0, rideH: 0, wheels: [] };
  }
  get onFoot() { return this.state !== 'drive'; }
  // a point in the car's frame (x to its left, z forward) in the world
  carPoint(lx, lz, out) { const b = this.sim.proxy.box; out[0] = b.x + b.ux * lx + b.vx * lz; out[1] = b.z + b.uz * lx + b.vz * lz; return out; }
  doorPoint(side, out) { return this.carPoint(side * (hw + 0.55), STAND, out); }
  carHeading() { const b = this.sim.proxy.box; return Math.atan2(b.vx, b.vz); }
  // is there room to stand at that door? (a wall or another car hard against the side blocks it)
  doorClear(side) { const p = this.doorPoint(side, T1); return !this.blockedAt(p[0], p[1], 0.24); }
  blockedAt(x, z, r) {
    let hit = false;
    queryColliders(x - r - 0.1, x + r + 0.1, z - r - 0.1, z + r + 0.1, (c) => { if (c.h < 0.35) return; if (c.t === 0) { if (x > c.x0 - r && x < c.x1 + r && z > c.z0 - r && z < c.z1 + r) hit = true; } else if ((x - c.x) ** 2 + (z - c.z) ** 2 < (c.r + r) ** 2) hit = true; });
    if (hit) return true;
    for (const o of this.sim.traffic.bodies) { if (o.kind === 'crate' && o.h < 0.5) continue; const B = o.box, dx = x - B.x, dz = z - B.z; if (dx * dx + dz * dz > 16) continue; if (Math.abs(dx * B.ux + dz * B.uz) < B.hu + r && Math.abs(dx * B.vx + dz * B.vz) < B.hv + r) return true; }
    return false;
  }

  // ---- the button --------------------------------------------------------------------------------------------
  // opt.round: from the wrong side, walk round to the driver's door instead of sliding across.
  // Returns a short reason when nothing happens, or null when it starts.
  press(opt = {}) {
    const car = this.sim.car;
    if (this.state === 'drive') {
      if (Math.hypot(car.vel[0], car.vel[2]) > 0.6) return 'Stop the car first';
      const side = this.doorClear(-1) ? -1 : this.doorClear(1) ? 1 : 0;
      if (!side) return 'No room to open a door here';
      this.state = 'out'; this.side = side; this.total = 0; this.seatX = SEAT[0]; this.sit = 1;
      this.go(side === 1 ? 'slide' : 'open');
      return null;
    }
    if (this.state !== 'foot') return 'busy';
    if (Math.hypot(car.vel[0], car.vel[2]) > 1) return 'The car is moving';
    const d0 = this.doorPoint(-1, T1), dr = Math.hypot(d0[0] - this.x, d0[1] - this.z), d1 = this.doorPoint(1, T2), dl = Math.hypot(d1[0] - this.x, d1[1] - this.z);
    if (Math.min(dr, dl) > DOOR_RANGE) return 'Too far from the car';
    let side = dr <= dl ? -1 : 1;
    if (side === -1 && !this.doorClear(-1)) side = 1; else if (side === 1 && !this.doorClear(1)) side = -1;
    if (!this.doorClear(side)) return 'No room to open a door here';
    this.state = 'in'; this.total = 0; this.wrong = side === 1; this.how = side === -1 ? 'driver door' : opt.round && this.doorClear(-1) ? 'walk round' : 'slide across';
    if (side === 1 && this.how === 'walk round') {
      // round the nearer end of the car to the driver's door
      const front = this.localZ() > STAND, e = front ? hl + 0.75 : -(hl + 0.75);
      this.route = [[hw + 0.75, e], [-(hw + 0.75), e]]; this.side = -1; this.go('round');
    } else { this.side = side; this.go('reach'); }
    return null;
  }
  localZ() { const b = this.sim.proxy.box; return (this.x - b.x) * b.vx + (this.z - b.z) * b.vz; }
  go(phase) { this.phase = phase; this.t = 0; }
  finish(what) { this.last = { what, secs: this.total, side: this.side === -1 ? 'right' : 'left', how: this.how || 'driver door', t: this.sim.time }; }

  // ---- one physics step --------------------------------------------------------------------------------------
  // inp: { stick, moveX, moveY, fwd, turn, run } from Input.stepWalk(); camYaw: where the camera looks (for the stick).
  step(dt, inp, camYaw) {
    const car = this.sim.car, px = this.x, pz = this.z, ph = this.heading;
    const di = this.side === -1 ? 0 : 1;
    if (this.state === 'foot') { this.walk(dt, inp, camYaw); for (let i = 0; i < 2; i++) if (this.door[i] > 0) this.door[i] = Math.max(0, this.door[i] - dt / T_IN.close); }   // a door left ajar by a change of mind swings shut
    else if (this.state === 'in') {
      this.total += dt; this.t += dt;
      // moving away calls it off, until the moment of sitting down
      const away = this.wantsAway(inp, camYaw);
      if (away && (this.phase === 'round' || this.phase === 'reach' || this.phase === 'open')) { this.state = 'foot'; this.phase = 'cancel'; this.route = null; this.finish('cancel'); }
      else if (this.phase === 'round') {
        const w = this.carPoint(this.route[0][0], this.route[0][1], T1);
        if (this.walkTo(dt, w[0], w[1], WALK * 1.15) < 0.25) { this.route.shift(); if (!this.route.length) { this.route = null; this.go('reach'); } }
      } else if (this.phase === 'reach') {
        const d = this.doorPoint(this.side, T1);
        if (this.walkTo(dt, d[0], d[1], REACH) < 0.06 || this.t > 2.5) { this.x = d[0]; this.z = d[1]; this.v = 0; this.go('open'); }
      } else if (this.phase === 'open') {
        this.face(dt, this.carHeading() + this.side * Math.PI / 2 + Math.PI);        // turn to face the car
        this.door[di] = smoothstep(0, 1, this.t / T_IN.open); this.stick(this.side * (hw + 0.55), STAND, 0);
        if (this.t >= T_IN.open) { this.door[di] = 1; this.go('sit'); }
      } else if (this.phase === 'sit') {
        const k = smoothstep(0, 1, this.t / T_IN.sit), sx = this.side === -1 ? SEAT[0] : SEAT_L[0];
        this.sit = k; this.seatX = sx; this.stick(lerp(this.side * (hw + 0.55), sx, k), lerp(STAND, SEAT[1], k), k);
        if (this.t >= T_IN.sit) { this.sit = 1; this.go(this.side === 1 ? 'slide' : 'close'); }
      } else if (this.phase === 'slide') {
        // across the seats to the wheel, pulling the passenger door shut on the way
        const k = smoothstep(0, 1, this.t / T_IN.slide); this.seatX = lerp(SEAT_L[0], SEAT[0], k); this.door[1] = 1 - smoothstep(0, 1, this.t / T_IN.close); this.stick(this.seatX, SEAT[1], 1);
        if (this.t >= Math.max(T_IN.slide, T_IN.close)) { this.door[1] = 0; this.seatX = SEAT[0]; this.state = 'drive'; this.phase = ''; this.finish('in'); }
      } else if (this.phase === 'close') {
        this.door[di] = 1 - smoothstep(0, 1, this.t / T_IN.close); this.stick(SEAT[0], SEAT[1], 1);
        if (this.t >= T_IN.close) { this.door[di] = 0; this.state = 'drive'; this.phase = ''; this.finish('in'); }
      }
    } else if (this.state === 'out') {
      this.total += dt; this.t += dt;
      if (this.phase === 'slide') {                                                   // the driver's side is blocked: out through the other door
        const k = smoothstep(0, 1, this.t / T_IN.slide); this.seatX = lerp(SEAT[0], SEAT_L[0], k); this.stick(this.seatX, SEAT[1], 1);
        if (this.t >= T_IN.slide) this.go('open');
      } else if (this.phase === 'open') {
        this.door[di] = smoothstep(0, 1, this.t / T_OUT.open); this.stick(this.seatX, SEAT[1], 1);
        if (this.t >= T_OUT.open) { this.door[di] = 1; this.go('stepout'); }
      } else if (this.phase === 'stepout') {
        const k = smoothstep(0, 1, this.t / T_OUT.out); this.sit = 1 - k;
        this.stick(lerp(this.seatX, this.side * (hw + 0.55), k), lerp(SEAT[1], STAND, k), 1 - k); this.heading = this.carHeading() + this.side * Math.PI / 2 * k;
        if (this.t >= T_OUT.out) { this.sit = 0; this.go('close'); }
      } else if (this.phase === 'close') {
        this.door[di] = 1 - smoothstep(0, 1, this.t / T_OUT.close); this.stick(this.side * (hw + 0.55), STAND, 0);
        if (this.t >= T_OUT.close) { this.door[di] = 0; this.state = 'foot'; this.phase = ''; this.v = 0; this.finish('out'); }
      }
    } else { this.stick(SEAT[0], SEAT[1], 1); this.sit = 1; this.seatX = SEAT[0]; this.door[0] = this.door[1] = 0; }
    // what moved, for the camera and for anyone watching for a person in the road
    if (dt > 0) { this.vel[0] = (this.x - px) / dt; this.vel[2] = (this.z - pz) / dt; this.yawRate = angDiff(this.heading, ph) / dt; }
    this.speed = Math.hypot(this.vel[0], this.vel[2]);
    this.moving = this.state === 'drive' || this.sit > 0.5 ? 0 : this.speed > 2.6 ? 2 : this.speed > 0.25 ? 1 : 0;
    this.gait += dt * this.speed * 3.4;
    this.pos[0] = this.x; this.pos[1] = this.y + this.rideH; this.pos[2] = this.z;
    // the camera's subject: the walker outside, the car once seated, a blend while getting in or out
    const f = this.focus, k = this.state === 'drive' ? 1 : smoothstep(0.15, 1, this.sit), cp = car.pos;
    f.pos[0] = lerp(this.x, cp[0], k); f.pos[1] = lerp(this.pos[1], cp[1], k); f.pos[2] = lerp(this.z, cp[2], k);
    f.vel[0] = lerp(this.vel[0], car.vel[0], k); f.vel[1] = 0; f.vel[2] = lerp(this.vel[2], car.vel[2], k);
    f.heading = this.heading + angDiff(car.heading, this.heading) * k; f.speed = lerp(this.speed, car.speed, k); f.yawRate = lerp(this.yawRate, car.yawRate, k);
    f.bodySlip = car.bodySlip * k; f.steer = car.steer * k; f.accLat = car.accLat * k; f.rideH = lerp(this.rideH, car.rideH, k); f.wheels = k > 0.5 ? car.wheels : this.wheels; f.k = k;
  }
  // put the walker at a place in the car's frame; down: 0 standing on the road .. 1 sitting in the seat
  stick(lx, lz, down) { const p = this.carPoint(lx, lz, T1); this.x = p[0]; this.z = p[1]; this.y = lerp(groundY(p[0], p[1]), baseY(p[0], p[1]) - 0.42, down); if (down > 0.5) this.heading = this.carHeading(); }
  face(dt, h) { this.heading += angDiff(h, this.heading) * Math.min(1, dt * 12); }
  // walk straight at a point; returns the distance left
  walkTo(dt, tx, tz, speed) {
    const dx = tx - this.x, dz = tz - this.z, d = Math.hypot(dx, dz); if (d < 1e-4) return 0;
    this.face(dt, Math.atan2(dx, dz)); const s = Math.min(d, speed * dt); this.x += dx / d * s; this.z += dz / d * s; this.y = groundY(this.x, this.z);
    return d - s;
  }
  // is the player asking to move away from the car?
  wantsAway(inp, camYaw) {
    if (!inp) return false;
    const b = this.sim.proxy.box, tx = b.x - this.x, tz = b.z - this.z, td = Math.hypot(tx, tz) || 1;
    if (inp.stick) { const m = Math.hypot(inp.moveX, inp.moveY); if (m < 0.5) return false; const a = camYaw + Math.atan2(-inp.moveX, -inp.moveY); return (Math.sin(a) * tx + Math.cos(a) * tz) / td < -0.2; }
    if (inp.fwd < 0) return (Math.sin(this.heading) * tx + Math.cos(this.heading) * tz) / td > -0.2;          // stepping back from a car one is facing
    if (inp.fwd > 0) return (Math.sin(this.heading) * tx + Math.cos(this.heading) * tz) / td < -0.2;          // walking on, away from it
    return false;
  }
  // free walking. Keys: forward and back, turning on the spot. Stick: go where it points, seen from the camera.
  walk(dt, inp, camYaw) {
    let want = 0;
    if (inp && inp.stick) {
      const m = Math.min(1, Math.hypot(inp.moveX, inp.moveY));
      if (m > 0.12) { this.face(dt, camYaw + Math.atan2(-inp.moveX, -inp.moveY)); want = m * (inp.run ? RUN : WALK); }
    } else if (inp) { this.heading += inp.turn * TURN * dt; want = inp.fwd > 0 ? (inp.run ? RUN : WALK) : inp.fwd < 0 ? -1.1 : 0; }
    this.v = approach(this.v, want, dt * 14);
    let x = this.x + Math.sin(this.heading) * this.v * dt, z = this.z + Math.cos(this.heading) * this.v * dt;
    // keep out of walls, posts, the quay chain and every vehicle
    for (let it = 0; it < 2; it++) {
      queryColliders(x - R - 0.2, x + R + 0.2, z - R - 0.2, z + R + 0.2, (c) => {
        if (c.h < 0.35) return;
        if (c.t === 0) { const qx = clamp(x, c.x0, c.x1), qz = clamp(z, c.z0, c.z1); let dx = x - qx, dz = z - qz, d = Math.hypot(dx, dz);
          if (d < 1e-6) { const l = x - c.x0, r = c.x1 - x, n = z - c.z0, f = c.z1 - z, m = Math.min(l, r, n, f); if (m === l) x = c.x0 - R; else if (m === r) x = c.x1 + R; else if (m === n) z = c.z0 - R; else z = c.z1 + R; }
          else if (d < R) { x = qx + dx / d * R; z = qz + dz / d * R; } }
        else { const dx = x - c.x, dz = z - c.z, d = Math.hypot(dx, dz), rr = c.r + R; if (d < rr && d > 1e-6) { x = c.x + dx / d * rr; z = c.z + dz / d * rr; } }
      });
      const out = (B) => { const dx = x - B.x, dz = z - B.z, lu = dx * B.ux + dz * B.uz, lv = dx * B.vx + dz * B.vz; if (Math.abs(lu) < B.hu + R && Math.abs(lv) < B.hv + R) { const pu = B.hu + R - Math.abs(lu), pv = B.hv + R - Math.abs(lv); if (pu < pv) { const s = lu >= 0 ? 1 : -1; x += B.ux * pu * s; z += B.uz * pu * s; } else { const s = lv >= 0 ? 1 : -1; x += B.vx * pv * s; z += B.vz * pv * s; } } };
      for (const C of this.sim.cars) if (!C.body) out(C.proxy.box);
      for (const o of this.sim.traffic.bodies) { if (o.h < 0.5) continue; const dx = x - o.x, dz = z - o.z; if (dx * dx + dz * dz < 16) out(o.box); }
    }
    this.x = x; this.z = z; this.y = groundY(x, z);
  }
  // straight into the driving seat, no animation (the demo lap, the scripted drives)
  seat() { this.state = 'drive'; this.phase = ''; this.route = null; this.sit = 1; this.seatX = SEAT[0]; this.door[0] = this.door[1] = 0; this.v = 0; }
  // put the walker down beside the car (used by tests and by "back on the road" while on foot)
  placeBeside(side = -1, dist = 0.55) { const p = this.carPoint(side * (hw + dist), STAND, T1); this.x = p[0]; this.z = p[1]; this.y = groundY(p[0], p[1]); this.heading = this.carHeading() + side * Math.PI / 2 + Math.PI; this.state = 'foot'; this.phase = ''; this.sit = 0; this.v = 0; this.door[0] = this.door[1] = 0; }
}
const T1 = [0, 0], T2 = [0, 0];
