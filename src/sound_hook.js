// Builds: 5.5.3 5.5.4 5.5.7 SND-TV-WALLS SND-KEYSCENE-PASS 2.1.6 SND-34 SND-35 8.4.1 (C2b, The Hook's sound).
// The sound rules of the Hook, one list that the sound code plays from and that LEDGER.hookSounds() reports:
// the twelve street mixes by hour state and weather, rain, gutter, wind, the quay's placed sources each within its
// own distance, the room tones and wall clock, the television through the walls of lit lived-in homes at night,
// the ferry horn at the timetable's departures, the noon bell and the Sunday bells, the shared reverb's wet level
// at a door (SND-16), and dates in talk from the clock (2.1.6). All numbers come from data/sounds.json,
// data/timetables.json, data/rooms.json, data/map.json and the rules (RULES.light); builder's first values are so
// marked in those files.
import { G } from './state.js';
import SOUNDS from '../data/sounds.json' with { type: 'json' };
import TIMETABLES from '../data/timetables.json' with { type: 'json' };
import ROOMS_DATA from '../data/rooms.json' with { type: 'json' };
import MAP_DATA from '../data/map.json' with { type: 'json' };
import OWED_LINES from '../data/lines/builder-owed.json' with { type: 'json' };
import { RULES } from './rules.js';
import { ROOMS as PROTO_ROOMS } from './map.js';
import { playRow, startRecipeLoop, setLoopLevel, stopRecipeLoop, setRoomWetTarget, playLineSamples, askMake, stopTagged } from './audio.js';

const ROW = new Map((SOUNDS.sound_list || []).map((r) => [r.id, r]));
const REVERBS = new Map((SOUNDS.rooms.reverbs || []).map((r) => [r.room_kind, r]));
const ROOMS_BY_ID = new Map((ROOMS_DATA.rooms || []).map((r) => [r.id, r]));
const MIX_IDS = new Set((SOUNDS.mixes || []).map((m) => m.id));
const MAP_BY_ID = new Map((MAP_DATA.plots || []).map((p) => [p.id, p]));
const CROSSFADE_S = (SOUNDS.rooms.rules && SOUNDS.rooms.rules.crossfade_s) || 0.6;
// C2b attempt 2: the rule numbers live in data/sounds.json sound_rules (moved from here with their src)
const SR = SOUNDS.sound_rules || {};
export const DAY_MIN = 1440;

// ---------- the clock's own reads ----------
export const minuteOfDay = () => {
  const m = ((G.t % DAY_MIN) + DAY_MIN) % DAY_MIN;
  return m;
};
export const hourNow = () => minuteOfDay() / 60;
export const dayIndexNow = () => Math.floor(G.t / DAY_MIN);
export function parseHM(s) {
  const m = /(\d{1,2}):(\d{2})/.exec(String(s || ''));
  return m ? Number(m[1]) * 60 + Number(m[2]) : 0;
}
const STATES = (SOUNDS.hour_states || []).map((h) => {
  const m = /(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/.exec(String(h.hours || ''));
  return { id: String(h.id).replace(/^state_/, ''), from: m ? Number(m[1]) * 60 + Number(m[2]) : 0, to: m ? Number(m[3]) * 60 + Number(m[4]) || 1440 : 1440 };
});
// 5.5.3: the four hour states (early, day, evening, small hours); their hours are data/sounds.json hour_states
export function hourStateNow(min = minuteOfDay()) {
  for (const s of STATES) if (min >= s.from && min < (s.to || 1440)) return s.id;
  return 'day';
}
// the twelve mixes' weather key from the game's one weather record
export function weatherKeyNow() {
  const w = G.weather || {},
    k = w.kind,
    r = w.rain || 0;
  if (k === 'rain' || k === 'heavy') return 'rain';
  if (k === 'drizzle' || k === 'mist') return 'drizzle';
  if (k === 'dry' || k === 'dry_overcast') return 'dry_overcast';
  return r > SR.weather_fallback_rain_above ? 'rain' : r > SR.weather_fallback_drizzle_above ? 'drizzle' : 'dry_overcast';
}
export function mixIdNow() {
  const id = `mix_${hourStateNow()}_${weatherKeyNow()}`;
  return MIX_IDS.has(id) ? id : 'mix_day_dry_overcast';
}

// ---------- rooms and kinds ----------
const PROTO_KINDS = { office: 'office', caff: 'caff', tearoom: 'caff', laund: 'launderette', fish: 'shop', grocer: 'shop', tangs: 'shop', news: 'shop', iron: 'shop', pawn: 'shop', chandler: 'shop', barber: 'shop' };
export function roomKindNow(space) {
  if (!space || space === 'street' || space === 'away') return null;
  const r = ROOMS_BY_ID.get(space);
  if (r) return r.room_kind || null;
  const p = PROTO_ROOMS[space];
  return p ? PROTO_KINDS[p.k] || null : null;
}

// ---------- lit lived-in homes (SND-31; map.json plots with a home's use and a place named) ----------
const HOME_PLOTS = (MAP_DATA.plots || []).filter((p) => (p.use === 'home' || p.use === 'boarding_house') && p.place && Array.isArray(p.outline) && p.outline.length >= 3);
function litWindowHour(h = hourNow()) {
  const L = RULES.light;
  return (h >= L.lateWindowsFromHour && h < L.lateWindowsUntilHour) || h < L.lateWindowsAgainAfterMidnightUntilHour;
}
export function litHomes() {
  if (!litWindowHour()) return [];
  return HOME_PLOTS.map((p) => p.id);
}
function polyDist(x, y, poly) {
  let inside = false,
    best = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0],
      yi = poly[i][1],
      xj = poly[j][0],
      yj = poly[j][1];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    const dx = xj - xi,
      dy = yj - yi,
      l2 = dx * dx + dy * dy;
    let t = l2 ? ((x - xi) * dx + (y - yi) * dy) / l2 : 0;
    t = Math.max(0, Math.min(1, t));
    best = Math.min(best, Math.hypot(x - (xi + t * dx), y - (yi + t * dy)));
  }
  return inside ? 0 : best;
}
function tvActive(x, z) {
  const r = ROW.get('tv_walls_night');
  if (!r) return false;
  const rules = r.rules || {},
    hrs = rules.hours || ['19:00', '23:30'],
    m = minuteOfDay();
  if (!(m >= parseHM(hrs[0]) && m < parseHM(hrs[1]))) return false;
  const within = rules.heard_within_m || 4;
  for (const id of litHomes()) {
    const p = MAP_BY_ID.get(id);
    if (p && polyDist(x, z, p.outline) <= within) return true;
  }
  return false;
}

