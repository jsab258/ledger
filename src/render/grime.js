// Builds: 5.12.5 (C5: grime per vertex, contact darkening and world-space variation on the map town's pieces);
// LOOK-F01-GROUND LOOK-F01-MAT (C5b: the wet row of ground that lies open to the rain; see WET below).
// Each building piece and prop is baked once at load (grimeBake): every vertex carries the piece's foot (its lowest
// point), the piece's own tint and whether it is a standing piece at all. The material (grimed) then draws, from
// its four-number macro row of data/look.json (colour variation, roughness variation, noise frequency a metre,
// grime amount): colour variation by noise in world space, so no tile repeats across a wall or a road; a dirt film
// by the grime amount; upward faces of standing pieces brighter; and the bottom 0.2 m of every standing piece
// darkened with a slight brown tint, which is what grounds it. Ground surfaces take the variation and no foot band.
// A material row that also carries paint amounts (chips, scratches, chalk, dirt) takes the shared paint layer on
// top: chips in clusters showing the undercoat, an oxide halo round each chip, rust runs stepping down from it,
// scratches, chalking, a dirt film and the streaks rain washes through it; on a material that has a roughness,
// roughness = base + chalk x 0.26 + dirt x 0.3. All of it is drawn in world space and fades before a pixel is wider
// than its detail, so it cannot shimmer far off.
// Presentation only. surfacesWithout() is the part's S line: the pieces with no bake or no macro row.
import { THREE, U, CLOUD_PARS, cloudLights } from './core.js';
import { lookNum, lookMacro, lookPaint, lookWet, lookWetGround } from './look.js';
import { WET_PARS, wetViewGLSL, bindWetUniforms } from './wetglsl.js';

const MIN_PIECE_M = lookNum('look.grime_min_piece_m'),
  FOOT_M = lookNum('look.grime_contact_height_m'),
  FOOT_RGB = lookNum('look.grime_contact_rgb'),
  UP_GAIN = lookNum('look.grime_up_gain'),
  PIECE_TINT = lookNum('look.grime_piece_tint'),
  FILM = lookNum('look.grime_film_share'),
  DEFAULT_GRIME = lookMacro('default')[3],
  P_CHIP = lookNum('look.paint_chip'),
  P_UNDER = lookNum('look.paint_under_rgb'),
  P_OXIDE = lookNum('look.paint_oxide_rgb'),
  P_SCRATCH = lookNum('look.paint_scratch'),
  P_STREAK = lookNum('look.paint_streak'),
  P_TONE = lookNum('look.paint_tone'),
  P_RUN_M = lookNum('look.paint_run_step_m'),
  P_RUNS = Math.round(lookNum('look.paint_run_steps')),
  P_ROUGH = [lookNum('look.paint_rough_chalk'), lookNum('look.paint_rough_dirt')];
const frac = (v) => v - Math.floor(v);
// C5b, the wet ground (5.12.1 and 5.12.3 for the standard, which C6 proves; F01's ground for the method). Level
// ground also mirrors the street itself (uWetMir, uWetMirS: data/look.json look.wet_mirror; effects.js
// renderReflection draws the mirror), by the same shares: the film faintly and spread, standing water sharply. A ground row that carries wet darkens with the one wetness value by the data's
// table, holds water in its hollows (world-space noise, more of them as the wetness rises past the film's start),
// and mirrors the sky by the angle it is seen at: wholly on standing water, by the row's share on the wet film
// between. In a bright spell the sun's own highlight lies on it, tight on water and wide on the film, under the cap.
// Only faces that look up are wet. uWetRow: the row's three numbers. uWetK: the blend's two edges, the film's start,
// the least and the most of the hollows that fill. uWetN: the hollows' two frequencies, the highlight's two
// tightnesses. uWetM: the ripple that breaks the film's mirror, the film's start. Shared uniforms (core.js U): the wetness, what is mirrored away from and toward the sun, the sun's
// bearing and direction, its highlight's colour and the cap.
const WET_UP = lookNum('look.wet_up_from_to'),
  WET_SAT = lookNum('look.wet_saturation'),
  WET_SPLASH = lookNum('look.wet_splash_band_m');
