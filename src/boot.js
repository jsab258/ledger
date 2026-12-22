// Builds: GV-01 (the cab's boot, light stage 1 form, built here for verb:getin; verb:put uses it at C11 and
// verb:boot at C15): the cab's boot opens and shuts as a timed act (data/vehicles.json boot.open_real_s 1.5 s:
// 90 logic steps), holds its one box (boot.item_slots 1, boot.item_kinds_allowed box), and what is in it survives
// save and load (G.car.boot, an optional field of the saved car; B-191's no-bump choice). Where: the Driving
// yard (data/labs.json drive_yard.boot). A watcher's seven-slot record (G13, G17) has no one to hold it in a lab.
import { G } from './state.js';
import { hyp } from './util.js';
import { LAB } from './labs.js';
import { blocked } from './game/mapwalk.js';
import { drawnThingDepth, drawnWallDepth } from './qr/world.js';
import { yardCars } from './takecar.js';
import { sub } from './ui.js';
import VEH_TEXT from '../data/vehicles.json' with { type: 'text' };

const VEH = JSON.parse(VEH_TEXT);
const BOOT = VEH.boot; // the one home of the boot's own numbers and what it may hold
const B = { move: null }; // { kind: 'open' | 'shut', steps }
// B4f (Finish 2): the box and his two hands. HANDS.act is what he is doing with it now, or nothing (then he simply holds
// what he carries): 'take' and 'out' lift it off the ground or out of the boot, 'down' and 'in' put it there. First his
// feet take him to it, then k runs from 0 (there) to 1 (held before him), or back.
const HANDS = { act: null, near: 0, k: 1, turn: 0, bend: 0 }; // bend: how far he is bent down to it, 0 to 1
const yard = () => LAB.drive_yard;
export const bootActive = () => !!(G.lab && G.lab.drive && G.lab.drill && G.lab.drill.lab === 'LAB-DRIVE');

