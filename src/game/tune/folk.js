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
    rainTimes: num('noise.rain_factor'),
    throughWindow: n('sound.through_window'),
    asleep: n('sound.asleep'),
  },
  sure: { noise: n('sure.noise'), shape: n('sure.shape'), mark: n('sure.mark'), face: n('sure.face'), known: n('sure.known'), guess: n('sure.guess'), nameHoldsFrom: n('sure.name_holds_from'), firmHoldsFrom: n('sure.firm_holds_from') },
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
    messageLetters: n('tell.message_letters'),
    carriesAMessageFromRegard: n('tell.carries_a_message_from_regard'),
    carriesNewsAboveMouth: n('tell.carries_news_above_mouth'),
    setsOffAfterMinutes: n('tell.sets_off_after_minutes'),
    setsOffLaterMinutes: n('tell.sets_off_later_minutes'),
    ringsTie: n('tell.rings_tie'),
    ringsFromHour: n('tell.rings_from_hour'),
    ringsUntilHour: n('tell.rings_until_hour'),
    // where there is a telephone: Mickey's (rooms.json), the harbour office and Regent House by their trade; the homes are
    // this branch's word (24 December 2026): the design says only that some have one
    telephones: { rooms: ['mickeys', 'harbour', 'boarding'], homes: ['ada', 'rita', 'hal', 'grace', 'sylvia', 'june'] },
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
    pettyTheft: n('report.petty_theft'),
    assault: n('report.assault'),
    wounding: n('report.wounding'),
    killing: n('report.killing'),
  },
  // the row of the report's scale each deed is read on (2.5.2: damage 0.3; theft up to 0.35, its lowest band 0.15; an
  // assault 0.5; a wounding or a robbery 0.7; a killing 1). A deed with no row is nothing anybody goes to the police over.
  graveness: {
    window_in: 'damage', forced_door: 'damage',
    car_taken: 'theft', broke_in: 'theft', lifted: 'theft', bag_taken: 'theft',
    parcel: 'pettyTheft', pickup: 'pettyTheft', drop: 'pettyTheft', searched: 'pettyTheft', pocket: 'pettyTheft', fenced: 'pettyTheft', took_parcel: 'pettyTheft', trespass: 'pettyTheft',
    threat: 'assault', shove: 'assault', strike: 'assault', collared: 'assault', weapon_out: 'assault', leaned: 'assault',
    weapon_used: 'wounding', knocked: 'wounding', quiet_blow: 'wounding', holdup: 'wounding', hit_and_run: 'wounding', gun_shown: 'wounding', shot_fired: 'wounding',
    kill: 'killing', body_hidden: 'killing',
  },
  // somebody with no file of his own (a passer-by, a shop's keeper): the middle of every dial
  unknown: { temper: { nerve: n('unknown.dial'), greed: n('unknown.dial'), mouth: n('unknown.dial'), law: n('unknown.dial'), grudge: n('unknown.dial') }, regard: n('unknown.regard') },
  yield: { nerveTimes: n('yield.nerve_times'), base: n('yield.base'), menaceTimes: n('yield.menace_times'), shownWeaponAdds: n('yield.shown_weapon_adds') },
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
    quarrel: n('suspect.quarrel'),
    someLad: n('suspect.some_lad'),
    quarrels: ['threat', 'shove', 'strike', 'squareup', 'leaned', 'hard_look', 'weapon_out'],
    quarrelLastsMinutes: n('suspect.quarrel_lasts_minutes'),
    nearWithinMinutes: n('suspect.near_within_minutes'),
    cutShowsAboveHurt: num('code.law.hurt'),
    thinksOverForMinutes: n('suspect.thinks_over_for_minutes'),
    gap: n('suspect.gap'),
    firm: n('suspect.firm'),
  },
  constable: { beatFrom: at(num('beat.night_from_hour')), comesAfterMinutesEarly: n('constable.comes_after_minutes_early'), comesAfterMinutesOnBeat: n('constable.comes_after_minutes_on_beat') },
  money: { rent: ECON.rentPence },
  message: [n('message.news'), n('message.reads'), n('message.crime')], // as a kind of act: how newsworthy, how it reads, how much of a crime
  hash: { start: n('hash.start'), times: n('hash.times'), fold: n('hash.fold'), span: n('hash.span') },
};
export const SCHEDULES = {};
export const PEOPLE = {};