const WET_BLEND = lookNum('look.wet_blend'),
  WET_PUD = lookNum('look.wet_puddles'),
  WET_GLINT = lookNum('look.wet_glint'),
  WET_GRAZE = lookNum('look.wet_grazing'),
  WET_SIDE = lookNum('look.wet_upright'),
  WET_MIRROR = lookNum('look.wet_mirror');
// C6 (5.12.1): the wet row is four numbers; wet_ground carries the ground film's two shares (mirror, puddles).
const WET_PARS_F = `uniform vec4 uWetRow; uniform vec2 uWetRowG; uniform float uWetSplash; uniform float uWetSat; uniform vec4 uWetK; uniform vec4 uWetN; uniform vec2 uWetM; uniform vec2 uWetZ; uniform vec3 uWaterSky; uniform vec3 uWaterSun; uniform vec2 uSunFlat; uniform float uGlareCap; uniform vec3 uSunGlint; uniform sampler2D tRefl; uniform float uReflOn; uniform vec2 uReflPx; uniform vec4 uWetMir; uniform vec2 uWetMirS; uniform vec2 uWetMirR;`;
const WET_COLOUR_F = `float wUp = smoothstep(0.5, 0.9, vGr.w);
  float wBlend = smoothstep(uWetK.x, uWetK.y, wAmt) * wUp;
  float wHollow = gNoise(vec3(vGp.xz * uWetN.x, 2.7)) * 0.6 + gNoise(vec3(vGp.xz * uWetN.y, 9.1)) * 0.4;
  float wFill = mix(uWetK.z, uWetK.w, smoothstep(uWetM.y, 1.0, wAmt)) * uWetRowG.y;
  float wPud = (1.0 - smoothstep(wFill - 0.05, wFill + 0.03, wHollow)) * step(uWetM.y, wAmt) * wUp * (1.0 - wCov);
  diffuseColor.rgb *= 1.0 - uWetRow.x * wAmt * wUp * (1.0 + 0.5 * wPud);`;
// C6 (5.12.1): the general wet look of every material that is not the level ground: up faces wet fully, upright faces
// take streaks and a splash band at their foot, saturation rises 1 + 0.5 x wet x darkening and the colour darkens by
// (1 - darkening x wet)
const WET_ALL_F = `{ float gUp = smoothstep(wWetUp.x, wWetUp.y, vGr.w);
  float gSide = (1.0 - smoothstep(0.15, 0.85, abs(vGr.w))) * step(-0.5, vGr.w);
  float gStreak = gNoise(vec3((vGp.x + vGp.z * 0.83) * 9.0, vGp.y * 0.7, 2.3));
  float gBand = (1.0 - smoothstep(0.0, uWetSplash, vGr.x)) * vGr.z * step(0.001, vGr.z);
  float gK = wAmt * max(gUp, max(gSide * uWetRow.z * (0.35 + 0.65 * gStreak), gBand * uWetRow.z));
  float gD = uWetRow.x * gK;
  float gL = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  diffuseColor.rgb = mix(vec3(gL), diffuseColor.rgb, 1.0 + uWetSat * gD) * (1.0 - gD); }`;
