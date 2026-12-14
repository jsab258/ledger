// One police car and a basic chase. A fictional town police: no real force, crest or livery anywhere.
//
// The car is the same car as the player's, on the same physics and the same settings: it cannot outrun what the
// player's car can do. It patrols the lanes like any driver. A chase starts from the test button, or when the
// player is reckless where it can see: hitting a car, running the red light, or speeding past it. In a chase it
// drives the lanes without waiting at junctions, heads straight for the player when the way is clear, tries to
// stay close, and gives a light nudge when it can.
//   Escape: stay out of its sight for 20 seconds. Out of sight it searches round the last place it saw the
//           player, in an area that shrinks as the seconds run out.
//   Caught: stopped within reach of the police car for 3 seconds, or the player's car will not drive on, or the
//           police car held up in plain sight within 40 m of a stopped player for 6 seconds, or (on foot) within
//           8 m of it for 3 seconds. It comes for a person by the road and stops level with them; it never
//           drives at them.
// When the player comes past the other way it turns round in the road. On patrol it has a driver's manners: it
// waits behind a car left standing in its lane until the other side is clear and then goes round, makes room when
// it has stopped too close to one, looks behind before backing, and, boxed in for good with nobody watching,
// is put down on another road like any other driver who gives up.
import { FullCar, Autopilot, atHome } from './sim.js';
import { Body2D } from './collide.js';
import { lanes, nodeConns, polyAt, NODES, ROUND, narrowAt, GIVE_UP_S } from './traffic.js';
import { wallBetween } from './camworld.js';
import { env, sdBlocks } from './world.js';
import { clamp, angDiff, MPH } from './util.js';

export const ESCAPE_S = 20, CAUGHT_S = 3, SIGHT_M = 75, REACH_M = 9, FOOT_M = 8, SPEEDING_MPH = 45, SEARCH_M = 90, HELD_M = 40, HELD_S = 6;
const NUDGE_EVERY = 6;          // seconds between nudges
// In pursuit it is quick on the straights (same car, same power) but careful: it takes a bend at a little under
// half the sideways grip the car has (CORNER_G, m/s2 on a dry road) and brakes early for it (A_PLAN). That is where
// a player who brakes late and corners hard gets away. Both numbers were set against the demo driver at three
// levels of pace (test/partb.mjs), not by hand: they are the first thing to retune once a person has driven it.
const PATROL_PACE = 0.8, CHASE_PACE = 1.75, CORNER_PACE = 1.15, CORNER_G = 4.0, A_PLAN = 3;      // A_PLAN: the braking it plans with, m/s2 on a dry road (the car can do about 10)
const adj = {}; for (const id in lanes) { const L = lanes[id]; (adj[L.from] = adj[L.from] || []).push(L.to); }
// the nodes to pass, in order, from one node to another (fewest junctions)
function path(from, to) {
  if (from === to) return [];
  const prev = { [from]: null }, q = [from];
  while (q.length) { const n = q.shift(); for (const m of adj[n]) { if (m in prev) continue; prev[m] = n; if (m === to) { const out = []; for (let k = to; k !== from; k = prev[k]) out.unshift(k); return out; } q.push(m); } }
  return [];
}
function nearestNode(x, z) { let best = null, bd = 1e9; for (const k in NODES) { const d = Math.hypot(NODES[k][0] - x, NODES[k][1] - z); if (d < bd) { bd = d; best = k; } } return best; }
function nearestLane(x, z, heading) {
  let best = null, bd = 1e9; const t = [0, 0];
  for (const id in lanes) { const L = lanes[id]; if (heading != null && Math.abs(angDiff(Math.atan2(L.dx, L.dz), heading)) > 1.6) continue; for (let s = 0; s < L.len; s += 2) { polyAt(L, s, t); const d = Math.hypot(t[0] - x, t[1] - z); if (d < bd) { bd = d; best = L; } } }
  return best;
}

