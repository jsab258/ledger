// Builds: A6 (6.4 7.8 AX-07 AX-06 D35: the builder's own check of the save and load screens, the rotating
// autosaves, the one press at Quit to the title and the short opening). By keys alone through the door's press;
// the page's storage and focus are read to say what happened. Not an oracle: test/oracles/A6 judges the step.
//   node test/builder/a6_saves_check.mjs DIST [--seed N]
// Prints one JSON line a check and a last line { pass }. Exit 0 when every check holds.
import { join } from 'node:path';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame } from '../oracles/A1/lib.mjs';
import { SAVE_VERSION } from '../../src/save_convert.js';

const args = process.argv.slice(2);
const dist = args[0];
const seed = Number(args.includes('--seed') ? args[args.indexOf('--seed') + 1] : 1990);
const LOGS = mkdtempSync(join(tmpdir(), 'a6-saves-'));
const g = await openGame(dist, { seed, log: join(LOGS, 'saves.jsonl') });
const press = (k) => g.door.press({ device: 'keyboard', control: k, action: 'tap' });
const tick = (n) => g.door.tick({ steps: n });
const focused = () =>
  g.page.evaluate(() => {
    const el = document.activeElement;
    return el && el !== document.body ? (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim() : '';
  });
const pageText = () => g.page.evaluate(() => (document.body.innerText || '').replace(/\s+/g, ' '));
const store = () =>
  g.page.evaluate(() => {
    const r = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k.startsWith('ledger.')) r[k] = localStorage.getItem(k);
    }
    return r;
  });
