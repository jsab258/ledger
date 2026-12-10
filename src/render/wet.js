// Builds: 4.8 5.3.2 5.3.3 5.3.4 5.12.1 5.12.3 5.12.4 (C6: the street's one wetness value on every lit material).
// One patch goes onto every lit material the scene draws (5.12.1), whoever made it: the scene is walked, each lit
// material is listed with its kind and its wet row of data/look.json (darkening, roughness multiplier when wet,
// wetness on vertical faces, rain beads), and its shader is given the wet colour, the wet roughness, the flattened
// normal, the dry mask under cover (the nearest sheltered boxes) and, on the ground, the puddle ladder and the
// mirror (5.12.3). A material is outdoor once a shown piece of it has stood inside the map's footprint; a room's own
// materials take no wetness. Frank's clothes carry his coat's wetness indoors and dry at the data's rate.
// The wet read and its look switch (window.LEDGER.wet) are here too. Presentation only: never game state, never saved.
import { THREE, U } from './core.js';
import { lookNum, sunAt } from './look.js';
import { G } from '../state.js';
import LW_TEXT from '../../data/light-weather.json' with { type: 'text' };
import LOOK_TEXT from '../../data/look.json' with { type: 'text' };
import MAP_TEXT from '../../data/map.json' with { type: 'text' };

const WX = JSON.parse(LW_TEXT).weather,
  PROFILE = new Map(WX.profiles.map((p) => [p.id, p])),
  TABLE = new Map(WX.wet_street_table.map((r) => [r.weather, r])),
  FULL = WX.wet_street_table.find((r) => r.wetness === 1),
  ROAD = WX.wet_road,
  ROWS = new Map(JSON.parse(LOOK_TEXT).materials.filter((m) => Array.isArray(m.wet)).map((m) => [m.id, m.wet])),
  MAP = JSON.parse(MAP_TEXT);
// the town's ground plan: the map's footprint and every plot's outline (the landing reaches south of the footprint)
const FOOT = { x: MAP.footprint.x.slice(), y: MAP.footprint.y.slice() };
for (const p of MAP.plots || [])
  for (const q of p.outline || []) {
    FOOT.x = [Math.min(FOOT.x[0], q[0]), Math.max(FOOT.x[1], q[0])];
    FOOT.y = [Math.min(FOOT.y[0], q[1]), Math.max(FOOT.y[1], q[1])];
  }
const SHARE = lookNum('look.wet_shelter_share'),
  EDGE_M = lookNum('look.wet_shelter_edge_m'),
  BOXES = Math.round(lookNum('look.wet_shelter_boxes')),
  UP = lookNum('look.wet_up_from_to'),
  SPLASH_M = lookNum('look.wet_splash_band_m'),
  SAT = lookNum('look.wet_saturation'),
  FLAT = lookNum('look.wet_normal_flatten'),
  DAMP = lookNum('look.wet_dampness_share'),
  PUDDLE = lookNum('look.wet_puddle'),
  LADDER = lookNum('look.wet_ladder'),
  DRY_IN = lookNum('look.wet_carried_dries_per_game_minute'),
  MARGIN_M = lookNum('look.wet_outdoor_margin_m'),
  SCAN_FRAMES = Math.round(lookNum('look.wet_scan_frames')),
  CLIP_M = lookNum('look.mirror_clip_offset_m'),
  SPELL_MIN_EL = lookNum('look.spell_min_elevation_deg');
export const MIRROR_CLIP_M = CLIP_M;
const KINDS = ['asphalt', 'paving', 'kerbstone', 'glass', 'metal', 'paint', 'default'];
// The row of a kind. Asphalt, flags and kerb: LEDGER's data wins (light-weather.json wet_street_table at wetness 1:
// darkening = 1 - the albedo share of dry; wet roughness an absolute target); the look row gives the rest.
function rowOf(kind) {
  const r = (ROWS.get(kind) || ROWS.get('default')).slice();
  if (FULL.albedo_share_of_dry[kind] != null) r[0] = +(1 - FULL.albedo_share_of_dry[kind]).toFixed(4);
  return r;
}
const targetOf = (kind) => (FULL.roughness[kind] != null ? FULL.roughness[kind] : 0);

