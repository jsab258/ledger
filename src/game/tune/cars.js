// The numbers of the system "cars" (DESIGN 5; A24, A27, A32): plain data, its numbers read from their one home, data/tune.json, where it carries them.
// A3: each number data/tune.json also carries is read from there, its one home (num); the rest stay here for now.
import { num } from '../data.js';
export const TUNE = {
  kinds: { hit_stopped: [0.5, 0.2, 0], hit_and_run: [0.9, -0.9, 2], horn_night: [0.15, -0.1, 0], rode: [0.02, 0, 0], resprayed: [0.2, -0.1, 0] },
  mphPerMetrePerSecond: num('car.mph_per_metre_per_second'),
  choicePutAfterRealSeconds: num('car.choice_put_after_real_seconds'), // inside the two seconds the rule gives (ER-DRIVE-05), counted from the last person knocked
  wreckRollsOnRealSeconds: num('car.wreck_rolls_on_real_seconds'),
  wreckSlowsEachStepTimes: num('car.wreck_slows_each_step_times'),
  hornLongAfterRealSeconds: num('car.horn_long_after_real_seconds'),
  pavementCountsAfterRealSeconds: num('car.pavement_counts_after_real_seconds'),
  recklessCheckedEveryRealSeconds: num('car.reckless_checked_every_real_seconds'),
  helpTakesGameMinutes: num('car.help_takes_game_minutes'),
  carFetchedBackAtHour: 8,
  dentMendedOvernightAtHour: 6,
  rideMetresPerSecond: num('car.ride_metres_per_second'),
  ridePlaces: ['landing', 'chapel', 'market', 'station', 'fishdock', 'boarding', 'scrap', 'harbour', 'lot'],
  takeCarWithinMetres: num('car.take_car_within_metres'),
  ramDamageAboveMetresPerSecond: 4.5,
};
export const SCHEDULES = {};
export const PEOPLE = {};
