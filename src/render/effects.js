// Builds: 5.12.2 5.4.1 5.4.3 5.12.9 AX-11 (C5: the high-range picture, one post chain for exposure, grade and tone
// map, the sky with no cloud layer of its own, the light cue at the frame's corners).
// Renderer, weather and time of day: overcast sky, real dusk, sodium lamps striking, rain, mist, gulls, the Humber.
import { THREE, U, OLD, lampMapTexture, noiseTex, blobTex } from './core.js';
import { stepExtras } from './extras.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { BloomChain } from './bloom.js';
import { ContactShadow } from './contact.js';
import { MotionBlur, DepthNote } from './motion.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { LOOK, lookNow, lookInside, lookWantsMeasure, lookMeasured, whiteBalance, colourFilter, lookSpell, lookNum } from './look.js';
import LW_SPELL from '../../data/light-weather.json' with { type: 'text' };
import { clamp, lerp } from '../util.js';
import { G, hour } from '../state.js';
import { lightState } from '../light.js';
import { town } from './town.js';
import { mapTown } from './maptown.js';
import { WATER } from '../map.js';
import { wetFrame, wetView, wetDrawView, wetUniforms, wetRain, MIRROR_CLIP_M } from './wet.js';

export const fx = { scale: 1, maxScale: 1.5, fade: 1, hurt: 0, light: 1, inside: false, fps: 60 };
let renderer,
  scene,
  camera,
  reflCam,
  reflRT,
  composer,
  bloom,
  grade,
  finish,
  contact,
  motion,
  sky,
  sun,
  hemi,
  fill,
  rain,
  water,
  gulls = [],
  blobs,
  roomLight;
const QUAL = {
  low: { refl: 0, bloom: false, rain: 0, cap: 1, msaa: 0, contact: false },
  medium: { refl: 0.4, bloom: true, rain: 1, cap: 1.25, msaa: 0, contact: true },
  high: { refl: 0.5, bloom: true, rain: 2, cap: 1.5, msaa: 4, contact: true },
};
const col = (h) => new THREE.Color(h);
const C = {
  topD: col('#77828c'),
  topK: col('#3a3350'),
  topN: col('#04060a'),
  horD: col('#a9aeac'),
  horK: col('#b06f52'),
  horN: col('#0d0b0a'),
  sunD: col('#e4eaee'),
  sunK: col('#ffac74'),
  sunN: col('#6a80a8'),
  hsD: col('#c2ccd4'),
  hsN: col('#28324a'),
  hgD: col('#57524b'),
  hgN: col('#15110f'),
};
const SPELL = JSON.parse(LW_SPELL).weather.bright_spell,
  SPELL_SHADOW = lookNum('look.spell_shadow'),
  SPELL_RGB = lookNum('look.spell_sun_rgb');
let spellSun = null;
// 5.12.4's streaks, from data/look.json and light-weather.json (the full rain's level)
const RAIN = { most: lookNum('look.rain_most'), density: lookNum('look.rain_density'), box: lookNum('look.rain_box_m'), velocity: lookNum('look.rain_velocity_m_s'), drop: lookNum('look.rain_drop'), fade: lookNum('look.rain_fade'), light: lookNum('look.rain_light'), ease: lookNum('look.rain_share_per_s'), full: JSON.parse(LW_SPELL).weather.profiles.find((p) => p.id === 'rain').rain_level };
let rainShare = 0,
  rainT = null;
const drawnCam = new THREE.PerspectiveCamera(); // a copy of the camera the scene was last drawn through (contact shadow, motion blur)
const tmp = new THREE.Color(),
  tmp2 = new THREE.Color();

