// Builds: 5.12.2's motion blur switch (AX-03), off by default; switched on, the code note's camera-only reprojection
// (2.3 pass 7; 4, the motion blur row): each pixel's point is found from the scene's depth and put through the last
// drawn frame's view and projection; the blur runs along that screen motion, 9 taps, at most 0.018 of the screen,
// the sky skipped, the shutter min(0.5, (1/190) / frame time). It blurs the camera's turn and travel only, never a
// moving car or person (no per-object motion). After the contact shadow and before bloom, in high range, as the
// note orders it. A camera cut (a jump of more than look.motion_blur_cut_m in one drawn frame) starts afresh.
// Render code only: no state of the game is read or changed beyond the camera it draws with.
import { THREE } from './core.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { num } from '../game/data.js';

const M = {
  taps: num('look.motion_blur_taps'),
  max: num('look.motion_blur_max_screen'),
  shutterMax: num('look.motion_blur_shutter_max'),
  shutterS: num('look.motion_blur_shutter_s'),
  cut: num('look.motion_blur_cut_m'),
};
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }';

export class CameraBlurPass extends Pass {
  constructor() {
    super();
    this.camera = null;
    this.depth = () => null;
    this.dt = 1 / 60;
    this.prev = new THREE.Matrix4();
    this.prevPos = new THREE.Vector3();
    this.fresh = true;
    this.vp = new THREE.Matrix4();
    this.mat = new THREE.ShaderMaterial({
      uniforms: {
        tScene: { value: null },
        tDepth: { value: null },
        uInvViewProj: { value: new THREE.Matrix4() },
        uPrevViewProj: { value: new THREE.Matrix4() },
        uShutter: { value: 0 },
        uMax: { value: M.max },
      },
      vertexShader: VS,
      fragmentShader: `uniform sampler2D tScene; uniform sampler2D tDepth; uniform mat4 uInvViewProj; uniform mat4 uPrevViewProj; uniform float uShutter; uniform float uMax; varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tScene, vUv).rgb;
          float d = texture2D(tDepth, vUv).x;
          if (d >= 1.0 || uShutter <= 0.0) { gl_FragColor = vec4(c, 1.0); return; }
          vec4 w = uInvViewProj * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); w /= w.w;
          vec4 p = uPrevViewProj * w; vec2 prev = p.xy / p.w * 0.5 + 0.5;
          vec2 v = (vUv - prev) * uShutter; float l = length(v); if (l > uMax) v *= uMax / l;
          vec3 s = vec3(0.0);
          for (int i = 0; i < ${M.taps}; i++) s += texture2D(tScene, vUv + v * (float(i) / ${(M.taps - 1).toFixed(1)} - 0.5)).rgb;
          gl_FragColor = vec4(s / ${M.taps.toFixed(1)}, 1.0); }`,
      depthTest: false,
      depthWrite: false,
    });
    // the blur is drawn into a target of its own, then copied on: the depth it samples is the scene target's own
    // depth attachment, and a target cannot be drawn into while its attachment is read (a feedback loop)
    this.rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false });
    this.copyMat = new THREE.ShaderMaterial({
      uniforms: { tSrc: { value: null } },
      vertexShader: VS,
      fragmentShader: 'uniform sampler2D tSrc; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(tSrc, vUv).rgb, 1.0); }',
      depthTest: false,
      depthWrite: false,
    });
    this.quad = new FullScreenQuad(this.mat);
  }
  setSize(w, h) {
    this.rt.setSize(w, h);
  }
  // switched off: the next frame drawn with it on starts afresh, never blurring across the time it was off
  reset() {
    this.fresh = true;
  }
  render(renderer, writeBuffer, readBuffer) {
    const cam = this.camera,
      depth = this.depth(),
      u = this.mat.uniforms;
    u.tScene.value = readBuffer.texture;
    u.tDepth.value = depth;
    this.vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    const cut = this.fresh || !depth || cam.position.distanceTo(this.prevPos) > M.cut;
    u.uShutter.value = cut ? 0 : Math.min(M.shutterMax, M.shutterS / Math.max(this.dt, 1e-3));
    u.uInvViewProj.value.copy(this.vp).invert();
    u.uPrevViewProj.value.copy(cut ? this.vp : this.prev);
    this.quad.material = this.mat;
    renderer.setRenderTarget(this.rt);
    this.quad.render(renderer);
    this.copyMat.uniforms.tSrc.value = this.rt.texture;
    this.quad.material = this.copyMat;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    this.quad.render(renderer);
    this.prev.copy(this.vp);
    this.prevPos.copy(cam.position);
    this.fresh = false;
  }
  dispose() {
    this.mat.dispose();
    this.copyMat.dispose();
    this.rt.dispose();
    this.quad.dispose();
  }
}
