// Arcade driving and light traffic. Britain drives on the left.
// Also holds, for 8.11.1 and TP-06.2 (TP-05): the next car's body is made ready outside the logic step (bodyFor, makeSpareBodies).
import { G, hour, drivenCar } from './state.js';
import { hyp, clamp, rnd, pick, chance, angDiff } from './util.js';
import { blocked, ROUTES, BUS_STOPS, POSTS, whatBlocks , ROADS } from './map.js';
import { labBlocked, LAB_POSTS } from './game/mapwalk.js';
import { act } from './events.js';
import { sub, tomName } from './ui.js';
import { AT_ONCE, atOnce } from './talk_lines.js';
import { nightF } from './seeing.js';
import { buildCar, carLights } from './render/cars.js';
import { S } from './render/sync.js';
import { RULES } from './rules.js';
import * as QR from './qr/cab.js';
import { num } from './game/data.js';
import { LAB } from './labs.js';
import { yardCars } from './takecar.js'; // B3: 1.2.10, the yard's parked cars, each its own record
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_ABS_0P001 = num('code.top.drive.abs_0p001');
const N_ABS_0P05 = num('code.top.drive.abs_0p05');
const N_ABS_0P3 = num('code.top.drive.abs_0p3');
const N_ABS_0P6 = num('code.top.drive.abs_0p6');
const N_ABS_1EM6 = num('code.top.drive.abs_1em6');
const N_AXLES = num('code.top.drive.axles');
const N_BLOCKED_ARG_2 = num('code.top.drive.blocked_arg_2');
const N_CAB_HALF_WIDTH_METRES_0P3 = num('code.top.drive.cab_half_width_metres_0p3');
const N_CAB_HALF_WIDTH_METRES_0P45 = num('code.top.drive.cab_half_width_metres_0p45');
const N_CHANCE_ARG_0 = num('code.top.drive.chance_arg_0');
const N_COS = num('code.top.drive.cos');
const N_D_2P2 = num('code.top.drive.d_2p2');
const N_D_99 = num('code.top.drive.d_99');
const N_FX = num('code.top.drive.fx');
const N_FZ = num('code.top.drive.fz');
const N_HYP_0P02 = num('code.top.drive.hyp_0p02');
const N_HYP_12 = num('code.top.drive.hyp_12');
const N_I = num('code.top.drive.i');
const N_K_0P5 = num('code.top.drive.k_0p5');
const N_K_1P55 = num('code.top.drive.k_1p55');
const N_K_9 = num('code.top.drive.k_9');
const N_LAST_INDEX = num('code.top.drive.last_index');
const N_LEN = num('code.top.drive.len');
const N_MAX_ARG_0 = num('code.top.drive.max_arg_0');
const N_N_0P25 = num('code.top.drive.n_0p25');
const N_N_1P2 = num('code.top.drive.n_1p2');
const N_N_3P2 = num('code.top.drive.n_3p2');
const N_PF_2P25 = num('code.top.drive.pf_2p25');
const N_PF_2P35 = num('code.top.drive.pf_2p35');
const N_R_1P2 = num('code.top.drive.r_1p2');
const N_R_1P5 = num('code.top.drive.r_1p5');
const N_SHAKE_ARG_0 = num('code.top.drive.shake_arg_0');
const N_SIN = num('code.top.drive.sin');
const N_V = num('code.top.drive.v');
const N_WHAT_BLOCKS_ARG_2 = num('code.top.drive.what_blocks_arg_2');
const N_WORKED_CLEAR_AFTER_REAL_SECONDS = num('code.top.drive.worked_clear_after_real_seconds');
const N_X_0P3 = num('code.top.drive.x_0p3');
const N_X_0P35 = num('code.top.drive.x_0p35');
const N_X_1P55 = num('code.top.drive.x_1p55');
const N_X_1P9 = num('code.top.drive.x_1p9');
const N_Y = num('code.top.drive.y');
const N_Z_0P3 = num('code.top.drive.z_0p3');
const N_Z_14 = num('code.top.drive.z_14');
const N_Z_1P55 = num('code.top.drive.z_1p55');
const TRAFFIC = RULES.traffic;
const DRIVING = RULES.driving;

const T = {
  list: [],
  spawn: TRAFFIC.firstCarAfterRealSeconds,
  bus: TRAFFIC.firstBusAfterRealSeconds,
  crashCool: 0,
  scene: null,
};
const KINDS_ = [
  ['saloon', '#5a5a52'],
  ['hatch', '#7a2a22'],
  ['hatch', '#c8c2a8'],
  ['saloon', '#2a3f34'],
  ['van', '#d8d4c8'],
  ['saloon', '#3a2a4a'],
  ['hatch', '#8a6a1a'],
  ['flatbed', '#3a4a5a'],
];
export function initTraffic(scene) {
  T.scene = scene;
  T.list = [];
  // a body made ready for each kind of car and for the bus's two blinds, before the first step (see bodyFor)
  for (const k of KINDS_) WANTED.push([k[0], k[1], {}]);
  for (const blind of BUS_BLINDS) WANTED.push(['bus', BUS_COLOUR, { blind }]);
  makeSpareBodies();
}
// A body ready for the next car of each kind and colour (8.11.1, TP-06.2; TECH-PLAN 5: what is drawn is the
// page's work, after the steps). Building a car's picture took 3 to 7 ms of the logic step on the cloud's
// machine every time a car came into the street. The page now builds one ahead, outside the step: when the
// traffic is first set up, and again after any step that took one (the shell calls makeSpareBodies and times it
// apart). A car that comes takes the ready body; only if none is ready is one built in the step, as before.
// A body is a picture: nothing of the world is in it but its kind's length and width, the same for every body
// of that kind, so the same seed and keys give the same street whether a body was ready or not.
const SPARE = new Map(), // kind, colour and blind -> a body not yet on the street
  WANTED = []; // the kinds whose ready body was taken, or never made
