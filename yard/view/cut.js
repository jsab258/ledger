// cut.js - what stands between the eye and the room (or the side of the wall) he is in is not drawn, like a doll's house with
// its front off. It still throws its shadow. One box is open to view; everything in front of it is left out.
import * as THREE from 'three';

export const CUT = { cutLo: { value: new THREE.Vector3() }, cutHi: { value: new THREE.Vector3() }, cutK: { value: 0 } };
const HEAD = `varying vec3 vCutW; uniform vec3 cutLo, cutHi; uniform float cutK;
void cutAway() { if (cutK < 0.002 || vCutW.y < 0.07) return; vec3 d = vCutW - cameraPosition; float L = length(d); d /= L; d = mix(d, vec3(1e-5), vec3(lessThan(abs(d), vec3(1e-5)))); vec3 a = (cutLo - cameraPosition) / d, b = (cutHi - cameraPosition) / d, m = min(a, b), n = max(a, b); float t0 = max(max(m.x, m.y), m.z), t1 = min(min(n.x, n.y), n.z); if (t1 > max(t0, 0.0) && t0 > 0.0 && L < t0 + 0.006 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) < cutK) discard; }`;
/** lets a material be cut */
export function cut(m) {
  const was = m.onBeforeCompile, key = m.customProgramCacheKey?.() ?? ''; m.onBeforeCompile = (s, r) => { was?.call(m, s, r); Object.assign(s.uniforms, CUT); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCutW;').replace('#include <project_vertex>', '#include <project_vertex>\nvCutW = (modelMatrix * vec4(transformed, 1.0)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + HEAD).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\ncutAway();'); }; m.customProgramCacheKey = () => key + '|cut'; return m;
}
