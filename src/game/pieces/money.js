// Builds: TP-02.2 (layer 2: a pure rule piece; every function is called by game code and every field it returns is read; A2).
// RULE PIECE: money (DESIGN 9). Pure: plain data in, plain data out. Unreal ports it and passes test/cases/money.json.
// Every pound is a flow between two named pots, so no money comes from nowhere (ER-MONEY-01):
//   pots: 'world' (everybody else), 'pocket' (clean money on him and in the fare book), 'tin' (night money)
import { TUNE as T } from '../tune/econ.js';
import { num } from '../data.js';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_NUMBER = num('code.pieces.money.number');
const N_N_10 = num('code.pieces.money.n_10');
const N_N_100 = num('code.pieces.money.n_100');
const N_N_1000 = num('code.pieces.money.n_1000');
const N_N_20 = num('code.pieces.money.n_20');
const N_P = num('code.pieces.money.p');

// What the fare book can hide: ten pounds, plus a share of the fares really driven since the last wash, plus the fronts.
const washCap = (sinceWashPence, fronts = 0) => T.washedSafelyPence + Math.round(sinceWashPence * T.washedSafelyShareOfFares) + fronts * T.frontAddsWashPencePerWeek;
// The week's running costs: rent, each driver's wage, each car's upkeep.
const weekCosts = (cars, drivers) => T.rentPence + drivers * T.driverWagePencePerWeek + cars * T.carRunningPencePerWeek;
// What the firm's own drivers bring the book in a day without him (the lazy path).
const firmDay = (carsOnTheRoad, fareShare = 1) => Math.round(carsOnTheRoad * T.firmDrivesWithoutHimFaresPerCarPerDay * T.firmFareAveragePence * T.firmFareShareToTheBook * fareShare);
const rentState = (dayIndex, hour, paid) => (paid ? 'paid' : dayIndex < T.rentDueDayIndex ? 'not yet due' : dayIndex === T.rentDueDayIndex && hour < T.rentLateFromHour ? 'due today' : 'late');
// Money in words, never to the penny (ER-MONEY-02): "about twenty-three pounds fifty".
const ONES = ['nought', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function number(n) {
  if (n < N_N_20) return ONES[n];
  if (n < N_N_100) return TENS[Math.floor(n / N_N_10)] + (n % N_N_10 ? '-' + ONES[n % N_N_10] : '');
  if (n < N_N_1000) return ONES[Math.floor(n / N_N_100)] + ' hundred' + (n % N_N_100 ? ' and ' + number(n % N_N_100) : '');
  return number(Math.floor(n / N_N_1000)) + ' thousand' + (n % N_N_1000 ? (n % N_N_1000 < N_NUMBER ? ' and ' : ' ') + number(n % N_N_1000) : '');
}
function words(pence) {
  const p = Math.round(pence / T.roundWordsToPence) * T.roundWordsToPence;
  if (p === 0) return pence > 0 ? 'a few pence' : 'nothing';
  const pounds = Math.floor(p / N_P),
    rest = p % N_P;
  const exact = p === pence ? '' : 'about ';
  if (!pounds) return exact + number(rest) + ' pence';
  return exact + number(pounds) + (pounds === 1 ? ' pound' : ' pounds') + (rest ? ' ' + number(rest) : '');
}
export const PIECE = { name: 'money', fns: { washCap, weekCosts, firmDay, rentState, words } };