export class Police {
  // start: [x, z, heading] of where the car begins its patrol
  constructor(sim, start = [1.65, -112, 0]) {
    this.sim = sim; this.F = new FullCar(sim.params, 'police');
    const v = this.F.veh; v.reset(start[0], start[1], start[2]); v.auto = true; v.assists = 1; this.F.proxy.sync();
    // its stand-in among the flat bodies, so traffic sees it and gives it room
    const b = new Body2D(start[0], start[1], start[2], 0.82, 1.98, sim.car.d.m, 1.55); b.kind = 'police'; b.kin = true; b.awake = true; b.full = this.F; b.style = 0; b.colour = 0;
    this.F.body = b; this.F.mirror(); sim.traffic.bodies.push(b); sim.cars.push(this.F); sim.police = this;
    this.auto = new Autopilot(sim, PATROL_PACE, this.F); this.auto.r = 99991; this.auto.begin();
    this.state = 'patrol';              // patrol | chase | done (a pause after a chase)
    this.lights = false; this.sees = false; this.dist = 1e9; this.lost = 0; this.chaseT = 0; this.near = 0; this.cool = 0; this.nudgeCool = 0; this.nudges = 0;
    this.seen = { x: 0, z: 0, vx: 0, vz: 0 }; this.why = ''; this.result = null; this.log = []; this.plan = 0; this.direct = false; this.stuck = 0; this.avoid = 0; this.back = 0; this.backSteer = 0; this.backAt = -99; this.trail = []; this.at = 0; this.upTo = 0; this.block = 0; this.passT = 0; this.passDir = 1; this.pv = 0; this.pa = 0; this.nudgeT = 0; this.held = 0; this.turn = null; this.turnCool = 0; this.turns = 0; this.pass = null; this.passes = 0; this.faceT = 0; this.backAlign = null; this.stillT = 0; this.moved = 0;
    this.inp = { steer: 0, throttle: 0, brake: 0, handbrake: 0, direct: true };
  }
  // where the player is: the car, or the person once they are out of it
  target(out) { const s = this.sim, W = s.walker; if (W && W.state === 'foot') { out.x = W.x; out.z = W.z; out.vx = W.vel[0]; out.vz = W.vel[2]; out.foot = true; } else { const o = s.proxy.box, v = s.car.vel; out.x = o.x; out.z = o.z; out.vx = v[0]; out.vz = v[2]; out.foot = false; } return out; }
  // The test button: start a chase now. If the police car cannot see the player it is first put on the road about
  // 40 m behind them, in sight, so there is something to run from.
  test() {
    if (this.state !== 'patrol') return false; this.cool = 0;
    const T = this.target(TGT), q = this.F.proxy.box;
    if (!(Math.hypot(T.x - q.x, T.z - q.z) < 60 && wallBetween(q.x, q.z, T.x, T.z, 0) < 0)) {
      const sp = Math.hypot(T.vx, T.vz), fx = sp > 1 ? T.vx / sp : this.sim.proxy.box.vx, fz = sp > 1 ? T.vz / sp : this.sim.proxy.box.vz, t = [0, 0]; let best = null, bs = 0, bc = 1e9;
      for (const id in lanes) { const L = lanes[id]; for (let s = 3; s < L.len - 3; s += 3) {
        polyAt(L, s, t); const dx = t[0] - T.x, dz = t[1] - T.z, d = Math.hypot(dx, dz); if (d < 22 || d > 70) continue;
        let c = Math.abs(d - 40) + ((dx * fx + dz * fz) / d > -0.3 ? 40 : 0) + ((L.dx * -dx + L.dz * -dz) / d < 0.5 ? 30 : 0);        // behind them, and facing them
        if (s > L.len - 24) c += 25;                                                                    // not dropped at speed on top of a junction
        if (wallBetween(t[0], t[1], T.x, T.z, 0) >= 0) c += 60;
        if (c >= bc) continue;
        // room to appear in: nothing within 7 m, and no car in this lane or out on the crown over the next 45 m
        // (a driver going round something would meet it head on)
        let free = true; for (const o of this.sim.traffic.bodies) { if (o === this.F.body) continue; const ox = o.x - t[0], oz = o.z - t[1], f = ox * L.dx + oz * L.dz, l = oz * L.dx - ox * L.dz; if (ox * ox + oz * oz < 49 || (o.kind !== 'parked' && o.kind !== 'crate' && f > 0 && f < 45 && l > -1.2 && l < 2.6)) { free = false; break; } }
        if (free) { const rv = lanes[L.to + L.from]; for (const o of this.sim.traffic.ai) if (o.pass && o.seg === rv) { free = false; break; } }      // nor while a driver the other way is going round something
        if (free) { bc = c; best = L; bs = s; } } }
      if (best) { polyAt(best, bs, t); const v = this.F.veh; v.reset(t[0], t[1], Math.atan2(best.dx, best.dz), Math.min(8, Math.sqrt(2 * 2.5 * Math.max(0, best.len - bs - 6)))); v.auto = true; v.assists = 1; this.F.proxy.sync(); this.F.mirror(); this.F.touch = 9; this.F.crushV = 0; this.auto.begin(best.id); }
    }
    return this.start('test button');
  }
  start(why) { if (this.state !== 'patrol' || this.cool > 0) return false; this.state = 'chase'; this.pass = null; this.block = 0; this.backAlign = null; { const T = this.target(TGT); this.seen.x = T.x; this.seen.z = T.z; this.seen.vx = T.vx; this.seen.vz = T.vz; } this.lights = true; this.why = why; this.chaseT = 0; this.lost = 0; this.near = 0; this.held = 0; this.turn = null; this.turnCool = 0; this.nudges = 0; this.nudgeCool = 1.5; this.plan = 0; this.result = null; this.trail.length = 0; this.at = 0; this.upTo = 0; this.direct = true; this.sim.events.push({ type: 'chase', why }); return true; }
  end(result) {
    this.result = { result, secs: this.chaseT, why: this.why, nudges: this.nudges }; this.log.push(this.result);
    this.state = 'done'; this.lights = false; this.cool = 10; this.auto.urgent = false; this.auto.pace = PATROL_PACE; this.auto.cornerPace = 0; this.auto.ignorePlayer = false; this.auto.side = 0; this.passT = 0; this.pass = null; this.block = 0; this.sim.events.push({ type: 'chase-end', result, secs: this.chaseT });
  }