// ---------- the wet state ----------
const over = { weather: null, wetness: null, puddles: null, brightSpell: null };
const W = { coat: 0, coatT: null, view: null, frames: 0, frank: null };
const clamp01 = (v) => Math.min(1, Math.max(0, v));
// the game's weather as a profile of light-weather.json (the prototype's kinds until 4.8's own spells are built)
function profileNow() {
  if (over.weather && PROFILE.has(over.weather)) return over.weather;
  const w = G.weather || {};
  if (PROFILE.has(w.kind)) return w.kind;
  if (w.kind === 'dry') return 'dry_overcast'; // the saved record's own name for the dry sky (src/game/weather.js)
  const r = w.rain || 0,
    riz = PROFILE.get('drizzle').rain_level,
    rain = PROFILE.get('rain').rain_level;
  return r >= (riz + rain) / 2 ? 'rain' : r >= riz / 2 ? 'drizzle' : 'dry_overcast';
}
function stateNow() {
  const weather = profileNow(),
    p = PROFILE.get(weather),
    w = G.weather || {};
  return {
    weather,
    wetness: over.wetness != null ? over.wetness : clamp01(w.wet != null ? w.wet : p.wetness_target),
    puddles: over.puddles != null ? over.puddles : clamp01(w.puddles != null ? w.puddles : TABLE.get(weather).puddle_level),
    rainLevel: over.weather ? p.rain_level : w.rain != null ? w.rain : p.rain_level,
    // a spell is lit only by day; its sun stands where the real sun stood as it opened, held for the spell
    ...spellNow(over.brightSpell != null ? over.brightSpell : !!w.brightSpell),
  };
}

// The bright spell's sun (light-weather.json bright_spell: the real elevation for the date and the hour the spell opens,
// held fixed for the spell; no moving sun). dir: toward the sun in the drawn world (x east, y up, z minus north).
let spell = null;
function spellNow(asked) {
  if (!asked) spell = null;
  else if (!spell) {
    const s = sunAt(G.t);
    if (s.elevation > SPELL_MIN_EL) {
      const el = (s.elevation * Math.PI) / 180,
        az = (s.azimuth * Math.PI) / 180;
      spell = { sunElevationDeg: s.elevation, sunAzimuthDeg: s.azimuth, sun: [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)] };
    }
  }
  return spell ? { brightSpell: true, ...spell } : { brightSpell: false };
}

// ---------- the sheltered boxes (5.12.1 Dry under awnings), map frame ----------
const sheltered = [];
export function wetShelter(box) {
  if (!sheltered.some((b) => b.id === box.id)) sheltered.push(box);
}
const uShMin = { value: Array.from({ length: BOXES }, () => new THREE.Vector3(1e9, 1e9, 1e9)) },
  uShMax = { value: Array.from({ length: BOXES }, () => new THREE.Vector3(-1e9, -1e9, -1e9)) },
  uWetG = { value: new THREE.Vector4(0, 0, SHARE, EDGE_M) }, // puddle level, rain level, the share under cover, the soft edge
  uWetV = { value: 0 }, // 0 the picture, 1 the wetness view, 2 the sunlit view
  uWetSun = { value: new THREE.Vector4(0, 1, 0, 0) }, // toward the spell's sun, and whether a spell is lit
  uWetSunC = { value: new THREE.Color(0, 0, 0) }, // the spell's sun's light (the lights' owner sets it)
  uWetS = { value: new THREE.Vector2(...lookNum('look.wet_glint')) }; // the glint's sharpness, and the film's small waves
