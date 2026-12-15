// Builds: 5.12.1 5.12.3 5.12.4 (C6: the wet views, the dry mask under cover and the spell's cloud shade, shared by
// every lit material's patch). Uniform names carry a w prefix so a material already patched by core.js lit() (its
// own uWet, uInside, uCloudShade) takes this patch beside it without a redefinition.
// The sheltered boxes are the roofed cover grown by its soft edge, in the drawn world (x east, y up, z minus map y):
// a point under cover takes the wetness multiplied by look.wet_shelter_share inside; it fades over
// look.wet_shelter_edge_m outside the cover. uWetV (wWetV) selects the view: 1 the applied wetness as an untoned
// grey, 2 the spell's own sun where it reaches the surface directly (facing it, no shadow, no cloud).
import LOOK_TEXT from '../../data/look.json' with { type: 'text' };
export const WET_BOXES = Math.round(JSON.parse(LOOK_TEXT).numbers.find((n) => n.id === 'look.wet_shelter_boxes').value);
export const WET_PARS = `uniform float wWet; uniform float wInside; uniform float wWetV; uniform vec2 wWetUp; uniform vec4 wWetS; uniform vec4 wWetSun; uniform vec3 wShMin[${WET_BOXES}]; uniform vec3 wShMax[${WET_BOXES}];
uniform vec4 wCloud; uniform vec2 wCloudK; uniform vec3 wSunW;
float wHash(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float wNoise(vec2 x){ vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(wHash(i), wHash(i + vec2(1.0, 0.0)), f.x), mix(wHash(i + vec2(0.0, 1.0)), wHash(i + vec2(1.0, 1.0)), f.x), f.y); }
float wetCloudShade(vec3 wp){
  if (wCloud.y <= 0.0) return 1.0;
  vec2 p = (wp.xz - wSunW.xz * (wp.y / max(wSunW.y, 0.05)) + wCloud.zw) * wCloud.x;
  float n = wNoise(p) * 0.55 + wNoise(p * 2.13 + 7.3) * 0.3 + wNoise(p * 4.31 + 2.9) * 0.15;
  return mix(1.0, smoothstep(wCloudK.x, wCloudK.y, n), wCloud.y); }
float wetCover(vec3 p){ float c = 0.0;
  for (int i = 0; i < ${WET_BOXES}; i++) { vec3 a = p - wShMin[i], b = wShMax[i] - p;
    c = max(c, smoothstep(0.0, max(wWetS.y, 1e-4), min(min(a.x, b.x), min(a.z, b.z))) * step(-0.05, a.y) * step(0.0, b.y)); }
  return c; }`;
export function wetViewGLSL(wetExpr, wpExpr) {
  return `if (wWetV > 0.5) {
  float wetSh = 1.0;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  wetSh = receiveShadow ? getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, directionalLightShadows[0].shadowIntensity, directionalLightShadows[0].shadowBias, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0]) : 1.0;
#endif
  vec3 wetWN = normalize(inverseTransformDirection(normal, viewMatrix));
  float wetSunHit = wWetSun.w * step(0.02, dot(wetWN, wWetSun.xyz)) * wetSh * step(0.5, wetCloudShade(${wpExpr}));
  gl_FragColor = vec4(vec3(wWetV > 1.5 ? wetSunHit : clamp(${wetExpr}, 0.0, 1.0)), 1.0);
}`;
}
export const WET_UNIFORMS = ['wWet', 'wInside', 'wWetV', 'wWetS', 'wWetSun', 'wShMin', 'wShMax', 'wCloud', 'wCloudK', 'wSunW'];
export function bindWetUniforms(U, sh) {
  sh.uniforms.wWet = U.uWet;
  sh.uniforms.wInside = U.uInside;
  sh.uniforms.wWetV = U.uWetV;
  sh.uniforms.wWetUp = U.uWetUp;
  sh.uniforms.wWetS = U.uWetS;
  sh.uniforms.wWetSun = U.uWetSun;
  sh.uniforms.wShMin = U.uShMin;
  sh.uniforms.wShMax = U.uShMax;
  sh.uniforms.wCloud = U.uCloudShade;
  sh.uniforms.wCloudK = U.uCloudK;
  sh.uniforms.wSunW = U.uSunDirW;
}
