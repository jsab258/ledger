// Builds: GV-01 (the cab's boot, light stage 1 form, built here for verb:getin; verb:put uses it at C11 and
// verb:boot at C15): the cab's boot opens and shuts as a timed act (data/vehicles.json boot.open_real_s 1.5 s:
// 90 logic steps), holds its one box (boot.item_slots 1, boot.item_kinds_allowed box), and what is in it survives
// save and load (G.car.boot, an optional field of the saved car; B-191's no-bump choice). Where: the Driving
// yard (data/labs.json drive_yard.boot). A watcher's seven-slot record (G13, G17) has no one to hold it in a lab.
import { G } from './state.js';
import { hyp } from './util.js';
import { LAB } from './labs.js';
import VEH_TEXT from '../data/vehicles.json' with { type: 'text' };

const VEH = JSON.parse(VEH_TEXT);
const BOOT = VEH.boot; // the one home of the boot's own numbers and what it may hold
const B = { move: null }; // { kind: 'open' | 'shut', steps }
const yard = () => LAB.drive_yard;
export const bootActive = () => !!(G.lab && G.lab.drive && G.lab.drill && G.lab.drill.lab === 'LAB-DRIVE');

// Called by placeDriveStart (main.js) for every driving-yard run and its Reset: the boot starts shut and empty
// (vehicles.json boot.start_contents), and the one box stands on the hardstanding.
export function initYardBoot() {
  B.move = null;
  if (!bootActive()) return;
  G.car.boot = { open: false, contents: [] };
  const b = yard().boot.box;
  G.lab.yardBox = { id: b.id, kind: b.kind, x: b.x, y: b.y }; // render/sync.js draws it from here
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
// The box (verb:take, E): held in the hand (t.carry), the same way the suitcase is carried.
function takeBox() {
  const b = boxOnGround();
  if (b) G.tom.carry = b.kind;
}
function putBox() {
  const s = bootState(),
    t = G.tom;
  if (!t.carry || !BOOT.item_kinds_allowed.includes(t.carry) || s.contents.length >= BOOT.item_slots) return;
  s.contents.push({ id: t.carry, kind: t.carry });
  t.carry = null;
}
function takeOut() {
  const s = bootState(),
    t = G.tom;
  if (!s.contents.length || t.carry) return;
  const it = s.contents.pop();
  t.carry = it.kind;
}
function beginMove(kind) {
  if (B.move) return;
  B.move = { kind, steps: 0 };
  if (kind === 'open' && G.hooks.sfx) G.hooks.sfx('cardoor'); // boot lid lifted
}
// Prompts on the use key (player.js buildPrompts): E opens or shuts the boot, puts the box in or takes it out;
// with the box in hand and room in the boot, E puts it in and the pick (Tab) offers Shut as well.
export function bootPrompts() {
  if (!bootActive() || G.tom.inCar || G.tom.space !== 'street' || B.move) return [];
  const t = G.tom,
    k = yard().boot,
    out = [];
  if (nearBox()) out.push({ k: 'E', t: k.prompt_box, run: takeBox, boot: true, takes: true });
  if (!bootAtBoot()) return out;
  const s = bootState();
  if (!s.open) {
    out.push({ k: 'E', t: k.prompt_open, run: () => beginMove('open'), boot: true });
    return out;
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
  return out;
}
// One logic step of the boot's timed opening or shutting (main.js logic, the driving-yard branch).
export function stepBoot() {
  if (!bootActive() || !B.move) return;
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
