// C5 builder's check (not an oracle): the look's pure maths in src/render/look.js against light-weather.json's own
// hourly rows (three anchor days, 132 rows): the sun's elevation (NOAA), the state, and the exposure pin curve.
// Run: node test/builder/C5/look-maths.mjs   (exit 0 when every row agrees)
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const src = readFileSync(join(REPO, 'src', 'render', 'look.js'), 'utf8');
const LW = JSON.parse(readFileSync(join(REPO, 'data', 'light-weather.json'), 'utf8'));
const TUNE = JSON.parse(readFileSync(join(REPO, 'data', 'tune.json'), 'utf8'));
const LOOK = JSON.parse(readFileSync(join(REPO, 'data', 'look.json'), 'utf8')); // the look's rows (B-115)
const num = (k) => TUNE.numbers.concat(LOOK.numbers).find((n) => n.key === k).value;
const cut = (from, to) => src.slice(src.indexOf(from), src.indexOf(to)).replace(/export function/g, 'function');
const body = [
  cut('export function curveAt', '// The sun\'s centre elevation'),
  cut('function daysFromCivil', '// light-weather.json\'s state at'),
  cut('export function stateOf', '// The grade now applied'),
].join('\n');
const make = new Function('calendar', 'location', 'G', 'SUNSET', 'NAUTICAL', 'SMALL_UNTIL', 'BST_ENDS_DAY', 'BST_ENDS_HOUR', body + '\nreturn { curveAt, sunElevation, stateOf };');
const { curveAt, sunElevation, stateOf } = make(LW.calendar, LW.location, { t: 0 }, num('look.sunset_elevation_deg'), num('look.nautical_elevation_deg'), num('look.small_hours_until_game_hour'), num('look.bst_ends_story_day'), num('look.bst_ends_game_hour'));
const day0 = Date.UTC(1990, 9, 15);
const misses = [];
let rows = 0, worstElev = 0, worstPin = 0;
for (const a of LW.hourly) {
  const [y, m, d] = a.date.split('-').map(Number);
  const dayN = Math.round((Date.UTC(y, m - 1, d) - day0) / 86400000);
  for (const r of a.rows) {
    rows++;
    const [hh, mm] = r.time.split(':').map(Number);
    const t = dayN * 1440 + hh * 60 + mm;
    const e = sunElevation(t);
    worstElev = Math.max(worstElev, Math.abs(e - r.sun_elevation_deg));
    if (Math.abs(e - r.sun_elevation_deg) > 0.05) misses.push(`${r.id}: elevation ${e.toFixed(3)}, the row ${r.sun_elevation_deg}`);
    const st = stateOf(r.sun_elevation_deg, hh + mm / 60);
    if (r.state && st !== r.state.replace(/^state_/, '')) misses.push(`${r.id}: state ${st}, the row ${r.state}`);
    const pin = curveAt(LW.elevation_keys.curves.exposure_pin, r.sun_elevation_deg);
    worstPin = Math.max(worstPin, Math.abs(pin - r.exposure_pin) / r.exposure_pin);
    if (Math.abs(pin - r.exposure_pin) > 0.01 * r.exposure_pin + 0.002) misses.push(`${r.id}: pin ${pin.toFixed(3)}, the row ${r.exposure_pin}`);
  }
}
console.log(JSON.stringify({ check: 'C5 look maths', pass: misses.length === 0, rows, worstElevDeg: +worstElev.toFixed(4), worstPinShare: +worstPin.toFixed(4), misses: misses.slice(0, 20) }));
process.exit(misses.length ? 1 : 0);
