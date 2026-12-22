// LEDGER drives the driving study's car (his ruling of 17 Nov: "His driving study tunes to the sheet; the game adopts
// it"). This is the cab and every car Tom drives: the study's round 3 vehicle (vehicle.js, params.js, collide.js,
// unchanged), stepped at its own 120 steps a second, with the study's hand-steering help, automatic gearbox, mild
// driver aids and its way of going into reverse (the brake held at a standstill). What LEDGER keeps of its own: the
// town it collides with, and the two cab fixes of 20 Nov (keys ease to lock and centre at LEDGER's rates, so the
// wheel never jerks on a release; a car that is boxed in or dead on a pole is never left stranded: drive.js).
import { G } from '../state.js';
import { RULES } from '../rules.js';
import { BLD, WALLS, PROPS, POSTS } from '../map.js';
import { LAB_SOLIDS, LAB_POSTS } from '../game/mapwalk.js';
import { Vehicle } from './vehicle.js';
import { defaultParams } from './params.js';
import { boxBox, boxCircle, resolve, M, HIT, CarProxy } from './collide.js';
import { weatherNow, env, setGroundReach, ledgeHits } from './world.js';
import { clamp, approach, MPH } from './util.js';
import { pow } from './dmath.js';
import { num } from '../game/data.js';
import LABS from '../../data/labs.json' with { type: 'json' };
import SOUNDS from '../../data/sounds.json' with { type: 'json' };
import { cabAudio, cabGearDip } from '../audio.js';

const DRIVING = RULES.driving;
export const STEP = 1 / 120;
const P = defaultParams();
const PAD_THROTTLE_CURVE = num('car.pad_throttle_curve'); // B-232
// B3 (6.11.3; light-weather.json weather.wet_road): the tyre model's wet-road grip factor follows the one wetness
// value: grip = 1 - 0.31 x wetness. The study's Vehicle reads p.wetGrip (its wet branch) and p.heavyGrip on every
// substep; these getters answer from the wetness world.js read this step, so the model and the drive log read one value.
const GRIP_PER_WETNESS = LABS.drive_yard.grip_per_wetness;
const wetGripNow = () => 1 - GRIP_PER_WETNESS * (env.wetness || 0);
Object.defineProperty(P, 'wetGrip', { get: wetGripNow, configurable: true });
Object.defineProperty(P, 'heavyGrip', { get: wetGripNow, configurable: true });
const findSound = (id) => {
  const walk = (o) => {
    if (!o || typeof o !== 'object') return null;
    if (o.id === id) return o;
    for (const k in o) {
      const r = walk(o[k]);
      if (r) return r;
    }
    return null;
  };
  return walk(SOUNDS);
};
const ROCK_LAYER = findSound('car_gear_dip').recipe.layers.find((l) => l.target === 'car_body_pitch_deg');
const ROCK_CURVE = ROCK_LAYER.curve;
const ROCK_END = ROCK_CURVE[ROCK_CURVE.length - 1][0];
const STEP_S = 1 / 60;
const curveAt = (c, t) => {
  if (t <= c[0][0]) return c[0][1];
  for (let i = 1; i < c.length; i++) {
    if (t <= c[i][0]) {
      const [t0, v0] = c[i - 1], [t1, v1] = c[i];
      return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0);
    }
  }
  return c[c.length - 1][1];
};
const REST = { wall: 0.14, post: 0.08, car: 0.12 },
  FRIC = { wall: 0.42, post: 0.45, car: 0.45 };
const SOLID = BLD.concat(WALLS).map((b) => ({ cx: (b.x0 + b.x1) / 2, cz: (b.z0 + b.z1) / 2, hx: (b.x1 - b.x0) / 2, hz: (b.z1 - b.z0) / 2, x0: b.x0, x1: b.x1, z0: b.z0, z1: b.z1 }));
const sbox = { x: 0, z: 0, ux: 1, uz: 0, hu: 0, vx: 0, vz: 1, hv: 0 };
const LEDGES = Array.from({ length: 12 }, () => ({ nx: 0, nz: 0, px: 0, pz: 0, depth: 0 }));

