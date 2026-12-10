// Builds: 5.12.2 (steps 2 to 4: the exposure pin, eye adaptation, the grade and the tone map) 5.4.1 (the day one
// stop darker, never brightened) 5.4.3 (one colour grade, light-weather.json colour_grade's numbers) 5.10.
// The look's state as plain data for the harness (window.LEDGER.look, test/oracles/C5/README.md). Render code only:
// nothing here is saved or read by the simulation. Adaptation advances with the logic step (lookStep), never the
// frame, so a frame drawn twice with no step between is the same frame and one seed reads the same twice (A1).
// Numbers: light-weather.json (the pin, the browser unit, the grade, the place and calendar) and data/tune.json
// look.* (adaptation and tone map rows, each with its src).
import { elevation_keys, colour_grade, location, calendar } from '../../data/light-weather.json';
import { num, text } from '../game/data.js';
import { THREE } from './core.js';
import { G } from '../state.js';
import { contrastMask, HC } from './contrast.js';

const CURVES = elevation_keys.curves;
const A = {
  key: num('look.adapt_key'),
  power: num('look.adapt_power'),
  tau: num('look.adapt_time_constant_s'),
  gw: num('look.adapt_grid_w'),
  gh: num('look.adapt_grid_h'),
  sigma: num('look.adapt_centre_sigma'),
  outMin: num('look.adapt_outdoor_min'),
  outMax: num('look.adapt_outdoor_max'),
  inMin: num('look.adapt_indoor_min'),
  inMax: num('look.adapt_indoor_max'),
  every: num('look.adapt_meter_every_steps'),
  roomSteps: num('look.adapt_room_meter_steps'),
  mw: num('look.adapt_meter_width_px'),
  mh: num('look.adapt_meter_height_px'),
  agx: num('look.tonemap_agx_share'),
  vigTerm: num('look.vignette_light_term'),
  vigClamp: num('look.vignette_clamp'),
  vigIn: num('look.vignette_inner_radius'),
  vigCorner: num('look.vignette_corner_radius'),
  grainDay: num('look.grain_day'),
  acesIn: num('look.tonemap_aces_input_scale'),
  bloomDay: num('look.bloom_day_mix'),
  ca: num('look.chromatic_aberration'),
  splitR: num('look.split_shadow_r'),
  splitG: num('look.split_shadow_g'),
  splitB: num('look.split_shadow_b'),
  splitLo: num('look.split_luma_lo'),
  splitHi: num('look.split_luma_hi'),
  splitNight: num('look.split_shadow_night'),
  fxaaMin: num('look.fxaa_edge_threshold_min'),
  fxaaEdge: num('look.fxaa_edge_threshold'),
  fxaaSharp: num('look.fxaa_edge_sharpness'),
  unsharp: num('look.unsharp'),
  unsharpLo: num('look.unsharp_edge_lo'),
  unsharpHi: num('look.unsharp_edge_hi'),
  dither: num('look.dither'),
};
const SUNSET = num('look.sunset_elevation_deg'),
  NAUTICAL = num('look.nautical_elevation_deg'),
  SMALL_UNTIL = num('look.small_hours_until_game_hour'),
  BST_ENDS_DAY = num('look.bst_ends_story_day'),
  BST_ENDS_HOUR = num('look.bst_ends_game_hour');

// a curve of elevation_keys at an elevation: linear, or in log space where the curve says so; held at the end keys
export function curveAt(c, elev) {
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
  return k[k.length - 1][1];
}

