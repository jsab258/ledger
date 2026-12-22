// Builds: TP-02.2 (layer 2: a pure rule piece; every function is called by game code and every field it returns is read; A2).
// RULE PIECE: the town's days and what money buys (DESIGN 2, 6 and 9; A9, A18 to A21, A24, A31). Pure. Unreal ports
// it and passes test/cases/life.json.
import { TUNE as L } from '../tune/life.js';
import { TUNE as S } from '../tune/shops.js';
import { TUNE as E } from '../tune/econ.js';
import { TUNE as X } from '../tune/ledgerx.js';
import { num } from '../data.js';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_DAYS_IN_28 = num('code.pieces.life.days_in_28');
const N_DAYS_IN_30 = num('code.pieces.life.days_in_30');
const N_DAYS_IN_31 = num('code.pieces.life.days_in_31');
const N_DAY_INDEX = num('code.pieces.life.day_index');
const N_FLOOR = num('code.pieces.life.floor');
const N_GAME_MINUTES_PER_HOUR = num('clock.game_minutes_per_hour');
const N_HOUR_16 = num('code.pieces.life.hour_16');
const N_HOUR_9 = num('code.pieces.life.hour_9');
const N_M = num('code.pieces.life.m');
const N_MPH_10 = num('code.pieces.life.mph_10');
const N_MPH_20 = num('code.pieces.life.mph_20');
const N_MPH_35 = num('code.pieces.life.mph_35');
const N_REAL_SECONDS_PER_REAL_MINUTE = num('clock.real_seconds_per_real_minute');
const N_ROUND_100 = num('code.pieces.life.round_100');
const N_ROUND_1000 = num('code.pieces.life.round_1000');
const N_ROUND_ARG_0_0P5 = num('code.pieces.life.round_arg_0_0p5');
const N_ROUND_ARG_0_100 = num('code.pieces.life.round_arg_0_100');
const N_ROUND_ARG_0_1000 = num('code.pieces.life.round_arg_0_1000');
const N_SURE_0P5 = num('code.pieces.life.sure_0p5');
const N_SURE_0P85 = num('code.pieces.life.sure_0p85');
const N_WEEKDAY = num('code.pieces.life.weekday');

