// The hook that an enlarger with memory (FSR) needs, for three.js on WebGL: every material also writes where its point
// stood one picture ago. One function, no change to the materials themselves.
export function addMotion(THREE, scene, bias = 0) { // bias: how much finer the surface pictures are read, because the picture is enlarged afterwards
  const state = { cur: new THREE.Matrix4(), prev: new THREE.Matrix4(), first: true, objects: [] };
  const done = new Set();
  scene.traverse((o) => { if (!o.isMesh) return;
    const u = { ledgerPrevModel: { value: new THREE.Matrix4() }, ledgerPrevBones: { value: null } }; o.userData.motion = u; state.objects.push(o); if (o.isSkinnedMesh) u.old = { data: null, tex: null };
    o.onBeforeRender = ((old) => function (r, s, c, g, m) { if (old) old.apply(this, arguments); const k = m.userData.motionUniforms; if (!k) return; k.ledgerPrevModel.value.copy(u.ledgerPrevModel.value); k.ledgerPrevBones.value = u.ledgerPrevBones.value; m.uniformsNeedUpdate = true; })(o.onBeforeRender);
    const m = o.material; if (done.has(m)) return; done.add(m); const mine = { ledgerPrevModel: { value: new THREE.Matrix4() }, ledgerPrevBones: { value: null } }; m.userData.motionUniforms = mine; const before = m.onBeforeCompile, key = m.customProgramCacheKey();
    m.onBeforeCompile = (s, r) => { if (before) before.call(m, s, r); Object.assign(s.uniforms, mine, { ledgerNowVP: { value: state.cur }, ledgerPrevVP: { value: state.prev } });
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
uniform mat4 ledgerPrevModel, ledgerNowVP, ledgerPrevVP; varying vec4 ledgerNow, ledgerThen;
#ifdef USE_SKINNING
uniform highp sampler2D ledgerPrevBones;
mat4 ledgerBone(const in float i) { int size = textureSize(ledgerPrevBones, 0).x; int j = int(i) * 4; int x = j % size; int y = j / size; return mat4(texelFetch(ledgerPrevBones, ivec2(x, y), 0), texelFetch(ledgerPrevBones, ivec2(x + 1, y), 0), texelFetch(ledgerPrevBones, ivec2(x + 2, y), 0), texelFetch(ledgerPrevBones, ivec2(x + 3, y), 0)); }
#endif`).replace('#include <project_vertex>', `#include <project_vertex>
{ vec4 a = vec4(transformed, 1.0), b = vec4(position, 1.0);
#ifdef USE_INSTANCING
a = instanceMatrix * a; b = instanceMatrix * b;
#endif
#ifdef USE_SKINNING
vec4 q = bindMatrix * vec4(position, 1.0); b = bindMatrixInverse * ((ledgerBone(skinIndex.x) * q) * skinWeight.x + (ledgerBone(skinIndex.y) * q) * skinWeight.y + (ledgerBone(skinIndex.z) * q) * skinWeight.z + (ledgerBone(skinIndex.w) * q) * skinWeight.w);
#endif
ledgerNow = ledgerNowVP * (modelMatrix * a); ledgerThen = ledgerPrevVP * (ledgerPrevModel * b); }`);
      if (bias) s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', THREE.ShaderChunk.map_fragment.replaceAll('texture2D( map, vMapUv )', `texture2D( map, vMapUv, ${bias.toFixed(3)} )`));
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nlayout(location = 1) out highp vec4 ledgerMotion;\nvarying vec4 ledgerNow, ledgerThen;').replace(/}\s*$/, '\nvec2 lm = (ledgerThen.xy / ledgerThen.w - ledgerNow.xy / ledgerNow.w) * vec2(0.5, -0.5); ledgerMotion = vec4(lm, 0.0, 1.0);\n}'); };
    m.customProgramCacheKey = () => key + '|motion'; m.needsUpdate = true; });
  // call before a picture: keeps the places of the last picture
  state.begin = (camera) => { state.cur.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); if (state.first) { state.prev.copy(state.cur); for (const o of state.objects) { o.userData.motion.ledgerPrevModel.value.copy(o.matrixWorld); } }
    for (const o of state.objects) if (o.isSkinnedMesh) { const u = o.userData.motion; o.skeleton.update(); if (!o.skeleton.boneTexture) o.skeleton.computeBoneTexture(); const now = o.skeleton.boneTexture; if (!u.old.tex) { u.old.data = new Float32Array(now.image.data); const w = now.image.width; u.old.tex = new THREE.DataTexture(u.old.data, w, w, THREE.RGBAFormat, THREE.FloatType); u.old.tex.needsUpdate = true; } u.ledgerPrevBones.value = u.old.tex; } state.first = false; };
  // call after a picture
  state.end = () => { state.prev.copy(state.cur); for (const o of state.objects) { const u = o.userData.motion; u.ledgerPrevModel.value.copy(o.matrixWorld); if (o.isSkinnedMesh) { u.old.data.set(o.skeleton.boneTexture.image.data); u.old.tex.needsUpdate = true; } } };
  return state;
}
export const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
