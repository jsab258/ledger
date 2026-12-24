// The numbers of the system "law" (police; DESIGN 8, A12, A13, A36, A37): plain data, its numbers read from their one home, data/tune.json, where it carries them.
// A3: each number data/tune.json also carries is read from there, its one home (num); the rest stay here for now.
import { num } from '../data.js';
export const TUNE = {
  // what an arrest costs in game hours, never the game
  custodyGameHours: { damage: num('law.custody_game_hours.damage'), damageOwnedUp: num('law.custody_game_hours.damage_owned_up'), assault: num('law.custody_game_hours.assault'), wounding: num('law.custody_game_hours.wounding'), robbery: num('law.custody_game_hours.robbery'), killing: num('law.custody_game_hours.killing'), gun: num('law.custody_game_hours.gun'), theft: num('law.custody_game_hours.theft'), bribery: num('law.custody_game_hours.bribery') },
  arrestRealSecondsAtMost: num('law.arrest_real_seconds_at_most'),
  oneCaseAddsGameHours: num('law.one_case_adds_game_hours'), // once the street crimes and the fire are one case
  announcesBeforeChallengeRealSeconds: num('law.announces_before_challenge_real_seconds'),
  challengesWithinMetres: num('law.challenges_within_metres'),
  stages: ['nothing', 'asking round', 'investigating', 'a manhunt'],
  stageSigns: ['', 'her name in the street talk', 'an officer at his door', 'a car on the street and his description said aloud'],
  ellisFromDayIndex: 3, // day 4
  ellisTalkNeedsDayPeople: 3, // three people of his day world passing talk of his nights
  manhuntSignShowsGameHoursBeforeArrest: 1,
  officeSearchNoticeGameHours: num('law.office_search_notice_game_hours'), // the evening before
  // traffic (A12)
  patrolCars: num('law.patrol_cars'),
  patrolCarsAtWar: num('law.patrol_cars_at_war'),
  stopRealSecondsAtMost: num('law.stop_real_seconds_at_most'),
  recklessFarOverSpeedShare: num('law.reckless_far_over_speed_share'),
  speedLimitMetresPerSecond: 13.4, // 30 mph
  // bought men (A13)
  bought: {
    harker: { name: 'PC Harker', pricePence: 5000, limit: 'looks away from a car', uses: num('law.bought.harker.uses') },
    pollitt: { name: 'DC Pollitt', pricePence: 15000, limit: 'loses a statement', uses: num('law.bought.pollitt.uses') },
  },
  noteToAConstablePence: num('law.note_to_a_constable_pence'),
  // a street on edge (A37)
  edgeDeeds: 3,
  edgeWithinGameDays: 2,
  edgeEasesAfterGameDays: num('law.edge_eases_after_game_days'),
  edgeWalkStartsSoonerTimes: 0.5,
  edgeBeatVisitsTimes: num('law.edge_beat_visits_times'),
  // police after a deed (A36)
  spotWatchedUntilHour: num('law.spot_watched_until_hour'),
  officerToTheSpotMetresPerSecond: num('law.officer_to_the_spot_metres_per_second'),
  officerStaysAtTheSpotGameMinutes: num('law.officer_stays_at_the_spot_game_minutes'),
  watchedGroundWithinMetres: num('law.watched_ground_within_metres'),
  ellisNextMorningAtHour: num('law.ellis_next_morning_at_hour'),
  // the beat
  beatFromHour: 21,
  beatUntilHour: 5,
  beatWalkMetresPerSecond: 1.5,
  searchFindsEverythingCarried: true,
  // charges
  cautionForFirst: ['damage'],
  bailForKillingIsRare: true,
  // hit and run (ER-DRIVE-10)
  hitAndRunCostsFirmGameDays: num('law.hit_and_run_costs_firm_game_days'),
  hitAndRunFareShare: num('law.hit_and_run_fare_share'),
  ambulanceArrivesGameMinutes: 10, // A22
  hospitalDaysByHurt: { bruise: num('law.hospital_days_by_hurt.bruise'), 'broken leg': num('law.hospital_days_by_hurt.broken_leg'), badly: num('law.hospital_days_by_hurt.badly') },
  carHurtAtMetresPerSecond: { bruise: num('law.car_hurt_at_metres_per_second.bruise'), 'broken leg': num('law.car_hurt_at_metres_per_second.broken_leg'), badly: num('law.car_hurt_at_metres_per_second.badly') }, // 15 mph and 30 mph
  carForgivenBelowMetresPerSecond: num('law.car_forgiven_below_metres_per_second'), // a clip at walking pace
  // each kind: [how newsworthy 0..1, how it reads -1 menace..+1 decent, crime level 0..3]
  kinds: { searched_by: [0.4, -0.2, 0], talked_round: [0.1, 0, 0], paid_officer: [0.6, -0.6, 1], paid_quiet: [0.5, -0.4, 0], stopped_car: [0.35, -0.2, 0], drove_off_police: [0.6, -0.5, 1], office_searched: [0.6, -0.4, 0] },
  beatEnds: [[5.6, 14], [-47, 43.2]], // the beat: down Quay Street's east pavement and along the quay to the ferry landing's end
  callsOutBeforeHeActsRealSeconds: num('law.calls_out_before_he_acts_real_seconds'),
  backAtTheSpotCallAfterGameMinutes: num('law.back_at_the_spot_call_after_game_minutes'),
  beatHeardWithinMetres: 22,
  challengeWithinMetres: num('law.challenge_within_metres'),
  challengeAgainAfterGameMinutes: num('law.challenge_again_after_game_minutes'),
  searchWithinMetres: num('law.search_within_metres'),
  constableStartsAfterRealSeconds: num('law.constable_starts_after_real_seconds'),
  constableBlownAfterRealSeconds: num('law.constable_blown_after_real_seconds'),
  constableBlownMetresPerSecond: num('law.constable_blown_metres_per_second'),
  constableLooksAboutRealSeconds: num('law.constable_looks_about_real_seconds'),
  constableRunsMetresPerSecond: 4.2, // a man in a greatcoat and boots: never faster than Tom can run on a straight (1.5.4)
  patrolSeesWithinMetres: num('law.patrol_sees_within_metres'),
  patrolLoopRealSeconds: num('law.patrol_loop_real_seconds'),
  patrolLoop: [[3.2, 30], [3.2, -80], [3.2, -190], [3.2, -80], [3.2, 30], [80, 46.6], [-40, 46.6]],
  carChaseFollowsMetresBehind: num('law.car_chase_follows_metres_behind'),
  carChaseCaughtBelowMetresPerSecond: num('law.car_chase_caught_below_metres_per_second'),
  carChaseCaughtAfterRealSeconds: num('law.car_chase_caught_after_real_seconds'),
  signHeardWithinMetres: num('law.sign_heard_within_metres'),
  robberyStatementNextDayAtHour: num('law.robbery_statement_next_day_at_hour'),
};
export const SCHEDULES = {};
export const PEOPLE = {};
