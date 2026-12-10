// Builds: 4.8 2.1.4 (the weather by the data: the day's type, its spells and its bright spells drawn from the run's
// seed and the day number; the road's one wetness value wetting and drying at the data's rates; puddles filling and
// draining). Every number is a row of data/light-weather.json weather (day_types, spells, bright_spell, wet_road, the
// profiles) or of its days (sunrise and sunset by the date).
// The day is a pure function of the seed and the day number (day_types.how, radio_forecast.how): nothing of it is
// saved, a reload never rerolls it, and a forecast read tomorrow's plan with the same function. What is saved is the
// weather's record as it stands (G.weather: kind, rain, mist, wet, puddles, brightSpell, next), stepped here.
// A game day runs from day_types.draw_at (05:00) to the next. Its spells are drawn one after another from the day
// type's hour shares, each spell_game_minutes long; a draw of the profile already standing lengthens its spell, so
// the hours of a day keep the data's shares (decision line B-137). Monday opens as spells.opening_weather says, for
// first_change_after_game_minutes; then the day's own plan stands.
// A bright spell opens by day in two ways (bright_spell.opens_only_when): where rain or drizzle gives way to dry
// overcast, by chance_per_rain_to_dry_change; and on a dry day by chance_per_dry_day, at a minute drawn inside
// dry_day_open_window. It lasts length_game_minutes, never past sunset or the dry sky it needs, never two at once,
// at most max_per_game_day.
import LW from '../../data/light-weather.json' with { type: 'json' };
import { num } from './data.js';
import { drawFor, seedNow, START_GAME_MINUTE } from './time.js';

const WX = LW.weather,
  SP = WX.spells,
  BS = WX.bright_spell,
  ROAD = WX.wet_road;
const DAY = num('clock.game_minutes_per_day'),
  HOUR = num('clock.game_minutes_per_hour');
const ymd = (iso) => iso.split('-').map(Number);
const utc = (iso, add = 0) => {
  const [y, m, d] = ymd(iso);
  return Date.UTC(y, m - 1, d + add);
};
const DAY_MS = utc(LW.calendar.starts, 1) - utc(LW.calendar.starts);
const dayOfDate = (iso) => Math.round((utc(iso) - utc(LW.calendar.starts)) / DAY_MS);
const minOf = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * HOUR + m;
};
const PROFILE = new Map(WX.profiles.map((p) => [p.id, p]));
const TABLE = new Map(WX.wet_street_table.map((r) => [r.weather, r]));
const PERIODS = WX.weights_by_period.map((p) => ({ to: dayOfDate(p.to), weights: p.day_type_weights }));
const SHARES = WX.day_types.hour_shares_within_day;
const DRAW_AT = minOf(WX.day_types.draw_at);
const SUN = LW.days.map((d) => ({ rise: minOf(d.sunrise), set: minOf(d.sunset) }));
const DRY = 'dry_overcast';
export const OPENING_UNTIL = START_GAME_MINUTE + SP.first_change_after_game_minutes;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const last = (a) => a[a.length - 1];

// one key of a table of weights, by a draw u in [0, 1)
function pickBy(weights, u) {
  const keys = Object.keys(weights).filter((k) => weights[k] > 0);
  let x = u * keys.reduce((s, k) => s + weights[k], 0);
  for (const k of keys) {
    x -= weights[k];
    if (x < 0) return k;
  }
  return last(keys);
}

// The plan of game day gd (0: the day that begins on the calendar's first morning): its type, its spells
// [{from, to, profile}] in game minutes and its bright spells [{from, to, how}]. Kept by seed and day.
const PLANS = new Map();
export function dayPlan(gd) {
  const key = seedNow() + '/' + gd;
  let p = PLANS.get(key);
  if (p) return p;
  const from = gd * DAY + DRAW_AT,
    to = from + DAY,
    r = drawFor('weather/day/' + gd),
    period = PERIODS.find((q) => gd <= q.to) || last(PERIODS),
    type = pickBy(period.weights, r.next()),
    spells = [];
  for (let t = from; t < to; ) {
    const profile = pickBy(SHARES[type], r.next()),
      end = Math.min(to, t + r.range(SP.spell_game_minutes[0], SP.spell_game_minutes[1])),
      standing = last(spells);
    if (standing && standing.profile === profile) standing.to = end;
    else spells.push({ from: t, to: end, profile });
    t = end;
  }
  // the bright spells: every draw is made whether or not it is used, so one day's draws never shift with its spells
  const b = drawFor('weather/bright/' + gd),
    sun = SUN[clamp(gd, 0, SUN.length - 1)],
    rise = gd * DAY + sun.rise,
    set = gd * DAY + sun.set,
    [w0, w1] = BS.dry_day_open_window.map(minOf),
    dryDay = { open: b.next() < BS.chance_per_dry_day, at: gd * DAY + w0 + b.next() * (w1 - w0), len: b.range(BS.length_game_minutes[0], BS.length_game_minutes[1]) },
    asked = [];
  for (let i = 1; i < spells.length; i++) {
    const opens = b.next() < BS.chance_per_rain_to_dry_change,
      len = b.range(BS.length_game_minutes[0], BS.length_game_minutes[1]);
    if (opens && spells[i].profile === DRY) asked.push({ at: spells[i].from, len, how: 'after_rain' });
  }
  if (type === 'dry_day' && dryDay.open) asked.push({ at: dryDay.at, len: dryDay.len, how: 'dry_day' });
  asked.sort((x, y) => x.at - y.at);
  const bright = [];
  for (const c of asked) {
    if (bright.length >= BS.max_per_game_day) break;
    const sky = spells.find((s) => c.at >= s.from && c.at < s.to),
      end = sky ? Math.min(c.at + c.len, set, sky.to) : 0;
    if (!sky || sky.profile !== DRY || c.at < rise || end <= c.at) continue;
    if (bright.length && c.at < last(bright).to) continue;
    bright.push({ from: c.at, to: end, how: c.how });
  }
  p = { day: gd, type, spells, bright };
  PLANS.set(key, p);
  return p;
}