const BUS_COLOUR = '#1f3f7a',
  BUS_BLINDS = ['14 STATION', '14 QUAY ST'];
const spareKey = (kind, color, o) => kind + '|' + color + '|' + ((o && o.blind) || '');
function bodyFor(kind, color, o) {
  const key = spareKey(kind, color, o),
    ready = SPARE.get(key);
  if (ready) SPARE.delete(key);
  if (!WANTED.some((w) => spareKey(w[0], w[1], w[2]) === key)) WANTED.push([kind, color, o]); // one asking a kind: never more waiting than there are kinds
  return ready || buildCar(kind, color, Object.assign({ driver: true }, o));
}
export function makeSpareBodies() {
  let made = 0;
  while (WANTED.length) {
    const [kind, color, o] = WANTED.shift(),
      key = spareKey(kind, color, o);
    if (SPARE.has(key)) continue;
    SPARE.set(key, buildCar(kind, color, Object.assign({ driver: true }, o)));
    made++;
  }
  return made;
}
// round 6: a lamp post (the column, not a wall bracket) stands in the way of the cab
// B2: in the Driving yard (lab.drive) the cab's world is map.json's own frame: the map's plots, water and things.
const inLabDrive = () => !!(G.lab && G.lab.drive);
const blockedAt = (x, z, r) => (inLabDrive() ? labBlocked(x, z, r) : blocked(x, z, r));
const postsNow = () => (inLabDrive() ? LAB_POSTS : POSTS);
const postAt = (x, z, r) => {
  for (const l of postsNow()) if (hyp(x, z, l.x, l.z) < r + DRIVING.lampPostRadiusMetres) return true;
  return false;
};
// the car, van or bus standing at this spot, if one is (round 6: split out of solidAt so a crash can name it)
function trafficAt(x, z, r, self, parkedOnly) {
  for (const v of S.traffic) {
    if (v === self || !v.car.g.visible || (parkedOnly && !v.parked)) continue;
    if (hyp(x, z, v.x, v.z) < r + v.r) return v;
    if (v.car.len > N_LEN) {
      const a = v.car.g.rotation.y;
      for (const k of [-1, 1])
        if (
          hyp(x, z, v.x + Math.sin(a) * k * v.car.len * N_X_0P3, v.z + Math.cos(a) * k * v.car.len * N_Z_0P3) <
          r + v.r
        )
          return v;
    }
  }
  return null;
}
function solidAt(x, z, r, self, parkedOnly) {
  if (blockedAt(x, z, r)) return true;
  if (postAt(x, z, r)) return true;
  return !!trafficAt(x, z, r, self, parkedOnly);
}
// The cab Tom drives.
// Round 6 (the gate): what the cab is doing that a save does not hold: the eased steering, a jam being timed.
const CAB = { steer: 0, jam: 0, wedged: false, boxed: null, last: null };
// B2: the driving yard (lab-driving). Its start seats the study's cab at the yard's place; a restore puts the cab's
// saved state back and lets the next step go on from it (the study's state was restored whole, never seated again).
let SKIP_SEAT = false;
export function driveLabStart(c) {
  CAB.steer = 0;
  CAB.jam = 0;
  CAB.wedged = false;
  CAB.boxed = null;
  CAB.last = null;
  T.crashCool = 0;
  if (G.lab && G.lab.drive) G.lab.chase = null;
  QR.seat(c);
}
// B3 (6.11.3, Chase drill): the chasing car, from quay-run police.js and traffic.js: it follows behind the cab.
// Its state rides on G.lab.chase (a lab is outside every save) for sync.js to draw; stepped once a logic step.
export function stepChase(dt) {
  const c = drivenCar(); // the car Frank drives: the cab, or a parked car he took (1.2.10)
  if (!G.lab || !G.lab.drive || !G.lab.drill || G.lab.drill.id !== 'LAB-DRIVE-CHASE') {
    if (G.lab) G.lab.chase = null;
    return;
  }
  const cfg = LAB.drive_yard.chase_car;
  if (!G.lab.chase) {
    G.lab.chase = {
      x: c.x - Math.sin(c.ang) * cfg.behind_m + Math.cos(c.ang) * cfg.side_m,
      z: c.z - Math.cos(c.ang) * cfg.behind_m - Math.sin(c.ang) * cfg.side_m,
      ang: c.ang,
    };
    return;
  }
  const ch = G.lab.chase,
    weave = Math.sin(G.played * 1.6) * 0.5,
    tx = c.x - Math.sin(c.ang) * cfg.behind_m + Math.cos(c.ang) * (cfg.side_m + weave),
    tz = c.z - Math.cos(c.ang) * cfg.behind_m - Math.sin(c.ang) * (cfg.side_m + weave),
    dx = tx - ch.x,
    dz = tz - ch.z,
    d = hyp(dx, dz),
    cap = (cfg.top_mph / 2.2369362920544) * dt;
  if (d > 1e-6) {
    const k = Math.min(1, Math.min(d, cap) / d);
    ch.x += dx * k;
    ch.z += dz * k;
  }
  // PC2-2: never through the car he drives
  const gx = ch.x - c.x,
    gz = ch.z - c.z,
    g = hyp(gx, gz);
  if (g < cfg.keep_m && g > 0) {
    ch.x = c.x + (gx / g) * cfg.keep_m;
    ch.z = c.z + (gz / g) * cfg.keep_m;
  }
  ch.ang = Math.atan2(c.x - ch.x, c.z - ch.z);
}
// B3: the study's state is saved with the cab's record (saving.js) whichever car he drove; it goes back to the car
// he was driving at the save (main.js loadWeek passes it, from the cab's record, beside that car).
export function restoreDriveCab(car, qr) {
  const saved = qr || (car && car.qr);
  CAB.steer = 0;
  CAB.jam = 0;
  CAB.boxed = null;
  CAB.last = null;
  if (saved && QR.cabRestore(saved)) SKIP_SEAT = true;
  else QR.seat(car);
  if (car && 'qr' in car) delete car.qr;
}
// for the test hook: the eased steering, whether the cab is wedged, and whether it stands clear of everything solid
export const cabFeel = () => ({
  steerMinusOneToOne: CAB.steer,
  wedged: CAB.wedged,
  standsClear: !poseHit(G.car.x, G.car.z, G.car.ang),
  standsClearOfFixedThings: !poseHit(G.car.x, G.car.z, G.car.ang, true), // walls, posts, parked cars: not a car in the road
});
// for the test hook: what stands on the street besides the map's own things
export const streetThings = () => ({
  lampPosts: POSTS.map((l) => ({ xMetres: l.x, zMetres: l.z, radiusMetres: DRIVING.lampPostRadiusMetres })),
  cars: S.traffic.map((v) => ({
    xMetres: v.x,
    zMetres: v.z,
    facingRadians: v.car.g.rotation.y,
    lengthMetres: v.car.len,
    widthMetres: v.car.wid,
    parked: !!v.parked,
    bus: !!v.bus,
    speedMetresPerSecond: v.v || v.sp || 0,
  })),
});
// The one-shot (the clumsy run's fault): a vehicle standing or passing between the camera and Tom hides him. The
// camera comes in front of any vehicle its arm crosses below the vehicle's roof (player.js).
export function vehicleAt(x, z, y) {
  const K = RULES.game.feel.cameraAndVehicles;
  for (const v of S.traffic) {
    if (y >= (v.bus ? K.busRoofMetres : K.carRoofMetres)) continue;
    const dx = x - v.x,
      dz = z - v.z,
      len = (v.car.len || K.carLengthMetres) / 2 + K.grownMetres;
    if (Math.abs(dx) > len || Math.abs(dz) > len) continue;
    const a = v.car.g.rotation.y,
      along = dx * Math.sin(a) + dz * Math.cos(a),
      across = dx * Math.cos(a) - dz * Math.sin(a);
    if (Math.abs(along) < len && Math.abs(across) < (v.car.wid || K.carWidthMetres) / 2 + K.grownMetres) return true;
  }
  // his own cab, when he is on foot beside it
  if (!G.tom.inCar && y < K.carRoofMetres) {
    const c = G.car,
      dx = x - c.x,
      dz = z - c.z,
      along = dx * Math.sin(c.ang) + dz * Math.cos(c.ang),
      across = dx * Math.cos(c.ang) - dz * Math.sin(c.ang);
    if (Math.abs(along) < K.cabHalfLengthMetres && Math.abs(across) < K.cabHalfWidthMetres) return true;
  }
  return false;
}
const AXLES = [N_AXLES, 0, -N_AXLES];
// B3 (1.2.10): in the Driving yard the cars standing there are solid to the car he drives, each as a box as long and
// wide as a car, turned as it stands (PC2-2): the cab when he drives a parked car he took, and every parked car he
// is not in. They stand, so a knock never moves them (the study's other cars do not give either).
function yardBodies(c, out) {
  if (!inLabDrive()) return;
  for (const o of [G.car, ...yardCars()]) {
    if (o === c || hyp(o.x, o.z, c.x, c.z) > N_HYP_12) continue;
    // PC2-2 (17 Dec): each as its own box, long and wide as the car, turned as it stands (three round bodies let the
    // cab's corner into a parked car's corner and flank; the first judge saw the cab's nose merged into the saloon)
    out.push({ x: o.x, z: o.z, ang: o.ang, hl: RULES.game.feel.cameraAndVehicles.carLengthMetres / 2, hw: DRIVING.cabHalfWidthMetres, r: DRIVING.cabHalfWidthMetres, box: true, parked: true });
  }
}
// would the cab, standing here at this heading, be in something solid?
function poseHit(x, z, ang, fixedOnly) {
  const fx = Math.sin(ang),
    fz = Math.cos(ang);
  for (const k of AXLES)
    if (solidAt(x + fx * k, z + fz * k, DRIVING.cabHalfWidthMetres, null, fixedOnly)) return true;
  // a post is thin enough to slip between two of the three circles: the two gaps are looked at as well
  for (const k of AXLES)
    if (k && postAt(x + (fx * k) / 2, z + (fz * k) / 2, DRIVING.cabHalfWidthMetres)) return true;
  return false;
}
// how far the cab could roll along its own line, this way (dir 1 ahead, -1 back), before meeting something
function playAlong(c, dir, most) {
  const fx = Math.sin(c.ang) * dir,
    fz = Math.cos(c.ang) * dir,
    e = DRIVING.wedgedLooksEveryMetres;
  let d = 0;
  while (d + e <= most && !poseHit(c.x + fx * (d + e), c.z + fz * (d + e), c.ang)) d += e;
  return d;
}
// How far along its own line, this way (1 ahead, -1 back), a wedged cab would first stand clear (Infinity: not in reach)
function clearAlong(c, dir) {
  const fx = Math.sin(c.ang) * dir,
    fz = Math.cos(c.ang) * dir;
  for (let d = DRIVING.wedgedLooksEveryMetres; d <= DRIVING.wedgedLooksMetres; d += DRIVING.wedgedLooksEveryMetres)
    if (!poseHit(c.x + fx * d, c.z + fz * d, c.ang)) return d;
  return Infinity;
}
// Which ways a wedged cab may move: the way that leads out soonest, and the other way too when it is about as
// near (a post at its middle). Never the long way, which would be through to the far side of a wall.
function wayOut(c) {
  const back = clearAlong(c, -1),
    ahead = clearAlong(c, 1),
    near = Math.min(back, ahead) + DRIVING.wedgedEitherWayWithinMetres;
  return {
    back: back < Infinity && back <= near,
    ahead: ahead < Infinity && ahead <= near,
    any: back < Infinity || ahead < Infinity,
  };
}
// A cab with no room either way is put on the nearest ground where it stands clear and has room to roll.
function workClear(c) {
  const room = (x, z, a) => {
    if (poseHit(x, z, a)) return false;
    const q = { x, z, ang: a };
    return (
      playAlong(q, 1, DRIVING.workedClearNeedsMetresOfPlay) + playAlong(q, -1, DRIVING.workedClearNeedsMetresOfPlay) >=
      DRIVING.workedClearNeedsMetresOfPlay
    );
  };
  for (let r = 1; r <= DRIVING.workedClearSearchMetres; r++)
    for (let k = 0; k < DRIVING.looksRoundInDirections; k++) {
      const a = (k * 2 * Math.PI) / DRIVING.looksRoundInDirections,
        x = c.x - Math.sin(c.ang + a) * r,
        z = c.z - Math.cos(c.ang + a) * r;
      for (const turn of [0, Math.PI / 2, -Math.PI / 2, Math.PI])
        if (room(x, z, c.ang + turn)) {
          c.x = x;
          c.z = z;
          c.ang += turn;
          c.v = 0;
          return true;
        }
    }
  return false;
}
// what the cab has just met, in plain words, for the line on screen
function hitWhat(c, dt) {
  const fx = Math.sin(c.ang),
    fz = Math.cos(c.ang),
    dir = Math.sign(c.v || 1),
    r = DRIVING.cabHalfWidthMetres,
    reach = dir * (Math.abs(c.v) * dt + DRIVING.wedgedLooksEveryMetres);
  for (const k of [AXLES[0] * dir, 0, -AXLES[0] * dir, (AXLES[0] * dir) / 2, (-AXLES[0] * dir) / 2]) {
    const x = c.x + fx * (k + reach),
      z = c.z + fz * (k + reach),
      v = trafficAt(x, z, r, null);
    if (v) return v.parked ? 'a parked car' : v.bus ? 'the bus' : 'a car in the road';
    if (postAt(x, z, r)) return 'a lamp post';
    const w = whatBlocks(x, z, r);
    if (w) return w;
  }
  return 'something';
}
export function stepCar(dt, inp) {
  // B3 (1.2.10): the car he sits in, the cab or a parked car he took in the Driving yard, each driven as itself
  const c = drivenCar(),
    t = G.tom;
  T.crashCool -= dt;
  if (!t.inCar) {
    // left standing: held on its brakes
    c.v *= Math.max(0, 1 - dt * DRIVING.rollsToAStopPerSecond);
    c.braking = false;
    CAB.steer = 0;
    CAB.jam = 0;
    CAB.wedged = false;
    CAB.boxed = null;
    QR.park();
    QR.stopCabSound();
    return;
  }
  // The car is the driving study's (qr/cab.js). It is sat where the game's car stands whenever the game has moved
  // the car itself (getting in, a load, a car fetched back or worked clear).
  if (SKIP_SEAT) { SKIP_SEAT = false; CAB.last = [c.x, c.z, c.ang, c.v]; }
  else if (!QR.CAB.live || !CAB.last || hyp(c.x, c.z, CAB.last[0], CAB.last[1]) > N_HYP_0P02 || Math.abs(c.ang - CAB.last[2]) > N_ABS_0P001) QR.seat(c);
  else if (Math.abs(c.v - CAB.last[N_LAST_INDEX]) > N_ABS_1EM6) QR.setSpeed(c, c.v); // the game itself has changed its speed (a wreck rolling to rest, a test's own run-up)
  const thr = inp.y,
    hb = inp.hb,
    cars = G.x && G.x.cars,
    dead = !!(cars && cars.wrecked && G.played - cars.wrecked.played > RULES.game.cars.wreckRollsOnRealSeconds),
    x0 = c.x,
    z0 = c.z,
    a0 = c.ang;
  CAB.steer = (inLabDrive() ? 1 : -1) * QR.CAB.k.steer; // the eased wheel, for the picture and the tests (positive to the right, as before; B-195: the yard's frame is the study's mirror)
  c.braking = (thr < 0 && c.v > DRIVING.brakeLightsAboveMetresPerSecond) || hb;
  const near = [];
  for (const v of S.traffic) if (v.car.g.visible && hyp(v.x, v.z, c.x, c.z) < N_HYP_12) near.push(v);
  yardBodies(c, near);
  QR.stepCab(dt, dead ? { kx: inp.kx, x: inp.x, y: -N_Y, hb: false } : inp, dead ? 0 : 1 - c.dmg * DRIVING.damageSlowsByShare, near);
  QR.read(c);
  QR.noteDriveStep(); // B3: one drive-log row a logic step while Frank is at the wheel (LEDGER.driveLog)
  // never inside the town: water, the edge of the map, anything the solver did not hold (a rare deep overlap)
  if (deepIn(c)) {
    c.x = x0;
    c.z = z0;
    c.ang = a0;
    c.v = 0;
    QR.seat(c, true);
    QR.CAB.held = true;
  }
  // a crash, said in words at once with what it has done to the car (ER-CORE-02, ER-DRIVE-08)
  for (const h of QR.CAB.hits) {
    if (h.v <= DRIVING.crashAboveMetresPerSecond || T.crashCool > 0) continue;
    T.crashCool = DRIVING.crashCountedEveryRealSeconds;
    const what = h.kind === 'post' ? 'a lamp post' : h.kind === 'parked' ? 'a parked car' : h.kind === 'car' ? 'a car in the road' : whatBlocks(h.x, h.z, N_WHAT_BLOCKS_ARG_2) || hitWhat(c, dt),
      worst = c.dmg >= DRIVING.damageAtMost;
    c.dmg = Math.min(DRIVING.damageAtMost, c.dmg + 1);
    act('crash', { noiseR: DRIVING.crashNoiseCarriesMetres });
    if (G.hooks.emit) G.hooks.emit('cars.crash', { speed: h.v, what }); // the whole game: from about 35 mph it will not drive on (game/cars.js)
    if (G.hooks.sfx) G.hooks.sfx('crash');
    if (G.hooks.shake) G.hooks.shake(N_SHAKE_ARG_0);
    sub(atOnce(worst ? AT_ONCE.crash.again : AT_ONCE.crash['dent' + c.dmg] || AT_ONCE.crash.again, { what }), '', 'over', DRIVING.crashLineShowsRealSeconds);
  }
  // never stranded (ER-DRIVE-01, the cab fix of 20 Nov): pressing and not moving, with no room to roll either way,
  // the cab is worked clear onto the nearest open ground
  if (!dead && Math.abs(thr) > DRIVING.workedClearThrottleAbove && Math.abs(c.v) < N_ABS_0P3) {
    if (!CAB.boxed) CAB.boxed = [c.x, c.z];
    CAB.jam += dt;
    if (hyp(c.x, c.z, CAB.boxed[0], CAB.boxed[1]) > DRIVING.boxedInBelowMetresOfPlay) {
      CAB.boxed = null;
      CAB.jam = 0;
    } else if (CAB.jam > DRIVING.workedClearAfterRealSeconds * N_WORKED_CLEAR_AFTER_REAL_SECONDS && playAlong(c, 1, DRIVING.boxedInLooksMetres) + playAlong(c, -1, DRIVING.boxedInLooksMetres) < DRIVING.boxedInBelowMetresOfPlay && workClear(c)) {
      CAB.boxed = null;
      CAB.jam = 0;
      QR.seat(c, true); // PC2: on the ground beside where it was jammed, not on top of the edge it met
      sub(AT_ONCE.jam.clear, '', 'over', DRIVING.crashLineShowsRealSeconds);
    }
  } else if (Math.abs(c.v) > N_ABS_0P6) {
    CAB.boxed = null;
    CAB.jam = 0;
  }
  const fx = Math.sin(c.ang),
    fz = Math.cos(c.ang),
    vWas = c.v;
  // people in the road (PC2 item 16, 17 Dec: none in the Driving yard: the town's people stand in the old town's
  // frame, drawn elsewhere, and the yard has no people of its own, so the cab "clipped" men nobody could see)
  for (const P of inLabDrive() ? [] : G.named.concat(G.crowd)) {
    if (P.gone || P.down || P.dead || P.space !== 'street' || P.inCar) continue;
    // against the whole car, nose, tail and flanks (the study's car turns in its own length: a flank can meet a man too)
    const pdx = P.x - c.x,
      pdz = P.z - c.z,
      pf = pdx * fx + pdz * fz,
      pl = pdx * fz - pdz * fx,
      d = hyp(P.x, P.z, c.x + fx * N_FX * Math.sign(c.v || 1), c.z + fz * N_FZ * Math.sign(c.v || 1)),
      flank = Math.abs(pl) < DRIVING.cabHalfWidthMetres + N_CAB_HALF_WIDTH_METRES_0P3 && pf > -N_PF_2P25 && pf < N_PF_2P35 && Math.abs(c.v) > N_ABS_0P05;
    if (d > DRIVING.hitsAPersonWithinMetres && !flank) continue;
    if (Math.abs(c.v) > DRIVING.knocksDownAboveMetresPerSecond) {
      P.down = true;
      P.hurt = clamp(
        (P.hurt || 0) + Math.abs(c.v) * DRIVING.hurtPerMetrePerSecond,
        0,
        DRIVING.runDownHurtAtMost,
      );
      P.downT = G.t + DRIVING.runDownStaysDownGameMinutes;
      P.route = null;
      P.moving = false;
      act('knocked', {
        target: P.anon ? undefined : P.id,
        name: P.def.name,
        noiseR: DRIVING.runDownNoiseCarriesMetres,
      });
      // round 6: said in words at once, by the name Tom knows them by. A car hurts and never kills.
      sub(
        atOnce(
          Math.abs(c.v) < DRIVING.runDownIsAClipBelowMetresPerSecond ? AT_ONCE.knocked.clip : AT_ONCE.knocked.hard,
          { t: tomName(P) },
        ),
        '',
        'over',
        DRIVING.runDownLineShowsRealSeconds,
      );
      if (G.hooks.emit) G.hooks.emit('cars.hit', { P, speed: Math.abs(c.v) }); // the whole game: the choice is put at once (game/cars.js)
      c.v *= DRIVING.slowsToShareAfterHitting;
      if (G.hooks.sfx) G.hooks.sfx('hit');
      if (!P.anon) {
        P.mind.regard = clamp(P.mind.regard - DRIVING.regardLostWhenRunDown, -1, 1);
      }
    } else {
      c.v = 0;
      // he steps out from the side of the car, clear of it
      const side = pl >= 0 ? 1 : -1,
        out = Math.max(N_MAX_ARG_0, DRIVING.cabHalfWidthMetres + N_CAB_HALF_WIDTH_METRES_0P45 - Math.abs(pl));
      const px = P.x + fz * side * out,
        pz = P.z - fx * side * out;
      if (!blockedAt(px, pz)) {
        P.x = px;
        P.z = pz;
      }
    }
  }
  if (c.v !== vWas) QR.slowTo(vWas ? c.v / vWas : 0); // somebody in the road stopped or slowed it
  CAB.last = [c.x, c.z, c.ang, c.v];
  t.x = c.x;
  t.z = c.z;
  t.ang = c.ang;
  t.v = Math.abs(c.v);
}
// is the middle line of the cab well inside something (water and the map's edge count)?
function deepIn(c) {
  const fx = Math.sin(c.ang),
    fz = Math.cos(c.ang);
  for (const k of AXLES) if (blockedAt(c.x + fx * k, c.z + fz * k, N_BLOCKED_ARG_2)) return true;
  return false;
}
export function nearCar(d = DRIVING.nearTheCabWithinMetres) {
  return hyp(G.tom.x, G.tom.z, G.car.x, G.car.z) < d;
}
// Round 6 (the gate): what stops a man on foot besides the map: lamp posts, parked cars, cars in the road. A step
// is refused only when it takes him deeper into one of them, so he can always walk out of anything he finds
// himself inside. (ox, oz): where he stands now.
const carDepth = (v, x, z, rad) => {
  const a = v.car.g.rotation.y,
    sn = Math.sin(a),
    cs = Math.cos(a),
    dx = x - v.x,
    dz = z - v.z;
  return Math.min(
    v.car.len / 2 + rad - Math.abs(dx * sn + dz * cs),
    v.car.wid / 2 + rad - Math.abs(dx * cs - dz * sn),
  );
};
export function footSolid(x, z, ox, oz, rad) {
  for (const l of postsNow()) {
    const d = hyp(x, z, l.x, l.z);
    if (d < rad + DRIVING.lampPostRadiusMetres && d < hyp(ox, oz, l.x, l.z)) return true;
  }
  for (const v of S.traffic) {
    if (!v.car.g.visible) continue;
    const pen = carDepth(v, x, z, rad);
    if (pen > 0 && pen > carDepth(v, ox, oz, rad)) return true;
  }
  return false;
}
// is this spot clear ground for a man: not in the map's solids, a post or a car
export function footClear(x, z, rad) {
  if (blockedAt(x, z, rad)) return false;
  for (const l of postsNow()) if (hyp(x, z, l.x, l.z) < rad + DRIVING.lampPostRadiusMetres) return false;
  for (const v of S.traffic) if (v.car.g.visible && carDepth(v, x, z, rad) > 0) return false;
  // B3 (1.2.10): in the Driving yard the cars standing there, other than the one he is in, are not clear ground
  if (inLabDrive()) {
    const own = G.tom.inCar ? drivenCar() : null;
    for (const o of [G.car, ...yardCars()]) {
      if (o === own) continue;
      for (const k of AXLES) if (hyp(x, z, o.x + Math.sin(o.ang) * k, o.z + Math.cos(o.ang) * k) < DRIVING.cabHalfWidthMetres + rad) return false;
    }
  }
  return true;
}
// the nearest clear ground to a spot, looked for in widening rings (null when there is none in reach)
export function clearGround(x, z, rad, most, step, ok = () => true) {
  for (let r = step; r <= most; r += step)
    for (let k = 0; k < DRIVING.looksRoundInDirections; k++) {
      const a = (k * 2 * Math.PI) / DRIVING.looksRoundInDirections,
        px = x + Math.sin(a) * r,
        pz = z + Math.cos(a) * r;
      if (footClear(px, pz, rad) && ok(px, pz)) return [px, pz];
    }
  return null;
}
// which side of the car is nearer a pavement: 1 its right, -1 its left
function nearerKerb(c) {
  const d = (s) => {
    for (let k = N_K_1P55; k < N_K_9; k += N_K_0P5) {
      const x = c.x + -Math.cos(c.ang) * s * k,
        z = c.z + Math.sin(c.ang) * s * k;
      if (!ROADS.some((r) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1)) return k;
    }
    return N_D_99;
  };
  return d(1) <= d(-1) ? 1 : -1;
}
export function exitPoint() {
  const c = drivenCar(), // the car he is getting out of (B3: a taken parked car in the Driving yard, else the cab)
    R = DRIVING.exitBodyRadiusMetres;
  // the one-shot: he gets out on the kerb side when that door is clear, by the road side when it is not
  const sideX = (s) => c.x + -Math.cos(c.ang) * s * N_X_1P55,
    sideZ = (s) => c.z + Math.sin(c.ang) * s * N_Z_1P55,
    onRoad = (x, z) => ROADS.some((r) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1),
    kerb = onRoad(sideX(1), sideZ(1)) && !onRoad(sideX(-1), sideZ(-1)) ? -1 : !onRoad(sideX(1), sideZ(1)) && onRoad(sideX(-1), sideZ(-1)) ? 1 : nearerKerb(c);
  for (const [s, k] of [
    [kerb, 0],
    [-kerb, 0],
    [kerb, N_N_1P2],
    [-kerb, N_N_1P2],
    [0, -N_N_3P2],
  ]) {
    const x = c.x + -Math.cos(c.ang) * s * N_X_1P55 + Math.sin(c.ang) * (s ? k : -N_SIN),
      z = c.z + Math.sin(c.ang) * s * N_Z_1P55 + Math.cos(c.ang) * (s ? k : -N_COS);
    if (footClear(x, z, R)) return [x, z];
  }
  // round 6 (ER-DRIVE-07): a blocked door never traps him. No door has clear ground: he climbs out to the nearest
  // clear ground beside the cab instead of into whatever is against it.
  const offCab = (px, pz) => {
    for (const k of AXLES)
      if (hyp(px, pz, c.x + Math.sin(c.ang) * k, c.z + Math.cos(c.ang) * k) < RULES.tom.cabBodyRadiusMetres + R)
        return false;
    return true;
  };
  return (
    clearGround(c.x, c.z, R, DRIVING.exitSearchMetres, DRIVING.exitSearchStepMetres, offCab) || [c.x + 2, c.z]
  );
}

