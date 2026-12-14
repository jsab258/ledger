// ---------------------------------------------------------------------------------------------------------
// Materials. One patch on every lit material makes it look rained on (darker, richer, smoother, streaked on
// walls, splashed at the foot) and breaks tiling with world-space variation. The ground kinds add standing
// water with a mirror of the street; soft shadows replace the library's own shadow filter.
// ---------------------------------------------------------------------------------------------------------
const U = { // shared uniforms: one value of each for the whole street
  uWet: { value: 1 }, uPuddle: { value: 1 }, uRain: { value: 0.6 }, uDry: { value: 0 }, tNoise: { value: null }, uTime: { value: 3.7 },
  uRefl: { value: null }, uReflVP: { value: null }, uReflOn: { value: 0 }, uReflY: { value: 0 },
  uReflW: { value: null }, uReflWVP: { value: null }, uSpecK: { value: 1 }, uCloud: { value: null },
  uShBox: { value: null }, uShPen: { value: null }, uFrame: { value: 0 },
  uSunDir: { value: null }, uBright: { value: 0 }, uSunCol: { value: null }, uFogCol: { value: null }, uCam: { value: null },
};
const GLSL_COMMON = /* glsl */`
uniform float uWet, uPuddle, uRain, uDry, uTime, uFrame, uSpecK;
uniform sampler2D tNoise;
uniform vec4 uWetP, uMacro;
varying vec3 vQW; varying vec3 vQN; varying float vAux;
float qn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return texture2D(tNoise, (i + f + 0.5) / 256.0).r; }
float qn2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return texture2D(tNoise, (i + f + 0.5) / 256.0).g; }
float qfbm(vec2 p){ return qn(p) * 0.5 + qn2(p * 2.03 + 17.0) * 0.25 + qn(p * 4.1 + 5.0) * 0.15 + qn2(p * 8.3 + 9.0) * 0.1; }
// the made ground's height at a place: Quay Street's climb (flat 12 m, then 1 in 12), fading away from its line
float qGround(vec3 w){ float y = -w.z; float h = clamp((y - 16.5) / 36.0, 0.0, 1.0) * 3.0 + clamp((y - 52.5) / 140.0, 0.0, 1.0) * 2.6; return h * clamp(1.0 - (abs(w.x - 120.0) - 31.0) / 29.0, 0.0, 1.0); }
`;
const GLSL_VERT_PARS = /* glsl */`attribute float aux; varying vec3 vQW; varying vec3 vQN; varying float vAux;`;
const GLSL_VERT = /* glsl */`vQW = (modelMatrix * vec4(transformed, 1.0)).xyz; vQN = normalize(mat3(modelMatrix) * objectNormal); vAux = aux;`;
// albedo part for walls, props and everything that is not ground
const GLSL_SURF_A = /* glsl */`
  vec3 qN = normalize(vQN);
  float qUp = smoothstep(0.15, 0.85, qN.y), qExpo = smoothstep(-0.4, 0.0, qN.y);
  vec2 qPl = abs(qN.y) > 0.6 ? vQW.xz : vec2(dot(vQW.xz, vec2(0.83, 0.56)), vQW.y);
  float qMac = qfbm(qPl * uMacro.z + 3.0), qMac2 = qfbm(qPl * uMacro.z * 0.31 + 41.0);
  float qStreak = qn(vec2(qPl.x * 9.0, qPl.y * 0.42 + 2.0)) * 0.65 + qn2(vec2(qPl.x * 31.0, qPl.y * 1.3)) * 0.35;
  float qH = vQW.y - qGround(vQW);
  float qLow = smoothstep(0.6, 0.02, qH + (qMac - 0.5) * 0.3) * (1.0 - qUp);
  diffuseColor.rgb *= 1.0 + (qMac - 0.5) * 2.0 * uMacro.x;
  // grime: a dirt film in wide patches, soot hanging under ledges, and the foot of every wall darkened
  float qFilm = uMacro.w * (0.35 * smoothstep(0.35, 0.8, qMac2) + 0.25 * (1.0 - qUp) * smoothstep(0.45, 0.9, qStreak));
  diffuseColor.rgb *= 1.0 - qFilm; diffuseColor.rgb *= mix(vec3(1.0), vec3(0.62, 0.57, 0.5), qLow * (0.4 + uMacro.w));
  float qWetK = uWet * qExpo * mix(uWetP.z * (0.35 + 1.1 * qStreak) + qLow * 0.5, 0.75 + 0.5 * qMac, qUp);
  qWetK = clamp(qWetK * (1.0 - uDry * (0.25 + 0.5 * qMac2)), 0.0, 1.0);
  float qLum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
  diffuseColor.rgb = max(mix(vec3(qLum), diffuseColor.rgb, 1.0 + 0.5 * qWetK * uWetP.x), 0.0) * (1.0 - uWetP.x * qWetK);
`;
const GLSL_SURF_R = /* glsl */`
  roughnessFactor *= 1.0 + (qMac - 0.5) * 2.0 * uMacro.y;
  roughnessFactor = clamp(mix(roughnessFactor, roughnessFactor * uWetP.y, qWetK), 0.04, 1.0);
`;
// rain beads on paint and glass: tiny bright points that fade with distance
const GLSL_BEADS = /* glsl */`
  { float qd = length(cameraPosition - vQW); float qb = uWetP.w * uWet * qExpo * (1.0 - smoothstep(6.0, 16.0, qd));
    if (qb > 0.01) { vec3 qp = vQW * 170.0; float b1 = texture2D(tNoise, (qp.xy + qp.z * 0.37) / 256.0).b; float b2 = texture2D(tNoise, (qp.zy * 1.7 + qp.x * 0.61) / 256.0).a;
      float bead = smoothstep(0.86, 0.95, b1 * 0.6 + b2 * 0.4); roughnessFactor = mix(roughnessFactor, 0.05, bead * qb); } }
`;
// ground: tarmac, flags, setts and the landing's boards. A height of hollows says where water stands; from dry
// through damp, soaked and a film to a mirror, each step smoother and darker (the ladder), with rain rings in it.
const GLSL_GROUND_PARS = /* glsl */`
uniform sampler2D uRefl; uniform mat4 uReflVP; uniform float uReflOn, uReflY;
uniform vec4 uGnd;   // dry roughness, wet roughness, wet share of dry colour, how deep the hollows run
uniform vec4 uGnd2;  // grit in the normal, crown drying, plane lift for the mirror, how much the kerb gutter fills
float gRough, gPud, gSoak, gFilm; vec2 gN;
vec3 gH3(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
vec2 gRing(vec2 p, float t, float cell, float seed){
  vec2 q = p / cell + seed * 17.3, id = floor(q), f = fract(q); vec3 h0 = gH3(id + seed);
  float tt = t * (0.5 + 0.55 * h0.x) + h0.y * 9.0, cyc = floor(tt), life = fract(tt);
  vec3 h = gH3(id + seed + cyc * 7.31), hc = gH3(id.yx + cyc * 3.71 + seed * 5.0);
  float on = step(h.z, 0.16 + 0.5 * uRain), rmax = mix(0.1, 0.36, h.x * h.x);
  vec2 c = mix(vec2(rmax + 0.05), vec2(0.95 - rmax), hc.xy), dv = (f - c) * cell; float d = length(dv), r = life * rmax * cell, w = 0.005 + 0.02 * life, x = (d - r) / w;
  float amp = 1.0 - life; amp = amp * amp * on * mix(0.3, 1.0, h.y) * smoothstep(0.0, 0.06, life);
  return (dv / max(d, 1e-4)) * x * exp(-x * x) * 2.3 * amp;
}
`;
const GLSL_GROUND_A = /* glsl */`
  vec2 gx = vec2(vQW.x, -vQW.z); float gDist = length(cameraPosition - vQW);
  float gMac = qfbm(gx * uMacro.z + 3.0), gMac2 = qfbm(gx * 0.11 + 31.0), gFine = qn(gx * 9.0), gGrain = qn2(gx * 43.0);
  diffuseColor.rgb *= 1.0 + (gMac - 0.5) * 2.0 * uMacro.x;
  // patched and worn: darker repairs and oil along the wheel tracks, paler where traffic has polished it
  float gPatch = smoothstep(0.62, 0.66, qfbm(gx * 0.19 + 70.0)) * uMacro.w; diffuseColor.rgb *= 1.0 - 0.3 * gPatch;
  float gOil = smoothstep(0.72, 0.9, qfbm(gx * vec2(0.9, 0.23) + 11.0)) * uMacro.w; diffuseColor.rgb *= 1.0 - 0.35 * gOil;
  // hollows: wide dips, smaller pits, the gutter along a kerb (carried in the vertices), the shore broken by fine noise
  float gHol = gMac2 * 0.55 + qn(gx * 0.47 + 9.0) * 0.3 + qn2(gx * 1.9) * 0.15;
  float gLvl = uPuddle * uGnd.w + vAux * uGnd2.w * (0.35 + 0.65 * uPuddle);
  float depth = gLvl - gHol + (gFine - 0.5) * 0.05 + (gGrain - 0.5) * 0.02;
  float flatK = smoothstep(0.985, 0.999, normalize(vQN).y);
  gPud = smoothstep(0.0, 0.03, depth) * flatK * step(0.001, uPuddle + vAux);
  float deep = smoothstep(0.0, 0.2, depth);
  gSoak = smoothstep(-0.07 - 0.1 * gMac, 0.0, depth) * flatK;
  float fringe = smoothstep(-0.5, -0.02, depth);
  // drying: in a bright spell the crowns dry first, in patches, and the hollows stay dark
  float dryP = uDry * smoothstep(0.25, 0.6, gMac * 0.6 + gMac2 * 0.5 - fringe * 0.55 + uGnd2.y * (1.0 - vAux) * 0.25);
  float damp = clamp(uWet * (0.8 + 0.2 * gMac) * (1.0 - dryP), 0.0, 1.0);
  gFilm = clamp(gSoak * (1.0 - smoothstep(0.35, 0.95, gGrain + (1.0 - gSoak) * 0.6)), 0.0, 1.0);
  diffuseColor.rgb *= mix(1.0, uGnd.z, damp * 0.85 + 0.15 * damp * fringe);
  diffuseColor.rgb *= mix(1.0, 0.62, gSoak);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(0.85, 0.42, deep) + vec3(0.004, 0.006, 0.0065) * deep, gPud);
  gRough = mix(uGnd.x, uGnd.y, smoothstep(0.15, 0.85, damp)) + (gGrain - 0.5) * 0.2 * (1.0 - damp * 0.5) + (gMac - 0.5) * 0.14 - gOil * 0.12;
  gRough = mix(gRough, 0.16 + (gGrain - 0.5) * 0.1, gSoak * 0.9);
  gRough = mix(gRough, 0.11, gFilm * 0.8);
  gRough += smoothstep(12.0, 90.0, gDist) * 0.05;
  gRough = mix(clamp(gRough, 0.07, 1.0), 0.045, gPud);
  gN = vec2(0.0);
  if (gPud + gFilm > 0.004) {
    float rf = 1.0 - smoothstep(12.0, 40.0, gDist); vec2 rip = vec2(0.0);
    if (rf > 0.0 && uRain > 0.01) { vec2 g2 = vec2(0.8 * gx.x - 0.6 * gx.y, 0.6 * gx.x + 0.8 * gx.y); vec2 r2 = gRing(g2, uTime * 0.87, 1.31, 2.0);
      rip = gRing(gx, uTime, 0.83, 1.0) + vec2(0.8 * r2.x + 0.6 * r2.y, -0.6 * r2.x + 0.8 * r2.y) * 0.9 + gRing(gx.yx, uTime * 1.13, 0.57, 3.0).yx * 0.6;
      rip *= rf * (0.3 + 0.7 * uRain) * 0.3 * smoothstep(0.0, 0.08, depth); }
    vec2 wv = texture2D(tNoise, gx * 0.13 / 6.0 + 0.3).ba - 0.5;
    gN = (rip + wv * 0.012 * (0.4 + 0.6 * deep)) * (gPud + gFilm * 0.2);
  }
`;
const GLSL_GROUND_REFL = /* glsl */`
  {
    vec3 gV = normalize(cameraPosition - vQW);
    vec4 rc = uReflVP * vec4(vQW.x, uReflY, vQW.z, 1.0); vec2 ruv = rc.xy / max(rc.w, 1e-4) * 0.5 + 0.5;
    vec2 gf = normalize(-gV.xz + vec2(1e-5)), gs = vec2(-gf.y, gf.x);
    vec3 gWn = inverseTransformDirection(normal, viewMatrix);
    float dk = 0.35 / (1.0 + gDist * 0.07);
    vec2 tilt = clamp(vec2(dot(gWn.xz, gs), dot(gWn.xz, gf)) * dk, vec2(-0.12), vec2(0.12));
    ruv += tilt;
    float r = material.roughness, graz = pow(1.0 - clamp(gV.y, 0.0, 1.0), 5.0);
    float lodP = clamp(r * 9.5 - 0.45, 0.0, 6.5) + 0.6, lodD = clamp(2.6 + r * 6.5 - 3.4 * graz, 1.6, 7.5);
    float lod = mix(mix(lodD, min(lodD, 2.2 + r * 5.0), gSoak), lodP, gPud);
    vec2 st = vec2(0.0, r * 0.11 + (1.0 - gPud) * 0.04), lo = vec2(0.002), hi = vec2(0.998);
    vec3 pr = textureLod(uRefl, clamp(ruv, lo, hi), lod).rgb * 0.5 + textureLod(uRefl, clamp(ruv + st, lo, hi), lod + 0.6).rgb * 0.25 + textureLod(uRefl, clamp(ruv - st * 0.6, lo, hi), lod + 0.6).rgb * 0.25;
    pr = min(pr, vec3(48.0));
    float lvl = 1.0 - smoothstep(0.18, 0.5, abs(vQW.y - uReflY - uGnd2.z));
    float pw = mix(1.0 - smoothstep(0.5, 0.9, r), 1.0, max(gPud, gSoak)) * uReflOn * lvl;
    radiance = mix(radiance, pr, pw);
  }
`;
// soft shadows: a blocker search, then a disc filter whose width grows with the blocker's distance. The disc
// turns with the pixel and with the frame, so the stills average smooth.
const GLSL_SHADOW = /* glsl */`
uniform vec3 uShBox; uniform vec3 uShPen; uniform vec4 uCloud;
float qIGN(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
vec2 qVogel(int i, int n, float phi){ float r = sqrt((float(i) + 0.5) / float(n)), th = float(i) * 2.39996323 + phi; return r * vec2(cos(th), sin(th)); }
float qShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  shadowCoord.xyz /= shadowCoord.w; vec3 sc = shadowCoord.xyz;
  if (!(sc.x >= 0.0 && sc.x <= 1.0 && sc.y >= 0.0 && sc.y <= 1.0 && sc.z <= 1.0)) return 1.0;
  vec3 dx = dFdx(sc), dy = dFdy(sc); float det = dx.x * dy.y - dx.y * dy.x; vec2 dz = vec2(0.0);
  if (abs(det) > 1e-12) dz = vec2(dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z) / det;
  vec2 texel = 1.0 / shadowMapSize; float maxSlope = 0.003 / max(texel.x, texel.y); dz = clamp(dz, vec2(-maxSlope), vec2(maxSlope));
  float zr = sc.z + shadowBias - (abs(dz.x) * texel.x + abs(dz.y) * texel.y) * 0.35;
  float phi = qIGN(gl_FragCoord.xy + uFrame * vec2(5.588, 3.317)) * 6.2831853;
  vec2 searchR = vec2(uShPen.z * 0.6) / uShBox.xy; float blk = 0.0, nb = 0.0;
  for (int i = 0; i < 10; i++) { vec2 o = qVogel(i, 10, phi) * searchR; float d = unpackRGBAToDepth(texture2D(shadowMap, sc.xy + o)); if (d < zr + dot(o, dz)) { blk += d; nb += 1.0; } }
  if (nb < 0.5) return 1.0;
  float distM = max(zr - blk / nb, 0.0) * uShBox.z, penM = clamp(distM * uShPen.x, uShPen.y, uShPen.z);
  vec2 filtR = max(vec2(penM) / uShBox.xy, texel * 1.25); float lit = 0.0;
  for (int i = 0; i < 20; i++) { vec2 o = qVogel(i, 20, phi + 1.7) * filtR; lit += step(zr + dot(o, dz), unpackRGBAToDepth(texture2D(shadowMap, sc.xy + o))); }
  lit /= 20.0;
  vec2 e = min(sc.xy, 1.0 - sc.xy); float fade = smoothstep(0.0, 0.02, min(e.x, e.y));
  return mix(1.0, mix(1.0, lit, fade), shadowIntensity);
}
// broken cloud between the sun and the street: wide soft patches of shade drifting over the ground
float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  float c = 1.0;
  if (uCloud.w > 0.0) { vec2 p = vQW.xz * uCloud.x + uCloud.yz; c = mix(1.0, smoothstep(0.4, 0.58, qfbm(p) * 0.7 + qn2(p * 0.37 + 5.0) * 0.3), uCloud.w); }
  return c > 0.002 ? c * qShadow(shadowMap, shadowMapSize, shadowIntensity, shadowBias, shadowRadius, shadowCoord) : 0.0;
}
`;
function patchShadowChunk(THREE) {
  const c = THREE.ShaderChunk.shadowmap_pars_fragment, key = 'float getShadow( sampler2D shadowMap';
  if (c.indexOf(key) < 0 || c.indexOf('unpackRGBAToDepth') < 0) { console.warn('soft shadows: the library chunk has changed, its own filter is kept'); return false; }
  THREE.ShaderChunk.shadowmap_pars_fragment = c.replace(key, GLSL_SHADOW + '\nfloat getShadowStock( sampler2D shadowMap');
  return true;
}
const MATS = {};
// wet rows: darkening, roughness when wet (a share of dry), wetness on upright faces, beads
const WET = { def: [0.42, 0.38, 0.5, 0], paint: [0.05, 0.62, 0.65, 0.7], metal: [0, 0.7, 0.55, 0.5], glass: [0, 1, 0, 0], brick: [0.26, 0.55, 0.55, 0], slate: [0.38, 0.58, 0.8, 0], none: [0, 1, 0, 0] };
function makeMat(THREE, name, o = {}) {
  const P = o.physical ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new P({ color: o.color || 0xffffff, roughness: o.rough === undefined ? 0.8 : o.rough, metalness: o.metal || 0, vertexColors: true, map: (o.tex && o.tex.map) || o.map || null, normalMap: (o.tex && o.tex.nrm) || null, side: o.side || THREE.FrontSide, transparent: !!o.transparent, alphaTest: o.alphaTest || 0, envMapIntensity: o.env === undefined ? 1 : o.env });
  if (o.nscale !== undefined && m.normalMap) m.normalScale.set(o.nscale, o.nscale);
  if (o.emissive) { m.emissive = new THREE.Color(o.emissive); m.emissiveIntensity = o.emissiveIntensity || 1; }
  if (o.physical) Object.assign(m, o.physical);
  m.shadowSide = THREE.DoubleSide;
  const wet = o.wet || WET.def, macro = o.macro || DATA.look_materials.default.macro, ground = o.ground || null;
  m.userData = { cast: o.cast, receive: o.receive, order: o.order, ground: !!ground, name };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uWet: U.uWet, uPuddle: U.uPuddle, uRain: U.uRain, uDry: U.uDry, uTime: U.uTime, uFrame: U.uFrame, uSpecK: U.uSpecK, tNoise: U.tNoise, uShBox: U.uShBox, uShPen: U.uShPen, uCloud: U.uCloud, uWetP: { value: new THREE.Vector4(...wet) }, uMacro: { value: new THREE.Vector4(...macro) } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + GLSL_VERT_PARS).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + GLSL_VERT);
    let f = s.fragmentShader.replace('#include <common>', '#include <common>\n' + GLSL_COMMON + (ground ? GLSL_GROUND_PARS : ''));
    if (ground) {
      Object.assign(s.uniforms, { uRefl: ground.water ? U.uReflW : U.uRefl, uReflVP: ground.water ? U.uReflWVP : U.uReflVP, uReflOn: U.uReflOn, uReflY: { value: ground.y || 0 }, uGnd: { value: new THREE.Vector4(...ground.a) }, uGnd2: { value: new THREE.Vector4(...ground.b) } });
      f = f.replace('#include <color_fragment>', '#include <color_fragment>\n' + GLSL_GROUND_A)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRough;' + (o.chip ? '\n  { float qc = qfbm(gx * 2.3 + 7.0) * 0.62 + qn(gx * 11.0) * 0.26 + qn2(gx * 29.0) * 0.12; if (qc < ' + o.chip.toFixed(3) + ' * (0.8 + 0.4 * gMac2)) discard; }' : ''))
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n  { vec3 gW = inverseTransformDirection(normal, viewMatrix); float gk = 1.0 - max(gPud, gFilm * 0.75); gW = normalize(vec3(gW.x * gk * uGnd2.x - gN.x, gW.y, gW.z * gk * uGnd2.x + gN.y)); gW = normalize(mix(gW, vec3(-gN.x, 1.0, gN.y), gPud)); normal = normalize((viewMatrix * vec4(gW, 0.0)).xyz); }')
        .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n  material.specularColor = mix(material.specularColor, vec3(0.06), max(gPud, gSoak * 0.5));')
        .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n' + GLSL_GROUND_REFL);
    } else {
      f = f.replace('#include <color_fragment>', '#include <color_fragment>\n' + GLSL_SURF_A + (o.chip ? '\n  { float qc = qfbm(vQW.xz * 7.0) * 0.6 + qn(vQW.xz * 41.0) * 0.4; if (qc < ' + o.chip.toFixed(3) + ') discard; }' : ''))
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + GLSL_SURF_R + (wet[3] > 0 ? GLSL_BEADS : ''));
      if (o.inside) f = f.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  totalEmissiveRadiance += diffuseColor.rgb * ' + o.inside.toFixed(3) + ';');
      if (o.glass) f = f.replace('#include <opaque_fragment>', '#include <opaque_fragment>\n  gl_FragColor = vec4(totalSpecular + totalDiffuse * ' + (o.glass * 0.22).toFixed(3) + ', ' + o.glass.toFixed(3) + ');');
    }
    s.fragmentShader = f.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n  reflectedLight.directSpecular *= uSpecK;');
  };
  m.customProgramCacheKey = () => name + (ground ? 'G' : 'S') + (o.chip || 0) + (o.glass || 0) + wet[3] + (o.inside || 0);
  if (o.glass) { m.transparent = true; m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneMinusSrcAlphaFactor; m.depthWrite = false; }
  if (o.offset) { m.polygonOffset = true; m.polygonOffsetFactor = o.offset; m.polygonOffsetUnits = o.offset; }
  MATS[name] = m; return m;
}
function buildMaterials(THREE, sheet) {
  const T = TEX, L = DATA.look_materials;
  U.tNoise.value = T.noise;
  const mk = (n, o) => makeMat(THREE, n, o);
  for (const k of ['red', 'brown', 'buff', 'dark']) mk('brick_' + k, { tex: T['brick_' + k], rough: 0.88, wet: WET.brick, nscale: DATA.look.brick_relief[1], macro: [0.16, 0.1, 0.6, 0.3] });
  mk('render', { tex: T.render, rough: 0.82, wet: [0.3, 0.55, 0.6, 0], macro: [0.1, 0.1, 0.5, 0.45], nscale: 0.6 });
  mk('pebble', { tex: T.pebble, rough: 0.9, wet: [0.36, 0.5, 0.55, 0], macro: [0.12, 0.1, 0.5, 0.45] });
  mk('stone', { tex: T.concrete, rough: 0.8, wet: [0.32, 0.45, 0.5, 0], macro: [0.14, 0.1, 0.8, 0.35] });
  mk('concrete', { tex: T.concrete, rough: 0.85, wet: [0.28, 0.5, 0.5, 0], macro: [0.14, 0.1, 0.6, 0.3] });
  mk('slate', { tex: T.slate, rough: 0.62, wet: WET.slate, macro: [0.12, 0.12, 0.7, 0.2], nscale: 0.9 });
  mk('paint', { tex: T.fine, rough: 0.42, wet: WET.paint, macro: L.paint.macro, nscale: 0.3 });        // gloss paint on timber and iron
  mk('matt', { tex: T.fine, rough: 0.78, wet: WET.def, macro: L.default.macro, nscale: 0.4 });         // dull paint, plastics, card
  mk('inside', { tex: T.fine, rough: 0.8, wet: WET.none, macro: [0.08, 0.05, 0.8, 0.1], env: 0, inside: 0.3, cast: false });   // a lit room behind glass
  mk('insidel', { map: sheet.tex, rough: 0.8, wet: WET.none, macro: [0.05, 0.05, 0.8, 0.05], env: 0, inside: 0.3, cast: false });
  mk('metal', { tex: T.fine, rough: 0.5, metal: 0.5, wet: WET.metal, macro: [0.1, 0.2, 2.0, 0.25], nscale: 0.4 }); // galvanised and bare steel
  mk('chrome', { rough: 0.12, metal: 1, wet: WET.metal, macro: [0.02, 0.1, 2, 0.05] });
  mk('timber', { tex: T.planks, rough: 0.8, wet: [0.32, 0.45, 0.6, 0], macro: [0.14, 0.1, 0.8, 0.3] });
  mk('wood', { tex: T.fine, rough: 0.82, wet: [0.3, 0.5, 0.6, 0], macro: [0.16, 0.1, 1.2, 0.3], nscale: 0.5 });   // loose sawn wood: crates, boards, slats
  mk('rubber', { rough: 0.85, wet: [0.2, 0.5, 0.5, 0], macro: [0.08, 0.1, 2, 0.2] });
  mk('carpaint', { rough: 0.3, wet: [0.04, 0.5, 0.7, 0.8], macro: [0.03, 0.08, 1.5, 0.12], physical: { clearcoat: 0.6, clearcoatRoughness: 0.12 } });
  mk('glass', { rough: 0.06, wet: WET.glass, macro: [0.0, 0.3, 1.2, 0.2], map: sheet.tex, env: 1.5 });  // windows: the room behind is drawn on the sheet
  mk('glasst', { rough: 0.05, wet: WET.glass, macro: [0, 0.2, 1, 0], glass: 0.16, env: 1.5, cast: false }); // plate glass you can see through
  mk('label', { map: sheet.tex, rough: 0.6, wet: [0.08, 0.6, 0.6, 0.3], macro: [0.05, 0.1, 0.8, 0.25] });
  mk('labelc', { map: sheet.tex, rough: 0.7, wet: [0.1, 0.6, 0.6, 0], macro: [0.05, 0.1, 0.8, 0.2], alphaTest: 0.5, side: THREE.DoubleSide });
  mk('fabric', { tex: T.fine, rough: 0.9, wet: [0.5, 0.6, 0.8, 0], macro: [0.12, 0.1, 1.2, 0.3], side: THREE.DoubleSide });
  mk('earth', { tex: T.setts, rough: 0.9, wet: WET.def, macro: [0.2, 0.1, 0.3, 0.4] });
  MATS.glow = new THREE.MeshBasicMaterial({ vertexColors: true }); MATS.glow.userData = { cast: false, receive: false };   // lamps and lit rooms: the vertex colour is the light
  // what stands far off: its own colour under the day's light, sunk into the horizon's tone by the share in aux
  MATS.far = new THREE.ShaderMaterial({ vertexColors: true, uniforms: { uSunDir: U.uSunDir, uBright: U.uBright },
    vertexShader: 'attribute float aux; varying vec3 vC; varying float vH; varying vec3 vW; void main(){ vC = color; vH = aux; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'uniform vec3 uSunDir; uniform float uBright; varying vec3 vC; varying float vH; varying vec3 vW; void main(){ vec3 d = normalize(vW - cameraPosition); float ts = clamp(dot(normalize(d.xz + vec2(1e-5)), normalize(uSunDir.xz)) * 0.5 + 0.5, 0.0, 1.0); vec3 hz = mix(vec3(0.56, 0.6, 0.65), mix(vec3(0.2, 0.225, 0.27), vec3(1.0, 0.9, 0.74), pow(ts, 2.0)), uBright); vec3 own = vC * mix(0.6, mix(1.5, 0.3, ts), uBright); gl_FragColor = vec4(mix(own, hz, vH), 1.0); }' });
  MATS.far.userData = { cast: false, receive: false };
  // ground kinds: [dry roughness, wet roughness, wet share of dry colour, hollow depth], [grit, crown drying, plane lift, gutter fill]
  const ws = DATA.light.wet_street[2];
  mk('asphalt', { tex: T.asphalt, ground: { a: [0.9, 0.3, ws.albedo_share_of_dry.asphalt, 0.37], b: [1.3, 1.0, 0, 0.5] }, macro: L.asphalt.macro, nscale: 1.4 });
  mk('flags', { tex: T.flags, ground: { a: [0.85, 0.34, ws.albedo_share_of_dry.paving, 0.33], b: [1.2, 0.6, 0.115, 0.3] }, macro: [0.1, 0.1, 0.4, 0.15], nscale: 1.0 });
  mk('setts', { tex: T.setts, ground: { a: [0.85, 0.32, 0.6, 0.35], b: [1.3, 0.5, 0, 0.4] }, macro: [0.14, 0.1, 0.4, 0.2], nscale: 1.4 });
  mk('deck', { tex: T.planks, ground: { a: [0.82, 0.3, 0.5, 0.36], b: [1.3, 0.5, 0, 0.3] }, macro: [0.16, 0.1, 0.5, 0.25], nscale: 1.5 });
  for (const k of ['asphalt', 'flags', 'setts', 'deck']) { MATS[k].userData.cast = false; MATS[k].userData.layer = 'ground'; }
  // road paint lies in the same puddles as the road under it, worn through in chips
  mk('marking', { tex: { map: T.fine.map, nrm: T.asphalt.nrm }, ground: { a: [0.7, 0.3, 0.8, 0.37], b: [1.0, 1.0, 0, 0.5] }, macro: L.asphalt.macro, nscale: 0.8, chip: 0.36, offset: -2 });
  MATS.marking.userData.cast = false; MATS.marking.userData.layer = 'ground'; MATS.marking.userData.order = 2;
}
