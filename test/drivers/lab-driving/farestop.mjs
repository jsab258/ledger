// B3 driver: Fare stop (LAB-DRIVE-FARESTOP; 6.11.3; 1.2.3; verb:getin). Frank starts on foot at the cab's right
// door; get in (E), drive off (W), stop and get out (S, then F). sides walks him round to the cab's left and in from there.
import { enterDrill, screenState, isDone, waitFor, makeKeys, RESET } from './drive-lib.mjs';
export { RESET };
const tap = (door, control) => door.press({ device: 'keyboard', control, action: 'tap' });
const has = (st, what) => st.prompts.toLowerCase().includes(what);

export async function start(door) { await enterDrill(door, 'farestop'); }
export default async function (door) {
  const K = makeKeys(door);
  await tap(door, 'KeyE'); // get in at the right-hand door (1.2.3: 1.5 to 2.5 s to seated)
  // seated: the drill's own cue moves on to "Drive off" on the step he is in the seat
  await waitFor(door, (st) => st.panels.includes('Drive off'), 400, 'seated (the Drive off cue)');
  await K.down('KeyW'); // drive off within 1 s of seated
  await waitFor(door, (st) => st.panels.includes('Stop, then get out'), 400, 'the fare stop cue to stop');
  await K.up('KeyW');
  await K.down('KeyS');
  // stopped: the Get out prompt comes back afresh (it was hidden while moving)
  await waitFor(door, (st) => has(st, 'get out'), 400, 'stopped (Get out prompt)');
  await K.up('KeyS');
  await tap(door, 'KeyF'); // get out (under 2 s)
  await waitFor(door, (st) => isDone(st, 'Fare stop'), 300, 'the Fare stop done panel');
  await K.none();
}
// After default: Frank stands at the driver's own door, on the cab's right, the camera looking the way the cab points. He
// goes round by the tail, by what the screen offers as he goes: back until the boot's prompt has come and gone, left across
// behind it until it has come and gone again, then up the left side until Get in is offered (E).
// Amended 22 Dec 2026 by hb-20261222-1221-verify on B-283 (B4f Finish 4: out by the driver's right-hand door); he used to be put out on the
// left, so getting in where he stood was enough.
export async function sides(door) {
  const K = makeKeys(door);
  await waitFor(door, (st) => has(st, 'get in'), 120, 'out and at the door (Get in prompt)');
  const walkPastBoot = async (key, what) => {
    await K.down(key);
    await waitFor(door, (st) => has(st, 'boot'), 300, what + ' (the boot prompt)');
    await waitFor(door, (st) => !has(st, 'boot') && !has(st, 'get in'), 300, what + ', and past it');
    await K.none();
  };
  const face = async (key) => { await K.down(key); await door.tick({ steps: 12 }); await K.none(); await tap(door, 'KeyH'); await door.tick({ steps: 45 }); };
  await walkPastBoot('KeyS', 'back to the tail');
  await face('KeyA'); // to his left, the camera behind him
  await walkPastBoot('KeyW', 'across behind the tail');
  await face('KeyD'); // to his right: the way the cab points
  await K.down('KeyW');
  await waitFor(door, (st) => has(st, 'get in'), 300, 'at the left side (Get in prompt)');
  await K.none();
  await tap(door, 'KeyE');
  await waitFor(door, (st) => has(st, 'get out'), 400, 'seated from the left side');
}
