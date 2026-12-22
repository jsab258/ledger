// The numbers of the system "rise" (DESIGN 14, with the dial of DESIGN 7, the firm of A14, fronts of A15 and
// hold-ups of A41): plain data, its numbers read from their one home, data/tune.json, where it carries them.
// A3: each number data/tune.json also carries is read from there, its one home (num); the rest stay here for now.
import { num } from '../data.js';
export const TUNE = {
  rungs: [
    null,
    { name: 'the nephew', called: 'the new owner', opens: ['the street', 'the rank', 'the landing'] },
    { name: 'the firm is his', called: 'Nowak', opens: ["Mickey's locked office and the real book (on trust)", "Rita's back room"] },
    { name: "the Hook's firm", called: 'Frank', opens: ['the dock gate', "the Harbour Board's counter", 'a solicitor'] },
    { name: "the port's man", called: 'Frank to most, Frankie to two or three', opens: ['the sit-down', 'people step aside'] },
  ],
  rung2: { cars: num('rise.rung2.cars'), recruits: num('rise.rung2.recruits'), answeredSheila: true },
  rung3: { cars: num('rise.rung3.cars'), fronts: num('rise.rung3.fronts'), rounds: num('rise.rung3.rounds'), contract: true, nightDesk: true },
  rung4: { fronts: num('rise.rung4.fronts'), rounds: num('rise.rung4.rounds'), menAtTheGate: true, brief: true },
  names: ['', 'the new owner', 'Nowak', 'Frank', 'Frankie'],
  nameHeardWithinGameDays: num('rise.name_heard_within_game_days'),
  // the escalation dial (ruling 18 Nov)
  dial: ['Fists', 'Shown', 'Fired', 'War'],
  dialFallsAfterQuietGameDays: 14,
  dialNeverBelowAfterRising: num('rise.dial_never_below_after_rising'),
  carriersPerSideAtWar: num('rise.carriers_per_side_at_war'),
  deathsAnActAtMost: num('rise.deaths_an_act_at_most'),
  warNightFaresShare: num('rise.war_night_fares_share'),
  armedCarsAtWar: num('rise.armed_cars_at_war'),
  // the firm (A14)
  ranks: { mickeys: { name: "the rank outside Mickey's", his: true }, ferry: { name: 'the ferry rank', daysToWin: 5 }, north: { name: 'the north road rank', daysToWin: 8 } },
  accounts: ['the cold-store shift contract', "the Harbour Board's late men", "a solicitor's office"],
  accountFaresPerDay: num('rise.account_fares_per_day'),
  otherFirm: { name: 'Portside Cars', cars: num('rise.other_firm.cars'), owner: 'Len Wardle' },
  boardRealSecondsADayAtMost: num('rise.board_real_seconds_aday_at_most'),
  driversLeaveUnpaidAfterWeeks: num('rise.drivers_leave_unpaid_after_weeks'),
  // fronts and rounds (A15)
  fronts: { laund: { name: 'the Washeteria', man: 'k_laund', sharePence: 30000 }, caff: { name: "Rinaldi's", man: 'grace', sharePence: 45000 }, unit: { name: 'the empty unit on Chapel Lane', man: 'shaun', sharePence: 20000 } },
  frontPaysPencePerWeek: 2500,
  roundPaysPencePerWeek: 4000,
  // hold-ups (A41)
  holdupFromRung: num('rise.holdup_from_rung'),
  holdupTillGivenRealSeconds: num('rise.holdup_till_given_real_seconds'),
  holdupThreatenedRealSeconds: num('rise.holdup_threatened_real_seconds'),
  holdupOneAWeekThenShopsShut: num('rise.holdup_one_aweek_then_shops_shut'),
  holdupNotesHotGameDays: num('rise.holdup_notes_hot_game_days'),
  holdupTargets: ['grocer', 'news', 'iron', 'tearoom', 'laund', 'fish', 'rita', 'chandler', 'harbour', 'takings'],
  holdupNeverReports: ['rita'],
  tillPenceByHour: { morning: 1500, afternoon: 4200, evening: 6500 },
  streetServesColdGameDays: num('rise.street_serves_cold_game_days'),
  // property that reacts (2.12.5)
  office: [null, 'as Mickey left it: one desk, the cot, his photograph', 'a second desk, the back room open', 'a night desk, a board full of chalk, new chairs', 'a brief on the phone, men waiting on the bench'],
};
export const SCHEDULES = {};
export const PEOPLE = {};
