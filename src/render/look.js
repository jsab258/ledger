// Builds: 5.4.1 5.4.3 5.12.2 5.10 (C5, the grade and the light); LOOK-F01-SUN LOOK-F01-POST (C5b: the sun's bearing,
// the bright spell's light and exposure, the kinds view's switch). The look's state: the exposure pin, eye adaptation
// and the colour grade, read from data/light-weather.json (the pin's curve by the sun's elevation, colour_grade by
// state and by weather) and from the look rows of data/tune.json. Presentation only: nothing here is game state and
// nothing is saved. Eye adaptation advances with the logic step (lookStep), never with the frame's own time, and is
// fed by the picture's 7 by 5 grid measured on a drawn frame (effects.js). The pin was his ruling of 29 Oct (one stop
// darker, never brightened); by his ruling of 15 Dec 21:18 the day stands half a stop over it (dayLift). Outdoors
// adaptation may darken the street but never lifts it above the pin.
import LW_TEXT from '../../data/light-weather.json' with { type: 'text' };
import LOOK_TEXT from '../../data/look.json' with { type: 'text' };
import { num } from '../game/data.js';
import { G } from '../state.js';
import { nightF } from '../seeing.js';
import { COLOUR_FILTER, axChoice } from '../ax_options.js';

const LW = JSON.parse(LW_TEXT);
// data/look.json: the look's numbers beyond tune.json's cap (B-112). A number missing from the file is a fault at
// start, never a default written here.
const LOOK_ROWS = new Map(JSON.parse(LOOK_TEXT).numbers.map((n) => [n.id, n.value]));
export function lookNum(id) {
  if (!LOOK_ROWS.has(id)) throw new Error('data/look.json holds no number called ' + id);
  return LOOK_ROWS.get(id);
}
// C5b: the tones a surface is drawn from (rows look.colour.NAME_*), in the file's order, as hex colours
const hex3 = (v) => '#' + v.map((c) => Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, '0')).join('');
export const lookHex = (id) => hex3(lookNum(id));
export const lookTones = (name) => [...LOOK_ROWS.keys()].filter((k) => k.startsWith('look.colour.' + name + '_')).map((k) => hex3(LOOK_ROWS.get(k)));
// 5.12.5: a material's four-number macro row (colour variation, roughness variation, noise frequency a metre, grime
// amount); the row called default where the data names none for it.
const MACRO_ROWS = new Map(JSON.parse(LOOK_TEXT).materials.map((m) => [m.id, m.macro]));
export const lookMacro = (name) => MACRO_ROWS.get(name) || MACRO_ROWS.get('default');
// 5.12.5: the shared paint layer's amounts on a material row that carries them (chips, scratches, chalk, dirt);
// null for a material that is not painted.
const PAINT_ROWS = new Map(JSON.parse(LOOK_TEXT).materials.filter((m) => Array.isArray(m.paint)).map((m) => [m.id, m.paint]));
export const lookPaint = (name) => PAINT_ROWS.get(name) || null;
// C5b (LOOK-F01-GROUND): a ground material's wet row (the darkening at full wetness, the mirror's share between
// puddles, the puddles' share); null for a material that does not lie open to the rain.
const WET_ROWS = new Map(JSON.parse(LOOK_TEXT).materials.filter((m) => Array.isArray(m.wet)).map((m) => [m.id, m.wet]));
export const lookWet = (name) => WET_ROWS.get(name) || null;
// LOOK-1 (5.12.1): a material's wet row, 5.12.1's four numbers (darkening, roughness multiplier when wet, wetness on
// upright faces, rain beads); the row called default where the data names none for it. And a ground kind's two rows
// (dry roughness, wet roughness, wet share of dry colour, how deep its hollows run; grit in the normal, crown
// drying, the plane's lift for the mirror, how much the kerb's gutter fills); null for a material that is not ground.
const ROWS4 = new Map(JSON.parse(LOOK_TEXT).materials.map((m) => [m.id, m]));
export const lookWetRow = (name) => (ROWS4.get(name) && ROWS4.get(name).wet_row) || ROWS4.get('default').wet_row;
export const lookGround = (name) => (ROWS4.get(name) && ROWS4.get(name).ground ? { a: ROWS4.get(name).ground, b: ROWS4.get(name).ground2 } : null);
export const lookFinish = (name) => (ROWS4.get(name) && ROWS4.get(name).finish) || ROWS4.get('default').finish;
const CURVES = LW.elevation_keys.curves;
const GRADE = LW.colour_grade;
const RAD = Math.PI / 180;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const mix3 = (a, b, t) => a.map((v, i) => mix(v, b[i], t));

