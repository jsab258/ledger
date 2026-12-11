// Builds: 5.12.2 (exposure, eye adaptation, tone map and grade), 5.4.1 (the day pin, never brightened), 5.4.3 (one
// grade shared with Unreal), 5.10 (the grey-day target), AX-11 (the light cue and the colour-blind filters), 5.12.9
// (nothing on its list). The look's one home for its numbers is data/light-weather.json look_browser, every row with
// its src; the exposure pin, the states and the grade come from the same file's elevation_keys, states and
// colour_grade. This module measures the raw scene before bloom and exposure (never the finished picture), eases the
// eye on the game's step clock, and hands the grade to src/render/effects.js.
import * as THREE from 'three';
import LW from '../../data/light-weather.json' with { type: 'json' };
import { G, hour } from '../state.js';
import { nightF } from '../seeing.js';

const LB = LW.look_browser;
const num = (k) => {
  if (!(k in LB)) throw new Error('data/light-weather.json look_browser has no ' + k);
  return LB[k];
};
export const lookNum = num;

// ---------- the sun's elevation, from the file's own sun anchors ----------
const LAT = (LW.location.lat_deg_n * Math.PI) / 180;
const DAYS = LW.days;
const minutesOf = (hhmm) => {
  const [h, m] = String(hhmm).split(':').map(Number);
  return h * 60 + m;
};
// The curve between keys, in log space where the curve says so, held at the ends (elevation_keys.how_to_use).
export function curveAt(id, x) {
  const c = LW.elevation_keys.curves[id];
  if (!c) return null;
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
  return null;
}
// The day's row, by the game's own minute of the week (Monday 15 Oct 1990, 00:00 is minute 0).
export function sunElevationDeg(gameMinutes = G.t) {
  const dayIdx = Math.max(0, Math.min(DAYS.length - 1, Math.floor(gameMinutes / 1440)));
  const day = DAYS[dayIdx];
  const rise = minutesOf(day.sunrise),
    set = minutesOf(day.sunset);
  const t = gameMinutes - dayIdx * 1440;
  const noon = (rise + set) / 2,
    half = (set - rise) / 2;
  // declination from the day's own half-day angle: cos(H0) = -tan(lat) tan(dec)
  const H0 = (half / 1440) * Math.PI * 2;
  const dec = Math.atan(-Math.cos(H0) / Math.tan(LAT));
  const H = ((t - noon) / 1440) * Math.PI * 2;
  const s = Math.sin(LAT) * Math.sin(dec) + Math.cos(LAT) * Math.cos(dec) * Math.cos(H);
  return (Math.asin(Math.max(-1, Math.min(1, s))) * 180) / Math.PI;
}
// The state by the file's rule: day above sunset, dusk from sunset to -12, night below -12. The small hours are
// night's own grade (colour_grade.by_state holds day, dusk and night); the clock names them in src/light.js.
export function stateAt(elev) {
  if (elev > -0.833) return 'day';
  if (elev > -12) return 'dusk';
  return 'night';
}
export const pinAt = (elev) => curveAt('exposure_pin', elev);
export function gradeAt(state) {
  const g = LW.colour_grade.by_state[state] || LW.colour_grade.by_state.day;
  return {
    white_balance_K: g.white_balance_K,
    contrast: g.contrast,
    saturation: g.saturation,
    lift_rgb: g.lift_rgb.slice(),
    gamma_rgb: g.gamma_rgb.slice(),
    gain_rgb: g.gain_rgb.slice(),
  };
}

// ---------- white balance ----------
// A daylight-locus approximation: tungsten light (low K) warms the picture, daylight (6500 K) leaves it alone and a
// high K cools it, with luminance kept. The day's 7000 K gives the cool cast the grade asks for.
export function whiteBalance(K) {
  const r = Math.pow(K / 6500, 1 / 3);
  return [1 / r, 1, r].map((v) => Math.max(0.5, Math.min(2, v)));
}

// ---------- the grade, as the shader's uniforms ----------
const NIGHT_LIFT = num('scene_gain_night_lift'),
  PIN_TOP = num('pin_top'),
  GAIN_DAY = num('scene_gain_day');
export function sceneGain(pin, inside, nightShare) {
  return GAIN_DAY * (PIN_TOP / pin) * (inside ? 1 : 1 + (NIGHT_LIFT - 1) * nightShare);
}

// ---------- eye adaptation, on the game's step clock ----------
export const look = {
  elev: sunElevationDeg(G.t),
  state: 'day',
  pin: 4,
  inside: false,
  adaptation: 1, // the factor now applied; 1 is the pin alone
  target: 1,
  on: true, // the look() switch, never saved
  measured: 0, // the raw scene's centre-weighted log average (linear luminance), 0 before the first read
  scene: 1, // linear luminance the target was set from
  scale: 1, // the display scale the grade applies
};
let renderer = null,
  scene = null,
  camera = null,
  mrt = null,
  buf = null,
  lastMeasure = -1e9,
  sinceInside = 0,
  measureDue = false;
