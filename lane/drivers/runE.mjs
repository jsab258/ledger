// Run E: does time pass while paused? What does Save and quit do to the clock? Is the Settings page reachable
// below the fold by keys? And a real tab hide with the clock watched.
import { open, shot } from './lib.mjs';
import { writeFileSync } from 'node:fs';
const out = [];
const note = (id, what, result) => { const o = { id, what, result }; out.push(o); console.log(id, '|', what, '|', JSON.stringify(result)); };
const safe = (x) => { try { return JSON.parse(JSON.stringify(x)); } catch { return String(x); } };
const g = await open(process.argv[2] || 'dist', { seed: 20261207, label: 'runE' });
const ctl = async () => safe(await g.door.control());
const clock = async () => safe(await g.page.evaluate(() => ({ tick: window.__ledgerClock.clock.tick, gm: +window.__ledgerClock.clock.gameMinutes.toFixed(3) })));
const frank = async () => safe((await g.page.evaluate(() => window.__mon.snapshot())).frank);
const faults = async () => safe(await g.page.evaluate(() => window.LEDGER.game.faults));
const key = (k, a = 'tap', dev = 'keyboard') => g.door.press({ device: dev, control: k, action: a });

// E0: New game, ferry shot ended by Escape (the oracle's own path), to control.
await key('Enter'); await g.door.tick({ steps: 1 });
let c = await ctl();
if (c.cutScene) { await key('Escape'); }
let n = 0; while (n < 1500) { c = await ctl(); if (c.movesFrank) break; await g.door.tick({ steps: 5 }); n += 5; }
note('E0', 'to control', { steps: n, control: await ctl(), clock: await clock(), faults: await faults() });

// E1: pause, then 600 steps; the clock and Frank watched.
const p0c = await clock(), p0f = await frank();
await key('Escape'); await g.door.tick({ steps: 2 });
const paused = await ctl();
await g.door.tick({ steps: 600 });
const p1c = await clock(), p1f = await frank();
note('E1', 'paused, 600 steps', { paused, clockBefore: p0c, clockAfter: p1c, frankBefore: p0f, frankAfter: p1f });
// E2: W held while paused for 300 steps.
await key('KeyW', 'down'); await g.door.tick({ steps: 300 }); await key('KeyW', 'up');
note('E2', 'W held 300 steps while paused', { clock: await clock(), frank: await frank(), control: await ctl() });
// E3: resume and 300 steps.
await key('Escape'); await g.door.tick({ steps: 2 });
const r0 = await clock();
await g.door.tick({ steps: 300 });
note('E3', 'resumed 300 steps', { control: await ctl(), clockBefore: r0, clockAfter: await clock() });

// E4: Save and quit to the title, watching when the clock jumps.
await key('Escape'); await g.door.tick({ steps: 2 });
for (let i = 0; i < 8; i++) { await key('ArrowDown'); }
await g.door.tick({ steps: 2 });
const q0 = await clock();
await key('Enter');
const jumps = [];
for (let i = 0; i < 10; i++) { await g.door.tick({ steps: 30 }); jumps.push({ i, clock: await clock(), control: await ctl() }); }
await shot(g.page, 'e-after-save-quit');
note('E4', 'Save and quit, clock sampled each 30 steps', { q0, jumps, faults: await faults() });
// E5: Continue by Enter and the clock.
await key('Enter'); await g.door.tick({ steps: 30 });
note('E5', 'Continue from the title', { clock: await clock(), control: await ctl(), faults: await faults() });

// E6: back to title, open Settings, measure the page and walk to the bottom by Tab.
await key('Escape'); await g.door.tick({ steps: 2 });
for (let i = 0; i < 8; i++) await key('ArrowDown');
await key('Enter'); await g.door.tick({ steps: 30 });
// navigate title: Continue, New game, Load, How, Subtitles, Settings => Down x5 from Continue
for (let i = 0; i < 5; i++) await key('ArrowDown');
await key('Enter'); await g.door.tick({ steps: 2 });
const page0 = await g.page.evaluate(() => ({ sh: document.documentElement.scrollHeight, ch: document.documentElement.clientHeight, bodySh: document.body.scrollHeight, active: document.activeElement && document.activeElement.tagName }));
const seen = [];
for (let i = 0; i < 30; i++) {
  await key('Tab');
  seen.push(await g.page.evaluate(() => { const a = document.activeElement; if (!a) return null; const r = a.getBoundingClientRect(); return { tag: a.tagName, text: (a.innerText || a.value || a.name || '').slice(0, 40), top: Math.round(r.top), bottom: Math.round(r.bottom), scrollTop: Math.round(document.documentElement.scrollTop || document.body.scrollTop) }; }));
}
await shot(g.page, 'e-settings-bottom');
note('E6', 'Settings page: size, 30 Tab presses', { page0, seen: seen.slice(-12) });

// E7: a real hide: a second page in front for 600 steps, then back.
const p2 = await g.context.newPage();
await p2.goto('about:blank');
const hid0 = await clock();
await g.door.tick({ steps: 600 });
const hid1 = await clock();
await p2.close();
await g.door.tick({ steps: 60 });
note('E7', 'another page in front 600 steps', { hid0, hid1, after: await clock(), control: await ctl(), faults: await faults() });

writeFileSync('lane/notes-runE.json', JSON.stringify(out, null, 1));
await g.close();