// The sun's centre elevation (degrees, no refraction) at the game's minute: NOAA's solar equations, from the calendar's
// first day (light-weather.json calendar.starts), the clock (local civil time, BST until the story day and hour of the
// clock change, then GMT) and the place (location). Pure arithmetic on the game clock.
function daysFromCivil(y, m, d) {
  y -= m <= 2 ? 1 : 0;
  const era = Math.floor(y / 400),
    yoe = y - era * 400,
    doy = Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1,
    doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468; // days since 1970-01-01
}
const [CY, CM, CD] = calendar.starts.split('-').map(Number);
const JD0 = daysFromCivil(CY, CM, CD) + 2440587.5; // Julian day at 00:00 UTC on the first day
const RAD = Math.PI / 180;
export function sunElevation(t = G.t) {
  const dayN = Math.floor(t / 1440),
    local = t - dayN * 1440;
  const bst = dayN < BST_ENDS_DAY - 1 || (dayN === BST_ENDS_DAY - 1 && local < BST_ENDS_HOUR * 60);
  const utcMin = local - (bst ? 60 : 0);
  const jd = JD0 + dayN + utcMin / 1440,
    T = (jd - 2451545.0) / 36525;
  const L0 = (((280.46646 + T * (36000.76983 + T * 0.0003032)) % 360) + 360) % 360,
    M = 357.52911 + T * (35999.05029 - 0.0001537 * T),
    e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C =
    Math.sin(M * RAD) * (1.914602 - T * (0.004817 + 0.000014 * T)) +
    Math.sin(2 * M * RAD) * (0.019993 - 0.000101 * T) +
    Math.sin(3 * M * RAD) * 0.000289;
  const omega = 125.04 - 1934.136 * T,
    lambda = L0 + C - 0.00569 - 0.00478 * Math.sin(omega * RAD);
  const eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60,
    eps = eps0 + 0.00256 * Math.cos(omega * RAD);
  const decl = Math.asin(Math.sin(eps * RAD) * Math.sin(lambda * RAD));
  const y = Math.pow(Math.tan((eps * RAD) / 2), 2);
  const eqt =
    (4 / RAD) *
    (y * Math.sin(2 * L0 * RAD) -
      2 * e * Math.sin(M * RAD) +
      4 * e * y * Math.sin(M * RAD) * Math.cos(2 * L0 * RAD) -
      0.5 * y * y * Math.sin(4 * L0 * RAD) -
      1.25 * e * e * Math.sin(2 * M * RAD));
  const tst = (((utcMin + eqt + 4 * location.lon_deg_e) % 1440) + 1440) % 1440,
    ha = tst / 4 - 180;
  const lat = location.lat_deg_n * RAD;
  const cz = Math.sin(lat) * Math.sin(decl) + Math.cos(lat) * Math.cos(decl) * Math.cos(ha * RAD);
  return 90 - Math.acos(Math.max(-1, Math.min(1, cz))) / RAD;
}

// light-weather.json's state at an elevation and clock: day above sunset; after noon, dusk to nautical dusk, then
// night to 00:00; before noon, small hours to 05:00, night from then to nautical dawn (the file's hourly rows), then
// dawn to sunrise.
export function stateOf(elev, gameHour) {
  if (elev > SUNSET) return 'day';
  if (gameHour >= 12) return elev > NAUTICAL ? 'dusk' : 'night';
  if (gameHour < SMALL_UNTIL) return 'small_hours';
  return elev <= NAUTICAL ? 'night' : 'dawn';
}

// The grade now applied: colour_grade.by_state for day, dusk and night; across dusk and dawn a linear mix by
// elevation from the day row at sunset through the dusk row half way to the night row at nautical (B-110, the
// file's state_for_elevation); small hours read the night row. by_weather is C6's (B-110).
const FIELDS = ['white_balance_K', 'contrast', 'saturation', 'lift_rgb', 'gamma_rgb', 'gain_rgb'];
const ROWS = colour_grade.by_state;
const mixRow = (a, b, f) => {
  const o = {};
  for (const k of FIELDS) o[k] = Array.isArray(a[k]) ? a[k].map((x, i) => x + (b[k][i] - x) * f) : a[k] + (b[k] - a[k]) * f;
  return o;
};
const copyRow = (a) => mixRow(a, a, 0);
// a per-state number of colour_grade (vignette base, grain) by the same mix as the grade
function byState(table, state, elev) {
  if (state === 'day') return table.day;
  if (state === 'night' || state === 'small_hours') return table.night;
  const f = Math.max(0, Math.min(1, (SUNSET - elev) / (SUNSET - NAUTICAL)));
  return f < 0.5 ? table.day + (table.dusk - table.day) * (f / 0.5) : table.dusk + (table.night - table.dusk) * ((f - 0.5) / 0.5);
}
export function gradeOf(state, elev) {
  if (state === 'day') return copyRow(ROWS.day);
  if (state === 'night' || state === 'small_hours') return copyRow(ROWS.night);
  const f = Math.max(0, Math.min(1, (SUNSET - elev) / (SUNSET - NAUTICAL)));
  return f < 0.5 ? mixRow(ROWS.day, ROWS.dusk, f / 0.5) : mixRow(ROWS.dusk, ROWS.night, (f - 0.5) / 0.5);
}

