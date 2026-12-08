// The numbers of the system "foot" (being seen and heard, hiding, tails, chases, vaulting; DESIGN 2, A1 to A3, A23,
// A26, A32 to A34): plain data, its numbers read from their one home, data/tune.json, where it carries them. First values, LEDGER's own.
// A3: each number data/tune.json also carries is read from there, its one home (num); the rest stay here for now.
import { num } from '../data.js';
export const TUNE = {
  // how far a watcher catches each rung in full light
  shapeAtMetres: num('foot.shape_at_metres'),
  markAtMetres: num('foot.mark_at_metres'),
  faceAtMetres: num('foot.face_at_metres'),
  recognisedAtMetres: num('foot.recognised_at_metres'), // only by somebody who knows him
  light: { daylight: 1, lamp: 0.7, unlit: 0.25, doorway: 0.12 },
  glanceRealSeconds: num('foot.glance_real_seconds'),
  knowingRealSeconds: num('foot.knowing_real_seconds'),
  cueBeforeKnowingRealSecondsAtLeast: num('foot.cue_before_knowing_real_seconds_at_least'), // ER-EYES-03
  runningNoticedTimesFaster: 2,
  amongPeopleAtLeast: 3, // a group this size within amongPeopleWithinMetres doubles the glance
  amongPeopleWithinMetres: 2,
  amongPeopleGlanceTimes: 2,
  stillShapeOnlyBeyondMetres: 8, // a still figure in a doorway is a shape at most beyond this
  torchLightsHimAs: 0.7,
  // noise: how far each act carries by day in the dry; hourTimes and rainTimes scale it
  reachMetres: { footstep: num('foot.reach_metres.footstep'), run: 14, slowWalk: num('foot.reach_metres.slow_walk'), forcedDoor: 40, brokenGlass: 45, drawer: 2, forcedCupboard: 10, stone: 12, bin: 20, bark: 30, horn: 60, shout: 35, cab: 44, shot: 177, knock: 8, search: 2 },
  nightFootstepMetres: 3.6, // a footstep at three in the morning
  slowWalkHalvesFootsteps: 0.5,
  slowWalkShareOfWalk: num('foot.slow_walk_share_of_walk'),
  nightFromHour: num('foot.night_from_hour'),
  nightUntilHour: num('foot.night_until_hour'),
  nightReachTimes: 2,
  rainReachTimes: 0.6,
  hornFareComesWithinMetres: num('foot.horn_fare_comes_within_metres'),
  hornFareComesWithinRealSeconds: num('foot.horn_fare_comes_within_real_seconds'),
  // tails (A2)
  targetLooksBackEveryRealSecondsAtLeast: 20,
  targetLooksBackEveryRealSecondsAtMost: 40,
  cabBehindTwiceIsADoubt: num('foot.cab_behind_twice_is_adoubt'),
  // chases (A3, DESIGN 8)
  runnerSpeedShareOfToms: num('foot.runner_speed_share_of_toms'),
  collarWithinMetres: num('foot.collar_within_metres'),
  lostAfterUnseenRealSeconds: 7,
  lostBeyondMetres: 70,
  chaseEndsWithinRealSeconds: 90,
  constableLooksRoundGameMinutes: num('foot.constable_looks_round_game_minutes'),
  constableLooksRoundRealSecondsAtMost: 30,
  // vaulting (A26)
  vaultUnderMetres: 1.2,
  vaultTakesRealSeconds: 0.8,
  pursuerVaultTakesRealSeconds: 1.3,
  vaultNeedsRunning: true,
  // searching (A4, A33)
  searchRealSeconds: { drawer: 2, desk: 4, wardrobe: 5, till: 3, cupboard: 4, coat: 2, bag: 2, man: 3, shed: 5 },
  searchInTheDarkTimes: num('foot.search_in_the_dark_times'),
  // lifting from a pocket (A34)
  liftHoldRealSeconds: num('foot.lift_hold_real_seconds'),
  liftCrowdAtLeast: num('foot.lift_crowd_at_least'),
  liftGoodLightAbove: num('foot.lift_good_light_above'),
  headTurnsBeforeFeltRealSeconds: num('foot.head_turns_before_felt_real_seconds'),
  // taking a parked car (A27)
  takeCarRealSeconds: num('foot.take_car_real_seconds'),
  // casing (A23)
  casingLearnsAfterGameMinutes: num('foot.casing_learns_after_game_minutes'),
  // drawing a watcher away
  noiseHoldsAWatcherRealSeconds: num('foot.noise_holds_awatcher_real_seconds'),
  oiStopsAWalkerRealSeconds: 2,
  mannersAnsweredWithinRealSeconds: num('foot.manners_answered_within_real_seconds'),
  // wardrobe and marks (A21)
  bruisesLastGameDays: 3,
  limpLastsGameDays: 1,
  limpRunsAtShare: num('foot.limp_runs_at_share'),
  markedFaceTimes: 1.6, // a marked face is placed more readily by anybody who knows him
  markedSureTimes: 1.3, // and a stranger is surer of the man he saw
  barberLastsGameDays: 7,
  markedCaughtAtMetres: num('foot.marked_caught_at_metres'),
  // on-foot feel faults found on 20 Nov (the body takes this long to turn, so the way he moves eases with it)
  turnEasesOverRealSeconds: 0.28,
  // trespass (A10): warn, warn again, then act, within half a minute at worst
  trespassSecondWarningAfterRealSeconds: num('foot.trespass_second_warning_after_real_seconds'),
  trespassActsAfterRealSeconds: num('foot.trespass_acts_after_real_seconds'),
  trespassWorstRealSeconds: num('foot.trespass_worst_real_seconds'),
  hintAfterStandingStillRealSeconds: num('foot.hint_after_standing_still_real_seconds'),
  // each kind: [how newsworthy 0..1, how it reads -1 menace..+1 decent, crime level 0..3]
  kinds: { nod: [0.02, 0.1, 0], greet: [0.03, 0.15, 0], hard_look: [0.15, -0.2, 0], called_out: [0.2, -0.1, 0], trespass: [0.4, -0.4, 1], noise_made: [0.1, -0.1, 0], followed: [0.35, -0.4, 0], collared: [0.45, -0.5, 1] },
  // how the prototype's clarity (0..1) is cut by what a man in a street can really do (A1)
  stillInDoorwayLightAtMost: 0.2,
  stillAfterRealSeconds: 1,
  stillShapeClarityAtMost: 0.12,
  stillUnseenBeyondShareOfRange: 0.35,
  backTurnedAboveRadians: 2,
  backTurnedClarityAtMost: 0.3,
  amongPeopleClarityTimes: 0.7,
  scarfClarityAtMost: 0.3,
  torchLight: 0.7,
  vaultWithinMetres: num('foot.vault_within_metres'),
  runnerCaughtLineRealSeconds: num('foot.runner_caught_line_real_seconds'),
  belongsNoSecondLook: true,
  sitWithinMetres: num('foot.sit_within_metres'),
  // the walk: a witness who means to tell sets off for the phone box and is seen going (DESIGN 2, ER-EYES-04)
  walk: {
    startsAfterRealSeconds: 6, // she stands a moment first: he can see her make her mind up
    onEdgeStartsSoonerTimes: num('foot.walk.on_edge_starts_sooner_times'), // a street on edge (A37)
    metresPerSecond: num('foot.walk.metres_per_second'), // quick, not running
    lastsAtLeastRealSecondsInHisSight: 30,
    reachWithinMetres: num('foot.walk.reach_within_metres'),
    arrivesWithinMetres: num('foot.walk.arrives_within_metres'),
    phoneCallRealSeconds: num('foot.walk.phone_call_real_seconds'),
    overdueGameMinutes: num('foot.walk.overdue_game_minutes'), // a walker held up on the way is taken to have got there, once out of his sight
    nextWitnessAfterGameMinutes: num('foot.walk.next_witness_after_game_minutes'), // if the first is stopped and another saw it plainly
    walkersAtMostADeed: num('foot.walk.walkers_at_most_adeed'),
    morningWalkAtHour: num('foot.walk.morning_walk_at_hour'), // somebody who places him only later goes in the morning
    officerComesNextAtHour: num('foot.walk.officer_comes_next_at_hour'),
    officerComesAtLeastGameHoursAfter: num('foot.walk.officer_comes_at_least_game_hours_after'),
    talkRoundNeedsRegard: num('foot.walk.talk_round_needs_regard'),
    talkRoundNeedsRegardUpright: num('foot.walk.talk_round_needs_regard_upright'),
    talkedRoundRegardBy: num('foot.walk.talked_round_regard_by'),
    talkFailedRegardBy: num('foot.walk.talk_failed_regard_by'),
    payNeedsVenal: num('foot.walk.pay_needs_venal'),
    payPenceByCrime: { 1: 1000, 2: 3000, 3: num('foot.walk.pay_pence_by_crime.level_3') },
    payRefusedRegardBy: num('foot.walk.pay_refused_regard_by'),
    threatWorksBelowNerve: num('foot.walk.threat_works_below_nerve'),
    threatFearTo: num('foot.walk.threat_fear_to'),
    threatRegardBy: num('foot.walk.threat_regard_by'),
    putRightPence: num('foot.walk.put_right_pence'),
    putRightNeedsRegardAbove: num('foot.walk.put_right_needs_regard_above'),
    putRightRegardBy: num('foot.walk.put_right_regard_by'),
    askedTwiceRegardBy: num('foot.walk.asked_twice_regard_by'),
  },
  // finding an unseen deed (A38): found by whoever is really there, the owner first
  trace: {
    notFoundBeforeGameMinutes: num('foot.trace.not_found_before_game_minutes'),
    foundWithinMetres: num('foot.trace.found_within_metres'),
    ownerFindsWithinMetres: num('foot.trace.owner_finds_within_metres'),
    aftermathSure: num('foot.trace.aftermath_sure'),
    aftermathHeatAdded: num('foot.trace.aftermath_heat_added'),
    nextFinderAfterGameMinutes: num('foot.trace.next_finder_after_game_minutes'),
  },
};
export const SCHEDULES = {};
export const PEOPLE = {};
