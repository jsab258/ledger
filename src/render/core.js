// Renderer plumbing: shared uniforms, the lamp-light patch every material gets, wet-ground reflections,
// procedural textures drawn in code, and a geometry batcher.
import { worldFont } from './faces.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { BOUNDS } from '../map.js';
import { field, GW, GH, FERRY, bake } from '../light.js';
import { num } from '../game/data.js';

export { THREE };
// A4a (4.2.1, D19): the prototype's town is kept this far from the map's, which stands in map.json's own frame, until
// Frank's walk moves onto the map (B-069). Its lamp map, water and rain read places in its own frame (world less this).
export const OLD = new THREE.Vector3(0, 0, num('kit.old_town.offset_z_m'));
export const U = {
  uOld: { value: OLD },
  uLampMap: { value: null },
  uLampOrg: { value: new THREE.Vector2(BOUNDS.x0, BOUNDS.z0) },
  uLampInv: { value: new THREE.Vector2(1 / (GW * 0.75), 1 / (GH * 0.75)) },
  uLampOn: { value: new THREE.Vector4(0, 0, 0, 0) },
  uFerry: { value: new THREE.Vector4(FERRY.x, FERRY.z, FERRY.r, 0) },
  uSodium: { value: new THREE.Color(1.0, 0.46, 0.1) },
  uWhite: { value: new THREE.Color(1.0, 0.84, 0.6) },
  uInside: { value: 0 },
  uTime: { value: 0 },
  uWet: { value: 0.8 },
  uRain: { value: 0.3 },
  tRefl: { value: null },
  uReflMat: { value: new THREE.Matrix4() },
  uReflOn: { value: 1 },
  // C5b (LOOK-F01-GROUND, the street's own mirror; effects.js renderReflection): one texel of the picture as drawn
  // (a point of the ground lies at the same place in the mirror's picture), and the mirror drawing's cut: on while
  // the turned-over street is drawn, and the height over which a turned-over piece is left out (it stood under the
  // mirror's level, so it has no place in it)
  uReflPx: { value: new THREE.Vector2(1 / 1280, 1 / 720) },
  uReflVP: { value: new THREE.Matrix4() },
  // LOOK-1: on while the mirror is drawn; the height over which a turned-over piece is left out; twice the level
  uMirrorCut: { value: new THREE.Vector3(0, 0, 0) },
  // LOOK-1 (grime.js): the street's puddle level and how far a bright spell has dried it; the plain random picture the
  // patch's noise is read from (bake.js); the key's own highlight's share; the picture's view (0 the picture, 1 the
  // wetness, 2 the sunlit); the town's lamp pools as one map, its box on the ground (east, minus north, one over its
  // width and depth), how far the sodium lamps and the lit shop fronts are on, and their colours now; the sheltered
  // boxes nearest the camera (low and high corners, world)
  uPuddle: { value: 0 },
  uDry: { value: 0 },
  tRand: { value: null },
  uSpecK: { value: 0 },
  uView: { value: 0 },
  // the sky as what surfaces mirror (grime.js SKY_GLSL): the horizon away from the key and toward it, overhead, under
  // the horizon, and the key's bearing on the ground
  uSkyA: { value: new THREE.Vector3(0.4, 0.42, 0.44) },
  uSkyB: { value: new THREE.Vector3(0.4, 0.42, 0.44) },
  uSkyT: { value: new THREE.Vector3(0.2, 0.22, 0.25) },
  uSkyG: { value: new THREE.Vector3(0.05, 0.05, 0.05) },
  uSkyDir: { value: new THREE.Vector2(0, 1) },
  // the six lanterns nearest the eye (their places and strengths), their light and their cone, for the wet ground's sheen
  uGlintP: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, -1e4, 0, 0)) },
  uGlintCol: { value: new THREE.Vector3() },
  uGlintCone: { value: new THREE.Vector2(0.9, 0.6) },
  uTownLamp: { value: null },
  uTownLampBox: { value: new THREE.Vector4(0, 0, 1, 1) },
  uTownLampOn: { value: new THREE.Vector4(0, 0, 0, 0) },
  uSodiumNow: { value: new THREE.Vector3(1, 0.22, 0) },
  uShopCol: { value: new THREE.Vector3(1, 0.86, 0.66) },
  uSheltLo: { value: Array.from({ length: 8 }, () => new THREE.Vector3(1e6, 1e6, 1e6)) },
  uSheltHi: { value: Array.from({ length: 8 }, () => new THREE.Vector3(-1e6, -1e6, -1e6)) },
  tNoise: { value: null },
  uWinLevel: { value: 0 },
  uShopLit: { value: new THREE.Vector3(0, 0, 0) },
  uNight: { value: 0 },
  // C5b: what the harbour mirrors (away from the sun, toward it), the sun's flat bearing in the world, and the most
  // the sun's own highlight may add (data/look.json look.glare_cap); set each frame by effects.js
  uWaterSky: { value: new THREE.Vector3(0.4, 0.42, 0.44) },
  uWaterSun: { value: new THREE.Vector3(0.4, 0.42, 0.44) },
  uSunFlat: { value: new THREE.Vector2(0, 1) },
  uGlareCap: { value: 1 },
  // LOOK-1b: how many times its own picture's level what wet ground mirrors stands at while rain falls by day
  // (data/look.json look.rain_film; effects.js sets it each frame)
  uSkyMir: { value: 1 },
  uWaterShare: { value: 1 }, // how much of the sky's tone the harbour gives back (data/look.json look.water_mirror_share)
  // C5b, the wet ground (grime.js): the sun's direction in the world and its highlight's colour (black on a grey day)
  uSunDirW: { value: new THREE.Vector3(0, 1, 0) },
  uSunGlint: { value: new THREE.Vector3(0, 0, 0) },
  // C5b, the cloud's shade in a bright spell (CLOUD_PARS below): its grain a metre, its share (0 outside a spell),
  // where the pattern lies now (east, north; it drifts); and the two edges of the shade in the pattern's own value
  uCloudShade: { value: new THREE.Vector4(0.01, 0, 0, 0) },
  uCloudK: { value: new THREE.Vector2(0.4, 0.6) },
};
// C5b (LOOK-F01-SUN; F01 HANDOFF.md guess 2, its own addition): broken cloud between a bright spell's low sun and the
// street lays wide soft patches of shade over it. The shade takes the sun's own light only (the sky's light stays),
// and a point is shaded by where its ray to the sun meets the ground, so the edge of a patch leans up a wall the
// way the sun does. Three scales of noise in the world's own metres; the numbers are data/look.json
// look.spell_cloud_shade. Every lit material of the town takes it (lit below, grime.js grimed).
export const CLOUD_PARS = `uniform vec4 uCloudShade; uniform vec2 uCloudK; uniform vec3 uSunDirW;
float cHash(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cNoise(vec2 x){ vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(cHash(i), cHash(i + vec2(1.0, 0.0)), f.x), mix(cHash(i + vec2(0.0, 1.0)), cHash(i + vec2(1.0, 1.0)), f.x), f.y); }
float cloudShade(vec3 wp){
  if (uCloudShade.y <= 0.0) return 1.0;
  vec2 p = (wp.xz - uSunDirW.xz * (wp.y / max(uSunDirW.y, 0.05)) + uCloudShade.zw) * uCloudShade.x;
  float n = cNoise(p) * 0.55 + cNoise(p * 2.13 + 7.3) * 0.3 + cNoise(p * 4.31 + 2.9) * 0.15;
  return mix(1.0, smoothstep(uCloudK.x, uCloudK.y, n), uCloudShade.y);
}`;
// the library's own loop over the sun, with the shade laid on the sun's light at the world point named
const SUN_LINE = 'getDirectionalLightInfo( directionalLight, directLight );';
export function cloudLights(wp) {
  const c = THREE.ShaderChunk.lights_fragment_begin;
  if (!c.includes(SUN_LINE)) return '#include <lights_fragment_begin>'; // the library's chunk has changed: no shade, its own light kept
  return c.replace(SUN_LINE, SUN_LINE + '\n\t\tdirectLight.color *= cloudShade(' + wp + ');');
}
const LAMP_PARS = `
uniform sampler2D uLampMap; uniform vec2 uLampOrg; uniform vec2 uLampInv; uniform vec4 uLampOn; uniform vec4 uFerry; uniform vec3 uSodium; uniform vec3 uWhite; uniform float uInside; uniform vec3 uOld;
uniform sampler2D uTownLamp; uniform vec4 uTownLampBox; uniform vec4 uTownLampOn; uniform vec3 uSodiumNow; uniform vec3 uShopCol;
varying vec3 vWp;
vec3 lampLight(vec3 wp){
  wp -= uOld;
  vec3 wn = normalize(cross(dFdx(wp), dFdy(wp)));
  vec4 l = texture2D(uLampMap, (wp.xz + wn.xz * 0.8 - uLampOrg) * uLampInv);
  float fo = uFerry.w * pow(max(0.0, 1.0 - distance(wp.xz, uFerry.xy) / uFerry.z), 1.5) * 0.95;
  float sod = max(0.0, l.r - fo) * uLampOn.x;
  float wh = l.g * uLampOn.x + l.b * uLampOn.z + l.a * uLampOn.w;
  float hf = 1.0 - smoothstep(4.0, 15.0, wp.y);
  // LOOK-1: on the map's own town the lamp pools come from its own map (maptown.js), so a person under a lamp is lit by it
  vec3 tw = wp + uOld; vec4 tl = texture2D(uTownLamp, (tw.xz - uTownLampBox.xy) * uTownLampBox.zw);
  float th = 1.0 - smoothstep(3.4, 5.0, tw.y - tl.b * 16.0);
  vec3 town = (uSodiumNow * tl.r * uTownLampOn.x + uShopCol * tl.g * uTownLampOn.y) * th * 0.32;
  return (uSodium * sod * 1.75 + uWhite * wh * 1.25) * hf * (1.0 - uInside) + town * (1.0 - uInside);
}`;
const GROUND_PARS = `
uniform sampler2D tRefl; uniform mat4 uReflMat; uniform float uWet; uniform float uRain; uniform float uTime; uniform sampler2D tNoise; uniform float uReflOn; uniform vec3 uWaterSky;`;
const GROUND_APPLY = `
{ float pn = texture2D(tNoise, vWp.xz * 0.037).r * 0.62 + texture2D(tNoise, vWp.xz * 0.151).g * 0.38;
  float puddle = smoothstep(0.60 - uWet * 0.16, 0.69 - uWet * 0.14, pn) * (1.0 - uInside) * PUDDLE;
  float wet = clamp(uWet * 0.5 + puddle, 0.0, 1.0) * (1.0 - uInside);
  vec3 V = normalize(cameraPosition - vWp);
  float fres = 0.05 + 0.95 * pow(1.0 - max(V.y, 0.0), 4.0);
  vec2 rough = (texture2D(tNoise, vWp.xz * 0.7).rg - 0.5) * (1.0 - puddle) * 0.045;
  vec2 rip = (texture2D(tNoise, vWp.xz * 1.3 + vec2(uTime * 0.9, uTime * 0.6)).ba - 0.5) * uRain * puddle * 0.03;
  vec4 rc = uReflMat * vec4(vWp.x, 0.0, vWp.z, 1.0);
  vec2 ruv = rc.xy / max(rc.w, 0.001) + rough + rip;
  float blur = mix(0.045, 0.006, puddle);
  vec3 rf = vec3(0.0);
  for (int i = 0; i < 6; i++) { vec4 rt = texture2D(tRefl, ruv + vec2(0.0, (float(i) * 1.5 - 1.2) * blur)); rf += rt.rgb + uWaterSky * (1.0 - rt.a); }   // C5b: the mirror holds the street alone; where it is empty the sky's tone shows
  rf *= 0.1667 * uReflOn;
  outgoingLight *= 1.0 - 0.38 * wet;
  outgoingLight += rf * fres * mix(0.55, 1.25, puddle) * wet;
  outgoingLight += lampLight(vWp) * wet * (0.05 + 0.16 * puddle) * (0.6 + 0.4 * fres);
}`;
// Give a standard material the town's lamp light (and, for ground, the wet reflections).
export function lit(mat, opts = {}) {
  mat.onBeforeCompile = (sh) => {
    for (const k in U) sh.uniforms[k] = U[k];
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWp;')
      .replace(
        '#include <project_vertex>',
        '#include <project_vertex>\n{ vec4 wp_ = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\nwp_ = instanceMatrix * wp_;\n#endif\nvWp = (modelMatrix * wp_).xyz; }',
      );
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\n' + LAMP_PARS + (opts.ground ? GROUND_PARS : '') + '\n' + CLOUD_PARS)
      .replace('#include <lights_fragment_begin>', cloudLights('vWp'))
      .replace(
        '#include <opaque_fragment>',
        'outgoingLight += diffuseColor.rgb * lampLight(vWp) * ' +
          (opts.gain || 1).toFixed(2) +
          ';\n' +
          (opts.ground ? GROUND_APPLY.replace('PUDDLE', (opts.puddle ?? 1).toFixed(2)) : '') +
          '\n#include <opaque_fragment>',
      );
  };
  mat.customProgramCacheKey = () => 'lit' + (opts.ground ? 'G' + (opts.puddle ?? 1) : '') + (opts.gain || 1);
  return mat;
}
export function lampMapTexture() {
  bake();
  const data = new Uint8Array(GW * GH * 4);
  for (let i = 0; i < GW * GH; i++)
    for (let c = 0; c < 4; c++) data[i * 4 + c] = Math.min(255, Math.round(field[c][i] * 255));
  const t = new THREE.DataTexture(data, GW, GH, THREE.RGBAFormat);
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  U.uLampMap.value = t;
  return t;
}

