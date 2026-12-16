// Builds: 5.12.1 5.12.3 5.12.5 5.12.6 (LOOK-1: the one patch every lit material of the map town carries).
// The method is F01's (production/lane/blueprint/look/F01-fable-quay-street/src/50-materials.js: GLSL_COMMON,
// GLSL_SURF_A, GLSL_SURF_R, GLSL_BEADS, GLSL_GROUND_PARS, GLSL_GROUND_A, GLSL_GROUND_REFL, GLSL_SHADOW, makeMat), which
// took it from Saltline's material and ground modules, set on the game's own state and data:
//   - every material is three's standard one (5.12.1), patched through onBeforeCompile;
//   - walls, roofs and things: world-space variation that breaks the tile, a dirt film in wide patches, soot under
//     ledges, the foot of every standing piece darkened (its foot is baked with the piece: grimeBake, or the
//     builder's g0), and the rain: upward faces wet whole, upright ones in streaks, a splash band at the foot,
//     saturation up then darkening, roughness down, beads on paint. Dry under cover (the sheltered boxes);
//   - the ground kinds (asphalt, flags, setts, the deck, road paint): hollows from world-space noise plus the gutter
//     share baked in the vertices say where water stands at the street's puddle level; from damp through soaked and
//     a film to a mirror, each step smoother and darker (the ladder), rain rings in it, and the street's own mirror
//     read at the pixel by its roughness (effects.js draws the mirror);
//   - the light: the game's own sky light and key (three's lights) for the diffuse part; the sky's picture for
//     what a surface mirrors (a smooth dome: SKY_GLSL); the town's lamp light at night from one map of the lamp pools (maptown.js bakes it);
//     a room behind glass carries its own light;
//   - soft shadows: three's own shadow read is replaced by a blocker search and a disc filter whose width grows
//     with the blocker's distance (softShadows()).
// Every number is a row of data/look.json (each material's macro row, wet row and ground rows; look.wet_*,
// look.shadow_*). The wetness view and the sunlit view (LEDGER.wet({ view })) are drawn here.
// Presentation only: it reads no clock but the picture's own time, and no chance.
import { THREE, U, CLOUD_PARS, cloudLights } from './core.js';
import { lookNum, lookMacro, lookWetRow, lookGround } from './look.js';

const MIN_PIECE_M = lookNum('look.grime_min_piece_m'),
  FOOT_RGB = lookNum('look.grime_contact_rgb'),
  PIECE_TINT = lookNum('look.grime_piece_tint'),
  SHELTER = lookNum('look.wet_shelter'),
  LAMP_K = lookNum('look.lamp_surface'),
  ROOM_DIM = lookNum('look.room_glow')[4],
  NOISE_AA = lookNum('look.noise_aa');
const frac = (v) => v - Math.floor(v);

// One piece, before it is merged with others: its foot (its lowest point), its own tint (from where it stands, so
// the same every load) and whether it stands (ground surfaces and low pieces take no foot band).
export function grimeBake(geo, standing = true) {
  if (!geo || !geo.attributes || !geo.attributes.position) return geo;
  // a geometry that already carries its bake, thing by thing (dressbuilder.js), keeps it
  if (geo.userData && geo.userData.grimeBaked && geo.attributes.aGrime) return geo;
  geo.computeBoundingBox();
  const b = geo.boundingBox,
    n = geo.attributes.position.count,
    a = new Float32Array(n * 3),
    tint = frac(Math.sin(b.min.x * 12.9898 + b.min.z * 78.233 + b.max.y * 37.719 + b.max.x * 4.581) * 43758.5453) * 2 - 1,
    stands = standing && b.max.y - b.min.y > MIN_PIECE_M ? 1 : 0;
  for (let i = 0; i < n; i++) {
    a[i * 3] = b.min.y;
    a[i * 3 + 1] = tint;
    a[i * 3 + 2] = stands;
  }
  geo.setAttribute('aGrime', new THREE.BufferAttribute(a, 3));
  return geo;
}

const PARS_V = 'attribute vec3 aGrime;\nattribute float aux;\nvarying vec3 vGp;\nvarying vec3 vGn;\nvarying vec4 vGr;';
const MAIN_V = `{ vec4 gp_ = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  gp_ = instanceMatrix * gp_;
#endif
  vGp = (modelMatrix * gp_).xyz;
  vGn = normalize(mat3(modelMatrix) * objectNormal);
  vGr = vec4(transformed.y - aGrime.x, aGrime.y, aGrime.z, aux); }`;
