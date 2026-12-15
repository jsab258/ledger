// B1 driver: Doors and prompts (LAB-WALK-DOORS; 6.11.2; 6.1.1; 5.5.2).
import { enterDrill, makeKeys, panelText, settle, rest, RESET } from './lib.mjs';
export { RESET };
export async function start(door, { seed } = {}) { await enterDrill(door, 3); }
export default async function (door, { seed } = {}) {
  const K = makeKeys(door);
  let wentIn = false;
  for (let n = 0; n < 900; n++) {
    const t = await panelText(door);
    if (/\b(complete|completed|done|finished)\b/.test(t)) { await K.none(); await settle(); return; }
    if (t.includes('at the door') && !wentIn) {
      const sc = await door.screen();
      if ((sc.prompts || []).length > 0) { await K.tap('KeyE'); wentIn = true; }
    }
    await door.tick({ steps: 10 });
    await rest();
  }
  await K.none();
  throw new Error('Doors and prompts did not complete');
}
