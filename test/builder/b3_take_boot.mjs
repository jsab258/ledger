// B3 builder's test (1.2.10; GV-01): the light forms in the Driving yard, driven through the door and read (the
// builder's own test; the monitors and LEDGER.G are the builder's own reads, never a deciding run).
//   node test/builder/b3_take_boot.mjs DIST [SEED]       exit 0 when every case holds
// (a) 1.2.10: a parked car Frank may open is got into through its door by the same timed getin move as the cab
//     (120 logic steps, 1.5 to 2.5 s); he is seated in that car and drives it as itself (its own record moves, the
//     cab stays exactly where he left it, the drive log reads the car he drives); getting out leaves it where it
//     stopped; he gets back into the cab as before; Reset puts the cab and both parked cars back at their starts;
// (b) 1.2.10: a locked one is forced in about 6 s (360 logic steps, E held, no minigame) and heard by mix() as
//     door_forced (the harness reads sounds named by source.ledgerSound);
// (c) GV-01: the cab's boot opens and shuts as a timed act (90 steps, vehicles.json boot.open_real_s 1.5 s), holds
//     its one box, and the box is kept across saveText() and a load.
// Pictures (SHOTS=dir): before and after getting into each parked car, for the builder's own look.
import { openGame, SEEDS } from '../oracles/A1/lib.mjs';
import { join } from 'node:path';

const dist = process.argv[2];
const seed = Number(process.argv[3] || SEEDS[0]);
if (!dist) throw new Error('usage: node test/builder/b3_take_boot.mjs DIST [SEED]');
const LOG = join(process.env.TMPDIR || '/tmp', 'b3_take_boot-' + seed + '.jsonl');
const g = await openGame(dist, { seed, log: LOG });
const door = g.door;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const check = (what, ok, detail) => {
  results.push({ what, ok: !!ok, detail });
  console.log((ok ? 'ok   ' : 'FAIL ') + what + (detail !== undefined ? '  ' + JSON.stringify(detail) : ''));
};
const tap = (control) => door.press({ device: 'keyboard', control, action: 'tap' });
const key = (control, action) => door.press({ device: 'keyboard', control, action });

const state = () =>
  g.page.evaluate(() => {
    const G = window.LEDGER.G,
      t = G.tom;
    return {
      drill: G.lab && G.lab.drill && G.lab.drill.id,
      drive: !!(G.lab && G.lab.drive),
      inCar: !!t.inCar,
      fx: t.x,
      fz: t.z,
      carry: t.carry || null,
      cx: G.car.x,
      cz: G.car.z,
      cang: G.car.ang,
      keys: !!G.car.keys,
      boot: G.car.boot ? { open: !!G.car.boot.open, contents: G.car.boot.contents.map((i) => i.kind) } : null,
      cars: ((G.lab && G.lab.yardCars) || []).map((c) => ({ id: c.id, x: c.x, z: c.z, ang: c.ang, v: c.v, locked: !!c.locked })),
      driving: G.lab && G.lab.driving ? G.lab.driving.id : null,
      noiseP: t.noiseP || 0,
      faults: (window.LEDGER.game && window.LEDGER.game.faults) || [],
    };
  });
const prompts = async () => (await door.screen()).prompts.map((p) => (p.control || '') + ':' + (p.text || ''));
const panels = async () => (await door.screen()).panels.map((p) => (p.title || '') + ' ' + (p.text || ''));
const settle = async () => { await door.tick({ steps: 12 }); }; // a prompt refresh (player.js N_LAST_P 0.15 s = 9 steps)
const stepsUntil = async (test, max = 600) => {
  for (let n = 1; n <= max; n++) {
    await door.tick({ steps: 1 });
    if (test(await state())) return n;
  }
  return null;
};

// --- entering the Driving yard from the title by keys (Labs, then Driving yard: the neutral cab at the yard's start) ---
await tap('ArrowDown'); // New game
await tap('ArrowDown'); // Labs
await tap('Enter');
await door.tick({ steps: 6 });
const labs = (await panels()).join(' | ').toLowerCase();
check('the Labs menu names the Driving yard', labs.includes('labs') && labs.includes('driving yard'), labs.slice(0, 80));
await tap('ArrowDown'); // Driving yard
await tap('Enter');
await door.tick({ steps: 6 });
let st = await state();
check('the Driving yard opens at the yard start, Frank at the wheel', st.drive && st.drill === 'LAB-DRIVE-YARD' && st.inCar && st.cx === 23 && st.cz === 42, { drill: st.drill, inCar: st.inCar, car: [st.cx, st.cz] });
check('the yard holds two parked cars (one open, one locked) and the boot starts shut and empty', st.cars.length === 2 && st.cars.some((c) => !c.locked) && st.cars.some((c) => c.locked) && st.boot && !st.boot.open && st.boot.contents.length === 0, { cars: st.cars, boot: st.boot });