// The sky as what a surface mirrors (5.12.1): a smooth dome from the frame's own tones, read by direction and
// widened by roughness. uSkyA and uSkyB: the horizon away from the key and toward it (one tone on the grey day, the
// departing rain's slate and the low sun's side in a spell); uSkyT: overhead; uSkyG: what lies under the horizon;
// uSkyDir: the key's bearing on the ground. No picture of the sky is taken for it: three's own blurred set is drawn
// through a lens, and a test's fixed view takes every lens over (harness/reads view), which left the harbour black
// after any change of weather under a fixed view. The level ground's mirror still holds the sky itself, clouds and all.
export const SKY_GLSL = `uniform vec3 uSkyA; uniform vec3 uSkyB; uniform vec3 uSkyT; uniform vec3 uSkyG; uniform vec2 uSkyDir;
vec3 qSky(vec3 d, float r){
  float h = d.y, ts = clamp(dot(normalize(d.xz + vec2(1e-5)), uSkyDir) * 0.5 + 0.5, 0.0, 1.0);
  vec3 hor = mix(uSkyA, uSkyB, ts * ts * (1.0 - 0.6 * r));
  vec3 up = mix(hor, uSkyT, pow(clamp(h, 0.0, 1.0), 0.5 + 0.4 * r));
  vec3 c = mix(uSkyG, up, smoothstep(-0.08 - 0.6 * r, 0.04 + 0.5 * r, h));
  return mix(c, (uSkyA + uSkyB + uSkyT) * 0.26 + uSkyG * 0.22, r * r); }
`;
// what every patched material knows. uMirrorCut: while the street's mirror is drawn (x), a piece that stood under the
// mirror's level is left out (y), and a height is read the right way up again (z: twice the level).
const COMMON_F = `uniform float uWet; uniform float uPuddle; uniform float uRain; uniform float uDry; uniform float uTime; uniform float uInside; uniform float uSpecK; uniform float uView;
uniform sampler2D tRand; uniform vec4 uWetP; uniform vec4 uMacro; uniform vec3 uFoot; uniform float uTint; uniform vec3 uMirrorCut;
uniform sampler2D uTownLamp; uniform vec4 uTownLampBox; uniform vec4 uTownLampOn; uniform vec3 uSodiumNow; uniform vec3 uShopCol; uniform vec4 uLampK;
uniform vec3 uSheltLo[8]; uniform vec3 uSheltHi[8]; uniform vec2 uSheltK; uniform float uRoomK; uniform float uEnvK; uniform float uGlareCap;
varying vec3 vGp; varying vec3 vGn; varying vec4 vGr;
${SKY_GLSL}
float qWetOut = 0.0;
#ifndef Q_SUN_SEEN
#define Q_SUN_SEEN
float qSunSeen = 1.0;
#endif
// LOOK-1c: the noise is band-limited by the pixel's footprint (clamping, the procedural texture's own anti-aliasing):
// where one of its cells grows toward a pixel (cells a pixel from QAA.x to QAA.y) it fades to its mean, since past that
// it can only alias into pixel-sized speckle (the road's grain, the walls' streaks, the fbm's fine octaves)
const vec2 QAA = vec2(${NOISE_AA[0].toFixed(3)}, ${NOISE_AA[1].toFixed(3)});
float qAA(vec2 p){ vec2 w = fwidth(p); return 1.0 - smoothstep(QAA.x, QAA.y, max(w.x, w.y)); }
float qn(vec2 p){ float k = qAA(p); vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(0.5, texture2D(tRand, (i + f + 0.5) / 256.0).r, k); }
float qn2(vec2 p){ float k = qAA(p); vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(0.5, texture2D(tRand, (i + f + 0.5) / 256.0).g, k); }
float qfbm(vec2 p){ return qn(p) * 0.5 + qn2(p * 2.03 + 17.0) * 0.25 + qn(p * 4.1 + 5.0) * 0.15 + qn2(p * 8.3 + 9.0) * 0.1; }
float qY(){ return uMirrorCut.x > 0.5 ? uMirrorCut.z - vGp.y : vGp.y; }
// dry under cover (5.12.1): inside a sheltered box the wetness falls to its share, with a soft edge
float qCover(vec3 p){ float c = 1.0;
  for (int i = 0; i < 8; i++) { vec3 d = max(uSheltLo[i] - p, p - uSheltHi[i]); c = min(c, mix(uSheltK.x, 1.0, smoothstep(-uSheltK.y, 0.0, max(d.x, max(d.y, d.z))))); }
  return c; }
// the town's lamps at night: the pools' light read from one map (red: the sodium lamps; green: what lit shop fronts
// throw on the pavement; blue: the ground's height there, so nothing above a lamp is lit by it)
vec3 qLamp(vec3 p, vec3 n){
  vec4 l = texture2D(uTownLamp, (p.xz + n.xz * uLampK.x - uTownLampBox.xy) * uTownLampBox.zw);
  float h = p.y - l.b * 16.0, up = max(n.y, 0.0);
  float sod = l.r * uTownLampOn.x * (1.0 - smoothstep(uLampK.y, uLampK.z, h)) * mix(uLampK.w, 1.0, up);
  float shop = l.g * uTownLampOn.y * (1.0 - smoothstep(2.4, 4.0, h)) * mix(0.5, 1.0, up);
  return (uSodiumNow * sod + uShopCol * shop) * (1.0 - uInside); }
`;
// albedo for walls, props and everything that is not ground
const SURF_A = `if (uMirrorCut.x > 0.5 && vGp.y > uMirrorCut.y) discard;
  vec3 qN = normalize(vGn); if (uMirrorCut.x > 0.5) qN.y = -qN.y;
  float qUp = smoothstep(0.15, 0.85, qN.y), qExpo = smoothstep(-0.4, 0.0, qN.y);
  vec2 qPl = abs(qN.y) > 0.6 ? vGp.xz : vec2(dot(vGp.xz, vec2(0.83, 0.56)), qY());
  float qMac = qfbm(qPl * uMacro.z + 3.0), qMac2 = qfbm(qPl * uMacro.z * 0.31 + 41.0);
  float qStreak = qn(vec2(qPl.x * 9.0, qPl.y * 0.42 + 2.0)) * 0.65 + qn2(vec2(qPl.x * 31.0, qPl.y * 1.3)) * 0.35;
  float qLow = smoothstep(0.6, 0.02, vGr.x + (qMac - 0.5) * 0.3) * (1.0 - qUp) * vGr.z;
  diffuseColor.rgb *= 1.0 + (qMac - 0.5) * 2.0 * uMacro.x + uTint * vGr.y;
  // grime: a dirt film in wide patches, soot hanging under ledges, and the foot of every wall darkened
  float qFilm = uMacro.w * (0.35 * smoothstep(0.35, 0.8, qMac2) + 0.25 * (1.0 - qUp) * smoothstep(0.45, 0.9, qStreak));
  diffuseColor.rgb *= 1.0 - qFilm; diffuseColor.rgb *= mix(vec3(1.0), uFoot, qLow * (0.4 + uMacro.w));
  float qWetK = uWet * (1.0 - uInside) * qExpo * qCover(vec3(vGp.x, qY(), vGp.z)) * mix(uWetP.z * (0.35 + 1.1 * qStreak) + qLow * 0.5, 0.75 + 0.5 * qMac, qUp);
  qWetK = clamp(qWetK * (1.0 - uDry * (0.25 + 0.5 * qMac2)), 0.0, 1.0);
  qWetOut = qWetK;
  float qLum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
  diffuseColor.rgb = max(mix(vec3(qLum), diffuseColor.rgb, 1.0 + 0.5 * qWetK * uWetP.x), 0.0) * (1.0 - uWetP.x * qWetK);`;
