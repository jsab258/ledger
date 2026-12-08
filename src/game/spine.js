// Builds: TP-03.1 TP-03.2 TP-03.3 TP-03.4 TP-03.5 TP-03.7 9.13.2 (A3, the data spine; numbers only in data files, each
// with its src). The game's one reader of the data homes in data/ (map, rooms, places, timetables, police, crowd,
// vehicles, the texts, sounds, cast and people, ties, routines, lines, jobs, fares, verbs, obligations, labels, cover,
// happenings, side stories, letters and print; data/tune.json is read by data.js). Every file is bundled with the
// game (spine_files.js) and checked at start; SPINE holds each by its path under data/. The system that first uses a
// home adds its reader here (a missing file a fault at start, never a default written in code); a lines bank split
// for the file cap (lines/shared-street.json, then -2.json) is read as one bank, its parts in order.
import { FILES } from './spine_files.js';
import { REAL_SECONDS_PER_GAME_HOUR } from './data.js';

export const SPINE = FILES;

// The start check: every data file but a person's states the clock of data/tune.json (his ruling of 24 Nov), and every
// person file its src (the frozen validator's reading of both, kept so a file broken after the build still shows).
export function spineFaults() {
  const out = [];
  for (const [rel, d] of Object.entries(FILES)) {
    if (d && typeof d === 'object' && !('id' in d)) {
      const c = d.clock && d.clock.realSecondsPerGameHour;
      if (c !== REAL_SECONDS_PER_GAME_HOUR) out.push('data: ' + rel + ' is not on the game hour of data/tune.json');
    }
    if (d && typeof d === 'object' && 'id' in d && !d.src) out.push('data: ' + rel + ' has no src');
  }
  return out;
}