// Called by placeDriveStart (main.js) for every driving-yard run and its Reset: the boot starts shut and empty
// (vehicles.json boot.start_contents), and the one box stands on the hardstanding.
export function initYardBoot() {
  B.move = null;
  Object.assign(HANDS, { act: null, near: 0, k: 1, turn: 0, bend: 0 });
  if (!bootActive()) return;
  G.car.boot = { open: false, contents: [] };
  const b = yard().boot.box;
  G.lab.yardBox = { id: b.id, kind: b.kind, x: b.x, y: b.y, ang: 0 }; // render/sync.js draws it from here
}
// The saved boot state; a save from before it (or any save without it) reads shut and empty.
export function bootState() {
  const c = G.car;
  if (!c.boot || typeof c.boot !== 'object') c.boot = { open: false, contents: [] };
  if (!Array.isArray(c.boot.contents)) c.boot.contents = [];
  if (typeof c.boot.open !== 'boolean') c.boot.open = false;
  return c.boot;
}
// The point behind the cab's tail where a man stands to open, shut or load the boot (map frame).
export function bootPoint() {
  const c = G.car,
    k = yard().boot,
    s = Math.sin(c.ang),
    co = Math.cos(c.ang);
  return [c.x - s * k.back_m, c.z - co * k.back_m];
}
export function bootAtBoot() {
  if (!bootActive() || G.tom.inCar || G.tom.space !== 'street') return false;
  const [bx, bz] = bootPoint();
  return hyp(G.tom.x, G.tom.z, bx, bz) <= yard().boot.within_m;
}
function boxOnGround() {
  const lab = G.lab,
    b = lab && lab.yardBox;
  if (!b) return null;
  const s = bootState();
  if (s.contents.some((i) => i.id === b.id) || G.tom.carry === b.kind) return null;
  return b;
}
function nearBox() {
  const b = boxOnGround(), k = yard().boot;
  return !!b && hyp(G.tom.x, G.tom.z, b.x, b.y) <= k.box_within_m;
}
// B4f (Finish 3): how far a body of radius rad at (x, z) reaches into the box where it stands (its own square, as it lies)
export function boxDepth(x, z, rad) {
  const b = bootActive() ? boxOnGround() : null;
  if (!b) return 0;
  const h = yard().boot.box.half_m, s = Math.sin(b.ang), c = Math.cos(b.ang), dx = x - b.x, dz = z - b.y,
    u = Math.max(0, Math.abs(dx * c - dz * s) - h), v = Math.max(0, Math.abs(dx * s + dz * c) - h);
  return Math.max(0, rad - Math.hypot(u, v));
}
// The box (verb:take, verb:put, verb:drop; E, and the pad's Cross): held in both his hands (t.carry), drawn there by
// render/sync.js, until he puts it in the boot or down.
const kinds = () => BOOT.item_kinds_allowed;
export const bothHands = () => !!G.tom.carry && kinds().includes(G.tom.carry); // what he carries fills both hands
export const boxBusy = () => !!HANDS.act; // his feet are the box's for a moment
// for the drawing: k (1 held before him, 0 where it is lifted from or put down) and where that is
export const boxHeld = () => ({ k: HANDS.act && HANDS.near < 1 ? 1 : HANDS.k, at: /^(in|out)$/.test(HANDS.act === 'rise' ? HANDS.from : HANDS.act || '') ? 'boot' : 'ground', turn: HANDS.turn, bend: HANDS.bend });
function begin(act) {
  if (HANDS.act) return;
  Object.assign(HANDS, { act, near: 0, steps: 0, k: act === 'down' || act === 'in' ? 1 : 0, turn: 0, bend: 0 });
}
const takeBox = () => boxOnGround() && begin('take');
function putBox() {
  if (bothHands() && bootState().contents.length < BOOT.item_slots) begin('in');
}
const takeOut = () => bootState().contents.length && !G.tom.carry && begin('out');
// where the box would stand if he put it down now: before his feet, or to the nearest side of that with room for it
function groundFor() {
  const t = G.tom, k = yard().boot.box, R = k.half_m * Math.SQRT2;
  const free = (x, z) => !blocked(x, z, R, true) && !(drawnThingDepth(x, z, R) > 0) && !(drawnWallDepth(x, z, R) > 0) && [G.car, ...yardCars()].every((c) => {
    const s = Math.sin(c.ang), o = Math.cos(c.ang), dx = x - c.x, dz = z - c.z;
    return Math.abs(dx * s + dz * o) > k.off_a_car_m[0] || Math.abs(dx * o - dz * s) > k.off_a_car_m[1];
  });
  for (const a of k.put_down_looks) {
    const x = t.x + Math.sin(t.ang + a) * k.before_him_m, z = t.z + Math.cos(t.ang + a) * k.before_him_m;
    if (free(x, z)) return { x, z, a };
  }
  return null;
}
function putDown() {
  const g = groundFor();
  if (!g) return void sub(yard().boot.box.no_room, '', 'over');
  HANDS.place = g;
  begin('down');
}
const wrap = (a) => {
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a < -Math.PI) a += 2 * Math.PI;
  return a;
};
// One logic step of his hands and the box: his feet to it and his face, then the lift or the setting down
function stepHands(dt) {
  if (!HANDS.act) return;
  const t = G.tom, k = yard().boot.box, b = G.lab.yardBox, boot = HANDS.act === 'in' || HANDS.act === 'out';
  if (t.inCar || t.space !== 'street') {
    Object.assign(HANDS, { act: null, k: 1, bend: 0 });
    return;
  }
  HANDS.steps += 1;
  if (HANDS.act === 'rise') {
    // the box is down: his hands come away and he straightens up
    HANDS.bend = Math.max(0, HANDS.bend - 1 / k.bend_steps);
    if (HANDS.bend <= 0) Object.assign(HANDS, { act: null, k: 1 });
    return;
  }
  const up = HANDS.act === 'take' || HANDS.act === 'out';
  if (HANDS.near < 1) {
    // to the box: up to it, square on; to the boot: behind the tail, facing the car; down: round to where there is room
    const at = boot ? bootPoint() : HANDS.act === 'take' ? [b.x, b.y] : null,
      d = at ? hyp(t.x, t.z, at[0], at[1]) : 0,
      go = at ? d - (boot ? 0 : k.before_him_m) : 0,
      face = boot ? G.car.ang : at ? Math.atan2(at[0] - t.x, at[1] - t.z) : HANDS.place.face ?? (HANDS.place.face = t.ang + HANDS.place.a),
      off = wrap(face - t.ang),
      most = k.turns_radians_per_s * dt;
    t.ang += Math.max(-most, Math.min(most, off));
    // he bends to it over his last step
    if (up && Math.abs(go) < k.walks_mps * k.bend_steps * dt) HANDS.bend = Math.min(1, HANDS.bend + 1 / k.bend_steps);
    if (at && Math.abs(go) > k.near_enough_m && HANDS.steps < k.gives_up_steps) {
      const s = Math.sign(go) * Math.min(Math.abs(go), k.walks_mps * dt) / (d || 1);
      t.x += (at[0] - t.x) * s;
      t.z += (at[1] - t.z) * s;
      t.v = k.walks_mps;
      return;
    }
    t.v = 0;
    if ((Math.abs(off) > most || (up && HANDS.bend < 1)) && HANDS.steps < k.gives_up_steps) return;
    HANDS.near = 1;
    if (HANDS.act === 'take') {
      // as the box lies against the way he faces, by the nearest of its four sides
      const q = Math.PI / 2, a = wrap(b.ang - t.ang);
      HANDS.turn = a - Math.round(a / q) * q;
      t.carry = b.kind;
    } else if (HANDS.act === 'out') t.carry = bootState().contents.pop().kind;
  }
  t.v = 0;
  HANDS.k = Math.max(0, Math.min(1, HANDS.k + (up ? 1 : -1) / k.lift_steps));
  HANDS.bend = 1 - HANDS.k;
  if (up ? HANDS.k < 1 : HANDS.k > 0) return;
  if (HANDS.act === 'down') Object.assign(b, { x: t.x + Math.sin(t.ang) * k.before_him_m, y: t.z + Math.cos(t.ang) * k.before_him_m, ang: t.ang });
  if (HANDS.act === 'in') bootState().contents.push({ id: t.carry, kind: t.carry });
  if (up) return void Object.assign(HANDS, { act: null, k: 1, turn: 0, bend: 0 });
  t.carry = null;
  Object.assign(HANDS, { act: 'rise', from: HANDS.act, turn: 0 });
}
function beginMove(kind) {
  if (B.move) return;
  B.move = { kind, steps: 0 };
  if (kind === 'open' && G.hooks.sfx) G.hooks.sfx('cardoor'); // boot lid lifted
}
// Prompts on the use key (player.js buildPrompts): E opens or shuts the boot, puts the box in or takes it out;
// with the box in hand and room in the boot, E puts it in and the pick (Tab) offers Shut as well.
export function bootPrompts() {
  if (!bootActive() || G.tom.inCar || G.tom.space !== 'street' || B.move || HANDS.act) return [];
  const t = G.tom,
    k = yard().boot,
    out = [],
    down = bothHands() ? [{ k: 'E', t: k.prompt_down, run: putDown, boot: true }] : []; // B4f: wherever he is, he can put it down
  if (nearBox()) out.push({ k: 'E', t: k.prompt_box, run: takeBox, boot: true, takes: true });
  if (!bootAtBoot()) return out.concat(down);
  const s = bootState();
  if (!s.open) {
    out.push({ k: 'E', t: k.prompt_open, run: () => beginMove('open'), boot: true });
    return out.concat(down);
  }
  const carry = t.carry && BOOT.item_kinds_allowed.includes(t.carry) ? t.carry : null,
    room = s.contents.length < BOOT.item_slots;
  if (carry && room) {
    out.push({ k: 'E', t: k.prompt_put, run: putBox, boot: true });
    out.push({ k: 'E', t: k.prompt_shut, run: () => beginMove('shut'), boot: true });
  } else if (s.contents.length) {
    out.push({ k: 'E', t: k.prompt_take, run: takeOut, boot: true, takes: true });
  } else {
    out.push({ k: 'E', t: k.prompt_shut, run: () => beginMove('shut'), boot: true });
  }
  return out.concat(down);
}
// One logic step of the boot's timed opening or shutting (main.js logic, the driving-yard branch).
export function stepBoot(dt) {
  if (!bootActive()) return;
  stepHands(dt);
  if (!B.move) return;
  if (G.tom.inCar) {
    B.move = null;
    return;
  }
  const k = yard().boot,
    m = B.move;
  m.steps += 1;
  if (m.steps >= (m.kind === 'open' ? k.open_steps : k.shut_steps)) {
    const s = bootState();
    s.open = m.kind === 'open';
    if (m.kind === 'shut' && G.hooks.sfx) G.hooks.sfx('boot'); // sounds.json car_boot, source.ledgerSound = car_boot
    B.move = null;
  }
}