function nearestBoxes(e) {
  const cx = e[12],
    cy = -e[14];
  const by = sheltered
    .map((b) => ({ b, d: Math.hypot(Math.max(b.min[0] - cx, 0, cx - b.max[0]), Math.max(b.min[1] - cy, 0, cy - b.max[1])) }))
    .sort((a, c) => a.d - c.d);
  for (let i = 0; i < BOXES; i++) {
    const b = by[i] && by[i].b;
    // map frame (x east, y north, z up) to the drawn world (x, y up, z minus map y)
    // the patch's box is the cover's own grown by the soft edge: the fade from wet to dry lies outside the cover (B-128)
    if (b) {
      uShMin.value[i].set(b.min[0] - EDGE_M, b.min[2], -b.max[1] - EDGE_M);
      uShMax.value[i].set(b.max[0] + EDGE_M, b.max[2], -b.min[1] + EDGE_M);
    } else {
      uShMin.value[i].set(1e9, 1e9, 1e9);
      uShMax.value[i].set(-1e9, -1e9, -1e9);
    }
  }
}

// ---------- the patch ----------
const PARS_V = 'varying vec3 vWetP; varying vec3 vWetN;';
const MAIN_V = 'vWetP = (inverse(viewMatrix) * mvPosition).xyz; vWetN = (vec4(transformedNormal, 0.0) * viewMatrix).xyz;';
// uWetRow: the material's wet row. uWetA: the wetness applied to it now, its absolute wet roughness (0: the row's
// multiplier), whether it is the ground.
const PARS_F = `uniform vec4 uWetRow; uniform vec4 uWetA; uniform vec4 uWetG; uniform float uWetV; uniform vec3 uWetShMin[WET_BOXES]; uniform vec3 uWetShMax[WET_BOXES];
uniform vec4 uWetK; uniform vec4 uWetP; uniform vec4 uWetL; uniform vec4 uWetSun; uniform vec3 uWetSunC; uniform vec2 uWetS;
varying vec3 vWetP; varying vec3 vWetN;
#ifdef WET_GROUND
uniform sampler2D tRefl; uniform mat4 uReflMat; uniform float uReflOn; uniform sampler2D tNoise; uniform float uTime;
#endif
float wetHash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float wetNoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(wetHash(i), wetHash(i + vec3(1.0, 0.0, 0.0)), f.x), mix(wetHash(i + vec3(0.0, 1.0, 0.0)), wetHash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(wetHash(i + vec3(0.0, 0.0, 1.0)), wetHash(i + vec3(1.0, 0.0, 1.0)), f.x), mix(wetHash(i + vec3(0.0, 1.0, 1.0)), wetHash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z); }
float wetCover(vec3 p){ float c = 0.0;
  for (int i = 0; i < WET_BOXES; i++) { vec3 a = p - uWetShMin[i], b = uWetShMax[i] - p;
    c = max(c, smoothstep(0.0, uWetG.w, min(min(a.x, b.x), min(a.z, b.z))) * step(-0.05, a.y) * step(0.0, b.y)); }
  return c; }`;