// White balance as a von Kries scale from D65 to the daylight locus at K (CIE daylight chromaticity, then XYZ to
// linear sRGB), normalised to keep luminance: a camera balanced to K neutralises light of that colour.
function locusRGB(K) {
  const T = Math.max(4000, Math.min(25000, K));
  const x =
    T <= 7000
      ? -4.607e9 / (T * T * T) + 2.9678e6 / (T * T) + 0.09911e3 / T + 0.244063
      : -2.0064e9 / (T * T * T) + 1.9018e6 / (T * T) + 0.24748e3 / T + 0.23704;
  const y = -3.0 * x * x + 2.87 * x - 0.275;
  const X = x / y,
    Z = (1 - x - y) / y;
  return [3.2406 * X - 1.5372 - 0.4986 * Z, -0.9689 * X + 1.8758 + 0.0415 * Z, 0.0557 * X - 0.204 + 1.057 * Z];
}
const D65 = locusRGB(6504);
export function whiteBalance(K) {
  const w = locusRGB(K),
    m = D65.map((d, i) => d / w[i]);
  const l = 0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2];
  return m.map((v) => v / l);
}

// The look pass: exposure (pin x browser unit x adaptation), then colour_grade.order: white balance, lift gamma and
// gain, the tone curve (contrast about mid grey), saturation, then the tone map (ACES Hill fit, input x 1.3, blended
// with AgX at 0.25 AgX, AgX's look at 1.0); colour_grade.tone_curve's points after it, in display range (B-110).
// The renderer's own tone mapping is off; OutputPass only encodes sRGB after this.
const TC = colour_grade.tone_curve.points_in_out;
export function makeLookPass(ShaderPass) {
  return new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      uExposure: { value: 1 },
      uWB: { value: new THREE.Vector3(1, 1, 1) },
      uLift: { value: new THREE.Vector3() },
      uGamma: { value: new THREE.Vector3(1, 1, 1) },
      uGain: { value: new THREE.Vector3(1, 1, 1) },
      uContrast: { value: 1 },
      uSat: { value: 1 },
      uAgx: { value: A.agx },
      uAcesIn: { value: A.acesIn },
      uCurveX: { value: TC.map((p) => p[0]) },
      uCurveY: { value: TC.map((p) => p[1]) },
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uExposure; uniform vec3 uWB; uniform vec3 uLift; uniform vec3 uGamma; uniform vec3 uGain;
      uniform float uContrast; uniform float uSat; uniform float uAgx; uniform float uAcesIn; uniform float uCurveX[${TC.length}]; uniform float uCurveY[${TC.length}]; varying vec2 vUv;
      vec3 rrtOdt(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
      vec3 aces(vec3 c){
        const mat3 inM = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);
        const mat3 outM = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
        return clamp(outM * rrtOdt(inM * (c * uAcesIn)), 0.0, 1.0); }
      vec3 agxContrast(vec3 x){ vec3 x2 = x * x; vec3 x4 = x2 * x2; return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232; }
      vec3 agx(vec3 c){
        const mat3 m = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051, 0.0784335999999992, 0.878468636469772, 0.0784336, 0.0792237451477643, 0.0791661274605434, 0.879142973793104);
        const mat3 mi = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438, -0.0980208811401368, 1.15190312990417, -0.0980434501171241, -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
        const float lo = -12.47393; const float hi = 4.026069;
        vec3 v = m * c; v = clamp(log2(max(v, vec3(1e-10))), lo, hi); v = (v - lo) / (hi - lo); v = agxContrast(v);
        v = mi * v; return clamp(pow(max(v, vec3(0.0)), vec3(2.2)), 0.0, 1.0); }
      float curve(float x){ float y = uCurveY[0];
        for (int i = 0; i < ${TC.length - 1}; i++) { if (x >= uCurveX[i]) y = mix(uCurveY[i], uCurveY[i + 1], clamp((x - uCurveX[i]) / (uCurveX[i + 1] - uCurveX[i]), 0.0, 1.0)); }
        return y; }
      void main(){ vec3 c = max(texture2D(tDiffuse, vUv).rgb, vec3(0.0)) * uExposure;
        c *= uWB;
        c = pow(max(uGain * c + uLift * (1.0 - min(c, vec3(1.0))), vec3(0.0)), 1.0 / uGamma);
        c = 0.18 * pow(c / 0.18 + 1e-6, vec3(uContrast));
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = max(mix(vec3(l), c, uSat), vec3(0.0));
        c = mix(aces(c), agx(c), uAgx);
        c = vec3(curve(c.r), curve(c.g), curve(c.b));
        gl_FragColor = vec4(c, 1.0); }`,
  });
}

// Eye adaptation (5.12.2 step 2): a 7 by 5 grid of the picture before exposure, centre-weighted, log average; the
// factor (key / average) to the power 0.85, clamped outdoors 0.6 to 1.0 (never brighter than the pin) and indoors
// 0.6 to 2.0; eased with a 1.5 s time constant on the logic step. The meter renders the scene small from the game's
// camera every few steps and as soon as the camera's space turns (street to room), as page work after the steps, so
// the stepped clock reads the same each run; the frame's real time never moves it.
const L = {
  adaptation: 1,
  target: 1,
  on: true,
  indoor: false,
  elev: 0,
  state: 'day',
  pin: 1,
  unit: 1,
  grade: copyRow(ROWS.day),
  wb: [1, 1, 1],
  since: 1e9,
  sinceTurn: 0,
  owed: true,
  metered: false,
  logAvg: null,
};
let meterRT = null,
  gridRT = null,
  gridScene = null,
  gridCam = null,
  gridMat = null,
  gridPx = null;
function meterParts() {
  if (meterRT) return;
  meterRT = new THREE.WebGLRenderTarget(A.mw, A.mh, { type: THREE.HalfFloatType });
  gridRT = new THREE.WebGLRenderTarget(A.gw, A.gh, { type: THREE.UnsignedByteType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  gridMat = new THREE.ShaderMaterial({
    uniforms: { tSrc: { value: meterRT.texture }, uGrid: { value: new THREE.Vector2(A.gw, A.gh) } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    // each cell: the mean of log2 luminance over 6 by 6 taps inside it, packed in 16 bits (red high, green low)
    fragmentShader: `uniform sampler2D tSrc; uniform vec2 uGrid; varying vec2 vUv;
      void main(){ vec2 cell = floor(vUv * uGrid); float s = 0.0;
        for (int j = 0; j < 6; j++) for (int i = 0; i < 6; i++) {
          vec2 uv = (cell + (vec2(float(i), float(j)) + 0.5) / 6.0) / uGrid;
          vec3 c = max(texture2D(tSrc, uv).rgb, vec3(0.0)); s += log2(dot(c, vec3(0.2126, 0.7152, 0.0722)) + 1e-5); }
        float v = clamp((s / 36.0 + 16.0) / 24.0, 0.0, 1.0) * 255.0; float hi = floor(v);
        gl_FragColor = vec4(hi / 255.0, fract(v), 0.0, 1.0); }`,
    depthTest: false,
    depthWrite: false,
  });
  gridScene = new THREE.Scene();
  gridScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), gridMat));
  gridCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  gridPx = new Uint8Array(A.gw * A.gh * 4);
}
const W = [];
function weights() {
  if (W.length) return W;
  for (let j = 0; j < A.gh; j++)
    for (let i = 0; i < A.gw; i++) {
      const dx = ((i + 0.5) / A.gw) * 2 - 1,
        dy = ((j + 0.5) / A.gh) * 2 - 1;
      W.push(Math.exp(-(dx * dx + dy * dy) / (2 * A.sigma * A.sigma)));
    }
  return W;
}
function meter(gfx) {
  const { renderer, scene, camera, meterRender, setLights, place } = gfx;
  if (!renderer || !scene || !camera || !meterRender) return null;
  meterParts();
  if (place) place(camera); // the people and Frank where the next drawn frame puts them (a room with its people in it)
  if (setLights) setLights(); // the room's light or the street's, as the next drawn frame will have it
  const old = renderer.getRenderTarget();
  renderer.setRenderTarget(meterRT);
  renderer.clear();
  meterRender(scene, camera);
  renderer.setRenderTarget(gridRT);
  meterRender(gridScene, gridCam);
  renderer.readRenderTargetPixels(gridRT, 0, 0, A.gw, A.gh, gridPx);
  renderer.setRenderTarget(old);
  const w = weights();
  let s = 0,
    sw = 0;
  for (let k = 0; k < A.gw * A.gh; k++) {
    const v = (gridPx[k * 4] + gridPx[k * 4 + 1] / 255) / 255;
    s += w[k] * (v * 24 - 16);
    sw += w[k];
  }
  return s / sw; // log2 of the weighted log-average luminance before exposure
}

// The look's numbers now: the elevation, state, pin, unit and grade (cheap; called on each step and frame).
function settle(gameHour, indoor) {
  L.elev = sunElevation();
  L.state = stateOf(L.elev, gameHour);
  L.pin = curveAt(CURVES.exposure_pin, L.elev);
  L.unit = curveAt(CURVES.browser_exposure_unit, L.elev);
  L.grade = gradeOf(L.state, L.elev);
  L.wb = whiteBalance(L.grade.white_balance_K);
  L.indoor = !!indoor;
}
// One logic step (STEP_SECONDS): ease adaptation toward its target. Maths only: the meter's render and pixel read
// are page work after the steps (lookMeter, called where the page shows the steps' result), never inside the step
// call, so A1's logic step neither pays for them nor hides them (B-120). A street-room turn makes a read owed.
export function lookStep(dt, gameHour, indoor) {
  const turned = !!indoor !== L.indoor;
  settle(gameHour, indoor);
  L.since++;
  L.sinceTurn = turned ? 0 : L.sinceTurn + 1;
  if (turned) L.owed = true;
  const lo = L.indoor ? A.inMin : A.outMin,
    hi = L.indoor ? A.inMax : A.outMax;
  L.target = Math.max(lo, Math.min(hi, L.target));
  L.adaptation += (L.target - L.adaptation) * (1 - Math.exp(-dt / A.tau));
  L.adaptation = Math.max(lo, Math.min(hi, L.adaptation));
}
// The meter, as page work after the steps (the door's tick and the frame loop both show their steps' result once,
// main.js present()): read when owed (a street-room turn, the first read) or every adapt_meter_every_steps steps;
// a room's level is held once the camera has settled. The read sets the target the next steps ease toward; on the
// stepped clock it runs at the same step counts each run. True when it metered.
export function lookMeter(gfx) {
  const held = L.indoor && L.metered && L.sinceTurn > A.roomSteps; // a room's level is held once the camera has settled
  if (!gfx || held || !(L.owed || !L.metered || L.since >= A.every)) return false;
  const lg = meter(gfx);
  if (lg === null) return false;
  L.since = 0;
  L.owed = false;
  L.metered = true;
  L.logAvg = lg;
  const avg = Math.pow(2, lg) * L.pin * L.unit;
  const lo = L.indoor ? A.inMin : A.outMin,
    hi = L.indoor ? A.inMax : A.outMax;
  L.target = Math.max(lo, Math.min(hi, Math.pow(A.key / Math.max(avg, 1e-6), A.power)));
  return true;
}
// 5.12.2 steps 6 and 8 for the last pass: the vignette's corner darkness by state plus the light term at Frank
// (colour_grade.vignette; AX-11's light cue), and the grain's amplitude by state (the note's 0.02 by day, scaled by
// colour_grade.grain's ratios).
export function lastPassUniforms(pass, lightAtFrank) {
  const u = pass.uniforms;
  const base = byState(colour_grade.vignette.base_by_state, L.state, L.elev);
  u.uVig.value = Math.min(A.vigClamp, base + A.vigTerm * (1 - Math.max(0, Math.min(1, lightAtFrank))));
  u.uVigIn.value = A.vigIn;
  u.uVigCorner.value = A.vigCorner;
  // step 5: split toning, the shadow side at half by night and off by day and dusk (mixed through dusk as the grade
  // is); the warm side off in every state (chosen 13c)
  u.uSplit.value = byState({ day: 0, dusk: 0, night: A.splitNight }, L.state, L.elev);
  u.uSplitSh.value.set(A.splitR, A.splitG, A.splitB);
  u.uSplitLo.value = A.splitLo;
  u.uSplitHi.value = A.splitHi;
  // step 7: chromatic aberration, radial with the radius squared (colour_grade's 0.04 maps to the note's 0.0013)
  u.uCA.value = A.ca;
}
// Step 1's strength by state: colour_grade.bloom_halation.bloom_by_state scaled so day mixes at the note's 0.065
// (dusk and night keep the data's ratios: 0.091, 0.117); halation_red on the same scale, while the lamps burn (B-115).
export function bloomOf(lampsOn) {
  const bh = colour_grade.bloom_halation,
    scale = A.bloomDay / bh.bloom_by_state.day;
  return {
    strength: scale * byState(bh.bloom_by_state, L.state, L.elev),
    halation: scale * bh.halation_red * Math.max(0, Math.min(1, lampsOn)),
  };
}
// Step 8, the final pass: FXAA (console style, thresholds 0.0312 and 0.10), a 4-tap unsharp mask of 0.3 eased off on
// edges, grain by state at 24 fps (lighter in highlights and in black) and dither of plus or minus 1/255, as the code
// note's final pass (2.3 row 13) does them, in display space after the sRGB encode.
export function makeFinalPass(ShaderPass) {
  return new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      uTexel: { value: new THREE.Vector2(1 / 1280, 1 / 800) },
      uTime: { value: 0 },
      uGrain: { value: A.grainDay },
      uGrainFps: { value: colour_grade.grain.fps },
      uEdgeMin: { value: A.fxaaMin },
      uEdge: { value: A.fxaaEdge },
      uEdgeSharp: { value: A.fxaaSharp },
      uSharp: { value: A.unsharp },
      uSharpLo: { value: A.unsharpLo },
      uSharpHi: { value: A.unsharpHi },
      uDither: { value: A.dither },
      uCvdOn: { value: 0 },
      uCvd: { value: new THREE.Matrix3() },
      uCvdShift: { value: new THREE.Matrix3() },
      tMask: { value: null },
      uHC: { value: 0 },
      uHcEdge: { value: 2 },
      uHcRim: { value: 2 },
      uHcLight: { value: 1 },
      uHcMin: { value: 7 },
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uTexel; uniform float uTime; uniform float uGrain; uniform float uGrainFps;
      uniform float uEdgeMin; uniform float uEdge; uniform float uEdgeSharp; uniform float uSharp; uniform float uSharpLo; uniform float uSharpHi; uniform float uDither; uniform float uCvdOn; uniform mat3 uCvd; uniform mat3 uCvdShift; varying vec2 vUv;
      uniform sampler2D tMask; uniform float uHC; uniform float uHcEdge; uniform float uHcRim; uniform float uHcLight; uniform float uHcMin;
      float lu(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
      vec4 tap(vec2 uv){ vec3 c = texture2D(tDiffuse, uv).rgb; return vec4(c, lu(c)); }
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      vec3 fxaa(vec3 rgbM, float lumaM){
        float lNW = tap(vUv + vec2(-0.5, -0.5) * uTexel).w, lNE = tap(vUv + vec2(0.5, -0.5) * uTexel).w + 1.0 / 384.0;
        float lSW = tap(vUv + vec2(-0.5, 0.5) * uTexel).w, lSE = tap(vUv + vec2(0.5, 0.5) * uTexel).w;
        float lMax = max(max(lNW, lSW), max(lNE, lSE)), lMin = min(min(lNW, lSW), min(lNE, lSE));
        if (max(lMax, lumaM) - min(lMin, lumaM) < max(uEdgeMin, lMax * uEdge)) return rgbM;
        float sw = lSW - lNE, se = lSE - lNW;
        vec2 d1 = normalize(vec2(sw + se, sw - se) + 1e-6);
        vec4 n1 = tap(vUv - d1 * uTexel * 0.5), p1 = tap(vUv + d1 * uTexel * 0.5);
        vec2 d2 = clamp(d1 / (min(abs(d1.x), abs(d1.y)) * uEdgeSharp + 1e-6), -2.0, 2.0);
        vec4 n2 = tap(vUv - d2 * uTexel * 2.0), p2 = tap(vUv + d2 * uTexel * 2.0);
        vec4 a = n1 + p1, b = (n2 + p2) * 0.25 + a * 0.25;
        return (b.w < lMin || b.w > lMax) ? a.rgb * 0.5 : b.rgb; }
      void main(){ vec4 m = tap(vUv);
        vec3 c = fxaa(m.rgb, m.w);
        vec4 n = tap(vUv + vec2(0.0, -uTexel.y)), s = tap(vUv + vec2(0.0, uTexel.y)), w = tap(vUv + vec2(-uTexel.x, 0.0)), e = tap(vUv + vec2(uTexel.x, 0.0));
        float edge = max(max(n.w, s.w), max(max(w.w, e.w), m.w)) - min(min(n.w, s.w), min(min(w.w, e.w), m.w));
        vec3 blur = (n.rgb + s.rgb + w.rgb + e.rgb) * 0.25;
        c += (m.rgb - blur) * uSharp * (1.0 - smoothstep(uSharpLo, uSharpHi, edge));
        if (uCvdOn > 0.5) { vec3 lin = pow(clamp(c, 0.0, 1.0), vec3(2.2)); lin += uCvdShift * (lin - uCvd * lin); c = pow(clamp(lin, 0.0, 1.0), vec3(1.0 / 2.2)); }
        float l = clamp(lu(c), 0.0, 1.0);
        float g = hash(vUv * vec2(1920.0, 1080.0) + floor(uTime * uGrainFps) * 61.0);
        c += (g - 0.5) * 2.0 * uGrain * 4.0 * l * (1.0 - l);
        c += (hash(vUv * vec2(1931.0, 1087.0) + floor(uTime * uGrainFps) * 17.0 + 7.0) - 0.5) * 2.0 * uDither;
        // AX-11 item 10b, the high-contrast edge (off by default): just outside each edged shape a light line; beyond
        // it a dark rim wherever the light line would stand under 7 to 1 against the picture behind it
        if (uHC > 0.5 && texture2D(tMask, vUv).r < 0.5) {
          float near = 0.0, far = 0.0;
          for (int i = 0; i < 8; i++) { float a = float(i) * 0.7853982; vec2 d = vec2(cos(a), sin(a)) * uTexel;
            near = max(near, texture2D(tMask, vUv + d * uHcEdge).r); far = max(far, texture2D(tMask, vUv + d * (uHcEdge + uHcRim)).r); }
          if (near > 0.5) c = vec3(uHcLight);
          else if (far > 0.5) { float lb = dot(pow(clamp(c, 0.0, 1.0), vec3(2.2)), vec3(0.2126, 0.7152, 0.0722));
            if ((pow(uHcLight, 2.2) + 0.05) / (lb + 0.05) < uHcMin) c = vec3(0.0); }
        }
        gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0); }`,
  });
}
// AX-11's colour-blind filters (the Picture setting colourFilter, off by default): daltonisation in linear RGB, the
// colour simulated by Machado 2009's matrix and the error shifted into channels still told apart (B-117).
const mat3Of = (key) => {
  const r = text(key).split(';').map((row) => row.trim().split(/\s+/).map(Number));
  return new THREE.Matrix3().set(...r[0], ...r[1], ...r[2]);
};
const CVD = {
  'red-green (protanopia)': [mat3Of('look.cvd_protanopia'), mat3Of('look.cvd_shift_red_green')],
  'red-green (deuteranopia)': [mat3Of('look.cvd_deuteranopia'), mat3Of('look.cvd_shift_red_green')],
  'blue-yellow (tritanopia)': [mat3Of('look.cvd_tritanopia'), mat3Of('look.cvd_shift_blue_yellow')],
};
export function finalPassUniforms(pass, t) {
  const u = pass.uniforms,
    gi = colour_grade.grain.intensity_by_state;
  u.uTime.value = t;
  const f = CVD[G.settings.colourFilter];
  u.uCvdOn.value = f ? 1 : 0;
  if (f) {
    u.uCvd.value.copy(f[0]);
    u.uCvdShift.value.copy(f[1]);
  }
  u.uGrain.value = (A.grainDay * byState(gi, L.state, L.elev)) / gi.day;
  // AX-11 item 10b: the high-contrast edge, drawn only when its mask was drawn this frame (contrast.js)
  u.uHC.value = contrastMask.on && contrastMask.rt ? 1 : 0;
  if (contrastMask.rt) u.tMask.value = contrastMask.rt.texture;
  u.uHcEdge.value = HC.edgePx;
  u.uHcRim.value = HC.rimPx;
  u.uHcLight.value = HC.light;
  u.uHcMin.value = HC.minContrast;
  u.uGrainFps.value = colour_grade.grain.fps;
}
// The pass's uniforms for this frame (no change to any state: a frame drawn twice is the same frame).
export function lookUniforms(pass, gameHour, indoor) {
  if (!L.metered) settle(gameHour, indoor);
  const u = pass.uniforms,
    g = L.grade;
  u.uExposure.value = L.pin * L.unit * (L.on ? L.adaptation : 1);
  u.uWB.value.set(L.wb[0], L.wb[1], L.wb[2]);
  u.uLift.value.fromArray(g.lift_rgb);
  u.uGamma.value.fromArray(g.gamma_rgb);
  u.uGain.value.fromArray(g.gain_rgb);
  u.uContrast.value = g.contrast;
  u.uSat.value = g.saturation;
}
// window.LEDGER.look(): the state; look({ adaptation: false | true }) switches adaptation for the pictures (the pin
// alone) from the next drawn frame, with no logic step; a look switch, never saved.
export function look(opts) {
  if (opts && typeof opts.adaptation === 'boolean') L.on = opts.adaptation;
  const g = L.grade;
  return {
    state: L.state,
    indoor: L.indoor,
    adaptation: +L.adaptation.toFixed(6),
    adaptationOn: L.on,
    target: +L.target.toFixed(6),
    pin: +L.pin.toFixed(6),
    unit: +L.unit.toFixed(6),
    exposure: +(L.pin * L.unit * (L.on ? L.adaptation : 1)).toFixed(6),
    sunElevationDeg: +L.elev.toFixed(4),
    meterLog2: L.logAvg === null ? null : +L.logAvg.toFixed(4),
    grade: {
      white_balance_K: g.white_balance_K,
      contrast: g.contrast,
      saturation: g.saturation,
      lift_rgb: [...g.lift_rgb],
      gamma_rgb: [...g.gamma_rgb],
      gain_rgb: [...g.gain_rgb],
    },
    toneMap: { agx: A.agx, acesInput: A.acesIn },
    rendererToneMapping: lookRenderer.toneMapping,
    edged: contrastMask.on ? contrastMask.count : null,
    edgedWhy: contrastMask.why, // AX-11 item 10b: how many things the high-contrast mask edged in the last drawn frame
  };
}
export const lookRenderer = { toneMapping: 'unknown' };
