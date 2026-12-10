// Builds: 5.12.2 5.4.1 5.4.3 5.10 AX-11 (C5, the grade and the light).
// One look for the picture: the exposure pin from data/light-weather.json keyed by the sun's elevation, eye
// adaptation on the game's step clock, the colour grade from light-weather.json's colour_grade, and the tone
// map (a fixed blend of ACES and AgX). Numbers live in data/light-weather.json (the pin, the grade, bloom,
// grain, the tone curve) and data/tune.json (the note's adaptation values, marked chosen); nothing here is a
// number of its own.
import { THREE } from './core.js';
import LW from '../../data/light-weather.json' with { type: 'json' };
import { num } from '../game/data.js';
import { G } from '../state.js';

const K = {
  pinScale: num('look.pin_scale'),
  key: num('look.adapt_key'),
  power: num('look.adapt_power'),
  tau: num('look.adapt_tau_s'),
  outMin: num('look.adapt_out_min'),
  outMax: num('look.adapt_out_max'),
  inMin: num('look.adapt_in_min'),
  inMax: num('look.adapt_in_max'),
  agx: num('look.agx_share'),
  acesGain: num('look.aces_input_gain'),
  ca: num('look.ca'),
  grainDay: num('look.grain_day'),
  bloomDay: num('look.bloom_day_mix'),
  vigTerm: num('look.vignette_light_term'),
  vigClamp: num('look.vignette_clamp'),
  gridW: num('look.meter_grid_w'),
  gridH: num('look.meter_grid_h'),
  split: [num('look.split_shadow_r'), num('look.split_shadow_g'), num('look.split_shadow_b')],
};

// Monday 15 October 1990, midnight, is the clock's zero (state.js). The place is Hull (light-weather.json's
// working assumption), and the clock is BST until 02:00 on 28 October, then GMT.
const LAT_DEG = LW.location.lat_deg_n,
  LON_DEG = LW.location.lon_deg_e;
const D0 = 288; // 15 October 1990 is the 288th day of the year
const D2R = Math.PI / 180;

// The sun's centre elevation in degrees (NOAA solar equations, as light-weather.json's sun times were computed).
export function sunElevationDeg(tMin) {
  const d = Math.floor(tMin / 1440),
    h = (tMin % 1440) / 60,
    doy = D0 + d;
  const g = ((2 * Math.PI) / 365) * (doy - 1 + (h - 12) / 24);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl =
    0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const tz = d < 13 ? 60 : 0; // BST up to 28 October, then GMT (light-weather.json clock_rule)
  const tst = h * 60 + eq + 4 * LON_DEG - tz;
  const ha = (tst / 4 - 180) * D2R;
  const lat = LAT_DEG * D2R;
  const cz = Math.sin(lat) * Math.sin(decl) + Math.cos(lat) * Math.cos(decl) * Math.cos(ha);
  return 90 - (Math.acos(Math.max(-1, Math.min(1, cz))) * 180) / Math.PI;
}

// The state by the sun's elevation and the hour (light-weather.json states; colour_grade.state_for_elevation).
export function stateAt(elev, h) {
  if (elev >= -0.833) return 'day';
  if (elev <= -12) return h < 5 ? 'small_hours' : 'night';
  return h < 12 ? 'dawn' : 'dusk';
}
// The grade the file holds for a state; night and dawn stand in for the two states the file does not grade.
const GRADE_STATE = { day: 'day', dusk: 'dusk', night: 'night', small_hours: 'night', dawn: 'dusk' };
export function gradeFor(state) {
  const g = LW.colour_grade.by_state[GRADE_STATE[state] || 'day'];
  return {
    white_balance_K: g.white_balance_K,
    contrast: g.contrast,
    saturation: g.saturation,
    lift_rgb: g.lift_rgb.slice(),
    gamma_rgb: g.gamma_rgb.slice(),
    gain_rgb: g.gain_rgb.slice(),
    // the rest of the file's grade for the shader (O2 reads only the six above)
    grain: g.grain,
    vignette: g.vignette,
    bloom: g.bloom,
  };
}