// uWetK: the up face's edges, the splash band's height, the saturation gain. uWetP: the hollow's scale, the puddle's
// ramp, the shore's noise, the normal's flattening. uWetL: the dampness shares, the puddle's colour factor, its gloss.
const MAIN_F = `float wetCov = wetCover(vWetP);
  float wetAmt = uWetA.x * (1.0 - (1.0 - uWetG.z) * wetCov);
  vec3 wetGN = normalize(cross(dFdx(vWetP), dFdy(vWetP)));
  vec3 wetN = normalize(vWetN); if (dot(wetN, wetGN) < 0.0) wetN = -wetN;
  float wetUp = smoothstep(uWetK.x, uWetK.y, wetN.y);
  float wetSide = 1.0 - smoothstep(0.0, 0.35, abs(wetN.y));
  float wetPx = length(fwidth(vWetP));
  float wetFar = smoothstep(0.02, 0.08, wetPx);
  float wetStreak = mix(smoothstep(0.3, 0.75, wetNoise(vec3((vWetP.x + vWetP.z) * 9.0, vWetP.y * 0.7, 2.3))), 0.5, wetFar);
  float wetBand = 0.0;
#ifdef WET_FOOT
  wetBand = (1.0 - smoothstep(0.0, uWetK.z, vGr.x)) * vGr.z;
#endif
  float wetK = wetAmt * max(wetUp, wetSide * max(uWetRow.z * wetStreak, wetBand));
  float wetPud = 0.0;
#ifdef WET_GROUND
  float wetPn = texture2D(tNoise, vWetP.xz * 0.037).r * 0.62 + texture2D(tNoise, vWetP.xz * 0.151).g * 0.38;
  float wetDepth = 0.5 * uWetG.x - (1.0 - wetPn) * uWetP.x + (texture2D(tNoise, vWetP.xz * 0.9).a - 0.5) * uWetP.z;
  wetPud = smoothstep(0.0, uWetP.y, wetDepth) * step(0.001, uWetG.x) * wetUp * (1.0 - wetCov);
  wetK = max(wetK * mix(1.0, uWetL.x + uWetL.y * texture2D(tNoise, vWetP.xz * 0.011 + 0.37).b, wetUp), wetPud);
#endif
  { float wetD = uWetRow.x * wetK, wetLum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
    diffuseColor.rgb = max(vec3(0.0), mix(vec3(wetLum), diffuseColor.rgb, 1.0 + uWetK.w * wetD)) * min(1.0 - wetD, mix(1.0, uWetL.z, wetPud)); }
  normal = normalize(mix(normal, nonPerturbedNormal, uWetP.w * max(wetK * wetUp, wetPud)));
#ifdef STANDARD
  roughnessFactor = mix(roughnessFactor, uWetA.y > 0.0 ? uWetA.y : roughnessFactor * uWetRow.y, smoothstep(0.15, 0.85, wetK));
  roughnessFactor = mix(roughnessFactor, 0.05, uWetRow.w * wetAmt * smoothstep(0.7, 0.8, wetNoise(vWetP * 170.0) * 0.6 + wetNoise(vWetP * 410.0) * 0.4) * (1.0 - smoothstep(0.002, 0.006, wetPx)));
#endif`;
// the ground's mirror (5.12.3): the street drawn from below the road plane, read through the film and the puddles
const GROUND_F = `#ifdef WET_GROUND
  { vec3 wV = normalize(cameraPosition - vWetP);
    float wF = 0.04 + 0.96 * pow(1.0 - max(wV.y, 0.0), 5.0);
    vec2 wRip = (texture2D(tNoise, vWetP.xz * 1.3 + vec2(uTime * 0.9, uTime * 0.6)).ba - 0.5) * uWetG.y * wetPud * 0.03;
    vec2 wJit = (texture2D(tNoise, vWetP.xz * 0.7).rg - 0.5) * (1.0 - wetPud) * 0.03;
    vec4 wRc = uReflMat * vec4(vWetP.x, 0.0, vWetP.z, 1.0);
    vec2 wUv = wRc.xy / max(wRc.w, 0.001) + wJit + wRip;
    float wBl = mix(0.03, 0.004, wetPud);
    vec3 wRf = vec3(0.0);
    for (int i = 0; i < 5; i++) wRf += texture2D(tRefl, wUv + vec2(0.0, (float(i) - 2.0) * wBl)).rgb;
    float wGloss = max(wetPud, smoothstep(0.5, 1.0, wetK) * uWetL.w);
    outgoingLight += wRf * 0.2 * uReflOn * wF * wGloss;
    // the bright spell's glare on what is wet (light-weather.json bright_spell glare_on_wet): the low sun's own
    // glint in the film and the puddles, where its shadow picture says the sun reaches
    if (uWetSun.w > 0.5) {
      float wSh = 1.0;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
      wSh = receiveShadow ? getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, directionalLightShadows[0].shadowIntensity, directionalLightShadows[0].shadowBias, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0]) : 1.0;
#endif
      vec3 wN = normalize(vec3(wJit.x * uWetS.y, 1.0, wJit.y * uWetS.y));
      float wSp = pow(max(dot(wN, normalize(wV + uWetSun.xyz)), 0.0), uWetS.x) * (uWetS.x + 8.0) * 0.0398;
      outgoingLight += uWetSunC * wSp * wF * wGloss * wSh;
    }
  }
#endif`;
// the views: the applied wetness; or white where the spell's sun reaches the surface directly (it faces the sun and
// nothing shades it)
const VIEW_F = `if (uWetV > 0.5) {
    float wetSh = 1.0;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    wetSh = receiveShadow ? getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, directionalLightShadows[0].shadowIntensity, directionalLightShadows[0].shadowBias, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0]) : 1.0;
#endif
    gl_FragColor = vec4(vec3(uWetV > 1.5 ? uWetSun.w * step(0.02, dot(wetN, uWetSun.xyz)) * wetSh : wetK), 1.0);
  }`;
