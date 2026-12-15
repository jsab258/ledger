// Builds: 4.8 5.3.2 5.3.3 5.3.4 5.12.1 5.12.3 5.12.4 (C6: the street's wet state, every lit material's wet row,
// the dry mask under cover, the wetness and sunlit views, the coat's wetness, and the wet read and switch).
// On this game the map town's materials already carry C5b's wet patch (grime.js); this module lists every lit
// material the scene draws, patches the rest (cars, figures, the prototype's own pieces) with the same wet row and
// views, keeps the sheltered boxes' uniforms, and exposes window.LEDGER.wet(). Presentation only, never saved.
import { THREE, U, OLD } from './core.js';
import { lookNum, lookWet, lookCut, spellNow } from './look.js';
import { WET_PARS, wetViewGLSL, bindWetUniforms } from './wetglsl.js';
import { G } from '../state.js';
import LW_TEXT from '../../data/light-weather.json' with { type: 'text' };
import LOOK_TEXT from '../../data/look.json' with { type: 'text' };
import MAP_TEXT from '../../data/map.json' with { type: 'text' };

const LW = JSON.parse(LW_TEXT),
  WX = LW.weather,
  PROFILE = new Map(WX.profiles.map((p) => [p.id, p])),
  TABLE = new Map(WX.wet_street_table.map((r) => [r.weather, r])),
  ROAD = WX.wet_road,
  MAP = JSON.parse(MAP_TEXT),
  ROWS = new Map(JSON.parse(LOOK_TEXT).materials.filter((m) => Array.isArray(m.wet)).map((m) => [m.id, m.wet]));
const SHARE = lookNum('look.wet_shelter_share'),
  EDGE_M = lookNum('look.wet_shelter_edge_m'),
  BOXES = Math.round(lookNum('look.wet_shelter_boxes')),
  UP = lookNum('look.wet_up_from_to'),
  SPLASH_M = lookNum('look.wet_splash_band_m'),
  SAT = lookNum('look.wet_saturation'),
  DRY_IN = lookNum('look.wet_carried_dries_per_game_minute'),
  MARGIN_M = lookNum('look.wet_outdoor_margin_m'),
  SCAN_FRAMES = Math.round(lookNum('look.wet_scan_frames')),
  HOLD_MIN = lookNum('look.wet_hold_game_minutes'),
  SPELL_MAX_MIN = WX.bright_spell.length_game_minutes[1];
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const KINDS = ['asphalt', 'paving', 'kerbstone', 'glass', 'metal', 'paint', 'default'];