export function initRenderer(cv) {
  renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' });
  // the harness reads what is drawn through this renderer (harness/reads: attach, view, drawn, doors)
  if (window.__ledgerReads && window.__ledgerReads.attach) window.__ledgerReads.attach(renderer);
  // 5.12.2: the scene is drawn in high range with the renderer's own tone mapping off; the one post chain below
  // applies exposure, grade and tone map
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.toneMappingExposure = 1;
  LOOK.rendererToneMapping = () => (renderer.toneMapping === THREE.NoToneMapping ? 'none' : 'on');
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x8a8f90, 0.006);
  // A4a: everything the prototype draws hangs under the scene, moved bodily out of sight of the map's town (core.js
  // OLD); its cameras hang there too, so every place the game sets stays in the prototype's own frame.
  scene.position.copy(OLD);
  scene.updateMatrixWorld(true);
  camera = new THREE.PerspectiveCamera(56, 1.6, 0.2, 620);
  camera.layers.enable(1);
  reflCam = new THREE.PerspectiveCamera(56, 1.6, 0.2, 700);
  for (const c of [camera, reflCam]) {
    scene.add(c);
    const la = c.lookAt;
    c.lookAt = function (x, y, z) {
      return x && x.isVector3 ? la.call(this, x.x + OLD.x, x.y + OLD.y, x.z + OLD.z) : la.call(this, x + OLD.x, y + OLD.y, z + OLD.z);
    };
  }
  lampMapTexture();
  noiseTex();
  hemi = new THREE.HemisphereLight(0xc2ccd4, 0x57524b, 1);
  hemi.position.set(-OLD.x, 1 - OLD.y, -OLD.z); // its place in the world is its direction: straight up
  scene.add(hemi);
  sun = new THREE.DirectionalLight(0xe4eaee, 1);
  sun.position.set(-60, 90, 40);
  scene.add(sun);
  scene.add(sun.target);
  // C6 (5.3.3, light-weather.json bright_spell): the spell's low sun, the one light that casts shadows. It stands in
  // the scene always, dark outside a spell, so that no material is rebuilt when a spell opens; its shadow picture is
  // drawn only while a spell is lit.
  spellSun = new THREE.DirectionalLight(0xffffff, 0);
  spellSun.castShadow = true;
  spellSun.shadow.mapSize.set(SPELL_SHADOW[0], SPELL_SHADOW[0]);
  Object.assign(spellSun.shadow.camera, { left: -SPELL_SHADOW[1], right: SPELL_SHADOW[1], top: SPELL_SHADOW[1], bottom: -SPELL_SHADOW[1], near: 1, far: SPELL_SHADOW[1] * 5 });
  spellSun.shadow.bias = -SPELL_SHADOW[2];
  spellSun.shadow.normalBias = SPELL_SHADOW[3];
  spellSun.shadow.radius = 1 + SPELL.shadow_softness * SPELL_SHADOW[4];
  spellSun.shadow.autoUpdate = false;
  spellSun.shadow.needsUpdate = true;
  scene.add(spellSun);
  scene.add(spellSun.target);
  renderer.shadowMap.enabled = true;
  fill = new THREE.PointLight(0x7088b0, 0, 16, 1.6);
  scene.add(fill);
  roomLight = new THREE.PointLight(0xffd9a0, 0, 30, 1.0);
  scene.add(roomLight);
  // sky
  sky = new THREE.Mesh(
    new THREE.SphereGeometry(560, 24, 14),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        cTop: { value: col('#77828c') },
        cHor: { value: col('#a9aeac') },
        cGlow: { value: new THREE.Color(1.0, 0.42, 0.12) },
        uGlow: { value: 0 },
        uDusk: { value: 0 },
      },
      vertexShader:
        'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }',
      // 5.12.9 item 3: no drawn cloud of its own. An even overcast from the horizon's grey to the top's, at the level
      // the old sky averaged (the sky photograph of 15 Sep is owed art); the dusk's glow and the town's at night stay.
      fragmentShader: `uniform vec3 cTop; uniform vec3 cHor; uniform vec3 cGlow; uniform float uGlow; uniform float uDusk; varying vec3 vD;
      void main(){ vec3 d = normalize(vD); float h = max(d.y, 0.0); vec3 c = mix(cHor, cTop, pow(h, 0.5)) * 0.92;
        float west = max(dot(normalize(d.xz + 1e-4), vec2(-0.86, 0.5)), 0.0);      // the sun goes down over the land, up-river
        c += uDusk * vec3(1.0, 0.45, 0.2) * pow(1.0 - h, 5.0) * pow(west, 3.0) * 0.8;
        c += cGlow * uGlow * pow(1.0 - h, 7.0) * 0.85;
        gl_FragColor = vec4(c, 1.0); }`,
    }),
  );
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);
  // the river and the cut
  const wm = new THREE.ShaderMaterial({
    fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { cSky: { value: col('#8a9096') } }]),
    vertexShader:
      '#include <fog_pars_vertex>\nuniform vec3 uOld; varying vec3 vWp; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vWp = wp.xyz - uOld; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}',
    fragmentShader: `#include <fog_pars_fragment>
      uniform vec3 uOld; uniform vec3 cSky; uniform float uTime; uniform sampler2D tNoise; uniform sampler2D uLampMap; uniform vec2 uLampOrg; uniform vec2 uLampInv; uniform vec4 uLampOn; uniform vec3 uSodium; varying vec3 vWp;
      void main(){ vec2 n = (texture2D(tNoise, vWp.xz * 0.045 + vec2(uTime * 0.011, uTime * 0.017)).rg - 0.5) + (texture2D(tNoise, vWp.xz * 0.16 - vec2(uTime * 0.021, uTime * 0.013)).ba - 0.5) * 0.6;
        vec3 V = normalize(cameraPosition - uOld - vWp); float fres = 0.03 + 0.97 * pow(1.0 - max(V.y, 0.0), 4.0);
        vec3 c = mix(vec3(0.010, 0.017, 0.018), cSky, clamp(fres * 0.8 + n.x * 0.25, 0.0, 1.0));
        float dq = max(vWp.z - 62.0, 0.0);
        float lamp = texture2D(uLampMap, (vec2(vWp.x + n.x * (5.0 + dq * 0.35), 49.0 + n.y * 3.0) - uLampOrg) * uLampInv).r * uLampOn.x;
        c += uSodium * lamp * exp(-dq * 0.03) * (0.5 + 1.6 * max(n.y + 0.2, 0.0)) * step(0.0, vWp.z) * 1.5;
        float sw = texture2D(tNoise, vWp.xz * 0.42 + vec2(uTime * 0.05, -uTime * 0.035)).r; c += cSky * pow(sw, 6.0) * 0.5 * fres;      // glints on the chop
        float far = smoothstep(120.0, 300.0, vWp.z); c += uSodium * uLampOn.x * far * smoothstep(0.55, 0.85, texture2D(tNoise, vec2(vWp.x * 0.0035, 0.21)).g) * (0.3 + 0.7 * texture2D(tNoise, vWp.xz * vec2(0.02, 0.004) + uTime * 0.01).b) * 0.9;      // the far bank's lamps, drawn out across the river
        gl_FragColor = vec4(c, 1.0);
        #include <fog_fragment>
      }`,
  });
  for (const k of ['uTime', 'tNoise', 'uLampMap', 'uLampOrg', 'uLampInv', 'uLampOn', 'uSodium', 'uOld'])
    wm.uniforms[k] = U[k];
  water = new THREE.Group();
  for (const w of WATER) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w.x1 - w.x0 + 600, w.n === 'river' ? 700 : w.z1 - w.z0),
      wm,
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set((w.x0 + w.x1) / 2, -1.55, w.n === 'river' ? w.z0 + 350 : (w.z0 + w.z1) / 2);
    m.layers.set(1);
    water.add(m);
  }
  scene.add(water);
  fx.waterMat = wm;
  // blob shadows
  blobs = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      map: blobTex(),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    }),
    140,
  );
  blobs.layers.set(1);
  blobs.frustumCulled = false;
  blobs.count = 0;
  scene.add(blobs);
  for (let i = 0; i < 12; i++) gulls.push(mkGull());
  setQuality(G.settings.quality);
  return { renderer, scene, camera };
}
function mkGull() {
  const g = new THREE.Group(),
    m = new THREE.MeshBasicMaterial({ color: 0xd8d8d2, side: THREE.DoubleSide, fog: true });
  const wing = () => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([0, 0, -0.12, 0.75, 0, -0.02, 0, 0, 0.14], 3),
    );
    return new THREE.Mesh(geo, m);
  };
  const l = wing(),
    r = wing();
  r.scale.x = -1;
  const body = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.4, 5).rotateX(Math.PI / 2), m);
  g.add(l, r, body);
  scene.add(g);
  return {
    g,
    l,
    r,
    cx: 20 + Math.random() * 80 - 40,
    cz: 58 + Math.random() * 30,
    rad: 8 + Math.random() * 22,
    h: 10 + Math.random() * 16,
    sp: 0.25 + Math.random() * 0.3,
    ph: Math.random() * 6.3,
    dir: Math.random() < 0.5 ? 1 : -1,
  };
}
// 5.12.4, the streaks: instanced quads in a box that wraps round the camera drawn, so the same drops are reused. The
// most drawn is round(look.rain_most x the preset's rain density); the share drawn follows the weather (the rain
// level over the full rain's, at most 1), easing at the data's rate. Each drop falls at the part's velocity times its
// own 0.82 to 1.18, is 0.03 x its speed long and never narrower than a pixel (its light thinned as it is widened, so
// far drops fade instead of flickering); it fades in near the camera and out at the box's edge, is lit by the air
// and, forward of the key light, by the light itself, and is removed under cover (5.12.1's boxes) and under the road.
function mkRain(density) {
  if (rain) {
    scene.remove(rain);
    rain.geometry.dispose();
  }
  const n = Math.round(RAIN.most * density),
    seed = new Float32Array(n * 4);
  for (let i = 0; i < n * 4; i++) seed[i] = Math.random();
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-0.5, 0, 0, 0.5, 0, 0, -0.5, 1, 0, 0.5, 1, 0]), 3));
  g.setIndex([0, 1, 2, 2, 1, 3]);
  g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4));
  g.instanceCount = 0;
  const wu = wetUniforms(),
    m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      defines: { WET_BOXES: wu.boxes, WET_EDGE: wu.edge.toFixed(3) }, // the boxes handed over are grown by the soft edge; rain stops at the cover's own edge
      uniforms: {
        uCam: { value: new THREE.Vector3() },
        uOld: U.uOld,
        uTime: U.uTime,
        uBox: { value: new THREE.Vector3(RAIN.box[0], RAIN.box[1], RAIN.box[2]) },
        uVel: { value: new THREE.Vector3(RAIN.velocity[0], RAIN.velocity[1], RAIN.velocity[2]) },
        uDrop: { value: new THREE.Vector4(RAIN.drop[0], RAIN.drop[1], RAIN.drop[2], RAIN.drop[3]) }, // speed spread from, to; length a m/s; width in m
        uFade: { value: new THREE.Vector4(RAIN.fade[0], RAIN.fade[1], RAIN.fade[2], 0) }, // fade in from, to (m); the pixel's share of the width; the size of a pixel at 1 m
        uAir: { value: new THREE.Color() },
        uKey: { value: new THREE.Color() },
        uKeyDir: { value: new THREE.Vector3(0, 1, 0) },
        uLight: { value: new THREE.Vector3(RAIN.light[0], RAIN.light[1], RAIN.light[2]) }, // the air's share, the backlight's gain, the phase's g
        uWetShMin: wu.uWetShMin,
        uWetShMax: wu.uWetShMax,
        uLampMap: U.uLampMap,
        uLampOrg: U.uLampOrg,
        uLampInv: U.uLampInv,
        uLampOn: U.uLampOn,
        uSodium: U.uSodium,
      },
      vertexShader: `attribute vec4 aSeed; uniform vec3 uOld; uniform vec3 uCam; uniform float uTime; uniform vec3 uBox; uniform vec3 uVel; uniform vec4 uDrop; uniform vec4 uFade;
      uniform vec3 uWetShMin[WET_BOXES]; uniform vec3 uWetShMax[WET_BOXES]; uniform sampler2D uLampMap; uniform vec2 uLampOrg; uniform vec2 uLampInv; uniform vec4 uLampOn; uniform vec3 uKeyDir; uniform vec3 uLight;
      varying float vA; varying float vL; varying float vPh;
      void main(){
        vec3 vel = uVel * mix(uDrop.x, uDrop.y, aSeed.w);
        vec3 p = mod(aSeed.xyz * uBox + vel * uTime - uCam + 0.5 * uBox, uBox) - 0.5 * uBox;
        vec3 rel = p + normalize(vel) * (-position.y * uDrop.z * length(vel));
        float d = length(rel);
        float w = max(uDrop.w, d * uFade.w * uFade.z);
        vec3 wp = rel + uCam + normalize(cross(vel, rel)) * position.x * w;
        vec3 world = wp + uOld;
        float cover = 0.0;
        for (int i = 0; i < WET_BOXES; i++) { vec3 a = world - uWetShMin[i], b = uWetShMax[i] - world; cover = max(cover, step(WET_EDGE, min(min(a.x, b.x), min(a.z, b.z))) * step(0.0, b.y)); }
        vec3 e = abs(p) / (0.5 * uBox);
        vA = (uDrop.w / w) * smoothstep(uFade.x, uFade.y, d) * (1.0 - smoothstep(0.8, 1.0, max(e.x, max(e.y, e.z)))) * (1.0 - cover) * step(0.0, world.y) * (1.0 - 0.6 * position.y);
        vL = texture2D(uLampMap, (wp.xz - uLampOrg) * uLampInv).r * uLampOn.x * (1.0 - smoothstep(3.0, 9.0, wp.y));
        float c = dot(uKeyDir, rel / max(d, 0.001)), g = uLight.z;
        vPh = (1.0 - g * g) / (12.566 * pow(1.0 + g * g - 2.0 * g * c, 1.5));
        gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0); }`,
      fragmentShader:
        'uniform vec3 uSodium; uniform vec3 uAir; uniform vec3 uKey; uniform vec3 uLight; varying float vA; varying float vL; varying float vPh; void main(){ vec3 c = uAir * uLight.x + uKey * uLight.y * vPh + uSodium * vL * 0.9; gl_FragColor = vec4(c * vA, 1.0); }',
    });
  rain = new THREE.Mesh(g, m);
  rain.frustumCulled = false;
  rain.layers.set(1);
  rain.userData.most = n;
  scene.add(rain);
}
// 5.12.2 step 2: the picture's 7 by 5 grid for eye adaptation, read from the high-range scene before bloom and
// exposure, on the frames the look asks for. Each cell is the mean scene luminance of its part of the picture,
// written as a 16-bit log value so that any card can read it back.
class MeasurePass extends Pass {
  constructor() {
    super();
    this.needsSwap = false;
    const W = LOOK.gridW,
      H = LOOK.gridH;
    this.rt = new THREE.WebGLRenderTarget(W, H, { depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    this.bytes = new Uint8Array(W * H * 4);
    this.cells = new Float32Array(W * H);
    this.quad = new FullScreenQuad(
      new THREE.ShaderMaterial({
        depthTest: false,
        depthWrite: false,
        uniforms: { tDiffuse: { value: null }, uCell: { value: new THREE.Vector2(1 / W, 1 / H) } },
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
        fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uCell; varying vec2 vUv;
          void main(){ float s = 0.0;
            for (int j = 0; j < 8; j++) for (int i = 0; i < 8; i++) { vec2 o = (vec2(float(i), float(j)) + 0.5) / 8.0 - 0.5; s += dot(texture2D(tDiffuse, vUv + o * uCell).rgb, vec3(0.2126, 0.7152, 0.0722)); }
            float v = floor(clamp((log2(max(s / 64.0, 1e-6)) + 16.0) / 32.0, 0.0, 1.0) * 65535.0), hi = floor(v / 256.0);
            gl_FragColor = vec4(hi / 255.0, (v - hi * 256.0) / 255.0, 0.0, 1.0); }`,
      }),
    );
  }
  render(renderer, writeBuffer, readBuffer) {
    if (!lookWantsMeasure()) return;
    this.quad.material.uniforms.tDiffuse.value = readBuffer.texture;
    const old = renderer.getRenderTarget();
    renderer.setRenderTarget(this.rt);
    this.quad.render(renderer);
    renderer.readRenderTargetPixels(this.rt, 0, 0, LOOK.gridW, LOOK.gridH, this.bytes);
    renderer.setRenderTarget(old);
    for (let i = 0; i < this.cells.length; i++)
      this.cells[i] = Math.pow(2, ((this.bytes[i * 4] * 256 + this.bytes[i * 4 + 1]) / 65535) * 32 - 16);
    lookMeasured(this.cells);
  }
  dispose() {
    this.rt.dispose();
    this.quad.dispose();
  }
}
export function setQuality(q) {
  const Q = QUAL[q] || QUAL.high;
  fx.Q = Q;
  fx.maxScale = Math.min(window.devicePixelRatio || 1, Q.cap);
  fx.scale = Math.min(fx.scale, fx.maxScale);
  mkRain(RAIN.density[Q.rain]); // 5.12.7: the preset's rain density
  U.uReflOn.value = Q.refl ? 1 : 0;
  resize(true);
}
export function resize(rebuild) {
  const w = window.innerWidth,
    h = window.innerHeight;
  renderer.setPixelRatio(fx.scale);
  renderer.setSize(w, h, false);
  camera.aspect = reflCam.aspect = w / h;
  camera.updateProjectionMatrix();
  const pw = Math.max(2, Math.floor(w * fx.scale)),
    ph = Math.max(2, Math.floor(h * fx.scale));
  if (rebuild || !composer) {
    if (composer) {
      // the passes hold pictures of their own, which the composer's dispose() does not reach
      for (const p of composer.passes) if (p.dispose) p.dispose();
      composer.dispose();
    }
    // 5.12.2 Switches (AX-03): motion blur is in the chain only while its switch is on (off by default)
    const blurOn = !!G.settings.motionBlur;
    const rt = new THREE.WebGLRenderTarget(pw, ph, { type: THREE.HalfFloatType, samples: fx.Q.msaa });
    // 5.12.5: the contact shadow reads the scene's depth, so the picture's target carries a depth picture; so
    // does motion blur's reprojection
    if (fx.Q.contact || blurOn) rt.depthTexture = new THREE.DepthTexture(pw, ph);
    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(scene, camera));
    const held = { depth: null };
    if (blurOn) composer.addPass(new DepthNote(held));
    // the camera the scene was truly drawn through (a test's fixed view hands the renderer its own lens), noted as
    // the scene is drawn, so the contact shadow rebuilds places with the picture's own lens and the blur follows
    // the picture's own turn; the mirror's drawing is not it
    scene.onBeforeRender = (r, sc, cam, target) => {
      if (cam && cam.isPerspectiveCamera && target !== reflRT) drawnCam.copy(cam, false);
    };
    composer.addPass(new MeasurePass());
    // after the measure: the contact shadow fades by the exposed picture, and eye adaptation must not chase it
    contact = fx.Q.contact ? new ContactShadow(drawnCam, LOOK.contact) : null;
    if (contact) composer.addPass(contact);
    // the camera's own blur, after the measure and the contact shadow, in high range ahead of bloom (motion.js)
    motion = blurOn ? new MotionBlur(drawnCam, LOOK.motion, held) : null;
    if (motion) composer.addPass(motion);
    // 5.12.2 step 1: bloom in high range, after the measure and before exposure (bloom.js)
    bloom = new BloomChain(LOOK.bloom);
    bloom.enabled = fx.Q.bloom && G.settings.bloom;
    composer.addPass(bloom);
    // 5.12.2: one chain on the high-range picture, in the part's order (the exposure pin times eye adaptation;
    // white balance, lift, gamma and gain, contrast and saturation from colour_grade; the tone map, ACES by the
    // Hill fit blended with AgX; then, for the display, the grade's tone curve, the split tone, the corners' light
    // cue). The scene is read with step 7's colour fringe, radial by the radius squared. The library's own tone map
    // functions are used as they stand; its ACES divides by 0.6 inside, which uAcesIn carries so the input gain is
    // the data row's. Step 8 (FXAA, the unsharp mask, grain, dither) is the pass after this one.
    grade = new ShaderPass({
      uniforms: {
        tDiffuse: { value: null },
        toneMappingExposure: { value: 1 },
        uExposure: { value: 1 },
        uWB: { value: new THREE.Vector3(1, 1, 1) },
        uLift: { value: new THREE.Vector3(0, 0, 0) },
        uInvGamma: { value: new THREE.Vector3(1, 1, 1) },
        uGain: { value: new THREE.Vector3(1, 1, 1) },
        uContrast: { value: 1 },
        uSat: { value: 1 },
        uAgx: { value: LOOK.agx },
        uAcesIn: { value: LOOK.acesIn * 0.6 },
        uCurveIn: { value: LOOK.curve.map((q) => q[0]) },
        uCurveOut: { value: LOOK.curve.map((q) => q[1]) },
        uCorner: { value: 0 },
        uLight: { value: 1 },
        uFilter: { value: new THREE.Matrix3() },
        uFringe: { value: LOOK.fringe },
        uSplit: { value: new THREE.Vector3(1, 1, 1) },
        uSplitEdges: { value: new THREE.Vector2(LOOK.splitEdges[0], LOOK.splitEdges[1]) },
      },
      vertexShader:
        'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `#include <tonemapping_pars_fragment>
        uniform sampler2D tDiffuse; uniform float uExposure; uniform vec3 uWB; uniform vec3 uLift; uniform vec3 uInvGamma; uniform vec3 uGain; uniform float uContrast; uniform float uSat; uniform float uAgx; uniform float uAcesIn;
        uniform float uCurveIn[5]; uniform float uCurveOut[5]; uniform float uCorner; uniform float uLight; uniform mat3 uFilter; uniform float uFringe; uniform vec3 uSplit; uniform vec2 uSplitEdges; varying vec2 vUv;
        const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
        float curve(float x){ float y = uCurveOut[4]; for (int i = 3; i >= 0; i--) { if (x <= uCurveIn[i + 1]) y = mix(uCurveOut[i], uCurveOut[i + 1], clamp((x - uCurveIn[i]) / (uCurveIn[i + 1] - uCurveIn[i]), 0.0, 1.0)); } return y; }
        vec3 enc(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 0.0031308), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
        void main(){ vec2 q = vUv - 0.5, fr = q * dot(q, q) * uFringe;                             // the colour fringe, by the radius squared
          vec3 c = vec3(texture2D(tDiffuse, vUv + fr).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - fr).b);
          c *= uExposure;                                                                  // the pin times eye adaptation
          c *= uWB; c = pow(max(c * uGain + uLift, 0.0), uInvGamma);                       // white balance; lift, gamma, gain
          c = 0.18 * pow(c / 0.18, vec3(uContrast));                                       // contrast about mid grey
          c = max(mix(vec3(dot(c, LUMA)), c, uSat), 0.0);                                  // saturation
          c = mix(ACESFilmicToneMapping(c * uAcesIn), AgXToneMapping(c), uAgx);            // the tone map
          c = clamp(uFilter * c, 0.0, 1.0);                                                // AX-11: the colour-blind filter, when asked for
          c = enc(c); c = vec3(curve(c.r), curve(c.g), curve(c.b));                        // to the display; the tone curve
          c *= mix(uSplit, vec3(1.0), smoothstep(uSplitEdges.x, uSplitEdges.y, dot(c, LUMA)));    // the split tone: cool shadows by night
          float vd = length(q * vec2(1.0, 1.12));
          c *= 1.0 - uCorner * smoothstep(mix(0.13, 0.34, uLight), mix(0.70, 1.04, uLight), vd);   // the light cue: dark corners
          gl_FragColor = vec4(c, 1.0); }`,
    });
    composer.addPass(grade);
    // 5.12.2 step 8, the final pass on the display picture: FXAA, the unsharp mask eased off on edges, then grain
    // (lighter in highlights and in black) and dither. FXAA as published (Lottes, 3.11, the quality path): a pixel
    // is on an edge when the luma range among it and its four neighbours is over the lower threshold and over the
    // share of the brightest; the edge's run is walked both ways and the pixel is read a part of a pixel across
    // it, or by the sub-pixel share where it stands alone.
    finish = new ShaderPass({
      uniforms: {
        tDiffuse: { value: null },
        uRes: { value: new THREE.Vector2(pw, ph) },
        uEdge: { value: new THREE.Vector3(LOOK.fxaa[0], LOOK.fxaa[1], LOOK.fxaa[2]) },
        uSharp: { value: LOOK.sharpen },
        uEase: { value: new THREE.Vector2(LOOK.sharpenEase[0], LOOK.sharpenEase[1]) },
        uGrain: { value: 0 },
        uSeed: { value: 0 },
        uFade: { value: 1 },
      },
      vertexShader:
        'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uRes; uniform vec3 uEdge; uniform float uSharp; uniform vec2 uEase; uniform float uGrain; uniform float uSeed; uniform float uFade; varying vec2 vUv;
        const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
        // grain and dither want noise with no pattern in it: a sine hash wove a visible hatch across the sky
        float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        vec3 at(float x, float y){ return texture2D(tDiffuse, vUv + vec2(x, y) / uRes).rgb; }
        float lum(vec2 uv){ return dot(texture2D(tDiffuse, uv).rgb, LUMA); }
        void main(){ vec2 px = 1.0 / uRes;
          vec3 m = at(0.0, 0.0), d = at(0.0, -1.0), u = at(0.0, 1.0), l = at(-1.0, 0.0), r = at(1.0, 0.0);
          float lm = dot(m, LUMA), ld = dot(d, LUMA), lu = dot(u, LUMA), ll = dot(l, LUMA), lr = dot(r, LUMA);
          float lo = min(lm, min(min(ld, lu), min(ll, lr))), hi = max(lm, max(max(ld, lu), max(ll, lr))), range = hi - lo;
          vec3 c = m;
          if (range > max(uEdge.x, hi * uEdge.y)) {
            float dl = dot(at(-1.0, -1.0), LUMA), dr = dot(at(1.0, -1.0), LUMA), ul = dot(at(-1.0, 1.0), LUMA), ur = dot(at(1.0, 1.0), LUMA);
            float eh = abs(-2.0 * ll + dl + ul) + abs(-2.0 * lm + ld + lu) * 2.0 + abs(-2.0 * lr + dr + ur);
            float ev = abs(-2.0 * lu + ul + ur) + abs(-2.0 * lm + ll + lr) * 2.0 + abs(-2.0 * ld + dl + dr);
            bool hor = eh >= ev;
            float l1 = hor ? ld : ll, l2 = hor ? lu : lr, g1 = l1 - lm, g2 = l2 - lm;
            bool one = abs(g1) >= abs(g2);
            float gs = 0.25 * max(abs(g1), abs(g2)), stepLen = hor ? px.y : px.x, avg = 0.5 * ((one ? l1 : l2) + lm);
            if (one) stepLen = -stepLen;
            vec2 uv0 = vUv; if (hor) uv0.y += stepLen * 0.5; else uv0.x += stepLen * 0.5;
            vec2 off = hor ? vec2(px.x, 0.0) : vec2(0.0, px.y), uv1 = uv0 - off, uv2 = uv0 + off;
            float e1 = lum(uv1) - avg, e2 = lum(uv2) - avg;
            bool r1 = abs(e1) >= gs, r2 = abs(e2) >= gs;
            for (int i = 0; i < 7; i++) {
              if (r1 && r2) break;
              float q = i < 3 ? 1.0 : 2.0;
              if (!r1) { uv1 -= off * q; e1 = lum(uv1) - avg; r1 = abs(e1) >= gs; }
              if (!r2) { uv2 += off * q; e2 = lum(uv2) - avg; r2 = abs(e2) >= gs; }
            }
            float d1 = hor ? vUv.x - uv1.x : vUv.y - uv1.y, d2 = hor ? uv2.x - vUv.x : uv2.y - vUv.y;
            float along = 0.5 - min(d1, d2) / (d1 + d2);
            bool ok = (((d1 < d2) ? e1 : e2) < 0.0) != (lm < avg);
            float sub = clamp(abs((2.0 * (ld + lu + ll + lr) + dl + dr + ul + ur) / 12.0 - lm) / range, 0.0, 1.0);
            sub = (3.0 - 2.0 * sub) * sub * sub; sub = sub * sub * uEdge.z;
            float o = max(ok ? along : 0.0, sub);
            vec2 fuv = vUv; if (hor) fuv.y += o * stepLen; else fuv.x += o * stepLen;
            c = texture2D(tDiffuse, fuv).rgb;
          }
          c += (m - (d + u + l + r) * 0.25) * uSharp * (1.0 - smoothstep(uEase.x, uEase.y, range));   // the unsharp mask
          c = clamp(c, 0.0, 1.0);
          float lc = dot(c, LUMA);
          c += (hash(floor(vUv * uRes) + uSeed * 61.0) - 0.5) * 2.0 * uGrain * smoothstep(0.0, 0.12, lc) * (1.0 - 0.6 * smoothstep(0.6, 1.0, lc));
          c += (hash(floor(vUv * uRes) + 17.0) - 0.5) * (2.0 / 255.0);
          gl_FragColor = vec4(c * uFade, 1.0); }`,
    });
    composer.addPass(finish);
    if (reflRT) reflRT.dispose();
    reflRT = fx.Q.refl
      ? new THREE.WebGLRenderTarget(
          Math.max(2, Math.floor(pw * fx.Q.refl)),
          Math.max(2, Math.floor(ph * fx.Q.refl)),
          { type: THREE.HalfFloatType },
        )
      : null;
    U.tRefl.value = reflRT ? reflRT.texture : null;
  }
  composer.setPixelRatio(1);
  composer.setSize(pw, ph);
  finish.uniforms.uRes.value.set(pw, ph);
  if (reflRT)
    reflRT.setSize(Math.max(2, Math.floor(pw * fx.Q.refl)), Math.max(2, Math.floor(ph * fx.Q.refl)));
}
export function setInside(room) {
  fx.inside = !!room;
  lookInside(!!room); // 5.12.2: indoors eye adaptation has the room's range
  U.uInside.value = room ? 1 : 0;
  if (motion) motion.cut(); // indoors and out are a cut: nothing moved across the screen
  if (room) {
    roomLight.position.set(room.ox, 2.9, room.oz + 0.6);
    roomLight.intensity = 34 * LOOK.roomLight; // the room's lamp in the pin's units (look.room_light_share; B-104)
    roomLight.color.set(
      room.k === 'chapel' ? '#ffe2b0' : room.k === 'fish' || room.k === 'laund' ? '#e8f0ff' : '#ffd9a0',
    );
  } else roomLight.intensity = 0;
}
const mat4 = new THREE.Matrix4(),
  v3 = new THREE.Vector3(),
  bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
let blankTex = null;
// 5.12.3, the mirror: a camera mirrored below the road plane draws the street. It follows the camera the scene was
// truly drawn through (a test's fixed view hands the renderer its own lens, B-122), and is itself handed over as a
// plain camera with its matrices set, so that no one takes it for the world's view. Oblique near-plane clipping at
// the road plane (offset look.mirror_clip_offset_m): nothing at or under the ground is in the mirror. Off with the
// camera under 3 cm.
const MIRROR_FALL_M = lookNum('look.mirror_fall_over_m');
const mirCam = new THREE.Camera(),
  mirPlane = new THREE.Plane(),
  mirUp = new THREE.Vector3(0, 1, 0),
  mirAt = new THREE.Vector3(),
  clipV = new THREE.Vector4(),
  clipQ = new THREE.Vector4();
mirCam.matrixAutoUpdate = false;
mirCam.matrixWorldAutoUpdate = false;
function renderReflection() {
  const de = drawnCam.matrixWorld.elements;
  // The mirror's plane is the street nearest the camera, with its fall (C6, 5.12.3; decision line B-138): on the
  // quay it is the level road at height 0, as before; up Quay Street it is the street's own slope, so the wet hill
  // mirrors what stands on it and not a street some metres lower. The map's frame is x east, y north, z up; the
  // drawn world is x, z up as y, minus y as z.
  const cx = de[12],
    cz = de[14],
    pl = mapTown.roadPlane ? mapTown.roadPlane(cx, -cz, MIRROR_FALL_M) : null,
    h = pl ? pl.h : 0,
    gx = pl ? pl.gx : 0,
    gz = pl ? -pl.gy : 0;
  mirUp.set(-gx, 1, -gz).normalize();
  const wy = (cx * mirUp.x + de[13] * mirUp.y + cz * mirUp.z) - (cx * mirUp.x + h * mirUp.y + cz * mirUp.z); // the camera's height over the plane
  if (!reflRT || fx.inside || !(wy > 0.03)) {
    U.uReflOn.value = 0;
    return;
  }
  U.uReflOn.value = 1;
  // the camera, its aim and its up, each mirrored in the plane
  const mirror = (v, off) => v.addScaledVector(mirUp, -2 * (v.dot(mirUp) - off));
  v3.set(-de[8], -de[9], -de[10]).normalize();
  mirror(v3, 0);
  mirror(mirAt.set(cx, de[13], cz), cx * mirUp.x + h * mirUp.y + cz * mirUp.z);
  reflCam.position.set(mirAt.x - OLD.x, mirAt.y - OLD.y, mirAt.z - OLD.z);
  mirror(reflCam.up.set(0, 1, 0), 0);
  reflCam.lookAt(reflCam.position.x + v3.x * 10, reflCam.position.y + v3.y * 10, reflCam.position.z + v3.z * 10);
  reflCam.fov = drawnCam.fov;
  reflCam.aspect = drawnCam.aspect;
  reflCam.updateProjectionMatrix();
  reflCam.updateMatrixWorld();
  mirCam.matrixWorld.copy(reflCam.matrixWorld);
  mirCam.matrixWorldInverse.copy(reflCam.matrixWorld).invert();
  mirCam.projectionMatrix.copy(reflCam.projectionMatrix);
  // the ground's lookup hands over (x, 0, z): it is first lifted onto the plane
  mat4.set(1, 0, 0, 0, gx, 0, gz, h - gx * cx - gz * cz, 0, 0, 1, 0, 0, 0, 0, 1);
  U.uReflMat.value.copy(bias).multiply(mirCam.projectionMatrix).multiply(mirCam.matrixWorldInverse).multiply(mat4);
  mirPlane.setFromNormalAndCoplanarPoint(mirUp, mirAt.set(cx, h + MIRROR_CLIP_M, cz)).applyMatrix4(mirCam.matrixWorldInverse);
  clipV.set(mirPlane.normal.x, mirPlane.normal.y, mirPlane.normal.z, mirPlane.constant);
  const pe = mirCam.projectionMatrix.elements;
  clipQ.set((Math.sign(clipV.x) + pe[8]) / pe[0], (Math.sign(clipV.y) + pe[9]) / pe[5], -1, (1 + pe[10]) / pe[14]);
  clipV.multiplyScalar(2 / clipV.dot(clipQ));
  pe[2] = clipV.x;
  pe[6] = clipV.y;
  pe[10] = clipV.z + 1;
  pe[14] = clipV.w;
  mirCam.projectionMatrixInverse.copy(mirCam.projectionMatrix).invert();
  // the wet ground samples this target, so it must not be bound while the target is being drawn (no feedback loop)
  const keep = U.tRefl.value;
  U.tRefl.value = blankTex || (blankTex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1));
  blankTex.needsUpdate = !blankTex.version;
  U.uReflOn.value = 0;
  fx.reflPass = true;
  const old = renderer.getRenderTarget();
  renderer.setRenderTarget(reflRT);
  renderer.clear();
  renderer.render(scene, mirCam);
  renderer.setRenderTarget(old);
  U.tRefl.value = keep;
  U.uReflOn.value = 1;
  fx.reflPass = false;
}
const dummy = new THREE.Object3D();
export function setBlobs(list) {
  let i = 0;
  for (const b of list) {
    if (i >= 140) break;
    dummy.position.set(b[0], b[1] + 0.03, b[2]);
    dummy.scale.set(b[3], 1, b[4] || b[3]);
    dummy.rotation.y = b[5] || 0;
    dummy.updateMatrix();
    blobs.setMatrixAt(i++, dummy.matrix);
  }
  blobs.count = i;
  blobs.instanceMatrix.needsUpdate = true;
}

let acc = 0,
  frames = 0,
  cool = 0;
// cost: what a drawn frame truly cost in seconds, when the caller knows better than dt (the stepped clock, where
// most frames rest and dt is only the time since the last resting frame).
export function frame(dt, t, cost) {
  const s = lightState(),
    h = hour(),
    n = s.n,
    w = G.weather,
    ins = fx.inside;
  const dusk = Math.exp(-Math.pow((h - 18.0) / 0.85, 2)) + Math.exp(-Math.pow((h - 7.0) / 0.8, 2)) * 0.8;
  U.uTime.value = t;
  // C6 (5.12.1): the street's one wetness value, the puddle level and the rain level as the wet state has them now
  const wetS = wetFrame(scene, drawnCam);
  U.uWet.value = wetS.wetness;
  U.uRain.value = wetS.rainLevel;
  U.uNight.value = n;
  U.uLampOn.value.set(s.on, s.on, s.late, s.early);
  U.uFerry.value.w = s.ferry ? 0 : 1;
  const gloom = clamp(w.rain * 0.5 + w.mist * 0.3, 0, 0.5);
  U.uWinLevel.value =
    n * (h >= 16.5 && h < 22.5 ? 0.62 : h >= 22.5 || h < 0.5 ? 0.3 : h < 5.5 ? 0.05 : 0.42) +
    (1 - n) * 0.1 * gloom;
  U.uShopLit.value.set(
    h >= 8 && h < 17.6 ? 0.07 + 0.93 * Math.max(n, gloom * 0.25) : 0,
    h >= 16.5 && h < 23.6 ? 0.2 + 0.8 * n : 0,
    h >= 8.5 || h < 0.6 ? 0.14 + 0.86 * n : 0,
  );
  // sky, fog, sun
  const top = sky.material.uniforms.cTop.value
      .copy(C.topD)
      .lerp(C.topN, n)
      .lerp(C.topK, dusk * 0.6),
    hor = sky.material.uniforms.cHor.value
      .copy(C.horD)
      .lerp(C.horN, n)
      .lerp(C.horK, dusk * 0.7);
  top.multiplyScalar(1 - 0.25 * w.rain * (1 - n));
  sky.material.uniforms.uGlow.value = n * 0.16;
  sky.material.uniforms.uDusk.value = dusk * (1 - 0.5 * w.rain);
  scene.fog.color.copy(hor).lerp(tmp.set(0x1c1510), n * 0.5);
  scene.fog.density = ins ? 0 : 0.0042 + w.mist * 0.011 + w.rain * 0.0035 + n * 0.0015;
  fx.waterMat.uniforms.cSky.value.copy(hor).multiplyScalar(0.8);
  sun.color
    .copy(C.sunD)
    .lerp(C.sunN, n)
    .lerp(C.sunK, dusk * 0.7);
  sun.intensity = ins ? 0.3 * LOOK.roomLight : lerp(2.9, 0.22, n) * (1 - 0.25 * w.rain);
  const sa = ((h - 6) / 12) * Math.PI;
  sun.position.set(
    camera.position.x - Math.cos(sa) * 80,
    40 + Math.max(0, Math.sin(sa)) * 70,
    camera.position.z + 50,
  );
  sun.target.position.copy(camera.position);
  sun.target.updateMatrixWorld();
  // the bright spell: the grey day's soft key stays as it is (the sky's light, which the shade keeps) and the low sun
  // comes on top of it, the two together the data's multiple of the overcast key; its shadows follow the camera drawn
  const spellOn = wetS.brightSpell && !ins;
  lookSpell(spellOn);
  if (spellOn) {
    v3.setFromMatrixPosition(drawnCam.matrixWorld).sub(OLD);
    spellSun.target.position.copy(v3);
    spellSun.position.set(v3.x + wetS.sun[0] * SPELL_SHADOW[1] * 2.5, v3.y + wetS.sun[1] * SPELL_SHADOW[1] * 2.5, v3.z + wetS.sun[2] * SPELL_SHADOW[1] * 2.5);
    spellSun.target.updateMatrixWorld();
    spellSun.color.setRGB(SPELL_RGB[0], SPELL_RGB[1], SPELL_RGB[2]);
    spellSun.intensity = (SPELL.key_light_mult_over_overcast - 1) * sun.intensity;
    spellSun.shadow.needsUpdate = true;
    wetUniforms().uWetSunC.value.copy(spellSun.color).multiplyScalar(spellSun.intensity); // the glint on wet ground
  } else spellSun.intensity = 0;
  hemi.color.copy(C.hsD).lerp(C.hsN, n);
  hemi.groundColor.copy(C.hgD).lerp(C.hgN, n);
  hemi.intensity = ins ? 2.3 * LOOK.roomLight : lerp(3.1, 0.62, n);
  if (ins) {
    hemi.color.set(0xd8cdb8);
    hemi.groundColor.set(0x4a4038);
  }
  fill.intensity = ins ? 0 : n * 5;
  fill.position.copy(camera.position);
  fill.position.y += 1.5;
  stepExtras(dt, t, n, w, h, hor, scene.fog.color, camera, ins);
  sky.position.copy(camera.position);
  sky.visible = !ins;
  water.visible = !ins;
  // rain
  // rain (5.12.4): the share drawn eases toward the rain level over the full rain's; none in dry overcast
  {
    const want = clamp(wetS.rainLevel / RAIN.full, 0, 1),
      ds = rainT == null ? 1 : clamp(t - rainT, 0, 0.5) * RAIN.ease;
    rainT = t;
    rainShare += clamp(want - rainShare, -ds, ds);
    const ru = rain.material.uniforms;
    rain.geometry.instanceCount = Math.round(rain.userData.most * rainShare);
    rain.visible = !ins && rain.geometry.instanceCount > 0;
    ru.uCam.value.setFromMatrixPosition(drawnCam.matrixWorld).sub(OLD); // the box wraps round the camera truly drawn
    ru.uFade.value.w = (2 * Math.tan((drawnCam.fov * Math.PI) / 360)) / Math.max(1, renderer.domElement.height);
    ru.uAir.value.copy(hor);
    // the key: the grey day's soft key, or the low sun in a bright spell, where backlit rain is strongest
    if (spellOn) {
      ru.uKey.value.copy(spellSun.color).multiplyScalar(spellSun.intensity);
      ru.uKeyDir.value.set(wetS.sun[0], wetS.sun[1], wetS.sun[2]);
    } else {
      ru.uKey.value.copy(sun.color).multiplyScalar(sun.intensity);
      ru.uKeyDir.value.copy(sun.position).sub(sun.target.position).normalize();
    }
    wetRain({ most: rain.userData.most, share: +rainShare.toFixed(3), drawn: rain.visible ? rain.geometry.instanceCount : 0 });
  }
  // lamps strike pink, then burn orange
  for (const hh of town.halos) {
    let on = s.on * (hh.l.ferry && !s.ferry ? 0 : 1);
    if (hh.l.dim) on *= Math.sin(t * 9 + hh.ph) > -0.86 ? 1 : 0.15;
    hh.s.visible = on > 0.02 && !ins;
    hh.s.material.opacity = on * 0.5;
    hh.s.scale.setScalar(hh.base * (1 + w.mist * 1.5 + w.rain * 0.4));
    tmp.setRGB(1.0, 0.25, 0.28).lerp(tmp2.setRGB(1.0, 0.5, 0.14), clamp(s.on * 1.6 - 0.5, 0, 1));
    hh.s.material.color.copy(tmp);
    hh.lens.material.color.setRGB(
      0.25 + 4.8 * on,
      0.2 + 2.0 * on * clamp(s.on * 1.6 - 0.3, 0.3, 1),
      0.15 + 0.4 * on,
    );
  }
  for (const b of town.blinkers)
    b.material.color.setRGB(...(Math.sin(t * 4.2) > 0 ? [3.2, 1.6, 0.2] : [0.5, 0.25, 0.05]));
  if (town.fire) {
    const on = h >= 18.5 || h < 6.6;
    town.fire.visible = on;
    town.fire.scale.set(1, 0.8 + Math.sin(t * 13) * 0.2 + Math.sin(t * 7.3) * 0.15, 1);
  }
  if (town.phoneGlow) town.phoneGlow.opacity = n * 0.35;
  if (town.stained)
    town.stained.emissiveIntensity = (h >= 7.2 && h < 9.2) || (h >= 16.8 && h < 19.2) ? 0.5 + n : 0;
  for (const id in town.winLights) {
    const P = G.people[id];
    town.winLights[id].visible = !!(P && P.space === 'home' && P.atWindow && P.winLit);
  }
  // the ferry comes in four times a day; the trawlers ride the swell
  const ft = [7.75, 12.25, 17.25, 22.3].map((a) => h - a).find((d) => d > -0.35 && d < 0.85);
  if (town.ferry) {
    const f = town.ferry;
    if (ft === undefined) f.visible = false;
    else {
      f.visible = !ins;
      const k = ft < 0 ? 1 + ft / 0.35 : ft > 0.6 ? 1 - (ft - 0.6) / 0.25 : 1;
      f.position.x = -55 - (1 - clamp(k, 0, 1)) * 140;
      f.position.y = -1.0 + Math.sin(t * 0.7) * 0.06;
      if (town.ferryLights) town.ferryLights.color.setRGB(0.3 + 1.6 * n, 0.3 + 1.3 * n, 0.3 + 0.7 * n);
    }
  }
  for (const b of town.boats) {
    b.position.y = b.userData.y + Math.sin(t * 0.8 + b.userData.ph) * 0.07;
    b.rotation.z = Math.sin(t * 0.6 + b.userData.ph) * 0.025;
  }
  for (const g of gulls) {
    const vis = n < 0.6 && !ins;
    g.g.visible = vis;
    if (!vis) continue;
    g.ph += dt * g.sp * g.dir;
    const x = g.cx + Math.cos(g.ph) * g.rad,
      z = g.cz + Math.sin(g.ph) * g.rad * 0.7,
      y = g.h + Math.sin(g.ph * 2.3) * 2;
    g.g.position.set(x, y, z);
    g.g.rotation.y = -g.ph + (g.dir > 0 ? Math.PI : 0);
    const fl = Math.sin(t * 7 + g.rad) * 0.5 * (Math.sin(g.ph * 1.7) > 0.2 ? 1 : 0.15);
    g.l.rotation.z = fl;
    g.r.rotation.z = -fl;
    g.g.rotation.z = 0.25 * g.dir;
  }
  if (bloom) {
    bloom.enabled = fx.Q.bloom && G.settings.bloom;
  }
  if (!!G.settings.motionBlur !== !!motion) resize(true); // the Settings switch (ax.motion_blur) puts the pass in or takes it out
  // the look now (look.js): the pin by the sun's elevation times eye adaptation, and the grade by state and weather
  const L = lookNow(),
    gu = grade.uniforms,
    fu = finish.uniforms,
    sp = LOOK.splitShadow;
  if (contact) contact.exposure = L.exposure;
  if (motion) motion.time = t;
  fx.motion = motion ? motion.state : null;
  fx.drawn = (fx.drawn || 0) + 1; // frames drawn so far, for the builder's probe
  if (bloom) {
    bloom.strength = L.bloomMix;
    bloom.halation = LOOK.halation;
  }
  gu.uSplit.value.set(lerp(1, sp[0], L.splitShadow), lerp(1, sp[1], L.splitShadow), lerp(1, sp[2], L.splitShadow));
  const g = L.grade,
    wb = whiteBalance(g.white_balance_K);
  gu.uExposure.value = L.exposure;
  gu.uWB.value.set(wb[0], wb[1], wb[2]);
  gu.uLift.value.set(g.lift_rgb[0], g.lift_rgb[1], g.lift_rgb[2] + L.weather.lift_blue_add);
  gu.uInvGamma.value.set(1 / g.gamma_rgb[0], 1 / g.gamma_rgb[1], 1 / g.gamma_rgb[2]);
  gu.uGain.value.set(g.gain_rgb[0], g.gain_rgb[1], g.gain_rgb[2]);
  gu.uContrast.value = g.contrast * L.weather.contrast_mult;
  gu.uSat.value = g.saturation * L.weather.saturation_mult;
  // AX-11's light cue: corner darkness = the state's base + the light term x (1 - the light at Frank), clamped
  gu.uCorner.value = clamp(L.vignette + LOOK.vignetteLight * (1 - fx.light), 0, LOOK.vignetteClamp);
  gu.uLight.value = fx.light;
  fu.uGrain.value = L.grainAmount;
  fu.uSeed.value = L.grainFrame;
  fu.uFade.value = fx.fade;
  gu.uFilter.value.set(...colourFilter());
  renderReflection();
  // the look switch's views (wetness, sunlit) are drawn straight to the screen, the post chain bypassed
  if (wetView()) wetDrawView(renderer, scene, camera);
  else composer.render(dt);
  // hold the frame rate by trading resolution
  const spent = cost === undefined ? dt : cost;
  acc += spent;
  frames++;
  cool -= spent;
  if (acc >= 0.6) {
    const avg = acc / frames;
    fx.fps = 1 / avg;
    acc = 0;
    frames = 0;
    if (G.settings.autoRes && cool <= 0) {
      let sc = fx.scale;
      if (avg > 1 / 44) sc -= 0.09;
      else if (avg < 1 / 57 && sc < fx.maxScale) sc += 0.05;
      sc = clamp(sc, 0.5, fx.maxScale);
      if (Math.abs(sc - fx.scale) > 0.02) {
        fx.scale = sc;
        resize(false);
        cool = 1.2;
      }
    }
  }
}
// Draw a run of frames back to back and wait for the card each time: the true cost of a frame on this machine.
export function benchmark(n = 40) {
  const gl = renderer.getContext(),
    px = new Uint8Array(4),
    auto = G.settings.autoRes,
    was = fx.scale;
  G.settings.autoRes = false;
  let bt = performance.now() / 1000;
  if (fx.scale !== fx.maxScale) {
    fx.scale = fx.maxScale;
    resize(false);
  } // measured at full resolution, whatever the automatic scale had settled on
  const one = () => {
    frame(1 / 60, (bt += 1 / 60));
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  };
  one();
  one();
  renderer.info.autoReset = false;
  renderer.info.reset();
  one();
  const calls = renderer.info.render.calls,
    tris = renderer.info.render.triangles;
  renderer.info.autoReset = true;
  const t0 = performance.now();
  for (let i = 0; i < n; i++) one();
  const ms = (performance.now() - t0) / n,
    w = renderer.domElement.width,
    h = renderer.domElement.height;
  G.settings.autoRes = auto;
  if (was !== fx.scale) {
    fx.scale = was;
    resize(false);
  }
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  return {
    ms,
    calls,
    tris,
    w,
    h,
    gpu: dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : 'unknown card',
  };
}
export const gfx = () => ({ renderer, scene, camera });
