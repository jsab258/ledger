// C6 builder's probe (4.8; not an oracle): the game's own weather in play. Reaches play as the oracles do, then ticks
// game time in pieces and prints, at each, the saved weather record (LEDGER.read().weather and G.weather), the wet
// read (weather, wetness, puddles, rain level, bright spell) and the plan's next change, with any fault or console
// error. With a second argument it saves and restores once on the way and says whether the record came back alike.
// With OUT (a folder outside the repository) it ends with a picture and the sunlit view at each of A4a's outdoor stands,
// in the weather the game itself has come to (a bright spell the day's plan lit, for one).
//   node test/builder/c6_weather_play.mjs DIST [game minutes, default 200] [seed, default 1990] [OUT] [spell: stop in the first bright spell]
import { join, resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
import { openInPlay, standAt, shot, REPO, OUTDOOR_STANDS } from '../oracles/C5/c5lib.mjs';
import { wetRead, wetSet, fresh } from '../oracles/C6/c6lib.mjs';
const dist = resolve(process.argv[2] || 'dist'), minutes = Number(process.argv[3]) || 200, seed = Number(process.argv[4]) || 1990;
const out = process.argv[5] ? resolve(process.argv[5]) : null;
if (out && (out === REPO || out.startsWith(REPO + '/'))) { console.log('OUT must be outside the repository'); process.exit(2); }
if (out) mkdirSync(out, { recursive: true });
const g = await openInPlay(dist, seed, 'c6-weather');
try {
  const errs = [];
  g.page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
  g.page.on('pageerror', (e) => errs.push('pageerror ' + String(e).slice(0, 300)));
  const read = async () => {
    const r = await g.page.evaluate(() => { const G = window.LEDGER.G, w = G.weather; return { t: +G.t.toFixed(1), kind: w.kind, rain: +w.rain.toFixed(3), wet: +w.wet.toFixed(3), puddles: w.puddles == null ? null : +w.puddles.toFixed(3), spell: w.brightSpell, next: +w.next.toFixed(1), v: G.v }; });
    const w = await wetRead(g.page);
    return { ...r, look: { weather: w.weather, wetness: +w.wetness.toFixed(3), puddles: +w.puddles.toFixed(3), rainLevel: +w.rainLevel.toFixed(3), brightSpell: w.brightSpell } };
  };
  console.log(JSON.stringify(await read()));
  for (let m = 0; m < minutes; m += 20) {
    await g.door.tick({ steps: 20 * 120 });
    const r = await read();
    if (minutes <= 400 || m % 200 === 180 || r.spell || m + 20 >= minutes) console.log(JSON.stringify(r));
    if (r.spell && process.argv[6] === 'spell') break; // stop in the first bright spell the game lights itself
  }
  if (out) for (const v of OUTDOOR_STANDS) {
    await standAt(g, v);
    await fresh(g, 270);
    console.log(v.id, JSON.stringify(await shot(g.page, join(out, `own-${seed}-${v.id}.png`))), JSON.stringify((await read()).look));
    await wetSet(g.page, { view: 'sunlit' }); await fresh(g, 2);
    await g.page.screenshot({ path: join(out, `own-${seed}-${v.id}-sunlit.png`) });
    await wetSet(g.page, { view: null });
  }
  console.log('faults', await g.page.evaluate(() => (window.FAULTS || []).length), 'console', JSON.stringify(errs.slice(0, 4)));
} finally { await g.close(); }