const uWetK = { value: new THREE.Vector4(UP[0], UP[1], SPLASH_M, SAT) },
  uWetP = { value: new THREE.Vector4(PUDDLE[0], PUDDLE[1], PUDDLE[2], FLAT) },
  uWetL = { value: new THREE.Vector4(DAMP[0], DAMP[1], LADDER[0], LADDER[1]) };
const isLit = (m) => !!(m && (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial || m.isMeshLambertMaterial || m.isMeshPhongMaterial));
function kindOf(m) {
  if (KINDS.includes(m.userData.wetKind)) return m.userData.wetKind;
  if (m.transparent && m.opacity < 0.9) return 'glass';
  if (m.userData.paint) return 'paint';
  if (m.isMeshStandardMaterial && m.metalness >= 0.5) return 'metal';
  return 'default';
}
const REG = new Map();
function patch(m, name) {
  const kind = kindOf(m),
    row = kind === 'glass' ? [0, 1, 0, 0] : rowOf(kind),
    ground = !!m.userData.ground && kind !== 'glass',
    foot = !!m.userData.macro,
    e = { mat: m, name: m.name || name || '', kind, outdoor: false, carried: false, row, uRow: { value: new THREE.Vector4(...row) }, uA: { value: new THREE.Vector4(0, targetOf(kind), 0, 0) } };
  const before = m.onBeforeCompile,
    key = m.customProgramCacheKey;
  m.onBeforeCompile = function (sh, renderer) {
    if (before) before.call(this, sh, renderer);
    Object.assign(sh.uniforms, { uWetRow: e.uRow, uWetA: e.uA, uWetG, uWetV, uWetShMin: uShMin, uWetShMax: uShMax, uWetK, uWetP, uWetL, uWetSun, uWetSunC, uWetS });
    if (ground) Object.assign(sh.uniforms, { tRefl: U.tRefl, uReflMat: U.uReflMat, uReflOn: U.uReflOn, tNoise: U.tNoise, uTime: U.uTime });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + PARS_V).replace('#include <project_vertex>', '#include <project_vertex>\n' + MAIN_V);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\n#define WET_BOXES ' + BOXES + (ground ? '\n#define WET_GROUND' : '') + (foot ? '\n#define WET_FOOT' : '') + '\n' + PARS_F)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + MAIN_F)
      .replace('#include <opaque_fragment>', GROUND_F + '\n#include <opaque_fragment>')
      .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n' + VIEW_F);
  };
  m.customProgramCacheKey = function () {
    return (key ? key.call(this) : '') + '|wet' + (ground ? 'G' : '') + (foot ? 'F' : '');
  };
  m.needsUpdate = true;
  REG.set(m.uuid, e);
  return e;
}
// Walk the scene: every lit material is listed and patched; one shown inside the map's footprint is outdoor from then on.
const centre = new THREE.Vector3(),
  sceneAt = new THREE.Vector3(NaN, NaN, NaN),
  sceneNow = new THREE.Vector3();