// ---------- canvas textures ----------
export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
export function tex(c, rep = true, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}
let seed = 7;
const rr = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const shade = (hex, f) => {
  const c = new THREE.Color(hex);
  c.multiplyScalar(f);
  return '#' + c.getHexString();
};
const jit = (hex, a) => {
  const c = new THREE.Color(hex);
  const k = 1 + (rr() - 0.5) * a;
  c.r *= k;
  c.g *= k * (1 + (rr() - 0.5) * a * 0.3);
  c.b *= k;
  return '#' + c.getHexString();
};
function speckle(ctx, S, n, a, col = '0,0,0') {
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = `rgba(${col},${rr() * a})`;
    ctx.fillRect(rr() * S, rr() * S, 1 + rr() * 2, 1 + rr() * 2);
  }
}
// height canvas (greyscale) to a tangent-space normal map
function normalFrom(hc, strength = 2) {
  const S = hc.width,
    src = hc.getContext('2d').getImageData(0, 0, S, S).data,
    out = canvas(S, S),
    o = out.getContext('2d'),
    img = o.createImageData(S, S);
  const H = (x, y) => src[(((y + S) % S) * S + ((x + S) % S)) * 4];
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const dx = ((H(x + 1, y) - H(x - 1, y)) / 255) * strength,
        dy = ((H(x, y + 1) - H(x, y - 1)) / 255) * strength,
        l = Math.hypot(dx, dy, 1),
        i = (y * S + x) * 4;
      img.data[i] = ((-dx / l) * 0.5 + 0.5) * 255;
      img.data[i + 1] = ((dy / l) * 0.5 + 0.5) * 255;
      img.data[i + 2] = ((1 / l) * 0.5 + 0.5) * 255;
      img.data[i + 3] = 255;
    }
  o.putImageData(img, 0, 0);
  return tex(out, true, false);
}
export function noiseTex() {
  const S = 256,
    d = new Uint8Array(S * S * 4);
  for (let c = 0; c < 4; c++) {
    const acc = new Float32Array(S * S);
    for (const [g, amp] of [
      [8, 0.5],
      [16, 0.28],
      [32, 0.14],
      [64, 0.08],
    ]) {
      const r = new Float32Array(g * g).map(() => rr());
      for (let y = 0; y < S; y++)
        for (let x = 0; x < S; x++) {
          const fx = (x / S) * g,
            fy = (y / S) * g,
            x0 = Math.floor(fx),
            y0 = Math.floor(fy),
            u = fx - x0,
            v = fy - y0,
            su = u * u * (3 - 2 * u),
            sv = v * v * (3 - 2 * v);
          const a = r[(y0 % g) * g + (x0 % g)],
            b = r[(y0 % g) * g + ((x0 + 1) % g)],
            cc = r[((y0 + 1) % g) * g + (x0 % g)],
            dd = r[((y0 + 1) % g) * g + ((x0 + 1) % g)];
          acc[y * S + x] += amp * ((a * (1 - su) + b * su) * (1 - sv) + (cc * (1 - su) + dd * su) * sv);
        }
    }
    for (let i = 0; i < S * S; i++) d[i * 4 + c] = acc[i] * 255;
  }
  const t = new THREE.DataTexture(d, S, S, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  U.tNoise.value = t;
  return t;
}
// courseMm (5.12.5): the height of one course with its joint. When given, the tile (2.4 m, wallBox's own) holds
// that many courses to the nearest whole one, and the tile carries no dark runs: runs drawn into a tile come round
// again every tile along a wall, and the wall's staining is the macro row's world-space noise (grime.js).
// reliefGain (the map town, with courseMm): the tile also carries its relief as texture.userData.normal, a normal map
// from a height picture drawn with the bricks (faces high, joints low). 5.12.5: the baker's height and normal map,
// done on the tile's own canvas until the baker bakes it on the graphics card.
// tones (C5b, LOOK-F01-TEX): the bricks' own tones from data/look.json (look.colour.brick_*, the Hook sheet's), as
// { mortar, bricks: [...], jitter, dark } (hex colours, the stray, the odd brick's darkening); without it the old prototype's table stands. The draws taken from the
// seeded source are the same either way.
export function brickTex(kind, courseMm, reliefGain, tones) {
  const S = 512,
    c = canvas(S, S),
    x = c.getContext('2d');
  const hc = courseMm && reliefGain ? canvas(S, S) : null,
    hx = hc && hc.getContext('2d');
  if (hx) {
    hx.fillStyle = '#000';
    hx.fillRect(0, 0, S, S);
    hx.fillStyle = '#fff';
  }
  const done = (t) => {
    if (hc) t.userData.normal = normalFrom(hc, reliefGain);
    return t;
  };
  const P =
    {
      soot: ['#3a322c', ['#5a4a40', '#4f3f33', '#463c36', '#66483c', '#57504a', '#3d3531']],
      red: ['#4a3a32', ['#8e4533', '#7a3c2e', '#96523c', '#693a2e', '#844a38', '#55362e']],
      yellow: ['#4a4336', ['#8a7650', '#7a6846', '#6d5d42', '#5a4f3c']],
    }[kind] || null;
  if (tones && P) {
    P[0] = tones.mortar;
    P[1] = tones.bricks;
  }
  const stray = tones ? tones.jitter : 0.3;
  if (kind === 'stone') {
    x.fillStyle = '#4b4840';
    x.fillRect(0, 0, S, S);
    for (let r = 0; r < 6; r++) {
      let px = r % 2 ? -60 : 0;
      while (px < S) {
        const w = 110 + rr() * 70;
        x.fillStyle = jit('#77705f', 0.25);
        x.fillRect(px + 2, (r * S) / 6 + 2, w - 4, S / 6 - 4);
        if (hx) hx.fillRect(px + 2, (r * S) / 6 + 2, w - 4, S / 6 - 4);
        px += w;
      }
    }
    speckle(x, S, 5000, 0.18);
    // with courseMm (the map town) no dark runs are drawn into the tile: they came round again every tile, and the
    // wall's staining is the macro row's world-space noise (B-123, B-124)
    for (let i = 0; i < (courseMm ? 0 : 30); i++) {
      const g = x.createLinearGradient(0, 0, 0, S);
      g.addColorStop(0, 'rgba(15,12,10,0.25)');
      g.addColorStop(1, 'rgba(15,12,10,0)');
      x.fillStyle = g;
      x.fillRect(rr() * S, 0, 6 + rr() * 22, S * rr());
    }
    return done(tex(c));
  }
  x.fillStyle = P[0];
  x.fillRect(0, 0, S, S);
  const rows = courseMm ? Math.round((WALL_TILE_M * 1000) / courseMm) : 32,
    bw = S / 10,
    bh = S / rows;
  for (let r = 0; r < rows; r++)
    for (let i = -1; i < 11; i++) {
      const bx = i * bw + (r % 2 ? bw / 2 : 0);
      x.fillStyle = jit(P[1][Math.floor(rr() * P[1].length)], stray);
      x.fillRect(bx + 1.2, r * bh + 1.2, bw - 2.4, bh - 2.4);
      if (hx) hx.fillRect(bx + 1.2, r * bh + 1.2, bw - 2.4, bh - 2.4);
      if (rr() < 0.12) {
        x.fillStyle = tones ? `rgba(0,0,0,${tones.dark})` : 'rgba(0,0,0,0.3)';
        x.fillRect(bx + 1.2, r * bh + 1.2, bw - 2.4, bh - 2.4);
      }
    }
  speckle(x, S, 9000, 0.22);
  for (let i = 0; i < 26 && !courseMm; i++) {
    const g = x.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, 'rgba(8,7,6,0.3)');
    g.addColorStop(1, 'rgba(8,7,6,0)');
    x.fillStyle = g;
    x.fillRect(rr() * S, 0, 5 + rr() * 30, S * (0.3 + rr() * 0.7));
  }
  return done(tex(c));
}
export function slateTex() {
  const S = 256,
    c = canvas(S, S),
    x = c.getContext('2d');
  x.fillStyle = '#17181b';
  x.fillRect(0, 0, S, S);
  for (let r = 0; r < 12; r++)
    for (let i = -1; i < 9; i++) {
      x.fillStyle = jit('#2b2e35', 0.35);
      x.fillRect(i * 32 + (r % 2 ? 16 : 0) + 1, (r * S) / 12 + 1, 30, S / 12 - 1.5);
    }
  speckle(x, S, 2500, 0.2);
  speckle(x, S, 300, 0.25, '120,140,90');
  return tex(c);
}
// tones (C5b): for the flags, their own tones from data/look.json (look.colour.paving_*, the Hook sheet's), as
// { joint, flags: [...], jitter } in hex, each flag's tone by its place in the tile (no draw is taken for it).
export function groundTex(kind, tones) {
  const S = 512,
    c = canvas(S, S),
    x = c.getContext('2d'),
    h = canvas(S, S),
    hx = h.getContext('2d');
  hx.fillStyle = '#808080';
  hx.fillRect(0, 0, S, S);
  if (kind === 'asphalt') {
    x.fillStyle = '#26272a';
    x.fillRect(0, 0, S, S);
    speckle(x, S, 26000, 0.35, '90,90,95');
    speckle(x, S, 16000, 0.4);
    // 5.12.5: no large patch is drawn into the tile (nine once were, and the street showed them again every tile);
    // the road's patches are its macro row's noise in world space (grime.js). The draws the patches took from the
    // seeded source are still taken, so every texture made after this one is as it was.
    for (let i = 0; i < 9 * 7; i++) rr();
    for (let i = 0; i < 9000; i++) {
      const v = 100 + rr() * 60;
      hx.fillStyle = `rgb(${v},${v},${v})`;
      hx.fillRect(rr() * S, rr() * S, 2, 2);
    }
    return { map: tex(c), normalMap: normalFrom(h, 1.2) };
  }
  if (kind === 'flags') {
    x.fillStyle = tones ? tones.joint : '#34322e';
    x.fillRect(0, 0, S, S);
    for (let r = 0; r < 3; r++)
      for (let i = -1; i < 3; i++) {
        const bx = i * 256 + (r % 2 ? 128 : 0),
          by = (r * S) / 3;
        x.fillStyle = tones ? jit(tones.flags[(r * 5 + (i + 1) * 3) % tones.flags.length], tones.jitter) : jit('#5f5d57', 0.2);
        x.fillRect(bx + 2, by + 2, 252, S / 3 - 4);
        hx.fillStyle = '#909090';
        hx.fillRect(bx + 3, by + 3, 250, S / 3 - 6);
      }
    hx.strokeStyle = '#303030';
    hx.lineWidth = 4;
    for (let r = 0; r <= 3; r++) {
      hx.beginPath();
      hx.moveTo(0, (r * S) / 3);
      hx.lineTo(S, (r * S) / 3);
      hx.stroke();
    }
    speckle(x, S, 12000, 0.2);
    speckle(x, S, 60, 0.5, '20,20,20');
    for (let i = 0; i < 40; i++) {
      x.fillStyle = 'rgba(200,200,190,0.25)';
      x.beginPath();
      x.arc(rr() * S, rr() * S, 1.5 + rr() * 2, 0, 7);
      x.fill();
    }
    return { map: tex(c), normalMap: normalFrom(h, 1.5) };
  }
  // setts
  x.fillStyle = '#1b1b1c';
  x.fillRect(0, 0, S, S);
  const rows = 12,
    sw = S / 8,
    sh = S / rows;
  for (let r = 0; r < rows; r++)
    for (let i = -1; i < 9; i++) {
      const bx = i * sw + (r % 2 ? sw / 2 : 0) + (rr() - 0.5) * 3,
        by = r * sh;
      x.fillStyle = jit('#4a4a4c', 0.35);
      x.beginPath();
      x.roundRect(bx + 2, by + 2, sw - 4, sh - 4, 6);
      x.fill();
      const g = hx.createRadialGradient(bx + sw / 2, by + sh / 2, 2, bx + sw / 2, by + sh / 2, sw * 0.6);
      g.addColorStop(0, '#d0d0d0');
      g.addColorStop(1, '#505050');
      hx.fillStyle = g;
      hx.beginPath();
      hx.roundRect(bx + 2, by + 2, sw - 4, sh - 4, 6);
      hx.fill();
    }
  speckle(x, S, 9000, 0.25);
  return { map: tex(c), normalMap: normalFrom(h, 2.4) };
}
export function plainTex(kind) {
  const S = 256,
    c = canvas(S, S),
    x = c.getContext('2d');
  if (kind === 'boards') {
    x.fillStyle = '#4a3a2a';
    x.fillRect(0, 0, S, S);
    for (let i = 0; i < 6; i++) {
      x.fillStyle = jit('#5b4632', 0.25);
      x.fillRect((i * S) / 6 + 1, 0, S / 6 - 2, S);
    }
    for (let i = 0; i < 400; i++) {
      x.fillStyle = `rgba(20,12,6,${rr() * 0.25})`;
      x.fillRect(rr() * S, rr() * S, 1, 20 + rr() * 60);
    }
  } else if (kind === 'check') {
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        x.fillStyle = (i + j) % 2 ? '#b8a98a' : '#5a2a22';
        x.fillRect(i * 64, j * 64, 64, 64);
      }
    speckle(x, S, 2500, 0.2);
  } else if (kind === 'tile') {
    x.fillStyle = '#8a9296';
    x.fillRect(0, 0, S, S);
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        x.fillStyle = jit('#b4bcbc', 0.1);
        x.fillRect(i * 64 + 1.5, j * 64 + 1.5, 61, 61);
      }
    speckle(x, S, 1500, 0.15);
  } else if (kind === 'carpet') {
    x.fillStyle = '#5a2f35';
    x.fillRect(0, 0, S, S);
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        x.fillStyle = (i + j) % 2 ? '#6a3a3f' : '#4f2a30';
        x.beginPath();
        x.arc(i * 32 + 16, j * 32 + 16, 9, 0, 7);
        x.fill();
      }
    speckle(x, S, 5000, 0.2);
  } else if (kind === 'lino') {
    x.fillStyle = '#6f6a55';
    x.fillRect(0, 0, S, S);
    speckle(x, S, 9000, 0.18);
    speckle(x, S, 3000, 0.2, '200,190,150');
  } else if (kind === 'iron') {
    x.fillStyle = '#4a4a46';
    x.fillRect(0, 0, S, S);
    for (let i = 0; i < 16; i++) {
      const g = x.createLinearGradient(i * 16, 0, i * 16 + 16, 0);
      g.addColorStop(0, '#2c2c2a');
      g.addColorStop(0.5, '#6a6a64');
      g.addColorStop(1, '#2c2c2a');
      x.fillStyle = g;
      x.fillRect(i * 16, 0, 16, S);
    }
    speckle(x, S, 1500, 0.4, '110,60,30');
  } else if (kind === 'concrete') {
    x.fillStyle = '#3b3a37';
    x.fillRect(0, 0, S, S);
    speckle(x, S, 12000, 0.22);
    speckle(x, S, 5000, 0.15, '120,120,110');
  } else if (kind === 'planks') {
    x.fillStyle = '#2f2a24';
    x.fillRect(0, 0, S, S);
    for (let i = 0; i < 8; i++) {
      x.fillStyle = jit('#4a4238', 0.3);
      x.fillRect(0, i * 32 + 1, S, 30);
    }
    speckle(x, S, 4000, 0.25);
  } else {
    x.fillStyle = '#b9b294';
    x.fillRect(0, 0, S, S);
    speckle(x, S, 5000, 0.08);
  }
  return tex(c);
}
// windows: column 0 dark, 1 warm lit, 2 net curtain lit, 3 the blue of a television
export function windowTex() {
  const c = canvas(512, 256),
    x = c.getContext('2d');
  for (let k = 0; k < 4; k++) {
    const ox = k * 128;
    x.fillStyle = '#d8d2c0';
    x.fillRect(ox, 0, 128, 256);
    const g = x.createLinearGradient(ox, 0, ox + 128, 256);
    if (k === 0) {
      g.addColorStop(0, '#1a2026');
      g.addColorStop(0.5, '#0c0f13');
      g.addColorStop(1, '#232a30');
    } else if (k === 1) {
      g.addColorStop(0, '#ffcf7a');
      g.addColorStop(1, '#e89a3a');
    } else if (k === 2) {
      g.addColorStop(0, '#f6efd6');
      g.addColorStop(1, '#d9cba0');
    } else {
      g.addColorStop(0, '#5a7ab8');
      g.addColorStop(1, '#8aa4d8');
    }
    x.fillStyle = g;
    x.fillRect(ox + 10, 10, 108, 236);
    if (k === 1) {
      x.fillStyle = 'rgba(150,60,20,0.55)';
      x.fillRect(ox + 10, 10, 26, 236);
      x.fillRect(ox + 92, 10, 26, 236);
      x.fillStyle = 'rgba(255,240,200,0.6)';
      x.beginPath();
      x.arc(ox + 64, 70, 16, 0, 7);
      x.fill();
    }
    if (k === 2) {
      for (let i = 0; i < 18; i++) {
        x.fillStyle = 'rgba(255,255,255,0.25)';
        x.fillRect(ox + 10 + i * 6, 10, 2, 236);
      }
    }
    if (k === 0) {
      x.fillStyle = 'rgba(210,205,190,0.16)';
      x.fillRect(ox + 10, 10, 108, 90);
    }
    x.fillStyle = k === 0 ? 'rgba(206,202,190,0.3)' : 'rgba(255,250,235,0.34)';
    x.fillRect(ox + 10, 128, 108, 118);
    for (let i = 0; i < 27; i++) {
      x.fillStyle = 'rgba(255,255,255,' + (k === 0 ? 0.06 : 0.12) + ')';
      x.fillRect(ox + 10 + i * 4, 128, 1.5, 118);
    } // net curtains in the lower sash
    x.fillStyle = '#cfc8b4';
    x.fillRect(ox + 10, 122, 108, 12);
    x.fillRect(ox + 60, 10, 8, 236);
    x.strokeStyle = '#8f8974';
    x.lineWidth = 3;
    x.strokeRect(ox + 10, 10, 108, 236);
  }
  return tex(c, false);
}
export function shopInsideTex() {
  const c = canvas(512, 256),
    x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#c9a060');
  g.addColorStop(0.55, '#e6c890');
  g.addColorStop(1, '#6a4a2a');
  x.fillStyle = g;
  x.fillRect(0, 0, 512, 256);
  for (let r = 0; r < 2; r++) {
    x.fillStyle = 'rgba(50,30,15,0.85)';
    x.fillRect(0, 62 + r * 56, 512, 5);
    for (let i = 0; i < 46; i++) {
      if (rr() < 0.25) continue;
      x.fillStyle = `hsla(${rr() * 360},${12 + rr() * 22}%,${22 + rr() * 26}%,0.9)`;
      const w = 5 + rr() * 12,
        hh = 10 + rr() * 26;
      x.fillRect(i * 11.2 + rr() * 4, 62 + r * 56 - hh, w, hh);
    }
  }
  x.fillStyle = 'rgba(40,26,14,0.9)';
  x.fillRect(0, 190, 512, 66);
  x.fillStyle = 'rgba(255,240,200,0.5)';
  for (let i = 0; i < 4; i++) {
    x.beginPath();
    x.ellipse(64 + i * 128, 18, 30, 9, 0, 0, 7);
    x.fill();
  }
  return tex(c, true);
}
// C5 (5.12.9 item 12): the world's lettering is drawn only in the listed period faces (faces.js)
export const font = (k, px) => worldFont(k, px);
// A painted fascia, hand lettered, weathered.
export function signTex(text, sub, bg, fg, fontKey, w = 1024, h = 128, o = {}) {
  const c = canvas(w, h),
    x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, shade(bg, 1.12));
  g.addColorStop(1, shade(bg, 0.8));
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  x.strokeStyle = shade(fg, 0.8);
  x.lineWidth = 3;
  x.strokeRect(8, 8, w - 16, h - 16);
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  const big = sub ? h * 0.5 : h * 0.62;
  let px = big;
  x.font = font(fontKey, px);
  while (x.measureText(text).width > w * 0.86 && px > 10) {
    px -= 2;
    x.font = font(fontKey, px);
  }
  const cy = sub ? h * 0.4 : h * 0.52;
  x.fillStyle = 'rgba(0,0,0,0.5)';
  x.fillText(text, w / 2 + px * 0.05, cy + px * 0.06);
  x.fillStyle = fg;
  x.fillText(text, w / 2, cy);
  if (sub) {
    let sp = h * 0.19;
    x.font = font('plain', sp);
    while (x.measureText(sub).width > w * 0.84 && sp > 8) {
      sp -= 1;
      x.font = font('plain', sp);
    }
    x.fillStyle = shade(fg, 0.92);
    x.fillText(sub, w / 2, h * 0.8);
  }
  if (!o.clean) {
    for (let i = 0; i < 500; i++) {
      x.fillStyle = `rgba(0,0,0,${rr() * 0.14})`;
      x.fillRect(rr() * w, rr() * h, 1 + rr() * 3, 4 + rr() * 26);
    }
    for (let i = 0; i < 14; i++) {
      const gg = x.createLinearGradient(0, 0, 0, h);
      gg.addColorStop(0, 'rgba(10,8,6,0.25)');
      gg.addColorStop(1, 'rgba(10,8,6,0)');
      x.fillStyle = gg;
      x.fillRect(rr() * w, 0, 8 + rr() * 40, h);
    }
  }
  return tex(c, false);
}
export function textTex(lines, o = {}) {
  // small painted notices and decals
  const w = o.w || 256,
    h = o.h || 128,
    c = canvas(w, h),
    x = c.getContext('2d');
  if (o.bg) {
    x.fillStyle = o.bg;
    x.fillRect(0, 0, w, h);
  }
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillStyle = o.fg || '#fff';
  lines.forEach((ln, i) => {
    let px = o.px || h / (lines.length + 0.6);
    x.font = font(o.font || 'plain', px);
    while (x.measureText(ln).width > w * 0.92 && px > 6) {
      px -= 1;
      x.font = font(o.font || 'plain', px);
    }
    x.fillText(ln, w / 2, (h / lines.length) * (i + 0.5));
  });
  const t = tex(c, false);
  return t;
}
export function glowTex() {
  const c = canvas(128, 128),
    x = c.getContext('2d'),
    g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.12, 'rgba(255,255,255,0.75)');
  g.addColorStop(0.4, 'rgba(255,255,255,0.16)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  return tex(c, false);
}
export function blobTex() {
  const c = canvas(64, 64),
    x = c.getContext('2d'),
    g = x.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, 'rgba(0,0,0,0.55)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return tex(c, false);
}