export const CAB = {
  veh: new Vehicle(P),
  proxy: null,
  acc: 0,
  k: { steer: 0, thr: 0, brk: 0, hb: 0 },
  revT: 0,
  touch: 9,
  crushV: 0,
  hits: [], // what this frame's steps met: { v: closing metres a second, kind, x, z }
  held: false, // B4f: put back this frame at the town's edge or water (drive.js deepIn)
  live: false,
  o: [0, 0, 0],
};
CAB.veh.auto = true;
CAB.veh.assists = 1;
CAB.proxy = new CarProxy(CAB.veh);
const move = (dx, dz) => {
  CAB.veh.pos[0] += dx;
  CAB.veh.pos[2] += dz;
};

// Put the study's car where the game's car stands (getting in, a load, a car put down somewhere by the game).
// PC2 (17 Dec): a car moved a little (worked clear, or put back a step) is put down on the ground found from where
// it stood, a step above it at most, as a character put back on the ground is (a cab worked clear beside a raised
// edge was set on top of it, 1.8 m up, and fell); getting in, a Reset or a load take the drawn ground there
const SEAT_REACH_M = 0.6, _o = [0, 0, 0];
export function seat(c, near = false) {
  const v = CAB.veh;
  setGroundReach(near && CAB.live ? v.origin(_o)[1] + SEAT_REACH_M : Infinity);
  v.hardReset(c.x, c.z, c.ang);
  v.auto = true;
  v.assists = 1;
  CAB.k.steer = CAB.k.thr = CAB.k.brk = CAB.k.hb = 0;
  CAB.acc = 0;
  CAB.revT = 0;
  CAB.touch = 9;
  CAB.crushV = 0;
  CAB.live = true;
  prevGearSel = v.gearSel;
  rockT = -1;
}
// The game's car from the study's: where the middle of the wheelbase is, the heading, the speed along the car.
export function read(c) {
  const v = CAB.veh;
  v.origin(CAB.o);
  c.x = CAB.o[0];
  c.z = CAB.o[2];
  c.ang = v.heading;
  c.v = v.speed;
}
// the study's Sim.drive: hand-steering help, and the automatic's reverse on a held brake at a standstill
function drive(inp, dt) {
  const car = CAB.veh,
    c = car.ctl;
  c.steer = car.handSteer(inp.steer, !!inp.analog, dt);
  c.handbrake = inp.handbrake || 0;
  let thr = inp.throttle,
    brk = inp.brake;
  const v = car.speed;
  if (car.gearSel === -1) {
    if (thr > 0.3 && v > -0.8) car.requestShift(1);
    else {
      const t = thr;
      thr = brk;
      brk = t;
    }
    CAB.revT = 0;
  } else {
    if (car.gearSel === 0 && car.shiftT <= 0) car.requestShift(1);
    if (brk > 0.5 && thr < 0.05 && Math.abs(v) < 0.5) {
      CAB.revT += dt;
      if (CAB.revT > 0.4) {
        car.requestShift(-1);
        CAB.revT = 0;
      }
    } else CAB.revT = 0;
  }
  c.throttle = thr;
  c.brake = brk;
}
function note(kind) {
  if (HIT.vn > 0.3) {
    if (CAB.touch > 0.2) CAB.hits.push({ v: HIT.vn, kind, x: HIT.px, z: HIT.pz });
    CAB.touch = 0;
  }
  if (HIT.vn > CAB.crushV) CAB.crushV = HIT.vn;
  CAB.touching = true;
}
// The study's collideCar, against the Hook: buildings and walls as boxes, lamp columns and street furniture as
// posts, the other cars standing or moving in the street as round bodies that do not give.
function collide(dt, traffic) {
  const px = CAB.proxy,
    cap = CAB.veh.d.m * Math.max(40 * 9.81, (CAB.crushV * CAB.crushV) / 0.9) * dt;
  let b = px.sync();
  // B2f (B-218): the contact height is the bumper's over the ground the car stands on (it was 0.46 m over the
  // street's level 0, under the car's centre by its height on the yard's bank, so a knock there tipped it, not stopped it)
  px.yc = px.o[1] + 0.46;
  const reb = (k) => (CAB.crushV > 2 ? REST[k] * CAB.crushV : 0);
  // B2: in the Driving yard the cab drives in map.json's frame, against the map's own plots, water edge and things
  const lab = !!(G.lab && G.lab.drive);
  for (const s of lab ? LAB_SOLIDS : SOLID) {
    if (s.x1 < b.x - 2.6 || s.x0 > b.x + 2.6 || s.z1 < b.z - 2.6 || s.z0 > b.z + 2.6) continue;
    sbox.x = s.cx;
    sbox.z = s.cz;
    sbox.hu = s.hx;
    sbox.hv = s.hz;
    if (!boxBox(b, sbox)) continue;
    resolve(px, null, REST.wall, FRIC.wall, move, null, cap, 0.012, reb('wall'));
    note('wall');
    b = px.sync();
  }
  // B2f (B-218): a drawn ledge of the ground taller than a tyre's radius (raised setts, a terrace's step) stops the
  // car as a wall does: each touch round its box (qr/world.js ledgeHits), by the tyres' own radius, wherever the
  // ground is drawn
  if (lab) {
    const nl = ledgeHits(CAB.veh, b, LEDGES);
    for (let i = 0; i < nl; i++) {
      const H = LEDGES[i];
      M.n = 1;
      M.nx = H.nx;
      M.nz = H.nz;
      M.px[0] = H.px;
      M.pz[0] = H.pz;
      M.depth[0] = H.depth;
      resolve(px, null, REST.wall, FRIC.wall, move, null, cap, 0.012, reb('wall'));
      note('wall');
    }
    if (nl) b = px.sync();
  }
  for (const l of lab ? LAB_POSTS : POSTS) {
    if (Math.abs(l.x - b.x) > 3 || Math.abs(l.z - b.z) > 3) continue;
    if (!boxCircle(b, l.x, l.z, DRIVING.lampPostRadiusMetres)) continue;
    resolve(px, null, REST.post, FRIC.post, move, null, cap, 0.012, reb('post'));
    note('post');
    b = px.sync();
  }
  for (const p of lab ? [] : PROPS) {
    if (!p.r || Math.abs(p.x - b.x) > 5 || Math.abs(p.z - b.z) > 5) continue;
    let n;
    if (p.w) {
      sbox.x = p.x;
      sbox.z = p.z;
      sbox.hu = p.r;
      sbox.hv = p.w / 2;
      n = boxBox(b, sbox);
    } else n = boxCircle(b, p.x, p.z, p.r);
    if (!n) continue;
    resolve(px, null, REST.post, FRIC.post, move, null, cap, 0.012, reb('post'));
    note('prop');
    b = px.sync();
  }
  for (const t of traffic) {
    if (Math.abs(t.x - b.x) > 6 || Math.abs(t.z - b.z) > 6) continue;
    if (t.box) {
      // PC2-2: a standing car of the yard as a turned box (drive.js yardBodies); the solids above keep the box square
      const s0 = Math.sin(t.ang), c0 = Math.cos(t.ang);
      Object.assign(sbox, { x: t.x, z: t.z, ux: c0, uz: -s0, hu: t.hw, vx: s0, vz: c0, hv: t.hl }); // right-handed, as CarProxy's
      const n = boxBox(b, sbox);
      Object.assign(sbox, { ux: 1, uz: 0, vx: 0, vz: 1 });
      if (!n) continue;
    } else if (!boxCircle(b, t.x, t.z, t.r)) continue;
    resolve(px, null, REST.car, FRIC.car, move, null, cap, 0.02, CAB.crushV > 2 ? 0.1 * CAB.crushV : 0);
    note(t.parked ? 'parked' : 'car');
    b = px.sync();
  }
}
// One frame of the game: the steps the study's car is owed. inp: { kx: keys -1..1 (+ right), x: stick -1..1 (+ right),
// y: -1 brake .. 1 throttle, hb }. power: 0..1 (damage). traffic: [{x, z, r, parked}] near enough to matter.
export function stepCab(dt, inp, power, traffic) {
  const v = CAB.veh,
    k = CAB.k;
  CAB.hits.length = 0;
  CAB.held = false;
  weatherNow();
  v.powerScale = power;
  CAB.acc = Math.min(CAB.acc + dt, 14 * STEP);
  const stick = Math.abs(inp.x || 0) > 0.02,
    thrIn = Math.max(0, inp.y || 0),
    brkIn = Math.max(0, -(inp.y || 0)),
    analogPedals = inp.analogPedals;
  // B2 (B-195): the Driving yard runs the study's car in map.json's frame (x east, y north as its x and z), the
  // mirror of the study's own frame, where a turn to its left is a turn to the map's right; there the wheel is read
  // the other way round, so the cab turns the way the key or the stick says on the drawn yard
  const hand = G.lab && G.lab.drive ? -1 : 1;
  // whole steps only, and the same count whatever the last bits of the frame time are (a 60th is two steps, always)
  let owed = Math.floor(CAB.acc / STEP + 1e-6);
  CAB.acc -= owed * STEP;
  if (Math.abs(CAB.acc) < 1e-7) CAB.acc = 0;
  // B3: at rest in the Driving yard with no input the study's car is held still, so idle steps before a drive (the
  // door's own steps, a drill's start and a Reset) leave the same state whichever way they fall: the same input then
  // gives the same track (6.11.3 Test S; O7).
  const idle = !!(G.lab && G.lab.drive) && !stick && Math.abs(inp.kx || 0) < 1e-9 && Math.abs(inp.x || 0) <= 0.02 && Math.abs(inp.y || 0) < 1e-9 && !inp.hb;
  while (owed-- > 0) {
    if (idle && Math.abs(v.speed) < 0.05) continue;
    // keys are not a wheel: they ease to full lock and centre themselves, at LEDGER's rates (the cab fix of 20 Nov);
    // a stick is used as it is. In the study's frame, steering is positive to the left.
    const want = -hand * (inp.kx || 0);
    k.steer = approach(k.steer, want, STEP / (want === 0 || k.steer * want < 0 ? DRIVING.keysCentreRealSeconds : DRIVING.keysTurnToFullLockRealSeconds));
    // keys are not pedals either (the study's rates): they ramp, and a held brake key stops short of locking
    // B3f (B-232): R2's travel opens the throttle by the pad's pedal curve, so the pull follows how far it is
    // pressed (6.11.2; his brief of 17 Dec: a quarter press about a quarter of the pull); a straight map left the
    // car's clutch slipping at part travel (0.01 of full R2's pull at 25%)
    const thr = analogPedals ? (thrIn > 0 ? pow(thrIn, PAD_THROTTLE_CURVE) : 0) : thrIn > 0 ? 1 : 0,
      brk = analogPedals ? brkIn : brkIn > 0 ? P.keyBrakeMax : 0;
    k.thr = analogPedals ? thr : approach(k.thr, thr, STEP * (thr > k.thr ? P.keyThrottleIn : P.keyThrottleOut));
    k.brk = analogPedals ? brk : approach(k.brk, brk, STEP * (brk > k.brk ? P.keyBrakeIn : P.keyBrakeOut));
    k.hb = approach(k.hb, inp.hb ? 1 : 0, STEP * 9);
    drive({ steer: stick ? clamp(-hand * (inp.x || 0), -1, 1) : k.steer, analog: stick, throttle: k.thr, brake: k.brk, handbrake: k.hb }, STEP);
    setGroundReach(v.pos[1] + 0.3); // PC2 fix 1: the drawn ground under the car, never a face above its sills
    v.step(STEP);
    CAB.touch += STEP;
    if (!CAB.touching) CAB.crushV *= 0.85;
    CAB.touching = false;
    collide(STEP, traffic);
  }
}
// Left standing: held on its brakes (the study's park()).
export function park() {
  CAB.live = false;
}
// Somebody in the road: the car is slowed to this share of its speed (0 stops it).
export function slowTo(share) {
  const v = CAB.veh;
  v.vel[0] *= share;
  v.vel[2] *= share;
  for (const W of v.wheels) W.omega *= share;
}
// The game has set the car's speed itself: the study's car takes it up, in a gear that suits it.
export function setSpeed(c, speed) {
  const v = CAB.veh;
  v.reset(c.x, c.z, c.ang, Math.max(0, speed));
  if (speed < 0) {
    v.vel[0] = Math.sin(c.ang) * speed;
    v.vel[2] = Math.cos(c.ang) * speed;
  }
  v.speed = speed;
}
// B2: the cab carried whole in a save (O2 route R): the study Vehicle's every live field and the cab's own
// control state (keys easing, reverse timer, substep bank), so a drive after a restore is the drive without one.
function packVal(v) {
  if (typeof Float64Array !== 'undefined' && v instanceof Float64Array) return { __f64: Array.from(v) };
  if (Array.isArray(v)) return v.map(packVal);
  if (v && typeof v === 'object') {
    const o = {};
    for (const k of Object.keys(v)) o[k] = packVal(v[k]);
    return o;
  }
  return v;
}
function unpackInto(cur, s) {
  if (s && typeof s === 'object' && Array.isArray(s.__f64)) {
    const a = new Float64Array(s.__f64);
    if (cur instanceof Float64Array && cur.length === a.length) { cur.set(a); return cur; }
    return a;
  }
  if (Array.isArray(s)) {
    if (Array.isArray(cur)) { for (let i = 0; i < s.length; i++) cur[i] = unpackInto(cur[i], s[i]); return cur; }
    return s.map((x) => unpackInto(undefined, x));
  }
  if (s && typeof s === 'object') {
    if (cur && typeof cur === 'object' && !(cur instanceof Float64Array)) {
      for (const k of Object.keys(s)) cur[k] = unpackInto(cur[k], s[k]);
      return cur;
    }
    const o = {};
    for (const k of Object.keys(s)) o[k] = unpackInto(undefined, s[k]);
    return o;
  }
  return s;
}
export function cabSnapshot() {
  const v = CAB.veh, veh = {};
  for (const k of Object.keys(v)) {
    if (k === 'p' || k === 'g' || k === 'd') continue;
    veh[k] = packVal(v[k]);
  }
  return {
    veh,
    ctl: { steer: CAB.k.steer, thr: CAB.k.thr, brk: CAB.k.brk, hb: CAB.k.hb, revT: CAB.revT, touch: CAB.touch, crushV: CAB.crushV, acc: CAB.acc, live: CAB.live, touching: !!CAB.touching },
  };
}
export function cabRestore(s) {
  if (!s || typeof s !== 'object' || !s.veh || !s.ctl) return false;
  const v = CAB.veh;
  for (const k of Object.keys(s.veh)) {
    if (k === 'p' || k === 'g' || k === 'd') continue;
    v[k] = unpackInto(v[k], s.veh[k]);
  }
  const c = s.ctl;
  if (Number.isFinite(c.steer)) CAB.k.steer = c.steer;
  if (Number.isFinite(c.thr)) CAB.k.thr = c.thr;
  if (Number.isFinite(c.brk)) CAB.k.brk = c.brk;
  if (Number.isFinite(c.hb)) CAB.k.hb = c.hb;
  if (Number.isFinite(c.revT)) CAB.revT = c.revT;
  if (Number.isFinite(c.touch)) CAB.touch = c.touch;
  if (Number.isFinite(c.crushV)) CAB.crushV = c.crushV;
  if (Number.isFinite(c.acc)) CAB.acc = c.acc;
  CAB.live = !!c.live;
  CAB.touching = !!c.touching;
  v.auto = true;
  v.assists = 1;
  CAB.proxy = CAB.proxy || new CarProxy(v);
  prevGearSel = v.gearSel;
  rockT = -1;
  return true;
}