function scan(scene) {
  if (!scene) return;
  // the scene itself is moved between the opening shot and play: what stood inside the footprint before a move says
  // nothing of what stands there now, so the outdoor marks start again
  scene.updateMatrixWorld();
  sceneNow.setFromMatrixPosition(scene.matrixWorld);
  if (!sceneNow.equals(sceneAt)) {
    sceneAt.copy(sceneNow);
    for (const e of REG.values()) e.outdoor = false;
  }
  const x0 = FOOT.x[0] - MARGIN_M,
    x1 = FOOT.x[1] + MARGIN_M,
    y0 = FOOT.y[0] - MARGIN_M,
    y1 = FOOT.y[1] + MARGIN_M;
  const walk = (o, shown) => {
    shown = shown && o.visible !== false;
    if (o.isMesh && o.geometry && o.name !== '__c6probe') {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      let inside = null;
      for (const m of mats) {
        if (!isLit(m)) continue;
        const e = REG.get(m.uuid) || patch(m, o.name || (o.parent && o.parent.name));
        // the spell's sun: every lit surface takes its shadows, and every solid one casts them
        if (!o.receiveShadow) o.receiveShadow = true;
        if (!o.castShadow && !m.transparent) o.castShadow = true;
        if (!shown || e.outdoor) continue;
        if (inside === null) {
          if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
          o.geometry.boundingBox.getCenter(centre).applyMatrix4(o.matrixWorld);
          inside = centre.x >= x0 && centre.x <= x1 && -centre.z >= y0 && -centre.z <= y1;
        }
        if (inside) e.outdoor = true;
      }
    }
    for (const c of o.children) walk(c, shown);
  };
  walk(scene, true);
}
// Frank's own materials carry his coat's wetness (5.12.1: people and clothes carry their wetness in).
function carry(root) {
  if (!root) return;
  root.traverse((o) => {
    if (!o.isMesh) return;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
      const e = m && REG.get(m.uuid);
      if (e) e.carried = true;
    }
  });
}
export function wetFrank(root) {
  W.frank = root || null;
}
// The coat on the step clock: it wets under the sky in rain at the road's own rate and dries indoors at the data's
// (5.12.1: 0.1 of wetness a game minute, so it is not dry the moment he steps into a shop). Under a sheltered box's
// roof (the bus shelter, the landing's) no rain reaches it: there it neither wets nor dries.
const frankAt = new THREE.Vector3();
function frankUnderCover() {
  if (!W.frank) return false;
  W.frank.getWorldPosition(frankAt); // the drawn world: map x, map height, minus map y
  return sheltered.some((b) => frankAt.x >= b.min[0] && frankAt.x <= b.max[0] && -frankAt.z >= b.min[1] && -frankAt.z <= b.max[1] && frankAt.y <= b.max[2]);
}
export function wetStep() {
  const t = G.t,
    f = G.tom;
  if (W.coatT != null && t > W.coatT && f) {
    const dm = t - W.coatT,
      s = stateNow();
    if (f.space !== 'street') W.coat = clamp01(W.coat - DRY_IN * dm);
    else if (s.rainLevel > 0 && !f.inCar && !frankUnderCover()) W.coat = clamp01(W.coat + (s.weather === 'rain' ? ROAD.wetting.rain_per_game_minute : ROAD.wetting.drizzle_per_game_minute) * dm);
  }
  W.coatT = t;
}
// One drawn frame: every
// listed material takes the wetness it is drawn with; the nearest sheltered boxes go to the patch.
export function wetFrame(scene, camera) {
  wetStep();
  const s = stateNow();
  if (W.frames++ % SCAN_FRAMES === 0) {
    scan(scene);
    carry(W.frank);
  }
  for (const e of REG.values()) e.uA.value.x = !e.outdoor ? 0 : e.carried ? W.coat : s.wetness;
  uWetG.value.x = s.puddles;
  uWetG.value.y = s.rainLevel;
  if (s.brightSpell) uWetSun.value.set(s.sun[0], s.sun[1], s.sun[2], 1);
  else uWetSun.value.w = 0;
  nearestBoxes(camera.matrixWorld.elements);
  return s;
}
// The views (the look switch's view): the scene drawn straight to the screen with the post chain bypassed, each lit
// pixel its applied wetness as an untoned grey; what is not a lit surface (the sky, glass, rain, lights) is left out.
// what the streaks read of the wet state (the nearest sheltered boxes), and the streaks' own count for the wet read
// (5.12.4's S line: streak count and share logged by weather)
export const wetUniforms = () => ({ boxes: BOXES, edge: EDGE_M, uWetShMin: uShMin, uWetShMax: uShMax, uWetSunC });
let streaks = null;
export function wetRain(log) {
  streaks = log;
}
export const wetView = () => W.view;
const hidden = [];
export function wetDrawView(renderer, scene, camera) {
  scene.traverse((o) => {
    if (!o.visible || !(o.isMesh || o.isLine || o.isPoints || o.isSprite)) return;
    const m = Array.isArray(o.material) ? o.material[0] : o.material;
    if (o.isMesh && m && REG.has(m.uuid) && !m.transparent) return;
    if (o.name === '__c6probe') return;
    o.visible = false;
    hidden.push(o);
  });
  const bg = scene.background,
    fog = scene.fog,
    target = renderer.getRenderTarget(),
    clear = renderer.getClearColor(new THREE.Color()),
    alpha = renderer.getClearAlpha();
  scene.background = null;
  scene.fog = null;
  uWetV.value = W.view === 'sunlit' ? 2 : 1;
  renderer.setRenderTarget(null);
  renderer.setClearColor(0x000000, 1);
  renderer.clear();
  renderer.render(scene, camera);
  uWetV.value = 0;
  renderer.setClearColor(clear, alpha);
  renderer.setRenderTarget(target);
  scene.background = bg;
  scene.fog = fog;
  for (const o of hidden) o.visible = true;
  hidden.length = 0;
}
// The wet read and its look switch (test/oracles/C6/README "What the game owes").
export function wetSwitch(o, scene) {
  if (o && typeof o === 'object') {
    if ('weather' in o) over.weather = PROFILE.has(o.weather) ? o.weather : null;
    if ('wetness' in o) over.wetness = o.wetness == null ? null : clamp01(+o.wetness);
    if ('puddles' in o) over.puddles = o.puddles == null ? null : clamp01(+o.puddles);
    if ('brightSpell' in o) over.brightSpell = o.brightSpell == null ? null : !!o.brightSpell;
    if ('coat' in o && o.coat != null) W.coat = clamp01(+o.coat);
    if ('view' in o) W.view = o.view === 'wetness' || o.view === 'sunlit' ? o.view : null;
  }
  wetStep();
  scan(scene);
  carry(W.frank);
  const s = stateNow();
  return {
    ...s,
    coat: W.coat,
    view: W.view,
    streaks: streaks ? { ...streaks } : null,
    materials: [...REG.values()].map((e) => ({ uuid: e.mat.uuid, name: e.name, kind: e.kind, outdoor: e.outdoor, wetRow: e.outdoor ? e.row.slice() : null, wetness: !e.outdoor ? 0 : e.carried ? W.coat : s.wetness })),
    sheltered: sheltered.map((b) => ({ id: b.id, kind: b.kind, min: b.min.slice(), max: b.max.slice() })),
  };
}
