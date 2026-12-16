// Shared plumbing for B4's fight-lab drivers. Drivers speak only through the door, navigate by what the screen
// shows, press only mapped keys and the verb book's mouse buttons. Each scene file exports start(door, { seed }).
// Opens Labs from the title, then Fight ring, then the scene at index by keys alone, and returns at the scene's
// start with Frank in control.
export const SCENES = ['One on one', 'From behind', 'The ladder'];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function panelText(door) {
  const s = await door.screen();
  return (s.panels || []).map((p) => ((p.title || '') + ' ' + (p.text || ''))).join(' | ').toLowerCase();
}
export async function enterFightScene(door, index) {
  const tap = (c) => door.press({ device: 'keyboard', control: c, action: 'tap' });
  await tap('ArrowDown'); // New game
  await tap('ArrowDown'); // Labs
  await tap('Enter');
  await door.tick({ steps: 12 });
  let text = await panelText(door);
  if (!text.includes('fight ring')) throw new Error('the Labs menu does not show the Fight ring: ' + text.slice(0, 160));
  await tap('ArrowDown'); // from Walking and camera to Fight ring
  await tap('Enter');
  await door.tick({ steps: 12 });
  await sleep(40);
  text = await panelText(door);
  if (!text.includes('fight ring')) throw new Error('the Fight ring page did not open: ' + text.slice(0, 160));
  const want = SCENES[index].toLowerCase();
  if (!text.includes(want)) throw new Error('the Fight ring page does not list ' + SCENES[index] + ': ' + text.slice(0, 200));
  for (let i = 0; i < index; i++) await tap('ArrowDown');
  await tap('Enter');
  for (let n = 0; n < 240; n++) {
    const c = await door.control();
    if (c && c.movesFrank) {
      await sleep(20);
      return;
    }
    await door.tick({ steps: 1 });
  }
  throw new Error('the fight scene ' + SCENES[index] + ' never gave control');
}
