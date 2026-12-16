// B2 driver: the Driving yard (LAB-DRIVE; 6.11.1; B2). From the title, by keys alone: Labs, then Driving yard.
// Opens on the cab, Frank in the driving seat, the cab at rest at the yard's start and control his. It never drives.
export async function start(door, { seed } = {}) {
  const tap = (c) => door.press({ device: 'keyboard', control: c, action: 'tap' });
  await tap('ArrowDown'); // New game is first, Labs second (no save on a fresh launch)
  await tap('ArrowDown');
  await tap('Enter');
  await door.tick({ steps: 12 });
  const sc = await door.screen();
  if (!(sc.panels || []).some((p) => /labs/i.test(p.title || '') && /driving yard/i.test((p.text || '') + ' ' + (p.title || '')))) {
    throw new Error('the Labs menu does not offer the Driving yard');
  }
  await tap('ArrowDown'); // Walking and camera is focused; Driving yard is the next button
  await tap('Enter');
  await door.tick({ steps: 2 });
  for (let n = 0; n < 200; n++) {
    const c = await door.control();
    if (c && c.movesFrank) return;
    await door.tick({ steps: 1 });
  }
  throw new Error('the Driving yard never gave control');
}
