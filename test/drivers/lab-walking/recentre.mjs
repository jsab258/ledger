// B1 driver: Camera re-centre (LAB-WALK-RECENTRE; 6.11.2; 5.8.1; his ruling of 24 Nov).
import { enterDrill, makeKeys, panelText, settle, rest, RESET } from './lib.mjs';
export { RESET };
export async function start(door, { seed } = {}) { await enterDrill(door, 4); }
export default async function (door, { seed } = {}) {
  const K = makeKeys(door);
  let doneH = false;
  for (let n = 0; n < 900; n++) {
    const t = await panelText(door);
    if (/\b(complete|completed|done|finished)\b/.test(t)) { await K.none(); await settle(); return; }
    if (t.includes('walk right')) await K.only('KeyD');
    else if (t.includes('press h')) {
      if (!doneH) {
        await K.none();
        await door.tick({ steps: 2 });
        await K.tap('KeyH');
        doneH = true;
      }
    }
    await door.tick({ steps: 10 });
    await rest();
  }
  await K.none();
  throw new Error('Camera re-centre did not complete');
}
