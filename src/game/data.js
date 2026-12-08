// Builds: 8.11.2 TP-05 TP-06.2 L5 7.13 (numbers only in data files, each with its src).
// The one reader of data/tune.json for the simulation. A number missing from the file is a fault at
// start, never a default written in code.
import TUNE from '../../data/tune.json' with { type: 'json' };

const BY_KEY = new Map(TUNE.numbers.map((n) => [n.key, n]));

export function num(key) {
  const row = BY_KEY.get(key);
  if (!row || typeof row.value !== 'number') throw new Error('data/tune.json holds no number called ' + key);
  return row.value;
}
export function text(key) {
  const row = BY_KEY.get(key);
  if (!row || typeof row.value !== 'string') throw new Error('data/tune.json holds no text called ' + key);
  return row.value;
}
// The clock every data file states (his ruling of 24 Nov): real seconds a game hour.
export const REAL_SECONDS_PER_GAME_HOUR = TUNE.clock.realSecondsPerGameHour;