  // One physics step, before the world's own step: looks, decides, and sets the police car's controls.
  update(dt) {
    const sim = this.sim, F = this.F, v = F.veh, q = F.proxy.box, T = this.target(TGT);
    const dx = T.x - q.x, dz = T.z - q.z, dist = Math.hypot(dx, dz); this.dist = dist;
    // sight: near enough and no building in between (cars and posts do not hide anyone)
    this.sees = dist < SIGHT_M && wallBetween(q.x, q.z, T.x, T.z, 0) < 0;
    if (this.cool > 0) this.cool -= dt; if (this.nudgeCool > 0) this.nudgeCool -= dt;
    const pSpeed = Math.hypot(T.vx, T.vz);
    this.auto.backing = this.back > 0;          // while the car is being backed off, the lane driver leaves the gears alone
    if (this.state === 'done') { if (this.cool <= 6) { this.state = 'patrol'; this.auto.begin(); } }
    if (this.state === 'patrol' && this.cool <= 0) {
      // reckless driving where it can see
      for (const e of sim.events) {
        if (e.type === 'hit' && e.car === sim.player && e.st >= 1 && (e.other === F || (this.sees && e.other && (e.kind === 'ai' || e.kind === 'parked' || e.kind === 'police')))) this.start('hit a car');
        else if (e.type === 'redlight' && this.sees) this.start('ran a red light');
      }
      if (this.state === 'patrol' && this.sees && !T.foot && dist < 30 && pSpeed * MPH > SPEEDING_MPH) this.start('speeding past');
    }
    // Nobody waits for ever, the police car included: boxed in on patrol for a minute with nobody there to see it, it
    // is put down on another road (as the town's drivers are).
    if (this.state === 'patrol' && Math.abs(v.speed) < 0.2) { this.stillT += dt; if (this.stillT > GIVE_UP_S && !sim.visible(q.x, q.z) && (this.stillT > GIVE_UP_S * 1.5 || dist > 45)) { this.stillT = 0; if (this.relocate()) return; } } else this.stillT = 0;
    let inp;
    if (this.state === 'chase') {
      this.chaseT += dt;
      // the trail of where the player drove is laid on every step of a chase, whatever the police car is doing, so it has no gaps
      if (!T.foot) { const tr = this.trail, n = tr.length; if (!n || Math.hypot(T.x - tr[n - 1][0], T.z - tr[n - 1][1]) > 1.5) { tr.push([T.x, T.z]); if (tr.length > 120) { tr.shift(); if (this.at > 0) this.at--; if (this.upTo > 0) this.upTo--; } } }
      if (this.sees) { this.lost = 0; this.seen.x = T.x; this.seen.z = T.z; this.seen.vx = T.vx; this.seen.vz = T.vz; } else this.lost += dt;
      for (const e of sim.events) if (e.type === 'hit' && ((e.car === sim.player && e.other === F) || (e.car === F && e.other === sim.player)) && this.nudgeCool <= 0) { this.nudges++; this.nudgeCool = NUDGE_EVERY; }
      // caught: stopped within reach for 3 s, or the car is finished
      if (T.foot ? dist < FOOT_M : dist < REACH_M && pSpeed < 1) this.near += dt; else this.near = Math.max(0, this.near - dt * 2);      // on foot, being within arm's reach is enough
      if (sim.player.dmg.dead && !T.foot) this.near += dt;
      // Held up: the police car has stopped with the player in plain sight a short way off (traffic between them, a
      // kerb, a car left in the way) and the player is not moving either. After a few seconds that counts as caught.
      if (this.sees && pSpeed < 1 && dist < HELD_M && Math.abs(v.speed) < 0.5 && this.chaseT > 2) this.held += dt; else this.held = Math.max(0, this.held - dt * 2);
      if (this.near >= CAUGHT_S || this.held >= HELD_S) { this.end('caught'); inp = this.halt(); }
      else if (this.lost >= ESCAPE_S) { this.end('escaped'); inp = this.halt(); }
      else inp = this.turn ? this.inp : this.pursue(dt, T, dist, pSpeed);
    } else if (this.state === 'done') inp = this.halt();
    else inp = this.auto.update(dt);
    // a police car that is itself too damaged to go on gives up the chase
    if (F.dmg.dead && this.state === 'chase') this.end('escaped');
    const c = v.ctl;
    if (this.turnCool > 0) this.turnCool -= dt;
    // turning round in the road, because the player is the other way
    if (this.turn) { if (this.state === 'chase') { this.stepTurn(dt); return; } this.turn = null; }
    // nose against something and getting nowhere: back off a car's length, then try again by the lanes
    if (this.back > 0) {
      this.back -= dt; c.handbrake = 0;
      // on patrol the car is squared up with its lane as it goes back, so it stays on its own side of the road
      if (this.backAlign) this.backSteer = clamp(angDiff(Math.atan2(this.backAlign.dx, this.backAlign.dz), v.heading) * 2.5, -1, 1);
      c.steer = -this.backSteer; v.hand = v.steer;
      if (!this.rearClear(1.3)) { c.throttle = 0; c.brake = 1; }                      // someone is right behind: stay put
      else if (v.gearSel !== -1) { c.throttle = 0; c.brake = 1; if (Math.abs(v.speed) < 0.8 && v.shiftT <= 0) v.requestShift(-1); } else { c.throttle = 0.6; c.brake = 0; }
      if (this.back <= 0) { v.requestShift(1); this.auto.backing = false; this.backAlign = null; this.plan = 0; this.avoid = 1.5; this.auto.stuck = 0; if (this.state !== 'chase') this.auto.begin(); }
      return;
    }
    const A = this.auto, ob = A.blocker, me = { b: F.body, seg: A.seg, fx: q.vx, fz: q.vz, latx: -q.vz, latz: q.vx }, onLane = !!A.seg && A.seg.kind === 'lane';
    if (this.state === 'chase') {
      // In a chase, sitting behind anything that is not going to move: back off, then pass it wide. Out onto the other
      // side of the road only when nothing is coming there (lights and siren do not stop a car that is already close).
      if (Math.abs(v.speed) < 0.5 && !(this.dist < 12 && pSpeed < 1.5)) this.block += dt; else this.block = Math.max(0, this.block - dt * 2);
      if (this.block > 2) { const dir = this.passT > 0 ? -this.passDir : 1; if (dir < 0 || !onLane || sim.traffic.otherSideClear(me, 36)) { this.block = 0; this.back = 1.4; this.backSteer = 0; this.passDir = dir; this.passT = 7; } }
      if (this.passT > 0) { this.passT -= dt; A.side = this.passDir > 0 ? 2.3 : -0.9; } else A.side = 0;
    } else if (this.pass) {
      // On patrol, going round a car left standing in the lane: out on the other side until it is a car's length behind.
      // If someone turns up coming the other way while the police car is still behind it, it tucks back in and waits.
      const o = this.pass.player ? sim.proxy.box : this.pass, rel = (o.x - q.x) * q.vx + (o.z - q.z) * q.vz; A.side = ROUND;
      // how far out from its lane it has pulled so far: past about 0.7 m there is no tucking back in without rolling forward
      let out = 9; if (onLane) { polyAt(A.seg, A.s, PT); out = (q.z - PT[1]) * A.seg.dx - (q.x - PT[0]) * A.seg.dz; }
      if (rel < -6.5 || rel > 30 || this.state !== 'patrol' || (out < 0.7 && rel > 7.5 && !sim.traffic.otherSideClear(me, 40, o))) { if (rel < -6.5) this.passes++; this.pass = null; A.side = 0; this.block = 0; }
      // too close behind it to swing out: a little way back on the opposite lock, and try again
      if (this.pass && Math.abs(v.speed) < 0.3) { this.block += dt; if (this.block > 3) { this.block = 0; if (this.rearClear(1)) { this.back = 1.2; this.backSteer = -1; } } } else this.block = 0;
    } else {
      // On patrol it waits behind such a car (a wreck, one shoved out of place, the player's car with nobody in it)
      // until the other side of the road is clear, like any other driver. Too close behind it to pull out (a chase
      // ended there, say), it first backs off to make room.
      A.side = 0;
      const left = this.state === 'patrol' && !!ob && onLane && A.seg.len - A.s > 14 && (ob.player ? !!sim.walker && sim.walker.state === 'foot' : ob.kin === false && !atHome(ob));
      if (left && Math.abs(v.speed) < 0.5) this.block += dt; else this.block = Math.max(0, this.block - dt * 2);
      if (left && this.block > 2.5) {
        const o = ob.player ? sim.proxy.box : ob, rel = (o.x - q.x) * q.vx + (o.z - q.z) * q.vz;
        polyAt(A.seg, A.s, PT); const out = (q.z - PT[1]) * A.seg.dx - (q.x - PT[0]) * A.seg.dz;      // how far out toward the other side it is standing
        if (out > 1.5) { this.pass = ob; this.block = 0; }                                             // already out beside it (a chase ended there): carry on round
        else if (rel < 9.5 && this.rearClear(3)) { this.back = 1.6; this.backSteer = 0; this.backAlign = A.seg; this.block = 1.5; }
        else if (!narrowAt(A.seg, A.s) && sim.traffic.otherSideClear(me, 60, o)) { this.pass = ob; this.block = 0; }
      }
      // In the pause after a chase that ended right behind such a car, it makes that room straight away, before a
      // queue forms behind it.
      if (this.state === 'done' && Math.abs(v.speed) < 0.3 && this.standingAhead(9.5) && this.rearClear(3)) { const L = nearestLane(q.x, q.z, v.heading); if (L) { this.back = 1.6; this.backSteer = 0; this.backAlign = L; } }
      // Nose to nose with a driver who is out on this side going round something (a chase can end like that): back
      // off and give them the room to finish.
      if (this.state === 'patrol' && A.facing && Math.abs(v.speed) < 0.5) this.faceT += dt; else this.faceT = Math.max(0, this.faceT - dt * 2);
      if (this.faceT > 3 && this.rearClear(2.5)) { this.back = 2.2; this.backSteer = 0; this.backAlign = A.seg; this.faceT = 1.5; }
    }
    if (inp.throttle > 0.3 && Math.abs(v.speed) < 0.4) this.stuck += dt; else this.stuck = Math.max(0, this.stuck - dt * 2);
    // a second time in the same spot: further back, on full lock
    if (this.stuck > 1.2) { const again = sim.time - this.backAt < 8; this.backAt = sim.time; this.stuck = 0; this.back = again ? 2.6 : 1.6; this.backSteer = again ? (inp.steer >= 0 ? 1 : -1) : clamp(inp.steer, -0.7, 0.7); }
    c.steer = inp.steer; v.hand = v.steer; c.throttle = inp.throttle; c.brake = inp.brake; c.handbrake = inp.handbrake || 0;
    if (v.gearSel < 1 && v.shiftT <= 0 && inp.throttle > 0) v.requestShift(1);
  }
  // Put the car down on a quiet stretch of some other road, out of the player's sight, and carry on patrolling.
  relocate() {
    const sim = this.sim, T = sim.traffic, ids = Object.keys(lanes), P = this.target(TGT), t = [0, 0];
    for (let k = 0; k < 30; k++) {
      const L = lanes[ids[Math.floor(T.r() * ids.length)]], s = 6 + T.r() * (L.len - 30); if (s < 4) continue; polyAt(L, s, t);
      if (Math.hypot(t[0] - P.x, t[1] - P.z) < 60 || sim.visible(t[0], t[1])) continue;
      let clear = true; for (const o of T.bodies) if (o !== this.F.body && Math.hypot(o.x - t[0], o.z - t[1]) < 9) { clear = false; break; }
      if (!clear) continue;
      const v = this.F.veh; v.reset(t[0], t[1], Math.atan2(L.dx, L.dz), 0); v.auto = true; v.assists = 1; this.F.proxy.sync(); this.F.mirror(); this.F.touch = 9; this.F.crushV = 0;
      this.auto.begin(L.id); this.pass = null; this.block = 0; this.back = 0; this.passT = 0; this.auto.side = 0; this.auto.backing = false; this.backAlign = null; this.moved++;
      return true;
    }
    return false;
  }
  // Is a car that nobody is driving standing close ahead, in line with the police car? (the player's car with the
  // player out of it, a wreck, a parked car shoved into the road)
  standingAhead(within) {
    const q = this.F.proxy.box, sim = this.sim, at = (x, z) => { const dx = x - q.x, dz = z - q.z, f = dx * q.vx + dz * q.vz; return f > 2 && f < within && Math.abs(dx * q.ux + dz * q.uz) < 1.3; };
    const W = sim.walker, p = sim.proxy.box; if (W && W.state === 'foot' && at(p.x, p.z)) return true;
    for (const o of sim.traffic.bodies) if (o !== this.F.body && o.kind !== 'crate' && o.kin === false && !atHome(o) && at(o.x, o.z)) return true;
    return false;
  }
  // Is there room behind to back up `room` metres? (cars, crates, the player's car; walls are found by the bumper)
  rearClear(room) {
    const q = this.F.proxy.box, sim = this.sim, near = (x, z, r) => { const dx = x - q.x, dz = z - q.z, f = dx * q.vx + dz * q.vz; return f < 0 && f > -(1.98 + r + room) && Math.abs(dx * q.ux + dz * q.uz) < 0.82 + Math.min(r, 0.9) + 0.25; };
    for (const o of sim.traffic.bodies) { if (o === this.F.body) continue; if (near(o.x, o.z, o.kind === 'crate' ? 0.5 : 1.98)) return false; }
    const p = sim.proxy.box; if (near(p.x, p.z, 1.98)) return false;
    const W = sim.walker; return !(W && W.state !== 'drive' && near(W.x, W.z, 0.4));
  }
  halt() { const i = this.inp; i.steer = 0; i.throttle = 0; i.brake = 0.7; i.handbrake = 0; return i; }
  // A three-point turn at walking pace: forward on full right lock (the other lane is on the right), back on full
  // left lock, then away along the other lane. Slow enough that a kerb or a parked car is only bumped.
  stepTurn(dt) {
    const U = this.turn, v = this.F.veh, c = v.ctl, turned = Math.abs(angDiff(v.heading, U.h0)); U.t += dt; c.handbrake = 0;
    if (U.phase === 1) {
      if (v.gearSel < 1 && v.shiftT <= 0) v.requestShift(1);
      const e = 2 - v.speed; c.steer = -1; v.hand = v.steer; c.throttle = v.gearSel >= 1 ? clamp(e * 0.5 + 0.12, 0, 0.6) : 0; c.brake = e < -0.5 ? 0.5 : 0;
      if (turned > 1.15 || U.t > 5 || (U.t > 1.5 && Math.abs(v.speed) < 0.15)) { U.phase = 2; U.t = 0; }
    } else if (U.phase === 2) {
      c.steer = 1; v.hand = v.steer;
      if (v.gearSel !== -1) { c.throttle = 0; c.brake = 1; if (Math.abs(v.speed) < 0.8 && v.shiftT <= 0) v.requestShift(-1); }
      else { c.throttle = clamp((1.8 + v.speed) * 0.5 + 0.12, 0, 0.6); c.brake = 0; }                 // speed is negative going backwards
      if (turned > 2.35 || U.t > 5.5 || (U.t > 2.4 && v.gearSel === -1 && Math.abs(v.speed) < 0.15)) { U.phase = 3; U.t = 0; }
    } else {
      c.steer = 0; c.throttle = 0; c.brake = 1;                                                       // stop, first gear, and take the other lane
      if (Math.abs(v.speed) < 0.6) { if (v.gearSel !== 1 && v.shiftT <= 0) v.requestShift(1); if (v.gearSel === 1 || U.t > 1.5) { this.auto.begin(U.lane, U.way); this.direct = false; this.plan = 1.2; this.turn = null; this.turnCool = 12; this.turns++; this.stuck = 0; this.block = 0; } }
    }
  }

