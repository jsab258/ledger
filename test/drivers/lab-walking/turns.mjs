// B1 driver: Turns (LAB-WALK-TURNS; 6.11.2 Turns: by stick and by mouse; 1.1.1).
import { enterDrill, makeKeys, panelText, settle, rest, RESET } from './lib.mjs';
export { RESET };
export async function start(door, { seed } = {}) { await enterDrill(door, 1); }
export default async function (door, { seed } = {}) {
  const K = makeKeys(door);
  for (let n = 0; n < 900; n++) {
    const t = await panelText(door);
    if (/\b(complete|completed|done|finished)\b/.test(t)) { await K.none(); await settle(); return; }
    if (t.includes('turn left')) await K.only('KeyA');
    else if (t.includes('turn right')) await K.only('KeyD');
    await door.tick({ steps: 10 });
    await rest();
  }
  await K.none();
  throw new Error('Turns did not complete');
}
