// Renderer, shared uniforms, the street-lamp light grid, the material patch that every lit surface uses,
// sky, fog and the time-of-day palette.
import * as THREE from 'three';
import { lamps, PUD, PUD_TH } from '../world.js';
import { clamp, clamp01, lerp, smoothstep } from '../util.js';

const GX0 = -96, GZ0 = -216, CELL = 12, GW = 16, GH = 27, LAMP_RANGE = 25;
export const U = {
  uTime: { value: 0 }, uLampTex: { value: null }, uCellTex: { value: null }, uGrid: { value: new THREE.Vector4(GX0, GZ0, CELL, 0) },
  uLampCol: { value: new THREE.Color(1.0, 0.5, 0.11) }, uLampOn: { value: 1 },
  uWet: { value: 0.8 }, uRain: { value: 1 }, uPudTh: { value: 0.62 }, uPudTex: { value: null }, uPudRect: { value: new THREE.Vector4(PUD.x0, PUD.z0, 1 / (PUD.w * PUD.res), 1 / (PUD.h * PUD.res)) },
  uNoise: { value: null }, uNight: { value: 0.6 }, uAmb: { value: new THREE.Color(0.2, 0.22, 0.28) }, uSkyRefl: { value: new THREE.Color(0.1, 0.12, 0.16) },
  uBeamPos: { value: new THREE.Vector3() }, uBeamDir: { value: new THREE.Vector3(0, 0, 1) }, uBeamOn: { value: 1 },
};

export function buildLampGrid() {
  const n = lamps.length, ld = new Float32Array(n * 4);
  lamps.forEach((l, i) => { ld[i * 4] = l.hx; ld[i * 4 + 1] = l.hy - 0.25; ld[i * 4 + 2] = l.hz; ld[i * 4 + 3] = l.quay ? 0.8 : 1; });
  const lt = new THREE.DataTexture(ld, n, 1, THREE.RGBAFormat, THREE.FloatType); lt.needsUpdate = true;
  const cd = new Float32Array(GW * 2 * GH * 4).fill(-1);
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
    const cx = GX0 + (i + 0.5) * CELL, cz = GZ0 + (j + 0.5) * CELL, list = [];
    lamps.forEach((l, k) => { const d = Math.hypot(l.hx - cx, l.hz - cz); if (d < LAMP_RANGE + CELL * 0.71) list.push([d, k]); });
    list.sort((a, b) => a[0] - b[0]);
    for (let k = 0; k < Math.min(8, list.length); k++) cd[(j * GW * 2 + i * 2 + (k >> 2)) * 4 + (k & 3)] = list[k][1];
  }
  const ct = new THREE.DataTexture(cd, GW * 2, GH, THREE.RGBAFormat, THREE.FloatType); ct.needsUpdate = true;
  U.uLampTex.value = lt; U.uCellTex.value = ct;
  const pd = new Uint8Array(PUD.w * PUD.h); for (let i = 0; i < pd.length; i++) pd[i] = PUD.data[i] * 255;
  const pt = new THREE.DataTexture(pd, PUD.w, PUD.h, THREE.RedFormat); pt.magFilter = pt.minFilter = THREE.LinearFilter; pt.needsUpdate = true;
  U.uPudTex.value = pt;
}