// The exposure pin: elevation_keys.curves.exposure_pin, interpolated in log space (its "log": true), held at
// the end keys (5.12.2 step 2; "held 4.0 above +6 degrees").
export function pinAt(elev) {
  const c = LW.elevation_keys.curves.exposure_pin;
  const k = [...c.keys].sort((a, b) => a[0] - b[0]);
  if (elev <= k[0][0]) return k[0][1];
  if (elev >= k[k.length - 1][0]) return k[k.length - 1][1];
  for (let i = 0; i < k.length - 1; i++) {
    const [e0, v0] = k[i],
      [e1, v1] = k[i + 1];
    if (elev >= e0 && elev <= e1) {
      const f = (elev - e0) / (e1 - e0);
      return c.log ? Math.exp(Math.log(v0) + f * (Math.log(v1) - Math.log(v0))) : v0 + f * (v1 - v0);
    }
  }
  return k[0][1];
}

// ---------- the eye ----------
// The look switch is not game state: it is never saved (README "What the game owes").
let adaptationOn = true;
let adaptation = 1.0; // the eye as it stands; 1 at a start, the street's value
let indoor = false;
let meterAvg = 0.18; // linear scene luminance, the last drawn frame's 7 by 5 log average
let meterOk = false;
let target = 1.0; // the eye's target: set when the place or the state changes, then held (B-115)
let envKey = '';
let needTarget = true;
let envElapsed = 0; // step time since the place or state changed, so a late reading still counts from the change

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const luma709 = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const srgbToLinear = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));

// Colour temperature to RGB gains against 6500 K (Tanner Helland's approximation, used only for the balance).
const kelvinRGB = (k) => {
  const t = k / 100;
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
  return [clamp(r, 0, 255), clamp(g, 0, 255), clamp(b, 0, 255)];
};
const WB0 = kelvinRGB(6500);
const wbGains = (k) => {
  const c = kelvinRGB(k);
  return [c[0] / WB0[0], c[1] / WB0[1], c[2] / WB0[2]];
};

// A launch starts the eye afresh (look() is not saved): the same seed and acts draw the same first frame.
export function resetLook() {
  adaptationOn = true;
  adaptation = 1.0;
  indoor = false;
  meterAvg = 0.18;
  meterOk = false;
  target = 1.0;
  envKey = '';
  needTarget = true;
  envElapsed = 0;
}
export const setLookIndoor = (on) => {
  indoor = !!on;
};
export const lookIndoor = () => indoor;

// The picture's own 7 by 5 grid, centre-weighted: a log average of its linear luminance, read from the
// canvas the page has just drawn (5.12.2 step 2). The tone map is undone and the exposure divided out, so the
// eye measures the scene and not its own exposure: without that, the target rises with every rise it causes
// and never settles (tried first, B-114).
let meterCanvas = null,
  meterCtx = null;
// Inverse of the ACES Hill fit (the blend's larger share), so a display value gives back a scene value.
const invAces = (y) => {
  if (y <= 0) return 0;
  if (y >= 1) return 8;
  const a = 2.43 * y - 2.51,
    b = 0.59 * y - 0.03,
    c = 0.14 * y,
    d = b * b - 4 * a * c;
  const r1 = (-b + Math.sqrt(Math.max(0, d))) / (2 * a),
    r2 = (-b - Math.sqrt(Math.max(0, d))) / (2 * a);
  const r = Math.max(r1, r2);
  return r > 0 ? r : Math.max(0, y);
};
export function meterPicture(src) {
  try {
    if (!meterCanvas) {
      meterCanvas = document.createElement('canvas');
      meterCanvas.width = K.gridW;
      meterCanvas.height = K.gridH;
      meterCtx = meterCanvas.getContext('2d', { willReadFrequently: true });
    }
    meterCtx.drawImage(src, 0, 0, K.gridW, K.gridH);
    const d = meterCtx.getImageData(0, 0, K.gridW, K.gridH).data;
    const t = G.t,
      elev = sunElevationDeg(t);
    const e = Math.max(1e-4, pinAt(elev) * K.pinScale * (adaptationOn ? adaptation : 1));
    let sum = 0,
      wsum = 0,
      any = 0;
    for (let j = 0; j < K.gridH; j++)
      for (let i = 0; i < K.gridW; i++) {
        const p = (j * K.gridW + i) * 4;
        const l = luma709(srgbToLinear(d[p] / 255), srgbToLinear(d[p + 1] / 255), srgbToLinear(d[p + 2] / 255));
        const r = invAces(l) / e;
        const cx = i - (K.gridW - 1) / 2,
          cy = j - (K.gridH - 1) / 2;
        const w = Math.exp(-(cx * cx + cy * cy) / 8);
        sum += w * Math.log(Math.max(r, 1e-5));
        wsum += w;
        if (Number.isFinite(r) && r > 1e-5) any++;
      }
    if (any >= 3) {
      meterAvg = Math.exp(sum / wsum);
      meterOk = true;
      if (needTarget) {
        // The eye's target is set when the place or the light state changes, then held: a real eye adjusts to a
        // new room, it does not retarget with every sway of the view (B-115).
        target = clamp(Math.pow(Math.max(K.key, 1e-4) / Math.max(meterAvg, 1e-4), K.power), indoor ? K.inMin : K.outMin, indoor ? K.inMax : K.outMax);
        // the eye began adjusting at the change; the reading that sets its target came a frame or two later, so
        // the steps since the change are paid now, at the same time constant (B-115)
        if (envElapsed > 0) adaptation += (target - adaptation) * (1 - Math.exp(-envElapsed / Math.max(K.tau, 1e-3)));
        needTarget = false;
        envElapsed = 0;
      }
    }
  } catch (e) {
    /* the picture could not be read this frame: the last reading stands */
  }
}
export const meterReading = () => ({ average: meterAvg, ok: meterOk });