const WET_LIGHT_F = `{ vec3 wV = normalize(cameraPosition - vGp);
    float wPx = max(length(dFdx(vGp)), length(dFdy(vGp))), wNear = 1.0 - smoothstep(0.3, 0.9, wPx * 7.0);   // the ripple fades before a pixel is wider than it (as the paint's detail does), so the far film does not speckle
    float wR1 = (gNoise(vGp * 7.0) - 0.5) * uWetM.x * (1.0 - wPud) * wNear, wR2 = (gNoise(vGp * 7.0 + 5.3) - 0.5) * uWetM.x * (1.0 - wPud) * wNear;
    vec3 wFace = normalize(cross(dFdx(vGp), dFdy(vGp))); if (wFace.y < 0.0) wFace = -wFace;   // the face's own tilt (flat ground: straight up), so a wet roof mirrors by its pitch
    vec3 wN = normalize(wFace + vec3(wR1, 0.0, wR2));
    float wF = 0.03 + 0.97 * pow(1.0 - max(dot(wN, wV), 0.0), 5.0);
    vec3 wR = reflect(-wV, wN);
    float wT = clamp(dot(normalize(wR.xz + vec2(1e-5)), uSunFlat) * 0.5 + 0.5, 0.0, 1.0);
    float wG = mix(mix(uWetRowG.x, 1.0, smoothstep(uWetZ.x, uWetZ.y, 1.0 - max(dot(wN, wV), 0.0))) * wBlend, 1.0, wPud);   // seen flat, the film mirrors whole
    vec3 wSee = mix(uWaterSky, uWaterSun, wT * wT * wT);
    if (uReflOn > 0.5) {   // the street's own mirror: read at this pixel of its picture, spread up and down the picture by the film's roughness and broken by its ripple; where nothing stands in it the sky's tone stays
      float wLvl = (1.0 - smoothstep(uWetMir.y, uWetMir.z, abs(vGp.y - uWetMir.x))) * step(0.9, wFace.y) * (1.0 - smoothstep(uWetMirR.x, uWetMirR.y, length(cameraPosition - vGp)));   // level ground, within the mirror's reach
      vec2 wUv = gl_FragCoord.xy * uReflPx + vec2(wR1, wR2) * uWetMir.w;
      vec2 wS = vec2(0.0, mix(uWetMirS.x, uWetMirS.y, wPud) * (0.6 + 0.8 * gHash(vec3(gl_FragCoord.xy, 3.0))));   // each pixel spreads a little differently, so the spread reads as a rough film and not as copies
      vec4 wM = texture2D(tRefl, wUv) * 0.34 + (texture2D(tRefl, wUv + wS) + texture2D(tRefl, wUv - wS)) * 0.22 + (texture2D(tRefl, wUv + wS * 2.2) + texture2D(tRefl, wUv - wS * 2.2)) * 0.11;
      wSee = mix(wSee, wSee * (1.0 - wM.a) + min(wM.rgb, vec3(uGlareCap)), wLvl);
    }
    outgoingLight = outgoingLight * (1.0 - wF * wG) + wSee * wF * wG;
    outgoingLight += min(uSunGlint * pow(max(dot(wR, uSunDirW), 0.0), mix(uWetN.z, uWetN.w, wPud)) * wG, vec3(uGlareCap)) * cloudShade(vGp); }`;   // no highlight under a cloud's shade
