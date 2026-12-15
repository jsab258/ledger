// B1 driver: Pace (LAB-WALK-PACE; 6.11.2 Pace: slow walk, walk and run on dry and wet flags and cobbles; 5.5.1).
import { enterDrill, makeKeys, panelText, settle, rest, RESET } from './lib.mjs';
export { RESET };
export async function start(door, { seed } = {}) { await enterDrill(door, 0); }
export default async function (door, { seed } = {}) {
  const K = makeKeys(door);
  let turned = false;
  for (let n = 0; n < 1500; n++) {
    const t = await panelText(door);
    if (/\b(complete|completed|done|finished)\b/.test(t)) { await K.none(); await settle(); return; }
    if (t.includes('walk slowly')) await K.only('KeyW', 'KeyZ');
    else if (t.includes('run now')) await K.only('KeyW', 'ShiftLeft');
    else if (t.includes('wet flags ahead')) await K.only('KeyW');
    else if (t.includes('cobbles')) {
      if (!turned) {
        await K.none();
        await K.down('KeyD');
        await door.tick({ steps: 12 });
        await K.up('KeyD');
        await K.tap('KeyH');
        await door.tick({ steps: 1 });
        await K.down('KeyW');
        turned = true;
      } else await K.only('KeyW');
    } else if (t.includes('walk on the dry')) await K.only('KeyW');
    await door.tick({ steps: 10 });
    await rest();
  }
  await K.none();
  throw new Error('Pace did not complete');
}