// One logic step of the eye: the factor to the power 0.85 from key over the average, clamped outdoors 0.6 to
// 1.0 so adaptation never brightens the street; indoors 0.6 to 2.0 (5.12.2 step 2). dt is step time.
export function lookStep(dt) {
  const t = G.t,
    key = (indoor ? 'in:' : 'out:') + stateAt(sunElevationDeg(t), (t % 1440) / 60);
  if (key !== envKey) {
    envKey = key;
    needTarget = true;
    envElapsed = 0;
  }
  if (needTarget) envElapsed += dt;
  const k = 1 - Math.exp(-dt / Math.max(K.tau, 1e-3));
  adaptation += (target - adaptation) * k;
  if (!(adaptation >= K.outMin && adaptation <= K.inMax)) adaptation = clamp(adaptation, K.outMin, K.inMax);
}

// What LEDGER.look() returns (README): the look's state as plain data.
export function lookRead(opts) {
  if (opts && typeof opts.adaptation === 'boolean') adaptationOn = opts.adaptation;
  return lookState();
}
export function lookState() {
  const t = G.t;
  const elev = sunElevationDeg(t),
    h = (t % 1440) / 60,
    state = stateAt(elev, h);
  const grade = gradeFor(state);
  return {
    state,
    indoor,
    adaptation: Math.round(adaptation * 1e6) / 1e6,
    pin: Math.round(pinAt(elev) * 1e6) / 1e6,
    sunElevationDeg: Math.round(elev * 1e3) / 1e3,
    grade,
    toneMap: { agx: K.agx },
    rendererToneMapping: 'none',
  };
}
export const adaptationIsOn = () => adaptationOn;
export const adaptationNow = () => adaptation;

// ---------- the grade pass ----------
// The part's chain, from the high-range target: exposure, white balance, lift/gamma/gain, the tone curve,
// contrast and saturation, the ACES/AgX blend, split toning, vignette, chromatic aberration, grain and the
// sRGB write. Bloom runs before exposure, in high range (effects.js).
const AGX = `
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
  vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
  vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
vec3 agxCurve(vec3 x){ vec3 x2 = x*x; vec3 x4 = x2*x2;
  return 15.5*x4*x2 - 40.14*x4*x + 31.96*x4 - 6.868*x2*x + 0.4298*x2 + 0.1191*x - 0.00232; }
vec3 AgX(vec3 c){
  const mat3 Inset = mat3(vec3(0.856627153315983,0.137318972929847,0.11189821299995),
    vec3(0.0951212405381588,0.761241990602591,0.0767994186031903),
    vec3(0.0482516061458583,0.101439036467562,0.811302368396859));
  const mat3 Outset = mat3(vec3(1.1271005818144368,-0.1413297634984383,-0.14132976349843826),
    vec3(-0.11060664309660323,1.157823702216272,-0.11060664309660294),
    vec3(-0.016493938717834573,-0.016493938717834257,1.2519364065950405));
  const float MinEv = -12.47393, MaxEv = 4.026069;
  c = LINEAR_SRGB_TO_LINEAR_REC2020 * c;
  c = Inset * c;
  c = max(c, vec3(1e-10));
  c = (log2(c) - MinEv) / (MaxEv - MinEv);
  c = agxCurve(clamp(c, 0.0, 1.0));
  c = Outset * c;
  c = pow(max(c, vec3(0.0)), vec3(2.2));
  c = LINEAR_REC2020_TO_LINEAR_SRGB * c;
  return clamp(c, 0.0, 1.0);
}`;