const LAMP_PARS = `
uniform sampler2D uLampTex; uniform sampler2D uCellTex; uniform vec4 uGrid; uniform vec3 uLampCol; uniform float uLampOn;
varying vec3 vWPos;
`;
const LAMP_FRAG = `
if ( uLampOn > 0.002 ) {
  ivec2 cell_ = ivec2( floor( ( vWPos.xz - uGrid.xy ) / uGrid.z ) );
  if ( cell_.x >= 0 && cell_.y >= 0 && cell_.x < ${GW} && cell_.y < ${GH} ) {
    for ( int k_ = 0; k_ < 2; k_ ++ ) {
      vec4 ids_ = texelFetch( uCellTex, ivec2( cell_.x * 2 + k_, cell_.y ), 0 );
      for ( int c_ = 0; c_ < 4; c_ ++ ) {
        float id_ = ids_[ c_ ]; if ( id_ < 0.0 ) break;
        vec4 L_ = texelFetch( uLampTex, ivec2( int( id_ ), 0 ), 0 );
        vec3 lw_ = L_.xyz - vWPos; float d2_ = dot( lw_, lw_ ); float d_ = sqrt( d2_ );
        float down_ = clamp( lw_.y / d_, 0.0, 1.0 );
        float att_ = L_.w * smoothstep( 0.0, 0.32, down_ ) * ( 0.3 + 0.7 * down_ ) / ( 1.0 + d2_ * 0.02 ) * ( 1.0 - smoothstep( 16.0, ${LAMP_RANGE.toFixed(1)}, d_ ) );
        if ( att_ > 0.0004 ) {
          directLight.color = uLampCol * ( att_ * uLampOn ); directLight.direction = normalize( ( viewMatrix * vec4( lw_, 0.0 ) ).xyz ); directLight.visible = true;
          RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
        }
      }
    }
  }
}
`;
// Make a standard three.js material respond to the street lamps. opt.surface is GLSL that may change
// diffuseColor, roughnessFactor and normal; opt.fpars declares what it needs.
export function lit(mat, opt = {}) {
  mat.onBeforeCompile = (sh) => {
    for (const k of ['uLampTex', 'uCellTex', 'uGrid', 'uLampCol', 'uLampOn']) sh.uniforms[k] = U[k];
    if (opt.uniforms) for (const k of opt.uniforms) sh.uniforms[k] = U[k] || opt.extra[k];
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\n' + (opt.vpars || ''))
      .replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 wp_ = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\n wp_ = instanceMatrix * wp_;\n#endif\n vWPos = ( modelMatrix * wp_ ).xyz; }\n' + (opt.vmain || ''));
    let f = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + LAMP_PARS + (opt.fpars || ''))
      .replace('#include <lights_fragment_maps>', LAMP_FRAG + '\n#include <lights_fragment_maps>');
    if (opt.surface) f = f.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + opt.surface);
    if (opt.final) f = f.replace('#include <opaque_fragment>', opt.final + '\n#include <opaque_fragment>');
    sh.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => 'lit:' + (opt.key || '');
  return mat;
}

// ---- wet ground: puddles from the shared map, darker and glossier when wet, rain rings in standing water
export const WET_PARS = `
uniform sampler2D uPudTex; uniform sampler2D uNoise; uniform vec4 uPudRect; uniform float uPudTh, uWet, uRain, uTime;
float puddleAt( vec2 wp ) {
  float raw = texture2D( uPudTex, ( wp - uPudRect.xy ) * uPudRect.zw ).r;
  float brk = texture2D( uNoise, wp * 0.23 ).g;
  return smoothstep( uPudTh, uPudTh + 0.07, raw + ( brk - 0.5 ) * 0.06 );
}
vec2 rainRings( vec2 p, float t ) {
  vec2 n = vec2( 0.0 );
  for ( int i = 0; i < 2; i ++ ) {
    vec2 g = floor( p ), f = fract( p );
    vec4 h = texture2D( uNoise, ( g + 0.5 ) / 128.0 );
    float tt = fract( t * ( 0.7 + h.b * 0.5 ) + h.a );
    vec2 d = f - ( vec2( h.r, h.g ) * 0.5 + 0.25 ); float r = length( d ), rad = tt * 0.42;
    float ring = sin( ( r - rad ) * 46.0 ) * smoothstep( 0.07, 0.0, abs( r - rad ) ) * ( 1.0 - tt );
    n += d / max( r, 0.001 ) * ring;
    p = p * 1.63 + vec2( 4.7, 1.3 ); t += 0.37;
  }
  return n;
}
`;
export const WET_SURFACE = (pudScale, wetRough) => `
{
  vec2 wp_ = vWPos.xz;
  float pud_ = puddleAt( wp_ ) * ${pudScale.toFixed(2)};
  float var_ = texture2D( uNoise, wp_ * 0.07 ).r;
  float wet_ = clamp( uWet * ( 0.75 + 0.5 * var_ ), 0.0, 1.0 );
  diffuseColor.rgb *= mix( 1.0, 0.5, wet_ ) * mix( 1.0, 0.5, pud_ );
  roughnessFactor = mix( roughnessFactor, ${wetRough.toFixed(2)} + 0.16 * var_, wet_ );
  roughnessFactor = mix( roughnessFactor, 0.03, pud_ );
  if ( pud_ > 0.01 ) {
    vec3 nw_ = inverseTransformDirection( normal, viewMatrix ), base_ = inverseTransformDirection( nonPerturbedNormal, viewMatrix );
    vec2 rr_ = rainRings( wp_ * 3.1, uTime ) * uRain * 0.22;
    nw_ = normalize( mix( nw_, normalize( base_ + vec3( rr_.x, 0.0, rr_.y ) ), pud_ ) );
    normal = normalize( ( viewMatrix * vec4( nw_, 0.0 ) ).xyz );
  }
}
`;

