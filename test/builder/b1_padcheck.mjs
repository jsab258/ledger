// B1 builder's check for 6.11.2's opening: the walking lab opens with the pad's button check; each of the 16
// standard gamepad buttons lights its own PlayStation glyph while held, the page stays open for every one of them
// (Circle and Options included), and the drills stay reachable by the pad afterwards.
//   node test/builder/b1_padcheck.mjs DIST [--seed 1990]
import { resolve } from 'node:path';
import { openGame } from '../oracles/A1/lib.mjs';

const dist = resolve(process.argv[2] || '/home/claude/dist-b1-s4');
const seed = process.argv.includes('--seed') ? Number(process.argv[process.argv.indexOf('--seed') + 1]) : 1990;
const CTRL = ['PadA', 'PadB', 'PadX', 'PadY', 'PadLB', 'PadRB', 'PadLT', 'PadRT', 'PadBack', 'PadStart', 'PadLS', 'PadRS', 'PadDown', 'PadUp', 'PadRight', 'PadLeft'];
// pad index of each control, as src/door.js PAD_BUTTON
const IDX = { PadA: 0, PadB: 1, PadX: 2, PadY: 3, PadLB: 4, PadRB: 5, PadLT: 6, PadRT: 7, PadBack: 8, PadStart: 9, PadLS: 10, PadRS: 11, PadUp: 12, PadDown: 13, PadLeft: 14, PadRight: 15 };
// Cross first while nothing is in hand; D-pad right/left; D-pad up (focus Back), D-pad down (focus first drill: Pace)
const ORDER = ['PadA', 'PadB', 'PadX', 'PadY', 'PadLB', 'PadRB', 'PadLT', 'PadRT', 'PadBack', 'PadStart', 'PadLS', 'PadRS', 'PadRight', 'PadLeft', 'PadUp', 'PadDown'];
const fails = [];
const check = (ok, why) => { if (!ok) fails.push(why); console.log((ok ? 'ok   ' : 'FAIL ') + why); };

const g = await openGame(dist, { seed, log: `/tmp/b1-padcheck-${seed}.jsonl` });
try {
  if (!g.launched || g.launched.ok !== true) throw new Error('launch failed');
  const tap = (c) => g.door.press({ device: 'keyboard', control: c, action: 'tap' });
  await tap('ArrowDown'); await tap('ArrowDown'); await tap('Enter'); // title -> Labs
  await g.door.tick({ steps: 12 });
  await tap('Enter'); // Walking and camera (focused in the Labs menu)
  await g.door.tick({ steps: 12 });
  const panel = await g.page.evaluate(() => ({ text: document.getElementById('book').innerText.replace(/\s+/g, ' '), buttons: document.querySelectorAll('#book button[data-act="labstart"]').length, activeTag: document.activeElement && document.activeElement.tagName }));
  check(/Walking and camera/i.test(panel.text) && /Pad button check/i.test(panel.text), 'walking lab opens with the pad button check');
  const lowerPanel = panel.text.toLowerCase();
  for (const name of ['Pace', 'Turns', 'Tight rooms', 'Doors and prompts', 'Camera re-centre']) check(lowerPanel.includes(name.toLowerCase()), 'panel names drill ' + name);
  check(panel.buttons === 5, 'five drill buttons drawn');
  check(!/^(BUTTON)$/.test(panel.activeTag || ''), 'no drill in hand before the D-pad is used');
  const rects = await g.page.evaluate(() => [...document.querySelectorAll('[data-pad-button]')].map((el) => { const r = el.getBoundingClientRect(); return { i: el.dataset.padButton, g: el.dataset.glyph, w: r.width, h: r.height, x: r.left, y: r.top, vis: r.width > 0 && r.height > 0 && r.right <= innerWidth && r.bottom <= innerHeight }; }));
  check(rects.length === 16, 'sixteen glyph buttons drawn');
  check(rects.every((r) => r.vis && r.w >= 20 && r.h >= 20), 'every glyph is on screen and at least 20 px square: ' + JSON.stringify(rects.filter((r) => !(r.vis && r.w >= 20 && r.h >= 20))));
  // every button lights its own glyph while held and leaves the page open
  for (const c of ORDER) {
    const i = IDX[c];
    const glyph = rects.find((r) => r.i === String(i)).g;
    await g.door.press({ device: 'pad', control: c, action: 'down' });
    await g.door.tick({ steps: 1 });
    const lit = await g.page.evaluate((i) => { const el = document.querySelector(`[data-pad-button="${i}"]`); return { has: !!el, on: el ? el.classList.contains('lit') : false, aria: el ? el.getAttribute('aria-pressed') : null, text: (document.querySelector('[data-pad-status]') || {}).textContent || '', page: !!document.querySelector('[data-door="padcheck"]') }; }, i);
    check(lit.has && lit.on && lit.aria === 'true' && lit.text.includes(glyph) && lit.page, `${c} lights its glyph ${glyph} and keeps the check page open (${lit.text})`);
    await g.door.press({ device: 'pad', control: c, action: 'up' });
    await g.door.tick({ steps: 1 });
    const off = await g.page.evaluate((i) => { const el = document.querySelector(`[data-pad-button="${i}"]`); return { on: el ? el.classList.contains('lit') : null, text: (document.querySelector('[data-pad-status]') || {}).textContent || '' }; }, i);
    check(off.on === false && off.text.includes(glyph), `${c} dims on release and keeps its name in the status (${off.text})`);
  }
  // D-pad up from no focus landed on the fourth drill, D-pad down on Back; one more D-pad down wraps to Pace
  await g.door.press({ device: 'pad', control: 'PadDown', action: 'down' });
  await g.door.press({ device: 'pad', control: 'PadDown', action: 'up' });
  await g.door.tick({ steps: 1 });
  const focused = await g.page.evaluate(() => (document.activeElement && document.activeElement.textContent || '').trim());
  check(/^Pace$/i.test(focused), 'D-pad and the menu leave Pace in hand: ' + focused);
  await g.door.press({ device: 'pad', control: 'PadA', action: 'down' });
  await g.door.press({ device: 'pad', control: 'PadA', action: 'up' });
  await g.door.tick({ steps: 4 });
  let ctl = null;
  for (let n = 0; n < 120; n++) { ctl = await g.door.control(); if (ctl && ctl.movesFrank) break; await g.door.tick({ steps: 1 }); }
  check(!!(ctl && ctl.movesFrank), 'Cross starts Pace from the walking lab page by pad');
  check(g.errors.length === 0, 'no page error' + (g.errors[0] ? ': ' + g.errors[0] : ''));
} catch (e) {
  fails.push('error: ' + (e && e.stack || e));
  console.log('FAIL error: ' + (e && e.stack || e));
} finally {
  await g.close();
}
console.log(fails.length ? `\nPAD CHECK: ${fails.length} failed` : '\nPAD CHECK: all passed');
process.exit(fails.length ? 1 : 0);