const FRAG = `uniform sampler2D tDiffuse; uniform sampler2D uCurve;
uniform float uTime, uExposure, uAgx, uAgxGain, uContrast, uSat, uGrain, uVignette, uLight, uCA, uNight, uHurt, uFade;
uniform vec3 uWB, uLift, uGain, uGamma, uSplit;
varying vec2 vUv;
${AGX}
vec3 aceHill(vec3 c){ return clamp((c*(2.51*c+0.03))/(c*(2.43*c+0.59)+0.14), 0.0, 1.0); }
vec3 linToSrgb(vec3 c){ c = clamp(c, 0.0, 1.0);
  return mix(c*12.92, 1.055*pow(c, vec3(1.0/2.4))-0.055, step(0.0031308, c)); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
void main(){
  vec2 q = vUv - 0.5;
  vec2 off = q * dot(q,q) * uCA * 2.0;
  vec3 c;
  c.r = texture2D(tDiffuse, vUv + off).r;
  c.g = texture2D(tDiffuse, vUv).g;
  c.b = texture2D(tDiffuse, vUv - off).b;
  c *= uExposure;                 // the pin times eye adaptation
  c *= uWB;                       // white balance
  c = c*uGain + uLift;            // lift and gain
  c = pow(max(c, 0.0), 1.0/uGamma); // gamma
  vec3 t = clamp(c, 0.0, 1.0);    // the tone curve, from colour_grade.tone_curve
  c = vec3(texture2D(uCurve, vec2(t.r,0.5)).r, texture2D(uCurve, vec2(t.g,0.5)).r, texture2D(uCurve, vec2(t.b,0.5)).r);
  c = (c - 0.18) * uContrast + 0.18;
  float l = dot(c, vec3(0.2126,0.7152,0.0722));
  c = mix(vec3(l), c, uSat);
  c = mix(aceHill(c * uAgxGain), AgX(c), uAgx);  // the fixed blend: ACES and AgX at 0.25 AgX
  float lum = dot(c, vec3(0.2126,0.7152,0.0722));
  float sh = 1.0 - smoothstep(0.03, 0.55, lum);  // night: the shadow side at half, the warm side off
  c *= mix(vec3(1.0), uSplit, sh * uNight);
  float vd = length(q * vec2(1.0, 1.12)) * 2.0;
  float vig = smoothstep(mix(0.70, 1.04, uLight), mix(0.13, 0.34, uLight), vd);
  c *= mix(1.0 - uVignette, 1.0, vig);
  float w = 4.0 * lum * (1.0 - lum);              // grain: lighter in highlights and in black
  float g = hash(vUv * vec2(1920.0, 1080.0) + floor(uTime * 24.0) * 61.0);
  c += (g - 0.5) * uGrain * w;
  float hv = length(q) * 2.0;
  c = mix(c, vec3(0.22, 0.0, 0.0), uHurt * clamp(hv, 0.0, 1.0) * 0.85);
  gl_FragColor = vec4(linToSrgb(c) * uFade, 1.0);
}`;