// ---- small mesh builder ------------------------------------------------------------------
export class Geo {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; this.x = []; }
  get count() { return this.p.length / 3; }
  vert(x, y, z, nx, ny, nz, u, v, r = 1, g = 1, b = 1) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.u.push(u, v); this.c.push(r, g, b); return this.p.length / 3 - 1; }
  tri(a, b, c) { this.i.push(a, b, c); }
  // quad a,b,c,d counter-clockwise seen from the front; uvs given per corner or as a rect [u0,v0,u1,v1] (a = bottom-left)
  quad(a, b, c, d, col = [1, 1, 1], uv = [0, 0, 1, 1], extra) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const k = this.count, [u0, v0, u1, v1] = uv;
    this.vert(a[0], a[1], a[2], nx, ny, nz, u0, v0, col[0], col[1], col[2]); this.vert(b[0], b[1], b[2], nx, ny, nz, u1, v0, col[0], col[1], col[2]);
    this.vert(c[0], c[1], c[2], nx, ny, nz, u1, v1, col[0], col[1], col[2]); this.vert(d[0], d[1], d[2], nx, ny, nz, u0, v1, col[0], col[1], col[2]);
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
    if (extra) for (let q = 0; q < 4; q++) this.x.push(...extra);
    return k;
  }
  // axis-aligned box centred at (cx,cy,cz) rotated by yaw about Y; uvScale maps metres to texture repeats
  box(cx, cy, cz, sx, sy, sz, col = [1, 1, 1], yaw = 0, uvScale = 1, skip = '') {
    const hx = sx / 2, hy = sy / 2, hz = sz / 2, c = Math.cos(yaw), s = Math.sin(yaw);
    const P = (x, y, z) => [cx + x * c + z * s, cy + y, cz - x * s + z * c];
    const f = (a, b, c2, d, w, h) => this.quad(a, b, c2, d, col, [0, 0, w * uvScale, h * uvScale]);
    if (!skip.includes('+z')) f(P(-hx, -hy, hz), P(hx, -hy, hz), P(hx, hy, hz), P(-hx, hy, hz), sx, sy);
    if (!skip.includes('-z')) f(P(hx, -hy, -hz), P(-hx, -hy, -hz), P(-hx, hy, -hz), P(hx, hy, -hz), sx, sy);
    if (!skip.includes('+x')) f(P(hx, -hy, hz), P(hx, -hy, -hz), P(hx, hy, -hz), P(hx, hy, hz), sz, sy);
    if (!skip.includes('-x')) f(P(-hx, -hy, -hz), P(-hx, -hy, hz), P(-hx, hy, hz), P(-hx, hy, -hz), sz, sy);
    if (!skip.includes('+y')) f(P(-hx, hy, hz), P(hx, hy, hz), P(hx, hy, -hz), P(-hx, hy, -hz), sx, sz);
    if (!skip.includes('-y')) f(P(-hx, -hy, -hz), P(hx, -hy, -hz), P(hx, -hy, hz), P(-hx, -hy, hz), sx, sz);
  }
  // vertical cylinder / cone frustum with n sides
  cyl(cx, y0, cz, r0, y1, r1, n, col = [1, 1, 1], cap = true) {
    for (let k = 0; k < n; k++) {
      const a0 = k / n * Math.PI * 2, a1 = (k + 1) / n * Math.PI * 2, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      const b = this.count, sl = (r0 - r1) / (y1 - y0);
      for (const [cc, ss, r, y] of [[c0, s0, r0, y0], [c1, s1, r0, y0], [c1, s1, r1, y1], [c0, s0, r1, y1]]) { const l = Math.hypot(1, sl); this.vert(cx + cc * r, y, cz + ss * r, cc / l, sl / l, ss / l, k / n, (y - y0), col[0], col[1], col[2]); }
      this.i.push(b, b + 2, b + 1, b, b + 3, b + 2);
      if (cap && r1 > 0.001) { const t = this.count; this.vert(cx, y1, cz, 0, 1, 0, 0.5, 0.5, col[0], col[1], col[2]); this.vert(cx + c0 * r1, y1, cz + s0 * r1, 0, 1, 0, 0, 0, col[0], col[1], col[2]); this.vert(cx + c1 * r1, y1, cz + s1 * r1, 0, 1, 0, 1, 0, col[0], col[1], col[2]); this.i.push(t, t + 2, t + 1); }
    }
  }
  build(extraName, extraSize) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    if (extraName) g.setAttribute(extraName, new THREE.Float32BufferAttribute(this.x, extraSize));
    g.setIndex(this.i); g.computeBoundingSphere();
    return g;
  }
}

