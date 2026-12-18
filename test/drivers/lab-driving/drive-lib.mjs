// B3 shared plumbing for the six driving-yard drivers (6.11.3; 1.2.3; verb:getin). Drivers speak only through the
// door, navigate by cues, press only mapped keys, and tick by { steps } (never by a frames call).
const ORDER = ['corners', 'handbrake', 'wetdry', 'chase', 'farestop', 'quayedge'];
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
// the yard's Reset as the game's data names it (data/labs.json drive_yard.reset; PC2 fix 5 moved it to RB and F4)
const YARD = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'data', 'labs.json'), 'utf8')).drive_yard;
export const RESET = { key: YARD.reset.key, pad: YARD.reset.pad };
const rest = (ms = 25) => new Promise((r) => setTimeout(r, ms));
const tap = (door, control) => door.press({ device: 'keyboard', control, action: 'tap' });

export function makeKeys(door) {
  const held = new Set();
  const press = (control, action) => door.press({ device: 'keyboard', control, action });
  return {
    held,
    async down(k) { if (!held.has(k)) { held.add(k); await press(k, 'down'); } },
    async up(k) { if (held.has(k)) { held.delete(k); await press(k, 'up'); } },
    async only(...ks) { for (const k of [...held]) if (!ks.includes(k)) await this.up(k); for (const k of ks) await this.down(k); },
    async none() { await this.only(); },
    tap: (k) => press(k, 'tap'),
  };
}

export async function screenState(door) {
  const s = await door.screen();
  const pan = (s.panels || []).map((p) => ((p.title || '') + ' ' + (p.text || ''))).join(' | ');
  const pr = (s.prompts || []).map((p) => String(p.text || '') + ' ' + String(p.control || '')).join(' | ');
  return { panels: pan, prompts: pr, text: (pan + ' ' + pr).toLowerCase() };
}
export const isDone = (st, name) => {
  const clean = st.panels.toLowerCase().replace(/nothing done here/gi, '');
  return clean.includes(name.toLowerCase()) && /\b(complete|completed|done|finished)\b/.test(clean);
};

// From the title, by keys alone: Labs, then Driving yard, then (Tab) the yard's list of six drills, then the drill.
export async function enterDrill(door, file) {
  await tap(door, 'ArrowDown'); // New game
  await tap(door, 'ArrowDown'); // Labs
  await tap(door, 'Enter');
  await door.tick({ steps: 12 });
  const menu = await screenState(door);
  if (!(menu.text.includes('labs') && menu.text.includes('driving yard'))) throw new Error('the Labs menu does not offer the Driving yard');
  await tap(door, 'ArrowDown'); // Walking and camera is focused; Driving yard is next
  await tap(door, 'ArrowDown'); // Driving yard: the six drills (opens the yard's drill list panel)
  await tap(door, 'Enter');
  await door.tick({ steps: 6 }); // the list stays up for a moment, as a player reads it (and the oracle's 5-step read sees it)
  // the yard's drill list (a panel naming Driving yard and its six drills)
  const list = await screenState(door);
  if (!(list.text.includes('driving yard') && ORDER.every((f) => list.text.includes({ corners: 'corners', handbrake: 'handbrake', wetdry: 'wet and dry', chase: 'chase', farestop: 'fare stop', quayedge: 'quay edge' }[f]))))
    throw new Error('the Driving yard drill list does not name its six drills: ' + list.text.slice(0, 200));
  const idx = ORDER.indexOf(file);
  for (let i = 0; i < idx; i++) await tap(door, 'ArrowDown');
  await tap(door, 'Enter');
  await door.tick({ steps: 4 });
  for (let n = 0; n < 300; n++) {
    const c = await door.control();
    if (c && c.movesFrank) { await door.tick({ steps: 2 }); return; }
    await door.tick({ steps: 1 });
  }
  throw new Error('the drill never gave control');
}

// Plays until the drill's done panel is seen, steering by the cue shown in the panel.
export async function playByCues(door, name, drive) {
  const K = makeKeys(door);
  for (let n = 0; n < 1500; n++) {
    const st = await screenState(door);
    if (isDone(st, name)) { await K.none(); await rest(80); return; }
    await drive(K, st);
    await door.tick({ steps: 2 });
    await rest(15);
  }
  await K.none();
  throw new Error(name + ' did not complete');
}

export async function waitFor(door, test, max = 600, label = 'condition') {
  for (let n = 0; n < max; n++) {
    const st = await screenState(door);
    if (test(st)) return st;
    await door.tick({ steps: 1 });
    await rest(10);
  }
  throw new Error('timed out waiting for ' + label);
}
