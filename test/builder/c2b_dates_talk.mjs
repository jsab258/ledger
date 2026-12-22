// C2b attempt 2 builder test: people say the date, the weekday and the run-up to Christmas in ordinary talk (2.1.6;
// timetables.json talk.dates_in_talk: a person gives at most one date or Christmas line a day; shared Christmas lines
// at most one in four of the shared lines before 12 December and one in two from it). Plays talks in the running game
// through the door's own talk hook and reads the subtitle lines heard. Builder's test, not an oracle.
//   node test/builder/c2b_dates_talk.mjs DIST [SEED]
import * as L from '../oracles/C2b/c2blib.mjs';

const dist = process.argv[2] || 'dist';
const seed = Number(process.argv[3] || 1990);
const DAY_MIN = 1440;
const lines = (g) => g.page.evaluate(() =>
  Array.from(document.querySelectorAll('#tlog [data-door="subtitle"]')).map((el) => ({
    speaker: (el.querySelector('[data-door="speaker"]') || {}).textContent || '',
    text: (el.querySelector('[data-door="line"]') || {}).textContent || '',
  })),
);
const expected = (g, day) => g.page.evaluate((d) => {
  const out = {};
  for (const s of ['date_today', 'weekday_hook', 'christmas_runup']) out[s] = window.LEDGER.dateLine({ day: d, situation: s }).text;
  return out;
}, day);
async function talk(g, who, say = 'Hello.') {
  await g.page.evaluate((id) => window.LEDGER.talk.start(id), who);
  const before = (await lines(g)).filter((l) => l.speaker && l.speaker !== 'Frank').length;
  await g.page.evaluate((w) => window.LEDGER.talk.type(w), say);
  const after = (await lines(g)).filter((l) => l.speaker && l.speaker !== 'Frank');
  await g.page.evaluate(() => window.LEDGER.talk.leave());
  return after.slice(before);
}
const g = await L.openInPlay(dist, seed, 'c2b-dates-test');
const fails = [];
try {
  // day 0 (Monday 15 October 1990): the first ordinary small talk gives a date or weekday line from the clock
  const d0 = await g.page.evaluate(() => Math.floor(window.LEDGER.G.t / 1440));
  const exp0 = await expected(g, d0);
  const got0 = await talk(g, 'ron');
  const hit0 = got0.find((l) => Object.values(exp0).includes(l.text));
  if (!hit0) fails.push(`day ${d0} talk with ron gave no date line: ${JSON.stringify(got0.map((l) => l.text))}`);
  // the same person on the same day gives no second date line
  const got0b = await talk(g, 'ron');
  const again = got0b.find((l) => Object.values(exp0).includes(l.text));
  if (again) fails.push(`ron gave a second date line the same day: ${again.text}`);
  // day 30 (Saturday 14 November 1990): three shared lines in the run-up, then a fourth person gives the run-up line
  await g.page.evaluate((m) => { window.LEDGER.G.t = m; }, 30 * DAY_MIN + 11 * 60);
  await g.door.tick({ steps: 2 });
  const exp30 = await expected(g, 30);
  for (const who of ['ada', 'rita', 'lily']) {
    const got = await talk(g, who);
    if (!got.some((l) => Object.values(exp30).includes(l.text))) fails.push(`day 30 talk with ${who} gave no date line: ${JSON.stringify(got.map((l) => l.text))}`);
  }
  const got30 = await talk(g, 'peter');
  const hit30 = got30.find((l) => Object.values(exp30).includes(l.text));
  if (!hit30) fails.push(`day 30 talk with peter gave no date line: ${JSON.stringify(got30.map((l) => l.text))}`);
  else if (hit30.text !== exp30.christmas_runup) fails.push(`day 30 peter said "${hit30.text}", the run-up line is "${exp30.christmas_runup}"`);
  // and peter does not say another date line the same day
  const got30b = await talk(g, 'peter');
  if (got30b.some((l) => Object.values(exp30).includes(l.text))) fails.push(`peter gave a second date line the same day: ${JSON.stringify(got30b.map((l) => l.text))}`);
} catch (e) {
  fails.push('error: ' + String((e && e.message) || e).slice(0, 300));
} finally {
  await g.close();
}
console.log(JSON.stringify({ test: 'c2b_dates_talk', seed, pass: fails.length === 0, fails }, null, 1));
process.exit(fails.length === 0 ? 0 : 1);
