// Builds: L5 TP-08.3 R23 (the save's version and its converters, version 6 by B4; R23: what a person holds, agreed or saw is
// carried across versions by the converter for the save's version, and a save with no converter is refused).
// A save names its version. An older save is brought forward one version at a time by the converter for
// its version; a save with no converter is refused, never guessed at. Pure data in, pure data out: no
// clock, no chance, no page, so the migration test runs it under Node (test/builder/a1_save_migration.mjs).
export const SAVE_VERSION = 6;

// 4 to 5 (A1): a version 5 save also holds every person's place and walk (people: one record a person,
// src/people_save.js) and the clock's place (clock: the seed, the tick and how many draws each stream of
// chance has made, src/game/time.js) and the street's traffic (traffic: the timers and each moving car,
// src/drive.js). A version 4 save holds none of the three. Its people are put where their timetables say,
// as version 4 did on every load, its clock is set from the saved game minute with every stream at its
// start, and its street starts with no car moving.
// 5 to 6 (B4): a version 6 save also holds the fight (fight: src/fight.js fightState). A version 5 save made in the
// middle of one held its people in it but not the fight, so after a load nobody would ever let them go: a man in the
// fight or in Frank's hold goes free, and one put down by it, whose time to get up was on the fight's own clock or not
// yet set, gets up as the week goes on. Its hurts, deeds and memories stand.
const CONVERTERS = {
  4: (o) => {
    o.people = null;
    o.clock = null;
    o.traffic = null;
    o.v = 5;
    return o;
  },
  5: (o) => {
    o.fight = null;
    for (const r of Object.values(o.people || {})) {
      if (r.fight || r.held) Object.assign(r, { fight: null, held: false, hold: false, goalKey: '' });
      if (r.upAt != null) r.upAt = 0;
      else if (r.down && !r.dead && !r.downT) r.downT = o.t;
    }
    o.v = 6;
    return o;
  },
};
export const CONVERTS_FROM = Object.keys(CONVERTERS).map(Number);

// The save as this build reads it, or null when it cannot be read (no version, or none we can convert).
export function convertSave(o) {
  if (!o || typeof o !== 'object' || !Number.isInteger(o.v)) return null;
  let turns = 0;
  while (o.v !== SAVE_VERSION) {
    const step = CONVERTERS[o.v];
    if (!step || turns++ > CONVERTS_FROM.length) return null;
    o = step(o);
  }
  return o;
}
