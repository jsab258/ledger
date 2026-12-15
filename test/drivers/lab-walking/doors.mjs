// B1 driver: Doors and prompts (LAB-WALK-DOORS; 6.11.2; 6.1.1; 5.5.2).
// The drill starts inside Mickey's office with a person and the two inner doors in reach together (6.1.1 one
// prompt asks which). It picks the stair door from that choice (second option), then the stair from the choice
// of the inner door and the stair in the stair hall, and reaches the flat.
import { enterDrill, makeKeys, panelText, settle, rest, RESET } from './lib.mjs';
export { RESET };
export async function start(door, { seed } = {}) { await enterDrill(door, 3); }
export default async function (door, { seed } = {}) {
  const K = makeKeys(door);
  let pickedStairDoor = false, pickedStair = false;
  for (let n = 0; n < 900; n++) {
    const t = await panelText(door);
    if (/\b(complete|completed|done|finished)\b/.test(t)) { await K.none(); await settle(); return; }
    const sc = await door.screen();
    const prompts = sc.prompts || [];
    const many = prompts.some((p) => (p.text || '').includes(' / '));
    if (!pickedStairDoor && t.includes('stair door') && many) {
      await K.none();
      await K.tap('KeyE');
      await door.tick({ steps: 10 });
      await K.tap('ArrowDown'); // from the first option to the second: the stair-hall door
      await door.tick({ steps: 1 });
      await K.tap('Enter');
      await door.tick({ steps: 40 });
      pickedStairDoor = true;
    } else if (!pickedStair && t.includes('stair hall') && many) {
      await K.none();
      await K.tap('KeyE');
      await door.tick({ steps: 10 });
      await K.tap('ArrowDown'); // from the first option to the second: the stair to the flat
      await door.tick({ steps: 1 });
      await K.tap('Enter');
      await door.tick({ steps: 40 });
      pickedStair = true;
    }
    await door.tick({ steps: 2 });
    await rest(60);
  }
  await K.none();
  throw new Error('Doors and prompts did not complete');
}