// ---------- the quay's placed sources (SND-01 / SND-15; place records on data/sounds.json rows) ----------
export function hookPlaces() {
  return (SOUNDS.sound_list || [])
    .filter((r) => r.place)
    .map((r) => ({ id: r.id, x: r.place.x, y: r.place.y, within_m: r.place.within_m, owner: r.place.owner || r.owner }));
}
function placedHoursOk(pl, h) {
  const [a, rawB] = pl.hours || [0, 24];
  if (rawB - a >= 24) return true; // all day (e.g. [0, 24])
  const b = ((rawB % 24) + 24) % 24; // an end past midnight is the next morning (tea_stall [22, 30] = 22:00 to 06:00)
  return b > a ? h >= a && h < b : h >= a || h < b;
}

// ---------- the ferry horn by timetable (SND-35; 2.1.6) ----------
export function hornMinutes(day) {
  const F = TIMETABLES.ferry || {};
  const d = ((Math.floor(day) % 7) + 7) % 7;
  const list = d === 6 ? (F.sun && F.sun.departures_from_hook) || [] : (F.mon_sat && F.mon_sat.departures_from_hook) || [];
  return list.map(parseHM).sort((a, b) => a - b);
}
const HORN_CACHE = new Map();
function hornSet(day) {
  if (!HORN_CACHE.has(day)) HORN_CACHE.set(day, new Set(hornMinutes(day)));
  return HORN_CACHE.get(day);
}

// ---------- one list: what the sound rules have playing at the listener now ----------
// loops: sustained rows ({ id, opts }); ones: one-shot rows repeated while their place holds ({ id, every: game s })
export function soundRulesAt(x, z) {
  const out = { loops: [], ones: [] };
  const t = G.tom || {};
  if (G.story && G.story.phase === 'title') return out;
  if (!t || t.space === 'away') return out;
  const street = !t.space || t.space === 'street',
    m = minuteOfDay(),
    h = m / 60;
  if (street) {
    out.loops.push({ id: 'bed_mixes', opts: { bus: 'street', mix: mixIdNow() } });
    const rain = (G.weather && G.weather.rain) || 0;
    if (rain > SR.rain_light_above_0_1) out.loops.push({ id: 'rain_light', opts: { bus: 'street' } });
    if (rain > SR.rain_gutter_above_0_1) out.loops.push({ id: 'rain_gutter', opts: { bus: 'street' } });
    out.loops.push({ id: 'wind', opts: { bus: 'street' } });
    for (const r of SOUNDS.sound_list || []) {
      const pl = r.place;
      if (!pl || !placedHoursOk(pl, h)) continue;
      const d = Math.hypot(x - pl.x, z - pl.y);
      if (d > pl.within_m) continue;
      if (pl.play_every_game_s) out.ones.push({ id: r.id, every: pl.play_every_game_s });
      else out.loops.push({ id: r.id, opts: { bus: 'street', atten: Math.max(SR.place_atten_min, 1 - d / (pl.within_m * SR.place_atten_spread)) } });
    }
    if (tvActive(x, z)) out.loops.push({ id: 'tv_walls_night', opts: { bus: 'street', atten: SR.tv_walls_atten } });
  } else {
    const kind = roomKindNow(t.space);
    if (kind && ROW.has('tone_' + kind)) out.loops.push({ id: 'tone_' + kind, opts: { bus: 'room' } });
    if (kind === 'office' && ROW.has('office_clock')) out.loops.push({ id: 'office_clock', opts: { bus: 'room' } });
  }
  return out;
}
export function hookSounds() {
  const t = G.tom || {},
    cur = soundRulesAt(t.x, t.z),
    out = [],
    seen = new Set();
  for (const l of cur.loops) {
    if (seen.has(l.id)) continue;
    seen.add(l.id);
    const row = ROW.get(l.id),
      item = { id: l.id };
    if (l.opts && l.opts.mix) item.mix = l.opts.mix;
    if (row && row.owed === true) item.owed = true;
    out.push(item);
  }
  for (const o of cur.ones) {
    if (seen.has(o.id)) continue;
    seen.add(o.id);
    const row = ROW.get(o.id),
      item = { id: o.id };
    if (row && row.owed === true) item.owed = true;
    out.push(item);
  }
  return out;
}