const SURF_R = `roughnessFactor *= 1.0 + (qMac - 0.5) * 2.0 * uMacro.y;
  roughnessFactor = clamp(mix(roughnessFactor, roughnessFactor * uWetP.y, qWetK), 0.04, 1.0);`;
// rain beads on paint and glass: tiny bright points that fade with distance
const BEADS = `{ float qd = length(cameraPosition - vGp); float qb = uWetP.w * qWetK * (1.0 - smoothstep(6.0, 16.0, qd)) * qAA(vGp.xy * 170.0) * qAA(vGp.zy * 170.0);
    if (qb > 0.01) { vec3 qp = vGp * 170.0; float b1 = texture2D(tRand, (qp.xy + qp.z * 0.37) / 256.0).b; float b2 = texture2D(tRand, (qp.zy * 1.7 + qp.x * 0.61) / 256.0).a;
      float bead = smoothstep(0.86, 0.95, b1 * 0.6 + b2 * 0.4); roughnessFactor = mix(roughnessFactor, 0.05, bead * qb); } }`;
// ground: a height of hollows says where water stands; from dry through damp, soaked and a film to a mirror, each
// step smoother and darker (the ladder), with rain rings in it
const GROUND_PARS = `uniform sampler2D tRefl; uniform vec2 uReflPx; uniform mat4 uReflVP; uniform float uReflOn; uniform float uReflY; uniform vec4 uMirK;
uniform vec4 uGlintP[6]; uniform vec3 uGlintCol; uniform vec2 uGlintCone;
uniform vec4 uGnd;   // dry roughness, wet roughness, wet share of dry colour, how deep the hollows run
uniform vec4 uGnd2;  // grit in the normal, crown drying, plane lift for the mirror, how much the kerb gutter fills
uniform vec4 uFilmK; // the rain's film (look.rain_film): its share, the rain at which it is whole, its roughness, what it gives back looking straight down
uniform vec4 uFilmK2; // its thinnest on the crowns, the share of the surface's relief it takes, how much sharper it reads the mirror, how far it takes the darkening to the full wet figure
uniform float uSkyMir;
uniform float uGndDark; // SC6 slice 8: extra darkening of damp ground (look.wet_ground_dark)
float gRough, gPud, gSoak, gFilm, gDist, gRainF; vec2 gN;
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
const GROUND_A = `vec2 gx = vec2(vGp.x, -vGp.z); gDist = length(cameraPosition - vGp);
  float gCov = qCover(vGp) * (1.0 - uInside), gOpen = smoothstep(0.5, 0.95, gCov);
  float gMac = qfbm(gx * uMacro.z + 3.0), gMac2 = qfbm(gx * 0.11 + 31.0), gFine = qn(gx * 9.0), gGrain = qn2(gx * 43.0);
  diffuseColor.rgb *= 1.0 + (gMac - 0.5) * 2.0 * uMacro.x;
  // patched and worn: darker repairs and oil along the wheel tracks, paler where traffic has polished it
  float gPatch = smoothstep(0.62, 0.66, qfbm(gx * 0.19 + 70.0)) * uMacro.w; diffuseColor.rgb *= 1.0 - 0.3 * gPatch;
  float gOil = smoothstep(0.72, 0.9, qfbm(gx * vec2(0.9, 0.23) + 11.0)) * uMacro.w; diffuseColor.rgb *= 1.0 - 0.35 * gOil;
  // hollows: wide dips, smaller pits, the gutter along a kerb (carried in the vertices), the shore broken by fine noise
  float gHol = gMac2 * 0.55 + qn(gx * 0.47 + 9.0) * 0.3 + qn2(gx * 1.9) * 0.15;
  float gLvl = uPuddle * uGnd.w + vGr.w * uGnd2.w * (0.35 + 0.65 * uPuddle);
  float depth = gLvl - gHol + (gFine - 0.5) * 0.05 + (gGrain - 0.5) * 0.02;
  float flatK = smoothstep(0.985, 0.999, abs(normalize(vGn).y)); // level ground, whichever way its faces were wound
  gPud = smoothstep(0.0, 0.03, depth) * flatK * step(0.001, uPuddle) * gOpen;
  float deep = smoothstep(0.0, 0.2, depth);
  gSoak = smoothstep(-0.07 - 0.1 * gMac, 0.0, depth) * flatK * step(0.001, uPuddle) * gOpen;
  float fringe = smoothstep(-0.5, -0.02, depth);
  // drying: in a bright spell the crowns dry first, in patches, and the hollows stay dark
  float dryP = uDry * smoothstep(0.25, 0.6, gMac * 0.6 + gMac2 * 0.5 - fringe * 0.55 + uGnd2.y * (1.0 - vGr.w) * 0.25);
  float damp = clamp(uWet * gCov * (0.8 + 0.2 * gMac) * (1.0 - dryP), 0.0, 1.0);
  qWetOut = max(damp, gPud);
  gRainF = uFilmK.x * smoothstep(0.0, uFilmK.y, uRain) * gOpen * smoothstep(0.3, 0.7, damp) * mix(uFilmK2.x, 1.0, smoothstep(0.3, 0.75, fringe * 0.6 + gMac2 * 0.5 + (gMac - 0.5) * 0.3));
  gFilm = clamp(gSoak * (1.0 - smoothstep(0.35, 0.95, gGrain + (1.0 - gSoak) * 0.6)), 0.0, 1.0);
  { float gL = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = max(mix(vec3(gL), diffuseColor.rgb, 1.0 + 0.5 * damp * (1.0 - uGnd.z)), 0.0); }
  diffuseColor.rgb *= mix(1.0, uGnd.z, mix(damp * 0.85 + 0.15 * damp * fringe, 1.0, gRainF * gRainF * uFilmK2.w));
  diffuseColor.rgb *= mix(1.0, 0.62, gSoak);
  diffuseColor.rgb *= mix(1.0, uGndDark, clamp(damp * (0.85 + 0.15 * gRainF), 0.0, 1.0));
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(0.7, 0.35, deep) + vec3(0.004, 0.006, 0.0065) * deep, gPud);
  gRough = mix(uGnd.x, uGnd.y, smoothstep(0.15, 0.85, damp)) + (gGrain - 0.5) * 0.2 * (1.0 - damp * 0.5) + (gMac - 0.5) * 0.14 - gOil * 0.12;
  gRough = mix(gRough, 0.16 + (gGrain - 0.5) * 0.1, gSoak * 0.9);
  gRough = mix(gRough, 0.11, gFilm * 0.8);
  // LOOK-1b (the grey day): while rain falls the open ground between the puddles carries a film of water, thinner on
  // the crowns and whole toward the hollows. It is smoother than damp road metal and gives the street's mirror back
  // whole, as soaked ground does, but keeps most of the surface's own relief (the planks, the setts). Once the rain is
  // off it drains: the ground between the puddles goes back to damp (the bright spell is drawn as before).
  gRough = mix(gRough, uFilmK.z + (gGrain - 0.5) * 0.06 + (gMac - 0.5) * 0.1, gRainF);
  gRough += smoothstep(12.0, 90.0, gDist) * 0.05;
  gRough = mix(clamp(gRough, 0.07, 1.0), 0.045, gPud);
  gN = vec2(0.0);
  if (gPud + gFilm > 0.004) {
    float rf = 1.0 - smoothstep(12.0, 40.0, gDist); vec2 rip = vec2(0.0);
    if (rf > 0.0 && uRain > 0.01) { vec2 g2 = vec2(0.8 * gx.x - 0.6 * gx.y, 0.6 * gx.x + 0.8 * gx.y); vec2 r2 = gRing(g2, uTime * 0.87, 1.31, 2.0);
      rip = gRing(gx, uTime, 0.83, 1.0) + vec2(0.8 * r2.x + 0.6 * r2.y, -0.6 * r2.x + 0.8 * r2.y) * 0.9 + gRing(gx.yx, uTime * 1.13, 0.57, 3.0).yx * 0.6;
      rip *= rf * (0.3 + 0.7 * uRain) * 0.3 * smoothstep(0.0, 0.08, depth); }
    vec2 wv = texture2D(tRand, gx * 0.13 / 6.0 + 0.3).ba - 0.5;
    gN = (rip + wv * 0.012 * (0.4 + 0.6 * deep)) * (gPud + gFilm * 0.2);
  }`;
// the street's own mirror: the turned-over street as the same lens sees it, so a point of the level ground lies at
// its own pixel of that picture; read wider by roughness, sharper at grazing angles, and pushed by the water's tilt
const GROUND_REFL = `{
    vec3 gV = normalize(cameraPosition - vGp);
    vec4 rclip = uReflVP * vec4(vGp.x, uReflY + uGnd2.z, vGp.z, 1.0); vec2 ruv = rclip.xy / max(rclip.w, 1e-4) * 0.5 + 0.5;
    vec3 gWn = inverseTransformDirection(normal, viewMatrix);
    float dk = uMirK.x / (1.0 + gDist * 0.07);
    ruv += clamp(vec2(dot(gWn, cameraRight()), dot(gWn.xz, normalize(-gV.xz + vec2(1e-5)))) * dk, vec2(-0.12), vec2(0.12));
    float r = material.roughness, graz = pow(1.0 - clamp(gV.y, 0.0, 1.0), 5.0);
    // LOOK-1b: what wet ground mirrors stands toward the level the sky lights the street by (look.rain_film) where the
    // eye looks down on it; where it looks along the ground, which gives nearly all of it back, it stands at its own
    // picture's level, so a far road is never lighter than the sky over it
    float gSk = mix(uSkyMir, 1.0, graz); radiance *= gSk;
    float lodP = clamp(r * 9.5 - 0.45, 0.0, 6.5) + 0.6, lodD = clamp(2.6 + r * 6.5 - 3.4 * graz, 1.6, 7.5);
    float lod = mix(mix(lodD, min(lodD, 2.2 + r * 5.0), gSoak), lodP, gPud);
    lod = mix(lod, min(lod, uFilmK2.z + r * 5.0), gRainF);
    vec2 st = vec2(0.0, r * 0.11 + (1.0 - gPud) * 0.04), lo = vec2(0.002), hi = vec2(0.998);
    vec3 pr = textureLod(tRefl, clamp(ruv, lo, hi), lod).rgb * 0.5 + textureLod(tRefl, clamp(ruv + st, lo, hi), lod + 0.6).rgb * 0.25 + textureLod(tRefl, clamp(ruv - st * 0.6, lo, hi), lod + 0.6).rgb * 0.25;
    pr = min(pr * gSk, vec3(uMirK.z));
    float lvl = 1.0; // SC6 slice 7: the ground anywhere above the plane reflects (F01's flags and road on the hill)
    // wet road metal between the puddles gives the street back broken by its own grain and by a share; standing
    // water gives it back whole
    float still = max(max(gPud, gSoak), gRainF); // LOOK-1b: the rain's film gives the mirror back whole too
    pr *= mix(0.55 + 0.9 * gGrain, 1.0, still);
    float pw = mix((1.0 - smoothstep(0.5, 0.9, r)) * uMirK.y, 1.0, still) * uReflOn * lvl;
    radiance = mix(radiance * mix(uMirK.y, 1.0, still), pr, pw);
  }`;
// the nearest lanterns' own light on the ground's sheen by night (5.12.8: wet ground holds the lamps' reflections):
// each lantern a point at its height, its highlight three's own (so on a wet road it draws out toward the eye)
const GLINTS = `  if (uTownLampOn.x > 0.01) { PhysicalMaterial gm = material; gm.roughness = max(material.roughness, 0.13);
    for (int i = 0; i < 6; i++) { vec3 lw = uGlintP[i].xyz - vGp; float d2 = dot(lw, lw), di = inversesqrt(d2 + 1e-4);
      float cone = smoothstep(uGlintCone.y, uGlintCone.x, lw.y * di) * uGlintP[i].w;
      if (cone > 0.001) { vec3 lv = normalize(mat3(viewMatrix) * lw);
        reflectedLight.directSpecular += uGlintCol * (uTownLampOn.x * cone * saturate(dot(geometryNormal, lv)) / (d2 + 0.4)) * BRDF_GGX(lv, geometryViewDir, geometryNormal, gm); } } }`;
// LOOK-1c: geometric specular anti-aliasing (Kaplanyan and others 2016, Tokuyoshi and Kaplanyan 2019, as recalled, not
// fetched): the spread of the shading normal across the pixel, from its screen derivatives, is added to the GGX
// roughness squared, clamped (look.specular_aa: twice the filter's variance, the clamp). The setts, the planks, the
// relief the rain's film keeps and the mirror read by roughness then cannot sparkle pixel by pixel where their relief
// is finer than a pixel; near to, where the normal is smooth across a pixel, nothing changes.
const SPEC_AA_K = lookNum('look.specular_aa');
const SPEC_AA = `\n  { vec3 qdx = dFdx(normal), qdy = dFdy(normal); float qa = material.roughness * material.roughness;
    qa = qa * qa + min(${SPEC_AA_K[0].toFixed(3)} * (dot(qdx, qdx) + dot(qdy, qdy)), ${SPEC_AA_K[1].toFixed(3)}); material.roughness = min(1.0, sqrt(sqrt(qa))); }`;
const CAM_RIGHT = 'vec3 cameraRight(){ return normalize(vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0])); }';
// the views (LEDGER.wet({ view })): 1 the wetness applied at the pixel, as an untoned grey; 2 white where the sun
// reaches the surface directly, black where it does not
const VIEW_F = `if (uView > 0.5) { float qv = qWetOut;
    #if NUM_DIR_LIGHTS > 0
    if (uView > 1.5) qv = step(0.5, qSunSeen) * step(0.02, dot(normalize(normal), directionalLights[0].direction));
    #else
    if (uView > 1.5) qv = 0.0;
    #endif
    gl_FragColor = vec4(vec3(qv), 1.0); }`;

const SKY_R = '\n#ifndef USE_ENVMAP\n  { vec3 qR = reflect(-geometryViewDir, geometryNormal); qR = inverseTransformDirection(normalize(mix(qR, geometryNormal, material.roughness * material.roughness)), viewMatrix); if (uMirrorCut.x > 0.5) qR.y = -qR.y; radiance = qSky(qR, material.roughness) * uEnvK; }\n#endif';
const ALL = []; // every patched material, for the look's switches and the wet read
export const surfaces = () => ALL;
const SHARED = ['uSkyMir', 'uGlareCap', 'uSkyA', 'uSkyB', 'uSkyT', 'uSkyG', 'uSkyDir', 'uGlintP', 'uGlintCol', 'uGlintCone', 'uWet', 'uPuddle', 'uRain', 'uDry', 'uTime', 'uInside', 'uSpecK', 'uView', 'tRand', 'uMirrorCut', 'uTownLamp', 'uTownLampBox', 'uTownLampOn', 'uSodiumNow', 'uShopCol', 'uSheltLo', 'uSheltHi', 'uCloudShade', 'uCloudK', 'uSunDirW', 'tRefl', 'uReflPx', 'uReflVP', 'uReflOn'];

// A material with its rows (by name; the default rows where the data names none for it). o: ground (a ground kind:
// the row's ground numbers), glass (a see-through pane: its share), room (a room behind glass: lit by its own light,
// 'shut' or 'open' by night), chip (road paint worn through), kind (what the wet read calls it), indoor (a room's
// own material: no wet row). The material must be three's standard or physical one.
export function grimed(mat, name = 'default', o = {}) {
  const row = lookMacro(name),
    wet = o.indoor || o.room ? [0, 1, 0, 0] : lookWetRow(name),
    gnd = o.ground ? lookGround(name) : null;
  if (o.ground && !gnd) throw new Error('data/look.json: material ' + name + ' has no ground rows');
  mat.userData.macro = row;
  mat.userData.row = name;
  mat.userData.wetRow = o.indoor || o.room ? null : wet;
  mat.userData.outdoor = !(o.indoor || o.room);
  mat.userData.wetKind = o.kind || (gnd ? name : 'default');
  if (gnd) mat.userData.ground = true;
  if (mat.shadowSide == null) mat.shadowSide = THREE.DoubleSide;
  const own = (mat.userData.uniforms = {
    uMacro: { value: new THREE.Vector4(row[0], row[1], row[2], row[3]) },
    uWetP: { value: new THREE.Vector4(wet[0], wet[1], wet[2], wet[3]) },
    uFoot: { value: new THREE.Vector3(...FOOT_RGB) },
    uTint: { value: PIECE_TINT },
    uSheltK: { value: new THREE.Vector2(SHELTER[0], SHELTER[1]) },
    uLampK: { value: new THREE.Vector4(LAMP_K[0], LAMP_K[1], LAMP_K[2], LAMP_K[3]) },
    uRoomK: { value: 0 },
    uEnvK: { value: 1 },
  });
  if (gnd) {
    own.uGnd = { value: new THREE.Vector4(...gnd.a) };
    own.uGnd2 = { value: new THREE.Vector4(...gnd.b) };
    own.uReflY = { value: lookNum('look.wet_mirror')[0] };
    own.uMirK = { value: new THREE.Vector4(...lookNum('look.mirror_read')) };
    own.uGndDark = { value: lookNum('look.wet_ground_dark') };
    const film = lookNum('look.rain_film');
    own.uFilmK = { value: new THREE.Vector4(film[0], film[1], film[2], film[3]) };
    own.uFilmK2 = { value: new THREE.Vector4(film[4], film[5], film[6], film[8]) };
  }
  mat.onBeforeCompile = (sh) => {
    for (const k of SHARED) sh.uniforms[k] = U[k];
    Object.assign(sh.uniforms, own);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + PARS_V).replace('#include <project_vertex>', '#include <project_vertex>\n' + MAIN_V);
    let f = sh.fragmentShader
      .replace('#include <common>', '#include <common>\n' + COMMON_F + CLOUD_PARS + '\n' + (gnd ? GROUND_PARS + CAM_RIGHT : ''))
      .replace('#include <lights_fragment_begin>', cloudLights('vGp'));
    if (gnd) {
      f = f
        .replace('#include <color_fragment>', '#include <color_fragment>\n' + GROUND_A)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRough;' + (o.chip ? '\n  { float qc = qfbm(gx * 2.3 + 7.0) * 0.62 + qn(gx * 11.0) * 0.26 + qn2(gx * 29.0) * 0.12; if (qc < ' + o.chip.toFixed(3) + ' * (0.8 + 0.4 * gMac2)) discard; }' : ''))
        .replace(
          '#include <normal_fragment_maps>',
          '#include <normal_fragment_maps>\n  { vec3 gW = inverseTransformDirection(normal, viewMatrix); float gk = 1.0 - max(gPud, max(gFilm * 0.75, gRainF * uFilmK2.y)); gW = normalize(vec3(gW.x * gk * uGnd2.x - gN.x, gW.y, gW.z * gk * uGnd2.x + gN.y)); gW = normalize(mix(gW, vec3(-gN.x, 1.0, gN.y), gPud)); normal = normalize((viewMatrix * vec4(gW, 0.0)).xyz); }',
        )
        .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n  material.specularColor = mix(material.specularColor, vec3(uFilmK.w), gRainF); material.specularColor = mix(material.specularColor, vec3(uMirK.w), max(gPud, gSoak * 0.5)); material.specularColorBlended = mix(material.specularColor, diffuseColor.rgb, metalnessFactor);' + SPEC_AA)
        .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n  iblIrradiance = vec3(0.0);' + SKY_R + '\n' + GROUND_REFL);
    } else {
      f = f
        .replace('#include <color_fragment>', '#include <color_fragment>\n' + SURF_A + (o.chip ? '\n  { float qc = qfbm(vGp.xz * 7.0) * 0.6 + qn(vGp.xz * 41.0) * 0.4; if (qc < ' + o.chip.toFixed(3) + ') discard; }' : ''))
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + SURF_R + (wet[3] > 0 ? '\n' + BEADS : ''))
        .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>' + SPEC_AA)
        .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n  iblIrradiance = vec3(0.0);' + SKY_R);
      // a room behind glass takes no sky light of its own account: it carries its own light (look.room_glow)
      // (seen from the street it stands in the building's own shade: uRoomDim of the light out of doors)
      if (o.room) f = f.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  totalEmissiveRadiance += diffuseColor.rgb * uRoomK * (1.0 - uInside);\n  diffuseColor.rgb *= mix(' + ROOM_DIM.toFixed(3) + ', 1.0, uInside);');
      if (o.glass) f = f.replace('#include <opaque_fragment>', '#include <opaque_fragment>\n  gl_FragColor = vec4(totalSpecular + totalEmissiveRadiance + totalDiffuse * ' + (o.glass * 0.22).toFixed(3) + ', ' + o.glass.toFixed(3) + ');');
    }
    // the lamps' light by night on what the surface gives back, and the key's own highlight by its share, held under
    // the glare's cap as the harbour's is (look.glare_cap: glare reads as glare and is not blown white, C5b-O6)
    f = f.replace(
      '#include <lights_fragment_end>',
      '#include <lights_fragment_end>\n  reflectedLight.directSpecular = min(reflectedLight.directSpecular * uSpecK, vec3(uGlareCap));\n  reflectedLight.directDiffuse += material.diffuseContribution * RECIPROCAL_PI * qLamp(vec3(vGp.x, qY(), vGp.z), ' + (gnd ? 'vec3(0.0, 1.0, 0.0)' : 'normalize(vGn) * vec3(1.0, uMirrorCut.x > 0.5 ? -1.0 : 1.0, 1.0)') + ');' + (gnd ? '\n' + GLINTS : ''),
    );
    sh.fragmentShader = f.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n  ' + VIEW_F);
  };
  mat.customProgramCacheKey = () => 'L1c' + name + (gnd ? 'G' : 'S') + (o.chip || 0) + (o.glass || 0) + (o.room ? 'R' : '') + wet[3];
  if (o.glass) {
    mat.transparent = true;
    mat.blending = THREE.CustomBlending;
    mat.blendSrc = THREE.OneFactor;
    mat.blendDst = THREE.OneMinusSrcAlphaFactor;
    mat.depthWrite = false;
  }
  if (o.room) mat.userData.room = o.room;
  ALL.push(mat);
  return mat;
}
// a room behind glass carries its own light: by day, and by night shut or open (effects.js sets them each frame)
export function roomGlow(shut, open) {
  for (const m of ALL) if (m.userData.room) m.userData.uniforms.uRoomK.value = m.userData.room === 'open' ? open : shut;
}
// how much of the sky every patched material mirrors: its own share (userData.env, 1 where none is set) times the
// frame's (the diffuse sky light is the game's own)
export function surfaceEnv(share) {
  for (const m of ALL) m.userData.uniforms.uEnvK.value = (m.userData.env == null ? 1 : m.userData.env) * share;
}
// the mean of a colour map as the wet albedo test reads it (linear, Rec. 709), for a ground material's calibrated
// dry albedo (5.3.2): the material's own colour is set so that colour times map is the data's figure
export function calibrate(mat, target) {
  const img = mat.map && mat.map.image;
  if (!img || !img.width) return mat;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0, 64, 64);
  const d = x.getImageData(0, 0, 64, 64).data,
    lin = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  let s = 0;
  for (let i = 0; i < d.length; i += 4) s += 0.2126 * lin(d[i] / 255) + 0.7152 * lin(d[i + 1] / 255) + 0.0722 * lin(d[i + 2] / 255);
  const k = target / (s / (d.length / 4));
  mat.color.setRGB(k, k, k);
  return mat;
}

// 5.12.6: three's own shadow read (the plain depth compare of its basic shadow map) is replaced by soft shadows: a
// blocker search, then a disc filter whose width grows with the blocker's distance, the disc turned by the pixel so
// the taps never line up. Every material that takes a shadow reads it so (people and cars too), so the numbers are
// written into the read itself: the shadow box's width, height and depth in metres, and the penumbra (a metre of
// blocker distance, its least and its most in metres) tight and wide; the light's own radius (0 to 1) says where
// between the two it stands (the bright spell's sun 0, the grey day's soft key 1). qSunSeen keeps the last answer
// for the sunlit view.
const shadowRead = (box, tight, wide) => `
#ifndef Q_SUN_SEEN
#define Q_SUN_SEEN
float qSunSeen = 1.0;
#endif
const vec3 qShBox = vec3(${box.map((v) => v.toFixed(3)).join(', ')});
float qIGN(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
vec2 qVogel(int i, int n, float phi){ float r = sqrt((float(i) + 0.5) / float(n)), th = float(i) * 2.39996323 + phi; return r * vec2(cos(th), sin(th)); }
float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  if (shadowIntensity <= 0.0) { qSunSeen = 1.0; return 1.0; }
  shadowCoord.xyz /= shadowCoord.w; vec3 sc = shadowCoord.xyz;
  if (!(sc.x >= 0.0 && sc.x <= 1.0 && sc.y >= 0.0 && sc.y <= 1.0 && sc.z <= 1.0)) { qSunSeen = 1.0; return 1.0; }
  vec3 qPen = mix(vec3(${tight.map((v) => v.toFixed(4)).join(', ')}), vec3(${wide.map((v) => v.toFixed(4)).join(', ')}), clamp(shadowRadius, 0.0, 1.0));
  vec3 dx = dFdx(sc), dy = dFdy(sc); float det = dx.x * dy.y - dx.y * dy.x; vec2 dz = vec2(0.0);
  if (abs(det) > 1e-12) dz = vec2(dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z) / det;
  vec2 texel = 1.0 / shadowMapSize; float maxSlope = 0.003 / max(texel.x, texel.y); dz = clamp(dz, vec2(-maxSlope), vec2(maxSlope));
  float zr = sc.z + shadowBias - (abs(dz.x) * texel.x + abs(dz.y) * texel.y) * 0.35;
  float phi = qIGN(gl_FragCoord.xy) * 6.2831853;
  vec2 searchR = vec2(qPen.z * 0.6) / qShBox.xy; float blk = 0.0, nb = 0.0;
  for (int i = 0; i < 8; i++) { vec2 o = qVogel(i, 8, phi) * searchR; float d = texture2D(shadowMap, sc.xy + o).r; if (d < zr + dot(o, dz)) { blk += d; nb += 1.0; } }
  if (nb < 0.5) { qSunSeen = 1.0; return 1.0; }
  float distM = max(zr - blk / nb, 0.0) * qShBox.z, penM = clamp(distM * qPen.x, qPen.y, qPen.z);
  vec2 filtR = max(vec2(penM) / qShBox.xy, texel * 1.25); float lit = 0.0;
  for (int i = 0; i < 16; i++) { vec2 o = qVogel(i, 16, phi + 1.7) * filtR; lit += step(zr + dot(o, dz), texture2D(shadowMap, sc.xy + o).r); }
  lit /= 16.0;
  vec2 e = min(sc.xy, 1.0 - sc.xy); float fade = smoothstep(0.0, 0.02, min(e.x, e.y));
  qSunSeen = mix(1.0, lit, fade);
  return mix(1.0, qSunSeen, shadowIntensity);
}
`;
// box: [width, height, depth] of the shadow box in metres; tight and wide: [a metre, least, most]
export function softShadows(box, tight, wide) {
  const c = THREE.ShaderChunk.shadowmap_pars_fragment,
    mark = '#else // SHADOWMAP_TYPE_BASIC',
    key = 'float getShadow( sampler2D shadowMap';
  const at = c.indexOf(mark),
    fn = at < 0 ? -1 : c.indexOf(key, at);
  if (fn < 0 || c.includes('qShBox')) return fn >= 0; // the library's chunk has changed: its own read is kept
  THREE.ShaderChunk.shadowmap_pars_fragment = c.slice(0, fn) + shadowRead(box, tight, wide) + '\nfloat getShadowPlain( sampler2D shadowMap' + c.slice(fn + key.length);
  return true;
}

// 5.12.5's S line: every building piece or prop under a root that has no vertex grime or whose material has no macro
// row. Glass, water and light tubes are not pieces (see-through or unlit materials are passed over).
// elsewhere: what else the scene draws that is a surface of the same kinds and stands outside that root (the old
// prototype town, its props, cars, figures), counted by its top group's name, so what is not yet covered shows.
export function surfacesWithout(root, scene) {
  const out = { pieces: 0, without_grime: [], without_macro_row: [], elsewhere: {} };
  if (!root) return out;
  const surface = (o) => o.isMesh && o.material && !o.material.transparent && !o.material.isMeshBasicMaterial && !o.material.isShaderMaterial;
  if (scene)
    for (const top of scene.children) {
      if (top === root || !top.visible) continue;
      let n = 0;
      top.traverseVisible((o) => {
        if (surface(o) && !o.geometry.attributes.aGrime) n++;
      });
      if (n) out.elsewhere[top.name || top.type] = (out.elsewhere[top.name || top.type] || 0) + n;
    }
  root.traverse((o) => {
    if (!o.isMesh || !o.material || o.material.transparent || o.material.isMeshBasicMaterial || o.material.isShaderMaterial) return;
    if (o.material.userData.kind === 'water') return;
    out.pieces++;
    const what = o.name || (o.parent && o.parent.name) || 'unnamed';
    if (!o.geometry.attributes.aGrime) out.without_grime.push(what);
    if (!o.material.userData.macro) out.without_macro_row.push(what);
  });
  return out;
}
