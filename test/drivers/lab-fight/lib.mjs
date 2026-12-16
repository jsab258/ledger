// Shared plumbing for B4 and B5's fight-lab drivers. Drivers speak only through the door, navigate by what the screen
// shows, press only mapped keys and the verb book's mouse buttons. Each scene file exports start(door, { seed }).
// Opens Labs from the title, then Fight ring, then the scene at index by keys alone, and returns at the scene's
// start with Frank in control.
export const SCENES = ['One on one', 'From behind', 'The ladder'];
// B5 ring drills in the Fight ring page's order (data/labs.json ring drills: LAB-RING-FISTS, -1V1, -2V1, -RON, -KNIFE,
// -TAKEDOWN). The page's first focus is the first B4 scene; ArrowDown moves on from it.
export const RING_SCENES = ['Fists, guard, slip and counter', 'One on one', 'Two on one', 'Two on two, with Ron', 'A knife', 'A takedown from behind'];
export const RESET = { key: 'KeyT', pad: 'PadLB' };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function panelText(door) {
  const s = await door.screen();
  return (s.panels || []).map((p) => ((p.title || '') + ' ' + (p.text || ''))).join(' | ').toLowerCase();
}
export async function openFightRing(door) {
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
  return tap;
}
export async function enterFightScene(door, index) {
  const tap = await openFightRing(door);
  const text = await panelText(door);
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
// B5: open Labs, Fight ring, choose the opponent's temper (Careful or Wild opponent), then the ring drill at
// `index` of RING_SCENES by keys alone; returns at the drill's start with Frank in control.
export async function enterRingDrill(door, index, temper) {
  const tap = await openFightRing(door);
  let text = await panelText(door);
  if (!text.includes('careful') || !text.includes('wild')) throw new Error('the Fight ring page offers no careful or wild opponent: ' + text.slice(0, 200));
  // focus starts on the first B4 scene, after the two temper buttons
  const up = temper === 'wild' ? 1 : 2;
  for (let i = 0; i < up; i++) await tap('ArrowUp');
  await tap('Enter');
  await door.tick({ steps: 6 });
  await sleep(30);
  const stepsDown = 3 + index;
  for (let i = 0; i < stepsDown; i++) await tap('ArrowDown');
  await tap('Enter');
  for (let n = 0; n < 240; n++) {
    const c = await door.control();
    if (c && c.movesFrank) {
      await sleep(20);
      return;
    }
    await door.tick({ steps: 1 });
  }
  throw new Error('the ring drill ' + RING_SCENES[index] + ' never gave control: ' + (await panelText(door)).slice(0, 200));
}
// A ring drill played whole by keys and the verb book's mouse: jabs and heavies until the done panel shows the
// drill's name and a done word (complete). The takedown is one heavy from behind.
export async function playRingDrill(door, index) {
  const words = RING_SCENES[index].toLowerCase();
  const done = (t) => t.includes(words) && /\b(complete|completed|done|finished)\b/.test(t);
  const L = { device: 'mouse', control: 'MouseLeft', action: 'tap' };
  const H = { device: 'mouse', control: 'MouseMiddle', action: 'tap' };
  if (index === 5) {
    await door.press(H);
    for (let n = 0; n < 200; n++) { await door.tick({ steps: 2 }); if (done(await panelText(door))) return; }
    throw new Error('the takedown drill never showed its done panel: ' + (await panelText(door)).slice(0, 200));
  }
  for (let k = 0; k < 160; k++) {
    const c = await door.control();
    if (c && c.movesFrank === false) { await door.tick({ steps: 4 }); continue; }
    await door.press(L);
    await door.tick({ steps: 17 }); // a heavy pressed 0.283 s in is held and starts when the jab ends (CS-30)
    await door.press(H);
    await door.tick({ steps: 110 }); // rest after the heavy: wind returns only while he is not mid-blow (CS-04)
    if (done(await panelText(door))) return;
  }
  throw new Error('the ring drill ' + RING_SCENES[index] + ' never showed its done panel: ' + (await panelText(door)).slice(0, 200));
}