// ---------- the step: loops start, follow Frank and stop by the one list; timed sounds by the game minute ----------
const ACTIVE = new Map(); // key -> { handle, cancelled, atten }; key is the row id, plus the mix id for bed_mixes
let lastMinute = null;
const placedNext = new Map();
const loopKey = (l) => (l.opts && l.opts.mix ? l.id + '|' + l.opts.mix : l.id);
function reconcile(cur) {
  const wanted = new Map();
  for (const l of cur.loops) {
    const k = loopKey(l);
    if (!wanted.has(k)) wanted.set(k, l);
  }
  for (const [k, rec] of [...ACTIVE]) {
    if (wanted.has(k)) continue;
    rec.cancelled = true;
    if (rec.handle) stopRecipeLoop(rec.handle, SR.loop_fade_tau_s);
    ACTIVE.delete(k);
  }
  for (const [k, l] of wanted) {
    const opts = l.opts || {},
      atten = opts.atten == null ? 1 : opts.atten,
      playing = ACTIVE.get(k);
    if (playing) {
      // a placed loop follows Frank: its level moves with his distance while it plays on (C2b attempt 3)
      playing.atten = atten;
      if (playing.handle) setLoopLevel(playing.handle, atten, SR.place_follow_tau_s);
      continue;
    }
    const rec = { handle: null, cancelled: false, atten };
    ACTIVE.set(k, rec);
    askMake(() => {
      if (rec.cancelled || ACTIVE.get(k) !== rec) return;
      rec.handle = startRecipeLoop(l.id, { ...opts, atten: rec.atten });
    });
  }
}
function onMinute(mi) {
  const day = Math.floor(mi / DAY_MIN),
    mod = mi % DAY_MIN;
  if (hornSet(day).has(mod)) askMake(() => playRow('ferry_horn_timetable', 1, { tag: 'timed' }));
  const ST = TIMETABLES.sound_timetable || {};
  if (ST.noon_bell && mod === parseHM(ST.noon_bell.minute)) askMake(() => playRow(ST.noon_bell.sound || 'chapel_bell', 1, { tag: 'timed' }));
  if (((day % 7) + 7) % 7 === 6) {
    for (const w of (ST.chapel_bells && ST.chapel_bells.sunday) || []) {
      if (mod === parseHM(w.rings_from)) askMake(() => playRow('sunday_bells', 1, { tag: 'timed' }));
    }
  }
}
export function soundRulesStep() {
  const t = G.tom;
  if (!t) return;
  const street = !t.space || t.space === 'street';
  const kind = street ? null : roomKindNow(t.space);
  const wet = kind && REVERBS.has(kind) ? REVERBS.get(kind).wet : 0;
  setRoomWetTarget(wet, CROSSFADE_S); // SND-16: the one shared reverb ramps at the door
  if (G.story && G.story.phase === 'title') return;
  if (t.space === 'away') return;
  const cur = soundRulesAt(t.x, t.z);
  reconcile(cur);
  const curMin = Math.floor(G.t);
  if (lastMinute === null) lastMinute = curMin;
  else if (curMin < lastMinute || curMin > lastMinute + 3) {
    // the clock was set: no minute between is sounded, and a timed sound of another minute is stopped
    lastMinute = curMin;
    stopTagged('timed');
  } else if (curMin > lastMinute) {
    for (let mi = lastMinute + 1; mi <= curMin; mi++) onMinute(mi);
    lastMinute = curMin;
  }
  for (const o of cur.ones) {
    const next = placedNext.get(o.id);
    if (next == null || G.t >= next) {
      placedNext.set(o.id, G.t + o.every / 60);
      askMake(() => playRow(o.id, 1));
    }
  }
  for (const id of [...placedNext.keys()]) if (!cur.ones.some((o) => o.id === id)) placedNext.delete(id);
}

