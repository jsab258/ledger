// B1 driver: Tight rooms (LAB-WALK-ROOMS; 6.11.2 Tight rooms: the room camera row, never inside a wall; 5.8.1).
import { enterDrill, makeKeys, panelText, settle, rest, RESET } from './lib.mjs';
export { RESET };
export async function start(door, { seed } = {}) { await enterDrill(door, 2); }
export default async function (door, { seed } = {}) {
  const K = makeKeys(door);
  let wentIn = false;
  for (let n = 0; n < 900; n++) {
    const t = await panelText(door);
    if (/\b(complete|completed|done|finished)\b/.test(t)) { await K.none(); await settle(); return; }
    if (t.includes('at the door')) {
      const sc = await door.screen();
      if ((sc.prompts || []).length > 0 && !wentIn) { await K.tap('KeyE'); wentIn = true; }
    } else if (t.includes('walk inside')) await K.only('KeyW');
    await door.tick({ steps: 10 });
    await rest();
  }
  await K.none();
  throw new Error('Tight rooms did not complete');
}
