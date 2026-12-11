// B1 rehearsal check: the Labs menu, the three walking drills, Reset, the same first 10 s twice, the tight room's
// door heard by mix(), and a note surviving a reload. Builder's own check under lane/, never a deciding run; the
// verifier writes the oracles when it opens B1.
//   node lane/checks/lab_check.mjs DIST [SEED]
import { openGame, SEEDS } from '../../test/oracles/A1/lib.mjs';

const dist = process.argv[2];
if (!dist) throw new Error('usage: node lane/checks/lab_check.mjs DIST [SEED]');
const seed = Number(process.argv[3] || SEEDS[0]);
const g = await openGame(dist, { seed, log: '/tmp/lab-check.jsonl' });
const page = g.page;
let failures = 0;
const ok = (cond, what, extra) => {
  console.log((cond ? 'PASS ' : 'FAIL ') + what + (extra === undefined ? '' : ' ' + JSON.stringify(extra)));
  if (!cond) failures++;
};
const read = () => page.evaluate(() => window.LEDGER.read());
const active = () =>
  page.evaluate(() => {
    const e = document.activeElement;
    if (!e || e === document.body || !e.closest('#tmenu, #book')) return '';
    return (e.innerText || '').trim();
  });

async function openLabsByKeys() {
  // from the title, ArrowDown until the Labs button is in hand, then Enter (one press is one choice)
  for (let i = 0; i < 20; i++) {
    if (/labs/i.test(await active())) break;
    await g.door.press({ device: 'keyboard', control: 'ArrowDown', action: 'tap' });
  }
  ok(/labs/i.test(await active()), 'the title reaches Labs by the arrows');
  await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
  const menu = await page.evaluate(() => document.getElementById('book').innerText);
  const sm = await g.door.screen();
  ok((sm.panels || []).some((p) => /^labs$/i.test(p.title || '')), 'the Labs menu is legible to screen()', (sm.panels || []).map((p) => p.title));
  ok(/WALKING AND CAMERA/i.test(menu) && /PACE/i.test(menu) && /TURNS/i.test(menu) && /TIGHT ROOMS/i.test(menu), 'the Labs menu lists the walking lab and its three drills');
  ok(['the driving yard', 'the fight ring', 'the stealth yard', 'the gun range'].every((n) => menu.toLowerCase().includes(n)), 'the menu lists the other four labs');
}

async function pickDrill(name) {
  // the panel's buttons, reached by the arrows; the marked default focus is Back
  for (let i = 0; i < 12; i++) {
    if ((await active()).toLowerCase().includes(name.toLowerCase())) break;
    await g.door.press({ device: 'keyboard', control: 'ArrowDown', action: 'tap' });
  }
  ok((await active()).toLowerCase().includes(name.toLowerCase()), 'the panel reaches ' + name + ' by keys');
  await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
  await g.door.tick({ steps: 2 });
}

async function stateNow() {
  return page.evaluate(() => {
    const s = window.LEDGER.read();
    return {
      phase: s.phase,
      x: s.tom.xMetres,
      z: s.tom.zMetres,
      ang: s.tom.facingRadians,
      speed: s.tom.speedMetresPerSecond,
      clock: s.clock,
      weather: s.weather.kind,
      wet: s.weather.streetWetZeroToOne,
      room: window.LEDGER.G.tom.space,
    };
  });
}

async function runTenSeconds() {
  // a fixed input script: W held 20 steps, released 20; A held 10, released 10, for 10 real seconds
  const out = [];
  for (let i = 0; i < 10; i++) {
    await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
    await g.door.tick({ steps: 20 });
    out.push(await stateNow());
    await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
    await g.door.press({ device: 'keyboard', control: 'KeyA', action: 'down' });
    await g.door.tick({ steps: 20 });
    out.push(await stateNow());
    await g.door.press({ device: 'keyboard', control: 'KeyA', action: 'up' });
    await g.door.tick({ steps: 20 });
  }
  return out;
}