// ---------- geometry batching ----------
const _c = new THREE.Color();
export class Batch {
  constructor() {
    this.m = new Map();
  }
  add(mat, geo, color) {
    if (!geo.attributes.color) {
      const n = geo.attributes.position.count,
        a = new Float32Array(n * 3);
      _c.set(color || '#ffffff');
      for (let i = 0; i < n; i++) {
        a[i * 3] = _c.r;
        a[i * 3 + 1] = _c.g;
        a[i * 3 + 2] = _c.b;
      }
      geo.setAttribute('color', new THREE.BufferAttribute(a, 3));
    }
    if (geo.index) geo = geo.toNonIndexed();
    for (const k of Object.keys(geo.attributes))
      if (!['position', 'normal', 'uv', 'color', 'aLit'].includes(k)) geo.deleteAttribute(k);
    if (!this.m.has(mat)) this.m.set(mat, []);
    this.m.get(mat).push(geo);
    return this;
  }
  build(parent, o = {}) {
    const out = [];
    for (const [mat, list] of this.m) {
      const g = mergeGeometries(list, false);
      if (!g) continue;
      const mesh = new THREE.Mesh(g, mat);
      mesh.matrixAutoUpdate = false;
      if (o.layer !== undefined) mesh.layers.set(o.layer);
      mesh.frustumCulled = o.cull !== false;
      parent.add(mesh);
      out.push(mesh);
      list.forEach((x) => x.dispose());
    }
    this.m.clear();
    return out;
  }
}
const _m = new THREE.Matrix4(),
  _q = new THREE.Quaternion(),
  _e = new THREE.Euler(),
  _v = new THREE.Vector3(),
  _s = new THREE.Vector3();