// ---------- B3: the drive log (LEDGER.driveLog(from); 6.11.3, B3 README) ----------
// One row a logic step while Frank is at the wheel, kept from launch; Reset does not clear it.
const DRIVE_LOG = [];
let prevGearSel = 1,
  rockT = -1,
  logicStepNo = 0;
export function setLogicStep(n) {
  logicStepNo = n;
}
export function clearDriveLog() {
  DRIVE_LOG.length = 0;
  prevGearSel = CAB.veh.gearSel;
  rockT = -1;
}
export function driveLog(from = 0) {
  const f = Math.max(0, Math.floor(from) || 0);
  return DRIVE_LOG.slice(f);
}
export function gripNow() {
  return wetGripNow();
}
// called once a logic step while Frank sits at the wheel (drive.js stepCar)
export function noteDriveStep() {
  const v = CAB.veh,
    g = v.gearSel,
    change = prevGearSel >= 1 && g >= 1 && g !== prevGearSel;
  prevGearSel = g;
  if (change) rockT = 0;
  else if (rockT >= 0) {
    rockT += STEP_S;
    if (rockT > ROCK_END) rockT = -1;
  }
  const rock = rockT >= 0 ? curveAt(ROCK_CURVE, rockT) : 0;
  const wetness = G.weather && Number.isFinite(G.weather.wet) ? G.weather.wet : 0;
  DRIVE_LOG.push({
    step: logicStepNo,
    drill: G.lab && G.lab.drive && G.lab.drill ? G.lab.drill.id : null,
    wetness,
    grip: wetGripNow(),
    gear: g,
    mph: Math.abs(v.speed) * MPH,
    change: !!change,
    rock,
  });
  if (change) cabGearDip(v.rpm);
  cabAudio({ active: true, rpm: v.rpm, throttle: v.ctl ? v.ctl.throttle : 0 });
}
export function stopCabSound() {
  cabAudio({ active: false });
}
