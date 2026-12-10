// Builds: 5.12.5 (C5: grime per vertex, contact darkening and world-space variation on the map town's pieces).
// Each building piece and prop is baked once at load (grimeBake): every vertex carries the piece's foot (its lowest
// point), the piece's own tint and whether it is a standing piece at all. The material (grimed) then draws, from
// its four-number macro row of data/look.json (colour variation, roughness variation, noise frequency a metre,
// grime amount): colour variation by noise in world space, so no tile repeats across a wall or a road; a dirt film
// by the grime amount; upward faces of standing pieces brighter; and the bottom 0.2 m of every standing piece
// darkened with a slight brown tint, which is what grounds it. Ground surfaces take the variation and no foot band.
// Presentation only. surfacesWithout() is the part's S line: the pieces with no bake or no macro row.
import { THREE } from './core.js';
import { lookNum, lookMacro } from './look.js';

const MIN_PIECE_M = lookNum('look.grime_min_piece_m'),
  FOOT_M = lookNum('look.grime_contact_height_m'),
  FOOT_RGB = lookNum('look.grime_contact_rgb'),
  UP_GAIN = lookNum('look.grime_up_gain'),
  PIECE_TINT = lookNum('look.grime_piece_tint'),
  FILM = lookNum('look.grime_film_share'),
  DEFAULT_GRIME = lookMacro('default')[3];
const frac = (v) => v - Math.floor(v);
// One piece, before it is merged with others: its foot, its own tint (from where it stands, so the same every
// load) and whether it stands (ground surfaces and pieces lower than the row's height take no foot band).
export function grimeBake(geo, standing = true) {
  if (!geo || !geo.attributes || !geo.attributes.position) return geo;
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
const PARS_F = `uniform vec4 uMacro; uniform vec3 uFoot; uniform vec4 uGrimeK; varying vec3 vGp; varying vec4 vGr;
float gHash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float gNoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(gHash(i), gHash(i + vec3(1.0, 0.0, 0.0)), f.x), mix(gHash(i + vec3(0.0, 1.0, 0.0)), gHash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(gHash(i + vec3(0.0, 0.0, 1.0)), gHash(i + vec3(1.0, 0.0, 1.0)), f.x), mix(gHash(i + vec3(0.0, 1.0, 1.0)), gHash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z); }`;
// uGrimeK: the foot band's height, the upward gain, the piece tint's share, the film's share
const MAIN_F = `float gFine = gNoise(vGp * uMacro.z), gWide = gNoise(vGp * uMacro.z * 0.23 + 17.0);
  diffuseColor.rgb *= 1.0 + uMacro.x * ((gFine * 0.5 + gWide * 0.5) * 2.0 - 1.0) + uGrimeK.z * vGr.y;
  diffuseColor.rgb *= 1.0 - uMacro.w * uGrimeK.w * gWide;
  diffuseColor.rgb *= 1.0 + uGrimeK.y * max(vGr.w, 0.0) * vGr.z;
  diffuseColor.rgb *= 1.0 - uFoot * uMacro.w * vGr.z * (1.0 - smoothstep(0.0, uGrimeK.x, vGr.x)) * (0.75 + 0.5 * gFine);`;
const ROUGH_F = 'roughnessFactor = clamp(roughnessFactor * (1.0 + uMacro.y * (gFine * 2.0 - 1.0)), 0.04, 1.0);';
// A material with its macro row (by name; the default row where the data names none for it).
export function grimed(mat, name = 'default') {
  const row = lookMacro(name);
  mat.userData.macro = row;
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uMacro = { value: new THREE.Vector4(row[0], row[1], row[2], row[3]) };
    sh.uniforms.uFoot = { value: new THREE.Vector3(...FOOT_RGB.map((v) => (1 - v) / DEFAULT_GRIME)) };
    sh.uniforms.uGrimeK = { value: new THREE.Vector4(FOOT_M, UP_GAIN, PIECE_TINT, FILM) };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + PARS_V).replace('#include <project_vertex>', '#include <project_vertex>\n' + MAIN_V);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\n' + PARS_F)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + MAIN_F)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + ROUGH_F);
  };
  mat.customProgramCacheKey = () => 'grime' + row.join(',');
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
