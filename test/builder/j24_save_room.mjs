// J24: a save made inside Mickey's must not strand Sheila.
// The walk driver brings Frank to Mickey's door; E goes in; Escape, Save and quit to the title; a fresh page
// with the stored save; Continue puts him in the office in control; E at the street door takes him out.
// After he is out, Sheila's record must be back in the town's prototype frame exactly as it stood before he
// went in (space and place within 0.05 m), and she must still be in the town frame an hour on, not left in
// the map room mickeys_office. A check, not an oracle.
//   node test/builder/j24_save_room.mjs DIST [--seed N]
// Prints one JSON line a check and a last line { pass }. Exit 0 when every check holds.
import { join } from 'node:path';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, REPO } from '../oracles/A1/lib.mjs';

const args = process.argv.slice(2);
const dist = args[0];
const seed = Number(args.includes('--seed') ? args[args.indexOf('--seed') + 1] : 1990);
const LOGS = mkdtempSync(join(tmpdir(), 'j24-save-room-'));
const WALK = join(REPO, 'test', 'drivers', 'S01', 'walk.mjs');
const STORE = 'ledger.save.v';

const out = [];
const check = (name, pass, detail) => {
  out.push({ name, pass: !!pass, detail });
  console.log(JSON.stringify({ check: name, pass: !!pass, detail }));
};
const press = (g, k) => g.door.press({ device: 'keyboard', control: k, action: 'tap' });
const tick = (g, n) => g.door.tick({ steps: n });
const text = (g) => g.page.evaluate(() => (document.body.innerText || '').replace(/\s+/g, ' '));
const focused = (g) =>
  g.page.evaluate(() => {
    const el = document.activeElement;
    return el && el !== document.body ? (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim() : '';
  });
const snap = (g) => g.page.evaluate(() => window.__mon.snapshot());
const stored = (g) =>
  g.page.evaluate((pre) => {
    const r = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k.startsWith(pre)) r[k] = localStorage.getItem(k);
    }
    return r;
  }, STORE);
async function choose(g, re) {
  for (const key of ['ArrowDown', 'ArrowUp'])
    for (let n = 0; n < 20; n++) {
      if (re.test(await focused(g))) {
        await press(g, 'Enter');
        await tick(g, 1);
        return true;
      }
      await press(g, key);
      await tick(g, 1);
    }
  return false;
}
async function toControl(g, cap = 2400) {
  for (let n = 0; n <= cap; n++) {
    const c = await g.door.control();
    if (c && c.movesFrank) return n;
    await tick(g, 1);
  }
  return null;
}
function initStore(entries) {
  const p = join(mkdtempSync(join(tmpdir(), 'j24-save-room-store-')), 'store.js');
  writeFileSync(p, `try{if(!sessionStorage.getItem('j24.put')){const e=${JSON.stringify(entries)};for(const k in e)localStorage.setItem(k,e[k]);sessionStorage.setItem('j24.put','1');}}catch(e){}`);
  return p;
}
const recOf = (g) =>
  g.page.evaluate(() => {
    const P = window.LEDGER.G.people.sheila;
    if (!P) return null;
    return {
      space: P.space, x: P.x, z: P.z, ang: P.ang, goalKey: P.goalKey, route: P.route, moving: P.moving, state: P.state,
      mapRoom: P.mapRoom === undefined ? null : P.mapRoom, hasMapBack: P.mapBack !== undefined,
    };
  });
const townPart = (r) => r && { space: r.space, x: r.x, z: r.z, ang: r.ang, goalKey: r.goalKey, route: r.route, moving: r.moving, state: r.state };
const r2 = (v) => (typeof v === 'number' ? +v.toFixed(2) : v);
const shOf = (s) => {
  const p = (s && s.people && s.people.sheila) || null;
  return p ? { x: r2(p.x), y: r2(p.y), space: p.space } : null;
};

let g = await openGame(dist, { seed, log: join(LOGS, `walk-${seed}.jsonl`) });
let storedSave = null;
let before = null,
  inside = null;