try {
  await openLabsByKeys();

  // ---- Pace: start, walk, Reset, the same first 10 s twice
  await pickDrill('Pace');
  let s = await stateNow();
  ok(s.phase === 'lab', 'Pace starts in a lab, not the story', s.phase);
  ok(Math.abs(s.x - 48) < 0.11 && Math.abs(s.z - 5.2) < 0.11, 'Pace starts at its fixed place', { x: s.x, z: s.z });
  ok(s.clock === '10.00am' && s.weather === 'dry_overcast' && s.wet === 0.4, 'the drill fixes its hour and weather', { clock: s.clock, weather: s.weather, wet: s.wet });
  let control = await g.door.control();
  ok(control.movesFrank === true, 'the drill gives Frank his feet', control);
  const sd = await g.door.screen();
  ok((sd.prompts || []).some((p) => p.control === 'LAB' && /pace/i.test(p.text || '')), 'the drill is legible to screen()', (sd.prompts || []).map((p) => p.control + ' ' + p.text.slice(0, 40)));
  const first = await runTenSeconds();
  const moved = Math.hypot(first[first.length - 1].x - s.x, first[first.length - 1].z - s.z);
  ok(moved > 2, 'holding W and A walks him', { movedMetres: +moved.toFixed(2) });
  await g.door.press({ device: 'keyboard', control: 'KeyR', action: 'tap' });
  await g.door.tick({ steps: 2 });
  const afterReset = await stateNow();
  ok(Math.abs(afterReset.x - s.x) < 0.11 && Math.abs(afterReset.z - s.z) < 0.11 && afterReset.clock === s.clock, 'Reset puts him back at the drill start', {
    before: { x: s.x, z: s.z },
    after: { x: afterReset.x, z: afterReset.z },
  });
  const second = await runTenSeconds();
  ok(JSON.stringify(first) === JSON.stringify(second), 'one seed and one input give the same first 10 s twice');

  // ---- the footstep sound, by name, in the harness's mix()
  await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
  await g.door.tick({ steps: 60 });
  await page.waitForTimeout(150);
  const mix = await g.door.mix();
  await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
  ok((mix.sounds || []).some((x) => /^step\./.test(x.name)), 'footsteps are heard by mix(), named by surface and gait', (mix.sounds || []).map((x) => x.name).filter((n) => /^step\./.test(n)).slice(0, 4));

  // ---- leaves back to the Labs menu
  await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
  await page.waitForTimeout(100);
  const back = await page.evaluate(() => document.getElementById('book').innerText);
  ok(/LABS/i.test(back) && /PACE/i.test(back), 'Escape leaves the drill for the Labs menu');

  // ---- Turns
  await pickDrill('Turns');
  s = await stateNow();
  ok(s.phase === 'lab' && Math.abs(s.x - 48) < 0.11, 'Turns starts at its fixed place', { x: s.x, z: s.z });

  // ---- Tight rooms: the door speaks, and the camera stays out of the wall
  await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
  await page.waitForTimeout(100);
  await pickDrill('Tight rooms');
  s = await stateNow();
  ok(s.room === 'mickeys_office', 'Tight rooms starts in the map room', s.room);
  await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
  await g.door.tick({ steps: 10 });
  await page.waitForTimeout(150);
  const m2 = await g.door.mix();
  const gmix = await page.evaluate(() => window.LEDGER.mix.slice(-4));
  ok((m2.sounds || []).some((x) => /^door\./.test(x.name)), 'the door is heard by mix()', { mix: (m2.sounds || []).map((x) => x.name).slice(-4), asked: gmix });
  // the camera through a walk in the room: never inside the room's walls
  const roomCam = [];
  await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' }); // back in by the same key
  await g.door.tick({ steps: 4 });
  for (let i = 0; i < 8; i++) {
    await g.door.press({ device: 'keyboard', control: i % 2 ? 'KeyD' : 'KeyW', action: 'down' });
    await g.door.tick({ steps: 20 });
    await g.door.press({ device: 'keyboard', control: i % 2 ? 'KeyD' : 'KeyW', action: 'up' });
    roomCam.push(await page.evaluate(() => window.__ledgerReads.camera()));
  }
  const inside = roomCam.filter((c) => c && c.ok && c.x > 125.225 && c.x < 130.225 && c.y > 7.6 && c.y < 13.4);
  ok(inside.length === roomCam.filter((c) => c && c.ok).length, 'the room camera never settles in a wall', roomCam.map((c) => (c && c.ok ? [c.x, c.y] : null)));

  // ---- notes: kept with the drill, survive a reload
  await g.door.press({ device: 'keyboard', control: 'KeyN', action: 'tap' });
  await page.waitForTimeout(80);
  const notePanel = await page.evaluate(() => document.getElementById('book').innerText);
  ok(/feel rows/i.test(notePanel) && /design value/i.test(notePanel), 'the notes page lists the feel rows and their sources');
  await page.fill('#labnote', 'the tight room camera stays out of the wall; the door is loud');
  await page.click('[data-act="labnotesave"]');
  await page.waitForTimeout(80);
  const saved = await page.evaluate(() => localStorage.getItem('ledger.lab.notes.v1'));
  ok(!!saved && /tight room camera/.test(saved), 'the note is kept in browser storage');
  const build = await page.evaluate(() => localStorage.getItem('ledger.lab.notes.v1'));
  await page.reload();
  await page.waitForFunction('window.LEDGER && window.LEDGER.door', null, { timeout: 60000 });
  const kept = await page.evaluate(() => localStorage.getItem('ledger.lab.notes.v1'));
  ok(kept === build && /tight room camera/.test(kept || ''), 'the note survives a reload');


  // ---- the same menu and drill by the stubbed pad
  await page.evaluate(() => { localStorage.removeItem('ledger.started'); });
  await page.reload();
  await page.waitForFunction('window.LEDGER && window.LEDGER.door', null, { timeout: 60000 });
  const padFocus = () =>
    page.evaluate(() => {
      const e = document.activeElement;
      if (!e || e === document.body || !e.closest('#tmenu, #book')) return '';
      return (e.innerText || '').trim();
    });
  for (let i = 0; i < 16; i++) {
    if (/labs/i.test(await padFocus())) break;
    await g.door.press({ device: 'pad', control: 'PadDown', action: 'tap' });
    await page.waitForTimeout(30);
  }
  ok(/labs/i.test(await padFocus()), 'the pad reaches Labs on the title');
  await g.door.press({ device: 'pad', control: 'PadA', action: 'tap' });
  await page.waitForTimeout(80);
  ok(/walking and camera/i.test(await page.evaluate(() => document.getElementById('book').innerText)), 'the pad opens the Labs menu');
  for (let i = 0; i < 10; i++) {
    if (/pace/i.test(await padFocus())) break;
    await g.door.press({ device: 'pad', control: 'PadDown', action: 'tap' });
    await page.waitForTimeout(30);
  }
  await g.door.press({ device: 'pad', control: 'PadA', action: 'tap' });
  await g.door.tick({ steps: 2 });
  const ps = await stateNow();
  ok(ps.phase === 'lab' && Math.abs(ps.x - 48) < 0.11, 'the pad starts a drill', { phase: ps.phase, x: ps.x });
  const px0 = (await stateNow()).x;
  await g.door.press({ device: 'pad', control: 'PadStickL', action: 'down', stick: { x: 0, y: -1 } });
  await g.door.tick({ steps: 60 });
  await g.door.press({ device: 'pad', control: 'PadStickL', action: 'up', stick: { x: 0, y: 0 } });
  const px1 = (await stateNow()).x;
  ok(Math.abs(px1 - px0) > 0.5, 'the left stick walks Frank', { from: px0, to: px1 });
  await g.door.press({ device: 'pad', control: 'PadY', action: 'tap' });
  await g.door.tick({ steps: 2 });
  const px2 = (await stateNow()).x;
  ok(Math.abs(px2 - 48) < 0.11, 'Y resets the drill on the pad', { x: px2 });
  await g.door.press({ device: 'pad', control: 'PadB', action: 'tap' });
  await page.waitForTimeout(80);
  ok(/notes: pace/i.test(await page.evaluate(() => document.getElementById('book').innerText)), 'B opens the notes on the pad');

  ok(g.errors.length === 0, 'no page errors', g.errors);
} catch (e) {
  failures++;
  console.log('CHECK ERROR ' + String((e && e.message) || e));
  console.log('PAGE ERRORS ' + JSON.stringify(g.errors));
}
console.log(failures ? 'CHECK: ' + failures + ' failed' : 'CHECK: all passed');
await g.close();
process.exit(failures ? 1 : 0);
