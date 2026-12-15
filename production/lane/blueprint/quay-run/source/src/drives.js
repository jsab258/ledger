// The scripted test drives D1 to D8. Inputs come from the script, never from the player, and the script sets
// them on every physics step. A drive is one or more runs; every run starts from the rig's reset state.
//
// What carries over to another engine is the behaviour these drives measure, so the controllers below are
// written exactly as the driving study defines them. Do not "improve" them: the numbers must stay comparable.
import { MPH, clamp } from './util.js';
import { Telemetry } from './telemetry.js';
import { SLALOM, slalomX, CIRCLE } from './testground.js';
import { DT, HZ } from './rig.js';
import { metricsFrom, slalomClean } from './analysis.js';
import { atan, atan2, cos, hypot, sin } from './dmath.js';

const TAU = 2 * Math.PI;
const wrap = (a) => a - TAU * Math.round(a / TAU);

// ---- shared controllers -------------------------------------------------------------------------------
// Speed hold to a target v_t (m/s): e = v_t - speed; I = I + e * dt, kept between 0 and 10;
// throttle = clamp(0.5 * e + 0.1 * I, 0, 1); brake = clamp(0.3 * (-e - 0.5), 0, 1).
export function speedHold(st, vt, speed, o) {
  const e = vt - speed;
  st.I = clamp(st.I + e * DT, 0, 10);
  o.throttle = clamp(0.5 * e + 0.1 * st.I, 0, 1);
  o.brake = clamp(0.3 * (-e - 0.5), 0, 1);
}
// Steady: |speed - v_t| < 0.25 m/s for 2 s in a row (241 rows span exactly 2 s).
export function steady(st, vt, speed) { if (Math.abs(speed - vt) < 0.25) st.n++; else st.n = 0; return st.n >= 2 * HZ + 1; }
// Pure pursuit toward a point: look-ahead ld = max(4, 0.6 * speed); alpha = angle from the car's nose to the
// point, positive to the right; wheel angle = atan(2 * wheelbase * sin(alpha) / ld);
// steer = clamp(wheel angle / full-lock wheel angle, -1, 1). Steer is -1 (full left) to +1 (full right).
export const lookAhead = (speed) => Math.max(4, 0.6 * speed);
export function pursuit(s, px, py, ld, car) {
  const alpha = wrap(atan2(px - s.x, py - s.y) - s.heading);
  return clamp(atan(2 * car.wheelbase * sin(alpha) / ld) / car.lock, -1, 1);
}
const GIVE_UP = 120 * HZ;   // a run whose approach has not turned steady after this many steps is abandoned