// ---------- the map's footprint (map frame x east, y north, as O1 reads it) ----------
const FOOT = (() => {
  const pts = [];
  const walk = (v) => { if (Array.isArray(v)) { if (v.length >= 2 && v.every((n) => typeof n === 'number')) pts.push(v); else v.forEach(walk); } else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
  walk(MAP.footprint);
  for (const p of MAP.plots || []) walk(p.outline || p.polygon || []);
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return { x0: Math.min(...xs) - MARGIN_M, x1: Math.max(...xs) + MARGIN_M, y0: Math.min(...ys) - MARGIN_M, y1: Math.max(...ys) + MARGIN_M };
})();

// ---------- state, overrides and the coat ----------
const over = { weather: null, wetness: null, puddles: null, brightSpell: null };
const W = { coat: 0, coatT: null, coatSet: false, view: null, frames: 0, frank: null };
const KIND_OF_PROFILE = { dry_overcast: 'dry', drizzle: 'drizzle', rain: 'rain' };
const PROFILE_OF_KIND = { dry: 'dry_overcast', drizzle: 'drizzle', rain: 'rain', mist: 'dry_overcast', heavy: 'rain' };
function profileNow() {
  if (over.weather && PROFILE.has(over.weather)) return over.weather;
  const k = (G.weather && G.weather.kind) || 'drizzle';
  return PROFILE_OF_KIND[k] || 'drizzle';
}
function stateNow() {
  const weather = profileNow(),
    p = PROFILE.get(weather),
    w = G.weather || {},
    bright = !!spellNow();
  return {
    weather,
    wetness: over.wetness != null ? over.wetness : clamp01(w.wet != null ? w.wet : p.wetness_target),
    puddles: over.puddles != null ? over.puddles : clamp01(TABLE.get(weather) ? TABLE.get(weather).puddle_level : 0),
    rainLevel: over.weather ? p.rain_level : clamp01(w.rain != null ? w.rain : p.rain_level),
    brightSpell: bright,
  };
}
function advanceCoat() {
  const t = G.t,
    f = G.tom;
  if (!W.coatSet || W.coatT == null) { W.coatT = t; return; }
  const dm = t - W.coatT;
  if (dm > 0 && f) {
    const s = stateNow();
    if (f.space !== 'street') W.coat = clamp01(W.coat - DRY_IN * dm);
    else if (!f.inCar && s.rainLevel > 0) {
      const rate = s.weather === 'rain' ? ROAD.wetting.rain_per_game_minute : ROAD.wetting.drizzle_per_game_minute;
      W.coat = clamp01(W.coat + rate * dm);
    }
  }
  W.coatT = t;
}
export function wetStep() { advanceCoat(); }

// ---------- the sheltered boxes and their uniforms (map frame; the patch reads world x, y up, z minus map y) ----------
const sheltered = [];
export function wetShelter(box) {
  if (box && box.id && !sheltered.some((b) => b.id === box.id)) sheltered.push({ id: box.id, kind: box.kind, min: box.min.slice(), max: box.max.slice() });
}
// C6: whether a map point lies in the plan of a roofed shelter (a map prop standing there is not drawn; the map's dustbin prop stood inside the bus shelter)
export function wetRoofed(x, y) {
  return sheltered.some((b) => x >= b.min[0] && x <= b.max[0] && y >= b.min[1] && y <= b.max[1]);
}
function nearestBoxes(eye) {
  const cx = eye ? eye.x : 0,
    cz = eye ? eye.z : 0;
  const by = sheltered
    .map((b) => ({ b, d: Math.hypot(Math.max(b.min[0] - cx, 0, cx - b.max[0]), Math.max(-b.max[1] - cz, 0, cz + b.min[1])) }))
    .sort((a, c) => a.d - c.d);
  for (let i = 0; i < BOXES; i++) {
    const b = by[i] && by[i].b;
    if (b) {
      U.uShMin.value[i].set(b.min[0] - EDGE_M, b.min[2], -b.max[1] - EDGE_M);
      U.uShMax.value[i].set(b.max[0] + EDGE_M, b.max[2], -b.min[1] + EDGE_M);
    } else {
      U.uShMin.value[i].set(1e9, 1e9, 1e9);
      U.uShMax.value[i].set(-1e9, -1e9, -1e9);
    }
  }
}

// ---------- the registry of lit materials and the patch for those not made by grimed() ----------
const REG = new Map();
const isLit = (m) => !!(m && (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial || m.isMeshLambertMaterial || m.isMeshPhongMaterial));
function kindOf(m, name) {
  const k = m.userData && (m.userData.wetKind || m.userData.kind);
  if (KINDS.includes(k)) return k;
  if (k === 'setts') return 'kerbstone';
  if (k === 'water') return 'glass';
  if (m.transparent && (m.opacity == null || m.opacity < 0.9)) return 'glass';
  if (m.userData && m.userData.paint) return 'paint';
  if (m.isMeshStandardMaterial && (m.metalness || 0) >= 0.5) return 'metal';
  if (name && /glass/i.test(name)) return 'glass';
  return 'default';
}
const PARS_V = 'varying vec3 vWetP; varying float vWetNy;';
const MAIN_V_ADD = `{ vec4 wp_ = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  wp_ = instanceMatrix * wp_;
#endif
  vWetP = (modelMatrix * wp_).xyz; mat3 wn_ = mat3(modelMatrix);
#ifdef USE_INSTANCING
  wn_ = wn_ * mat3(instanceMatrix);
#endif
  vWetNy = normalize(wn_ * normal).y; }`;
const WET_OTHER_PARS = `uniform vec4 uWetRow; uniform float uWetSplash; uniform float uWetSat; varying vec3 vWetP; varying float vWetNy;`;
const WET_OTHER_COLOUR = `float oCov = wetCover(vWetP); float oAmt = clamp(wWet * (1.0 - (1.0 - wWetS.x) * oCov) * (1.0 - wInside), 0.0, 1.0);
  float oUp = smoothstep(wWetUp.x, wWetUp.y, vWetNy);
  float oSide = (1.0 - smoothstep(0.15, 0.85, abs(vWetNy))) * step(-0.5, vWetNy);
  float oStreak = wNoise(vec2(vWetP.y * 1.3, (vWetP.x + vWetP.z) * 9.0));
  float oK = oAmt * max(oUp, oSide * uWetRow.z * (0.35 + 0.65 * oStreak));
  float oD = uWetRow.x * oK, oL = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  diffuseColor.rgb = mix(vec3(oL), diffuseColor.rgb, 1.0 + uWetSat * oD) * (1.0 - oD);`;
function patchOther(m, e) {
  const row = e.row,
    before = m.onBeforeCompile,
    key = m.customProgramCacheKey;
  m.onBeforeCompile = function (sh, renderer) {
    if (before) before.call(this, sh, renderer);
    bindWetUniforms(U, sh);
    sh.uniforms.uWetRow = { value: new THREE.Vector4(row[0], row[1], row[2], row[3]) };
    sh.uniforms.uWetSplash = { value: SPLASH_M };
    sh.uniforms.uWetSat = { value: SAT };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + PARS_V).replace('#include <project_vertex>', '#include <project_vertex>\n' + MAIN_V_ADD);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\n' + WET_PARS + '\n' + WET_OTHER_PARS)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + WET_OTHER_COLOUR)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n if (true) { float oR = clamp(wWet * (1.0 - (1.0 - wWetS.x) * wetCover(vWetP)) * (1.0 - wInside), 0.0, 1.0); roughnessFactor = clamp(mix(roughnessFactor, max(roughnessFactor * uWetRow.y, 0.04), smoothstep(0.15, 0.85, oR)), 0.04, 1.0); }')
      .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n' + wetViewGLSL('oAmt', 'vWetP'));
  };
  m.customProgramCacheKey = function () { return (key ? key.call(this) : '') + '|wet' + row.join(','); };
  m.needsUpdate = true;
}
const centre = new THREE.Vector3(),
  sceneAt = new THREE.Vector3(NaN, NaN, NaN),
  sceneNow = new THREE.Vector3();