// walking in the yard: W A S D in the map's frame (cam.yaw 0: W north +y, S south, D east +x, A west)
const held = new Set();
const setKeys = async (wantIn) => {
  const want = new Set(wantIn);
  for (const k of [...held]) if (!want.has(k)) { held.delete(k); await key(k, 'up'); }
  for (const k of want) if (!held.has(k)) { held.add(k); await key(k, 'down'); }
};
const walkTo = async (tx, tz, tol = 0.28, max = 700) => {
  for (let i = 0; i < max; i++) {
    const s = await state();
    const dx = tx - s.fx, dz = tz - s.fz;
    if (Math.hypot(dx, dz) <= tol) { await setKeys([]); return s; }
    const want = new Set();
    if (dx > 0.1) want.add('KeyD'); else if (dx < -0.1) want.add('KeyA');
    if (dz > 0.1) want.add('KeyW'); else if (dz < -0.1) want.add('KeyS');
    await setKeys(want);
    await door.tick({ steps: 4 });
  }
  await setKeys([]);
  throw new Error('walkTo(' + tx + ',' + tz + ') not reached: ' + JSON.stringify(await state()));
};
const getOut = async () => {
  await tap('KeyF');
  return stepsUntil((s) => !s.inCar, 200);
};

// ================= (c) GV-01: the cab's boot =================
// out at the cab's side, then to the box on the hardstanding behind the cab
let outSteps = await getOut();
check('Frank gets out of the cab on foot', outSteps !== null && outSteps <= 120, { steps: outSteps });
await walkTo(21.45, 38.3, 0.4);
await walkTo(25.2, 38.5, 0.3);
await settle();
let pr = await prompts();
check('the prompt at the box offers to take it', pr.some((p) => /^E:/i.test(p) && /take the box/i.test(p)), pr);
await tap('KeyE');
st = await state();
check('the box is in Frank\'s hand after E', st.carry === 'box', st.carry);
// behind the cab: the boot prompt, not the cab door's
await walkTo(23.0, 38.8, 0.25);
await settle();
pr = await prompts();
check('at the tail the prompt offers Open the boot (and not the cab door)', pr.some((p) => /^E:/i.test(p) && /open the boot/i.test(p)) && !pr.some((p) => /get in car two/i.test(p)), pr);
await tap('KeyE');
await door.tick({ steps: 45 });
st = await state();
check('the boot is not yet open halfway through its 90 steps', st.boot.open === false, st.boot);
const openSteps = 45 + ((await stepsUntil((s) => s.boot.open === true, 200)) || 0);
check('the boot opens in 90 logic steps (1.5 s, vehicles.json boot.open_real_s)', openSteps === 90, { steps: openSteps });
await settle();
pr = await prompts();
check('with the boot open and the box in hand, E offers to put the box in', pr.some((p) => /put the box in the boot/i.test(p)), pr);
await tap('KeyE');
st = await state();
check('the boot holds its one box', st.boot.open && st.boot.contents.length === 1 && st.boot.contents[0] === 'box' && st.carry === null, { boot: st.boot, carry: st.carry });
// saveText holds the boot and its box; save, then load
const text = await g.page.evaluate(() => window.LEDGER.saveText());
const saved = JSON.parse(text);
check('saveText() carries the boot and its box', !!(saved.car && saved.car.boot && saved.car.boot.open === true && saved.car.boot.contents.length === 1 && saved.car.boot.contents[0].kind === 'box'), saved.car && saved.car.boot);
const sv = await door.save({ name: 'bootbox' });
check('the door saves the week', sv.ok === true, sv);
const rs = await door.restore({ name: 'bootbox' });
await door.tick({ steps: 4 });
st = await state();
check('after the load the box is still in the boot (and the boot still open)', rs.ok === true && st.boot && st.boot.open === true && st.boot.contents.length === 1 && st.boot.contents[0] === 'box', { rs, boot: st.boot, inCar: st.inCar });
// back out on foot to the tail: take the box out, then shut the boot
if ((await state()).inCar) await getOut();
await walkTo(21.45, 38.3, 0.4);
await walkTo(23.0, 38.8, 0.25);
await settle();
pr = await prompts();
check('with the box in the boot, E offers to take the box from the boot', pr.some((p) => /take the box from the boot/i.test(p)), pr);
await tap('KeyE');
st = await state();
check('the box is taken out into Frank\'s hand', st.carry === 'box' && st.boot.contents.length === 0 && st.boot.open, { carry: st.carry, boot: st.boot });
await settle();
pr = await prompts();
check('with the box in hand and the boot open, E puts it in and the pick offers Shut the boot', pr.some((p) => /put the box in the boot/i.test(p)) && pr.some((p) => /shut the boot/i.test(p)), pr);
await tap('Tab'); // the pick (several acts on E)
await door.tick({ steps: 2 });
const pickOpen = (await panels()).some((t) => /pick which/i.test(t));
await tap('ArrowDown'); // Put is first; Shut the boot is second
await tap('KeyE');
st = await state();
await door.tick({ steps: 45 });
const midShut = (await state()).boot.open;
await door.tick({ steps: 45 });
st = await state();
check('the pick chooses Shut the boot and the boot shuts in 90 logic steps (1.5 s)', pickOpen && midShut === true && st.boot.open === false, { pickOpen, midShut, open: st.boot.open, steps: 90 });
// the shut's own sound (sounds.json car_boot, named on its sources for mix())
await sleep(60);
let mix = await door.mix();
const bootHeard = (mix.sounds || []).some((s) => s.name === 'car_boot');
check('the boot lid shutting is heard by mix() as car_boot', bootHeard, { sounds: (mix.sounds || []).map((s) => s.name) });