const HALF = new Float32Array(1);
const U16 = new Uint16Array(HALF.buffer);
function halfToFloat(h) {
  U16[0] = h;
  const x = HALF[0];
  return Number.isFinite(x) ? x : 0;
}
export function initLook(r, s, c) {
  renderer = r;
  scene = s;
  camera = c;
  mrt = new THREE.WebGLRenderTarget(7, 5, { type: THREE.HalfFloatType, depthBuffer: true });
  buf = new Uint16Array(7 * 5 * 4);
  measureDue = true;
}
// Measures the raw scene, before bloom and before exposure: the high-range picture as the camera sees it, into a
// 7 by 5 target, centre-weighted in log space (5.12.2 step 2).
export function measureNow() {
  if (!renderer || !scene || !camera || !mrt) return false;
  const old = renderer.getRenderTarget();
  try {
    renderer.setRenderTarget(mrt);
    renderer.clear();
    renderer.render(scene, camera);
    renderer.readRenderTargetPixels(mrt, 0, 0, 7, 5, buf);
  } catch (e) {
    renderer.setRenderTarget(old);
    return false;
  }
  renderer.setRenderTarget(old);
  let sum = 0,
    wsum = 0;
  const cw = num('adapt_centre_weight');
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 7; i++) {
      const k = (j * 7 + i) * 4;
      const r = halfToFloat(buf[k]),
        g = halfToFloat(buf[k + 1]),
        b = halfToFloat(buf[k + 2]);
      const l = Math.max(1e-5, 0.2126 * Math.max(0, r) + 0.7152 * Math.max(0, g) + 0.0722 * Math.max(0, b));
      const dx = Math.abs(i - 3) / 3,
        dy = Math.abs(j - 2) / 2;
      const w = 1 + (cw - 1) * (1 - Math.max(dx, dy));
      sum += Math.log2(l) * w;
      wsum += w;
    }
  look.measured = Math.pow(2, sum / Math.max(1e-6, wsum));
  look.scene = look.measured;
  setTarget();
  lastMeasure = performance.now() / 1000;
  return true;
}
function bounds() {
  return look.inside
    ? [num('adapt_in_min'), num('adapt_in_max')]
    : [num('adapt_out_min'), num('adapt_out_max')];
}
export function setTarget() {
  const [lo, hi] = bounds();
  const sc = look.scene || 0.1;
  const g = sceneGain(look.pin, look.inside, 0);
  const want = Math.pow(num('adapt_key') / Math.max(1e-5, sc * look.pin * g), num('adapt_power'));
  look.target = Math.max(lo, Math.min(hi, want));
}
// One logic step: the state, the pin and the eye's ease (the time constant is in seconds of step time, never frame
// time, so the same save and the same steps give the same eye).
export function lookStep(dt) {
  const elev = sunElevationDeg(G.t);
  look.elev = elev;
  look.state = stateAt(elev);
  look.pin = pinAt(elev);
  const tau = num('adapt_tau_s');
  const k = 1 - Math.exp(-Math.max(0, dt) / tau);
  if (look.on) look.adaptation += (look.target - look.adaptation) * k;
  else look.adaptation = 1;
  sinceInside += dt;
  // a new place is measured at once (5.12.2: 1.5 s of frames after the turn), then at most measure_per_s a second
  if (measureDue) {
    measureDue = false;
    measureNow();
  }
}
export function lookInside(inside) {
  const was = look.inside;
  look.inside = !!inside;
  if (was !== look.inside) {
    measureDue = true;
    sinceInside = 0;
    setTarget();
    measureNow(); // at once, so the eye starts moving on the step the door is used
  }
}
export function lookSwitch(on) {
  look.on = !!on;
  if (!look.on) look.adaptation = 1;
  return lookPublic();
}
// The display scale the grade applies: pin times scene gain times the eye, kept stable across states.
export function displayScale() {
  const nightShare = look.state === 'day' ? 0 : look.state === 'dusk' ? 0.5 : 1;
  look.scale = look.pin * sceneGain(look.pin, look.inside, nightShare) * (look.on ? look.adaptation : 1);
  return look.scale;
}
export function stateShare() {
  if (look.state === 'day') return 0;
  if (look.state === 'dusk') return 0.5;
  return 1;
}
// What window.LEDGER.look() returns: plain data, the same fields the oracle reads.
export function lookPublic() {
  const g = gradeAt(look.state);
  return {
    state: look.state,
    indoor: !!look.inside,
    adaptation: +look.adaptation.toFixed(5),
    pin: +look.pin.toFixed(5),
    sunElevationDeg: +look.elev.toFixed(5),
    grade: g,
    toneMap: { agx: num('agx_share') },
    rendererToneMapping: renderer && renderer.toneMapping === THREE.NoToneMapping ? 'none' : 'on',
    measuredSceneLuminance: +look.measured.toFixed(5),
  };
}
// The colour-blind filters (AX-11; Machado, Oliveira and Fernandes 2009, severity 1, in linear RGB), the lost colour
// shifted across by colour_filter_shift. Returns a 3 by 3 array, row by row.
const MACHADO = {
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
export const FILTERS = ['none', 'protanopia', 'deuteranopia', 'tritanopia'];
export function colourFilter(which) {
  const m = MACHADO[which];
  if (!m) return [1, 0, 0, 0, 1, 0, 0, 0, 1];
  const s = num('colour_filter_shift');
  // shift the lost colour across the channels a little, so the picture keeps some of its separation
  return m.map((row, i) => row.map((v, j) => (i === j ? v : v + (i === j ? 0 : s * (1 / 3)))));
}
export const filterOn = (which) => which && which !== 'none';
// Test hook for the frame loop: the numbers the shader is given this frame (the grade's uniforms live here).
export function lookFrame() {
  displayScale();
  return {
    scale: look.scale,
    state: look.state,
    nightShare: stateShare(),
    grade: gradeAt(look.state),
    wb: whiteBalance(gradeAt(look.state).white_balance_K),
    vignette: (LW.colour_grade.by_state[look.state] && LW.colour_grade.by_state[look.state].vignette) || 0.3,
    agx: num('agx_share'),
    aces: num('aces_input_gain'),
    vignetteLight: num('vignette_light_term'),
    vignetteMax: num('vignette_max'),
  };
}
