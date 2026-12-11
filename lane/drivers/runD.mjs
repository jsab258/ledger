// Run D: the title's screens opened and escaped one by one, pad and keys mixed, a quit to the title and a
// Continue, and a save loaded straight at launch.
import { open, shot } from './lib.mjs';
import { writeFileSync } from 'node:fs';
const out = [];
const note = (id, what, result) => { const o = { id, what, result }; out.push(o); console.log(id, '|', what, '|', JSON.stringify(result)); };
const safe = (x) => { try { return JSON.parse(JSON.stringify(x)); } catch { return String(x); } };
const g = await open(process.argv[2] || 'dist', { seed: 1990, label: 'runD' });
const ctl = async () => safe(await g.door.control());
const scr = async () => { const s = await g.door.screen(); return safe({ prompts: (s.prompts || []).map(p => p.text || p), panels: (s.panels || []).map(p => ({ t: (p.title || '').slice(0, 60), x: (p.text || '').slice(0, 240) })), words: (s.words || []).map(w => (w.text || w).slice(0, 60)).slice(0, 20) }); };
const clock = async () => safe(await g.page.evaluate(() => ({ tick: window.__ledgerClock.clock.tick, gm: +window.__ledgerClock.clock.gameMinutes.toFixed(3) })));
const faults = async () => safe(await g.page.evaluate(() => window.LEDGER.game.faults));
const down = async (n = 1) => { for (let i = 0; i < n; i++) await g.door.press({ device: 'keyboard', control: 'ArrowDown', action: 'tap' }); };

// D1: walk the title's menu by Down, reading the focused item from screen() each time.
const items = [];
for (let i = 0; i < 9; i++) { await down(1); await g.door.tick({ steps: 1 }); items.push((await scr()).words || []); }
note('D1', 'nine Down on the title, words each', items);
await shot(g.page, 'd-title-menu');

// D2: open Settings (Down x3 from New game), read it, Escape out.
await down(9); // wrap round to New game, then three down
await down(3); await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' }); await g.door.tick({ steps: 2 });
note('D2a', 'title -> Settings', { control: await ctl(), screen: await scr() });
await shot(g.page, 'd-settings');
await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' }); await g.door.tick({ steps: 2 });
note('D2b', 'Escape out of Settings', { control: await ctl(), screen: await scr() });

// D3: Subtitles screen: Down to it (second item), Enter, read, Escape.
await down(1); await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' }); await g.door.tick({ steps: 2 });
const sub = await scr();
await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' }); await g.door.tick({ steps: 2 });
note('D3', 'title -> Subtitles -> Escape', { screen: sub, after: await scr() });

// D4: pad at the title: PadDown twice then PadA (should choose an item), then PadB/Escape back.
await g.door.press({ device: 'pad', control: 'PadDown', action: 'tap' }); await g.door.press({ device: 'pad', control: 'PadDown', action: 'tap' });
await g.door.tick({ steps: 2 });
const padFocused = await scr();
await g.door.press({ device: 'pad', control: 'PadA', action: 'tap' }); await g.door.tick({ steps: 2 });
const padChosen = await scr();
await g.door.press({ device: 'pad', control: 'PadB', action: 'tap' }); await g.door.tick({ steps: 2 });
note('D4', 'pad Down Down A B at the title', { padFocused, padChosen, after: await scr() });

// D5: two inputs at once: key ArrowDown and pad PadDown in the same step window.
await g.door.press({ device: 'keyboard', control: 'ArrowDown', action: 'down' });
await g.door.press({ device: 'pad', control: 'PadDown', action: 'down' });
await g.door.tick({ steps: 10 });
await g.door.press({ device: 'pad', control: 'PadDown', action: 'up' });
await g.door.press({ device: 'keyboard', control: 'ArrowDown', action: 'up' });
note('D5', 'keys and pad Down held together 10 steps', { screen: await scr(), control: await ctl() });

// D6: Start a game and save; then Escape -> Quit to title; see Continue.
await g.door.press({ device: 'keyboard', control: 'ArrowUp', action: 'tap' });
await g.door.press({ device: 'keyboard', control: 'ArrowUp', action: 'tap' });
await g.door.press({ device: 'keyboard', control: 'ArrowUp', action: 'tap' });
await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
await g.door.tick({ steps: 30 });
const sv = safe(await g.door.save({ name: 'quitprobe' }));
const c0 = await clock();
await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' }); await g.door.tick({ steps: 2 });
const pauseScreen = await scr();
// Choose Quit: press ArrowDown many times then Enter, log what happens.
await down(8); await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
await g.door.tick({ steps: 30 });
const afterQuit = await scr();
const c1 = await clock();
note('D6', 'save, pause, Quit by keys', { sv, c0, pauseScreen, afterQuit, c1, control: await ctl(), faults: await faults() });
await shot(g.page, 'd-after-quit');

// D7: if a Continue/title screen is up, press Enter and see what loads.
await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
await g.door.tick({ steps: 60 });
note('D7', 'Enter on whatever followed Quit', { screen: await scr(), control: await ctl(), clock: await clock(), faults: await faults() });
await shot(g.page, 'd-after-continue');

// D8: idle at the title for 1,200 steps: does the clock run behind it?
const ct0 = await clock();
await g.door.tick({ steps: 1200 });
const ct1 = await clock();
note('D8', 'idle 1,200 steps where we are', { ct0, ct1, control: await ctl(), faults: await faults() });

writeFileSync('lane/notes-runD.json', JSON.stringify(out, null, 1));
await g.close();
