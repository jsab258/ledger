// B4 driver: The ladder (LAB-FIGHT-LADDER). start opens the third scene by keys. default climbs the ladder from
// the first rung by the game's own acts (Q fronts up, each R steps a rung: stare, square up, threaten, shove),
// steering by the cue on the screen, then strikes with the verb book's left mouse and returns after the blow.
import { enterFightScene, panelText } from './lib.mjs';
export async function start(door, { seed } = {}) {
  await enterFightScene(door, 2);
}
export default async function (door, { seed } = {}) {
  const tap = (c) => door.press({ device: 'keyboard', control: c, action: 'tap' });
  await tap('KeyQ'); // front up: rung 1, stare
  await door.tick({ steps: 1 });
  let up = false;
  for (let n = 0; n < 400; n++) {
    const t = await panelText(door);
    if (t.includes('left mouse')) { up = true; break; }
    if (t.includes('press r')) { await tap('KeyR'); await door.tick({ steps: 1 }); continue; }
    await door.tick({ steps: 1 });
  }
  if (!up) throw new Error('the ladder never reached the strike cue: ' + (await panelText(door)).slice(0, 200));
  await door.press({ device: 'mouse', control: 'MouseLeft', action: 'tap' });
  for (let n = 0; n < 400; n++) {
    await door.tick({ steps: 1 });
    const t = await panelText(door);
    if (t.includes('blow landed')) return;
  }
  throw new Error('the ladder blow never landed: ' + (await panelText(door)).slice(0, 200));
}
