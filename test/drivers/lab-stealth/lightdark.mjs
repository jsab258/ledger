// B6 driver: Light and dark (LAB-STEALTH-LIGHTDARK; 6.11.5; 1.4.2): the dark doorway (0.12), the unlit street
// (0.25) and the lamp's pool (0.7) at night. Driven by the drill bar's cue: walk where it says hold W, stand where it
// says let go.
import { enterDrill, makeKeys, panelText, settle, rest, RESET } from './lib.mjs';
export { RESET };
export async function start(door, { seed } = {}) { await enterDrill(door, 0); }
export default async function (door, { seed } = {}) {
  const K = makeKeys(door);
  for (let n = 0; n < 2000; n++) {
    const t = await panelText(door);
    if (/\b(complete|completed|done|finished)\b/.test(t)) { await K.none(); await settle(); return; }
    const walking = t.includes('hold w');
    if (walking) await K.only('KeyW');
    else await K.none();
    await door.tick({ steps: walking ? 120 : 300 });
    await rest(60);
  }
  await K.none();
  throw new Error('Light and dark did not complete');
}
