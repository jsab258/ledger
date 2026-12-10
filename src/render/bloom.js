// Builds: 5.12.2 step 1, bloom in high range before exposure, as the code note does it (2.3 rows 8 and 9, 2.10 item 3):
// six levels from half size; a 13-tap downsample with a Karis average on the first level (weight 1 / (1 + luma x
// 0.08)) and a clamp of 400; a 9-tap tent upsample through five levels, 0.62 toward the wider level each time; mixed
// energy-conserving (a mix, never an add) at the state's strength (look.js bloomOf). Sodium halation
// (colour_grade.bloom_halation.halation_red): while the lamps burn, the red channel alone is mixed further toward the
// bloom's red, a faint red bleed round the sodium lamps (B-115). Render code only; numbers from data/tune.json look.*.
import { THREE } from './core.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { num } from '../game/data.js';

const B = {
  levels: num('look.bloom_levels'),
  karis: num('look.bloom_karis_luma_scale'),
  clamp: num('look.bloom_clamp'),
  upMix: num('look.bloom_up_mix'),
};
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }';
const LUMA = 'vec3(0.2126, 0.7152, 0.0722)';
// a 9-tap tent of a texture at its own texel size
const TENT = `vec3 tent(sampler2D t, vec2 uv, vec2 k){
  vec3 s = texture2D(t, uv + vec2(-k.x, -k.y)).rgb + texture2D(t, uv + vec2(k.x, -k.y)).rgb + texture2D(t, uv + vec2(-k.x, k.y)).rgb + texture2D(t, uv + vec2(k.x, k.y)).rgb;
  s += 2.0 * (texture2D(t, uv + vec2(0.0, -k.y)).rgb + texture2D(t, uv + vec2(0.0, k.y)).rgb + texture2D(t, uv + vec2(-k.x, 0.0)).rgb + texture2D(t, uv + vec2(k.x, 0.0)).rgb);
  return (s + 4.0 * texture2D(t, uv).rgb) / 16.0; }`;

