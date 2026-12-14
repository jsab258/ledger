// The test rig for scripted drives: puts the car on the flat test ground in its reset state, steps it and its
// camera one physics step at a time, and reads off one telemetry row per step in the drives' frame
// (x right, y forward, heading positive when turned right, position = the car's centre of mass).
// It needs only the car and the camera, so the same code runs in the page and headless in Node.
import { TEST, testGround, testCamWorld } from './testground.js';
import { G, RAD, angDiff } from './util.js';
import { asin, atan2, cos, hypot, sin } from './dmath.js';

export const DT = 1 / 120;      // the fixed physics step
export const HZ = 120;
const SETTLE = 240;             // steps the car sits on its springs after a reset, before a run's first row

export class Rig {
  // aids: the driver aids the drives run with. 1 = mild, the default the player gets; 0 = none, the bare car.
  constructor(car, cam, aids = 1) { this.car = car; this.cam = cam; this.aids = aids; this.keep = null; this.k = 0; this.hU = 0; this.hLast = 0; this.ax = 0; this.az = 0; }
  // constants of the car the scripts and the telemetry header need
  get info() { const p = this.car.p; return { wheelbase: p.wheelbase, max_steer_deg: p.maxSteer, lock: this.car.d.lock }; }

  // Take the car and camera over for the test ground; leave() hands them back as they were set.
  enter() { const car = this.car, cam = this.cam; if (!this.keep) this.keep = { g: car.g, auto: car.auto, assists: car.assists, world: cam.world, mode: cam.mode }; }
  leave() { const k = this.keep; if (!k) return; const car = this.car, cam = this.cam; car.g = k.g; car.auto = k.auto; car.assists = k.assists; cam.world = k.world; cam.mode = k.mode; testGround.wetOn = 0; this.keep = null; }

  // The reset state every run starts from: car at rest on its springs at x = 0, y = 0 facing +y, engine idling in
  // first gear, automatic gearbox, the default driver aids (mild) unless the rig was told otherwise, no damage,
  // steering centred, camera in its rest pose.
  // wet: apply the wet grip setting for this run (grip only).
  reset(wet) {
    const car = this.car, cam = this.cam, d = car.d;
    this.enter();
    testGround.wetOn = wet ? 1 : 0; car.g = testGround; car.auto = true; car.assists = this.aids ? 1 : 0;
    car.derive();
    car.hardReset(TEST.X0, TEST.Z0 - d.zcg, 0);
    for (let i = 0; i < SETTLE; i++) car.step(DT);
    // exactly at rest on the start point: the settling leaves nothing but rounding dust to clear
    car.pos[0] = TEST.X0; car.pos[2] = TEST.Z0; car.vel[0] = 0; car.vel[2] = 0; car.w[1] = 0;
    car.accLong = car.accLat = 0; car.yawRate = 0; car.bodySlip = 0; car.speed = 0; car.autoT = 0;
    for (const W of car.wheels) { W.ang = 0; }
    car.snapshot();
    cam.world = testCamWorld; cam.mode = 0; cam.reset(car);
    this.k = 0; this.hU = 0; this.hLast = car.heading; this.ax = 0; this.az = 0;
  }

  // One physics step with the script's inputs. o: steer (-1 full left .. +1 full right), throttle, brake, handbrake.
  step(o) {
    const car = this.car, c = car.ctl, v = car.vel;
    c.steer = -o.steer; c.throttle = o.throttle; c.brake = o.brake; c.handbrake = o.handbrake; c.shiftUp = c.shiftDown = false;
    const vx = v[0], vz = v[2];
    car.step(DT);
    this.cam.step(DT, car, false);
    this.ax = (v[0] - vx) / DT; this.az = (v[2] - vz) / DT;
    const h = car.heading; this.hU += angDiff(h, this.hLast); this.hLast = h;
    this.k++;
  }

  // Read the state at this moment into s (unrounded). The script's inputs are added by the caller.
  read(s) {
    const car = this.car, cam = this.cam, p = car.p, R = car.R, pos = car.pos, v = car.vel, ws = car.wheels;
    car.updateAxes();
    s.k = this.k; s.t = this.k / HZ;
    s.x = TEST.X0 - pos[0]; s.y = pos[2] - TEST.Z0;
    const hd = -this.hU; s.heading = hd;
    const vx = -v[0], vy = v[2], sp = hypot(vx, vy); s.speed = sp;
    s.yaw_rate = -car.w[1];
    // direction of travel relative to the nose, positive to the right (the scripts use this; it is not a column)
    let b = 0; if (sp > 0.5) { b = atan2(vx, vy) - hd; b -= 2 * Math.PI * Math.round(b / (2 * Math.PI)); } s.slip = b;
    // acceleration of the body over the step just finished, along the car's own level axes
    const ax = -this.ax, ay = this.az, sh = sin(hd), ch = cos(hd);
    s.lat_g = (ax * ch - ay * sh) / G; s.long_g = (ax * sh + ay * ch) / G;
    s.roll_deg = atan2(R[1], R[4]) * RAD;               // left side up = right side down = positive
    s.pitch_deg = asin(R[7] > 1 ? 1 : R[7] < -1 ? -1 : R[7]) * RAD;   // nose up positive
    const ff = ws[0].Fz + ws[1].Fz, all = ff + ws[2].Fz + ws[3].Fz; s.front_load_share = all > 1 ? ff / all : p.frontWeight / 100;
    s.steer = -car.steerN;
    s.cam_dist = hypot(cam.px - pos[0], cam.pz - pos[2]); s.cam_height = cam.py - cam.world.base(cam.px, cam.pz); s.cam_fov = cam.fov; s.cam_lag = p.camLag;
    // outer edge of each front tyre's contact patch: under the hub, half a tyre width out along the wheel's own axle
    for (let i = 0; i < 2; i++) {
      const W = ws[i], ly = W.ly0 + W.s;
      const hx = pos[0] + R[0] * W.lx + R[3] * ly + R[6] * W.lz, hz = pos[2] + R[2] * W.lx + R[5] * ly + R[8] * W.lz;
      const cs = cos(W.steer), sn = sin(W.steer); let fx = R[0] * sn + R[6] * cs, fz = R[2] * sn + R[8] * cs; const fl = hypot(fx, fz) || 1; fx /= fl; fz /= fl;
      const side = (i === 0 ? 1 : -1) * p.tyreWidth * 0.5, ex = hx + fz * side, ez = hz - fx * side;   // (fz, -fx) points to the wheel's left
      if (i === 0) { s.wfl_x = TEST.X0 - ex; s.wfl_y = ez - TEST.Z0; } else { s.wfr_x = TEST.X0 - ex; s.wfr_y = ez - TEST.Z0; }
    }
    return s;
  }
}
