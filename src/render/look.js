// Builds: 5.4.1 5.4.3 5.10 5.12.2 5.12.5 5.12.9 AX-11 (the grade and the light: the pinned exposure, the eye's
// adaptation, the one colour grade and tone map, and the look's read for the harness).
// The look's every number comes from data/light-weather.json (look, colour_grade, elevation_keys): a number missing
// there is a fault at start, never a default written in code. The look is presentation only and is never saved.
import LW from '../../data/light-weather.json' with { type: 'json' };
import { G } from '../state.js';
import { clamp } from '../util.js';

export const LOOK = LW.look;
const GRADE = LW.colour_grade;
const CURVE = GRADE.tone_curve.points_in_out;
const PIN = LW.elevation_keys.curves.exposure_pin;
const LAT = LW.location.lat_deg_n;
const LON = LW.location.lon_deg_e;

if (!LOOK || !GRADE || !PIN) throw new Error('data/light-weather.json has no look, colour_grade or exposure_pin');
for (const k of ['scene_gain_day', 'adapt_tau_s', 'adapt_out_min', 'adapt_out_max', 'adapt_in_min', 'adapt_in_max', 'indoor_target', 'agx_share']) {
  if (typeof LOOK[k] !== 'number') throw new Error('data/light-weather.json look holds no number called ' + k);
}

// The look's mutable state, read by the shaders and by LEDGER.look(). The switch is never saved (README: a look
// switch, not a game state).
export const lookNow = { adaptation: 1, target: 1, indoor: false, enabled: true, rendererToneMapping: 'none' };

// The exposure pin at a sun elevation, log interpolation between the data's keys, the end keys held (5.12.2 step 2).
export function pinAtDeg(elev) {
  const k = PIN.keys.slice().sort((a, b) => a[0] - b[0]);
  if (elev <= k[0][0]) return k[0][1];
  if (elev >= k[k.length - 1][0]) return k[k.length - 1][1];
  for (let i = 0; i < k.length - 1; i++) {
    const [e0, v0] = k[i], [e1, v1] = k[i + 1];
    if (elev >= e0 && elev <= e1) {
      const f = (elev - e0) / (e1 - e0);
      return PIN.log ? Math.exp(Math.log(v0) + f * (Math.log(v1) - Math.log(v0))) : v0 + f * (v1 - v0);
    }
  }
  return k[k.length - 1][1];
}

// The sun's centre elevation for the game's minute, computed per minute from the calendar and clock
// (light-weather.json calendar and location; NOAA's equations, the source its sun_anchors name).
export function sunElevationDeg(t = G.t) {
  const dayIndex = Math.floor(t / 1440);
  const localHour = (t % 1440) / 60;
  const date = new Date(Date.UTC(1990, 9, 15) + dayIndex * 86400000);
  const dayOfYear = Math.floor((date - Date.UTC(1990, 0, 0)) / 86400000);
  // BST to 02:00 BST on 28 Oct 1990, GMT after (light-weather.json location.clock_rule)
  const bst = dayIndex < 13 || (dayIndex === 13 && localHour < 2);
  const utcHour = localHour - (bst ? 1 : 0);
  const g = (2 * Math.PI) / 365 * (dayOfYear - 1 + (utcHour - 12) / 24);
  const eqMin = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const tst = utcHour * 60 + eqMin + 4 * LON;
  const ha = ((tst / 4) - 180) * (Math.PI / 180);
  const cosZ = Math.sin((LAT * Math.PI) / 180) * Math.sin(decl) + Math.cos((LAT * Math.PI) / 180) * Math.cos(decl) * Math.cos(ha);
  return 90 - (Math.acos(clamp(cosZ, -1, 1)) * 180) / Math.PI;
}

// The light-weather state by the sun's elevation (colour_grade.state_for_elevation): day above sunset, dusk from
// sunset (-0.833) to -12 degrees, night below -12.
export function stateAt(elev) {
  if (elev > -0.833) return 'day';
  if (elev >= -12) return 'dusk';
  return 'night';
}

export function gradeNow() {
  return GRADE.by_state[stateAt(sunElevationDeg())] || GRADE.by_state.day;
}

// The grade and tone curve as the shader takes them, in the data's own numbers.
export function gradeUniforms() {
  const g = gradeNow();
  const k = g.white_balance_K || 6500;
  return {
    uWB: [6500 / k, 1, k / 6500],
    uLift: g.lift_rgb,
    uGamma: g.gamma_rgb,
    uGain: g.gain_rgb,
    uContrast: g.contrast,
    uSat: g.saturation,
    uCurve: CURVE,
    uAgx: LOOK.agx_share,
  };
}

// The exposure the shader applies: the pin, the eye and the scene gain that keeps the scene's light in pin units
// (0.92 at the day pin 4.0, the renderer's own before C5).
export function exposureNow() {
  const pin = pinAtDeg(sunElevationDeg());
  const eye = lookNow.enabled ? lookNow.adaptation : 1;
  return pin * eye * LOOK.scene_gain_day;
}

// One step of the eye, on the game's step clock (1.5 s of step time; README): outdoors 0.6 to 1.0, indoors 0.6 to
// 2.0, eased so the street to shop turn settles within three time constants.
export function lookStep(dt) {
  const target = lookNow.indoor
    ? clamp(LOOK.indoor_target, LOOK.adapt_in_min, LOOK.adapt_in_max)
    : clamp(LOOK.adapt_out_max, LOOK.adapt_out_min, LOOK.adapt_out_max);
  lookNow.target = target;
  const k = 1 - Math.exp(-dt / LOOK.adapt_tau_s);
  lookNow.adaptation += (target - lookNow.adaptation) * k;
}

export function setIndoor(indoor) {
  lookNow.indoor = !!indoor;
}

// LEDGER.look(): the state as plain data, and the switch (a look switch, never saved).
export function lookState(opts) {
  if (opts && typeof opts.adaptation === 'boolean') lookNow.enabled = opts.adaptation;
  const elev = sunElevationDeg();
  const st = stateAt(elev);
  const g = GRADE.by_state[st] || GRADE.by_state.day;
  return {
    state: st,
    indoor: !!lookNow.indoor,
    adaptation: lookNow.enabled ? +lookNow.adaptation.toFixed(6) : 1,
    pin: +pinAtDeg(elev).toFixed(6),
    sunElevationDeg: +elev.toFixed(4),
    grade: {
      white_balance_K: g.white_balance_K,
      contrast: g.contrast,
      saturation: g.saturation,
      lift_rgb: g.lift_rgb.slice(),
      gamma_rgb: g.gamma_rgb.slice(),
      gain_rgb: g.gain_rgb.slice(),
    },
    toneMap: { agx: LOOK.agx_share },
    rendererToneMapping: lookNow.rendererToneMapping,
  };
}