export function makeLookPass() {
  const uniforms = {
    tDiffuse: { value: null },
    uCurve: { value: toneCurveTexture() },
    uTime: { value: 0 },
    uExposure: { value: 1 },
    uWB: { value: new THREE.Vector3(1, 1, 1) },
    uLift: { value: new THREE.Vector3(0, 0, 0) },
    uGain: { value: new THREE.Vector3(1, 1, 1) },
    uGamma: { value: new THREE.Vector3(1, 1, 1) },
    uSplit: { value: new THREE.Vector3(K.split[0], K.split[1], K.split[2]) },
    uContrast: { value: 1 },
    uSat: { value: 1 },
    uAgx: { value: K.agx },
    uAgxGain: { value: K.acesGain },
    uGrain: { value: 0 },
    uVignette: { value: 0.3 },
    uLight: { value: 1 },
    uCA: { value: K.ca },
    uNight: { value: 0 },
    uHurt: { value: 0 },
    uFade: { value: 1 },
  };
  return {
    uniforms,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: FRAG,
  };
}

// colour_grade.tone_curve.points_in_out as a 256-step table (the file owns the curve).
let curveTex = null;
function toneCurveTexture() {
  if (curveTex) return curveTex;
  const pts = LW.colour_grade.tone_curve.points_in_out;
  const data = new Uint8Array(256 * 4);
  for (let i = 0; i < 256; i++) {
    const x = i / 255;
    let y = x;
    for (let j = 0; j < pts.length - 1; j++) {
      const [x0, y0] = pts[j],
        [x1, y1] = pts[j + 1];
      if (x >= x0 && x <= x1) {
        y = y0 + ((x - x0) / Math.max(1e-6, x1 - x0)) * (y1 - y0);
        break;
      }
      if (x > pts[pts.length - 1][0]) y = pts[pts.length - 1][1];
    }
    const v = Math.round(clamp(y, 0, 1) * 255);
    data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  }
  curveTex = new THREE.DataTexture(data, 256, 1, THREE.RGBAFormat);
  curveTex.magFilter = curveTex.minFilter = THREE.LinearFilter;
  curveTex.wrapS = curveTex.wrapT = THREE.ClampToEdgeWrapping;
  curveTex.needsUpdate = true;
  return curveTex;
}

// The weather's own multipliers (colour_grade.by_weather).
function weatherOf() {
  const w = G.weather && G.weather.kind;
  const key = w === 'dry' || w === 'dry_overcast' ? 'dry_overcast' : w === 'rain' ? 'rain' : 'drizzle';
  return LW.colour_grade.by_weather[key];
}

// What this drawn frame shows: the state, the pin, the grade, the eye. Uniforms set from the data each frame.
export function applyLook(pass, time, light) {
  if (!pass || !pass.uniforms) return;
  const st = lookState();
  const g = gradeFor(st.state),
    w = weatherOf();
  const u = pass.uniforms;
  const exposure = st.pin * K.pinScale * (adaptationOn ? adaptation : 1);
  u.uExposure.value = exposure;
  u.uTime.value = time;
  const wb = wbGains(g.white_balance_K);
  u.uWB.value.set(wb[0], wb[1], wb[2]);
  u.uLift.value.set(g.lift_rgb[0], g.lift_rgb[1], g.lift_rgb[2] + w.lift_blue_add);
  u.uGain.value.set(g.gain_rgb[0], g.gain_rgb[1], g.gain_rgb[2]);
  u.uGamma.value.set(g.gamma_rgb[0], g.gamma_rgb[1], g.gamma_rgb[2]);
  u.uContrast.value = g.contrast * w.contrast_mult;
  u.uSat.value = g.saturation * w.saturation_mult;
  u.uGrain.value = K.grainDay * (g.grain / LW.colour_grade.by_state.day.grain);
  const base = g.vignette;
  u.uVignette.value = clamp(base + K.vigTerm * (1 - clamp(light, 0, 1)), 0, K.vigClamp);
  u.uLight.value = clamp(light, 0, 1);
  u.uNight.value = st.state === 'night' ? 1 : st.state === 'small_hours' ? 1 : 0;
  return { state: st.state, exposure };
}
// Bloom's strength for the state, scaled so the grey day mixes at the note's 0.065 (5.12.2 step 1).
export function bloomStrength() {
  const st = lookState();
  const g = gradeFor(st.state);
  const day = LW.colour_grade.by_state.day.bloom;
  const v = (LW.colour_grade.by_state[GRADE_STATE[st.state] || 'day'].bloom || day) / day;
  return K.bloomDay * v;
}
