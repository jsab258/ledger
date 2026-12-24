// The numbers of the rule piece "folk" (what a person sees, holds, tells and reports): the town's own table, every one
// read from its one home, data/tune.json, each with its source there. The shape is the one evening's numbers.json, so
// that the evening hands its own table to the very same rules.
import { num } from '../data.js';
import { TUNE as ECON } from './econ.js';
const MINUTES_PER_HOUR = num('clock.game_minutes_per_hour');
const at = (hours) => Math.round(hours * MINUTES_PER_HOUR);
const n = (key) => num('folk.' + key);
export const TUNE = {
  clock: {
    wraps: num('clock.game_minutes_per_day'),
    dusk: at(num('time.dusk_starts_hour')),
    dark: at(num('time.night_full_hour')),
    dayAgain: at(num('time.day_full_hour')),
    nightSoundFrom: at(num('foot.night_from_hour')),
    nightSoundUntil: at(num('foot.night_until_hour')),
  },
  sight: {
    shapeAt: num('foot.shape_at_metres'),
    markAt: num('foot.mark_at_metres'),
    faceAt: num('foot.face_at_metres'),
    knownAt: num('foot.recognised_at_metres'),
    stillShapeOnlyBeyond: 8, // a still figure in a doorway is a shape at most beyond this (2.2.3)
    knownRung: 5,
    trustsOwnEyesFromLaw: n('sight.trusts_own_eyes_from_law'),
  },
  light: { day: n('light.day'), dusk: n('light.dusk'), lamp: n('light.lamp'), shopWindow: n('light.shop_window'), shopWindowOut: n('light.shop_window_out'), dark: n('light.dark'), doorway: n('light.doorway') },
  sound: {
    glassStone: num('noise.reach_day_m.broken_glass'),
    glassCoat: n('sound.glass_coat'),
    crash: num('noise.cab_day_m'),
    talk: n('sound.talk'),
    shout: num('noise.reach_day_m.shout'),
    blow: n('sound.blow'),
    splash: n('sound.splash'),
    nightTimes: num('noise.night_factor'),
    throughWindow: n('sound.through_window'),
    asleep: n('sound.asleep'),
  },
  sure: { noise: n('sure.noise'), shape: n('sure.shape'), mark: n('sure.mark'), face: n('sure.face'), known: n('sure.known'), nameHoldsFrom: n('sure.name_holds_from'), firmHoldsFrom: n('sure.firm_holds_from') },
  tell: {
    hopTimes: n('tell.hop_times'),
    floor: n('tell.floor'),
    mouthBase: n('tell.mouth_base'),
    mouthShare: n('tell.mouth_share'),
    tellsStrangersFromMouth: n('tell.tells_strangers_from_mouth'),
    strangerTie: n('tell.stranger_tie'),
    closedMouth: n('tell.closed_mouth'),
    closedNeedsTie: n('tell.closed_needs_tie'),
    retoldWords: n('tell.retold_words'),
  },
  report: {
    bar: n('report.bar'),
    base: n('report.base'),
    seriousTimes: n('report.serious_times'),
    seriousMiddle: n('report.serious_middle'),
    ownStreet: n('report.own_street'),
    ownStreetWithinMetres: n('report.own_street_within_m'),
    victimAdds: n('report.victim_adds'),
    fearTimes: n('report.fear_times'),
    regardFrom: n('report.regard_from'),
    menace: n('report.menace'),
    menaceFearedTimes: n('report.menace_feared_times'),
    damage: n('report.damage'),
    theft: n('report.theft'),
    assault: n('report.assault'),
    wounding: n('report.wounding'),
    killing: n('report.killing'),
  },
  yield: { nerveTimes: n('yield.nerve_times'), base: n('yield.base'), menaceTimes: n('yield.menace_times') },
  bribe: { weekTimes: n('bribe.week_times'), weeksAtMost: n('bribe.weeks_at_most'), bar: n('bribe.bar'), lawTimes: n('bribe.law_times'), weightBase: n('bribe.weight_base'), weekPence: n('week_pence.ordinary') },
  word: {
    stopsFrom: n('word.stops_from'),
    waitsFrom: n('word.waits_from'),
    truthAdds: n('word.truth_adds'),
    sorryAdds: n('word.sorry_adds'),
    rightAdds: n('word.right_adds'),
    watchHandedAdds: n('word.watch_handed_adds'),
    failedCosts: n('word.failed_costs'),
    bribeCosts: n('word.bribe_costs'),
    threatCosts: n('word.threat_costs'),
    lieCosts: n('word.lie_costs'),
    blowSeenCosts: n('word.blow_seen_costs'),
    insultCosts: n('word.insult_costs'),
  },
  suspect: {
    knewSheWasOut: n('suspect.knew_she_was_out'),
    askedAboutWatch: n('suspect.asked_about_it'),
    wantedWatchBefore: n('suspect.wanted_it_before'),
    askedAndDenied: n('suspect.asked_and_denied'),
    cutHand: n('suspect.cut_hand'),
    offeredToPay: n('suspect.offered_to_pay'),
    named: n('suspect.named'),
    denied: n('suspect.denied'),
    seenNear: n('suspect.seen_near'),
    gap: n('suspect.gap'),
    firm: n('suspect.firm'),
  },
  constable: { beatFrom: at(num('beat.night_from_hour')), comesAfterMinutesEarly: n('constable.comes_after_minutes_early'), comesAfterMinutesOnBeat: n('constable.comes_after_minutes_on_beat') },
  money: { rent: ECON.rentPence },
  hash: { start: n('hash.start'), times: n('hash.times'), fold: n('hash.fold'), span: n('hash.span') },
};
export const SCHEDULES = {};
export const PEOPLE = {};
