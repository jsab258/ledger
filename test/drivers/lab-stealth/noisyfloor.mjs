// B6 driver: Noisy floors (LAB-STEALTH-NOISYFLOOR; 6.11.5; 1.4.3): wet cobbles and a metal deck at night, at the
// same walk. The drill bar says hold W across both.
import { enterDrill, makeKeys, panelText, settle, rest, RESET } from './lib.mjs';
export { RESET };
export async function start(door, { seed } = {}) { await enterDrill(door, 1); }
export default async function (door, { seed } = {}) {
  const K = makeKeys(door);
  for (let n = 0; n < 2000; n++) {
    const t = await panelText(door);
    if (/\b(complete|completed|done|finished)\b/.test(t)) { await K.none(); await settle(); return; }
    if (t.includes('hold w')) {
      await K.only('KeyW');
      await door.tick({ steps: 5 });
      await rest(90);
    } else {
      await K.none();
      await door.tick({ steps: 300 });
      await rest(60);
    }
  }
  await K.none();
  throw new Error('Noisy floors did not complete');
}