// The weather at game minute t: the profile standing, whether a bright spell is lit, the day's type and the minute
// of the next change.
export function weatherAt(t) {
  if (t < OPENING_UNTIL) return { profile: SP.opening_weather, brightSpell: false, dayType: null, until: OPENING_UNTIL };
  const p = dayPlan(Math.floor((t - DRAW_AT) / DAY)),
    spell = p.spells.find((s) => t < s.to) || last(p.spells),
    lit = p.bright.some((s) => t >= s.from && t < s.to);
  let until = spell.to;
  for (const s of p.bright) for (const edge of [s.from, s.to]) if (edge > t && edge < until) until = edge;
  return { profile: spell.profile, brightSpell: lit, dayType: p.type, until };
}

// The saved record's kind keeps the names the game's readers know (the prototype's: dry, drizzle, rain); a kind of
// an older save that no ruling keeps (mist, heavy: no fog, decision 46) reads as the nearest profile.
const KIND = { dry_overcast: 'dry', drizzle: 'drizzle', rain: 'rain' };
const PROFILE_OF = { dry: DRY, drizzle: 'drizzle', rain: 'rain', mist: DRY, heavy: 'rain', dry_overcast: DRY };
export const profileOfKind = (kind) => PROFILE_OF[kind] || DRY;

// the road's drying rate a game hour at clock minute m of the day (wet_road.drying: the traffic peaks, the day, the night)
const D = ROAD.drying,
  PEAKS = D.traffic_peak_hours.map((s) => s.split('-').map(minOf)),
  DAY_HOURS = D.day_hours.split('-').map(minOf);
const dryRate = (m) => (PEAKS.some(([a, b]) => m >= a && m < b) ? D.per_game_hour.traffic_peak_day : m >= DAY_HOURS[0] && m < DAY_HOURS[1] ? D.per_game_hour.day : D.per_game_hour.night);

// One step of dm game minutes ending at minute t on the saved record w. The kind, the bright spell and the next
// change are the day's plan at t, unless the weather is held: the title screen sets the next change beyond the
// calendar's end, and its evening's weather then stands as it is. Rain and mist
// settle toward the profile's over spells.settle_game_minutes; the road wets in rain (to the top of its range) and in
// drizzle (to the drizzle profile's wetness), and dries under a dry sky to the damp floor, bright_spell.drying_mult
// times as fast in a bright spell; puddles fill in rain and, to drizzle_cap, in drizzle, and drain under a dry sky.
export function weatherStep(w, t, dm) {
  const held = w.next - t > DAY * LW.calendar.days_listed;
  if (!held) {
    const now = weatherAt(t);
    w.kind = KIND[now.profile];
    w.brightSpell = now.brightSpell;
    w.next = now.until;
  }
  const id = profileOfKind(w.kind),
    p = PROFILE.get(id),
    k = clamp(dm / SP.settle_game_minutes, 0, 1),
    W = ROAD.wetting,
    P = ROAD.puddles,
    [lo, hi] = ROAD.wetness_range,
    cap = PROFILE.get('drizzle').wetness_target;
  w.rain += (p.rain_level - w.rain) * k;
  w.mist += (p.mist - w.mist) * k;
  if (w.puddles == null) w.puddles = TABLE.get(id).puddle_level; // a save from before puddles were kept, or a new week
  if (id === 'rain') {
    w.wet = Math.min(hi, w.wet + dm * W.rain_per_game_minute);
    w.puddles = Math.min(P.level_range[1], w.puddles + dm * P.fill_per_game_minute_rain);
  } else if (id === 'drizzle') {
    if (w.wet < cap) w.wet = Math.min(cap, w.wet + dm * W.drizzle_per_game_minute);
    if (w.puddles < P.drizzle_cap) w.puddles = Math.min(P.drizzle_cap, w.puddles + dm * P.fill_per_game_minute_drizzle);
  } else {
    w.wet -= (dm / HOUR) * dryRate(((t % DAY) + DAY) % DAY) * (w.brightSpell ? BS.drying_mult : 1);
    w.puddles -= (dm / HOUR) * P.drain_per_game_hour;
    if (w.puddles < P.gone_below) w.puddles = P.level_range[0];
  }
  w.wet = clamp(w.wet, Math.max(lo, ROAD.damp_floor), hi);
}
