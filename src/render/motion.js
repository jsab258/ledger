// Builds: 5.12.2 AX-03 (C5: the motion blur switch, off by default; camera-only reprojection).
// With the switch on (Settings, ax.motion_blur) each pixel's place in the world is rebuilt from the scene's depth
// and put through the last drawn frame's camera: the difference is how far the camera's own move carried it across
// the screen. The picture is averaged along a share of that line (the shutter: an exposure of 1/190 s, at most half
// the frame's time), no longer than 0.018 of the screen, in nine taps. The sky is skipped, both as a pixel and as a
// tap, so a roofline never smears into it. Moving cars and people are not blurred: only the camera's move is known
// here. A cut (indoors or out, or a camera that moved faster than anything in the town can) draws one sharp frame.
// It works on the high-range picture after the measure and the contact shadow and before bloom, so eye adaptation
// never sees it. With the switch off the pass is not in the chain at all. Every number is a row of data/look.json.
// Presentation only.
import { THREE } from './core.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const BLUR = (taps) => `uniform sampler2D tDiffuse; uniform sampler2D tDepth; uniform mat4 uBack; uniform float uShutter; uniform float uMax; varying vec2 vUv;
  void main(){ vec4 c = texture2D(tDiffuse, vUv);
    float d = texture2D(tDepth, vUv).x;
    if (d >= 0.999999 || uShutter <= 0.0) { gl_FragColor = c; return; }                 // the sky is skipped
    vec4 was = uBack * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);                       // this point on the last frame's screen
    if (was.w <= 0.0) { gl_FragColor = c; return; }                                     // it stood behind the last camera
    vec2 v = (vUv - (was.xy / was.w * 0.5 + 0.5)) * uShutter;
    float len = length(v);
    if (len < 1e-5) { gl_FragColor = c; return; }
    v *= min(1.0, uMax / len);                                                          // never longer than the limit
    vec3 s = c.rgb; float n = 1.0;
    for (int i = 0; i < ${taps}; i++) {
      float t = float(i) / ${taps - 1}.0 - 0.5;
      if (abs(t) < 1e-4) continue;                                                      // the middle tap is the pixel itself
      vec2 uv = vUv + v * t;
      if (texture2D(tDepth, uv).x >= 0.999999) continue;                                // the sky is never drawn across the street
      s += texture2D(tDiffuse, uv).rgb; n += 1.0;
    }
    gl_FragColor = vec4(s / n, c.a); }`;
const COPY = 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ gl_FragColor = texture2D(tDiffuse, vUv); }';
const quad = (frag, uniforms) => new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VERT, fragmentShader: frag }));

// The scene's depth picture belongs to the buffer the scene was drawn into; a pass further down the chain may be
// handed the other buffer. This pass, set straight after the scene's, notes it for the passes that ask.
export class DepthNote extends Pass {
  constructor(holder) {
    super();
    this.needsSwap = false;
    this.holder = holder;
  }
  render(renderer, writeBuffer, readBuffer) {
    this.holder.depth = readBuffer.depthTexture;
  }
}

// o: the rows of data/look.json (taps, max: the longest blur as a share of the screen, shutterMax: the largest
// share of a frame's move, shutterHz: one over the exposure in seconds, cutMS: a camera faster than this cut).
// holder.depth is the scene's depth picture (DepthNote). time is set by the frame: the clock of the drawn frame.
export class MotionBlur extends Pass {
  constructor(camera, o, holder) {
    super();
    this.needsSwap = false; // the blur is drawn into its own picture and copied back: the scene's depth is never read while its own buffer is drawn into
    this.camera = camera;
    this.o = o;
    this.holder = holder;
    this.time = 0;
    this.last = null; // the last drawn frame: its clock, its camera matrix and where the camera stood
    this.cutNext = true;
    this.state = { shutter: 0, cut: true }; // what the last frame did, for the builder's probe
    this.vp = new THREE.Matrix4();
    this.prev = new THREE.Matrix4();
    this.at = new THREE.Vector3();
    this.was = new THREE.Vector3();
    this.rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false });
    this.qBlur = quad(BLUR(o.taps), {
      tDiffuse: { value: null },
      tDepth: { value: null },
      uBack: { value: new THREE.Matrix4() },
      uShutter: { value: 0 },
      uMax: { value: o.max },
    });
    this.qCopy = quad(COPY, { tDiffuse: { value: this.rt.texture } });
  }
  // the next frame is a cut: nothing moved, the camera is somewhere else
  cut() {
    this.cutNext = true;
  }
  setSize(w, h) {
    this.rt.setSize(w, h);
  }
  render(renderer, writeBuffer, readBuffer) {
    const c = this.camera,
      u = this.qBlur.material.uniforms,
      depth = this.holder.depth;
    this.vp.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
    this.at.setFromMatrixPosition(c.matrixWorld);
    const dt = this.last === null ? 0 : this.time - this.last;
    let shutter = 0,
      cut = this.cutNext || this.last === null;
    if (!cut && dt > 0) {
      if (this.at.distanceTo(this.was) / dt > this.o.cutMS) cut = true;
      else shutter = Math.min(this.o.shutterMax, 1 / this.o.shutterHz / dt);
    }
    this.state.shutter = shutter;
    this.state.cut = cut;
    if (shutter > 0 && depth) {
      u.uBack.value.copy(this.vp).invert().premultiply(this.prev);
      u.uShutter.value = shutter;
      u.tDiffuse.value = readBuffer.texture;
      u.tDepth.value = depth;
      const old = renderer.getRenderTarget();
      renderer.setRenderTarget(this.rt);
      this.qBlur.render(renderer);
      renderer.setRenderTarget(readBuffer);
      this.qCopy.render(renderer);
      renderer.setRenderTarget(old);
    }
    this.prev.copy(this.vp);
    this.was.copy(this.at);
    this.last = this.time;
    this.cutNext = false;
  }
  dispose() {
    this.rt.dispose();
    this.qBlur.dispose();
    this.qCopy.dispose();
  }
}