const facts = () => g.page.evaluate(() => ({ phase: window.LEDGER.G.story.phase, paused: window.LEDGER.G.paused, t: window.LEDGER.G.t, x: window.LEDGER.G.tom.x, z: window.LEDGER.G.tom.z, played: window.LEDGER.G.played }));
async function toControl(cap = 2400) {
  for (let n = 0; n <= cap; n++) {
    const c = await g.door.control();
    if (c && c.movesFrank) return n;
    await tick(1);
  }
  return null;
}
// moves the focus down until the focused item's words match, then presses Enter; false when none matched
async function take(re, key = 'ArrowDown') {
  for (let n = 0; n < 40; n++) {
    if (re.test(await focused())) {
      await press('Enter');
      await tick(1);
      return true;
    }
    await press(key);
    await tick(1);
  }
  return false;
}
const out = [];
const check = (name, pass, detail) => {
  out.push({ name, pass: !!pass, detail });
  console.log(JSON.stringify({ check: name, pass: !!pass, detail }));
};
try {
  // New game, the first in this browser: the shot is ended by Escape as the oracles end it
  await press('Enter');
  await tick(1);
  await press('Escape');
  const c0 = await toControl();
  await tick(600);
  // Save game into slot 1
  await press('Escape');
  await tick(2);
  check('the pause menu opens with Resume in hand', /^resume$/i.test(await focused()), await focused());
  const s1 = await take(/^save game$/i);
  const list1 = await pageText();
  check('Save game lists eight slots, all empty', s1 && (list1.match(/Slot \d/gi) || []).length === 8 && (list1.match(/Empty/gi) || []).length === 8, list1.slice(0, 200));
  const before = await facts();
  await take(/^slot 1\b/i);
  let st = await store();
  let ix = JSON.parse(st['ledger.save.v5.index'] || '{}');
  const slot1 = st['ledger.save.v5.slot.1'] ? JSON.parse(st['ledger.save.v5.slot.1']) : null;
  const m1 = (ix.slot || {})[1];
  check('slot 1 holds a whole save of the current version', slot1 && slot1.v === SAVE_VERSION && Math.abs(slot1.t - before.t) < 1e-9, slot1 && { v: slot1.v, t: slot1.t });
  check('its line has the day and hour, the place and his rung in words', m1 && !!m1.place && !!m1.rung && /Slot 1 Mon 15 Oct, \d\d:\d\d · .+ · the nephew Saved \d+ \w+ \d{4}, \d\d:\d\d/i.test(await pageText()), { place: m1 && m1.place, rung: m1 && m1.rung, text: (await pageText()).slice(0, 160) });
  check('its picture is a small JPEG, or none where nothing is drawn', m1 && (m1.pic === null || (/^data:image\/jpeg/.test(m1.pic) && m1.pic.length < 40000 * 1.4)), m1 && (m1.pic ? m1.pic.length : null));
  check('no spare key is left behind', !('ledger.save.v5.new' in st), Object.keys(st));
  // Replace asks first, with No in hand
  await take(/^slot 1\b/i);
  const ask = await pageText();
  check('replacing a filled slot asks first, No in hand', /Replace this save\?/.test(ask) && /^no$/i.test(await focused()), { focus: await focused() });
  await press('Enter'); // No
  await tick(1);
  st = await store();
  check('No leaves the slot as it was', JSON.parse(st['ledger.save.v5.index']).slot[1].at === m1.at, null);
  // Back to the pause menu, Resume, play on past two autosaves
  await take(/^back$/i);
  check('Back goes one level up, to the pause menu', /^resume$/i.test(await focused()), await focused());
  await press('Enter');
  await tick(2);
  await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
  await tick(180);
  await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
  await tick(9200);
  st = await store();
  ix = JSON.parse(st['ledger.save.v5.index'] || '{}');
  const autos = [1, 2, 3].filter((n) => st['ledger.save.v5.auto.' + n]);
  check('the autosaves rotate through three keys, the newest named', autos.length === 3 && [1, 2, 3].includes(ix.newest) && ix.next === (ix.newest % 3) + 1 && st['ledger.save.v5.auto.' + ix.newest] === st['ledger.save.v5'], { autos, newest: ix.newest, next: ix.next });
  check('the slot is untouched by the autosaves', JSON.parse(st['ledger.save.v5.index']).slot[1].at === m1.at && st['ledger.save.v5.slot.1'] === JSON.stringify(slot1), null);
  // Load game from the pause menu: asks first; Yes puts the slot's week back
  const moved = await facts();
  await press('Escape');
  await tick(2);
  await take(/^load game$/i);
  const loadList = await pageText();
  check('Load game lists the three autosaves and the filled slot', (loadList.match(/Autosave \d/gi) || []).length === 3 && /Newest/i.test(loadList) && /Slot 1 Mon/i.test(loadList), loadList.slice(0, 220));
  await take(/^slot 1\b/i);
  check('loading over play asks first, No in hand', /Load this save\?/.test(await pageText()) && /^no$/i.test(await focused()), await focused());
  await take(/^yes$/i);
  const c1 = await toControl();
  const back = await facts();
  check('the slot loads: Frank stands where the save left him', c1 !== null && Math.hypot(back.x - slot1.tom.x, back.z - slot1.tom.z) < 0.01 && Math.hypot(moved.x - slot1.tom.x, moved.z - slot1.tom.z) > 1, { toControl: c1, moved: +Math.hypot(moved.x - slot1.tom.x, moved.z - slot1.tom.z).toFixed(2) });
  // Quit to the title by Enter: one press is one choice (no new game behind the title, the save not written over)
  await tick(120);
  await press('Escape');
  await tick(2);
  await take(/quit to the title/i);
  await tick(60);
  const atTitle = await facts();
  st = await store();
  const newest = JSON.parse(st['ledger.save.v5']);
  check('Quit to the title leaves the title up and the saved week whole', atTitle.phase === 'title' && newest.t > slot1.t && /continue/i.test(await pageText()) && /load game/i.test(await pageText()), { phase: atTitle.phase, savedT: newest.t });
  // D35: a later New game: the short opening, the slots kept
  await take(/^new game$/i);
  await press('Enter'); // the question on the same button: press again
  await tick(1);
  const c2 = await toControl(2400);
  st = await store();
  check('a later New game opens short and leaves the slot alone', c2 !== null && c2 < 600 && c2 > 60 && JSON.parse(st['ledger.save.v5.index']).slot[1].at === m1.at, { stepsToControl: c2, firstNewGame: c0 });
  // Delete asks first
  await press('Escape');
  await tick(2);
  await take(/^save game$/i);
  await take(/^delete$/i);
  check('deleting asks first, No in hand', /Delete this save\?/.test(await pageText()) && /^no$/i.test(await focused()), await focused());
  await take(/^delete$/i);
  st = await store();
  check('Delete empties the slot', !st['ledger.save.v5.slot.1'] && !(JSON.parse(st['ledger.save.v5.index']).slot || {})[1], Object.keys(st));
  const faults = await g.page.evaluate(() => (window.LEDGER.game.faults || []).length);
  check('no fault and no page error', faults === 0 && g.errors.length === 0, { faults, errors: g.errors.slice(0, 2) });
} catch (e) {
  check('the check ran to its end', false, String(e).slice(0, 300));
} finally {
  await g.close();
}
const pass = out.every((o) => o.pass);
console.log(JSON.stringify({ pass, checks: out.length, failed: out.filter((o) => !o.pass).map((o) => o.name) }));
process.exit(pass ? 0 : 1);