const KEY = num('look.adapt_key'),
  POWER = num('look.adapt_power'),
  TAU_S = num('look.adapt_time_constant_s'),
  OUT_MIN = num('look.adapt_outdoor_min'),
  OUT_MAX = num('look.adapt_outdoor_max'),
  IN_MIN = num('look.adapt_indoor_min'),
  IN_MAX = num('look.adapt_indoor_max'),
  MEASURE_PER_S = num('look.measure_per_s'),
  SUNSET_DEG = num('look.sunset_elevation_deg'),
  NIGHT_DEG = num('look.night_below_elevation_deg'),
  SMALL_HOURS_UNTIL_H = num('look.small_hours_until_h'),
  GAIN_DAY = num('look.scene_gain_day'),
  GAIN_NIGHT_LIFT = num('look.scene_gain_night_lift'),
  FLIP_FRAMES_S = num('look.flip_frames_s'),
  DEAD_BAND = num('look.adapt_dead_band'),
  STEP_S = 1 / num('tech.fixed_step_hz');
export const LOOK = {
  agx: num('look.agx_share'),
  acesIn: num('look.aces_input_gain'),
  gridW: num('look.adapt_grid_wide'),
  gridH: num('look.adapt_grid_high'),
  centre: num('look.adapt_centre_weight'),
  vignetteLight: num('look.vignette_light_term'),
  vignetteClamp: num('look.vignette_clamp'),
  grainDay: num('look.grain_day'),
  grainFps: GRADE.grain.fps,
  curve: GRADE.tone_curve.points_in_out,
  roomLight: num('look.room_light_share'),
  bloom: { levels: lookNum('look.bloom_levels'), blend: lookNum('look.bloom_level_blend'), clamp: lookNum('look.bloom_clamp') },
  bloomDayMix: lookNum('look.bloom_day_mix'),
  halation: GRADE.bloom_halation.halation_red,
  splitShadow: lookNum('look.split_shadow_rgb'),
  splitEdges: [lookNum('look.split_from'), lookNum('look.split_to')],
  splitNight: lookNum('look.split_night_shadow_share'),
  fringe: lookNum('look.chromatic_aberration'),
  fxaa: [lookNum('look.fxaa_edge_min'), lookNum('look.fxaa_edge_share'), lookNum('look.fxaa_subpixel')],
  sharpen: lookNum('look.sharpen'),
  sharpenEase: [lookNum('look.sharpen_ease_from'), lookNum('look.sharpen_ease_to')],
  contact: {
    taps: lookNum('look.contact_taps'),
    radius: lookNum('look.contact_radius'),
    bias: lookNum('look.contact_bias'),
    fade: lookNum('look.contact_fade_m'),
    lit: lookNum('look.contact_lit'),
    tint: lookNum('look.contact_tint'),
    share: lookNum('look.contact_share'),
  },
  motion: {
    taps: lookNum('look.motion_blur_taps'),
    max: lookNum('look.motion_blur_max_screen'),
    shutterMax: lookNum('look.motion_blur_shutter_max'),
    shutterHz: lookNum('look.motion_blur_shutter_hz'),
    cutMS: lookNum('look.motion_blur_cut_m_s'),
  },
  rendererToneMapping: null, // the renderer's own word on its tone mapping, set by effects.js when it is made
};