export class LookBloomPass extends Pass {
  constructor(w, h) {
    super();
    this.strength = 0;
    this.halation = 0;
    this.down = [];
    this.up = [];
    const rt = () => new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    for (let i = 0; i < B.levels; i++) {
      this.down.push(rt());
      if (i < B.levels - 1) this.up.push(rt());
    }
    this.downMat = new THREE.ShaderMaterial({
      uniforms: { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uKaris: { value: 0 }, uClamp: { value: B.clamp } },
      vertexShader: VS,
      fragmentShader: `uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uKaris; uniform float uClamp; varying vec2 vUv;
        vec3 s(vec2 o){ return min(max(texture2D(tSrc, vUv + o * uTexel).rgb, vec3(0.0)), vec3(uClamp)); }
        float kw(vec3 c){ return 1.0 / (1.0 + dot(c, ${LUMA}) * uKaris); }
        void main(){
          vec3 a = s(vec2(-2.0, -2.0)), b = s(vec2(0.0, -2.0)), c = s(vec2(2.0, -2.0));
          vec3 d = s(vec2(-1.0, -1.0)), e = s(vec2(1.0, -1.0));
          vec3 f = s(vec2(-2.0, 0.0)), g = s(vec2(0.0, 0.0)), h = s(vec2(2.0, 0.0));
          vec3 i = s(vec2(-1.0, 1.0)), j = s(vec2(1.0, 1.0));
          vec3 k = s(vec2(-2.0, 2.0)), l = s(vec2(0.0, 2.0)), m = s(vec2(2.0, 2.0));
          vec3 g0 = (d + e + i + j) * 0.25, g1 = (a + b + f + g) * 0.25, g2 = (b + c + g + h) * 0.25, g3 = (f + g + k + l) * 0.25, g4 = (g + h + l + m) * 0.25;
          float w0 = 0.5, w1 = 0.125, w2 = 0.125, w3 = 0.125, w4 = 0.125;
          if (uKaris > 0.0) { w0 *= kw(g0); w1 *= kw(g1); w2 *= kw(g2); w3 *= kw(g3); w4 *= kw(g4); }
          gl_FragColor = vec4((g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4), 1.0); }`,
      depthTest: false,
      depthWrite: false,
    });
    this.upMat = new THREE.ShaderMaterial({
      uniforms: { tLow: { value: null }, tHigh: { value: null }, uTexel: { value: new THREE.Vector2() }, uMix: { value: B.upMix } },
      vertexShader: VS,
      fragmentShader: `uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix; varying vec2 vUv;
        ${TENT}
        void main(){ gl_FragColor = vec4(mix(texture2D(tHigh, vUv).rgb, tent(tLow, vUv, uTexel), uMix), 1.0); }`,
      depthTest: false,
      depthWrite: false,
    });
    this.mixMat = new THREE.ShaderMaterial({
      uniforms: { tScene: { value: null }, tBloom: { value: null }, uTexel: { value: new THREE.Vector2() }, uStrength: { value: 0 }, uHal: { value: 0 } },
      vertexShader: VS,
      fragmentShader: `uniform sampler2D tScene; uniform sampler2D tBloom; uniform vec2 uTexel; uniform float uStrength; uniform float uHal; varying vec2 vUv;
        ${TENT}
        void main(){ vec3 c = max(texture2D(tScene, vUv).rgb, vec3(0.0)); vec3 b = tent(tBloom, vUv, uTexel);
          c = mix(c, b, uStrength);
          c.r = mix(c.r, b.r, uHal);
          gl_FragColor = vec4(c, 1.0); }`,
      depthTest: false,
      depthWrite: false,
    });
    this.quad = new FullScreenQuad(this.downMat);
    this.setSize(w, h);
  }
  setSize(w, h) {
    for (let i = 0; i < B.levels; i++) {
      const lw = Math.max(1, Math.floor(w / Math.pow(2, i + 1))),
        lh = Math.max(1, Math.floor(h / Math.pow(2, i + 1)));
      this.down[i].setSize(lw, lh);
      if (i < B.levels - 1) this.up[i].setSize(lw, lh);
    }
  }
  render(renderer, writeBuffer, readBuffer) {
    const keep = renderer.autoClear;
    renderer.autoClear = false;
    // down: the scene to half size with the Karis average, then each level to the next
    let src = readBuffer.texture,
      sw = readBuffer.width,
      sh = readBuffer.height;
    this.quad.material = this.downMat;
    for (let i = 0; i < B.levels; i++) {
      const u = this.downMat.uniforms;
      u.tSrc.value = src;
      u.uTexel.value.set(1 / sw, 1 / sh);
      u.uKaris.value = i === 0 ? B.karis : 0;
      renderer.setRenderTarget(this.down[i]);
      this.quad.render(renderer);
      src = this.down[i].texture;
      sw = this.down[i].width;
      sh = this.down[i].height;
    }
    // up: each level mixed toward the tent of the wider one below it
    this.quad.material = this.upMat;
    let low = this.down[B.levels - 1];
    for (let i = B.levels - 2; i >= 0; i--) {
      const u = this.upMat.uniforms;
      u.tLow.value = low.texture;
      u.tHigh.value = this.down[i].texture;
      u.uTexel.value.set(1 / low.width, 1 / low.height);
      renderer.setRenderTarget(this.up[i]);
      this.quad.render(renderer);
      low = this.up[i];
    }
    // the mix into the scene, energy-conserving
    this.quad.material = this.mixMat;
    const u = this.mixMat.uniforms;
    u.tScene.value = readBuffer.texture;
    u.tBloom.value = this.up[0].texture;
    u.uTexel.value.set(1 / this.up[0].width, 1 / this.up[0].height);
    u.uStrength.value = this.strength;
    u.uHal.value = this.halation;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    this.quad.render(renderer);
    renderer.autoClear = keep;
  }
  dispose() {
    for (const r of [...this.down, ...this.up]) r.dispose();
    this.downMat.dispose();
    this.upMat.dispose();
    this.mixMat.dispose();
    this.quad.dispose();
  }
}
