// B1 driver: Tight rooms (LAB-WALK-ROOMS; 6.11.2 Tight rooms: the room camera row, never inside a wall; 5.8.1).
import { enterDrill, makeKeys, panelText, settle, rest, RESET } from './lib.mjs';
export { RESET };
export async function start(door, { seed } = {}) { await enterDrill(door, 2); }
export default async function (door, { seed } = {}) {
  const K = makeKeys(door);
  let wentIn = false, left = false;
  for (let n = 0; n < 900; n++) {
    const t = await panelText(door);
    if (/\b(complete|completed|done|finished)\b/.test(t)) { await K.none(); await settle(); return; }
    const sc = await door.screen();
    const prompts = sc.prompts || [];
    if (t.includes('at the door')) {
      await K.none();
      if (prompts.length > 0 && !wentIn) { await K.tap('KeyE'); wentIn = true; }
    } else if (t.includes('walk inside')) await K.only('KeyW');
    else if (t.includes('turn left inside')) await K.only('KeyA');
    else if (t.includes('step back')) await K.only('KeyS');
    else if (t.includes('leave by the street door')) {
      await K.none();
      if (!left && prompts.some((p) => /leave/i.test(p.text || ''))) { await K.tap('KeyE'); left = true; }
    }
    await door.tick({ steps: 3 });
    await rest(60);
  }
  await K.none();
  throw new Error('Tight rooms did not complete');
}
