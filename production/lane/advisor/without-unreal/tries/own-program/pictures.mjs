// Draws a short walk through the street and hands every picture out as the four things FSR wants:
// brightness before the tone curve, depth, movement, and the small shake of the camera. Runs in Chrome and in Node, same code.
import { makeStreet } from './street.mjs';
import { addMotion, halton } from './motion.mjs';

export function setup(THREE, renderer, { w, h, shake = true, people = 8, extra = 0, phases = 32, bias = 0 } = {}) {
  renderer.setPixelRatio(1); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const street = makeStreet(THREE, { people, extra }); const motion = addMotion(THREE, street.scene, bias); const cam = street.camera; cam.aspect = w / h; cam.updateProjectionMatrix();
  const target = new THREE.WebGLRenderTarget(w, h, { count: 2, type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(w, h, THREE.FloatType) });
  const flat = new THREE.WebGLRenderTarget(w, h, { type: THREE.FloatType, format: THREE.RGBAFormat, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { d: { value: target.depthTexture }, nf: { value: new THREE.Vector2(cam.near, cam.far) } },
    vertexShader: 'in vec3 position; void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'precision highp float; uniform highp sampler2D d; uniform vec2 nf; out vec4 o; void main() { float z = texelFetch(d, ivec2(gl_FragCoord.xy), 0).x; float v = nf.x * nf.y / (nf.y - z * (nf.y - nf.x)); o = vec4(z >= 1.0 ? 0.0 : nf.x / v, 0.0, 0.0, 1.0); }' }));
  quad.frustumCulled = false; const flatScene = new THREE.Scene(); flatScene.add(quad); const flatCam = new THREE.Camera(); const cost = [];
  function draw(i, fps = 60) {
    const now = () => performance.now(); const t0 = now(); street.update(i / fps); cam.clearViewOffset(); cam.updateProjectionMatrix(); motion.begin(cam); let jx = 0, jy = 0;
    if (shake) { jx = halton(i % phases + 1, 2) - 0.5; jy = halton(i % phases + 1, 3) - 0.5; cam.setViewOffset(w, h, -jx, -jy, w, h); cam.updateProjectionMatrix(); } // the picture moves right by jx and down by jy
    renderer.setRenderTarget(target); renderer.render(street.scene, cam); motion.end(); const t1 = now(); cost.push(t1 - t0); return { jx, jy, calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, ms: t1 - t0 }; }
  function read() {
    renderer.setRenderTarget(flat); renderer.render(flatScene, flatCam); const n = w * h, colour = new Uint16Array(n * 4), mo = new Uint16Array(n * 4), de = new Float32Array(n * 4);
    renderer.readRenderTargetPixels(target, 0, 0, w, h, colour, undefined, 0); renderer.readRenderTargetPixels(target, 0, 0, w, h, mo, undefined, 1); renderer.readRenderTargetPixels(flat, 0, 0, w, h, de); renderer.setRenderTarget(null);
    const C = new Uint16Array(n * 4), D = new Float32Array(n), M = new Uint16Array(n * 2); // top row first
    for (let y = 0; y < h; y++) { const s = (h - 1 - y) * w; C.set(colour.subarray(s * 4, (s + w) * 4), y * w * 4); for (let x = 0; x < w; x++) { D[y * w + x] = de[(s + x) * 4]; M[(y * w + x) * 2] = mo[(s + x) * 4]; M[(y * w + x) * 2 + 1] = mo[(s + x) * 4 + 1]; } }
    return { colour: C, depth: D, motion: M }; }
  return { draw, read, street, cam, cost, target };
}