try {
  const walk = (await import(WALK)).default;
  await walk(g.door, { seed });
  // She is in the town's prototype frame at the door, before Frank goes in.
  before = shOf(await snap(g));
  const beforeRec = await recOf(g);
  await press(g, 'KeyE');
  let inOffice = false;
  for (let n = 0; n < 120 && !inOffice; n++) {
    await tick(g, 2);
    const s = await snap(g);
    inOffice = !!(s.frank && s.frank.space === 'mickeys_office');
  }
  inside = { frank: (await snap(g)).frank && (await snap(g)).frank.space, sheila: shOf(await snap(g)) };
  check('E at Mickey\'s door puts Frank in the office and Sheila stands in the map room', inOffice && inside.sheila && inside.sheila.space === 'mickeys_office', { inOffice, inside });
  const preSave = shOf(await snap(g));

  // Escape, Save and quit to the title, read the stored save, close the page.
  await press(g, 'Escape');
  await tick(g, 30);
  const quit = await choose(g, /save and quit to the title/i);
  let title = false;
  for (let n = 0; n < 120 && !title; n++) {
    await tick(g, 2);
    const t = await text(g);
    title = /\bnew game\b/i.test(t) && /\bcontinue\b/i.test(t);
  }
  const kept = await stored(g);
  storedSave = kept[STORE + 5] ? JSON.parse(kept[STORE + 5]) : null;
  await g.close();
  g = null;

  check('Save and quit to the title reaches the title and writes the save', quit && title && !!storedSave, { quit, title, saved: !!storedSave });
  const savedSh = storedSave && storedSave.people && storedSave.people.sheila;
  check('the stored save holds Sheila in the map room as she stood', savedSh && savedSh.space === 'mickeys_office' && savedSh.mapRoom === 'mickeys_office', { space: savedSh && savedSh.space, mapRoom: savedSh && savedSh.mapRoom, x: savedSh && savedSh.x, z: savedSh && savedSh.z });

  // Fresh page with the stored save; Continue; Frank is in the office, in control.
  g = await openGame(dist, { seed, log: join(LOGS, `cont-${seed}.jsonl`), extra: [initStore(kept)] });
  await tick(g, 30);
  const cont = await choose(g, /^\s*continue\b/i);
  const cSteps = await toControl(g);
  const s0 = await snap(g);
  check('Continue on a fresh page puts Frank in the office in control', cont && cSteps !== null && !!(s0.frank && s0.frank.space === 'mickeys_office'), { cont, cSteps, frank: s0.frank && s0.frank.space });

  // Out by the street door: E answers "Leave Mickey's by the street door" while Frank stands at it.
  await tick(g, 30);
  let scr = await g.door.screen();
  const hasLeave = (s) => (s.prompts || []).some((p) => /leave mickey/i.test(p.text || ''));
  if (!hasLeave(scr)) {
    // a little to the right, away from the counter, so the door is offered rather than Sheila
    await g.door.press({ device: 'keyboard', control: 'KeyD', action: 'down' });
    for (let n = 0; n < 20 && !hasLeave(scr); n++) {
      await tick(g, 4);
      scr = await g.door.screen();
    }
    await g.door.press({ device: 'keyboard', control: 'KeyD', action: 'up' });
    await tick(g, 2);
    scr = await g.door.screen();
  }
  const leavePrompt = hasLeave(scr);
  const promptsText = (scr.prompts || []).map((p) => p.text);
  await press(g, 'KeyE');
  let outSteps = null;
  for (let n = 1; n <= 60; n++) {
    await tick(g, 1);
    const fr = (await snap(g)).frank;
    if (fr && fr.space === 'street') {
      outSteps = n;
      break;
    }
  }
  const after = shOf(await snap(g));
  const afterRec = await recOf(g);
  const near = !!(before && after && after.space === before.space && Math.hypot(after.x - before.x, after.y - before.y) <= 0.05);
  const sameRecord = !!beforeRec && !!afterRec && JSON.stringify(townPart(afterRec)) === JSON.stringify(townPart(beforeRec)) && afterRec.mapRoom === null && !afterRec.hasMapBack;
  check('once Frank is out, Sheila is back in the town\'s prototype frame exactly as before he went in', leavePrompt && outSteps !== null && near && sameRecord, { leavePrompt, promptsText, outSteps, before, after, beforeRec: townPart(beforeRec), afterRec, inside: preSave });

  // An hour on: she stays in the town's frame, not stranded in the map room.
  await tick(g, 7200);
  const hour = shOf(await snap(g));
  const hourRec = await recOf(g);
  const stranded = hr => !!hr && hr.space === 'mickeys_office';
  check('an hour on, Sheila is still in the town\'s frame and not left in the map room', !!hour && !stranded(hour) && hour.space !== 'off' && hourRec.mapRoom === null, { before, after, hour, mapRoom: hourRec.mapRoom, errors: g.errors.slice(0, 3) });
  check('no page error', g.errors.length === 0, g.errors.slice(0, 3));
} catch (e) {
  check('the run did not throw', false, String((e && e.message) || e).slice(0, 200));
} finally {
  if (g) await g.close().catch(() => {});
}
const pass = out.every((c) => c.pass);
console.log(JSON.stringify({ pass }));
process.exit(pass ? 0 : 1);
