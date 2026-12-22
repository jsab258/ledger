// C2b builder test (attempt 3): people mention the date, the weekday and the run-up to Christmas in ordinary talk
// (2.1.6; timetables.json talk.dates_in_talk), and each such line keeps the street's rules for a shared line (3.6.3).
// Frank greets people in the running game through the door's own talk hook, on both streets and over the run-up, and
// the test reads what they answer. Builder's test, not an oracle. It prints every line said, to be read as a player would.
//   node test/builder/c2b_dates_talk.mjs DIST [SEED]      (about two and a half minutes)
// Checked on every answer:
//   - no date, weekday or Christmas line, and none of the street's own small talk, is heard twice within one real hour
//     (1,800 game minutes), on either street, nor again on the same street within the week;
//   - a person gives at most one date or Christmas line a day, and at least two answers without one go by between two;
//   - on each day Frank gets three answers or more, somebody gives one;
//   - Ron, Ada and Darren first answer in their own words;
//   - Christmas lines are at most one in four of the shared lines from 12 November, one in two from 12 December, and heard;
//   - no word is doubled in a line.
import * as L from '../oracles/C2b/c2blib.mjs';

const dist = process.argv[2] || 'dist';
const seed = Number(process.argv[3] || 1990);
const HOUR_OF_PLAY = 1800, WEEK = 7;
// the street's shared small talk and the three's own first lines, as src/talk_lines.js writes them (FB.small, FBOWN)
const SMALL = ["It's been wet since August.", 'Same as ever. Less of it.', 'You get used to the quiet. You never get to like it.', 'Aye, well. There it is.'];
const OWN = { ron: /^Thirty years on the dock/, ada: /^Sit a day at this window/, darren: /^So listen, you got a minute/ };
const lines = (g) => g.page.evaluate(() =>
  Array.from(document.querySelectorAll('#tlog [data-door="subtitle"]')).map((el) => ({
    speaker: (el.querySelector('[data-door="speaker"]') || {}).textContent || '',
    text: (el.querySelector('[data-door="line"]') || {}).textContent || '',
  })),
);
const g = await L.openInPlay(dist, seed, 'c2b-dates-test');
const fails = [], heard = [];
async function greet(who, street = 'the Hook') {
  const t = await g.page.evaluate(() => window.LEDGER.G.t), day = Math.floor(t / L.DAY), dates = [];
  for (const situation of ['date_today', 'weekday_hook', 'christmas_runup']) if (situation !== 'christmas_runup' || day >= 28) dates.push((await L.ask(g, 'dateLine', { day, situation })).text);
  await g.page.evaluate((id) => window.LEDGER.talk.start(id), who);
  const n = (await lines(g)).filter((l) => l.speaker && l.speaker !== 'Frank').length;
  await g.page.evaluate(() => window.LEDGER.talk.type('Hello.'));
  const said = (await lines(g)).filter((l) => l.speaker && l.speaker !== 'Frank').slice(n).map((l) => l.text);
  await g.page.evaluate(() => window.LEDGER.talk.leave());
  await g.door.tick({ steps: 60 });
  if (!said.length) fails.push(`day ${day}: ${who} answered nothing`);
  said.forEach((text, i) => heard.push({ t, day, street, who, text, first: i === 0, date: dates.includes(text), xmas: text === dates[2] }));
}
const HOOK = [15, 10], ROW = [60, -120];
const go = async (day, h, at) => { await L.clockTo(g, day * L.DAY + h * 60); await L.standOut(g, ...at); };
try {
  // the first two days on Quay Street: a dozen people the first afternoon, the same people the next morning
  const DOZEN = ['ron', 'ada', 'rita', 'lily', 'peter', 'darren', 'brenda', 'grace', 'kevin', 'terry', 'nora', 'albert'];
  for (const who of DOZEN) await greet(who);
  await L.standOut(g, ...ROW); for (const who of ['wayne', 'lee', 'dennis']) await greet(who, 'Copper Row');
  await go(1, 11, HOOK); for (const who of DOZEN) await greet(who);
  // the run-up: six people a day on Quay Street and three on Copper Row, from 12 November, then from 12 December
  for (const day of [28, 30, 32, 34, 36, 58, 60, 62]) {
    await go(day, 11, HOOK); for (const who of ['ron', 'ada', 'rita', 'lily', 'peter', 'darren']) await greet(who);
    await L.standOut(g, ...ROW); for (const who of ['wayne', 'lee', 'dennis']) await greet(who, 'Copper Row');
  }
  // each answer to "Hello." is the first line a person says in a talk; what may follow it (a name given, a debt owned) is
  // no small talk and is left out here
  const first = heard.filter((x) => x.first), shared = first.filter((x) => x.date || SMALL.includes(x.text));
  shared.forEach((b, i) => shared.slice(0, i).forEach((a) => {
    if (a.text === b.text && b.t - a.t < HOUR_OF_PLAY) fails.push(`"${b.text}" by ${a.who} and by ${b.who} ${Math.round(b.t - a.t)} game minutes later`);
    else if (a.text === b.text && a.street === b.street && b.day - a.day < WEEK) fails.push(`"${b.text}" again on ${b.street} ${b.day - a.day} days later`);
    if (a.date && b.date && a.who === b.who && a.day === b.day) fails.push(`${b.who} gave two on day ${b.day}`);
  }));
  first.forEach((b, i) => { const a = first.slice(Math.max(0, i - 2), i).find((x) => x.date && x.day === b.day); if (a && b.date) fails.push(`day ${b.day}: ${a.who} and ${b.who} give the date one after another`); });
  for (const day of new Set(first.map((x) => x.day))) { const of = first.filter((x) => x.day === day); if (of.length >= 3 && !of.some((x) => x.date)) fails.push(`day ${day}: ${of.length} answers and no date, weekday or Christmas line`); }
  for (const [who, re] of Object.entries(OWN)) { const x = first.find((y) => y.who === who); if (!x || !re.test(x.text)) fails.push(`${who} first answers "${x && x.text}", not in own words`); }
  for (const [from, to, div, name] of [[28, 57, 4, '12 November'], [58, 71, 2, '12 December']]) {
    let n = 0, xmas = 0;
    for (const x of shared.filter((h) => h.day >= from && h.day <= to)) {
      n++;
      if (x.xmas) { xmas++; if (xmas * div > n) fails.push(`day ${x.day}: ${xmas} Christmas lines in ${n} shared ones from ${name}`); }
    }
    if (!xmas) fails.push(`no Christmas line heard from ${name}`);
  }
  for (const x of heard) if (/\b([a-z]+)\s+\1\b/i.test(x.text)) fails.push(`a word doubled: ${x.text}`);
} catch (e) {
  fails.push('error: ' + String((e && e.message) || e).slice(0, 300));
} finally {
  if (g.errors && g.errors.length) fails.push('page errors: ' + g.errors.slice(0, 2).join('; '));
  await g.close();
}
console.log(JSON.stringify({ test: 'c2b_dates_talk', seed, pass: fails.length === 0, fails: fails.slice(0, 20), answers: heard.filter((x) => x.first).length, dated: heard.filter((x) => x.date).length }, null, 1));
for (const x of heard) console.log(`day ${x.day}, ${x.street}, ${x.who}: ${x.text}${x.date ? '   [date]' : ''}`);
process.exit(fails.length === 0 ? 0 : 1);
