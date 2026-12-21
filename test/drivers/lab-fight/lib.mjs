// B4 shared plumbing for the Fight ring's scene drivers (6.11.1 LAB-FIGHT; test/oracles/B4/README.md "What the builder
// owes these oracles"). Drivers speak only through the door, navigate by cues (the panels' words), press only mapped
// keys and tick by { steps }.
const tap = (door, control) => door.press({ device: 'keyboard', control, action: 'tap' });
export async function screenText(door) {
  const s = await door.screen();
  const pan = (s.panels || []).map((p) => ((p.title || '') + ' ' + (p.text || ''))).join(' | ');
  const pr = (s.prompts || []).map((p) => String(p.text || '') + ' ' + String(p.control || '')).join(' | ');
  const sub = (s.subtitles || []).map((p) => String(p.text || p || '')).join(' | ');
  return (pan + ' ' + pr + ' ' + sub).toLowerCase();
}
// From the title, by keys alone: Labs, then the Fight ring (the fourth button of the Labs menu, after Walking and
// camera and the Driving yard's two), then the scene named by its button's words.
export async function enterScene(door, name, index) {
  await tap(door, 'ArrowDown'); // New game
  await tap(door, 'ArrowDown'); // Labs
  await tap(door, 'Enter');
  await door.tick({ steps: 12 });
  let t = await screenText(door);
  if (!(t.includes('labs') && t.includes('fight ring'))) throw new Error('the Labs menu does not offer the Fight ring: ' + t.slice(0, 200));
  for (let i = 0; i < 3; i++) await tap(door, 'ArrowDown'); // Walking and camera, Driving yard, its six drills, Fight ring
  await tap(door, 'Enter');
  await door.tick({ steps: 6 });
  t = await screenText(door);
  if (!(t.includes('fight ring') && t.includes(name))) throw new Error('the Fight ring does not name ' + name + ': ' + t.slice(0, 200));
  for (let i = 0; i < index; i++) await tap(door, 'ArrowDown');
  await tap(door, 'Enter');
  await door.tick({ steps: 2 });
  for (let n = 0; n < 300; n++) {
    const c = await door.control();
    if (c && c.movesFrank) {
      t = await screenText(door);
      if (!t.includes(name)) throw new Error('the scene started is not ' + name + ': ' + t.slice(0, 200));
      return;
    }
    await door.tick({ steps: 1 });
  }
  throw new Error('the scene never gave control');
}
