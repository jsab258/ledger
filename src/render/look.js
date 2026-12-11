// Builds: 5.4.1 5.4.3 5.10 5.12.2 5.12.5 5.12.9 AX-11 (C5, the grade and the light).
// The look's one owner: the exposure pin and the grade read from data/light-weather.json, the eye adaptation on the
// step clock, and the look() read the oracles use. Every number is a data row with its src; a missing row throws.
import { clamp, lerp } from '../util.js';
import { G, hour } from '../state.js';
import LW_TEXT from '../../data/light-weather.json' with { type: 'text' };
const LW = JSON.parse(LW_TEXT);
const LOOK = LW.look;
const need = (v, id) => {
  if (v === undefined || v === null) throw new Error('look: data/light-weather.json has no ' + id);
  return v;
};
const A = LOOK.adaptation,
  SG = LOOK.scene_gain;
export const PIN_TOP = need(SG.pin_top, 'look.scene_gain.pin_top');
export const FINISH = need(LOOK.finish, 'look.finish');
export const ROOM_LIGHT = need(LOOK.room_light_share && LOOK.room_light_share.value, 'look.room_light_share.value');

// The sun's centre elevation in degrees from the game clock (NOAA solar equations; light-weather.json sun_anchors).
const LOC = LW.location;
const START = Date.UTC(1990, 9, 15); // Monday 15 October 1990, the story's first day
const DAY_MS = 86400000;
function sunElevation(tMin) {
  const day = Math.floor(tMin / 1440),
    mie = tMin - day * 1440;
  const date = new Date(START + day * DAY_MS);
  const N = Math.floor((date - Date.UTC(date.getUTCFullYear(), 0, 1)) / DAY_MS) + 1;
  const g = (2 * Math.PI * (N - 1)) / 365;
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  // local civil time to UTC: BST (UTC+1) up to 02:00 BST on 28 October, GMT after
  const bst = day < 13;
  const utcMin = mie - (bst ? 60 : 0);
  const solar = utcMin + eq + 4 * LOC.lon_deg_e;
  const H = (solar / 4 - 180) * (Math.PI / 180);
  const lat = (LOC.lat_deg_n * Math.PI) / 180;
  return (Math.asin(Math.sin(lat) * Math.sin(decl) + Math.cos(lat) * Math.cos(decl) * Math.cos(H)) * 180) / Math.PI;
}
function curveAt(c, x) {
  const k = [...c.keys].sort((a, b) => a[0] - b[0]);
  if (x <= k[0][0]) return k[0][1];
  if (x >= k[k.length - 1][0]) return k[k.length - 1][1];
  for (let i = 0; i < k.length - 1; i++) {
    const [x0, v0] = k[i],
      [x1, v1] = k[i + 1];
    if (x >= x0 && x <= x1) {
      const f = (x - x0) / (x1 - x0);
      return c.log ? Math.exp(Math.log(v0) + f * (Math.log(v1) - Math.log(v0))) : v0 + f * (v1 - v0);
    }
  }
  return k[0][1];
}
export const pinAt = (elev) => curveAt(need(LW.elevation_keys.curves.exposure_pin, 'elevation_keys.curves.exposure_pin'), elev);
export function stateAt(elev) {
  if (elev > -0.833) return 'day';
  if (elev >= -12) return 'dusk';
  return 'night';
}
const nightF = (elev) => clamp((-0.833 - elev) / 30, 0, 1);
export function sceneGain(pin, inside, elev) {
  return SG.day * (PIN_TOP / pin) * (inside ? 1 : lerp(1, SG.night_lift, nightF(elev)));
}
const gradeOf = (state) => need(need(LW.colour_grade.by_state, 'colour_grade.by_state')[state], 'colour_grade.by_state.' + state);

// The eye: one value on the step clock (1.5 s time constant), measured nowhere yet (the next slice's MeasurePass).
// Outdoors the pin alone: adaptation never above 1.0, so by day the street is never brightened (5.12.2 step 2).
export const eye = { adaptation: 1.0, on: true, inside: false };
export function lookInside(inside) {
  eye.inside = !!inside;
}
export function lookStep(dt) {
  const target = eye.inside
    ? clamp(A.indoor_first_value, A.indoor_min, A.indoor_max)
    : clamp(1, A.outdoor_min, A.outdoor_max);
  const k = 1 - Math.exp(-Math.max(0, dt) / A.tau_s);
  eye.adaptation += (target - eye.adaptation) * k;
}
export function lookState() {
  const elev = sunElevation(G.t),
    state = stateAt(elev),
    g = gradeOf(state),
    pin = pinAt(elev);
  return {
    state,
    indoor: !!eye.inside,
    adaptation: eye.on ? +eye.adaptation.toFixed(4) : 1,
    pin,
    sunElevationDeg: +elev.toFixed(2),
    grade: {
      white_balance_K: g.white_balance_K,
      contrast: g.contrast,
      saturation: g.saturation,
      lift_rgb: g.lift_rgb,
      gamma_rgb: g.gamma_rgb,
      gain_rgb: g.gain_rgb,
    },
    toneMap: { agx: LOOK.tone_map.agx_share },
    rendererToneMapping: 'none',
  };
}
// The test hook: look() returns the state; look({ adaptation: false | true }) switches the eye and returns it.
export function lookRead(opts) {
  if (opts && typeof opts.adaptation === 'boolean') {
    eye.on = opts.adaptation;
    if (opts.adaptation) eye.adaptation = eye.inside ? clamp(A.indoor_first_value, A.indoor_min, A.indoor_max) : clamp(1, A.outdoor_min, A.outdoor_max);
  }
  return lookState();
}
// What the grade pass draws this frame.
export function lookFrame() {
  const elev = sunElevation(G.t),
    state = stateAt(elev),
    g = gradeOf(state),
    pin = pinAt(elev),
    gain = sceneGain(pin, eye.inside, elev),
    exposure = pin * gain * (eye.on ? eye.adaptation : 1);
  return { state, elev, grade: g, pin, exposure, adaptation: eye.on ? eye.adaptation : 1, night: nightF(elev), toneAgx: LOOK.tone_map.agx_share, acesGain: LOOK.tone_map.aces_input_gain };
}
// White-balance gains from a colour temperature, luminance kept (CIE daylight locus approximation).
export function whiteBalance(K) {
  const t = 1e6 / Math.max(1000, K);
  let r, g, b;
  if (t <= 66) {
    r = 255;
    g = 99.4708025861 * Math.log(t) - 161.1195681661;
    b = t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  } else {
    r = 329.698727446 * Math.pow(t - 60, -0.1332047592);
    g = 288.1221695283 * Math.pow(t - 60, -0.0755148492);
    b = 255;
  }
  r = clamp(r, 1, 255) / 255;
  g = clamp(g, 1, 255) / 255;
  b = clamp(b, 1, 255) / 255;
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return [r / l, g / l, b / l];
}
