// Builds: A5 (Proves S01's first talk; Finish "the use key at Sheila opens talk").
// The S01 driver to Sheila: from the title it reuses the frozen walk driver to Mickey's door, presses the use
// key there to go in, then walks into the office by keys until the use prompt names Sheila, and stops. It
// presses no key at Sheila: the oracle presses E itself. It steers by the words the game draws (screen()), never
// by a position or a tick count; the loops' caps are the harness's patience, not the route.
import walk from './walk.mjs';

const SHEILA = /sheila/i;
export default async function (door, { seed } = {}) {
  await walk(door, { seed }); // ends at Mickey's door, W and the steering keys released, the prompt on Mickey's
  // The use key at the door takes him into the office (1.1.3). One press; no key is held.
  await door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
  // Wait for the office by its words: the door prompt changes from "Go into Mickey's" to the way out.
  let inOffice = false;
  for (let n = 0; n < 120; n++) {
    await door.tick({ steps: 2 });
    const sc = await door.screen();
    const prompts = (sc && sc.prompts) || [];
    if (prompts.some((p) => /leave mickey/i.test(p.text || '')) || prompts.some((p) => SHEILA.test(p.text || ''))) {
      inOffice = true;
      break;
    }
  }
  if (!inOffice) throw new Error("the use key at Mickey's door did not take Frank into the office");
  // Into the room by the keys: the door is on the west wall and he enters facing east, so his left is north,
  // along the counter. He stops the moment the prompt names her.
  await door.press({ device: 'keyboard', control: 'KeyA', action: 'down' });
  let found = false;
  for (let n = 0; n < 240; n++) {
    await door.tick({ steps: 2 });
    const sc = await door.screen();
    if (((sc && sc.prompts) || []).some((p) => SHEILA.test(p.text || ''))) {
      found = true;
      break;
    }
  }
  await door.press({ device: 'keyboard', control: 'KeyA', action: 'up' });
  await door.tick({ steps: 2 });
  if (!found) throw new Error('the driver never came to Sheila in Mickey\'s office');
  const sc = await door.screen();
  return { seed, named: true, prompts: (sc && sc.prompts ? sc.prompts : []).slice(0, 3) };
}
