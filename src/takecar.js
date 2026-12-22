// Builds: 1.2.10 (taking a parked car, light stage 1 form, built here for verb:getin): a parked car Frank may
// open is got into through its door by the same timed getin move as the cab (1.2.3: 120 logic steps, 2.0 s,
// data/labs.json drive_yard.getin.enter_steps); a locked one is forced in about 6 s (360 logic steps, E held,
// no minigame), heard at the force reach (40 m, data/tune.json noise.reach_day_m.forced_door; sounds.json
// door_forced, source.ledgerSound). Where: the Driving yard (data/labs.json drive_yard.take_car and
// drive_yard.parked_cars). The prototype's instant "Break into" hotspot (src/game/cars.js, A27) is not this.
// The taken car is driven as itself (B3 attempt 3, the audit of B-207): each parked car is its own record here
// (its place, heading and speed; its model, colour and plate from data), drawn as its own body (render/sync.js),
// and Frank, once seated, drives that record (state.js drivenCar); the cab stays where he left it. Getting out leaves
// the car where it stopped; a drill's start or Reset puts every car back at its start (main.js placeDriveStart).
import { G } from './state.js';
import { hyp } from './util.js';
import { LAB } from './labs.js';
import { noiseRadius } from './seeing.js';
import { enterCar } from './player.js';
import { beginIn, walkToDoor, climbTo, seatFree } from './seat.js'; // B4f: his way in by its door

const T = { lab: null, cars: [], move: null }; // yard run, its parked cars, the move in hand ({ kind, carId, steps })
const yard = () => LAB.drive_yard;
const active = () => !!(G.lab && G.lab.drive && G.lab.drill && G.lab.drill.lab === 'LAB-DRIVE');

// A parked car's own record, in the cab's terms (x, z the map's x and y as the yard's cab keeps them; ang a bearing;
// v its speed along itself), so the driving code moves it exactly as it moves the cab.
function freshCar(c) {
  return { id: c.id, model: c.model, colour: c.colour, plate: c.plate, x: c.x, z: c.y, ang: c.ang, v: 0, dmg: 0, keys: true, lights: false, braking: false, locked: !!c.locked };
}
// Called by placeDriveStart (main.js) for every driving-yard run and its Reset: the parked cars as data gives them.
export function initYardTake() {
  T.lab = G.lab || null;
  T.move = null;
  T.cars = active() ? (yard().parked_cars || []).map(freshCar) : [];
  if (active()) {
    G.lab.yardCars = T.cars; // render/sync.js draws them from here
    G.lab.driving = null; // Frank sits in none of them
  }
}
function ensure() {
  if (T.lab !== G.lab) initYardTake();
  return active();
}
// The yard's parked cars as they stand (for the walking and driving code: solid bodies, never moved by it).
export function yardCars() {
  return active() && T.lab === G.lab ? T.cars : [];
}
// The driver's door point of a parked car: the right-hand side of a right-hand-drive car, a little forward of centre.
export function doorPoint(c) {
  const k = yard().take_car,
    s = Math.sin(c.ang),
    co = Math.cos(c.ang);
  return [c.x + co * k.door_side_m + s * k.door_forward_m, c.z - s * k.door_side_m + co * k.door_forward_m];
}
function nearDoor(c) {
  const t = G.tom,
    [dx, dz] = doorPoint(c);
  return hyp(t.x, t.z, dx, dz) <= yard().take_car.door_within_m;
}
function carAtDoor() {
  const t = G.tom;
  if (!active() || T.move || t.inCar || t.space !== 'street') return null;
  for (const c of T.cars) if (nearDoor(c)) return c;
  return null;
}
// Prompts on the use key (player.js buildPrompts): E at the door of an open parked car gets in; E held at a
// locked one forces it.
export function takeCarPrompts() {
  if (!ensure()) return [];
  const c = carAtDoor();
  if (!c) return [];
  const k = yard().take_car;
  if (c.locked) return [{ k: 'E', t: k.prompt_locked, run: () => beginForce(c), takeCar: true }];
  return [{ k: 'E', t: k.prompt_open, run: () => beginEnter(c), takeCar: true }];
}
function beginEnter(c) {
  enterCar(c, () => seatFrom(c, false)); // B4f: the same movement as into the cab, in the same time (player.js)
  if (G.hooks.sfx) G.hooks.sfx('cardoor'); // the same door sound the cab's getin plays
}
function beginForce(c) {
  T.move = { kind: 'force', carId: c.id, steps: 0, way: beginIn(c, 0) };
}
// his hands and feet are at the lock while he forces it (player.js)
export const forcingDoor = () => !!T.move && active();
// Seated in the parked car at the timed finish: he is in that car's driving seat, where the car stands (as the cab
// seats him, player.js stepCarMove). Nothing else moves: the car keeps its own place and heading, and the cab stays
// where he left it. A forced door is open from then on, and loud at the force reach (1.2.10 Standard).
function seatFrom(c, forced) {
  const t = G.tom,
    k = yard().take_car;
  c.locked = false;
  c.v = 0;
  G.lab.driving = c;
  t.inCar = true;
  t.x = c.x;
  t.z = c.z;
  t.ang = c.ang;
  t.v = 0;
  T.move = null;
  if (forced) {
    if (G.hooks.sfx) G.hooks.sfx('force'); // sounds.json door_forced, source.ledgerSound = door_forced
    G.tom.noiseP = Math.max(G.tom.noiseP || 0, noiseRadius(k.force_reach_m)); // heard at the force reach
  }
}
// One logic step of the yard's parked-car moves (main.js logic, the driving-yard branch). eHeld: keys.KeyE.
export function stepTakeCar(eHeld, dt) {
  if (!ensure()) return;
  // out of the taken car (player.js stepCarMove's timed exit): it is left where it stopped, held on its brakes
  const d = G.lab.driving;
  if (d && !G.tom.inCar) {
    d.v = 0;
    d.braking = false;
    G.lab.driving = null;
  }
  if (!T.move) return;
  if (G.tom.inCar) {
    T.move = null;
    return;
  }
  const m = T.move,
    c = T.cars.find((q) => q.id === m.carId);
  if (!c) {
    T.move = null;
    return;
  }
  if (!eHeld) {
    T.move = null; // verb:force "E held": letting go gives the force up
    seatFree();
    return;
  }
  m.steps += 1;
  const all = yard().take_car.force_steps, in_ = LAB.drive_yard.getin.climb.climb_at_least_steps;
  // to the door, at the lock, and over the last of it in by the door it has given
  G.tom.v = walkToDoor(dt);
  if (m.steps > all - in_) climbTo(c, (all - m.steps) / in_);
  if (m.steps >= all) {
    seatFree();
    seatFrom(c, true);
  }
}
// The yard's cars in a save made in the Driving yard (B2 carries the cab whole there, saving.js): each record and
// which one Frank sits in, so a load puts the yard back as it was saved. Plain data; outside the yard, nothing.
export function yardSnapshot() {
  if (!active() || T.lab !== G.lab) return null;
  return { cars: T.cars.map((c) => Object.assign({}, c)), driving: G.lab.driving ? G.lab.driving.id : null };
}
export function yardRestore(s) {
  if (!ensure()) return;
  G.lab.driving = null;
  T.move = null;
  if (!s || !Array.isArray(s.cars)) return;
  for (const r of s.cars) {
    const c = T.cars.find((q) => q.id === r.id);
    if (c) Object.assign(c, r);
  }
  const d = s.driving ? T.cars.find((q) => q.id === s.driving) : null;
  if (d && G.tom.inCar) G.lab.driving = d;
}