// One piece, before it is merged with others: its foot, its own tint (from where it stands, so the same every
// load) and whether it stands (ground surfaces and pieces lower than the row's height take no foot band).
export function grimeBake(geo, standing = true) {
  if (!geo || !geo.attributes || !geo.attributes.position) return geo;
  // C5b (LOOK-F01-GEN): a geometry that already carries its bake, thing by thing (dressbuilder.js), keeps it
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
const PARS_V = 'attribute vec3 aGrime;\nvarying vec3 vGp;\nvarying vec4 vGr;';
const MAIN_V = `{ vec4 gp_ = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  gp_ = instanceMatrix * gp_;
#endif
  vGp = (modelMatrix * gp_).xyz;
  vGr = vec4(transformed.y - aGrime.x, aGrime.y, aGrime.z, normalize(mat3(modelMatrix) * normal).y); }`;
const PARS_F = `uniform vec4 uMacro; uniform vec3 uFoot; uniform vec4 uGrimeK; uniform vec4 uSideWet; uniform vec4 uSideK; uniform vec2 uMirrorCut; varying vec3 vGp; varying vec4 vGr;
float gHash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float gNoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(gHash(i), gHash(i + vec3(1.0, 0.0, 0.0)), f.x), mix(gHash(i + vec3(0.0, 1.0, 0.0)), gHash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(gHash(i + vec3(0.0, 0.0, 1.0)), gHash(i + vec3(1.0, 0.0, 1.0)), f.x), mix(gHash(i + vec3(0.0, 1.0, 1.0)), gHash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z); }`;
// uGrimeK: the foot band's height, the upward gain, the piece tint's share, the film's share
// uMirrorCut (C5b): while the street's mirror is drawn, a piece that stood under the mirror's level is left out
const MAIN_F = `if (uMirrorCut.x > 0.5 && vGp.y > uMirrorCut.y) discard;
  float gFine = gNoise(vGp * uMacro.z), gWide = gNoise(vGp * uMacro.z * 0.23 + 17.0);
  float wCov = wetCover(vGp);
  float wAmt = clamp(wWet * (1.0 - (1.0 - wWetS.x) * wCov) * (1.0 - wInside), 0.0, 1.0);   // C6: the wetness applied here, dry under cover and indoors
  diffuseColor.rgb *= 1.0 + uMacro.x * ((gFine * 0.5 + gWide * 0.5) * 2.0 - 1.0) + uGrimeK.z * vGr.y;`;
const FOOT_F = `diffuseColor.rgb *= 1.0 - uMacro.w * uGrimeK.w * gWide;
  diffuseColor.rgb *= 1.0 + uGrimeK.y * max(vGr.w, 0.0) * vGr.z;
  diffuseColor.rgb *= 1.0 - uFoot * uMacro.w * vGr.z * (1.0 - smoothstep(0.0, uGrimeK.x, vGr.x)) * (0.75 + 0.5 * gFine);
  { float sSide = (1.0 - smoothstep(0.15, 0.85, abs(vGr.w))) * step(-0.5, vGr.w);   // C5b, rain on upright faces (look.wet_upright); faces that look down stay dry
    float sStreak = gNoise(vec3((vGp.x + vGp.z * 0.83) * uSideK.x, vGp.y * uSideK.y, 4.3));
    float sWet = clamp(wAmt * sSide * max(uSideWet.x * (uSideWet.z + uSideWet.w * sStreak), smoothstep(uSideK.z, 0.0, vGr.x) * vGr.z * step(0.001, uSideWet.x)), 0.0, 1.0);
    float sL = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
    diffuseColor.rgb = mix(vec3(sL), diffuseColor.rgb, 1.0 + uSideK.w * uSideWet.y * sWet) * (1.0 - uSideWet.y * sWet); }`;
// The shared paint layer. uPaint: the row's chips, scratches, chalk and dirt. uChip: cluster frequency a metre, chip
// frequency a metre, the share of the noise a full cluster chips, the halo's width in that noise. uPaintK: the run's
// step in metres, the scratch's frequency along and across, the streak's frequency along. Scratches lie between knee
// and hand height on a standing piece. uPaintT: chalk's pull to
// grey, chalk's lift, dirt's darkening, the share of the film a streak washes off.
const PAINT_PARS_F = `uniform vec4 uPaint; uniform vec4 uChip; uniform vec4 uPaintK; uniform vec4 uPaintT; uniform vec3 uUnder; uniform vec3 uOxide; uniform float uStreakDown;`;
const PAINT_F = `float pPx = length(fwidth(vGp));
  float pNear = 1.0 - smoothstep(0.3, 0.9, pPx * uChip.y);
  float pWall = 1.0 - smoothstep(0.5, 0.9, abs(vGr.w));
  float pAlong = vGp.x + vGp.z;
  float pLow = (1.0 - smoothstep(0.0, 1.0, vGr.x)) * vGr.z;
  float pTh = 1.0 - uChip.z * uPaint.x * smoothstep(0.5, 0.76, gNoise(vGp * uChip.x + 31.0)) * (1.0 + 0.6 * pLow);
  float pN = gNoise(vGp * uChip.y);
  float pChipM = smoothstep(pTh, pTh + 0.02, pN) * pNear;
  float pHalo = smoothstep(pTh - uChip.w, pTh, pN) * pNear * (1.0 - pChipM);
  float pRun = 0.0;
  for (int k = 1; k <= P_RUNS; k++) {
    float pUp = gNoise((vGp + vec3(0.0, float(k) * uPaintK.x, 0.0)) * uChip.y);
    pRun = max(pRun, smoothstep(pTh, pTh + 0.02, pUp) * (1.0 - float(k) / float(P_RUNS + 1)));
  }
  pRun *= pWall * pNear * (1.0 - pChipM);
  float pScr = smoothstep(0.86, 0.9, gNoise(vec3(pAlong * uPaintK.y, vGp.y * uPaintK.z, 3.7))) * uPaint.y * pWall * (1.0 - smoothstep(0.3, 0.9, pPx * uPaintK.z))
    * smoothstep(0.15, 0.45, vGr.x) * (1.0 - smoothstep(1.0, 1.4, vGr.x)) * vGr.z;
  float pStreak = smoothstep(0.55, 0.78, gNoise(vec3(pAlong * uPaintK.w, vGp.y * uStreakDown, 9.1))) * pWall * (1.0 - smoothstep(0.3, 0.9, pPx * uPaintK.w));
  float pChalk = uPaint.z * (0.5 + 0.5 * gWide) * (1.0 - 0.5 * pStreak);
  float pDirt = uPaint.w * (0.35 + 0.65 * gFine) * (1.0 + 0.5 * pLow) * (1.0 - uPaintT.w * pStreak);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)) + uPaintT.y), pChalk * uPaintT.x);
  diffuseColor.rgb *= 1.0 - uPaintT.z * pDirt * (uFoot / uFoot.z);
  diffuseColor.rgb = mix(diffuseColor.rgb, uUnder * (0.8 + 0.4 * gFine), max(pChipM, pScr * 0.5));
  diffuseColor.rgb = mix(diffuseColor.rgb, uOxide, clamp(pHalo * 0.8 + pRun * 0.6, 0.0, 0.85) * uPaint.x);`;
const PAINT_ROUGH_F = 'roughnessFactor = clamp(roughnessFactor + pChalk * uRough.x + pDirt * uRough.y, 0.04, 1.0);';
const ROUGH_F = 'roughnessFactor = clamp(roughnessFactor * (1.0 + uMacro.y * (gFine * 2.0 - 1.0)), 0.04, 1.0);';
// A material with its macro row (by name; the default row where the data names none for it), and with the shared
// paint layer where that row carries paint amounts.
export function grimed(mat, name = 'default') {
  const row = lookMacro(name),
    pr = lookPaint(name),
    wr = lookWet(name),
    wg = lookWetGround(name);
  mat.userData.macro = row;
  if (wr) mat.userData.wet = wr.slice();
  mat.userData.wetName = name;
  mat.userData.wetGround = !!wg;
  if (pr) mat.userData.paint = pr;
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uMacro = { value: new THREE.Vector4(row[0], row[1], row[2], row[3]) };
    sh.uniforms.uFoot = { value: new THREE.Vector3(...FOOT_RGB.map((v) => (1 - v) / DEFAULT_GRIME)) };
    sh.uniforms.uGrimeK = { value: new THREE.Vector4(FOOT_M, UP_GAIN, PIECE_TINT, FILM) };
    for (const k of ['uCloudShade', 'uCloudK', 'uSunDirW', 'uInside', 'uMirrorCut']) sh.uniforms[k] = U[k];
    bindWetUniforms(U, sh);
    // C5b (LOOK-F01-MAT): rain on upright faces; a painted material sheds most of it
    sh.uniforms.uSideWet = { value: new THREE.Vector4(WET_SIDE[0], WET_SIDE[1] * (pr ? WET_SIDE[7] : 1), WET_SIDE[2], WET_SIDE[3]) };
    sh.uniforms.uSideK = { value: new THREE.Vector4(WET_SIDE[4], WET_SIDE[5], WET_SIDE[6], WET_SIDE[8]) }; // C5b: the cloud's shade in a bright spell (core.js CLOUD_PARS)
    if (pr) {
      sh.uniforms.uPaint = { value: new THREE.Vector4(pr[0], pr[1], pr[2], pr[3]) };
      sh.uniforms.uChip = { value: new THREE.Vector4(P_CHIP[0], P_CHIP[1], P_CHIP[2], P_CHIP[3]) };
      sh.uniforms.uPaintK = { value: new THREE.Vector4(P_RUN_M, P_SCRATCH[0], P_SCRATCH[1], P_STREAK[0]) };
      sh.uniforms.uStreakDown = { value: P_STREAK[1] };
      sh.uniforms.uPaintT = { value: new THREE.Vector4(P_TONE[0], P_TONE[1], P_TONE[2], P_STREAK[2]) };
      sh.uniforms.uUnder = { value: new THREE.Vector3(...P_UNDER) };
      sh.uniforms.uOxide = { value: new THREE.Vector3(...P_OXIDE) };
      sh.uniforms.uRough = { value: new THREE.Vector2(P_ROUGH[0], P_ROUGH[1]) };
    }
    if (wr) {
      for (const k of ['uWaterSky', 'uWaterSun', 'uSunFlat', 'uGlareCap', 'uSunGlint', 'tRefl', 'uReflOn', 'uReflPx']) sh.uniforms[k] = U[k];
      sh.uniforms.uWetMir = { value: new THREE.Vector4(WET_MIRROR[0], WET_MIRROR[2], WET_MIRROR[3], WET_MIRROR[6]) };
      sh.uniforms.uWetMirS = { value: new THREE.Vector2(WET_MIRROR[4], WET_MIRROR[5]) };
      sh.uniforms.uWetMirR = { value: new THREE.Vector2(WET_MIRROR[7], WET_MIRROR[8]) };
      sh.uniforms.uWetRow = { value: new THREE.Vector4(wr[0], wr[1], wr[2], wr[3]) };
      sh.uniforms.uWetRowG = { value: new THREE.Vector2(wg ? wg[0] : 0, wg ? wg[1] : 0) };
      sh.uniforms.uWetK = { value: new THREE.Vector4(WET_BLEND[0], WET_BLEND[1], WET_PUD[1], WET_PUD[2]) };
      sh.uniforms.uWetN = { value: new THREE.Vector4(WET_PUD[3], WET_PUD[4], WET_GLINT[0], WET_GLINT[1]) };
      sh.uniforms.uWetM = { value: new THREE.Vector2(WET_GLINT[2], WET_PUD[0]) };
      sh.uniforms.uWetZ = { value: new THREE.Vector2(WET_GRAZE[0], WET_GRAZE[1]) };
      sh.uniforms.uWetSplash = { value: WET_SPLASH };
      sh.uniforms.uWetSat = { value: WET_SAT };
    }
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + PARS_V).replace('#include <project_vertex>', '#include <project_vertex>\n' + MAIN_V);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <lights_fragment_begin>', cloudLights('vGp'))
      .replace('#include <common>', '#include <common>\n' + PARS_F + '\n' + CLOUD_PARS + WET_PARS + '\n' + WET_PARS_F + (pr ? '\n#define P_RUNS ' + P_RUNS + '\n' + PAINT_PARS_F + ' uniform vec2 uRough;' : ''))
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + MAIN_F + (pr ? '\n' + PAINT_F : '') + '\n' + FOOT_F + '\n' + (wg && wr ? WET_COLOUR_F : WET_ALL_F))
      .replace('#include <opaque_fragment>', (wg && wr ? WET_LIGHT_F + '\n' : '') + '#include <opaque_fragment>')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + ROUGH_F + (pr ? '\n' + PAINT_ROUGH_F : ''))
      .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n' + wetViewGLSL(wg && wr ? 'max(wAmt, wPud)' : 'wAmt', 'vGp'));
  };
  mat.customProgramCacheKey = () => 'grime' + row.join(',') + (pr ? 'paint' + pr.join(',') : '') + (wr ? 'wet' + wr.join(',') + (wg ? 'g' + wg.join(',') : '') : '');
  return mat;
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
    if (o.material.isMeshStandardMaterial && !o.material.userData.macro && o.material.metalness > 0) return; // water
    out.pieces++;
    const what = o.name || (o.parent && o.parent.name) || 'unnamed';
    if (!o.geometry.attributes.aGrime) out.without_grime.push(what);
    if (!o.material.userData.macro) out.without_macro_row.push(what);
  });
  return out;
}
