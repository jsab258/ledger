// Builds: 5.12.2 5.4.1 5.4.3 5.12.9 AX-11 (C5: the high-range picture, one post chain for exposure, grade and tone
// map, the grey day's sky an even overcast, the light cue at the frame's corners); LOOK-F01-SUN LOOK-F01-POST (C5b:
// the bright spell's sun with its shadows fitted to the view, the spell's sky as F01 draws it, the air by the data
// with its ceiling in place of fog, and the kinds view).
// Renderer, weather and time of day: overcast sky, real dusk, sodium lamps striking, rain, mist, gulls, the Humber.
import { THREE, U, OLD, lampMapTexture, noiseTex, blobTex } from './core.js';
import { stepExtras } from './extras.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { BloomChain } from './bloom.js';
import { ContactShadow } from './contact.js';
import { AirLight, AIR_LAMPS } from './airlight.js';
import { MotionBlur, DepthNote } from './motion.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { LOOK, lookNow, lookInside, lookWantsMeasure, lookMeasured, whiteBalance, colourFilter, lookNum, spellNow, airNow } from './look.js';
import { clamp, lerp } from '../util.js';
import { rng } from './dressbuilder.js';
import { G, hour } from '../state.js';
import { lightState } from '../light.js';
import { town } from './town.js';
import { WATER } from '../map.js';
import { mapTown } from './maptown.js';
import { surfaces, surfaceEnv, roomGlow, softShadows } from './grime.js';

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
  roomLight,
  airPass = null; // the light in the air (LOOK-1): the sun's shafts in a spell, the lamps' cones by night
// C5b (5.12.4, 5.12.7; B-165): the most streaks a preset draws is the part's 9,000 times the preset's rain density
// (data/look.json look.rain_streaks, its last number, and look.rain_density)
const RAIN = lookNum('look.rain_streaks'),
  RAIN_DENSITY = lookNum('look.rain_density');
