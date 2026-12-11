// 5.12.5: grime, contact darkening and world-space variation (LOOK-RECIPE-DRAFT 2.3).
// The variation is noise in world space, not a stain drawn into a repeating tile, so a tile
// never repeats across a wall or a road. It costs nothing per frame: two texture reads.
// Every lit outdoor material gets a macro row: [colour variation, roughness variation, noise
// frequency a metre, dirt film]. The default is [0.14, 0.1, 0.8, 0.08].
import { THREE, U } from './core.js';

const FALLBACK = new THREE.DataTexture(new Uint8Array([180, 180, 180, 255]), 1, 1, THREE.RGBAFormat);
FALLBACK.needsUpdate = true;

export const DEFAULT_MACRO = [0.14, 0.1, 0.8, 0.08];
const ASPHALT_MACRO = [0.2, 0.1, 0.3, 0.12];

export function macroFor(name) {
  return name === 'asphalt' ? ASPHALT_MACRO : DEFAULT_MACRO;
}

// Give a material the world-space macro variation. Two octaves: one about 50 m across and one
// about 140 m, so a wall reads as weathered rather than clean and flat. The noise is sampled
// from the same tile the ground's puddles use, so grime and wetness agree.
export function grimed(mat, row = DEFAULT_MACRO) {
  const [colour, rough, freq, dirt] = row;
  mat.userData.macro = row;
  // freq is noise cells a metre: 0.8 gives features about 1.25 m across; the second octave is
  // about 3.5 times coarser, so a wall reads as weathered rather than uniformly speckled.
  const s1 = freq.toFixed(5);
  const s2 = (freq * 0.36).toFixed(5);
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.tNoise = { value: U.tNoise.value || FALLBACK };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vGrimeWp;')
      .replace(
        '#include <project_vertex>',
        '#include <project_vertex>\n{ vec4 gw_ = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\ngw_ = instanceMatrix * gw_;\n#endif\nvGrimeWp = (modelMatrix * gw_).xyz; }',
      );
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D tNoise;\nvarying vec3 vGrimeWp;')
      .replace(
        '#include <opaque_fragment>',
        `{ float ga = texture2D(tNoise, vGrimeWp.xz * ${s1}).g;
float gb = texture2D(tNoise, vGrimeWp.xz * ${s2} + vec2(0.37, 0.61)).r;
float gm = mix(${(1 - colour).toFixed(4)}, ${(1 + colour).toFixed(4)}, ga * 0.55 + gb * 0.45);
outgoingLight *= gm;
outgoingLight = mix(outgoingLight, outgoingLight * vec3(1.045, 0.995, 0.93), ${dirt.toFixed(4)});
outgoingLight *= 1.0 + (texture2D(tNoise, vGrimeWp.xz * 0.31).b - 0.5) * ${(rough * 0.25).toFixed(4)};
}
#include <opaque_fragment>`,
      );
  };
  mat.customProgramCacheKey = () => 'grime' + row.join('_');
  return mat;
}

// The audit (5.12.5): every building piece or prop material without a macro row, named.
export function surfacesWithout(root) {
  const missing = [];
  root.traverse((o) => {
    const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
    for (const m of mats) if (m && !m.userData.macro && !missing.includes(m)) missing.push(m);
  });
  return missing.map((m) => m.name || m.type);
}