// A curve of light-weather.json elevation_keys at the sun's elevation: between keys in log space where the curve
// says so, held at its end keys (its how_to_use).
function curveAt(name, elev) {
  const c = CURVES[name],
    k = [...c.keys].sort((a, b) => a[0] - b[0]);
  if (elev <= k[0][0]) return k[0][1];
  if (elev >= k[k.length - 1][0]) return k[k.length - 1][1];
  for (let i = 0; i < k.length - 1; i++) {
    const [e0, v0] = k[i],
      [e1, v1] = k[i + 1];
    if (elev >= e0 && elev <= e1) {
      const f = (elev - e0) / (e1 - e0);
      return c.log ? Math.exp(Math.log(v0) + f * (Math.log(v1) - Math.log(v0))) : mix(v0, v1, f);
    }
  }
  return k[0][1];
}
// the same for a curve of triples (linear between keys)
function curveAt3(name, elev) {
  const k = [...CURVES[name].keys].sort((a, b) => a[0] - b[0]);
  if (elev <= k[0][0]) return k[0][1].slice();
  if (elev >= k[k.length - 1][0]) return k[k.length - 1][1].slice();
  for (let i = 0; i < k.length - 1; i++) if (elev >= k[i][0] && elev <= k[i + 1][0]) return mix3(k[i][1], k[i + 1][1], (elev - k[i][0]) / (k[i + 1][0] - k[i][0]));
  return k[0][1].slice();
}
// LOOK-1c: the pin the browser scene's light share is set against (look.scene_pin_ref): the day pin of 29 Oct (4.0).
// It stood for the curve's top while the day was held at that pin; by his ruling of 15 Dec 21:18 the day's keys stand
// half a stop over it, and the rise reaches the picture after the eye (dayLift), so the eye does not take it back.
const PIN_REF = lookNum('look.scene_pin_ref');

// The sun's centre elevation in degrees at a game minute, by the NOAA solar equations the data's own rows were
// computed with (light-weather.json sun_anchors src), at the data's place (location) from the calendar's first day;
// the clock is local civil time, summer time or not as each day of the data says. No refraction: sunset is -0.833.
const START_MS = Date.UTC(...LW.calendar.starts.split('-').map((v, i) => (i === 1 ? +v - 1 : +v)));
const SUMMER_H = { BST: 1, GMT: 0 };
export function sunAt(t) {
  const dayN = Math.floor(t / 1440),
    row = LW.days[clamp(dayN, 0, LW.days.length - 1)],
    utcMin = (t % 1440) - 60 * (SUMMER_H[row.clock] || 0);
  const jd = (START_MS + dayN * 86400000) / 86400000 + 2440587.5 + utcMin / 1440,
    T = (jd - 2451545) / 36525;
  const L0 = (280.46646 + T * (36000.76983 + 0.0003032 * T)) % 360,
    M = 357.52911 + T * (35999.05029 - 0.0001537 * T),
    ecc = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C = Math.sin(M * RAD) * (1.914602 - T * (0.004817 + 0.000014 * T)) + Math.sin(2 * M * RAD) * (0.019993 - 0.000101 * T) + Math.sin(3 * M * RAD) * 0.000289;
  const om = 125.04 - 1934.136 * T,
    lam = L0 + C - 0.00569 - 0.00478 * Math.sin(om * RAD);
  const eps = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - 0.001813 * T))) / 60) / 60 + 0.00256 * Math.cos(om * RAD);
  const decl = Math.asin(Math.sin(eps * RAD) * Math.sin(lam * RAD));
  const y = Math.tan((eps * RAD) / 2) ** 2;
  const eot = (4 / RAD) * (y * Math.sin(2 * L0 * RAD) - 2 * ecc * Math.sin(M * RAD) + 4 * ecc * y * Math.sin(M * RAD) * Math.cos(2 * L0 * RAD) - 0.5 * y * y * Math.sin(4 * L0 * RAD) - 1.25 * ecc * ecc * Math.sin(2 * M * RAD));
  const solarMin = (((utcMin + eot + 4 * LW.location.lon_deg_e) % 1440) + 1440) % 1440,
    ha = solarMin / 4 - 180,
    lat = LW.location.lat_deg_n * RAD;
  const cosZ = Math.sin(lat) * Math.sin(decl) + Math.cos(lat) * Math.cos(decl) * Math.cos(ha * RAD);
  // the compass bearing, clockwise from north (the same equations: from south by the hour angle, turned half round)
  const bearing = (Math.atan2(Math.sin(ha * RAD), Math.cos(ha * RAD) * Math.sin(lat) - Math.tan(decl) * Math.cos(lat)) / RAD + 180 + 360) % 360;
  return { elevation: 90 - Math.acos(clamp(cosZ, -1, 1)) / RAD, morning: ha < 0, bearing };
}
// C5b: a bright spell as the weather record holds it (light-weather.json bright_spell): lit while bright is true and
// the game minute is short of brightUntil. Its sun stands where the real sun stood for the date and the hour the spell
// opened (brightFrom), held for the spell (RULINGS 7 Oct: no moving sun).
const SPELL = LW.weather.bright_spell;
export function spellNow() {
  const w = G.weather;
  if (!w || w.bright !== true || !(w.brightUntil > G.t)) return null;
  const s = sunAt(Number.isFinite(w.brightFrom) ? w.brightFrom : G.t);
  return s.elevation > SUNSET_DEG ? { elevation: s.elevation, bearing: s.bearing, keyMult: SPELL.key_light_mult_over_overcast, softness: SPELL.shadow_softness } : null;
}
// C5b (decision 46, no fog; 5.12.6): the air by the data. Its density by the sun's elevation times the weather's own
// multiplier, at the share the look keeps of it, and the ceiling its opacity never passes (fog_max_opacity plus the
// weather's addition), so far things keep their own tones under a thin veil and never sink into a wall.
const PROFILE = Object.fromEntries(LW.weather.profiles.map((q) => [q.id, q]));
const AIR_SHARE = lookNum('look.air_density_share');
export function airNow() {
  const sun = sunAt(G.t),
    k = G.weather && G.weather.kind,
    q = PROFILE[k] || PROFILE.dry_overcast,
    spell = spellNow();
  return {
    density: curveAt('fog_density', sun.elevation) * (spell ? 1 : q.fog_density_mult) * AIR_SHARE,
    ceiling: curveAt('fog_max_opacity', sun.elevation) + (spell ? 0 : q.fog_max_opacity_add),
    rgb: curveAt3('fog_rgb_linear', sun.elevation),
  };
}

