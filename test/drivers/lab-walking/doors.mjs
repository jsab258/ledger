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
    const combined = prompts.find((p) => (p.text || '').includes(' / '));
    if (!pickedStairDoor && t.includes('stair door') && combined) {
      const parts = combined.text.split(' / ');
      const want = Math.max(0, parts.findIndex((x) => /stair hall/i.test(x)));
      await K.none();
      await K.tap('KeyE');
      await door.tick({ steps: 10 });
      for (let i = 0; i < want; i++) { await K.tap('ArrowDown'); await door.tick({ steps: 1 }); }
      await K.tap('Enter');
      await door.tick({ steps: 1 });
      await rest(200);
      await door.tick({ steps: 10 });
      await door.tick({ steps: 30 });
      pickedStairDoor = true;
    } else if (!pickedStair && t.includes('stair hall') && combined) {
      const parts = combined.text.split(' / ');
      const want = Math.max(0, parts.findIndex((x) => /stair/i.test(x) && !/door/i.test(x)));
      await K.none();
      await K.tap('KeyE');
      await door.tick({ steps: 10 });
      for (let i = 0; i < want; i++) { await K.tap('ArrowDown'); await door.tick({ steps: 1 }); }
      await K.tap('Enter');
      await door.tick({ steps: 1 });
      await rest(200);
      await door.tick({ steps: 10 });
      await door.tick({ steps: 30 });
      pickedStair = true;
    }
    await door.tick({ steps: 2 });
    await rest(60);
  }
  await K.none();
  throw new Error('Doors and prompts did not complete');
}
