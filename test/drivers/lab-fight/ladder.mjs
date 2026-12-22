// B4 driver: The ladder (LAB-FIGHT-LADDER): the calm man faces Frank; default climbs the ladder by keys through the
// game's own acts: F fronts up (stare), the left mouse steps it up (square up, threaten, shove), and once it has come
// to blows the left mouse strikes. Steered by the ladder's own words on screen.
import { enterScene, screenText } from './lib.mjs';
export async function start(door) { await enterScene(door, 'the ladder', 2); }
const press = (door, device, control, action = 'tap') => door.press({ device, control, action });
export default async function (door) {
  await press(door, 'keyboard', 'KeyF'); // front up: the stare
  await door.tick({ steps: 45 });
  for (let n = 0; n < 8; n++) {
    const t = await screenText(door);
    if (t.includes('it has come to blows')) break;
    await press(door, 'mouse', 'MouseLeft'); // step it up
    await door.tick({ steps: 45 });
  }
  await press(door, 'mouse', 'MouseLeft'); // the blow
  await door.tick({ steps: 40 });
}