// The state of light-weather.json (states, less "state_") at an elevation and clock hour: day above sunset, dusk and
// dawn from there to the night line, small hours from midnight to their end, night otherwise (colour_grade
// state_for_elevation and each state's range).
function stateAt(elev, morning, clockH) {
  if (elev > SUNSET_DEG) return 'day';
  if (elev > NIGHT_DEG) return morning ? 'dawn' : 'dusk';
  return clockH < SMALL_HOURS_UNTIL_H ? 'small_hours' : 'night';
}
const FIELDS = ['white_balance_K', 'contrast', 'saturation', 'lift_rgb', 'gamma_rgb', 'gain_rgb', 'grain', 'vignette', 'bloom'];
const copyGrade = (g) => Object.fromEntries(FIELDS.map((f) => [f, Array.isArray(g[f]) ? g[f].slice() : g[f]]));
// The grade at an elevation: a state's own numbers in that state; through dusk and dawn a linear mix, day to dusk
// over the first half of the fall to the night line and dusk to night over the second, the white balance by its own
// curve (colour_grade state_for_elevation; B-103).
function gradeAt(state, elev) {
  const by = GRADE.by_state;
  if (state === 'day') return { ...copyGrade(by.day), nightShare: 0 };
  if (state === 'night' || state === 'small_hours') return { ...copyGrade(by.night), nightShare: 1 };
  const t = clamp((SUNSET_DEG - elev) / (SUNSET_DEG - NIGHT_DEG), 0, 1),
    a = t < 0.5 ? by.day : by.dusk,
    b = t < 0.5 ? by.dusk : by.night,
    f = t < 0.5 ? t * 2 : t * 2 - 1,
    g = {};
  for (const k of FIELDS) g[k] = Array.isArray(a[k]) ? mix3(a[k], b[k], f) : mix(a[k], b[k], f);
  g.white_balance_K = curveAt('white_balance_K', elev);
  g.nightShare = t < 0.5 ? 0 : f; // what is the night's alone (the split tone) comes in with the night's half of the fall
  return g;
}

// Eye adaptation (5.12.2 step 2). scene: the picture's centre-weighted log average of scene luminance, as last
// measured on a drawn frame; value: the factor now applied; on: the look switch (off draws the pin alone).
// C5b (B-152): byStep, the stepped clock is on and the eye measures by the step count alone; due, the frame being drawn
// now is one the step count asked for; eye, where the drawn camera stood at the last measure.
// own: where the game's own camera stood then; cut: the next measure is of a picture that was set, not played;
// wasCut: the last measure frame found a cut.
const A = { on: true, value: 1, target: 1, scene: null, inside: false, steps: 0, measuredAt: -1e9, framesUntil: -1, fresh: false, byStep: false, due: false, eye: null, own: null, cut: false, wasCut: false };
const SPELL_EXPOSURE = lookNum('look.spell_exposure');
const STEPPED_MEASURE_S = lookNum('look.stepped_measure_s'),
  CUT_SPEED = lookNum('look.cut_speed_m_s'),
  CUT_M = lookNum('look.cut_m');