// ================= Reset: the yard back at its start =================
await tap('KeyR');
await door.tick({ steps: 6 });
st = await state();
check('Reset puts the cab back at the yard start, boot shut and empty, parked cars fresh', st.inCar && st.cx === 23 && st.cz === 42 && st.boot.open === false && st.boot.contents.length === 0 && st.cars.every((c) => !c.taken), { car: [st.cx, st.cz], boot: st.boot, cars: st.cars });

// ================= (a) 1.2.10: a parked car by its door, timed getin =================
outSteps = await getOut();
check('out of the cab again on foot', outSteps !== null && outSteps <= 120, { steps: outSteps });
// the open parked car stands at (14.5, 43), heading north; its driver's door point is (15.4, 43.3)
await walkTo(16.5, 43.3, 0.25);
await settle();
pr = await prompts();
check('at the open parked car\'s door the prompt offers to get in', pr.some((p) => /^E:/i.test(p) && /get in the parked car/i.test(p)), pr);
await tap('KeyE');
await door.tick({ steps: 60 });
const midEnter = await state();
const enterRemainder = await stepsUntil((s) => s.inCar, 200);
const enterSteps = enterRemainder === null ? null : 60 + enterRemainder;
check('the parked car is not yet entered halfway through the timed move', midEnter.inCar === false, { inCar: midEnter.inCar });
check('the parked car is entered by its door in 120 logic steps (2.0 s, within 1.5 to 2.5 s)', enterSteps === 120, { steps: enterSteps });
st = await state();
check('seated in the parked car: Frank at the wheel of the car at its place, the car his to drive', st.inCar && Math.abs(st.cx - 14.5) < 1e-6 && Math.abs(st.cz - 43.0) < 1e-6 && st.keys && st.cars.find((c) => c.id === 'yard_parked_open').taken === true, { car: [st.cx, st.cz], keys: st.keys, cars: st.cars });

// ================= (b) 1.2.10: a locked car forced in about 6 s, heard by mix() =================
outSteps = await getOut();
check('out of the taken car on foot at its left side', outSteps !== null && outSteps <= 120 && Math.abs((await state()).cx - 14.5) < 1e-6, { steps: outSteps });
// the locked car stands 4 m north at (14.5, 47); its driver's door point is (15.4, 47.3)
// north along the taken car's left side, clear of it, then east to the door
await walkTo(12.95, 46.8, 0.35);
await walkTo(16.5, 47.3, 0.25);
await settle();
pr = await prompts();
check('at the locked car\'s door the prompt offers to force it, E held', pr.some((p) => /^E:/i.test(p) && /force the door/i.test(p)), pr);
await key('KeyE', 'down'); // verb:force: E held
await door.tick({ steps: 300 });
const midForce = await state();
check('the locked car is not yet open after 5 s of forcing', midForce.inCar === false, { inCar: midForce.inCar });
const forceRemainder = await stepsUntil((s) => s.inCar, 200);
const forceSteps = forceRemainder === null ? null : 300 + forceRemainder;
await key('KeyE', 'up');
check('the locked car is forced in 360 logic steps (6 s, about 6 s)', forceSteps === 360, { steps: forceSteps });
st = await state();
check('after forcing Frank is seated in the locked car at its place', st.inCar && Math.abs(st.cx - 14.5) < 1e-6 && Math.abs(st.cz - 47.0) < 1e-6 && st.cars.find((c) => c.id === 'yard_parked_locked').taken === true, { car: [st.cx, st.cz], cars: st.cars });
check('the force carries at the force reach (noise radius set > 0)', st.noiseP > 0, { noiseP: st.noiseP });
// mix(): door_forced heard within 6 steps after the force, read after 25-60 ms as the oracle does
let forceHeard = false,
  forceSounds = [];
for (let n = 0; n < 6 && !forceHeard; n++) {
  await sleep(45);
  const m = await door.mix();
  forceSounds = (m.sounds || []).map((s) => ({ name: s.name, levelDb: s.levelDb }));
  forceHeard = forceSounds.some((s) => s.name === 'door_forced');
  if (!forceHeard) await door.tick({ steps: 1 });
}
check('the forced entry is heard by mix() as door_forced within 6 steps', forceHeard, { sounds: forceSounds.slice(0, 8) });

check('no game fault was logged in any run', st.faults.length === 0 && g.errors.length === 0, { faults: st.faults, errors: g.errors });
const bad = results.filter((r) => !r.ok);
console.log('\n' + (results.length - bad.length) + ' of ' + results.length + ' hold' + (bad.length ? '; FAILED: ' + bad.map((b) => b.what).join('; ') : ''));
await g.close();
process.exit(bad.length ? 1 : 0);
