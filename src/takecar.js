// Builds: 1.2.10 (taking a parked car, light stage 1 form, built here for verb:getin): a parked car Frank may
// open is got into through its door by the same timed getin move as the cab (1.2.3: 120 logic steps, 2.0 s,
// data/labs.json drive_yard.getin.enter_steps); a locked one is forced in about 6 s (360 logic steps, E held,
// no minigame), heard at the force reach (40 m, data/tune.json noise.reach_day_m.forced_door; sounds.json
// door_forced, source.ledgerSound). Where: the Driving yard (data/labs.json drive_yard.take_car and
// drive_yard.parked_cars). The prototype's instant "Break into" hotspot (src/game/cars.js, A27) is not this.
import { G } from './state.js';
import { hyp } from './util.js';
import { LAB } from './labs.js';
import { noiseRadius } from './seeing.js';

const T = { lab: null, cars: [], move: null }; // yard run, its parked cars, the move in hand ({ kind, carId, steps })
const yard = () => LAB.drive_yard;
const active = () => !!(G.lab && G.lab.drive && G.lab.drill && G.lab.drill.lab === 'LAB-DRIVE');

// Called by placeDriveStart (main.js) for every driving-yard run and its Reset: the parked cars as data gives them.
export function initYardTake() {
  T.lab = G.lab || null;
  T.move = null;
  T.cars = active()
    ? (yard().parked_cars || []).map((c) => ({ id: c.id, model: c.model, colour: c.colour, x: c.x, y: c.y, ang: c.ang, locked: !!c.locked, taken: false }))
    : [];
  if (active()) G.lab.yardCars = T.cars; // render/sync.js draws them from here
}
function ensure() {
  if (T.lab !== G.lab) initYardTake();
  return active();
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
  for (const c of T.cars) if (!c.taken && nearDoor(c)) return c;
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
  T.move = { kind: 'enter', carId: c.id, steps: 0 };
  if (G.hooks.sfx) G.hooks.sfx('cardoor'); // the same door sound the cab's getin plays
}
function beginForce(c) {
  T.move = { kind: 'force', carId: c.id, steps: 0 };
}
// Seated in the taken car: the game's one car record takes its place and heading (as the cab seats Frank), the
// parked car is taken, and a forced entry is loud at the force reach (1.2.10 Standard).
function seatFrom(c, forced) {
  const t = G.tom,
    car = G.car,
    k = yard().take_car;
  c.taken = true;
  car.x = c.x;
  car.z = c.y;
  car.ang = c.ang;
  car.v = 0;
  car.keys = true;
  if ('qr' in car) delete car.qr;
  t.inCar = true;
  t.x = car.x;
  t.z = car.z;
  t.ang = car.ang;
  t.v = 0;
  T.move = null;
  if (forced) {
    if (G.hooks.sfx) G.hooks.sfx('force'); // sounds.json door_forced, source.ledgerSound = door_forced
    G.tom.noiseP = Math.max(G.tom.noiseP || 0, noiseRadius(k.force_reach_m)); // heard at the force reach
  }
}
// One logic step of the yard's parked-car moves (main.js logic, the driving-yard branch). eHeld: keys.KeyE.
export function stepTakeCar(eHeld) {
  if (!ensure() || !T.move) return;
  if (G.tom.inCar) {
    T.move = null;
    return;
  }
  const m = T.move,
    c = T.cars.find((q) => q.id === m.carId);
  if (!c || c.taken) {
    T.move = null;
    return;
  }
  if (m.kind === 'enter') {
    m.steps += 1;
    if (m.steps >= LAB.drive_yard.getin.enter_steps) seatFrom(c, false);
  } else if (m.kind === 'force') {
    if (!eHeld) {
      T.move = null; // verb:force "E held": letting go gives the force up
      return;
    }
    m.steps += 1;
    if (m.steps >= yard().take_car.force_steps) seatFrom(c, true);
  }
}
