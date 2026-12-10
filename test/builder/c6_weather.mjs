// C6 builder's test (4.8, 2.1.4; data/light-weather.json weather): the weather by the data, under Node.
//   node test/builder/c6_weather.mjs        exit 0 when every case holds
// Cases: the save's version 6 and its converter from 5 (and from 4 through both), every pinned save converting; the
// day's plan a pure function of the seed and the day (the same twice, the same after a new launch on that seed,
// another under another seed); over many days the day types near the period's weights and each type's hours near
// the data's shares; every bright spell by day, under a dry sky, inside the data's lengths, never two at once and
// at most two a day, opening both ways at about the data's chances; Monday's opening; the record stepped at the
// data's rates (the road wetting in rain and drizzle, drying by the hour's rate and twice as fast in a spell, never
// under the damp floor; puddles filling, capped in drizzle, draining, gone under their floor); a held weather.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { install } from '../../harness/clock.mjs';
import { SAVE_VERSION, CONVERTS_FROM, convertSave } from '../../src/save_convert.js';
import { CLOCK_OPTIONS, START_GAME_MINUTE } from '../../src/game/time.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const LW = JSON.parse(readFileSync(join(HERE, '..', '..', 'data', 'light-weather.json'), 'utf8')), WX = LW.weather;
const results = [];
const check = (what, ok, detail) => results.push({ what, ok: !!ok, detail });
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const near = (a, b, tol) => Math.abs(a - b) <= tol;
const minOf = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };

// 1. the save
{
  const v5 = () => ({ v: 5, t: 1052.5, weather: { kind: 'drizzle', rain: 0.4, mist: 0.1, wet: 0.6, next: 1300 }, tom: { x: 1 }, story: { phase: 'play' }, people: null, clock: { seed: 1990, tick: 5, draws: {} }, traffic: null });
  const after = convertSave(JSON.parse(JSON.stringify(v5())));
  check('the save is version 6 and there is a converter from 5', SAVE_VERSION === 6 && CONVERTS_FROM.includes(5), [SAVE_VERSION, CONVERTS_FROM]);
  check('a version 5 save becomes version 6 with its puddles left for the first step and no spell lit', after && after.v === 6 && after.weather.puddles === null && after.weather.brightSpell === false, after && after.weather);
  const strip = (o) => { const c = JSON.parse(JSON.stringify(o)); delete c.v; delete c.weather.puddles; delete c.weather.brightSpell; return c; };
  check('the conversion changes nothing else in the save', after && same(strip(after), strip(v5())), null);
  const v4 = convertSave({ v: 4, t: 1052.5, weather: { kind: 'heavy', rain: 1, mist: 0.2, wet: 0.9, next: 1300 }, tom: {}, story: {} });
  check('a version 4 save comes through both converters', v4 && v4.v === 6 && v4.weather.puddles === null && v4.people === null, v4 && [v4.v, v4.weather]);
  const now = Object.assign(v5(), { v: 6, weather: { kind: 'rain', rain: 0.6, mist: 0.3, wet: 1, next: 2000, puddles: 0.7, brightSpell: false } });
  check('a version 6 save passes through untouched', same(convertSave(JSON.parse(JSON.stringify(now))), now), null);
  check('a version 5 save with no weather record is still brought forward', (convertSave({ v: 5, t: 1 }) || {}).v === 6, null);
  const found = [];
  const walk = (d) => { if (!existsSync(d)) return; for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (/\.json$/.test(f)) found.push(p); } };
  walk(join(HERE, '..', 'fixtures')); walk(join(HERE, '..', '..', 'harness', 'fixtures'));
  let saves = 0; const bad = [];
  for (const p of found) {
    let o = null;
    try { o = JSON.parse(readFileSync(p, 'utf8')); } catch { continue; }
    const week = o && typeof o.week === 'string' ? JSON.parse(o.week) : o;
    if (!week || !Number.isInteger(week.v) || !week.story || !week.tom) continue;
    saves++;
    const c = convertSave(week);
    if (!c || c.v !== SAVE_VERSION || (c.weather && !('puddles' in c.weather))) bad.push(p);
  }
  check('every pinned save converts to version ' + SAVE_VERSION + ' (' + saves + ' pinned so far)', bad.length === 0, bad);
}

