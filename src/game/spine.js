// Builds: TP-03.1 TP-03.2 TP-03.3 TP-03.4 TP-03.5 TP-03.7 9.13.2 (A3, the data spine; numbers only in data files, each
// with its src). The game's one reader of the data homes in data/ (map, rooms, places, timetables, police, crowd,
// vehicles, the texts, sounds, cast and people, ties, routines, lines, jobs, fares, verbs, obligations, labels, cover,
// happenings, side stories, letters and print; data/tune.json is read by data.js). Every file is bundled with the
// game as its text (spine_files.js; tune.json and fares.json come through data.js and tune/fares.js), so the page
// pays a string and not 4 MB of object literals before its title, and each is parsed once on first use. The system
// that first uses a home adds its reader here (a missing file a fault at start, never a default written in code); a
// lines bank split for the file cap (lines/shared-street.json, then -2.json) is read as one bank, its parts in order.
// Nothing here is offered to presentation alone: the town's drawing (src/render/maptown.js) reads the texts of
// map.json and rooms.json on its own side, so every export of this file is one the game itself calls (A2: dead rules).
import { TEXTS } from './spine_files.js';
import { REAL_SECONDS_PER_GAME_HOUR } from './data.js';

const READ = new Map();
// A data file by its path under data/, parsed once on first use (it travels in the bundle as its text).
function readData(rel) {
  if (!READ.has(rel)) READ.set(rel, JSON.parse(TEXTS[rel]));
  return READ.get(rel);
}

// The start check: every data file but a person's states the clock of data/tune.json (his ruling of 24 Nov), and every
// person file its src (the frozen validator's reading of both, kept so a file broken after the build still shows).
export function spineFaults() {
  const out = [];
  for (const rel of Object.keys(TEXTS)) {
    let d = null;
    try {
      d = readData(rel);
    } catch (e) {
      out.push('data: ' + rel + ' is not JSON');
      continue;
    }
    if (d && typeof d === 'object' && !('id' in d)) {
      const c = d.clock && d.clock.realSecondsPerGameHour;
      if (c !== REAL_SECONDS_PER_GAME_HOUR) out.push('data: ' + rel + ' is not on the game hour of data/tune.json');
    }
    if (d && typeof d === 'object' && 'id' in d && !d.src) out.push('data: ' + rel + ' has no src');
  }
  return out;
}

// B4 (1.3.12's five fighter kinds, CS-04): the kind of fighter a named person is (data/people/ID.json fight_kind), by the
// name the town knows him by; undefined for one with none.
let KINDS = null;
export function fightKindOf(name) {
  if (!KINDS) {
    KINDS = new Map();
    for (const rel of Object.keys(TEXTS))
      if (rel.startsWith('people/')) {
        const d = readData(rel);
        if (d.name && d.fight_kind) KINDS.set(d.name, d.fight_kind);
      }
  }
  return KINDS.get(name);
}

// How a second mouth turns his words (data/retold.json), for game/sentword.js.
export const retoldWords = () => readData('retold.json');
// Every person's file (data/people/ID.json) and the ties between them (data/ties.json: [a, b, strength 0 to 1, where they
// meet]), for game/people.js.
export const personFiles = () => Object.keys(TEXTS).filter((rel) => rel.startsWith('people/')).map(readData);
// The ones the file left out because the two never met by their timetables are ties too: bodies meet where they meet.
export const tieRows = () => readData('ties.json').ties.concat(readData('ties.json').dropped_never_meet);

// A6 (8.11.3's depth audit; R23): the version of every data file the page carries, so a save names the content it
// was made with. A file that states a version of its own names it; the job, person and side-story files state none,
// so the data pack's version (data/tune.json's, read by the caller) stands for them until each file has its own.
export function contentVersions(pack) {
  const out = {};
  for (const rel of Object.keys(TEXTS)) {
    let v = pack;
    try {
      const d = readData(rel);
      const ver = d && d.version;
      if ((typeof ver === 'string' && ver !== '') || typeof ver === 'number') v = ver;
    } catch (e) {
      /* a file that will not parse is a fault at start (spineFaults); the pack's version stands here */
    }
    out['data/' + rel] = v;
  }
  return out;
}