// ---------- dates in talk (2.1.6; timetables.json talk.dates_in_talk) ----------
const ONES = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth'];
const CARD = ['nought', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen'];
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export function ordinalWord(n) {
  return n < 20 ? ONES[n] : n === 20 ? 'twentieth' : n === 30 ? 'thirtieth' : (n < 30 ? 'twenty-' : 'thirty-') + ONES[n % 10];
}
const numWord = (n) => (n >= 0 && n < CARD.length ? CARD[n] : String(n));
const FIRST_DAY_MS = Date.UTC(1990, 9, 15); // Monday 15 October 1990
const CHRISTMAS_DAY = 71; // Tuesday 25 December 1990
const TEMPLATES = Object.fromEntries((OWED_LINES.lines || []).map((l) => [l.id, l.template]));
// 2.1.6 / timetables.json talk.dates_in_talk.christmas: the run-up's start and the day the count changes from
// weeks to days, as calendar days from Monday 15 October 1990
const DATES_IN_TALK = (TIMETABLES.talk && TIMETABLES.talk.dates_in_talk) || {};
const dayOfDate = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || ''));
  return m ? Math.round((Date.UTC(+m[1], +m[2] - 1, +m[3]) - FIRST_DAY_MS) / 86400000) : null;
};
const RUNUP_FROM = dayOfDate(DATES_IN_TALK.christmas && DATES_IN_TALK.christmas.talk_starts);
const DAYS_FROM = dayOfDate(DATES_IN_TALK.christmas && DATES_IN_TALK.christmas.say_days_from);
const CHRISTMAS_TALK = DATES_IN_TALK.christmas || {};
export function dateLine({ day, situation } = {}) {
  const d = Number.isInteger(day) ? day : dayIndexNow();
  const date = new Date(FIRST_DAY_MS + d * 86400000);
  const left = CHRISTMAS_DAY - d;
  const tokens = {
    date_said: 'the ' + ordinalWord(date.getUTCDate()),
    weekday: WEEKDAYS[((d % 7) + 7) % 7],
    weeks_to_christmas: numWord(Math.floor(left / 7)),
    days_to_christmas: numWord(left),
  };
  let template;
  if (situation === 'weekday_hook') template = TEMPLATES.weekday_hook;
  else if (situation === 'christmas_runup') template = d >= RUNUP_FROM && d < DAYS_FROM ? TEMPLATES.christmas_runup_weeks : TEMPLATES.christmas_runup_days;
  else template = TEMPLATES.date_today;
  template = String(template || '');
  const text = template.replace(/\{(\w+)\}/g, (m, k) => (tokens[k] != null ? tokens[k] : m));
  return { template, tokens, text };
}

// 2.1.6 / talk.dates_in_talk: the situations a person may mention on a calendar day (date and weekday always;
// the run-up to Christmas from 12 November to Christmas Day; data/timetables.json)
export function talkDateSituations(day) {
  const sits = ['date_today', 'weekday_hook'];
  if (RUNUP_FROM != null && DAYS_FROM != null && day >= RUNUP_FROM && day <= CHRISTMAS_DAY) sits.push('christmas_runup');
  return sits;
}
export const christmasShareDivisor = (day) =>
  day >= DAYS_FROM ? CHRISTMAS_TALK.shared_christmas_lines_share_one_in_days : CHRISTMAS_TALK.shared_christmas_lines_share_one_in_weeks;
// the day that share is counted from: "of the shared lines from 12 Nov", then "from 12 Dec"; null before the run-up
export const christmasShareFrom = (day) => (day >= DAYS_FROM ? DAYS_FROM : day >= RUNUP_FROM ? RUNUP_FROM : null);
// the day's first such line comes within so many answers of small talk that may carry one, and so many go by after it
export const DATE_WITHIN_ANSWERS = DATES_IN_TALK.said_within_answers;
export const DATE_ANSWERS_BETWEEN = DATES_IN_TALK.answers_between;
// 3.6.3 (ruled): no shared street line twice in one real hour anywhere, here in game minutes on the game's own clock
export const SHARED_LINE_RESTS_MIN =
  (TIMETABLES.talk.shared_line_again_anywhere_after_real_hours * 3600 * 60) / RULES.time.realSecondsPerGameHour;

// ---------- a spoken line's samples by the road an arrived voice file takes (SND-24; 4.13) ----------
export function playLine(o) {
  return playLineSamples(o || {});
}
