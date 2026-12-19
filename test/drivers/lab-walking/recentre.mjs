// B1 driver: Camera re-centre (LAB-WALK-RECENTRE; 6.11.2; 5.8.1; his ruling of 24 Nov).
import { enterDrill, makeKeys, panelText, settle, rest, RESET } from './lib.mjs';
export { RESET };
export async function start(door, { seed } = {}) { await enterDrill(door, 4); }
export default async function (door, { seed } = {}) {
  const K = makeKeys(door);
  let lastCue = '', tapped = false;
  for (let n = 0; n < 900; n++) {
    const t = await panelText(door);
    if (/\b(complete|completed|done|finished)\b/.test(t)) { await K.none(); await settle(); return; }
    if (t.includes('step right off the camera line')) await K.only('KeyD');
    else if (t.includes('turn left off the camera line while walking')) await K.only('KeyW', 'KeyA');
    else if (t.includes('turn right off the camera line while walking')) await K.only('KeyW', 'KeyD');
    else if (t.includes('walk on along the pavement')) await K.only('KeyW');
    // B3b: the cue names the re-centre for the device in hand (H on the keys, R3 on a DualSense, RS on another pad)
    else if (/\bpress (?:h|r3|rs)\b/.test(t)) {
      await K.none();
      if (t !== lastCue) tapped = false;
      if (!tapped) { await door.tick({ steps: 1 }); await K.tap('KeyH'); tapped = true; }
    }
    lastCue = t;
    await door.tick({ steps: 3 });
    await rest(60);
  }
  await K.none();
  throw new Error('Camera re-centre did not complete');
}