  // The pursuit. While it has seen where the player went, it drives the very path the player drove (a trail of
  // points laid as they go), which is clear of parked cars and corners by construction; right behind them it
  // matches their speed and closes up for a light nudge now and then. With no trail to follow (too far behind, or
  // searching) it takes the lanes toward where the player is, or was last seen, pushed on the way they were going,
  // inside a search area that shrinks.
  pursue(dt, T, dist, pSpeed) {
    const sim = this.sim, F = this.F, v = F.veh, q = F.proxy.box, A = this.auto, sp = Math.max(0, v.speed), tr = this.trail;
    const wetK = env.wet === 0 ? 1 : env.wet === 1 ? 0.74 : 0.66;      // as careful on a wet road as the demo driver is (sim.js)
    // The trail is laid all the time, so it has no gaps, but the police car may use it only as far as the last place
    // it saw them (this.upTo). Past that it has to search.
    if (this.sees) this.upTo = tr.length - 1;
    const end = Math.min(tr.length - 1, this.upTo + 8);          // it saw which way they turned: the first 12 m past the last sighting are still followed
    if (this.avoid > 0) this.avoid -= dt;
    // where on the trail are we? (never backwards)
    let k = -1, kd = 7.5;
    for (let i = Math.max(0, this.at - 2); i <= end; i++) { const d = Math.hypot(tr[i][0] - q.x, tr[i][1] - q.z); if (d < kd) { kd = d; k = i; } else if (k >= 0 && d > kd + 6) break; }
    // The trail is only followed the way it was laid. Facing the other way (the player came past in the opposite
    // direction), the police car has to turn round first: that is decided below, by the lanes.
    let facing = true;
    if (k >= 0) { const j = Math.min(end, k + 1), i0 = Math.max(0, j - 1); let hx = tr[j][0] - tr[i0][0], hz = tr[j][1] - tr[i0][1]; if (hx * hx + hz * hz < 0.01) { hx = T.x - q.x; hz = T.z - q.z; } facing = Math.abs(angDiff(Math.atan2(hx, hz), v.heading)) < 1.9; }
    if (k >= 0 && facing && (k < end - 1 || this.sees) && !(this.avoid > 0) && wallBetween(q.x, q.z, tr[k][0], tr[k][1], 0.9) < 0) {
      if (!this.direct) for (const n in sim.traffic.resv) sim.traffic.resv[n].delete(A.agent);      // off the lanes: give up any junction it had claimed
      this.at = k; this.direct = true;
      // Steering. Right behind them (the trail has run out): straight at a point just ahead of them. Otherwise along
      // the trail itself: turn to its direction a little ahead, and correct any distance to its side, so the car
      // repeats their line past parked cars instead of cutting inside it.
      const last = k >= end - 3 && end === tr.length - 1 && this.sees, i = this.inp; let alpha, ask;
      if (last) {
        const lead = clamp(dist / Math.max(sp, 6), 0, 0.4), ax = T.x + T.vx * lead - q.x, az = T.z + T.vz * lead - q.z, ad = Math.hypot(ax, az) || 1;
        alpha = angDiff(Math.atan2(ax, az), v.heading); ask = Math.atan(2 * v.d.L * Math.sin(alpha) / Math.max(ad, 3)) / v.d.lock;
      } else {
        const a0 = Math.min(end - 1, k + 1), a1 = Math.min(end, k + 3 + Math.floor(sp * 0.12)), hx = tr[a1][0] - tr[a0][0], hz = tr[a1][1] - tr[a0][1];
        const b0 = Math.max(0, k - 1), b1 = Math.min(end, k + 1), dx = tr[b1][0] - tr[b0][0], dz = tr[b1][1] - tr[b0][1], dl = Math.hypot(dx, dz) || 1;
        const side = ((q.x - tr[k][0]) * dz - (q.z - tr[k][1]) * dx) / dl;                    // metres to the left of the trail
        alpha = angDiff(Math.atan2(hx, hz), v.heading); ask = (alpha - Math.atan(1.6 * side / (sp + 1.5))) / v.d.lock;
      }
      i.steer = clamp(ask + (ask - v.steerN) * 2, -1, 1); i.handbrake = 0;
      // How sharply the trail bends sets the speed it can be taken at, and the car has to be down to that speed
      // when it gets there: every bend within braking distance counts, at a braking rate (aPlan) about half of what
      // the tyres can do on this road.
      const aPlan = A_PLAN * wetK; let vBend = 60, bend = 0;
      for (let j = k; j + 4 <= end && j < k + 44; j += 2) {
        const h0 = Math.atan2(tr[j + 2][0] - tr[j][0], tr[j + 2][1] - tr[j][1]), h1 = Math.atan2(tr[j + 4][0] - tr[j + 2][0], tr[j + 4][1] - tr[j + 2][1]), c = Math.abs(angDiff(h1, h0)) / 3;
        if (j < k + 8 && c > bend) bend = c;
        if (c > 0.01) { const vc = Math.sqrt(CORNER_G * wetK * wetK / c), lim = Math.sqrt(vc * vc + 2 * aPlan * Math.max(0, (j - k) * 1.5 - 2)); if (lim < vBend) vBend = lim; }
      }
      // speed: theirs, plus whatever closes the gap to about 7 m; within reach and lined up, close gently for a nudge
      const behind = this.sees && end === tr.length - 1 && dist < 13 && k >= end - 9;      // close behind them with the whole trail in view
      const lined = Math.abs(alpha) < 0.3, rel = T.vx * q.vx + T.vz * q.vz, gap = behind ? dist : (end - k) * 1.5 + 4;
      // It sits about 7 m behind at low speed and further back the faster they go. It never closes faster than it
      // could brake off again in the room it has, so it does not run into the back of someone who slows.
      // If they are braking, it plans for the speed they will be doing in a moment, not the speed they are doing now.
      this.pa += ((pSpeed - this.pv) / dt - this.pa) * Math.min(1, dt / 0.15); this.pv = pSpeed;
      const relP = Math.max(0, rel + Math.min(0, this.pa) * 0.7), room = gap - 7 - 0.3 * Math.max(rel, 0);
      let vWant = relP + (room > 0 ? Math.min(14, room * 1.3, Math.sqrt(aPlan * room)) : Math.max(-5, room * 1.3));
      // On a straight, at a steady speed, it closes up and touches at walking pace: under the speed that dents.
      // Once it has started to close it carries on through a gear change or a lift of the throttle ahead (nudgeT),
      // and gives up only if they brake properly or the road bends.
      const can = behind && this.nudgeCool <= 0 && lined && pSpeed > 4 && dist < 12;
      if (can && bend < 0.025 && Math.abs(sp - rel) < 4 && this.pa > -2) this.nudgeT = 0.8; else if (this.nudgeT > 0) this.nudgeT -= dt;
      if (T.foot) vWant = clamp((dist - 6) * 1.2, 0, 8);                                    // a person on foot is walked down, never run down
      else if (can && this.nudgeT > 0 && this.pa > -2.2 && bend < 0.05) vWant = rel + (dist < 6.5 ? 1.2 : 3) * wetK;
      else if (behind && this.nudgeCool > NUDGE_EVERY - 1.3) vWant = rel - 2.5;               // just touched: drop back
      vWant = Math.min(vWant, vBend, (Math.abs(alpha) > 0.5 ? 9 : 45) * wetK);
      const err = vWant - sp; i.throttle = clamp(err * 0.5 + 0.1, 0, 1); i.brake = err < -0.5 ? clamp(-err * 0.45, 0, 1) : 0; if (i.brake > 0) i.throttle = 0;
      return i;
    }
    // by the lanes: plan a way through the junctions now and then
    if (!T.foot && this.sees && dist < REACH_M - 1.5 && pSpeed < 1) return this.halt();      // level with a stopped player (they may be on the other lane): stop here
    // A stopped player off to one side, as near as the lanes go (on the quay, on a pavement): stop abeam of them. Held
    // up there in plain sight it counts as caught after a few seconds (see update).
    if (!T.foot && this.sees && pSpeed < 1 && dist < HELD_M - 8 && Math.abs(angDiff(Math.atan2(T.x - q.x, T.z - q.z), v.heading)) > 1.25) return this.halt();
    // A person on foot in sight beside the road: draw level and stop there, never past them. Walking on, they are
    // followed at their own pace.
    let footCap = 99;
    if (T.foot && this.sees && dist < HELD_M - 8) { const f = (T.x - q.x) * q.vx + (T.z - q.z) * q.vz; if (f < 1.5) return this.halt(); footCap = (f - 1.5) * 1.2 + Math.max(0, T.vx * q.vx + T.vz * q.vz); }
    let gx = T.x, gz = T.z;
    if (!this.sees) {
      const R = SEARCH_M * Math.max(0, 1 - this.lost / ESCAPE_S), ahead = Math.min(this.lost, 6);
      let ex = this.seen.vx * ahead, ez = this.seen.vz * ahead; const el = Math.hypot(ex, ez); if (el > R && el > 0) { ex *= R / el; ez *= R / el; }
      gx = this.seen.x + ex; gz = this.seen.z + ez;
    }
    this.plan -= dt;
    if (this.direct || this.plan <= 0 || !A.seg) {
      const fresh = this.direct || !A.seg; this.direct = false; this.plan = 1.2;      // fresh: the lane driver's own idea of where it is has gone stale
      const from = nearestLane(q.x, q.z, v.heading) || nearestLane(q.x, q.z, null), goal = nearestNode(gx, gz), tl = nearestLane(gx, gz, null);
      // The junctions to take, starting along lane L. After a car: to the junction nearest them, finishing along the
      // lane they are on if that lane leaves it. After a person on foot: onto the road they are beside, by whichever
      // end of it comes first.
      const route = (L) => {
        if (T.foot && tl) { const rv = lanes[tl.to + tl.from]; if (L === tl || L === rv) return []; const w1 = path(L.to, tl.from), w2 = rv ? path(L.to, rv.from) : null; if (w2 && w2.length < w1.length) { w2.push(rv.to); return w2; } w1.push(tl.to); return w1; }
        const w = path(L.to, goal); if (tl && tl.from === (w.length ? w[w.length - 1] : L.to)) w.push(tl.to); return w;
      };
      const way = route(from);
      // The player is behind, and the way back along this road is shorter than the way on round the block: turn
      // round in the road. Only on a plain stretch of lane, clear of junctions and of parked cars.
      if (this.turnCool <= 0 && from.kind === 'lane') {
        const rev = lanes[from.to + from.from], s0 = (q.x - from.pts[0]) * from.dx + (q.z - from.pts[1]) * from.dz, zoned = (L, s) => !!(L.zones && L.zones.some((z) => s > z[0] - 9 && s < z[1] + 9));
        if (rev && s0 > 10 && from.len - s0 > 10 && !zoned(from, s0) && !zoned(rev, rev.len - s0)) {
          const way2 = route(rev), back = (gx - q.x) * from.dx + (gz - q.z) * from.dz, same = tl === from || tl === rev;
          if (back < -8 && (same || way2.length < way.length)) {
            if (sp > 3.5) { this.plan = 0; const i = this.halt(); i.brake = 0.8; return i; }            // slow down first
            this.turn = { phase: 1, t: 0, h0: v.heading, lane: rev.id, way: way2 }; for (const n in sim.traffic.resv) sim.traffic.resv[n].delete(A.agent); return this.halt();
          }
        }
      }
      if (fresh || (A.seg !== from && A.seg.kind !== 'conn')) A.begin(from.id, way); else { A.fixed = way; A.k = 0; if (A.seg.kind === 'lane') A.next = A.pick(A.seg); }
    }
    A.urgent = true; A.pace = CHASE_PACE * wetK; A.cornerPace = CORNER_PACE; A.ignorePlayer = false;
    const i = A.update(dt);
    if (sp > footCap) { i.throttle = 0; i.brake = clamp((sp - footCap) * 0.4, 0.1, 1); }
    return i;
  }
}
const TGT = { x: 0, z: 0, vx: 0, vz: 0, foot: false };
const PT = [0, 0];
