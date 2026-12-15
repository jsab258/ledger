// C5b builder's probe (not an oracle): the bright spell in the weather record. In play on one seed it sets a short
// spell by window.LEDGER.setWeather and checks: the record reads back whole with no blend; rain and mist hold through
// the spell and the street dries, never under the damp floor; a save taken in the spell and restored after it has
// closed brings the spell back as it stood (law 5: the same save, the same world); the spell closes at brightUntil
// and the grey comes back; a weather record without the spell's fields (every save from before them) steps without
// fault and holds no spell; look().spell names the sun while the spell is lit and is null after.
//   node test/builder/c5b_weather_probe.mjs DIST [seed]      exit 0 when every case holds
import { resolve } from 'node:path';
import { openInPlay } from '../oracles/C5b/c5blib.mjs';
const dist = resolve(process.argv[2] || 'dist'), seed = +(process.argv[3] || 1990);
const g = await openInPlay(dist, seed, 'c5b-weather');
const results = [];
const check = (what, ok, detail) => { results.push({ what, ok: !!ok, detail }); };
const W = () => g.page.evaluate(() => ({ ...window.LEDGER.G.weather, t: window.LEDGER.G.t }));
const look = () => g.page.evaluate(() => { const l = window.LEDGER.look(); return { spell: l.spell, exposure: l.exposure, state: l.state }; });
try {
  const w0 = await W();
  check('play is reached with no spell lit', w0.bright === false && w0.brightUntil === null, w0);
  await g.page.evaluate(() => window.LEDGER.setWeather({ kind: 'dry', rain: 0, mist: 0.03, wet: 0.93, bright: true, brightUntil: window.LEDGER.G.t + 4 }));
  const w1 = await W();
  check('the record is set whole, with no blend', w1.kind === 'dry' && w1.rain === 0 && w1.mist === 0.03 && w1.wet === 0.93 && w1.bright === true && w1.brightUntil > w1.t && w1.brightFrom === w1.t, w1);
  await g.door.tick({ steps: 60 });
  const w2 = await W(), l2 = await look();
  check('rain and mist hold through the spell and the street dries', w2.bright === true && w2.rain === 0 && w2.mist === 0.03 && w2.wet < 0.93 && w2.wet > 0.9, w2);
  check('look().spell names the held sun', l2.spell && l2.spell.elevation > 0 && l2.spell.bearing > 180 && l2.spell.bearing < 270 && l2.state === 'day', l2);
  const saved = await g.door.save({ name: 'c5b-spell' });
  await g.door.tick({ steps: 520 }); // four game minutes are 480 steps
  const w3 = await W(), l3 = await look();
  check('the spell closes at brightUntil and the grey comes back', w3.bright === false && w3.brightUntil === null && w3.brightFrom === null && l3.spell === null, w3);
  const back = await g.door.restore({ name: 'c5b-spell' });
  await g.door.tick({ steps: 1 });
  const w4 = await W();
  check('a save taken in the spell brings it back as it stood', saved && saved.ok !== false && back && back.ok !== false && w4.bright === true && Math.abs(w4.brightUntil - w2.brightUntil) < 1e-9 && Math.abs(w4.brightFrom - w2.brightFrom) < 1e-9 && Math.abs(w4.wet - w2.wet) < 0.001, { saved, back, w4 });
  await g.page.evaluate(() => { const w = window.LEDGER.G.weather; delete w.bright; delete w.brightUntil; delete w.brightFrom; });
  await g.door.tick({ steps: 30 });
  const w5 = await W(), l5 = await look();
  const faults = await g.page.evaluate(() => (window.FAULTS || []).slice(0, 3));
  check('a record without the fields (an older save) holds no spell and steps without fault', w5.bright === undefined && l5.spell === null && faults.length === 0, { w5, faults });
} finally { await g.close(); }
for (const r of results) console.log(r.ok ? 'ok  ' : 'FAIL', r.what, r.ok ? '' : JSON.stringify(r.detail).slice(0, 500));
process.exit(results.every((r) => r.ok) ? 0 : 1);
