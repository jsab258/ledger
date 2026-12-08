// The numbers of the system "rivals" (DESIGN 13): plain data, its numbers read from their one home, data/tune.json, where it carries them.
// A3: each number data/tune.json also carries is read from there, its one home (num); the rest stay here for now.
import { num } from '../data.js';
export const TUNE = {
  ladder: ['unnoticed', 'noticed', 'a visit', 'pressure', 'a threat', 'a sit-down'],
  rivals: {
    widow: { name: 'Maureen Jensen', called: 'the Widow', ground: 'the docks', goesAfter: 'his people', eyes: ['lee', 'kevin'], pressure: 'a tax on his drivers at the dock gate', second: 'his least loyal man poached', taxPencePerWeek: 3000 },
    agar: { name: 'Geoffrey Agar', called: 'Mr Agar', ground: 'old money, lawyers and stamps', goesAfter: 'his clean money', eyes: ['susan'], pressure: "a solicitor's letter over the private-hire licence", second: 'an inspection of the cars', feePence: 9000 },
    cammack: { name: 'Danny Cammack', called: 'Cammack', ground: 'the new crew', goesAfter: 'his cover', eyes: ['rita'], pressure: 'trouble on Quay Street that brings heat he did not earn', second: 'a window of his own put in', damagePence: 4000 },
  },
  climbsOnSightingsAtLeast: num('rival.climbs_on_sightings_at_least'), // things one of its people saw or heard, per rung
  learnsHarmlessFromNewsworthy: 0.3, // a harmless act (reads 0 or better) is news to a rival from this newsworthiness up; below it, nothing (the prototype's rivals.js, 20 Nov; moved to data in A2, B-053)
  rungNotSoonerThanGameDays: num('rival.rung_not_sooner_than_game_days'),
  answers: ['pay', 'defy', 'counter with what he knows'],
  fixer: { name: 'Keith Garbutt', readPence: 2000, meetingPence: 5000, trucePence: 20000, truces: num('rival.fixer.truces'), truceLastsGameDays: num('rival.fixer.truce_lasts_game_days') },
  rivalsComeSoonerIfArrangementEndedGameDays: num('rival.rivals_come_sooner_if_arrangement_ended_game_days'),
  sitDown: { underTributePencePerWeek: 6000, underOthersHeldAtRung: num('rival.sit_down.under_others_held_at_rung'), warThreatEveryGameDays: num('rival.sit_down.war_threat_every_game_days') },
  beatSightings: { fleet: 'three of his cars are on the air now', openGround: 'the old arrangement is gone and nobody holds his ground', oldFirmFades: 'the men behind the landing have handed him their end' },
};
export const SCHEDULES = {};
export const PEOPLE = {};
