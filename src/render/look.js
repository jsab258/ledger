// Builds: 5.4.1 5.4.3 5.10 5.12.2 5.12.5 AX-11 (C5, the grade and the light).
// The look's one owner: the sun's elevation, the exposure pin from light-weather.json's curve, the state, the
// colour grade, the eye adaptation measured on the raw scene and eased on the game's step clock, and the read
// window.LEDGER.look() gives (README "What the game owes these oracles"). Numbers live in light-weather.json's
// look block and colour_grade; none is written here.
import { THREE } from './core.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { G, hour } from '../state.js';
import LW from '../../data/light-weather.json' with { type: 'json' };

const L = LW.look;
const EYE = L.eye;
const GRADES = LW.colour_grade.by_state;

// ---------- the sun ----------
const LAT = 53.7456,
  LON = -0.3367; // Hull (light-weather.json's location)
const RAD = Math.PI / 180;
// NOAA solar equations at a game minute (t: minutes since Monday 00:00, 15 Oct 1990; BST to 28 Oct, GMT after).
export function sunElevationDeg(t) {
  const day = Math.floor(t / 1440),
    localH = (t % 1440) / 60,
    utcH = localH - (day < 13 ? 1 : 0); // BST ends at 01:00 UTC on Sunday 28 October
  const doy = (0 + day + 15) % 365; // 15 October is the 288th day: a fair approximation for the equation's day angle
  const g = ((2 * Math.PI) / 365) * (288 + day + (utcH - 12) / 24 - 1);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const tst = utcH * 60 + eq + 4 * LON;
  const ha = (tst / 4 - 180) * RAD;
  const cosZ = Math.sin(LAT * RAD) * Math.sin(dec) + Math.cos(LAT * RAD) * Math.cos(dec) * Math.cos(ha);
  return +(90 - Math.acos(Math.max(-1, Math.min(1, cosZ))) / RAD).toFixed(3);
}
// state_for_elevation in light-weather.json colour_grade: day above sunset (-0.833), dusk to -12, then night
// (small hours 00:00 to 05:00).
export function stateAt(elev, t) {
  if (elev > -0.833) return 'day';
  if (elev > -12) return 'dusk';
  const h = (t % 1440) / 60;
  return h < 5 ? 'small_hours' : 'night';
}
// The exposure pin: elevation_keys.curves.exposure_pin, log interpolation, held at the end keys (5.12.2 step 2).
export function pinAt(elev) {
  const c = LW.elevation_keys.curves.exposure_pin,
    k = [...c.keys].sort((a, b) => a[0] - b[0]);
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

// ---------- the eye ----------
const now = { state: 'day', indoor: false, adapt: 1, target: 1, on: true, pin: 4, elev: 20, due: true, step: 0, scene: null };

export function lookStep(dt, inside) {
  const wasIn = now.indoor;
  now.indoor = !!inside;
  if (wasIn !== now.indoor) {
    now.due = true;
    // the eye turns at the door at once: the step to the room's light starts on the flip, not a frame later
    // (5.12.2 step 2's three time constants; the measure refines it as the room is drawn)
    now.target = now.indoor
      ? Math.min(EYE.indoor_max, Math.max(EYE.indoor_min, now.target * EYE.indoor_start_share))
      : Math.min(EYE.outdoor_max, Math.max(EYE.outdoor_min, 1));
    // the room is drawn after the flip; hold the turned eye at its first estimate through the turn (three time
    // constants), so a picture of the doorway between spaces never steers it
    now.holdUntil = now.step + Math.round(EYE.time_constant_s * 3 * 60);
  }
  now.step++;
  const per = Math.max(1, Math.round(60 / EYE.measure_per_s));
  if (now.step % per === 0) now.due = true;
  const tau = EYE.time_constant_s;
  const k = 1 - Math.exp(-dt / Math.max(0.001, tau));
  now.adapt += (now.target - now.adapt) * k;
  const lo = now.indoor ? EYE.indoor_min : EYE.outdoor_min,
    hi = now.indoor ? EYE.indoor_max : EYE.outdoor_max;
  now.adapt = Math.max(lo, Math.min(hi, now.adapt));
}
// The measured cells (7 by 5, log2 luminance) set the target (5.12.2 step 2, J04 recipe 2.2): centre-weighted.
const GX = EYE.grid_x || 7,
  GY = EYE.grid_y || 5;
export function lookMeasured(logCells) {
  if (now.step < (now.holdUntil || 0)) {
    now.due = false;
    return;
  }
  let sw = 0,
    sl = 0;
  for (let y = 0; y < GY; y++)
    for (let x = 0; x < GX; x++) {
      const w = 1 + 2 * Math.exp(-((x - (GX - 1) / 2) ** 2 + (y - (GY - 1) / 2) ** 2) / 4);
      sw += w;
      sl += w * logCells[y * GX + x];
    }
  const scene = Math.pow(2, sl / sw);
  const st = lookNow();
  const gain = EYE.scene_gain_day + (1 - Math.min(1, Math.max(0, (st.sunElevationDeg + 12) / 18))) * (EYE.scene_gain_night_lift - EYE.scene_gain_day);
  const exposed = Math.max(1e-6, scene * st.pin * gain);
  let t = Math.pow(EYE.key / exposed, EYE.power);
  const lo = now.indoor ? EYE.indoor_min : EYE.outdoor_min,
    hi = now.indoor ? EYE.indoor_max : EYE.outdoor_max;
  t = Math.max(lo, Math.min(hi, t));
  now.target = t;
  now.scene = scene;
  now.dbg = { key: EYE.key, power: EYE.power, exposed, gain };
  now.due = false;
}
export function measureDue() {
  return now.due;
}

// ---------- the state the grade is drawn from ----------
export function lookNow() {
  const t = G.t;
  const elev = sunElevationDeg(t);
  const state = stateAt(elev, t);
  now.elev = elev;
  now.state = state;
  now.pin = pinAt(elev);
  return {
    state,
    indoor: now.indoor,
    adaptation: now.on ? now.adapt : 1,
    pin: now.pin,
    sunElevationDeg: elev,
    grade: GRADES[state] || GRADES.day,
    toneMap: { agx: L.tone_map.agx_share },
    rendererToneMapping: 'none',
    target: now.target,
    scene: now.scene,
    adaptationOn: now.on,
    dbg: now.dbg,
  };
}
// window.LEDGER.look(): the state; with { adaptation } it switches the eye alone, never a game state (README).
export function look(opts) {
  if (opts && typeof opts.adaptation === 'boolean') now.on = opts.adaptation;
  return lookNow();
}
export function lookReady() {
  return now;
}

// ---------- the measure pass: raw scene luminance, 7 by 5 cells, before bloom and exposure ----------
export class MeasurePass {
  constructor() {
    this.needsSwap = false;
    this.rt = new THREE.WebGLRenderTarget(GX, GY, {
      type: THREE.UnsignedByteType,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      depthBuffer: false,
      stencilBuffer: false,
    });
    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { tDiffuse: { value: null } },
      depthTest: false,
      depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
        void main(){ vec3 acc = vec3(0.0);
          for (int j = 0; j < 8; j++) for (int i = 0; i < 8; i++) {
            vec2 o = (vec2(float(i), float(j)) + 0.5) / 8.0;
            vec2 uv = (floor(vUv * vec2(${GX}.0, ${GY}.0)) + o) / vec2(${GX}.0, ${GY}.0);
            acc += texture2D(tDiffuse, uv).rgb;
          }
          vec3 c = acc / 64.0; float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float e = (clamp(log2(max(l, 1e-6)), -14.0, 14.0) + 14.0) / 28.0;
          gl_FragColor = vec4(e, e, e, 1.0); }`,
    });
    this.scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat));
  }
  render(renderer, writeBuffer, readBuffer) {
    this.mat.uniforms.tDiffuse.value = readBuffer.texture;
    const old = renderer.getRenderTarget();
    renderer.setRenderTarget(this.rt);
    renderer.render(this.scene, this.camera);
    renderer.setRenderTarget(old);
  }
  // the cells as log2 luminance, read back from the card
  setSize() {}
  dispose() {
    this.rt.dispose();
  }
  read(renderer) {
    const buf = new Uint8Array(GX * GY * 4);
    renderer.readRenderTargetPixels(this.rt, 0, 0, GX, GY, buf);
    const out = new Array(GX * GY);
    for (let i = 0; i < GX * GY; i++) out[i] = (buf[i * 4] / 255) * 28 - 14;
    return out;
  }
}