const QUAL = {
  low: { refl: 0, bloom: false, rain: Math.round(RAIN[15] * RAIN_DENSITY[0]), cap: 1, msaa: 0, contact: false },
  medium: { refl: 0.4, bloom: true, rain: Math.round(RAIN[15] * RAIN_DENSITY[1]), cap: 1.25, msaa: 0, contact: true },
  high: { refl: 1, bloom: true, rain: Math.round(RAIN[15] * RAIN_DENSITY[2]), cap: 1.5, msaa: 4, contact: true },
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
const drawnCam = new THREE.PerspectiveCamera(); // a copy of the camera the scene was last drawn through (contact shadow, motion blur)
const EYE_NOW = new THREE.Vector3(); // where it stands, for the eye's measure (look.js lookMeasured, B-152)
// C5b: the bright spell's light and the sun's shadow box, from data/look.json
const SPELL_SUN = lookNum('look.spell_sun_rgb'),
  SPELL_SKY = lookNum('look.spell_sky_rgb'),
  SPELL_SKY_SHARE = lookNum('look.spell_sky_light_share'),
  SPELL_SKY_GAIN = lookNum('look.spell_sky_gain'),
  SPELL_CLOUD = lookNum('look.spell_cloud'),
  SPELL_BANK = lookNum('look.spell_bank'),
  // the share of the horizon's tone the water and the wet ground mirror outside a spell (the sky's shader draws its
  // own horizon at 0.92 of that tone; the row's src says why it holds less)
  MIRROR_HOR = lookNum('look.mirror_horizon_share'),
  CLOUD_SHADE = lookNum('look.spell_cloud_shade'),
  SHADOW_PX = lookNum('look.shadow_map_px'),
  SHADOW_REACH = lookNum('look.shadow_reach_m'),
  SHADOW_BIAS = lookNum('look.shadow_bias'),
  SHADOW_RADIUS = lookNum('look.shadow_radius'),
  SPELL_WATER = lookNum('look.spell_water_rgb'),
  GLARE_CAP = lookNum('look.glare_cap'),
  WET_SUN_GAIN = lookNum('look.wet_sun_gain'),
  WATER_SHARE = lookNum('look.water_mirror_share');
// LOOK-1: the key's one shadow box and its soft edges, the grey day's key, the standing water, the night's lamps
const SHADOW_BOX = lookNum('look.shadow_box'),
  PEN_TIGHT = lookNum('look.shadow_pen_tight'),
  PEN_WIDE = lookNum('look.shadow_pen_wide'),
  GREY_KEY = lookNum('look.grey_key'),
  PUDDLE_FROM = lookNum('look.puddle_from_wet'),
  RAIN_FILM = lookNum('look.rain_film'),
  NIGHT_LAMPS = lookNum('look.night_lamps'),
  NIGHT_SKY = lookNum('look.night_sky_light'),
  ROOM_GLOW = lookNum('look.room_glow'),
  SKY_ENV = lookNum('look.sky_env'),
  DECK = lookNum('look.grey_deck'),
  AIR_LIGHT = lookNum('look.air_light'),
  SMOKE_TONE = lookNum('look.chimney_smoke_tone'),
  LAMP_MAP = lookNum('look.lamp_map');
const RAD = Math.PI / 180;
const sunDir = new THREE.Vector3(),
  eyeAt = new THREE.Vector3(),
  eyeFwd = new THREE.Vector3();
// C5b, the kinds view (test/oracles/C5b/README.md): each surface's key colour, sRGB bytes
const KIND_RGB = { brick: [255, 0, 0], render: [255, 128, 0], paving: [0, 255, 0], setts: [0, 128, 0], asphalt: [0, 0, 255], deck: [255, 255, 0], water: [0, 255, 255], car: [255, 0, 255], sky: [40, 40, 40], other: [128, 128, 128] };
const kindMats = {};
const tmp = new THREE.Color(),
  tmp2 = new THREE.Color();

// The sky's own drawing.
const SKY_F = `uniform vec3 cTop; uniform vec3 cHor; uniform vec3 cGlow; uniform float uGlow; uniform float uDusk; uniform float uBright; uniform float uSkyGain; uniform float uCloud; uniform vec3 uBank; uniform vec3 uSunDir; uniform vec3 uSunCol;
      uniform vec4 uDeck; uniform vec3 uKeyDir; uniform float uFlip; uniform sampler2D tNoise; varying vec3 vD;
      vec4 fb(vec2 p){ return texture2D(tNoise, p * 0.125); }
      void main(){ vec3 d = normalize(vD); d.y *= uFlip; float h = max(d.y, 0.0); vec3 c = mix(cHor, cTop, pow(h, 0.5)) * 0.92;
        vec2 q = d.xz / (h + 0.2) * vec2(0.62, 0.8) + vec2(3.1, 7.7);                                      // a flat ceiling, so it crowds toward the horizon
        float warp = fb(q * 0.45 + 4.0).b; vec2 qq = q + (warp - 0.5) * 1.3;
        float dens = clamp((fb(qq).r * 0.62 + fb(qq * 2.07 + 13.0).g * 0.25 + fb(qq * 4.3 + 31.0).b * 0.13 - 0.5) * 1.45 + 0.5, 0.0, 1.0), big = fb(q * 0.2 + 9.0).g, body = dens * 0.72 + big * 0.36;
        {
          // the grey deck: bellies, thin places, the key's place behind it, rain hanging low
          vec2 kd = normalize(uKeyDir.xz + vec2(1e-5)); float relief = clamp((dens - fb(qq + kd * 0.2).r) * 4.0 + 0.5, 0.0, 1.0);
          float belly = smoothstep(0.4, 0.66, body), sk = max(dot(d, uKeyDir), 0.0);
          float deck = (1.0 - 0.5 * belly) * (0.74 + 0.52 * relief) * (1.0 + 0.22 * smoothstep(0.34, 0.2, body)) * uDeck.y;
          deck = mix(deck, 1.0, exp(-h * 9.0) * 0.8);
          vec3 g = c * mix(1.0, deck, uDeck.x) + c * uDeck.z * (pow(sk, 5.0) * 0.22 + pow(sk, 28.0) * 0.3) * (1.0 - 0.5 * belly);
          float veil = smoothstep(0.55, 0.8, fb(vec2(d.x * 3.0 + d.z * 1.7 + h * 2.2, h * 9.0) * 0.5 + 21.0).g) * exp(-h * 9.0);
          c = mix(g, g * 0.82, veil * uDeck.w);
        }
        float west = max(dot(normalize(d.xz + 1e-4), vec2(-0.86, 0.5)), 0.0);      // the sun goes down over the land, up-river
        c += uDusk * vec3(1.0, 0.45, 0.2) * pow(1.0 - h, 5.0) * pow(west, 3.0) * 0.8;
        c += cGlow * uGlow * pow(1.0 - h, 7.0) * 0.85;
        if (uBright > 0.0) {
          float mu = dot(d, uSunDir), s = max(mu, 0.0);
          float ts = clamp(dot(normalize(d.xz + vec2(1e-5)), normalize(uSunDir.xz)) * 0.5 + 0.5, 0.0, 1.0);   // 1 on the sun's side of the sky
          vec2 sd = normalize(uSunDir.xz); float relief = clamp((dens - fb(qq + sd * 0.2).r) * 4.0 + 0.5, 0.0, 1.0);
          vec3 clearC = mix(vec3(0.62, 0.78, 1.0), vec3(0.2, 0.38, 0.78), smoothstep(0.0, 0.55, h)) * 0.95;
          clearC = mix(clearC, vec3(1.25, 1.1, 0.88), pow(ts, 3.0) * exp(-h * 5.0) * 0.8);
          clearC += uSunCol * 0.11 * (pow(s, 8.0) * 0.5 + pow(s, 64.0) * 1.6 + pow(s, 600.0) * 6.0);
          float bias = mix(0.13, -0.07, pow(ts, 1.4));
          float cov = smoothstep(0.42, 0.6, body + bias);
          float bank = smoothstep(0.42, 0.06, h + (dens - 0.5) * 0.16) * smoothstep(uBank.y, uBank.z, ts);                 // the departing rain, a wall of it
          cov = max(cov, bank * 0.97) * uCloud;
          float thick = smoothstep(0.45, 0.8, body + bias + bank * 0.4);
          vec3 shade = mix(vec3(0.42, 0.45, 0.52), vec3(0.14, 0.16, 0.2), thick);                           // slate undersides
          vec3 litC = vec3(1.9, 1.74, 1.5) * (0.25 + 0.75 * relief) * mix(1.0, 0.5, thick);                   // tops and edges the low sun reaches
          float front = mix(0.75, 0.2, ts);
          vec3 cloudC = mix(shade, litC, clamp(front * (0.35 + 0.9 * relief) * (1.0 - 0.75 * bank), 0.0, 1.0));
          cloudC += uSunCol * 0.2 * cov * (1.0 - cov) * 4.0 * pow(ts, 3.0) * (0.3 + pow(s, 6.0) * 2.0);
          cloudC = mix(cloudC, shade * 0.85, bank * 0.8);
          vec3 hc = mix(vec3(0.42, 0.47, 0.55), vec3(1.1, 0.98, 0.8), pow(ts, 2.0));
          cloudC = mix(cloudC, hc * 0.6 + cloudC * 0.4, exp(-h * 12.0) * (1.0 - bank * 0.6));
          cloudC *= mix(1.0, uBank.x, bank);                                                                  // the bank's own depth (look.spell_bank_dark): what is sunlit stands light against it
          vec3 bright = mix(clearC, cloudC, cov);
          bright += uSunCol * smoothstep(0.99990, 0.99996, mu) * 60.0 * (1.0 - cov * 0.9);
          c = mix(c, bright * uSkyGain, uBright);
        }
        gl_FragColor = vec4(c, 1.0); }`;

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
  // C5b (decision 46: no fog; 5.12.6: the air's depth capped by the data): the air is a thin veil with a ceiling.
  // three's linear fog carries the two numbers (its near is the air's density, its far the ceiling the veil never
  // passes), and its one line of shader is replaced to read them so, for every material that takes the scene's air.
  THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = min( fogFar, 1.0 - exp( - fogNear * fogNear * vFogDepth * vFogDepth ) );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`;
  scene.fog = new THREE.Fog(0x8a8f90, 0.0012, 0.1);
  renderer.shadowMap.enabled = true;
  // LOOK-1 (5.12.6): the plain depth picture, read softly by the game's own read (grime.js softShadows): a blocker
  // search, then a disc whose width grows with the blocker's distance
  renderer.shadowMap.type = THREE.BasicShadowMap;
  softShadows([2 * SHADOW_BOX[0], 2 * SHADOW_BOX[0], SHADOW_BOX[3] - 1], PEN_TIGHT, PEN_WIDE);
  // A4a: everything the prototype draws hangs under the scene, moved bodily out of sight of the map's town (core.js
  // OLD); its cameras hang there too, so every place the game sets stays in the prototype's own frame.
  scene.position.copy(OLD);
  scene.updateMatrixWorld(true);
  // C5b (LOOK-F01-GEN): the far plane is a row of data/look.json, so what lies across the harbour is in the picture
  camera = new THREE.PerspectiveCamera(56, 1.6, 0.2, lookNum('look.camera_far_m'));
  camera.layers.enable(1);
  // C5b: the mirror's lens hangs outside the scene, so the scene's own turning over does not turn it (renderReflection)
  reflCam = new THREE.PerspectiveCamera(56, 1.6, 0.2, 700);
  for (const c of [camera]) {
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
  // C5b: the sun's shadows, cast in a bright spell, in one box fitted to the view each frame (frame())
  sun.shadow.bias = SHADOW_BIAS[0];
  sun.shadow.normalBias = SHADOW_BIAS[1];
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = SHADOW_BOX[3];
  sun.castShadow = true; // LOOK-1: the key always casts: tight in a spell, faint and wide on the grey day and by night
  fill = new THREE.PointLight(0x7088b0, 0, 16, 1.6);
  scene.add(fill);
  roomLight = new THREE.PointLight(0xffd9a0, 0, 30, 1.0);
  scene.add(roomLight);
  // sky
  sky = new THREE.Mesh(
    new THREE.SphereGeometry(560, 24, 14),
    new THREE.ShaderMaterial({
      side: THREE.DoubleSide, // the mirror turns the scene over, and with it which way a face winds
      depthWrite: false,
      fog: false,
      uniforms: {
        cTop: { value: col('#77828c') },
        cHor: { value: col('#a9aeac') },
        cGlow: { value: new THREE.Color(1.0, 0.42, 0.12) },
        uGlow: { value: 0 },
        uDusk: { value: 0 },
        uBright: { value: 0 },
        uSkyGain: { value: SPELL_SKY_GAIN },
        uCloud: { value: SPELL_CLOUD },
        uBank: { value: new THREE.Vector3(SPELL_BANK[0], SPELL_BANK[1], SPELL_BANK[2]) },
        uSunDir: { value: new THREE.Vector3(0, 1, 0) },
        uSunCol: { value: new THREE.Vector3(...SPELL_SUN) },
        uDeck: { value: new THREE.Vector4(DECK[0], DECK[1], DECK[2], DECK[3]) },
        uKeyDir: { value: new THREE.Vector3(0, 1, 0) },
        uFlip: { value: 1 },
        tNoise: U.tNoise,
      },
      vertexShader:
        'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }',
      // The grey day (5.12.9 item 3): an even overcast from the horizon's grey to the top's, at the level the old sky
      // averaged (the sky photograph of 15 Sep is owed art); the dusk's glow and the town's at night stay.
      // The bright spell (C5b, his pick of 14 Dec 13:39: F01's sky is the look's source; B-127): the rain going off
      // on the far side as a dark bank, broken cloud above drawn from the shared noise, clear low toward the sun, the
      // sun's glow and its disc; F01's own shader, its noise read from the game's texture. uCloud 0 leaves the
      // clear sky alone.
      // LOOK-1 (F01 70-render.js GLSL_SKY, the grey day): the overcast is a whole deck drawn from the same cloud
      // field, bright overhead and where the key sits behind it, darker in its bellies, lighter where it is thin,
      // with rain hanging low; laid over the game's own two tones at their own level (uDeck is how deep its
      // modelling goes). uFlip turns the sky over for the street's mirror.
      fragmentShader: SKY_F,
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
  wm.userData.kind = 'water';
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
// C5b (B-164): the gulls' rounds and the rain's streaks are placed from seeds in data (look.gull_seed,
// look.rain_streak_seed), the same on every load, and moved by the picture's time alone: the same steps on the
// stepped clock draw the same picture (STAGE-1-PROMPT 4: the same record twice).
let gullChance = null;
function mkGull() {
  if (!gullChance) gullChance = rng(lookNum('look.gull_seed'));
  const R = gullChance;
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
    cx: 20 + R() * 80 - 40,
    cz: 58 + R() * 30,
    rad: 8 + R() * 22,
    h: 10 + R() * 16,
    sp: 0.25 + R() * 0.3,
    ph0: R() * 6.3,
    ph: 0,
    dir: R() < 0.5 ? 1 : -1,
  };
}
// C5b (LOOK-F01-POST; 5.12.4 for the method, which C6 proves; B-165): the rain's streaks as F01 and the part draw
// them. Instanced quads in a box that wraps round the eye, falling and leaning with the wind, never thinner than a
// pixel (a far drop keeps its width and fades by the share it was widened, so it cannot flicker), fading in near
// the eye and out at the box's edge, additive, no depth write. The share drawn follows the rain's level. Every
// number is data/look.json look.rain_streaks; the places come from look.rain_streak_seed (B-164). The light on a
// streak is the game's own first rule (the day's grey, the lamps' sodium by the lamp map); the part's is C6's.
function mkRain(n) {
  if (rain) {
    scene.remove(rain);
    rain.geometry.dispose();
  }
  const g = new THREE.InstancedBufferGeometry(),
    spots = new Float32Array(n * 4),
    R = rng(lookNum('look.rain_streak_seed'));
  for (let i = 0; i < spots.length; i++) spots[i] = R();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute('aS', new THREE.InstancedBufferAttribute(spots, 4));
  g.instanceCount = n;
  const m = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uCam: { value: new THREE.Vector3() },
      uOld: U.uOld,
      uAmt: { value: 0.5 },
      uTime: U.uTime,
      uPix: { value: 0.001 },
      uBox: { value: new THREE.Vector3(RAIN[0], RAIN[1], RAIN[2]) },
      uVel: { value: new THREE.Vector3(RAIN[3], RAIN[4], RAIN[5]) },
      uDrop: { value: new THREE.Vector4(RAIN[6], RAIN[7], RAIN[8], RAIN[9]) },
      uFade: { value: new THREE.Vector4(RAIN[10], RAIN[11], RAIN[12], RAIN[13]) },
      uLampMap: U.uLampMap,
      uLampOrg: U.uLampOrg,
      uLampInv: U.uLampInv,
      uLampOn: U.uLampOn,
      uSodium: U.uSodium,
      uDay: { value: 1 },
      uSheltLo: U.uSheltLo,
      uSheltHi: U.uSheltHi,
    },
    // uDrop: a drop's least and most speed as shares, its length in seconds of travel, its least width (m).
    // uFade: fade in from and to (m from the eye), fade out from this share of the box's half, the pixel's share
    // of the least width. p is in the prototype's frame, as the lamp map is; uOld brings it to the drawn world.
    vertexShader: `attribute vec4 aS; uniform vec3 uOld; uniform vec3 uCam; uniform vec3 uBox; uniform vec3 uVel; uniform vec4 uDrop; uniform vec4 uFade; uniform float uTime; uniform float uAmt; uniform float uPix;
      uniform sampler2D uLampMap; uniform vec2 uLampOrg; uniform vec2 uLampInv; uniform vec4 uLampOn; uniform vec3 uSheltLo[8]; uniform vec3 uSheltHi[8]; varying float vA; varying float vL; varying vec2 vQ;
      void main(){ vec3 vel = uVel * mix(uDrop.x, uDrop.y, aS.w); vec3 p = aS.xyz * uBox + vel * uTime;
        p = mod(p - uCam + uBox * 0.5, uBox) - uBox * 0.5 + uCam;
        vec3 dir = normalize(vel); float len = uDrop.z * length(vel);
        vec3 toCam = uCam - p; float dist = max(length(toCam), 1e-4); toCam /= dist; vec3 side = normalize(cross(dir, toCam));
        float w = max(uDrop.w, dist * uPix * uFade.w), on = step(fract(aS.w * 3.77), uAmt);   // a drop not drawn is a point: it costs no pixel
        vec3 wp = p + (dir * (position.y * len) + side * (position.x * w)) * on;   // the quad faces the eye: side, then the fall
        vec3 e = abs(p - uCam) / (uBox * 0.5);
        vA = (uDrop.w / w) * smoothstep(uFade.x, uFade.y, dist) * (1.0 - smoothstep(uFade.z, 1.0, max(e.x, max(e.y, e.z)))) * on;
        // LOOK-1 (5.12.4: no drops under cover): a drop under one of the sheltered boxes nearest the eye is not drawn
        { vec3 q = p + uOld; for (int i = 0; i < 8; i++) { if (q.x > uSheltLo[i].x && q.x < uSheltHi[i].x && q.z > uSheltLo[i].z && q.z < uSheltHi[i].z && q.y < uSheltHi[i].y) vA = 0.0; } }
        vL = texture2D(uLampMap, (wp.xz - uLampOrg) * uLampInv).r * uLampOn.x * (1.0 - smoothstep(3.0, 9.0, wp.y));
        vQ = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(wp + uOld, 1.0); }`,
    fragmentShader: `uniform vec3 uSodium; uniform float uDay; varying float vA; varying float vL; varying vec2 vQ;
      void main(){ vec3 c = vec3(0.55,0.6,0.66) * (0.05 + 0.2 * uDay) + uSodium * vL * 0.9;
        float e = 1.0 - abs(vQ.x) * 2.0, t = smoothstep(0.0, 0.25, vQ.y) * smoothstep(1.0, 0.6, vQ.y);
        gl_FragColor = vec4(c * vA * e * t, 1.0); }`,
  });
  rain = new THREE.Mesh(g, m);
  rain.frustumCulled = false;
  rain.layers.set(1);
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
    lookMeasured(this.cells, EYE_NOW.setFromMatrixPosition(drawnCam.matrixWorld), camera.position);
  }
  dispose() {
    this.rt.dispose();
    this.quad.dispose();
  }
}
// C5b (B-168): on the stepped clock the picture is held at the setting's full scale. The rule below trades
// resolution for the frame rate, and the stepped clock has no frame rate to hold: it draws a few pictures a second
// whatever each costs (main.js loop). Fed the drawn frame's cost there, the rule only made the picture's sharpness a
// reading of the machine's speed (half scale on a slow one), so one build gave two pictures on two machines. The real
// clock keeps the rule as it was.
export function holdScale(on) {
  fx.held = !!on;
  if (fx.held && composer && fx.scale !== fx.maxScale) {
    fx.scale = fx.maxScale;
    resize(false);
  }
}
export function setQuality(q) {
  const Q = QUAL[q] || QUAL.high;
  fx.Q = Q;
  fx.maxScale = Math.min(window.devicePixelRatio || 1, Q.cap);
  fx.scale = fx.held ? fx.maxScale : Math.min(fx.scale, fx.maxScale);
  mkRain(Q.rain);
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
    if (blurOn || fx.Q.contact) composer.addPass(new DepthNote(held));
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
    // LOOK-1 (5.12.6, 5.12.8): the light in the air, after the contact shadow and ahead of the blur and bloom
    // (airlight.js); with the contact shadow it is off on the low preset, which draws no depth picture
    airPass = fx.Q.contact ? new AirLight(drawnCam, held, AIR_LIGHT) : null;
    if (airPass) composer.addPass(airPass);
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
          // LOOK-1: the wet ground reads the mirror wider by its roughness, from the picture's own smaller copies
          { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter },
        )
      : null;
    U.tRefl.value = reflRT ? reflRT.texture : null;
  }
  composer.setPixelRatio(1);
  composer.setSize(pw, ph);
  finish.uniforms.uRes.value.set(pw, ph);
  U.uReflPx.value.set(1 / pw, 1 / ph); // C5b: the wet ground reads the street's mirror at its own pixel (grime.js)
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
// C5b (LOOK-F01-GROUND; F01 70-render.js renderMirror for the method): the street's own mirror for the wet ground.
// The whole scene is turned over about the mirror's level by its own matrix, so its lights turn over with it, and
// drawn once more through a copy of the camera that hangs outside the scene, into a smaller picture that is empty
// where the sky shows (the wet ground keeps the sky's own tones there: grime.js WET_LIGHT_F). A point of the level
// ground lies at the same place in both pictures, so the ground reads the mirror at its own pixel. Turning the
// scene, and not the lens, also holds under a test's fixed view, which hands the renderer its own lens for every
// drawing. Left out of the mirror: the sky; the ground itself and the water (the ground is two-sided and would lie
// over its own mirror); whatever stood under the level (core.js uMirrorCut, grime.js); and, as before, the layer
// of rain, blob shadows and markers, which this lens does not see. Numbers: data/look.json look.wet_mirror.
const MIRROR = lookNum('look.wet_mirror');
const mirrorHid = [],
  clearWas = new THREE.Color();
let mirrorRoot = null;
function renderReflection() {
  // LOOK-1: a dry street mirrors nothing, so its mirror is not drawn
  if (!reflRT || fx.inside || (U.uWet.value < 0.02 && U.uPuddle.value < 0.01)) {
    U.uReflOn.value = 0;
    return;
  }
  const level = MIRROR[0];
  camera.updateWorldMatrix(true, false);
  reflCam.fov = camera.fov;
  reflCam.aspect = camera.aspect;
  reflCam.near = camera.near;
  reflCam.updateProjectionMatrix();
  camera.matrixWorld.decompose(reflCam.position, reflCam.quaternion, reflCam.scale);
  reflCam.updateMatrixWorld();
  // SC6 slice 7: the wet ground reads the mirror by its own point set on the plane (F01's method), so ground above
  // the plane (the hill's flags and road) reflects too
  U.uReflVP.value.multiplyMatrices(reflCam.projectionMatrix, reflCam.matrixWorldInverse);
  // the old town's ground reads the same picture by the place of its own point on the level
  U.uReflMat.value
    .copy(bias)
    .multiply(reflCam.projectionMatrix)
    .multiply(mat4.copy(reflCam.matrixWorld).invert());
  mirrorHid.length = 0;
  const hide = (o) => {
    if (o.visible) {
      o.visible = false;
      mirrorHid.push(o);
    }
  };
  if (!mirrorRoot || mirrorRoot.parent !== scene) mirrorRoot = scene.children.find((o) => o.name === 'map town') || null;
  if (mirrorRoot)
    mirrorRoot.traverseVisible((o) => {
      if (o.userData.noMirror) return hide(o); // LOOK-1: the props and the rooms behind glass are left out (maptown.js)
      const m = o.isMesh ? (Array.isArray(o.material) ? o.material[0] : o.material) : null;
      if (m && m.userData && (m.userData.ground || m.userData.kind === 'water')) hide(o);
    });
  // LOOK-1 (5.12.3: nothing under the ground in a reflection): a patched surface leaves out whatever of it stood
  // under the level, pixel by pixel (grime.js); anything else that lies wholly under the level, whatever its
  // material, is left out whole
  for (const top of scene.children) {
    if (top === mirrorRoot || !top.visible) continue;
    top.traverseVisible((o) => {
      if (!o.isMesh || !o.geometry || (o.material && o.material.userData && o.material.userData.uniforms)) return;
      if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
      const bs = o.geometry.boundingSphere,
        e = o.matrixWorld.elements;
      if (!bs) return;
      const cy = e[1] * bs.center.x + e[5] * bs.center.y + e[9] * bs.center.z + e[13],
        sc = Math.sqrt(Math.max(e[0] * e[0] + e[1] * e[1] + e[2] * e[2], e[4] * e[4] + e[5] * e[5] + e[6] * e[6], e[8] * e[8] + e[9] * e[9] + e[10] * e[10]));
      // LOOK-1b: a wide flat thing just under the level has a bounding sphere that reaches over it, and was drawn
      // into the mirror (C6-O5's probe: faint in LOOK-1's puddles, plain once the rain's film gave the mirror back
      // whole). So the test is the highest corner of its box; an instanced mesh, whose own box says nothing of
      // where its copies stand, keeps the sphere
      let top = cy + bs.radius * sc;
      if (!o.isInstancedMesh) {
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        const bb = o.geometry.boundingBox;
        if (bb) top = e[13] + Math.max(e[1] * bb.min.x, e[1] * bb.max.x) + Math.max(e[5] * bb.min.y, e[5] * bb.max.y) + Math.max(e[9] * bb.min.z, e[9] * bb.max.z);
      }
      if (top < level - MIRROR[1]) hide(o);
    });
  }
  // the wet ground samples this target, so it must not be bound while the target is being drawn (no feedback loop)
  const keep = U.tRefl.value;
  U.tRefl.value = blankTex || (blankTex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1));
  blankTex.needsUpdate = !blankTex.version;
  U.uReflOn.value = 0;
  // LOOK-1: what stood under the level is left out (the turned-over scene shows it above the level), and a height
  // is read the right way up again by twice the level
  U.uMirrorCut.value.set(1, level + MIRROR[1], 2 * level);
  // the sky is in the mirror, turned over with the street (its own drawing ignores the scene's turn)
  sky.material.uniforms.uFlip.value = -1;
  // the key's shadows are not drawn again for the mirror: its picture is read wide and dark, and a second shadow
  // pass a frame is not worth what it would show
  const deep = sun.shadow.intensity;
  sun.shadow.intensity = 0;
  renderer.shadowMap.autoUpdate = false;
  scene.position.y = 2 * level - OLD.y;
  scene.scale.y = -1;
  fx.reflPass = true;
  const old = renderer.getRenderTarget(),
    alphaWas = renderer.getClearAlpha();
  renderer.getClearColor(clearWas);
  renderer.setRenderTarget(reflRT);
  renderer.setClearColor(0x000000, 0);
  renderer.clear();
  renderer.render(scene, reflCam);
  renderer.setRenderTarget(old);
  renderer.setClearColor(clearWas, alphaWas);
  scene.position.y = OLD.y;
  scene.scale.y = 1;
  scene.updateMatrixWorld(true);
  sun.shadow.intensity = deep;
  renderer.shadowMap.autoUpdate = true;
  sky.material.uniforms.uFlip.value = 1;
  U.uMirrorCut.value.x = 0;
  for (const o of mirrorHid) o.visible = true;
  U.tRefl.value = keep;
  U.uReflOn.value = 1;
  fx.reflPass = false;
}
// LOOK-1 (5.12.1, 5.3.3): the street's wet state as the picture draws it: the game's one wetness; the standing water
// it implies (the game keeps no puddle level of its own yet: look.puddle_from_wet; a test's switch may set one); and
// how far the crowns have dried once the rain is off. wetLook holds the test's switches (LEDGER.wet): never saved.
export const wetLook = { puddles: null, view: null, coat: 0, coatT: null };
export function wetState() {
  const w = G.weather,
    wet = clamp(w.wet, 0, 1);
  const puddles = wetLook.puddles != null ? wetLook.puddles : Math.pow(clamp((wet - PUDDLE_FROM[0]) / (PUDDLE_FROM[1] - PUDDLE_FROM[0]), 0, 1), PUDDLE_FROM[2]);
  const dry = (1 - clamp(w.rain / 0.1, 0, 1)) * clamp((1 - wet) / (1 - PUDDLE_FROM[0]), 0, 1);
  return { wetness: wet, puddles, dry };
}
const tmp3 = new THREE.Vector3();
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
  const wetNow = wetState();
  U.uWet.value = wetNow.wetness;
  U.uPuddle.value = ins ? 0 : wetNow.puddles;
  U.uDry.value = wetNow.dry;
  U.uRain.value = w.rain;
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
  // C5b: the air by the data (look.js airNow): its colour the data's by the sun's elevation, by day drawn toward the
  // horizon's own tone so far things sink into the sky they stand against; its density and its ceiling in the
  // fog's two numbers (see initRenderer)
  const spell = ins ? null : spellNow(),
    air = airNow();
  scene.fog.color.setRGB(air.rgb[0], air.rgb[1], air.rgb[2]).lerp(hor, 0.5).lerp(tmp.set(0x1c1510), n * 0.5);
  if (spell) scene.fog.color.lerp(tmp.setRGB(SPELL_SKY[0], SPELL_SKY[1], SPELL_SKY[2]), 0.5);
  scene.fog.near = ins ? 0 : air.density;
  scene.fog.far = air.ceiling;
  const su = sky.material.uniforms;
  su.uBright.value = spell ? 1 : 0;
  fx.waterMat.uniforms.cSky.value.copy(hor).multiplyScalar(0.8);
  // C5b: what the map town's harbour mirrors (maptown.js): the horizon's own grey, or the spell's two sides of the sky
  U.uWaterSky.value.set(hor.r, hor.g, hor.b).multiplyScalar(MIRROR_HOR);
  U.uWaterSun.value.copy(U.uWaterSky.value);
  U.uGlareCap.value = GLARE_CAP;
  U.uWaterShare.value = WATER_SHARE;
  U.uSunGlint.value.set(0, 0, 0);
  U.uCloudShade.value.y = 0;
  if (spell) {
    U.uWaterSky.value.set(SPELL_WATER[0], SPELL_WATER[1], SPELL_WATER[2]).multiplyScalar(SPELL_SKY_GAIN * (1 - SPELL_BANK[3] * (1 - SPELL_BANK[0])));
    U.uWaterSun.value.set(SPELL_WATER[3], SPELL_WATER[4], SPELL_WATER[5]).multiplyScalar(SPELL_SKY_GAIN);
    const b = spell.bearing * RAD,
      e = spell.elevation * RAD;
    U.uSunFlat.value.set(Math.sin(b), -Math.cos(b));
    U.uSunDirW.value.set(Math.sin(b) * Math.cos(e), Math.sin(e), -Math.cos(b) * Math.cos(e));
    U.uSunGlint.value.set(SPELL_SUN[0], SPELL_SUN[1], SPELL_SUN[2]).multiplyScalar(2.9 * spell.keyMult * WET_SUN_GAIN);
    // the cloud's shade over the street (core.js CLOUD_PARS): it drifts away from the sun, after the rain, by the
    // game's own clock, so the same minute of the same day lays the same shade
    const drift = CLOUD_SHADE[4] * G.t;
    U.uCloudShade.value.set(CLOUD_SHADE[0], CLOUD_SHADE[1], CLOUD_SHADE[5] + Math.sin(b) * drift, -CLOUD_SHADE[6] - Math.cos(b) * drift);
    U.uCloudK.value.set(CLOUD_SHADE[2], CLOUD_SHADE[3]);
  }
  sun.color
    .copy(C.sunD)
    .lerp(C.sunN, n)
    .lerp(C.sunK, dusk * 0.7);
  sun.intensity = 0.3 * LOOK.roomLight; // indoors; out of doors the key is set below
  // LOOK-1 (5.12.6; light-weather.json elevation_keys.fixed_key_light): the key always stands somewhere and always
  // casts. In a bright spell it is the real sun of the minute the spell opened, held: the overcast key's times the
  // data's multiple, in the spell's own colour, its shadows tight. On the grey day and by night it is the data's
  // fixed soft key (bearing and elevation of look.grey_key), a share of the old key with the sky light raised to
  // keep the day's level, its shadows faint and wide so they never read as sunshine. Its one shadow box is fitted
  // to the view as it was last drawn (a test's fixed view swaps the camera inside the draw call, so the game's own
  // camera is not it: B-122).
  const el = (spell ? spell.elevation : GREY_KEY[1]) * RAD,
    az = (spell ? spell.bearing : GREY_KEY[0]) * RAD;
  sunDir.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
  su.uSunDir.value.copy(sunDir);
  su.uKeyDir.value.copy(sunDir);
  if (spell) {
    sun.color.setRGB(SPELL_SUN[0], SPELL_SUN[1], SPELL_SUN[2]);
    sun.intensity = 2.9 * spell.keyMult;
  } else if (!ins) sun.intensity = lerp(2.9 * GREY_KEY[2], 0.22, n) * (1 - 0.25 * w.rain);
  U.uSpecK.value = spell ? 1 : 0; // the grey key has no highlight of its own (F01 LOOKS.grey)
  eyeAt.setFromMatrixPosition(drawnCam.matrixWorld);
  eyeFwd.set(-drawnCam.matrixWorld.elements[8], 0, -drawnCam.matrixWorld.elements[10]);
  if (!fx.drawn) {
    eyeAt.setFromMatrixPosition(camera.matrixWorld);
    eyeFwd.set(-camera.matrixWorld.elements[8], 0, -camera.matrixWorld.elements[10]);
  }
  if (eyeFwd.lengthSq() < 1e-6) eyeFwd.set(0, 0, -1);
  eyeFwd.normalize();
  {
    const half = SHADOW_BOX[0],
      // the box is laid on whole texels of its own picture, so the shadows' edges do not crawl as the eye moves
      px = SHADOW_PX[G.settings.quality === 'low' ? 0 : G.settings.quality === 'medium' ? 1 : 2],
      cx = eyeAt.x + eyeFwd.x * (half - SHADOW_BOX[1]),
      cz = eyeAt.z + eyeFwd.z * (half - SHADOW_BOX[1]);
    sun.target.position.set(cx - OLD.x, -OLD.y, cz - OLD.z);
    sun.position.set(cx + sunDir.x * SHADOW_BOX[2] - OLD.x, sunDir.y * SHADOW_BOX[2] - OLD.y, cz + sunDir.z * SHADOW_BOX[2] - OLD.z);
    const sc = sun.shadow.camera;
    if (sc.right !== half || sun.shadow.mapSize.x !== px) {
      sc.left = sc.bottom = -half;
      sc.right = sc.top = half;
      sc.updateProjectionMatrix();
      sun.shadow.mapSize.set(px, px);
      if (sun.shadow.map) {
        sun.shadow.map.dispose();
        sun.shadow.map = null;
      }
    }
    // the light's own radius says where between tight and wide its shadow's edge stands (grime.js softShadows)
    sun.shadow.radius = spell ? 0 : 1;
    sun.shadow.intensity = ins ? 0 : spell ? 1 : GREY_KEY[4];
  }
  sun.target.updateMatrixWorld();
  // LOOK-1: by night the sky light is the town's own glow on the low cloud (look.night_sky_light), enough to tell
  // shapes apart between the lamps' pools; the first pass at the old night level left whatever stood outside a pool
  // black, on surfaces that no longer take the old flat tones
  hemi.color.copy(C.hsD).lerp(tmp.setRGB(NIGHT_SKY[0], NIGHT_SKY[1], NIGHT_SKY[2]), n);
  hemi.groundColor.copy(C.hgD).lerp(C.hgN, n);
  hemi.intensity = ins ? 2.3 * LOOK.roomLight : lerp(3.1 * (spell ? 1 : GREY_KEY[3]), NIGHT_SKY[3], n);
  if (spell) {
    hemi.color.setRGB(SPELL_SKY[0], SPELL_SKY[1], SPELL_SKY[2]);
    hemi.intensity *= SPELL_SKY_SHARE;
  }
  if (ins) {
    hemi.color.set(0xd8cdb8);
    hemi.groundColor.set(0x4a4038);
  }
  // LOOK-1 (5.12.8, 5.4.2): the town's lamps by night, read by every surface from the one map of their pools
  // (maptown.js): the sodium lanterns as they strike, the lit shop fronts' spill; the lanterns' own bowls, the lit
  // windows and the rooms behind glass carry their light themselves
  U.uTownLampOn.value.set(s.on, s.on, 0, 0);
  U.uSodiumNow.value.set(U.uSodium.value.r, U.uSodium.value.g, U.uSodium.value.b).multiplyScalar(NIGHT_LAMPS[0]);
  U.uShopCol.value.set(1, 0.86, 0.66).multiplyScalar(NIGHT_LAMPS[1]);
  if (mapTown.mats) {
    const MMn = mapTown.mats;
    MMn.lamplens.color.setRGB(0.25 + U.uSodium.value.r * NIGHT_LAMPS[2] * s.on, 0.22 + U.uSodium.value.g * NIGHT_LAMPS[2] * s.on, 0.16 + U.uSodium.value.b * NIGHT_LAMPS[2] * s.on);
    MMn.glasslit.emissiveIntensity = s.on * NIGHT_LAMPS[3];
    roomGlow(lerp(ROOM_GLOW[0], ROOM_GLOW[2], s.on), lerp(ROOM_GLOW[1], ROOM_GLOW[3], s.on));
    if (mapTown.glassEnv) mapTown.glassEnv.mat.envMapIntensity = mapTown.glassEnv.full * (1 - 0.92 * n);
    // the chimneys' smoke takes the sky light's tone: pale in a spell's sun, slate on the grey day, dark by night
    if (mapTown.smokeTone) {
      // (grey by night: the night's sky light is cool, and blue smoke is not coal smoke)
      const st = mapTown.smokeTone.set(hemi.color.r, hemi.color.g, hemi.color.b),
        grey = 0.2126 * st.x + 0.7152 * st.y + 0.0722 * st.z;
      st.lerp(tmp3.set(grey, grey, grey), n).multiplyScalar((spell ? SMOKE_TONE[1] : SMOKE_TONE[0]) * (hemi.intensity / 3.1) * (1 - 0.6 * n));
    }
    // 5.12.1 dry under cover: the eight sheltered boxes nearest the eye go to the patch (map frame to the world's)
    const SH = mapTown.sheltered;
    if (SH.length) {
      if (!SH.sorted) {
        for (const b of SH) b.c = [(b.min[0] + b.max[0]) / 2, (b.min[2] + b.max[2]) / 2, -(b.min[1] + b.max[1]) / 2];
        SH.sorted = SH.slice();
      }
      const e = eyeAt;
      SH.sorted.sort((p, q) => (p.c[0] - e.x) ** 2 + (p.c[2] - e.z) ** 2 - ((q.c[0] - e.x) ** 2 + (q.c[2] - e.z) ** 2));
      for (let i = 0; i < 8; i++) {
        const b = SH.sorted[i];
        if (b) {
          U.uSheltLo.value[i].set(b.min[0], b.min[2], -b.max[1]);
          U.uSheltHi.value[i].set(b.max[0], b.max[2], -b.min[1]);
        } else {
          U.uSheltLo.value[i].set(1e6, 1e6, 1e6);
          U.uSheltHi.value[i].set(1e6, 1e6, 1e6);
        }
      }
    }
  }
  // the lanterns nearest the eye, for the wet ground's sheen (grime.js GLINTS) and the light in the air
  if (!ins && s.on > 0.02 && mapTown.lamps.length) {
    const LS = mapTown.lamps,
      hgt = LAMP_MAP[1];
    if (!LS.sorted) LS.sorted = LS.slice();
    LS.sorted.sort((p, q) => (p.x - eyeAt.x) ** 2 + (-p.y - eyeAt.z) ** 2 - ((q.x - eyeAt.x) ** 2 + (-q.y - eyeAt.z) ** 2));
    for (let i = 0; i < 6; i++) {
      const lp = LS.sorted[i];
      if (lp) U.uGlintP.value[i].set(lp.x, lp.z, -lp.y, 1);
      else U.uGlintP.value[i].set(0, -1e4, 0, 0);
    }
    U.uGlintCol.value.set(U.uSodium.value.r, U.uSodium.value.g, U.uSodium.value.b).multiplyScalar(NIGHT_LAMPS[0] * hgt * hgt * NIGHT_LAMPS[4]);
    U.uGlintCone.value.set(Math.cos(LAMP_MAP[2] * RAD), Math.cos(Math.min(89, LAMP_MAP[3] + 30) * RAD));
  }
  // the light in the air (airlight.js): the spell's shafts, the cones under the eight lanterns nearest the eye
  if (airPass) {
    const au = airPass.u,
      lampsOn = !ins && s.on > 0.02 && mapTown.lamps.length > 0;
    airPass.on = !ins && (!!spell || lampsOn);
    au.uAir.value.x = AIR_LIGHT[0] * (1 + AIR_LIGHT[7] * w.mist + AIR_LIGHT[8] * w.rain);
    au.uAir.value.z = spell && sun.shadow.map ? AIR_LIGHT[2] : 0;
    au.uAir.value.w = lampsOn ? AIR_LIGHT[3] * s.on : 0;
    if (spell && sun.shadow.map) {
      au.tShadow.value = sun.shadow.map.depthTexture;
      au.uShadowM.value.copy(sun.shadow.matrix);
      au.uSunDir.value.copy(sunDir);
      au.uSunCol.value.set(sun.color.r, sun.color.g, sun.color.b).multiplyScalar(sun.intensity);
    }
    if (lampsOn) {
      const LS = mapTown.lamps;
      for (let i = 0; i < AIR_LAMPS; i++) {
        const lp = LS.sorted[i];
        if (lp) au.uLamp.value[i].set(lp.x, lp.z, -lp.y, 1);
        else au.uLamp.value[i].set(0, -1e4, 0, 0);
      }
      // a lantern's strength is what lays the pool's light on the ground right under it (look.night_lamps)
      const hgt = LAMP_MAP[1];
      au.uLampCol.value.set(U.uSodium.value.r, U.uSodium.value.g, U.uSodium.value.b).multiplyScalar(NIGHT_LAMPS[0] * hgt * hgt);
      au.uCone.value.set(Math.cos(LAMP_MAP[2] * RAD), Math.cos((LAMP_MAP[3] + 6) * RAD));
    }
  }
  // LOOK-1 (5.12.1): the sky as what surfaces mirror (grime.js SKY_GLSL): the frame's own sky tones as a smooth
  // dome. On the grey day and by night the horizon's and the top's own tones; in a spell the two sides of the sky
  // (look.spell_water_rgb: the departing rain's slate away from the sun, the low sun's side toward it) under the
  // spell's blue. Under the horizon lies the ground's own light.
  if (spell) {
    U.uSkyA.value.set(SPELL_WATER[0], SPELL_WATER[1], SPELL_WATER[2]).multiplyScalar(SPELL_SKY_GAIN * (1 - SPELL_BANK[3] * (1 - SPELL_BANK[0])));
    U.uSkyB.value.set(SPELL_WATER[3], SPELL_WATER[4], SPELL_WATER[5]).multiplyScalar(SPELL_SKY_GAIN);
    U.uSkyT.value.set(SPELL_SKY[0], SPELL_SKY[1], SPELL_SKY[2]).multiplyScalar(SPELL_SKY_GAIN * SKY_ENV[2]);
  } else {
    U.uSkyA.value.set(hor.r, hor.g, hor.b).multiplyScalar(MIRROR_HOR);
    U.uSkyB.value.copy(U.uSkyA.value);
    U.uSkyT.value.set(top.r, top.g, top.b).multiplyScalar(MIRROR_HOR);
  }
  U.uSkyG.value.set(hemi.groundColor.r, hemi.groundColor.g, hemi.groundColor.b).multiplyScalar((hemi.intensity / Math.PI) * SKY_ENV[1]);
  U.uSkyDir.value.set(sunDir.x, sunDir.z).normalize();
  surfaceEnv(ins ? 0 : SKY_ENV[0]);
  // LOOK-1b (the grey day): the picture's sky is drawn darker than the light it gives the street (the sky light
  // stands at look.grey_key's gain over it), so wet ground that mirrored the picture's sky read matte and dead. While
  // rain falls by day, what the ground mirrors stands at look.rain_film's multiple of its picture, toward the level
  // the sky lights the street by (grime.js GROUND_REFL eases it off where the eye looks along the ground). In a
  // bright spell the same multiple lifts the wet ground's mirror by day (C6 follow-up: the deck and setts gave back
  // little sky and the shaded wet road sat dark against the grey day, C6-O3); not by night.
  U.uSkyMir.value = ins ? 1 : spell ? 1 : 1 + (RAIN_FILM[7] - 1) * clamp(w.rain / RAIN_FILM[1], 0, 1) * (1 - n);
  fill.intensity = ins ? 0 : n * 5;
  fill.position.copy(camera.position);
  fill.position.y += 1.5;
  stepExtras(dt, t, n, w, h, hor, scene.fog.color, camera, ins);
  sky.position.copy(camera.position);
  sky.visible = !ins;
  water.visible = !ins;
  // rain
  rain.visible = !ins && w.rain > 0.03;
  // C5b: the rain falls round the camera the picture was last drawn through (a test's fixed view is not the game's
  // own camera: B-122), in the prototype's frame the rain's shader works in
  rain.material.uniforms.uCam.value.setFromMatrixPosition(drawnCam.matrixWorld).sub(OLD);
  if (!fx.drawn) rain.material.uniforms.uCam.value.copy(camera.position);
  rain.material.uniforms.uAmt.value = Math.min(1, w.rain / RAIN[14]); // the share of the drops drawn (5.12.4)
  rain.material.uniforms.uPix.value = (2 * Math.tan(((fx.drawn ? drawnCam.fov : camera.fov) * Math.PI) / 360)) / Math.max(1, renderer.domElement.height);
  rain.material.uniforms.uDay.value = 1 - n * 0.85;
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
    g.ph = g.ph0 + t * g.sp * g.dir;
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
  gu.uContrast.value = g.contrast * L.weather.contrast_mult * (L.spell && !L.indoor ? lookNum('look.spell_contrast_gain') : 1);
  gu.uSat.value = g.saturation * L.weather.saturation_mult * (L.spell ? lookNum('look.spell_saturation') : 1);
  // AX-11's light cue: corner darkness = the state's base + the light term x (1 - the light at Frank), clamped
  gu.uCorner.value = clamp(L.vignette + LOOK.vignetteLight * (1 - fx.light), 0, LOOK.vignetteClamp);
  gu.uLight.value = fx.light;
  fu.uGrain.value = L.grainAmount;
  fu.uSeed.value = L.grainFrame;
  fu.uFade.value = fx.fade;
  gu.uFilter.value.set(...colourFilter());
  if (L.view === 'kinds') {
    drawKinds();
    return;
  }
  if (wetLook.view) {
    drawWetView();
    return;
  }
  renderReflection();
  composer.render(dt);
  U.uReflOn.value = 0; // the mirror is this picture's alone: no other drawing of the scene reads it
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
    if (G.settings.autoRes && !fx.held && cool <= 0) {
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
// C5b, the kinds view (look({ view: 'kinds' }); test/oracles/C5b/README.md): every pixel flat in its surface's key
// colour, straight to the screen with the post chain bypassed: no light, no air, no grain, no blending. A surface's
// kind is its mesh's or its material's (userData.kind: the map town names brick, render, paving, setts, asphalt, deck
// and water); anything under a car's marked root is a car; the sky is the sky; the rest is other. Layers that only
// blend over what is behind them (glass, glows, blob shadows, rain) and lines and points are left out.
function drawKinds() {
  const swapped = [],
    hidden = [];
  const matOf = (k) => {
    if (!kindMats[k]) {
      const c = KIND_RGB[k];
      kindMats[k] = new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(c[0] / 255, c[1] / 255, c[2] / 255, THREE.SRGBColorSpace), fog: false, toneMapped: false, side: k === 'sky' ? THREE.BackSide : THREE.DoubleSide, depthWrite: k !== 'sky' });
    }
    return kindMats[k];
  };
  const walk = (o, car) => {
    if (!o.visible) return;
    car = car || (o.userData && o.userData.ledgerCar != null);
    if (o.isLine || o.isPoints || o.isSprite) {
      o.visible = false;
      hidden.push(o);
      return;
    }
    if (o.isMesh) {
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      const kind = car ? 'car' : o === sky ? 'sky' : o.userData.kind || (m && m.userData && m.userData.kind) || null;
      if (!kind && m && (m.transparent || m.blending !== THREE.NormalBlending)) {
        o.visible = false;
        hidden.push(o);
      } else {
        swapped.push([o, o.material]);
        o.material = matOf(kind || 'other');
      }
    }
    for (const k of o.children) walk(k, car);
  };
  walk(scene, false);
  const air = scene.fog;
  scene.fog = null;
  renderer.setRenderTarget(null);
  renderer.render(scene, camera);
  scene.fog = air;
  for (const [o, m] of swapped) o.material = m;
  for (const o of hidden) o.visible = true;
}
// LOOK-1 (C6: LEDGER.wet({ view })): the wetness the patch applies at each pixel as an untoned grey, or white where
// the key reaches a surface directly and black where it does not; straight to the screen, the post chain bypassed.
// Only what carries the patch is drawn (grime.js VIEW_F writes the pixel after the colour has been made ready).
function drawWetView() {
  const hidden = [];
  scene.traverseVisible((o) => {
    if (!(o.isMesh || o.isLine || o.isPoints || o.isSprite)) return;
    const m = Array.isArray(o.material) ? o.material[0] : o.material;
    // (the rain's own streaks stay in the wetness view: 5.12.4's drops are part of what is read under cover)
    if (!(o.isMesh && m && m.userData && m.userData.uniforms && !m.transparent) && !(o === rain && wetLook.view === 'wetness')) hidden.push(o);
  });
  for (const o of hidden) o.visible = false;
  const airWas = scene.fog,
    alphaWas = renderer.getClearAlpha();
  renderer.getClearColor(clearWas);
  scene.fog = null;
  U.uView.value = wetLook.view === 'sunlit' ? 2 : 1;
  U.uReflOn.value = 0;
  renderer.setRenderTarget(null);
  renderer.setClearColor(0x000000, 1);
  renderer.clear();
  renderer.render(scene, camera);
  renderer.setClearColor(clearWas, alphaWas);
  U.uView.value = 0;
  scene.fog = airWas;
  for (const o of hidden) o.visible = true;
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
