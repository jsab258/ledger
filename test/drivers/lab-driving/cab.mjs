// B2's driver: opens Labs from the title, then the Driving yard, by keys alone (Enter), and returns with Frank in
// the cab's driving seat at the yard's start, the cab at rest and control his. It never drives and never calls
// launch or restore. Route P carries its presses by the pad (harness/perturb.mjs).
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const LAB = JSON.parse(readFileSync(join(ROOT, 'data', 'labs.json'), 'utf8'));
export const RESET = { key: LAB.reset.key, pad: LAB.reset.pad };
export async function start(door, { seed } = {}) {
  const tap = (c) => door.press({ device: 'keyboard', control: c, action: 'tap' });
  await tap('ArrowDown'); // New game
  await tap('ArrowDown'); // Labs
  await tap('Enter');
  await door.tick({ steps: 12 });
  await tap('ArrowDown'); // the Driving yard, the second built lab after Walking and camera
  await tap('Enter');
  for (let n = 0; n < 240; n++) {
    const c = await door.control();
    if (c && c.movesFrank) return;
    await door.tick({ steps: 1 });
  }
  throw new Error('the Driving yard never gave control');
}
export default start;
