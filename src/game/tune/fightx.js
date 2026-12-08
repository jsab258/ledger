// The numbers of the system "fightx" (fights above the feel layer; DESIGN 7, A29): plain data, its numbers read from their one home, data/tune.json, where it carries them.
// A3: each number data/tune.json also carries is read from there, its one home (num); the rest stay here for now.
import { num } from '../data.js';
export const TUNE = {
  rungs: ['stare', 'square up', 'threaten', 'shove or grab', 'strike', 'weapon out', 'weapon used', 'kill'],
  mostConfrontationsEndByRung: num('fightx.most_confrontations_end_by_rung'),
  // odds: what each side's count does to the fight (two against one is deadly, three is a beating)
  swingAtOnceAtMost: 2,
  swingsApartRealSeconds: 0.4,
  tellRealSecondsAtLeast: num('fightx.tell_real_seconds_at_least'),
  tellRealSecondsAtMost: num('fightx.tell_real_seconds_at_most'),
  jabLandsRealSeconds: 0.3,
  heavyLandsRealSeconds: 0.7,
  slipTakesRealSeconds: num('fightx.slip_takes_real_seconds'),
  counterWindowRealSeconds: num('fightx.counter_window_real_seconds'), // the first part of his recovery after a slip or a block
  grabHoldsRealSeconds: num('fightx.grab_holds_real_seconds'),
  // hurt each blow does, of a body that goes down at 1
  hurt: { jab: num('fightx.hurt.jab'), heavy: num('fightx.hurt.heavy'), counter: num('fightx.hurt.counter'), weaponBlunt: num('fightx.hurt.weapon_blunt'), weaponBlade: num('fightx.hurt.weapon_blade'), blockedFist: num('fightx.hurt.blocked_fist'), blockedHeavy: num('fightx.hurt.blocked_heavy') },
  blockedHeavyStaggersRealSeconds: num('fightx.blocked_heavy_staggers_real_seconds'),
  // breath, not a bar: mashing empties him in a few jabs, back in a few seconds
  breathEmptyAfterFastJabs: num('fightx.breath_empty_after_fast_jabs'),
  fastJabWithinRealSeconds: num('fightx.fast_jab_within_real_seconds'),
  breathBackRealSeconds: num('fightx.breath_back_real_seconds'),
  emptyBlowsSlowerTimes: num('fightx.empty_blows_slower_times'),
  // nerve: a man gives way when the pressure on him passes his nerve
  nervePressurePerRung: num('fightx.nerve_pressure_per_rung'),
  nervePressurePerExtraManAgainst: num('fightx.nerve_pressure_per_extra_man_against'),
  nervePressurePerHurt: num('fightx.nerve_pressure_per_hurt'),
  nervePressureWeaponShown: num('fightx.nerve_pressure_weapon_shown'),
  nerveWatchedStandsLongerBy: num('fightx.nerve_watched_stands_longer_by'),
  nerveCorneredStandsLongerBy: num('fightx.nerve_cornered_stands_longer_by'),
  // the fall rule: fists never kill; a fall against a kerb, wall or step within 3 s of a blow can, rarely
  fallKillsWithinRealSecondsOfABlow: num('fightx.fall_kills_within_real_seconds_of_ablow'),
  fallKillChance: num('fightx.fall_kill_chance'),
  hardSurfaces: ['kerb', 'wall', 'step'],
  knockedOutRealSecondsAtLeast: 10,
  knockedOutRealSecondsAtMost: 30,
  watchersKeepMetres: 3,
  // things to hand break
  breaksAfterBlows: { chair: num('fightx.breaks_after_blows.chair'), brick: num('fightx.breaks_after_blows.brick'), 'dustbin lid': num('fightx.breaks_after_blows.dustbin_lid'), 'wheel brace': num('fightx.breaks_after_blows.wheel_brace'), bottle: num('fightx.breaks_after_blows.bottle'), plank: num('fightx.breaks_after_blows.plank') },
  carriedUnderTheCoatAtMost: num('fightx.carried_under_the_coat_at_most'),
  // fighter types (A29): how each behaves in the simulated fight
  types: {
    boxer: { guards: 0.7, rushes: 0.2, takes: 1, keepsDistance: false },
    brawler: { guards: 0.1, rushes: 0.8, takes: 1, keepsDistance: false },
    'big man': { guards: 0.3, rushes: 0.3, takes: 1.6, keepsDistance: false },
    knife: { guards: 0.2, rushes: 0.55, takes: 0.9, keepsDistance: true },
  },
  // the simulated fight of the rule tests: a patient fighter reads this share of tells; how often the other man's blow is heavy
  sim: { patientReadsShare: 0.52, hisBlowHeavyShare: 0.45, hisSwingBase: 0.35, mashingTakesTimes: 0.62, emptyTakesTimes: 1.2, emptyRestsShare: 0.25, exchangesAtMost: 400 },
  streetPlaces: ['wall', 'doorway', 'railings', 'car bonnet', 'steps', 'kerb', 'quay edge'],
  beatenBackInControlRealSecondsAtMost: 60,
  kinds: { sparred: [0.1, 0.2, 0], searched_man: [0.5, -0.5, 1], quiet_blow: [0.7, -0.7, 2] },
  quietBlowWithinMetres: num('fightx.quiet_blow_within_metres'),
  quietBlowFromBehindAboveRadians: num('fightx.quiet_blow_from_behind_above_radians'),
  quietBlowDownGameMinutes: 25, // 10 to 30 real seconds at the game's clock
  searchManWithinMetres: num('fightx.search_man_within_metres'),
  sparRounds: num('fightx.spar_rounds'),
  sparFromHour: num('fightx.spar_from_hour'),
  sparUntilHour: num('fightx.spar_until_hour'),
  // who is what kind of fighter in the written fights (A29): no two fights running use the same mix
  typeOf: { lee: 'brawler', dennis: 'big man', wayne: 'knife', ron: 'boxer', kevin: 'brawler', terry: 'boxer', darren: 'brawler', norman: 'big man', shaun: 'brawler' },
  slowerFightsAssistTellTimes: num('fightx.slower_fights_assist_tell_times'), // A6
  fightCameraMetres: 4.4, // band 3.5 to 5.0 (the feel measure of 20 Nov found 5.2)
  refusesToLayHandsOnAge: num('fightx.refuses_to_lay_hands_on_age'), // QUESTIONS 2: the prototype's standing rule
};
export const SCHEDULES = {};
export const PEOPLE = {};