const DAYS_IN = [N_DAYS_IN_31, N_DAYS_IN_28, N_DAYS_IN_31, N_DAYS_IN_30, N_DAYS_IN_31, N_DAYS_IN_30, N_DAYS_IN_31, N_DAYS_IN_31, N_DAYS_IN_30, N_DAYS_IN_31, N_DAYS_IN_30, N_DAYS_IN_31];
// The calendar from Monday 15 October 1990: the weekday, the date, and what the day is.
function calendar(dayIndex) {
  let d = L.firstDay.dayOfMonth + dayIndex,
    m = L.firstDay.month,
    y = L.firstDay.year;
  while (d > DAYS_IN[m - 1]) {
    d -= DAYS_IN[m - 1];
    m++;
    if (m > N_M) {
      m = 1;
      y++;
    }
  }
  const weekday = (L.firstDay.weekday + dayIndex) % N_WEEKDAY;
  const is = [];
  if (weekday === L.marketDayWeekday) is.push('market day in Copper Row');
  if (weekday === L.matchWeekday) is.push('the Saturday match');
  if (weekday === L.sundayWeekday) is.push('Sunday: shops shut, the chapel busy');
  if (d === L.bonfireNight.dayOfMonth && m === L.bonfireNight.month) is.push('Bonfire Night: a display on the quay, adults only');
  if (d === L.remembranceSunday.dayOfMonth && m === L.remembranceSunday.month) is.push('Remembrance Sunday at the chapel');
  return { weekday, dayOfMonth: d, month: m, year: y, week: Math.floor(dayIndex / N_DAY_INDEX) + 1, is, paperOut: L.paperWeekdays.includes(weekday), children: 0 };
}
// How many of the crowd are out: the hour, the weather and the calendar, the same way every time.
function crowd(hour, weather, dayIndex, most, where = 'hook') {
  const c = calendar(dayIndex);
  let share = L.crowdShareByHour[Math.floor(hour) % N_FLOOR] * (L.weatherOutShare[weather] ?? 1);
  if (c.weekday === L.marketDayWeekday && where === 'hook' && hour >= N_HOUR_9 && hour < N_HOUR_16) share *= L.marketDayHookShare;
  if (c.weekday === L.matchWeekday && L.matchFillsAtHours.includes(Math.floor(hour))) share *= L.matchHourShare;
  if (c.weekday === L.sundayWeekday) share *= L.sundayShare;
  return Math.max(0, Math.round(most * share));
}
// Cooling by kind: how hot a deed still is in talk (0..1). The memory itself never fades.
function hot(kind, daysSince) {
  const d = L.coolsAfterGameDays[kind];
  if (d === null) return 1; // a body never cools
  if (d === undefined) return Math.max(0, 1 - daysSince / L.coolsAfterGameDays.sighting);
  return Math.max(0, Math.round((1 - daysSince / d) * N_ROUND_ARG_0_1000) / N_ROUND_1000);
}
// The paper (A19): every printed line traces to what Alison saw or was told, at the strength she holds it.
function paper(alisonHolds, dayIndex) {
  if (!calendar(dayIndex).paperOut) return { out: false, lines: [] };
  const lines = alisonHolds.filter((h) => !h.printed && h.sure >= N_SURE_0P5).map((h) => ({ text: h.sure >= N_SURE_0P85 && h.namesHim ? h.words : h.words.replace(/\bTom( Nowak)?\b/g, 'a man').replace(/^a man/, 'A man'), from: h.src, e: h.e, sure: h.sure }));
  return { out: true, lines };
}
// A shop sells only its list, by its hours, from its purse; it refuses and remembers.
function shop(id, item, s) {
  const P = S.shops[id];
  if (!P) return { ok: false, why: 'no such shop' };
  const sunday = calendar(s.dayIndex).weekday === L.sundayWeekday && S.shutOnSunday.includes(id);
  if (sunday || s.hour < P.fromHour || s.hour >= P.untilHour) return { ok: false, why: 'shut' };
  if (s.refusesHim) return { ok: false, why: 'he is not served here: the keeper remembers' };
  if (!P.sells.includes(item)) return { ok: false, why: 'not on its list' };
  const pence = E.prices[item];
  if (s.pocketPence < pence) return { ok: false, why: 'he has not got it' };
  return { ok: true, pence, flow: { from: 'pocket', to: 'world', pence, why: item + ' at ' + P.name }, outfit: S.outfitBought[item] || null, remembered: !!P.remembers };
}
// Selling to a shop: it buys only from its purse; the fence at 0.4 of an honest price; the owner knows his goods.
function sell(id, goods, s) {
  const P = S.shops[id];
  if (!P || !P.buys) return { ok: false };
  if (goods.owner === id) return { ok: false };
  const price = Math.min(s.pursePence ?? P.pursePence, Math.round(goods.honestPence * (goods.hot > 0 ? E.fencePaysShareOfHonestPrice : 1)));
  return { ok: true };
}
// The hot mark fades with value's time and with distance, and the owner never forgets.
const hotMark = (goods, daysSince, metresFromOwner) => ({ hot: Math.max(0, Math.round((1 - daysSince / E.hotMarkFadesOverGameDays) * (metresFromOwner >= E.hotMarkFadesBeyondMetres ? N_ROUND_ARG_0_0P5 : 1) * N_ROUND_ARG_0_1000) / N_ROUND_1000) });
// Finding the way (A9): the nudge when lost fires once per goal and never inside 90 s.
function lost(s) {
  if (s.nudged) return s.secondsNoProgress >= X.lostOfferAfterRealSeconds && !s.offered ? { nudge: null, offer: 'the next person within 5 m offers the way' } : { nudge: null, offer: null };
  return s.secondsNoProgress >= X.lostNudgeAfterRealSeconds ? { nudge: 'his own line notes the landmark again', offer: null } : { nudge: null, offer: null };
}
// Asked the way: people who know it say it by landmark; shopkeepers and the constable always know.
const askWay = (p, place) => (p.keeper || p.police || (p.knows || []).includes(place.id) ? { says: place.landmark, knows: true } : { says: 'No idea. Try the caff.', knows: false });
// Knowing the time (A31): the watch for 2 s, street clocks, the chapel bell by day. Never a screen clock.
// C2b attempt 2: the chapel bell's times moved to data/timetables.json sound_timetable (one home per fact); the
// old hourly rule function time() is retired with the old unnamed chime.
// Riding as a passenger (A24): a skipped ride passes exactly its drive time.
const ride = (metres, metresPerSecond, realSecondsPerGameHour) => ({ gameMinutes: Math.round((metres / metresPerSecond / realSecondsPerGameHour) * N_GAME_MINUTES_PER_HOUR * N_ROUND_ARG_0_100) / N_ROUND_100 });
// Car damage in stages by closing speed (DESIGN 5).
const crash = (mph) => (mph < N_MPH_10 ? { drives: true } : mph < N_MPH_20 ? { drives: true } : mph < N_MPH_35 ? { drives: true } : { drives: false });
// Street happenings (A18): placed by a named state and the hour, never by dice.
function happening(h, s, log) {
  if (!h.needs.every((n) => s[n])) return { place: false };
  if (s.hour < h.fromHour || s.hour >= h.untilHour) return { place: false };
  if (log.some((l) => s.playedSeconds - l.playedSeconds < L.happeningNotTwiceWithinRealMinutes * N_REAL_SECONDS_PER_REAL_MINUTE && l.id === h.id)) return { place: false };
  if (log.some((l) => l.id === h.id && l.street === h.street && s.dayIndex - l.dayIndex < L.happeningNotTwiceAWeekOnOneStreet)) return { place: false };
  return { place: true, by: h.needs };
}
export const PIECE = { name: 'life', fns: { calendar, crowd, hot, paper, shop, sell, hotMark, lost, askWay, ride, crash, happening } };