// Other people's cars, and the corporation bus.
function spawn(kind, color, route, o = {}) {
  const pts = ROUTES[route];
  const car = bodyFor(kind, color, o);
  T.scene.add(car.g);
  const v = {
    car,
    route,
    pts,
    i: 0,
    x: pts[0][0],
    z: pts[0][1],
    v: kind === 'bus' ? TRAFFIC.busStartsMetresPerSecond : TRAFFIC.carStartsMetresPerSecond,
    max:
      kind === 'bus'
        ? TRAFFIC.busTopMetresPerSecond
        : rnd(TRAFFIC.carTopMetresPerSecondAtLeast, TRAFFIC.carTopMetresPerSecondAtMost),
    r: kind === 'bus' ? N_R_1P5 : N_R_1P2,
    stop: 0,
    bus: kind === 'bus',
    made: { kind, color, o }, // what the save needs to build its body again
  };
  v.ang = Math.atan2(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]);
  car.g.position.set(v.x, 0, v.z);
  car.g.rotation.y = v.ang;
  for (const o2 of S.traffic)
    if (!o2.parked && hyp(o2.x, o2.z, v.x, v.z) < TRAFFIC.spawnClearMetres) {
      T.scene.remove(car.g);
      return null;
    }
  S.traffic.push(v);
  T.list.push(v);
  return v;
}
export function spawnBusLeaving() {
  const v = spawn('bus', BUS_COLOUR, 'E', { blind: BUS_BLINDS[0] });
  if (v) {
    v.i = N_I;
    v.x = -N_X_1P9;
    v.z = N_Z_14;
    v.ang = Math.PI;
  }
}
export function stepTraffic(dt) {
  const t = G.tom,
    h = hour(),
    n = nightF(),
    want =
      h < TRAFFIC.noCarsBeforeHour
        ? 0
        : h < TRAFFIC.fewCarsBeforeHour
          ? 1
          : h < TRAFFIC.dayCarsBeforeHour
            ? TRAFFIC.carsByDay
            : h < TRAFFIC.eveningCarsBeforeHour
              ? 2
              : 1;
  T.spawn -= dt;
  T.bus -= dt;
  if (T.spawn <= 0) {
    T.spawn = rnd(TRAFFIC.nextCarAfterRealSecondsAtLeast, TRAFFIC.nextCarAfterRealSecondsAtMost);
    if (T.list.filter((v) => !v.bus).length < want) {
      const k = pick(KINDS_);
      spawn(k[0], k[1], pick(['A', 'B', 'C', 'D', 'E', 'F', 'C', 'D']));
    }
  }
  if (T.bus <= 0) {
    T.bus = rnd(TRAFFIC.nextBusAfterRealSecondsAtLeast, TRAFFIC.nextBusAfterRealSecondsAtMost);
    if (h >= TRAFFIC.busesFromHour && h < TRAFFIC.busesUntilHour && !T.list.some((v) => v.bus))
      spawn('bus', BUS_COLOUR, chance(N_CHANCE_ARG_0) ? 'E' : 'B', { blind: chance(N_CHANCE_ARG_0) ? BUS_BLINDS[0] : BUS_BLINDS[1] });
  }
  for (let k = T.list.length - 1; k >= 0; k--) {
    const v = T.list[k],
      tgt = v.pts[v.i + 1];
    if (!tgt) {
      T.scene.remove(v.car.g);
      T.list.splice(k, 1);
      S.traffic.splice(S.traffic.indexOf(v), 1);
      continue;
    }
    const dx = tgt[0] - v.x,
      dz = tgt[1] - v.z,
      d = Math.hypot(dx, dz),
      want2 = Math.atan2(dx, dz);
    v.ang += clamp(
      angDiff(v.ang, want2),
      -TRAFFIC.turnRadiansPerSecond * dt,
      TRAFFIC.turnRadiansPerSecond * dt,
    );
    let sp =
      v.max *
      (Math.abs(angDiff(v.ang, want2)) > TRAFFIC.slowsWhenTurningAboveRadians
        ? TRAFFIC.turningSpeedShare
        : 1);
    // stop for anything ahead: Tom, his car, people, another vehicle
    const fx = Math.sin(v.ang),
      fz = Math.cos(v.ang),
      ahead = (x, z, r) => {
        const rx = x - v.x,
          rz = z - v.z,
          f = rx * fx + rz * fz,
          s = Math.abs(rx * fz - rz * fx);
        return (
          f > 0 && f < TRAFFIC.looksAheadMetres + v.v * TRAFFIC.looksAheadAddedPerMetrePerSecond && s < r
        );
      };
    let block =
      (!t.inCar && t.space === 'street' && ahead(t.x, t.z, TRAFFIC.stopsForTomWithinMetres)) ||
      ahead(G.car.x, G.car.z, TRAFFIC.stopsForTheCabWithinMetres);
    if (!block)
      for (const o of S.traffic) {
        if (o === v || o.parked) continue;
        if (ahead(o.x, o.z, TRAFFIC.stopsForACarWithinMetres)) {
          block = true;
          break;
        }
      }
    if (!block)
      for (const P of G.named.concat(G.crowd)) {
        if (P.gone || P.space !== 'street' || P.inCar) continue;
        if (
          Math.abs(P.x - v.x) < TRAFFIC.looksForPeopleWithinMetres &&
          Math.abs(P.z - v.z) < TRAFFIC.looksForPeopleWithinMetres &&
          ahead(P.x, P.z, TRAFFIC.stopsForAPersonWithinMetres)
        ) {
          block = true;
          break;
        }
      }
    if (v.bus && BUS_STOPS[v.route]) {
      const bs = BUS_STOPS[v.route],
        ds = hyp(v.x, v.z, bs[0], bs[1]);
      if (!v.stopped && ds < TRAFFIC.busStopWithinMetres) {
        v.stopped = true;
        v.stop = TRAFFIC.busWaitsRealSeconds;
      }
    }
    if (v.stop > 0) {
      v.stop -= dt;
      sp = 0;
    }
    if (block) sp = 0;
    v.v += clamp(
      sp - v.v,
      -TRAFFIC.brakingMetresPerSecondSquared * dt,
      TRAFFIC.accelerationMetresPerSecondSquared * dt,
    );
    v.x += fx * v.v * dt;
    v.z += fz * v.v * dt;
    if (d < N_D_2P2) v.i++;
    v.car.g.position.set(v.x, 0, v.z);
    v.car.g.rotation.y = v.ang;
    for (const w of v.car.wheels) w.rotation.x += (v.v * dt) / N_X_0P35;
    carLights(v.car, n > N_N_0P25, sp < v.v - N_V);
    v.car.g.visible = t.space === 'street';
  }
}
export function clearTraffic() {
  for (const v of T.list) {
    T.scene.remove(v.car.g);
    const i = S.traffic.indexOf(v);
    if (i >= 0) S.traffic.splice(i, 1);
  }
  T.list = [];
}
// The street's traffic as a new week or a new launch finds it: no car moving, both timers at their first values.
export function freshTraffic() {
  clearTraffic();
  T.spawn = TRAFFIC.firstCarAfterRealSeconds;
  T.bus = TRAFFIC.firstBusAfterRealSeconds;
  T.crashCool = 0;
}
// What the save holds of the traffic (L5: every change of state is saved): the timers and every moving car
// and bus as plain data. The drawn body and the route's points are made again on load.
export function trafficState() {
  return {
    spawn: T.spawn,
    bus: T.bus,
    crashCool: T.crashCool,
    list: T.list.map((v) => {
      const r = {};
      for (const k of Object.keys(v)) if (k !== 'car' && k !== 'pts' && typeof v[k] !== 'function') r[k] = v[k];
      return r;
    }),
  };
}
// Puts the saved traffic back: each car where it was, at its speed, on its route. A save with none (one
// converted from version 4) gets an empty street and the first timers.
export function restoreTraffic(s) {
  freshTraffic();
  if (!s) return 0;
  T.spawn = s.spawn;
  T.bus = s.bus;
  T.crashCool = s.crashCool || 0;
  for (const r of s.list || []) {
    if (!r.made || !ROUTES[r.route]) continue;
    const car = buildCar(r.made.kind, r.made.color, Object.assign({ driver: true }, r.made.o));
    T.scene.add(car.g);
    const v = Object.assign({ car, pts: ROUTES[r.route] }, r);
    car.g.position.set(v.x, 0, v.z);
    car.g.rotation.y = v.ang;
    S.traffic.push(v);
    T.list.push(v);
  }
  return T.list.length;
}