// ---- the runs. Each returns { name, wet, tick(s, o) }: tick sets the inputs and the stage name in o from the
// state s at this step and returns true on the run's last row.
function runD1() {
  const v = [];
  return { name: 'D1', wet: 0, tick(s, o) {
    o.steer = 0; o.throttle = 1; o.brake = 0; o.handbrake = 0; o.phase = 'run';
    v.push(s.speed);
    if (s.k >= 150 * HZ) return true;
    return s.k >= 10 * HZ && s.speed - v[s.k - 5 * HZ] < 0.1 / MPH;       // gained less than 0.1 mph over the last 5 s
  } };
}
function runD2(mph, wet) {
  const vt = mph / MPH, st = { I: 0, n: 0 }; let braking = false;
  return { name: 'D2-' + (wet ? 'wet-' : '') + mph, wet, tick(s, o) {
    o.steer = 0; o.handbrake = 0;
    if (!braking) { speedHold(st, vt, s.speed, o); o.phase = 'approach'; if (steady(st, vt, s.speed)) braking = true; else return s.k >= GIVE_UP; }
    o.throttle = 0; o.brake = 1; o.phase = 'brake';                     // full brake at once
    return s.speed <= 0.01;
  } };
}
function runD3() {
  const vt = 5 / MPH, st = { I: 0, n: 0 }; let h0 = null;
  return { name: 'D3', wet: 0, tick(s, o) {
    o.handbrake = 0; speedHold(st, vt, s.speed, o);
    if (h0 === null) { o.steer = 0; o.phase = 'approach'; if (steady(st, vt, s.speed)) h0 = s.heading; else return s.k >= GIVE_UP; }
    o.steer = 1; o.phase = 'lock';                                      // full right lock, speed hold on
    return s.heading - h0 >= 1.25 * TAU || s.k >= 2 * GIVE_UP;
  } };
}
function runD4(mph, car) {
  const vt = mph / MPH, st = { I: 0 };
  return { name: 'D4-' + mph, wet: 0, tick(s, o) {
    o.handbrake = 0; speedHold(st, vt, s.speed, o);
    const ld = lookAhead(s.speed), ty = s.y + ld;
    o.steer = pursuit(s, slalomX(ty), ty, ld, car);
    o.phase = s.y < SLALOM.yIn ? 'approach' : s.y < SLALOM.yOut ? 'cones' : 'exit';
    return s.y >= SLALOM.yOut + SLALOM.runOut || s.k >= GIVE_UP;
  } };
}
function runD5(car) {
  const vt = 30 / MPH, st = { I: 0, n: 0 }, step = 2 / car.max_steer_deg; let k0 = -1;
  return { name: 'D5', wet: 0, tick(s, o) {
    o.handbrake = 0; speedHold(st, vt, s.speed, o);
    if (k0 < 0) { o.steer = 0; o.phase = 'approach'; if (steady(st, vt, s.speed)) k0 = s.k; else return s.k >= GIVE_UP; }
    const d = s.k - k0;
    if (d < 2 * HZ) { o.steer = step; o.phase = 'step'; } else { o.steer = 0; o.phase = 'release'; }
    return d >= 6 * HZ;
  } };
}
function runD6(car) {
  const st = { I: 0 }; let on = -1;
  return { name: 'D6', wet: 0, tick(s, o) {
    o.handbrake = 0;
    if (on < 0 && s.k > 10 * HZ && hypot(s.x - CIRCLE.x, s.y - CIRCLE.y) > CIRCLE.r + CIRCLE.band) on = s.k;   // slide onset
    if (on < 0) {
      speedHold(st, 6.7 + 0.15 * Math.max(0, s.t - 10), s.speed, o);
      const ld = lookAhead(s.speed), phi = atan2(s.y - CIRCLE.y, CIRCLE.x - s.x) + ld / CIRCLE.r;      // ld metres of arc ahead, clockwise
      o.steer = pursuit(s, CIRCLE.x - CIRCLE.r * cos(phi), CIRCLE.y + CIRCLE.r * sin(phi), ld, car);
      o.phase = 'circle';
      return s.k >= 150 * HZ;
    }
    o.throttle = 0; o.brake = 0; o.phase = 'recover';
    o.steer = clamp((s.slip - 0.2 * s.yaw_rate) / car.lock, -1, 1);     // wheel angle = slip angle - 0.2 * yaw rate
    return s.k - on >= 6 * HZ || s.k >= 150 * HZ;
  } };
}
function runD7() {
  const vt = 30 / MPH, st = { I: 0, n: 0 }; let k0 = -1;
  return { name: 'D7', wet: 0, tick(s, o) {
    if (k0 < 0) { speedHold(st, vt, s.speed, o); o.steer = 0; o.handbrake = 0; o.phase = 'approach'; if (steady(st, vt, s.speed)) k0 = s.k; else return s.k >= GIVE_UP; }
    const d = s.k - k0; o.throttle = 0;
    if (d < 0.6 * HZ) { o.steer = 1; o.handbrake = 1; o.brake = 0; o.phase = 'turn'; return false; }
    o.steer = 0; o.handbrake = 0; o.brake = 1; o.phase = 'stop';
    return (s.speed < 0.5 && Math.abs(s.yaw_rate) < 0.1) || d >= 8 * HZ;
  } };
}
function runD8() {
  return { name: 'D8', wet: 0, tick(s, o) {
    o.steer = 0; o.brake = 0; o.handbrake = 0;
    if (s.k < HZ) { o.throttle = 0; o.phase = 'rest'; return false; }
    o.throttle = 1; o.phase = 'run';
    return s.speed >= 90 / MPH || s.k >= 180 * HZ;
  } };
}

