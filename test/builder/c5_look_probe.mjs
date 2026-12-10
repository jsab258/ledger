// C5 builder's probe (5.12.2, 5.4.1; not an oracle): pictures and look reads of the grey day, for the builder's own
// eye. It reaches play as the oracles do (New game, the ferry shot ended, control), stands at A4a's stands, and at
// each writes the picture with eye adaptation on and at the pin alone, with the look's state. With --office it walks
// the frozen S01 walk to Mickey's door, goes in by the use key, and writes the adaptation value every 30 steps for
// 600 steps and the office's picture. Pictures go to OUT, a folder outside the repository; nothing is committed.
// With --night the wait key is held until dusk and then night, with the game camera's picture at each, before the stands.
// With --filter N (1 to 3) the colour-blind filter's Nth choice is put into the settings straight through the page
// (a builder's look at the picture only; the player sets it on the Settings page).
//   node test/builder/c5_look_probe.mjs DIST OUT [--seed N] [--office] [--filter N] [--night]
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { openInPlay, openGame, standAt, PLACES, lookRead, lookSet, shot, WALK, REPO } from '../oracles/C5/c5lib.mjs';

const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = resolve(args[0] || ''),
  out = resolve(args[1] || '');
if (!args[0] || !args[1] || out === REPO || out.startsWith(REPO + '/')) {
  console.log('usage: node test/builder/c5_look_probe.mjs DIST OUT [--seed N] [--office]   (OUT outside the repository)');
  process.exit(2);
}
mkdirSync(out, { recursive: true });
const seed = Number(argOf('--seed') || 1990);
const brief = (st) => ({ state: st.state, indoor: st.indoor, adaptation: +st.adaptation.toFixed(4), target: +st.adaptationTarget.toFixed(4), pin: st.pin, exposure: +st.exposure.toFixed(4), scene: st.measuredSceneLuminance && +st.measuredSceneLuminance.toFixed(4), weather: st.weather.id });
const rows = [];
if (!args.includes('--office')) {
  const g = await openInPlay(dist, seed, 'c5-probe');
  try {
    if (args.includes('--night')) {
      // the wait key held (Z, standing still) until the look's state is dusk, a picture, then until night
      await g.door.press({ device: 'keyboard', control: 'KeyZ', action: 'down' });
      for (const want of ['dusk', 'night']) {
        let st = await lookRead(g.page), n = 0;
        while (st.state !== want && n < 400) { await g.door.tick({ steps: 600 }); st = await lookRead(g.page); n++; }
        rows.push({ waited: want, batches: n, look: brief(st), elev: +st.sunElevationDeg.toFixed(2), gain: +st.sceneGain.toFixed(3), grade: st.grade });
        if (want === 'night') await g.door.press({ device: 'keyboard', control: 'KeyZ', action: 'up' });
        await g.door.tick({ steps: 120 });
        rows.push({ at: want, pic: await shot(g.page, join(out, `${want}-own-camera.png`)) });
      }
    }
    if (argOf('--filter')) rows.push({ filter: await g.page.evaluate((n) => { const sel = window.LEDGER.G.settings; sel.colourFilter = ['off', 'red-green (red weak)', 'red-green (green weak)', 'blue-yellow'][n]; return sel.colourFilter; }, Number(argOf('--filter'))) });
    for (const s of PLACES.stands) {
      await standAt(g, s);
      await g.door.tick({ steps: 90 });
      const st = await lookRead(g.page);
      const on = await shot(g.page, join(out, `${s.id}-on.png`));
      await lookSet(g.page, { adaptation: false });
      await g.door.tick({ steps: 1 });
      const pin = await shot(g.page, join(out, `${s.id}-pin.png`));
      await lookSet(g.page, { adaptation: true });
      rows.push({ stand: s.id, look: brief(st), on, pin });
    }
    await g.page.evaluate(() => window.__ledgerReads.view(null));
    await g.door.tick({ steps: 60 });
    rows.push({ stand: 'own camera', look: brief(await lookRead(g.page)), on: await shot(g.page, join(out, 'own-camera.png')) });
  } finally {
    await g.close();
  }
} else {
  const walk = (await import(WALK)).default;
  const g = await openGame(dist, { seed, log: join(out, `office-${seed}.jsonl`) });
  try {
    await walk(g.door, { seed });
    rows.push({ at: 'the door', look: brief(await lookRead(g.page)), pic: await shot(g.page, join(out, 'door.png')) });
    await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
    let flip = -1;
    for (let n = 0; n < 240 && flip < 0; n++) {
      await g.door.tick({ steps: 1 });
      if ((await lookRead(g.page)).indoor) flip = n;
    }
    rows.push({ at: 'flip', tick: flip, look: brief(await lookRead(g.page)) });
    for (let n = 1; n <= 90; n++) {
      await g.door.tick({ steps: 1 });
      const st = await lookRead(g.page);
      if (n % 6 === 0) rows.push({ after: n, adaptation: +st.adaptation.toFixed(4), target: +st.adaptationTarget.toFixed(4), scene: +st.measuredSceneLuminance.toFixed(4) });
    }
    for (let n = 120; n <= 600; n += 30) {
      await g.door.tick({ steps: 30 });
      const st = await lookRead(g.page);
      rows.push({ after: n, adaptation: +st.adaptation.toFixed(4), target: +st.adaptationTarget.toFixed(4), scene: +st.measuredSceneLuminance.toFixed(4) });
    }
    rows.push({ at: 'office', look: brief(await lookRead(g.page)), pic: await shot(g.page, join(out, 'office.png')) });
  } finally {
    await g.close();
  }
}
writeFileSync(join(out, args.includes('--office') ? 'office.json' : 'stands.json'), JSON.stringify(rows, null, 1));
for (const r of rows) console.log(JSON.stringify(r));
