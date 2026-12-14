// Builds: TP-03.x (A3: numbers only in data files, each with its src); J25 (review 6 finding 2).
// Guards the law's data rows: each tuning number is named for what it tunes, its src names the current
// lines of src/game/law.js that use it, and DS Ellis's stage and owed-step identifiers stay in code as
// named constants (never tunables in data/tune.json). Also checks the 27 tuning values are unchanged.
//   node test/builder/j25_law_rows.mjs [--root DIR]
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const HERE = path.dirname(url.fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const rootArg = args.includes('--root') ? args[args.indexOf('--root') + 1] : null;
const REPO = rootArg ? path.resolve(rootArg) : path.resolve(HERE, '..', '..');

const EXPECTED = {
  ellis_sign_talk_hostile_regard_limit: 0.5,
  beat_heard_range_factor: 1.5,
  beat_step_interval_real_seconds: 0.55,
  beat_steps_volume_floor: 0.05,
  beat_steps_volume_max: 0.6,
  challenge_bloodied_hurt_above: 0.5,
  challenge_shout_subtitle_seconds: 3,
  challenge_shout_volume: 0.6,
  chase_unseen_pause_after_real_seconds: 0.6,
  chase_out_of_sight_metres: 99,
  chase_lost_spot_arrive_game_minutes: 30,
  spot_far_from_tom_metres: 60,
  spot_officer_speed_margin_factor: 1.25,
  spot_officer_arrive_within_metres: 3,
  spot_look_about_view_metres: 9,
  spot_look_about_turn_radians: 0.02,
  spot_notice_view_metres: 30,
  scene_tell_seconds: 7,
  traffic_stop_cooldown_game_minutes: 30,
  car_chase_trail_max_points: 4000,
  car_chase_trail_drop_points: 2000,
  car_chase_out_of_sight_metres: 40,
  office_search_from_hour: 9,
  office_search_until_hour: 17,
  challenged_never_ago_game_minutes: 1000000000,
  stopped_never_ago_game_minutes: 1000000000,
  deeds_kept_max: 60,
};
const OLD_MECHANICAL = [
  'ang', 'beat_heard_within_metres', 'car_chase', 'challenged_t', 'd_1p25', 'd_3', 'hour_now_17',
  'hour_now_9', 'hurt', 'hyp', 'in_view_arg_1_30', 'in_view_arg_1_9', 'length_4000', 'length_60',
  'max_arg_0', 'max_arg_1', 'metres_40', 'metres_99', 'regard', 'sfx_shout_arg_1', 'splice_arg_1',
  'step_t', 'stopped_t', 'sub_the_constable_arg_3', 't', 'tell_arg_2', 'unseen',
];

const tune = JSON.parse(fs.readFileSync(path.join(REPO, 'data', 'tune.json'), 'utf8')).numbers;
const lawSrc = fs.readFileSync(path.join(REPO, 'src', 'game', 'law.js'), 'utf8');
const lawLines = lawSrc.split(/\r?\n/);
const fails = [];

const namesWhatItTunes = (suffix) => /^[a-z][a-z0-9_]*$/.test(suffix) && !/_arg_\d/.test(suffix) && !/\d/.test(suffix) && suffix.split('_').length >= 3;

const lawRows = tune.filter((r) => typeof r.key === 'string' && r.key.startsWith('code.law.'));
const byKey = new Map(tune.map((r) => [r.key, r]));

// 1. identifiers are not tunables
for (const forbidden of ['code.law.stage', 'code.law.owed']) {
  if (byKey.has(forbidden)) fails.push(`identifier tunable present in data/tune.json: ${forbidden}`);
}
if (/num\(\s*['"]code\.law\.(stage|owed)['"]\s*\)/.test(lawSrc)) fails.push('law.js still reads code.law.stage or code.law.owed through num()');

// 2. every old mechanical name is gone, every new name says what it tunes
const oldPresent = OLD_MECHANICAL.filter((s) => byKey.has('code.law.' + s));
for (const k of oldPresent) fails.push(`mechanical row name still present: code.law.${k}`);
const seenSuffix = new Set();
// constant per tuning key from law.js
const constOfKey = new Map();
for (const m of lawSrc.matchAll(/const\s+(N_[A-Z0-9_]+)\s*=\s*num\(\s*['"]code\.law\.([a-z0-9_]+)['"]\s*\)/g)) constOfKey.set(m[2], m[1]);

for (const r of lawRows) {
  const suffix = r.key.slice('code.law.'.length);
  if (seenSuffix.has(suffix)) fails.push(`duplicate code.law row: ${r.key}`);
  seenSuffix.add(suffix);
  if (!namesWhatItTunes(suffix)) fails.push(`row name does not say what it tunes: ${r.key}`);
  if (!constOfKey.has(suffix)) fails.push(`row is not read from src/game/law.js: ${r.key}`);
  if (!r.unit) fails.push(`${r.key} has no unit`);
  if (!(suffix in EXPECTED)) fails.push(`unexpected code.law row: ${r.key}`);
  else if (r.value !== EXPECTED[suffix]) fails.push(`${r.key} value changed: ${r.value}, expected ${EXPECTED[suffix]}`);
  // src names current line(s) of law.js that use the row's constant
  const m = /src\/game\/law\.js:([0-9,]+)/.exec(r.src || '');
  if (!m) fails.push(`${r.key}: src names no src/game/law.js line`);
  else {
    const constName = constOfKey.get(suffix);
    for (const n of m[1].split(',').map(Number)) {
      const line = lawLines[n - 1];
      if (!line) fails.push(`${r.key}: src line ${n} is outside src/game/law.js`);
      else if (constName && !line.includes(constName)) fails.push(`${r.key}: src line ${n} does not use ${constName}`);
    }
  }
}
for (const k of Object.keys(EXPECTED)) if (!byKey.has('code.law.' + k)) fails.push(`missing code.law row: ${k}`);
for (const suffix of constOfKey.keys()) if (!byKey.has('code.law.' + suffix)) fails.push(`law.js reads a row absent from tune.json: code.law.${suffix}`);

// 3. DS Ellis's stage and owed-step identifiers live in code as named constants beside their siblings
const consts = new Map();
for (const m of lawSrc.matchAll(/const\s+(ELLIS_(?:STAGE|OWED)_[A-Z0-9_]+)\s*=\s*([^;]+);/g)) {
  const expr = m[2].trim();
  let val = null;
  if (/^\d+$/.test(expr)) val = Number(expr);
  else {
    const mm = /^([A-Z][A-Z0-9_]*)\s*\+\s*(\d+)$/.exec(expr);
    if (mm && consts.has(mm[1])) val = consts.get(mm[1]) + Number(mm[2]);
  }
  if (val !== null) consts.set(m[1], val);
}
const IDENTIFIERS = {
  ELLIS_STAGE_ASKING_ROUND: { value: 1, field: 'stage' },
  ELLIS_STAGE_INVESTIGATING: { value: 2, field: 'stage' },
  ELLIS_STAGE_MANHUNT: { value: 3, field: 'stage' },
  ELLIS_OWED_BODY: { value: 2, field: 'owed' },
  ELLIS_OWED_WITNESSED_KILLING: { value: 3, field: 'owed' },
};
for (const [name, want] of Object.entries(IDENTIFIERS)) {
  if (!consts.has(name)) fails.push(`named constant missing from law.js: ${name}`);
  else if (consts.get(name) !== want.value) fails.push(`${name} is ${consts.get(name)}, expected ${want.value}`);
  const re = new RegExp('f\\.' + want.field + '\\s*===\\s*' + name + '\\b');
  if (!re.test(lawSrc)) fails.push(`law.js does not compare f.${want.field} to ${name}`);
}
// no stage constant compared to owed, or owed constant to stage
for (const m of lawSrc.matchAll(/f\.(stage|owed)\s*===?\s*(ELLIS_(?:STAGE|OWED)_[A-Z0-9_]+)/g)) {
  const want = IDENTIFIERS[m[2]];
  if (want && want.field !== m[1]) fails.push(`law.js compares f.${m[1]} to ${m[2]} (a ${want.field} constant)`);
}
for (const m of lawSrc.matchAll(/f\.(stage|owed)\s*===?\s*(\d+)/g)) fails.push(`law.js compares f.${m[1]} to bare number ${m[2]}`);
if (/\bN_STAGE\b|\bN_OWED\b/.test(lawSrc)) fails.push('law.js still holds N_STAGE or N_OWED');

if (fails.length) {
  console.error('FAIL j25_law_rows (' + fails.length + '):');
  for (const f of fails.slice(0, 40)) console.error('  - ' + f);
  process.exit(1);
}
console.log(`PASS j25_law_rows: ${lawRows.length} law tuning rows named, sourced and unchanged; stage and owed identifiers named in code`);