// ---- the drives: id, name, what it does, its stages, and a plan that hands out runs one at a time
const fixed = (list) => (car) => { let i = 0; return () => (i < list.length ? list[i++](car) : null); };
export const DRIVES = [
  { id: 'D1', name: 'Straight run', stages: 'run', what: 'Full throttle from rest until the speed stops rising.', plan: fixed([runD1]) },
  { id: 'D2', name: 'Braking', stages: 'approach, brake', what: 'Full brake from 30, 50 and 70 mph, then the same three with the wet grip setting.',
    plan: fixed([30, 50, 70].map((v) => () => runD2(v, 0)).concat([30, 50, 70].map((v) => () => runD2(v, 1)))) },
  { id: 'D3', name: 'Turning circle', stages: 'approach, lock', what: 'Full right lock at 5 mph for one and a quarter turns.', plan: fixed([runD3]) },
  { id: 'D4', name: 'Slalom', stages: 'approach, cones, exit', what: 'Eight cones 18 m apart at 30 mph, then 32, 34 and so on up to 50, stopping after the first run that is not clean.',
    plan: (car) => { let mph = 30; return (last) => { if (mph > 50 || (last && !slalomClean(last))) return null; const r = runD4(mph, car); mph += 2; return r; }; } },
  { id: 'D5', name: 'Step steer', stages: 'approach, step, release', what: 'A 2 degree step of the road wheels at 30 mph for 2 s, then release for 4 s.', plan: fixed([runD5]) },
  { id: 'D6', name: 'Steady circle, slide and recovery', stages: 'circle, recover', what: 'A 40 m circle at rising speed until the car runs 2 m wide, then lift and counter-steer.', plan: fixed([runD6]) },
  { id: 'D7', name: 'Handbrake turn', stages: 'approach, turn, stop', what: 'From 30 mph: full right lock and handbrake for 0.6 s, then full brake.', plan: fixed([runD7]) },
  { id: 'D8', name: 'Camera run', stages: 'rest, run', what: 'One second at rest, then full throttle to 90 mph, reading the camera.', plan: fixed([runD8]) },
];
export const DRIVE_IDS = DRIVES.map((d) => d.id);
export const driveById = (id) => DRIVES.find((d) => d.id === id);

// ---- a session: runs a list of drives in order on a rig, a few physics steps at a time
export class Session {
  // rig: the test rig. ids: drive ids in the order to run. keep: runs from earlier sessions to carry forward.
  constructor(rig, ids) {
    this.rig = rig; this.ids = ids.slice(); this.di = -1; this.drive = null; this.next = null; this.run = null; this.tel = null; this.last = null;
    this.runs = {}; this.order = []; this.done = false; this.steps = 0;
    this.s = {}; this.o = { steer: 0, throttle: 0, brake: 0, handbrake: 0, phase: '' };
    this.car = null;
  }
  // Start the next run, or the next drive's first run. False when there is nothing left.
  begin() {
    for (;;) {
      if (this.next) {
        const r = this.next(this.last);
        if (r) { this.run = r; this.rig.reset(r.wet); this.tel = new Telemetry(r.name, this.rig.info); this.o.steer = this.o.throttle = this.o.brake = this.o.handbrake = 0; this.o.phase = ''; return true; }
        this.next = null;
      }
      if (++this.di >= this.ids.length) return false;
      this.drive = driveById(this.ids[this.di]); this.last = null;
      this.rig.car.derive(); this.car = this.rig.info; this.next = this.drive.plan(this.car);
    }
  }
  // Run up to maxSteps physics steps. Returns true while there is more to do. How the steps are split between
  // calls makes no difference to the numbers: each row is read, scripted and recorded exactly once.
  advance(maxSteps) {
    const rig = this.rig, s = this.s, o = this.o;
    let n = 0;
    while (!this.done) {
      if (!this.run && !this.begin()) { this.done = true; break; }
      if (n >= maxSteps) break;
      rig.read(s);
      const fin = this.run.tick(s, o);
      s.steer_cmd = o.steer; s.throttle = o.throttle; s.brake = o.brake; s.handbrake = o.handbrake; s.phase = o.phase;
      this.tel.push(s);
      if (fin) { this.runs[this.tel.name] = this.tel; this.order.push(this.tel.name); this.last = this.tel; this.run = null; continue; }
      rig.step(o); n++; this.steps++;
    }
    return !this.done;
  }
  get label() { return this.drive ? this.drive.id + ' ' + this.drive.name : ''; }
  get runName() { return this.tel ? this.tel.name : ''; }
  metrics() { return metricsFrom(this.runs); }
}

// Run drives to the end in one go (headless use and tests).
export function runAll(rig, ids = DRIVE_IDS) { const S = new Session(rig, ids); while (S.advance(100000)) { /* keep going */ } return S; }