// ---- palette: day, dusk, night; dry skies are clearer and more colourful than wet ones
const C = (h) => new THREE.Color(h);
const PAL = [
  { // day
    dry: { top: C(0x5f86b8), hor: C(0xc4d4e2), glow: C(0xfff0d0), glowAmt: 0.35, fog: C(0xb9c7d4), hemiSky: C(0xd5e2f2), hemiGnd: C(0x6a6257), hemi: 1.25, sun: C(0xfff0d8), sunInt: 2.6, cloud: 0.25 },
    wet: { top: C(0x79838f), hor: C(0xa9afb5), glow: C(0xd8dcdf), glowAmt: 0.15, fog: C(0x9aa2aa), hemiSky: C(0xc2c9d2), hemiGnd: C(0x5d5a56), hemi: 1.15, sun: C(0xe9edf2), sunInt: 0.75, cloud: 0.9 },
    lamp: 0, night: 0, exposure: 0.95, fogD: 0.0022, sunDir: [-0.35, 0.82, 0.45],
  },
  { // dusk
    dry: { top: C(0x16264d), hor: C(0xc9744a), glow: C(0xff9a4a), glowAmt: 1.3, fog: C(0x3b3a4e), hemiSky: C(0x55689a), hemiGnd: C(0x2a2422), hemi: 0.62, sun: C(0xff9a5c), sunInt: 0.55, cloud: 0.3 },
    wet: { top: C(0x162034), hor: C(0x4a4a60), glow: C(0xc97a4c), glowAmt: 0.75, fog: C(0x262b3a), hemiSky: C(0x46557a), hemiGnd: C(0x1f1c1c), hemi: 0.5, sun: C(0xd9936b), sunInt: 0.22, cloud: 0.85 },
    lamp: 1, night: 0.7, exposure: 1.12, fogD: 0.0042, sunDir: [-0.86, 0.16, 0.36],
  },
  { // night
    dry: { top: C(0x03050c), hor: C(0x120f14), glow: C(0x6a3a14), glowAmt: 0.35, fog: C(0x0a0c13), hemiSky: C(0x2a3350), hemiGnd: C(0x100e0c), hemi: 0.32, sun: C(0x9fb6ff), sunInt: 0.16, cloud: 0.2 },
    wet: { top: C(0x07080d), hor: C(0x1a1511), glow: C(0x7a4416), glowAmt: 0.45, fog: C(0x0f0f14), hemiSky: C(0x3a3440), hemiGnd: C(0x14100d), hemi: 0.36, sun: C(0x8ea3d9), sunInt: 0.06, cloud: 0.8 },
    lamp: 1, night: 1, exposure: 1.3, fogD: 0.0046, sunDir: [0.4, 0.7, -0.5],
  },
];
export const pal = { top: C(0), hor: C(0), glow: C(0), fog: C(0), hemiSky: C(0), hemiGnd: C(0), sun: C(0), glowAmt: 0, hemi: 0, sunInt: 0, cloud: 0, lamp: 0, night: 0, exposure: 1, fogD: 0.004, sunDir: new THREE.Vector3(0, 1, 0), wetF: 1, rainF: 1 };
const tmpA = C(0), tmpB = C(0);
function blendPal(tod, wetF, rainF) {
  const i = Math.min(1, Math.floor(tod)), f = clamp01(tod - i), A = PAL[i], B = PAL[i + 1];
  for (const k of ['top', 'hor', 'glow', 'fog', 'hemiSky', 'hemiGnd', 'sun']) { tmpA.copy(A.dry[k]).lerp(A.wet[k], wetF); tmpB.copy(B.dry[k]).lerp(B.wet[k], wetF); pal[k].copy(tmpA).lerp(tmpB, f); }
  for (const k of ['glowAmt', 'hemi', 'sunInt', 'cloud']) pal[k] = lerp(lerp(A.dry[k], A.wet[k], wetF), lerp(B.dry[k], B.wet[k], wetF), f);
  for (const k of ['lamp', 'night', 'exposure', 'fogD']) pal[k] = lerp(A[k], B[k], f);
  pal.lamp = smoothstep(0.25, 0.7, tod);                         // lamps strike as the light goes
  pal.sunDir.set(lerp(A.sunDir[0], B.sunDir[0], f), lerp(A.sunDir[1], B.sunDir[1], f), lerp(A.sunDir[2], B.sunDir[2], f)).normalize();
  pal.fogD *= 1 + rainF * 1.5; pal.wetF = wetF; pal.rainF = rainF;
}

