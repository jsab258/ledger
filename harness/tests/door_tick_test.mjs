// The door's tick call on a stand-in page: fps is required for a frames call (a missing fps is refused, never
// a default of 60), the frames answer gives the step counter since launch, untilSteps stops on that counter,
// and a launch puts the counter back to zero. Run: node harness/tests/door_tick_test.mjs
import { makeDoor } from '../../src/door.js';

let failed = 0;
const check = (name, ok, detail) => {
  console.log((ok ? 'ok: ' : 'TEST FAIL: ') + name + (ok || detail === undefined ? '' : ' | ' + detail));
  if (!ok) failed++;
};

let stepped = 0;
let presents = 0;
let resets = 0;
const dtSeen = [];
globalThis.window = { LEDGER: { step: () => { stepped++; } } };
const x = {
  // the game's own frame bank, stood in for: 60 steps owed for one second of banked time
  bank: (dt) => { dtSeen.push(dt); return Math.round(dt * 60); },
  bankReset: () => { resets++; },
  present: () => { presents++; },
  setStepped: () => {},
  sizeTo: () => {},
  freshTitle: () => {},
  ready: async () => {},
  tickLog: { fresh: () => {} },
  frameLog: { fresh: () => {} },
  G: { t: 0 },
  build: 'abc1234',
};
const door = makeDoor(x);

// 1. The regression this test exists for: a frames call with no fps is refused, so a default of 60 fails here.
const noFps = await door.tick({ frames: 60 });
check('a frames call with no fps is refused', noFps.ok === false && /fps/.test(noFps.error || ''), JSON.stringify(noFps));
check('a refused frames call runs no frame and banks nothing', stepped === 0 && presents === 0 && dtSeen.length === 0,
  'steps ' + stepped + ', presents ' + presents + ', banks ' + dtSeen.length);

// 1b. A frames call with an fps outside 30, 60 and 144 is refused too, and banks nothing.
const badFps = await door.tick({ frames: 5, fps: 120 });
check('a frames call at 120 fps is refused', badFps.ok === false && /fps/.test(badFps.error || ''), JSON.stringify(badFps));
check('a refused 120 fps call runs no frame and banks nothing', stepped === 0 && presents === 0 && dtSeen.length === 0,
  'steps ' + stepped + ', presents ' + presents + ', banks ' + dtSeen.length);

// 2. A frames call banks dt = 1/fps in the game's own bank and answers the launch step counter.
const f30 = await door.tick({ frames: 5, fps: 30 });
check('30 fps banks dt = 1/30 a frame', dtSeen.length === 5 && dtSeen.every((d) => d === 1 / 30), JSON.stringify(dtSeen));
check('the frames answer gives the frames run and the launch counter (10 steps)',
  f30.ok === true && f30.frames === 5 && f30.steps === 10 && stepped === 10, JSON.stringify(f30));

// 3. untilSteps stops on the launch counter, not on a count for this call alone: 15 more frames at 30 fps
// would reach 40 steps; the stop at 20 runs 5 frames and answers 20, never 10.
const stop = await door.tick({ frames: 15, fps: 30, untilSteps: 20 });
check('untilSteps stops on the step counter since launch', stop.ok === true && stop.steps === 20 && stop.frames === 5,
  JSON.stringify(stop));
check('the stop left the counter at 20, not a per-call count', stepped === 20, 'step calls ' + stepped);

// 4. The stop cuts the last frame's owed steps rather than running past it.
const cut = await door.tick({ frames: 3, fps: 30, untilSteps: 23 });
check('the last frame stops exactly on untilSteps', cut.ok === true && cut.steps === 23 && cut.frames === 2,
  JSON.stringify(cut));

// 5. A launch puts the counter back to zero and resets the game's own bank.
const launched = await door.launch({ seed: 7, clock: 'stepped' });
check('launch succeeds on the stand-in page', launched.ok === true, JSON.stringify(launched));
check('launch resets the frame bank', resets === 1, 'resets ' + resets);
const after = await door.tick({ frames: 1, fps: 60 });
check('after launch the answer counts from zero again', after.ok === true && after.steps === 1, JSON.stringify(after));

// 6. A steps call still runs whole steps and answers as before.
const before = stepped;
const ten = await door.tick({ steps: 10 });
check('a steps call still runs its steps', ten.ok === true && ten.steps === 10 && stepped === before + 10,
  JSON.stringify(ten) + ' and ' + (stepped - before) + ' step calls');

process.exit(failed ? 1 : 0);
