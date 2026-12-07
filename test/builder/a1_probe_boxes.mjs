// A1 builder's probe (9.13.3, heading 2: every menu, the title screen and every box works by keys alone):
// each box behind the title is opened by the arrows and Enter through the door and shut by Escape; then, in
// play, the pause box and the Ledger. It reads the page to say what opened. Not a driver and not an oracle.
//   node test/builder/a1_probe_boxes.mjs DIST LOGFILE [seed]
import { openGame } from '../oracles/A1/lib.mjs';
const [dist, log, seedArg] = process.argv.slice(2);
const g = await openGame(dist, { seed: Number(seedArg || 1990), log });
const key = async (control, steps = 20) => { await g.door.press({ device: 'keyboard', control, action: 'tap' }); await g.door.tick({ steps }); };
const page = () => g.page.evaluate(() => {
  const shown = (id) => { const e = document.getElementById(id); return !!e && !e.classList.contains('hidden') && getComputedStyle(e).display !== 'none'; };
  const a = document.activeElement, h = document.querySelector('#book h1, #book h2');
  return { title: shown('title'), panel: shown('panel'), heading: h ? h.textContent.trim().slice(0, 40) : '', focus: a && a.tagName === 'BUTTON' ? a.textContent.trim().slice(0, 40) : (a ? a.tagName : ''), phase: window.LEDGER.G.story.phase, paused: window.LEDGER.G.paused, control: window.LEDGER.door.control() };
});
let bad = 0;
const say = (ok, text) => { if (!ok) bad++; console.log((ok ? 'works  ' : 'FAILS  ') + text); };
try {
  // 'Source and files' asks the server for files.json; a scratch page lacks it and the oracles' own server stops
  // on a missing file, so that box is tried only when the fourth argument says the folder holds it
  for (const want of ['How the town watches', 'Settings', 'Design notes', ...(process.argv[5] === 'with-files' ? ['Source and files'] : []), 'Credits']) {
    let p = await page();
    for (let i = 0; i < 9 && p.focus !== want; i++) { await key('ArrowDown', 5); p = await page(); }
    const focused = p.focus === want;
    await key('Enter'); const open = await page();
    await key('ArrowDown', 5); const inside = await page(); // inside the box the arrows move between its buttons
    await key('Escape'); const shut = await page();
    say(focused && open.panel && !shut.panel && shut.title, `title, ${want}: the arrows reach it ${focused}; Enter opens a box ${open.panel} ("${open.heading}"); inside it ArrowDown puts "${inside.focus}" in hand; Escape shuts it ${!shut.panel} and the title is back ${shut.title}`);
    if (shut.panel) { await g.page.evaluate(() => document.querySelector('#panel .close, #panel button') && document.querySelector('#panel .close, #panel button').click()); await g.door.tick({ steps: 10 }); }
  }
  {
    // a box shut by its own button, by keys: Credits, the arrows to its Back, Enter
    let q = await page();
    for (let i = 0; i < 9 && q.focus !== 'Credits'; i++) { await key('ArrowDown', 5); q = await page(); }
    await key('Enter');
    let b = await page();
    for (let i = 0; i < 12 && b.focus !== 'Back'; i++) { await key('ArrowDown', 5); b = await page(); }
    await key('Enter'); const shut = await page();
    say(b.focus === 'Back' && !shut.panel && shut.title, `title, Credits shut by its own Back button with the arrows and Enter: Back in hand ${b.focus === 'Back'}; the box shut ${!shut.panel} and the title is back ${shut.title}`);
    if (shut.panel) await key('Escape');
  }
  let p = await page();
  for (let i = 0; i < 9 && p.focus !== 'New game'; i++) { await key('ArrowDown', 5); p = await page(); }
  for (let i = 0; i < 40 && !(p.phase === 'play' && p.control.movesFrank); i++) { await key(i % 5 === 4 ? 'Space' : 'Enter', 240); p = await page(); }
  say(p.phase === 'play' && p.control.movesFrank, `New game by the arrows and Enter: in play with control ${p.control.movesFrank}`);
  await key('Escape'); const paused = await page();
  await key('ArrowDown', 5); const moved = await page();
  await key('Escape'); const back = await page();
  say(paused.panel && !back.panel && back.control.movesFrank, `play, Escape: a pause box opens ${paused.panel} ("${paused.heading}", focus "${paused.focus}", after ArrowDown "${moved.focus}"); Escape shuts it ${!back.panel} and control is back ${back.control.movesFrank}`);
  await key('KeyL'); const led = await page();
  await key('Escape'); const led2 = await page();
  say(led.control.movesFrank === false && led2.control.movesFrank, `play, the Ledger key: control leaves Frank ${led.control.movesFrank === false} (paused ${led.paused}); Escape gives it back ${led2.control.movesFrank}`);
  // the pad for keys: back to the title is not built into this probe, so the pad is tried on what is open now
  await g.door.press({ device: 'pad', control: 'PadStart', action: 'tap' }); await g.door.tick({ steps: 20 }); const padPause = await page();
  await g.door.press({ device: 'pad', control: 'PadB', action: 'tap' }); await g.door.tick({ steps: 20 }); const padBack = await page();
  say(padPause.panel && !padBack.panel && padBack.control.movesFrank, `play, the pad through the door: Start opens the pause box ${padPause.panel}; B shuts it ${!padBack.panel} and control is back ${padBack.control.movesFrank}`);
  const before = await g.page.evaluate(() => [window.LEDGER.G.tom.x, window.LEDGER.G.tom.z]);
  await g.door.press({ device: 'pad', control: 'PadStickL', action: 'down', stick: { x: 0, y: 1 } }); await g.door.tick({ steps: 180 });
  await g.door.press({ device: 'pad', control: 'PadStickL', action: 'up' }); await g.door.tick({ steps: 30 });
  const after = await g.page.evaluate(() => [window.LEDGER.G.tom.x, window.LEDGER.G.tom.z]);
  const went = Math.hypot(after[0] - before[0], after[1] - before[1]);
  say(went > 1, `play, the pad's left stick held forward for 180 steps walks Frank ${went.toFixed(1)} m`);
  console.log(bad ? `${bad} failed` : 'every box answered the keys');
  console.log('page errors', JSON.stringify([...new Set(g.errors)]).slice(0, 300));
} finally { await g.close(); }