const SKY_V = `varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix * vec4( position, 0.0 ); gl_Position = projectionMatrix * vec4( p.xyz, 1.0 ); gl_Position.z = gl_Position.w; }`;
const SKY_F = `
uniform vec3 uTop, uHor, uGlow, uGlowDir; uniform float uGlowAmt, uCloud, uTime; uniform sampler2D uNoise; varying vec3 vDir;
#include <common>
void main(){
  vec3 d = normalize( vDir ); float h = d.y;
  vec3 c = mix( uHor, uTop, pow( smoothstep( -0.02, 0.8, h ), 0.5 ) );
  float az = max( dot( normalize( vec3( d.x, 0.0001, d.z ) ), uGlowDir ), 0.0 );
  c += uGlow * uGlowAmt * ( pow( az, 2.5 ) * exp( - max( h, 0.0 ) * 6.5 ) * 0.55 + exp( - max( h, 0.0 ) * 16.0 ) * 0.12 );
  vec2 uv = d.xz / ( abs( h ) + 0.22 ) * 0.11 + vec2( uTime * 0.0016, 0.0 );
  float n = texture2D( uNoise, uv ).r * 0.62 + texture2D( uNoise, uv * 2.9 + 0.31 ).g * 0.38;
  c *= mix( 1.0, 0.6 + 0.75 * n, uCloud * smoothstep( -0.02, 0.2, h ) );
  if ( h < 0.0 ) c = mix( c, uHor * 0.45, smoothstep( 0.0, -0.15, h ) );
  gl_FragColor = vec4( c, 1.0 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function initCore(canvas, q) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: q.msaa, powerPreference: 'high-performance', stencil: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.dpr));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = q.shadows; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.info.autoReset = false;
  const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0x202430, 0.004);
  const camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.25, 900);
  const skyU = { uTop: { value: pal.top }, uHor: { value: pal.hor }, uGlow: { value: pal.glow }, uGlowDir: { value: new THREE.Vector3(-1, 0, 0.3).normalize() }, uGlowAmt: { value: 1 }, uCloud: { value: 0.5 }, uTime: U.uTime, uNoise: U.uNoise };
  const skyMat = new THREE.ShaderMaterial({ uniforms: skyU, vertexShader: SKY_V, fragmentShader: SKY_F, side: THREE.BackSide, depthWrite: false, depthTest: true, fog: false });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), skyMat); sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x222222, 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 1); sun.castShadow = q.shadows;
  sun.shadow.mapSize.set(q.shadowSize, q.shadowSize); const sc = sun.shadow.camera; sc.left = -46; sc.right = 46; sc.top = 46; sc.bottom = -46; sc.near = 1; sc.far = 220; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05;
  scene.add(sun); scene.add(sun.target);
  // the car's headlamps: one spot with a dipped-beam cookie and a shadow map
  const spot = new THREE.SpotLight(0xfff0d4, 0, 75, 0.62, 0.5, 1.2); spot.castShadow = q.shadows; spot.shadow.mapSize.set(1024, 1024); spot.shadow.camera.near = 0.6; spot.shadow.camera.far = 70; spot.shadow.bias = -0.0008; spot.shadow.normalBias = 0.03;
  scene.add(spot); scene.add(spot.target);
  // environment for reflections: the sky alone, prefiltered
  const pm = new THREE.PMREMGenerator(renderer), envScene = new THREE.Scene(); envScene.add(new THREE.Mesh(sky.geometry, skyMat));
  let envRT = null, envKey = '';
  const core = {
    renderer, scene, camera, sky, hemi, sun, spot, skyU, tod: 1, wetF: 1, rainF: 0.5,
    // Move the palette toward the chosen time of day and weather. tod: 0 day, 1 dusk, 2 night.
    apply(tod, wet, dt, force) {
      const wetT = wet > 0 ? 1 : 0, rainT = wet === 0 ? 0 : wet === 1 ? 0.45 : 1, k = force ? 1 : 1 - Math.exp(-dt * 0.9);
      core.tod += (tod - core.tod) * (force ? 1 : 1 - Math.exp(-dt * 0.7)); core.wetF += (wetT - core.wetF) * k; core.rainF += (rainT - core.rainF) * k;
      blendPal(core.tod, core.wetF, core.rainF);
      scene.fog.color.copy(pal.fog); scene.fog.density = pal.fogD;
      hemi.color.copy(pal.hemiSky); hemi.groundColor.copy(pal.hemiGnd); hemi.intensity = pal.hemi;
      sun.color.copy(pal.sun); sun.intensity = pal.sunInt;
      skyU.uGlowAmt.value = pal.glowAmt; skyU.uCloud.value = pal.cloud; skyU.uGlowDir.value.set(pal.sunDir.x, 0, pal.sunDir.z).normalize();
      renderer.toneMappingExposure = pal.exposure;
      U.uLampOn.value = pal.lamp * 7.5; U.uNight.value = pal.night; U.uWet.value = core.wetF * (0.72 + 0.28 * core.rainF); U.uRain.value = core.rainF;
      const th = PUD_TH[wet]; U.uPudTh.value += ((th > 1 ? 1.2 : th) - U.uPudTh.value) * (force ? 1 : 1 - Math.exp(-dt * 0.35));
      U.uAmb.value.copy(pal.hemiSky).multiplyScalar(pal.hemi * 0.5); U.uSkyRefl.value.copy(pal.hor).lerp(pal.top, 0.5);
      // refresh the reflection environment when the light has changed enough to notice
      const key = Math.round(core.tod * 12) + ':' + Math.round(core.wetF * 4);
      if (key !== envKey) { envKey = key; const rt = pm.fromScene(envScene, 0, 0.1, 10); if (envRT) envRT.dispose(); envRT = rt; scene.environment = rt.texture; scene.environmentIntensity = 1; }
      // shadows: the sun by day and dusk, the headlamps once it is dark; neither is re-rendered when it is off
      sun.shadow.autoUpdate = pal.sunInt > 0.12; spot.shadow.autoUpdate = pal.night > 0.25;
    },
    // keep the sun shadow box around a point, snapped so the shadow edges do not crawl
    aimSun(x, y, z) {
      const s = 92 / q.shadowSize, d = pal.sunDir; const sx = Math.round(x / s) * s, sz = Math.round(z / s) * s;
      sun.target.position.set(sx, y, sz); sun.position.set(sx + d.x * 110, y + d.y * 110, sz + d.z * 110); sun.target.updateMatrixWorld();
    },
  };
  return core;
}
