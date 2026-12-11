// Run C: the scripted talk, played off-script: talk keys, a save inside the conversation and a load, a save in
// one place restored in another, and Mickey's door entered and left in quick succession.
import { open, shot } from './lib.mjs';
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const out = [];
const note = (id, what, result) => { const o = { id, what, result }; out.push(o); console.log(id, '|', what, '|', JSON.stringify(result)); };
const safe = (x) => { try { return JSON.parse(JSON.stringify(x)); } catch { return String(x); } };
const t0 = Date.now();
const g = await open(process.argv[2] || 'dist', { seed: 1990, label: 'runC' });
const ctl = async () => safe(await g.door.control());
const scr = async () => { const s = await g.door.screen(); return safe({ prompts: (s.prompts || []).map(p => p.text || p), panels: (s.panels || []).map(p => ({ t: (p.title || '').slice(0, 80), x: (p.text || '').slice(0, 500) })), subtitles: (s.subtitles || []).map(x => ({ who: x.speaker, what: (x.text || '').slice(0, 200) })), words: (s.words || []).length }); };
const where = async () => safe(await g.page.evaluate(() => { const s = window.__mon.snapshot(); return { frank: s.frank, sheila: (s.people || {}).sheila }; }));
const clock = async () => safe(await g.page.evaluate(() => ({ tick: window.__ledgerClock.clock.tick, gm: +window.__ledgerClock.clock.gameMinutes.toFixed(3) })));
const faults = async () => safe(await g.page.evaluate(() => window.LEDGER.game.faults));

// C0: the walk to Sheila by the frozen driver (it presses New game itself).
const drv = await import(pathToFileURL(new URL('../../test/drivers/S01/to-sheila.mjs', import.meta.url).pathname).href);
let drvErr = null;
try { await drv.default(g.door, { seed: 1990 }); } catch (e) { drvErr = String(e && e.message || e).slice(0, 300); }
note('C0', 'frozen to-sheila driver', { drvErr, secs: Math.round((Date.now() - t0) / 1000), at: await where(), control: await ctl(), faults: await faults(), errors: g.errors.filter(e => !/GL Driver/.test(e)).slice(-5) });
await shot(g.page, 'c-at-sheila');
note('C0b', 'screen at Sheila', await scr());

// C1: the use key opens the talk; sample.
await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
const at = [];
for (const n of [1, 2, 6, 30]) { await g.door.tick({ steps: n === 1 ? 1 : n === 2 ? 1 : n === 6 ? 4 : 24 }); at.push({ n, control: await ctl() }); }
note('C1', 'E at Sheila', { at, screen: await scr(), clock: await clock() });
await shot(g.page, 'c-talk-open');

// C2: keys mashed in the talk: W (should not move), Q, Space, Tab, ArrowDown, Enter (says a line).
const f0 = await where();
for (const k of ['KeyW', 'KeyQ', 'Space', 'Tab', 'ArrowDown', 'Enter', 'KeyE', 'Backspace']) await g.door.press({ device: 'keyboard', control: k, action: 'tap' });
await g.door.tick({ steps: 90 });
const f1 = await where();
note('C2', 'eight keys mashed in the talk, 90 steps', { movedM: f0.frank && f1.frank ? +Math.hypot(f1.frank.x - f0.frank.x, f1.frank.y - f0.frank.y).toFixed(3) : null, control: await ctl(), screen: await scr() });
await shot(g.page, 'c-after-mash');

// C3: save inside the talk, then leave, then restore it.
const sv = safe(await g.door.save({ name: 'talkmid' }));
note('C3a', 'save inside the talk', sv);
await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
await g.door.tick({ steps: 30 });
note('C3b', 'Escape after the save: out of talk?', { control: await ctl(), screen: await scr() });
await shot(g.page, 'c-after-escape');
const rs = safe(await g.door.restore({ name: 'talkmid' }));
await g.door.tick({ steps: 30 });
note('C3c', 'restore the mid-talk save', { rs, control: await ctl(), at: await where(), screen: await scr(), faults: await faults() });
await shot(g.page, 'c-restored-midtalk');
await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
await g.door.tick({ steps: 60 });
note('C3d', 'Enter after restoring the mid-talk save', { control: await ctl(), screen: await scr() });
await shot(g.page, 'c-restored-enter');

// C4: a save at Sheila, then walk off, then restore it (a save made in another place).
const sv2 = safe(await g.door.save({ name: 'atsheila' }));
await g.door.press({ device: 'keyboard', control: 'KeyS', action: 'down' }); await g.door.tick({ steps: 700 }); await g.door.press({ device: 'keyboard', control: 'KeyS', action: 'up' });
const away = await where();
const rs2 = safe(await g.door.restore({ name: 'atsheila' }));
await g.door.tick({ steps: 10 });
note('C4', 'save at Sheila, walk 700 steps away, restore', { sv2, away: away.frank, rs2, back: (await where()).frank, control: await ctl(), faults: await faults() });
await shot(g.page, 'c-restored-atsheila');

// C5: the same save restored twice, back to back.
const r1 = safe(await g.door.restore({ name: 'atsheila' })); const r2 = safe(await g.door.restore({ name: 'atsheila' }));
await g.door.tick({ steps: 10 });
note('C5', 'the same save restored twice', { r1, r2, control: await ctl(), at: await where() });

// C6: the door in and out quickly: leave Mickey's and come back in five times by E, 10 steps apart.
const doorSays = [];
for (let i = 0; i < 5; i++) {
  await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
  await g.door.tick({ steps: 10 });
  doorSays.push({ i, control: await ctl(), screen: (await scr()).prompts });
}
note('C6', 'five quick E at the office door', { doorSays, at: await where(), faults: await faults() });
await shot(g.page, 'c-door-spam');

writeFileSync('lane/notes-runC.json', JSON.stringify(out, null, 1));
await g.close();