export function xform(geo, x, y, z, ry = 0, rx = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _e.set(rx, ry, rz, 'YXZ');
  _q.setFromEuler(_e);
  _m.compose(_v.set(x, y, z), _q, _s.set(sx, sy, sz));
  geo.applyMatrix4(_m);
  return geo;
}
export const boxG = (w, h, d, x, y, z, ry = 0) => xform(new THREE.BoxGeometry(w, h, d), x, y, z, ry);
export const WALL_TILE_M = 2.4; // a wall tile's side in metres: wallBox's uv, and the brick tile's courses
// 5.12.5 (rounded edges): a box with its twelve edges cut back by a bevel of b metres so they catch light: six
// faces set in by b, a strip at 45 degrees along each edge and a small triangle at each corner (44 triangles for
// a plain box's 12). Indexed, with position, normal and uv as BoxGeometry has them, so it merges with other
// pieces. userData.uvAxis holds, for each vertex, the axis (0 x, 1 y, 2 z) of the face its uv belongs to, which
// wallBox reads for its uv in metres.
export function bevelBoxG(w, h, d, b) {
  const half = [w / 2, h / 2, d / 2],
    pos = [],
    nor = [],
    uvs = [],
    axis = [],
    idx = [];
  const U_AX = [2, 0, 0],
    V_AX = [1, 2, 1]; // a face's two uv axes: across and up
  // a corner's point on the face across axis a: the corner moved in by b along the other two axes
  const P = (s, a) => [0, 1, 2].map((k) => s[k] * (half[k] - (k === a ? 0 : b)));
  const vert = (p, n, a) => {
    pos.push(p[0], p[1], p[2]);
    nor.push(n[0], n[1], n[2]);
    uvs.push(p[U_AX[a]] / (2 * half[U_AX[a]]) + 0.5, p[V_AX[a]] / (2 * half[V_AX[a]]) + 0.5);
    axis.push(a);
    return pos.length / 3 - 1;
  };
  // three or four points as a fan, turned so that it faces along n
  const poly = (pts, n, a) => {
    const len = Math.hypot(n[0], n[1], n[2]),
      nn = [n[0] / len, n[1] / len, n[2] / len],
      e1 = [0, 1, 2].map((k) => pts[1][k] - pts[0][k]),
      e2 = [0, 1, 2].map((k) => pts[2][k] - pts[0][k]);
    const facing = (e1[1] * e2[2] - e1[2] * e2[1]) * nn[0] + (e1[2] * e2[0] - e1[0] * e2[2]) * nn[1] + (e1[0] * e2[1] - e1[1] * e2[0]) * nn[2];
    const at = (facing < 0 ? pts.slice().reverse() : pts).map((q) => vert(q, nn, a));
    for (let k = 1; k + 1 < at.length; k++) idx.push(at[0], at[k], at[k + 1]);
  };
  const S = [-1, 1];
  for (let a = 0; a < 3; a++)
    for (const s of S) {
      // a face, set in from its four edges
      const u = (a + 1) % 3,
        v = (a + 2) % 3,
        n = [0, 0, 0],
        c = (su, sv) => {
          const t = [0, 0, 0];
          t[a] = s;
          t[u] = su;
          t[v] = sv;
          return P(t, a);
        };
      n[a] = s;
      poly([c(-1, -1), c(1, -1), c(1, 1), c(-1, 1)], n, a);
    }
  for (let c = 0; c < 3; c++) {
    // the strips along axis c, between the faces across the other two axes
    const a = (c + 1) % 3,
      e = (c + 2) % 3;
    for (const sa of S)
      for (const se of S) {
        const t0 = [0, 0, 0],
          t1 = [0, 0, 0],
          n = [0, 0, 0];
        t0[a] = t1[a] = n[a] = sa;
        t0[e] = t1[e] = n[e] = se;
        t0[c] = -1;
        t1[c] = 1;
        poly([P(t0, a), P(t1, a), P(t1, e), P(t0, e)], n, a);
      }
  }
  for (const sx of S) for (const sy of S) for (const sz of S) poly([P([sx, sy, sz], 0), P([sx, sy, sz], 1), P([sx, sy, sz], 2)], [sx, sy, sz], 0);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx);
  g.userData.uvAxis = axis;
  return g;
}
// 5.12.5 (rounded edges): an upright cylinder (or cone's slice) with its top and bottom rims cut back by b metres.
// The side is turned from a four-point outline, so its shading runs smoothly into the cut rims; the caps are flat.
export function bevelCylG(rTop, rBottom, h, seg, b) {
  const V = (x, y) => new THREE.Vector2(x, y);
  const side = new THREE.LatheGeometry([V(rBottom - b, -h / 2), V(rBottom, -h / 2 + b), V(rTop, h / 2 - b), V(rTop - b, h / 2)], seg);
  const top = new THREE.CircleGeometry(rTop - b, seg, -Math.PI / 2).rotateX(-Math.PI / 2).translate(0, h / 2, 0);
  const bottom = new THREE.CircleGeometry(rBottom - b, seg, Math.PI / 2).rotateX(Math.PI / 2).translate(0, -h / 2, 0);
  return mergeGeometries([side, top, bottom], false);
}
// A box whose uv follows world size, so brick and stone keep their scale. bevel: 5.12.5's cut edges, in metres.
export function wallBox(w, h, d, x, y, z, tile = WALL_TILE_M, bevel = 0) {
  const g = bevel > 0 ? bevelBoxG(w, h, d, bevel) : new THREE.BoxGeometry(w, h, d),
    uv = g.attributes.uv,
    p = g.attributes.position,
    n = g.attributes.normal,
    ax = g.userData.uvAxis;
  for (let i = 0; i < uv.count; i++) {
    // the face the vertex belongs to: across x, across y (a top or a bottom) or across z
    const a = ax ? ax[i] : Math.abs(n.getX(i)) > 0.5 ? 0 : Math.abs(n.getY(i)) > 0.5 ? 1 : 2;
    const u = a === 0 ? p.getZ(i) + z : p.getX(i) + x,
      v = a === 1 ? p.getZ(i) + z : p.getY(i) + y;
    uv.setXY(i, u / tile, v / tile);
  }
  return xform(g, x, y, z);
}
export function planeXZ(x0, z0, x1, z1, y, tile = 2) {
  const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0);
  g.rotateX(-Math.PI / 2);
  g.translate((x0 + x1) / 2, y, (z0 + z1) / 2);
  const uv = g.attributes.uv,
    p = g.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / tile, p.getZ(i) / tile);
  return g;
}
export function mat(o) {
  return lit(new THREE.MeshLambertMaterial(Object.assign({ vertexColors: true }, o)));
}
export { mergeGeometries };