// C5b: the picture's view. null is the picture; 'kinds' draws every pixel flat in its surface's key colour with the
// post chain bypassed (effects.js drawKinds), for the oracles' colour and car measures. A presentation switch, never
// saved.
let VIEW = null;
let LIGHT_CUE = true; // 1.4.2 AX-11 light cue at the picture's corners: on unless look({ lightCue: false })
const K_STEP = 1 - Math.exp(-STEP_S / TAU_S);
const bounds = () => (A.inside ? [IN_MIN, IN_MAX] : [OUT_MIN, OUT_MAX]);

// The browser scene's light, in the pin's units (B-103): by day one fixed share; at dusk and night the prototype's
// lamps and windows are not yet on the data's curves (C7), so the share rises as the pin falls and their picture
// stands until then.
function sceneGain(pin, inside) {
  return GAIN_DAY * (PIN_REF / pin) * (inside ? 1 : mix(1, GAIN_NIGHT_LIFT, nightF()));
}
// LOOK-1c (his ruling of 15 Dec 21:18): where the pin stands over the 29 Oct pin (the day, from about 2 degrees of
// elevation up; half a stop from 6 degrees), that share lifts the picture after the eye's adaptation, so the grey day
// really stands half a stop brighter. Dusk and night, where the pin is under the reference, are as they were; a
// bright spell keeps its own exposure (look.spell_exposure over what the eye settles at) and is not lifted.
const dayLift = (pin, spell) => (spell ? 1 : Math.max(1, pin / PIN_REF));
// The look now, as plain data (the look read of the test hook; README of test/oracles/C5).
export function lookNow() {
  const sun = sunAt(G.t),
    clockH = (G.t % 1440) / 60,
    state = stateAt(sun.elevation, sun.morning, clockH),
    pin = curveAt('exposure_pin', sun.elevation),
    grade = gradeAt(state, sun.elevation),
    wk = GRADE.by_weather[G.weather && G.weather.kind] ? G.weather.kind : 'dry_overcast',
    w = GRADE.by_weather[wk],
    gain = sceneGain(pin, A.inside),
    spell = A.inside ? null : spellNow(),
    spellExposure = spell ? SPELL_EXPOSURE : 1,
    lift = dayLift(pin, A.inside ? spellNow() : spell);
  return {
    state,
    view: VIEW,
    lightCue: LIGHT_CUE,
    spell,
    indoor: A.inside,
    adaptation: A.value,
    adaptationOn: A.on,
    adaptationTarget: A.target,
    pin,
    sunElevationDeg: sun.elevation,
    sceneGain: gain,
    // a bright spell takes its own exposure, so glare reads as glare (bright_spell exposure_note); on grey days the
    // pin's rise over the 29 Oct pin lifts the picture (dayLift, his ruling of 15 Dec 21:18)
    dayLift: lift,
    exposure: pin * gain * (A.on ? A.value : 1) * spellExposure * lift,
    grade: Object.fromEntries(FIELDS.slice(0, 6).map((f) => [f, grade[f]])),
    grain: grade.grain,
    vignette: grade.vignette,
    bloom: grade.bloom,
    grainAmount: (LOOK.grainDay * grade.grain) / GRADE.by_state.day.grain,
    // step 1: the day's mix is the note's; dusk and night keep the data's ratios to the day
    bloomMix: (LOOK.bloomDayMix * grade.bloom) / GRADE.by_state.day.bloom,
    // step 5: the split tone's cool shadow side, off by day and at dusk, at its night share by night
    splitShadow: LOOK.splitNight * grade.nightShare,
    grainFrame: Math.floor(A.steps * STEP_S * LOOK.grainFps),
    weather: { id: wk, saturation_mult: w.saturation_mult, contrast_mult: w.contrast_mult, lift_blue_add: w.lift_blue_add },
    toneMap: { agx: LOOK.agx, acesInputGain: LOOK.acesIn },
    rendererToneMapping: LOOK.rendererToneMapping ? LOOK.rendererToneMapping() : null,
    measuredSceneLuminance: A.scene,
    measuredAtStep: A.measuredAt > -1e8 ? A.measuredAt : null,
    measuresByStep: A.byStep,
    steps: A.steps,
  };
}
// One logic step of eye adaptation: toward (key / the exposed average) to its power, inside the clamp of where the
// camera is, with the time constant on the step clock. True when the look asks for a drawn frame now: the camera's
// space has just changed, so the last measure is of another place, and for a short while after it the new place is
// measured as often as the look measures at all.
export function lookStep() {
  A.steps++;
  const [lo, hi] = bounds();
  aim();
  A.value = clamp(A.value + (A.target - A.value) * K_STEP, lo, hi);
  return A.steps <= A.framesUntil && sinceMeasure() * MEASURE_PER_S >= 1;
}
// where the eye is heading, from the scene as last measured
function aim() {
  const [lo, hi] = bounds();
  if (A.scene != null && A.scene > 0) {
    const sun = sunAt(G.t),
      pin = curveAt('exposure_pin', sun.elevation);
    // C5b: the eye adapts to the scene as it is lit; a bright spell's own exposure (look.spell_exposure) rides on top of
    // what the eye settles at, so the row is not undone by the eye (it was divided out here, and did nothing while the eye was free)
    A.target = clamp(Math.pow(KEY / (A.scene * pin * sceneGain(pin, A.inside)), POWER), lo, hi);
  } else A.target = clamp(1, lo, hi);
}
// C5b (B-152): the stepped clock. There the picture is drawn by the machine's clock, a few frames a real second, so
// which frame the eye measured differed by the run and one build gave two exposures (B-149, B-151). On the stepped
// clock the eye measures only on frames the step count asks for: the frames after a change of space (lookStep), and
// one after a run of steps once look.stepped_measure_s of step time has passed since the last (lookStepDue; main.js
// draws it when the steps are presented); a frame the machine's clock draws never measures. The same steps and
// camera then give the same exposure. On the real clock nothing changes.
const sinceMeasure = () => (A.steps - A.measuredAt) * STEP_S;
export function lookClock(stepped) {
  A.byStep = !!stepped;
  A.due = false;
}
export const lookStepDue = () => A.byStep && sinceMeasure() >= STEPPED_MEASURE_S;
// Draw one frame for the eye's measure (the caller's draw), in the frame's time by the step count, so the water and
// the rain stand the same in it every run. True when the measure found a cut: the picture just drawn was exposed for
// the place left, so the caller draws it once more.
export function lookMeasureFrame(draw) {
  A.due = true;
  A.wasCut = false;
  try {
    draw(A.steps * STEP_S);
  } finally {
    A.due = false;
  }
  return A.wasCut;
}
// The world's light was set, not played (the weather hook): the next measure is a cut.
export function lookCut() {
  A.cut = true;
}
// The camera's space: a room or the street. Outdoors the clamp holds at once (never brighter than the pin).
export function lookInside(inside) {
  if (A.inside === !!inside) return;
  A.inside = !!inside;
  const [lo, hi] = bounds();
  A.value = clamp(A.value, lo, hi);
  A.framesUntil = A.steps + FLIP_FRAMES_S / STEP_S;
  A.measuredAt = -1e9;
  A.fresh = true;
}
// A drawn frame asks whether its picture should be measured (at most so many times a second of step time), and
// hands the measure back: the cells' luminances, row by row.
export const lookWantsMeasure = () => (A.byStep ? A.due : sinceMeasure() * MEASURE_PER_S >= 1);
// eye: where the picture was drawn from; own: where the game's own camera stands (world metres). A cut (B-152): the
// picture moved look.cut_m further than the game's own camera did since the last measure (a fixed view placed, moved
// or taken away), or the game's own camera moved look.cut_m and then faster than look.cut_speed_m_s (a restored
// save), or the light was set (lookCut). A cut has no before to adapt from: its measure is always taken and the eye opens settled on it, so
// a place is exposed the same way whatever was looked at before it.
const far = (a, b) => Math.hypot(a.x - b[0], a.y - b[1], a.z - b[2]);
export function lookMeasured(cells, eye, own) {
  let cut = A.cut;
  if (eye && own) {
    // the own camera swings round Frank at arm's length when the player turns, so its reach is the cut distance and
    // then the speed: a quick turn of the view is never a cut
    // A change of space is never a cut: there the eye adapts in its own time, as C5 built it (the camera may jump
    // through a door).
    const flip = A.steps <= A.framesUntil;
    if (A.eye && (far(eye, A.eye) - far(own, A.own) > CUT_M || (!flip && far(own, A.own) > CUT_M + CUT_SPEED * Math.max(sinceMeasure(), STEP_S)))) cut = true;
    A.eye = [eye.x, eye.y, eye.z];
    A.own = [own.x, own.y, own.z];
  }
  let sum = 0,
    wsum = 0;
  const W = LOOK.gridW,
    H = LOOK.gridH;
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      const dx = (i + 0.5) / W - 0.5,
        dy = (j + 0.5) / H - 0.5,
        w = 1 + LOOK.centre * (1 - Math.min(1, 2 * Math.hypot(dx, dy)));
      sum += w * Math.log(Math.max(cells[j * W + i], 1e-6));
      wsum += w;
    }
  // a measure within the dead band of the one held changes nothing, so the eye does not hunt with every sway of a
  // figure; the first measure of a new place is always taken
  const v = Math.exp(sum / wsum);
  if (A.scene == null || A.fresh || cut || Math.abs(v / A.scene - 1) > DEAD_BAND) A.scene = v;
  if (cut) {
    aim();
    A.value = A.target;
    A.wasCut = true;
  }
  A.cut = false;
  A.fresh = false;
  A.measuredAt = A.steps;
}
// The look switch of the test hook: look() reads; look({ adaptation: false }) draws the pin alone from the next
// frame, look({ adaptation: true }) puts adaptation back. Never saved.
export function lookSwitch(o) {
  if (o && typeof o === 'object' && typeof o.adaptation === 'boolean') A.on = o.adaptation;
  if (o && typeof o === 'object' && typeof o.lightCue === 'boolean') LIGHT_CUE = o.lightCue;
  if (o && typeof o === 'object' && 'lightCue' in o && typeof o.lightCue !== 'boolean' && o.lightCue !== undefined) LIGHT_CUE = o.lightCue !== false;
  if (o && typeof o === 'object' && 'view' in o) VIEW = o.view === 'kinds' ? 'kinds' : null;
  return lookNow();
}
// AX-11: the colour-blind filters (red-green two ways, blue-yellow), offered though no cue relies on colour. Each
// moves what its viewer cannot tell apart into what he can: the picture less the picture as he sees it (Machado,
// Oliveira and Fernandes 2009, severity 1, linear RGB) is shifted across to the other channels by one share
// (look.colour_filter_shift). Rows of a 3 by 3 matrix, row by row; the first choice (off) is no change.
const SEEN_AS = [
  null,
  [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
  [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
];
const FILTER_CHOICES = axChoice(COLOUR_FILTER.id).values;
const mul3 = (a, b) => a.map((_, n) => [0, 1, 2].reduce((s, k) => s + a[Math.floor(n / 3) * 3 + k] * b[k * 3 + (n % 3)], 0));
export function colourFilter() {
  const I = [1, 0, 0, 0, 1, 0, 0, 0, 1],
    n = FILTER_CHOICES.indexOf(G.settings[COLOUR_FILTER.key]),
    seen = SEEN_AS[n];
  if (!seen) return I;
  const k = num('look.colour_filter_shift'),
    lost = I.map((v, i) => v - seen[i]),
    across = n === 3 ? [1, 0, k, 0, 1, k, 0, 0, 0] : [0, 0, 0, k, 1, 0, k, 0, 1];
  return mul3(across, lost).map((v, i) => v + I[i]);
}
// The white balance as three gains in linear sRGB: light of the grade's temperature draws neutral (the camera's
// white balance, as the shared grade's white temperature works), by the CIE daylight locus, luminance kept.
export function whiteBalance(K) {
  const rgb = (T) => {
    const x = T <= 7000 ? -4.607e9 / T ** 3 + 2.9678e6 / T ** 2 + 99.11 / T + 0.244063 : -2.0064e9 / T ** 3 + 1.9018e6 / T ** 2 + 247.48 / T + 0.23704,
      y = -3 * x * x + 2.87 * x - 0.275,
      X = x / y,
      Z = (1 - x - y) / y;
    return [3.2406 * X - 1.5372 - 0.4986 * Z, -0.9689 * X + 1.8758 + 0.0415 * Z, 0.0557 * X - 0.204 + 1.057 * Z];
  };
  const a = rgb(6504),
    b = rgb(clamp(K, 4000, 25000)),
    g = a.map((v, i) => v / b[i]),
    l = 0.2126 * g[0] + 0.7152 * g[1] + 0.0722 * g[2];
  return g.map((v) => v / l);
}
