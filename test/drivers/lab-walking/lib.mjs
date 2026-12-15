// Shared plumbing for B1's walking-lab drivers (6.11.1, 6.11.2). Drivers speak only through the door, navigate by
// cues, press only mapped keys. Each drill file exports start, default and RESET.
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const LAB = JSON.parse(readFileSync(join(ROOT, 'data', 'labs.json'), 'utf8'));
export const DRILL = (file) => LAB.drills.find((d) => d.file === file);
export const RESET = { key: LAB.reset.key, pad: LAB.reset.pad };

// Opens Labs from the title, then Walking and camera, then the drill at index, by keys alone (Enter/A, arrows).
export async function enterDrill(door, index) {
  const tap = (c) => door.press({ device: 'keyboard', control: c, action: 'tap' });
  await tap('ArrowDown'); // New game
  await tap('ArrowDown'); // Labs
  await tap('Enter');
  await door.tick({ steps: 12 });
  await tap('Enter'); // Walking and camera is the focused button
  await door.tick({ steps: 12 });
  await tap('ArrowDown'); // the walking lab opens on the pad check with no drill in hand; move to the first
  for (let i = 0; i < index; i++) await tap('ArrowDown');
  await tap('Enter');
  await door.tick({ steps: 2 });
  for (let n = 0; n < 200; n++) {
    const c = await door.control();
    if (c && c.movesFrank) return;
    await door.tick({ steps: 1 });
  }
  throw new Error('the drill never gave control');
}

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
export const settle = () => new Promise((r) => setTimeout(r, 350));
export const rest = (ms = 90) => new Promise((r) => setTimeout(r, ms));
export async function panelText(door) {
  const s = await door.screen();
  return (s.panels || []).map((p) => ((p.title || '') + ' ' + (p.text || ''))).join(' | ').toLowerCase();
}
