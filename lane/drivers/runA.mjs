// Run A: title, ferry shot, keys mashed through it, pause and Escape at the screens a new player meets first.
import { open, shot, state } from './lib.mjs';
import { appendFileSync, writeFileSync } from 'node:fs';
const out = [];
const note = (id, what, result) => { const o = { id, what, result }; out.push(o); console.log(id, '|', what, '|', JSON.stringify(result)); };
const safe = (x) => { try { return JSON.parse(JSON.stringify(x)); } catch { return String(x); } };

const g = await open(process.argv[2] || 'dist', { seed: 1990, label: 'runA' });
const ctl = async () => safe(await g.door.control());
const sc = async () => { const s = await g.door.screen(); return safe({ words: (s.words || []).map(w => w.text || w).slice(0, 12), prompts: (s.prompts || []).map(p => p.text || p) }); };

// A1: launch answer
note('A1', 'launch seed 1990', safe(g.launched));
// A2: control at title
note('A2', 'control at title', await ctl());
// A3: mash every key at the title before New game
for (const k of ['KeyA', 'KeyW', 'KeyS', 'KeyD', 'Space', 'Escape', 'Tab', 'KeyE', 'Enter']) {
  await g.door.press({ device: 'keyboard', control: k, action: 'tap' });
}
await g.door.tick({ steps: 30 });
note('A3', 'nine keys mashed at the title, then 30 steps: control/words', { control: await ctl(), screen: await sc() });
note('A3b', 'errors so far', g.errors.slice(-5));
// A4: New game, then mash keys through the ferry shot, sampling control every 60 steps
await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
const samples = [];
for (let n = 0; n < 12; n++) {
  await g.door.tick({ steps: 60 });
  const c = await ctl();
  samples.push({ step: (n + 1) * 60, moves: c.movesFrank, cut: c.cutScene, paused: c.paused });
  if (n === 2) for (const k of ['KeyW', 'KeyE', 'Space', 'KeyS', 'Escape', 'Tab', 'ArrowUp', 'Enter']) await g.door.press({ device: 'keyboard', control: k, action: 'tap' });
}
note('A4', 'first 720 steps of New game with keys mashed at step 180', samples);
note('A4b', 'screen after 720 steps', await sc());
note('A4c', 'errors', g.errors.slice(-5));
await shot(g.page, 'a-ferry-720');
// A5: keep ticking to 1400 and see if control comes
let c = await ctl();
let at = null;
for (let n = 720; n < 1500; n += 10) { await g.door.tick({ steps: 10 }); c = await ctl(); if (c.movesFrank) { at = n + 10; break; } }
note('A5', 'control arrives by ferry shot alone', { at, control: c });
await shot(g.page, 'a-street-control');
// A6: Escape at once in play
await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
await g.door.tick({ steps: 2 });
note('A6', 'Escape in play', { control: await ctl(), screen: await sc() });
await shot(g.page, 'a-escape-play');
// A7: second Escape
await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
await g.door.tick({ steps: 2 });
note('A7', 'second Escape', { control: await ctl(), screen: await sc() });
// A8: Escape a third time
await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
await g.door.tick({ steps: 2 });
note('A8', 'third Escape', { control: await ctl(), screen: await sc() });
writeFileSync('lane/notes-runA.json', JSON.stringify(out, null, 1));
await g.close();
