// B3 driver: Fare stop (LAB-DRIVE-FARESTOP; 6.11.3; 1.2.3; verb:getin). Frank starts on foot at the cab's right
// door; get in (E), drive off (W), stop and get out (S, then F). sides gets him in again from the cab's left side.
import { enterDrill, screenState, isDone, waitFor, makeKeys, RESET } from './drive-lib.mjs';
export { RESET };
const tap = (door, control) => door.press({ device: 'keyboard', control, action: 'tap' });

export async function start(door) { await enterDrill(door, 'farestop'); }
export default async function (door) {
  const K = makeKeys(door);
  await tap(door, 'KeyE'); // get in at the right-hand door (1.2.3: 1.5 to 2.5 s to seated)
  await waitFor(door, (st) => st.prompts.toLowerCase().includes('get out'), 400, 'seated (Get out prompt)');
  await K.down('KeyW'); // drive off within 1 s of seated
  await waitFor(door, (st) => st.panels.includes('Stop, then get out'), 400, 'the fare stop cue to stop');
  await K.up('KeyW');
  await K.down('KeyS');
  await waitFor(door, (st) => st.prompts.toLowerCase().includes('get out'), 400, 'stopped (Get out prompt)');
  await K.up('KeyS');
  await tap(door, 'KeyF'); // get out (under 2 s)
  await waitFor(door, (st) => st.prompts.toLowerCase().includes('get in'), 300, 'out of the cab (Get in prompt)');
  await waitFor(door, (st) => isDone(st, 'Fare stop'), 300, 'the Fare stop done panel');
  await K.none();
}
// After default: Frank stands on the cab's left side (the exit point); get in again from that side (E).
export async function sides(door) {
  await tap(door, 'KeyE');
  await waitFor(door, (st) => st.prompts.toLowerCase().includes('get out'), 400, 'seated from the left side');
}