function scan(scene) {
  if (!scene) return;
  scene.updateMatrixWorld();
  sceneNow.setFromMatrixPosition(scene.matrixWorld);
  if (!sceneNow.equals(sceneAt)) {
    sceneAt.copy(sceneNow);
    for (const e of REG.values()) e.outdoor = false;
  }
  const walk = (o, shown) => {
    shown = shown && o.visible !== false;
    if (o.isMesh && o.geometry && o.name !== '__c6probe') {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      let inside = null;
      for (const m of mats) {
        if (!isLit(m)) continue;
        let e = REG.get(m.uuid);
        if (!e) {
          const name = m.name || o.name || (o.parent && o.parent.name) || '';
          const kind = kindOf(m, name);
          const row = kind === 'glass' ? [0, 1, 0, 0] : (Array.isArray(m.userData && m.userData.wet) ? m.userData.wet.slice(0, 4) : (ROWS.get(kind) || ROWS.get('default')).slice());
          e = { mat: m, name, kind, outdoor: false, row, carried: false };
          REG.set(m.uuid, e);
          if (!(m.userData && m.userData.macro)) patchOther(m, e);
        }
        if (!shown || e.outdoor) continue;
        if (inside === null) {
          if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
          o.geometry.boundingBox.getCenter(centre).applyMatrix4(o.matrixWorld);
          inside = centre.x >= FOOT.x0 && centre.x <= FOOT.x1 && -centre.z >= FOOT.y0 && -centre.z <= FOOT.y1;
        }
        if (inside) e.outdoor = true;
      }
    }
    for (const c of o.children) walk(c, shown);
  };
  walk(scene, true);
}
export function wetFrank(root) { W.frank = root || null; }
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

