// B1 driver: Doors and prompts (LAB-WALK-DOORS; 6.11.2; 6.1.1; 5.5.2; B-188).
// The drill starts inside Mickey's office with a person and the two inner doors in reach under one prompt, the
// person first (the use key would talk to her). The driver opens the pick (Tab; the stubbed pad's LB), steps its
// list to the stair-hall door and gives it, then in the stair hall opens the pick again and gives the stair to the
// flat. It never presses the use key at the person and never meets a written question.
import { enterDrill, makeKeys, panelText, settle, rest, RESET } from './lib.mjs';
export { RESET };
export async function start(door, { seed } = {}) { await enterDrill(door, 3); }

// Opens the pick, waits for it to be drawn (a panel titled "Pick which"), steps to the wanted line and gives it.
async function byThePick(door, K, want) {
  await K.none();
  await K.tap('Tab');
  let up = false;
  for (let n = 0; n < 30 && !up; n++) {
    await door.tick({ steps: 1 });
    up = (await panelText(door)).includes('pick which');
  }
  if (!up) return false;
  for (let i = 0; i < want; i++) { await K.tap('ArrowDown'); await door.tick({ steps: 1 }); }
  await K.tap('Enter');
  await door.tick({ steps: 40 });
  return true;
}

export default async function (door, { seed } = {}) {
  const K = makeKeys(door);
  // steered by the drill's cue each time round, never by what the driver did before, so a reload under it (route R)
  // that puts Frank back in an earlier room is met by doing that room's pick again
  for (let n = 0; n < 900; n++) {
    const t = await panelText(door);
    if (/\b(complete|completed|done|finished)\b/.test(t)) { await K.none(); await settle(); return; }
    const sc = await door.screen();
    const prompts = sc.prompts || [];
    const combined = prompts.find((p) => (p.text || '').includes(' / '));
    if (t.includes('pick which')) {
      await K.tap('Tab'); // a pick left up (by a reload under the driver): shut it and read the cue again
      await door.tick({ steps: 2 });
    } else if (t.includes('stair door') && combined) {
      const parts = combined.text.split(' / ');
      const want = parts.findIndex((x) => /stair hall/i.test(x));
      if (want >= 0) await byThePick(door, K, want);
    } else if (t.includes('stair hall') && combined) {
      const parts = combined.text.split(' / ');
      const want = parts.findIndex((x) => /stair/i.test(x) && !/door/i.test(x));
      if (want >= 0) await byThePick(door, K, want);
    }
    await door.tick({ steps: 2 });
    await rest(60);
  }
  await K.none();
  throw new Error('Doors and prompts did not complete');
}