// 2. the day's plan by the seed
install(globalThis, 1990, CLOCK_OPTIONS);
const { dayPlan, weatherAt, weatherStep, OPENING_UNTIL, profileOfKind } = await import('../../src/game/weather.js');
const plans = (n) => Array.from({ length: n }, (_, d) => JSON.parse(JSON.stringify(dayPlan(d))));
{
  const a = plans(14);
  check('the same seed and day give the same plan', same(a, plans(14)), null);
  install(globalThis, 20261207, CLOCK_OPTIONS);
  const other = plans(14);
  check('another seed gives another fortnight', !same(a, other), null);
  install(globalThis, 1990, CLOCK_OPTIONS);
  check('a new launch on the first seed gives its fortnight again (a reload never rerolls)', same(a, plans(14)), null);
  check('tomorrow read today is the day that then plays (forecasts always right)', same(JSON.parse(JSON.stringify(dayPlan(3))), a[3]) && weatherAt(3 * 1440 + 720).profile === a[3].spells.find((s) => 3 * 1440 + 720 < s.to).profile, null);
}
// 3. the shares and the bright spells over many days, by period (the first period's weights, days 0 to 16)
{
  const types = {}, hours = {}, count = { after_rain: 0, dry_day: 0 }; let days = 0, dryDays = 0, changes = 0, faults = [];
  for (const seed of Array.from({ length: 120 }, (_, i) => 1000 + i * 7919)) {
    install(globalThis, seed, CLOCK_OPTIONS);
    for (let d = 0; d <= 16; d++) {
      const p = dayPlan(d), sun = LW.days[d], rise = d * 1440 + minOf(sun.sunrise), set = d * 1440 + minOf(sun.sunset);
      days++; types[p.type] = (types[p.type] || 0) + 1; if (p.type === 'dry_day') dryDays++;
      hours[p.type] = hours[p.type] || {};
      for (const s of p.spells) hours[p.type][s.profile] = (hours[p.type][s.profile] || 0) + (s.to - s.from);
      if (p.spells[0].from !== d * 1440 + 300 || p.spells[p.spells.length - 1].to !== (d + 1) * 1440 + 300) faults.push(`day ${d}: the spells do not fill the day`);
      for (let i = 1; i < p.spells.length; i++) { if (p.spells[i].from !== p.spells[i - 1].to || p.spells[i].profile === p.spells[i - 1].profile) faults.push(`day ${d}: spells not end to end or not a change`); if (p.spells[i].profile === 'dry_overcast' && p.spells[i].from >= rise && p.spells[i].from < set) changes++; }
      if (p.bright.length > WX.bright_spell.max_per_game_day) faults.push(`day ${d}: ${p.bright.length} bright spells`);
      p.bright.forEach((b, i) => {
        count[b.how]++;
        const sky = p.spells.find((s) => b.from >= s.from && b.from < s.to);
        if (b.from < rise || b.to > set) faults.push(`day ${d}: a spell outside the day`);
        if (!sky || sky.profile !== 'dry_overcast' || b.to > sky.to) faults.push(`day ${d}: a spell not under a dry sky`);
        if (b.to - b.from > WX.bright_spell.length_game_minutes[1] || b.to <= b.from) faults.push(`day ${d}: a spell's length ${b.to - b.from}`);
        if (i && b.from < p.bright[i - 1].to) faults.push(`day ${d}: two spells at once`);
        if (b.how === 'dry_day' && p.type !== 'dry_day') faults.push(`day ${d}: a sunny interval on a ${p.type}`);
      });
    }
  }
  const wts = WX.weights_by_period[0].day_type_weights, shares = WX.day_types.hour_shares_within_day;
  check('day types near the period\'s weights over ' + days + ' days', Object.keys(wts).every((k) => near((types[k] || 0) / days, wts[k], 0.04)), Object.fromEntries(Object.keys(wts).map((k) => [k, +((types[k] || 0) / days).toFixed(3)])));
  const got = {};
  for (const t of Object.keys(shares)) { const tot = Object.values(hours[t]).reduce((a, b) => a + b, 0); got[t] = Object.fromEntries(Object.keys(shares[t]).map((k) => [k, +((hours[t][k] || 0) / tot).toFixed(3)])); }
  check('each day type\'s hours near the data\'s shares (within 0.04)', Object.keys(shares).every((t) => Object.keys(shares[t]).every((k) => near(got[t][k], shares[t][k], 0.04))), got);
  check('no rain on a dry or drizzle day', !(hours.dry_day.rain || hours.drizzle_day.rain), null);
  check('every bright spell by day, under a dry sky, within its length, one at a time, at most two a day', faults.length === 0, faults.slice(0, 5));
  check('bright spells open both ways', count.after_rain > 0 && count.dry_day > 0, count);
  check('after rain about half the changes to dry by day open one (a spell needs room before sunset, and the day\'s two)', count.after_rain / changes > 0.35 && count.after_rain / changes <= 0.55, [count.after_rain, changes]);
  check('a sunny interval on about 0.4 of dry days, less those whose drawn minute is under drizzle or another spell', count.dry_day / dryDays > 0.25 && count.dry_day / dryDays <= 0.44, [count.dry_day, dryDays]);
  console.log('log: ' + JSON.stringify({ days, types, hours: got, bright: count, changesToDryByDay: changes, dryDays, brightPerWeek: +(((count.after_rain + count.dry_day) / days) * 7).toFixed(2) }));
}
// 4. the opening and the step
install(globalThis, 1990, CLOCK_OPTIONS);
{
  const o = weatherAt(START_GAME_MINUTE + 10);
  check('Monday opens in the data\'s opening weather until its first change', o.profile === WX.spells.opening_weather && !o.brightSpell && o.until === OPENING_UNTIL && OPENING_UNTIL === START_GAME_MINUTE + WX.spells.first_change_after_game_minutes, o);
  const R = WX.wet_road, rec = (kind, wet, puddles, extra = {}) => ({ kind, rain: 0, mist: 0, wet, puddles, brightSpell: false, next: 1e9, ...extra });
  // held (next beyond the calendar): the kind stands, so each rate can be read alone
  const run = (w, minutes, t0 = 10 * 60) => { for (let i = 0; i < minutes * 4; i++) weatherStep(w, t0 + i / 4, 0.25); return w; };
  let w = run(rec('rain', 0.4, 0), 6);
  check('rain wets the road 0.1 a game minute, to the top', near(w.wet, 1, 1e-6) && near(run(rec('rain', 0.4, 0), 3).wet, 0.7, 1e-6), w.wet);
  check('rain fills puddles 0.025 a game minute', near(run(rec('rain', 1, 0), 20).puddles, 0.5, 1e-6) && near(run(rec('rain', 1, 0.9), 20).puddles, 1, 1e-9), null);
  w = run(rec('drizzle', 0.4, 0), 30);
  check('drizzle wets the road 0.05 a game minute to 0.8 and fills puddles 0.01 a minute', near(w.wet, 0.8, 1e-6) && near(w.puddles, 0.3, 1e-6) && near(run(rec('drizzle', 0.4, 0), 4).wet, 0.6, 1e-6), [w.wet, w.puddles]);
  check('drizzle neither dries a wetter road nor fills past its cap', near(run(rec('drizzle', 1, 0.2), 60).puddles, R.puddles.drizzle_cap, 1e-9) && run(rec('drizzle', 1, 0.9), 60).wet === 1 && run(rec('drizzle', 1, 0.9), 60).puddles === 0.9, null);
  check('a dry sky dries the road by the hour\'s rate: 0.2 by day, 0.3 at a traffic peak, 0.075 at night', near(run(rec('dry', 1, 0), 60, 10 * 60).wet, 0.8, 1e-6) && near(run(rec('dry', 1, 0), 60, 12 * 60).wet, 0.7, 1e-6) && near(run(rec('dry', 1, 0), 60, 22 * 60).wet, 0.925, 1e-6), [run(rec('dry', 1, 0), 60, 10 * 60).wet, run(rec('dry', 1, 0), 60, 12 * 60).wet, run(rec('dry', 1, 0), 60, 22 * 60).wet]);
  check('twice as fast in a bright spell, and never under the damp floor', near(run(rec('dry', 1, 0, { brightSpell: true }), 60, 10 * 60).wet, 0.6, 1e-6) && near(run(rec('dry', 0.45, 0), 120, 10 * 60).wet, R.damp_floor, 1e-9), null);
  check('puddles drain 0.005 a game hour and are gone under 0.05', near(run(rec('dry', 1, 1), 120).puddles, 0.99, 1e-6) && run(rec('dry', 1, 0.052), 60).puddles === 0, null);
  w = run(rec('rain', 1, null, { rain: 0 }), 25);
  check('a record without puddles takes the data\'s row for its weather, and the rain settles toward the profile', w.puddles === 1 && w.rain > 0.3 && w.rain <= 0.6, [w.puddles, w.rain]);
  check('an old save\'s mist and heavy read as the nearest kept profile', profileOfKind('mist') === 'dry_overcast' && profileOfKind('heavy') === 'rain' && profileOfKind('dry') === 'dry_overcast', null);
  // not held: the record follows the day's plan
  const live = { kind: 'drizzle', rain: 0.28, mist: 0.35, wet: 0.8, puddles: null, brightSpell: false, next: OPENING_UNTIL };
  weatherStep(live, START_GAME_MINUTE + 1, 0.25);
  const first = { kind: live.kind, next: live.next, puddles: live.puddles };
  const t = 2 * 1440 + 13 * 60, at = weatherAt(t);
  weatherStep(live, t, 0.25);
  check('the record follows the plan: the opening first, then the day\'s spell, its next change and its bright spell', first.kind === 'drizzle' && first.next === OPENING_UNTIL && near(first.puddles, 0.35, 1e-9) && profileOfKind(live.kind) === at.profile && live.next === at.until && live.brightSpell === at.brightSpell, [first, live, at]);
}
for (const r of results) console.log((r.ok ? 'PASS ' : 'FAIL ') + r.what + (r.ok || r.detail == null ? '' : ' ' + JSON.stringify(r.detail).slice(0, 700)));
const failed = results.filter((r) => !r.ok).length;
console.log(failed ? failed + ' of ' + results.length + ' failed' : 'all ' + results.length + ' hold');
process.exit(failed ? 1 : 0);