// ---------- one drawn frame ----------
export function wetFrame(scene, camera) {
  advanceCoat();
  if (W.frames++ % SCAN_FRAMES === 0) { scan(scene); carry(W.frank); }
  const s = stateNow();
  U.uWet.value = s.wetness;
  U.uRain.value = s.rainLevel;
  U.uWetS.value.set(SHARE, EDGE_M, 0, 0);
  U.uWetUp.value.set(UP[0], UP[1]);
  const sp = s.brightSpell && !(fxInside()) ? spellNow() : null;
  if (sp) {
    const b = (sp.bearing * Math.PI) / 180, e = (sp.elevation * Math.PI) / 180;
    U.uWetSun.value.set(Math.sin(b) * Math.cos(e), Math.sin(e), -Math.cos(b) * Math.cos(e), 1);
  } else U.uWetSun.value.set(0, 1, 0, 0);
  nearestBoxes(camera ? camera.position : null);
  for (const e of REG.values()) e.wetnessNow = !e.outdoor ? 0 : e.carried ? W.coat : s.wetness;
  return s;
}
let insideNow = false;
export function wetInside(on) { insideNow = !!on; }
function fxInside() { return insideNow; }
export const wetView = () => W.view;
const hidden = [];
export function wetDrawView(renderer, scene, camera) {
  // The wetness view reads the ground's applied wetness (the street, the pavement and the deck), so pieces that
  // stand on it (walls, posts, street clutter) are left out of it; the sunlit view draws every lit surface.
  const groundOnly = W.view === 'wetness';
  scene.traverse((o) => {
    if (!o.visible || !(o.isMesh || o.isLine || o.isPoints || o.isSprite)) return;
    const m = Array.isArray(o.material) ? o.material[0] : o.material;
    // ground and the ground group's own pieces are the wetness view's surface; pieces standing inside a roofed shelter's
    // plan (its posts, rails, the quay cope and railing along its edge) are drawn too because they are under its cover;
    // other walls, props and rain are left out so a piece outside the cover cannot hide the floor behind it
    const groundPiece = m && m.userData && (m.userData.ground || (o.parent && o.parent.name === 'ground'));
    let underCover = false;
    if (groundOnly && !groundPiece && o.isMesh && o.geometry) {
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      o.geometry.boundingBox.getCenter(centre).applyMatrix4(o.matrixWorld);
      underCover = sheltered.some((b) => centre.x >= b.min[0] && centre.x <= b.max[0] && -centre.z >= b.min[1] && -centre.z <= b.max[1]);
    }
    const ok = o.isMesh && m && REG.has(m.uuid) && !m.transparent && (!groundOnly || groundPiece || underCover);
    if (ok) return;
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
  U.uWetV.value = W.view === 'sunlit' ? 2 : 1;
  renderer.setRenderTarget(null);
  // the sunlit view's background is the open sky (the sun reaches it directly), so only shaded surfaces read black
  renderer.setClearColor(W.view === 'sunlit' ? 0xffffff : 0x000000, 1);
  renderer.clear();
  renderer.render(scene, camera);
  U.uWetV.value = 0;
  renderer.setClearColor(clear, alpha);
  renderer.setRenderTarget(target);
  scene.background = bg;
  scene.fog = fog;
  for (const o of hidden) o.visible = true;
  hidden.length = 0;
}

// ---------- the wet read and its switch (test/oracles/C6/README.md) ----------
function applyOpts(o) {
  if (!o || typeof o !== 'object') return;
  let touched = false;
  if ('weather' in o) {
    over.weather = PROFILE.has(o.weather) ? o.weather : null;
    if (over.weather) {
      const p = PROFILE.get(over.weather),
        w = G.weather;
      w.kind = KIND_OF_PROFILE[over.weather] || 'dry';
      w.rain = p.rain_level;
      w.mist = p.mist;
      w.next = G.t + HOLD_MIN;
      touched = true;
    }
  }
  if ('wetness' in o) { over.wetness = o.wetness == null ? null : clamp01(+o.wetness); if (over.wetness != null) G.weather.wet = over.wetness; touched = true; }
  if ('puddles' in o) { over.puddles = o.puddles == null ? null : clamp01(+o.puddles); touched = true; }
  if ('brightSpell' in o) {
    over.brightSpell = o.brightSpell == null ? null : !!o.brightSpell;
    const w = G.weather;
    if (over.brightSpell === true) {
      w.bright = true; w.brightFrom = G.t; w.brightUntil = G.t + SPELL_MAX_MIN; w.next = Math.max(w.next, w.brightUntil);
    } else if (over.brightSpell === false) {
      w.bright = false; w.brightUntil = null; w.brightFrom = null;
    }
    touched = true;
  }
  if ('coat' in o && o.coat != null) { W.coat = clamp01(+o.coat); W.coatSet = true; W.coatT = G.t; }
  if ('view' in o) W.view = o.view === 'wetness' || o.view === 'sunlit' ? o.view : null;
  if (touched) lookCut();
}
export function wetSwitch(o, scene) {
  if (o && typeof o === 'object') applyOpts(o);
  advanceCoat();
  scan(scene);
  carry(W.frank);
  const s = stateNow();
  if (scene) wetFrame(scene, null);
  return {
    ...s,
    coat: W.coat,
    view: W.view,
    materials: [...REG.values()].map((e) => ({ uuid: e.mat.uuid, name: e.name, kind: e.kind, outdoor: e.outdoor, wetRow: e.outdoor ? e.row.slice(0, 4) : null, wetness: e.wetnessNow != null ? e.wetnessNow : !e.outdoor ? 0 : s.wetness })),
    sheltered: sheltered.map((b) => ({ id: b.id, kind: b.kind, min: b.min.slice(), max: b.max.slice() })),
  };
}
export const wetState = stateNow;
