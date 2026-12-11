// Builds: 5.12.2 (C5: step 1 of the post chain, bloom in high range before exposure).
// Six levels from half size: a 13-tap downsample, with a Karis average on the first level so one bright point does
// not flicker; a 9-tap tent upsample, each level mixed into the next one up by the note's share; the scene clamped
// before the first level. The result is mixed with the scene energy-conserving (a mix, never an add), so bloom
// weighs lamps, lit windows and signs by their brightness and takes as much light out of the picture as it spreads.
// Halation (light-weather.json colour_grade.bloom_halation.halation_red): the red channel mixes that share more,
// so a lamp's halo leans faintly red. Every number is a row of data/look.json or light-weather.json.
import { THREE } from './core.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const DOWN = `uniform sampler2D tDiffuse; uniform vec2 uTexel; uniform float uClamp; uniform float uKaris; varying vec2 vUv;
  vec3 tap(float x, float y){ return clamp(texture2D(tDiffuse, vUv + vec2(x, y) * uTexel).rgb, 0.0, uClamp); }
  float kw(vec3 c){ return 1.0 / (1.0 + dot(c, vec3(0.2126, 0.7152, 0.0722))); }
  void main(){
    vec3 a = tap(-2.0, 2.0), b = tap(0.0, 2.0), c = tap(2.0, 2.0), d = tap(-2.0, 0.0), e = tap(0.0, 0.0), f = tap(2.0, 0.0);
    vec3 g = tap(-2.0, -2.0), h = tap(0.0, -2.0), i = tap(2.0, -2.0), j = tap(-1.0, 1.0), k = tap(1.0, 1.0), l = tap(-1.0, -1.0), m = tap(1.0, -1.0);
    vec3 g0 = (j + k + l + m) * 0.25, g1 = (a + b + d + e) * 0.25, g2 = (b + c + e + f) * 0.25, g3 = (d + e + g + h) * 0.25, g4 = (e + f + h + i) * 0.25;
    vec3 o = g0 * 0.5 + (g1 + g2 + g3 + g4) * 0.125;
    if (uKaris > 0.5) { float w0 = 0.5 * kw(g0), w1 = 0.125 * kw(g1), w2 = 0.125 * kw(g2), w3 = 0.125 * kw(g3), w4 = 0.125 * kw(g4);
      o = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4); }
    gl_FragColor = vec4(o, 1.0); }`;
const TENT = `vec3 tent(sampler2D t, vec2 uv, vec2 p){
    vec3 s = texture2D(t, uv).rgb * 4.0;
    s += (texture2D(t, uv + vec2(p.x, 0.0)).rgb + texture2D(t, uv - vec2(p.x, 0.0)).rgb + texture2D(t, uv + vec2(0.0, p.y)).rgb + texture2D(t, uv - vec2(0.0, p.y)).rgb) * 2.0;
    s += texture2D(t, uv + p).rgb + texture2D(t, uv - p).rgb + texture2D(t, uv + vec2(p.x, -p.y)).rgb + texture2D(t, uv + vec2(-p.x, p.y)).rgb;
    return s / 16.0; }`;
const UP = `uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uBlend; varying vec2 vUv;
  ${TENT}
  void main(){ gl_FragColor = vec4(mix(texture2D(tHigh, vUv).rgb, tent(tLow, vUv, uTexel), uBlend), 1.0); }`;
const MIX = `uniform sampler2D tDiffuse; uniform sampler2D tLow; uniform vec2 uTexel; uniform vec3 uMix; uniform float uDirt; varying vec2 vUv;
  ${TENT}
  float dirt(vec2 uv){ vec2 p = uv * vec2(9.0, 5.0); float a = pow(max(0.0, sin(p.x * 2.1 + sin(p.y * 1.7))), 10.0); a += pow(max(0.0, sin(p.y * 3.3 + sin(p.x * 2.7))), 14.0); return clamp(a, 0.0, 1.0); }
  void main(){ vec3 s = texture2D(tDiffuse, vUv).rgb; vec3 b = tent(tLow, vUv, uTexel); b *= 1.0 + uDirt * (dirt(vUv) * 2.2 - 0.6); gl_FragColor = vec4(mix(s, b, uMix), 1.0); }`;
const quad = (frag, uniforms) => new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VERT, fragmentShader: frag }));

// o: { levels, blend, clamp } from data/look.json; strength and halation are set every frame by the look.
export class BloomChain extends Pass {
  constructor(o) {
    super();
    this.levels = o.levels;
    this.strength = 0;
    this.halation = 0;
    this.dirt = 0;
    this.down = [];
    this.up = [];
    for (let i = 0; i < this.levels; i++) {
      const mk = () => new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false });
      this.down.push(mk());
      if (i < this.levels - 1) this.up.push(mk());
    }
    this.qDown = quad(DOWN, { tDiffuse: { value: null }, uTexel: { value: new THREE.Vector2() }, uClamp: { value: o.clamp }, uKaris: { value: 0 } });
    this.qUp = quad(UP, { tLow: { value: null }, tHigh: { value: null }, uTexel: { value: new THREE.Vector2() }, uBlend: { value: o.blend } });
    this.qMix = quad(MIX, { tDiffuse: { value: null }, tLow: { value: null }, uTexel: { value: new THREE.Vector2() }, uMix: { value: new THREE.Vector3() }, uDirt: { value: 0 } });
  }
  setSize(w, h) {
    this.w = w;
    this.h = h;
    for (let i = 0; i < this.levels; i++) {
      const lw = Math.max(1, Math.round(w / (2 << i))),
        lh = Math.max(1, Math.round(h / (2 << i)));
      this.down[i].setSize(lw, lh);
      if (this.up[i]) this.up[i].setSize(lw, lh);
    }
  }
  render(renderer, writeBuffer, readBuffer) {
    const old = renderer.getRenderTarget(),
      d = this.qDown.material.uniforms,
      u = this.qUp.material.uniforms,
      m = this.qMix.material.uniforms;
    let src = readBuffer;
    for (let i = 0; i < this.levels; i++) {
      d.tDiffuse.value = src.texture;
      d.uTexel.value.set(1 / src.width, 1 / src.height);
      d.uKaris.value = i === 0 ? 1 : 0;
      renderer.setRenderTarget(this.down[i]);
      this.qDown.render(renderer);
      src = this.down[i];
    }
    let low = this.down[this.levels - 1];
    for (let i = this.levels - 2; i >= 0; i--) {
      u.tLow.value = low.texture;
      u.tHigh.value = this.down[i].texture;
      u.uTexel.value.set(1 / low.width, 1 / low.height);
      renderer.setRenderTarget(this.up[i]);
      this.qUp.render(renderer);
      low = this.up[i];
    }
    m.tDiffuse.value = readBuffer.texture;
    m.tLow.value = low.texture;
    m.uTexel.value.set(1 / low.width, 1 / low.height);
    m.uMix.value.set(Math.min(1, this.strength * (1 + this.halation)), this.strength, this.strength);
    m.uDirt.value = this.dirt;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    this.qMix.render(renderer);
    renderer.setRenderTarget(old);
  }
  dispose() {
    for (const t of this.down) t.dispose();
    for (const t of this.up) t.dispose();
    this.qDown.dispose();
    this.qUp.dispose();
    this.qMix.dispose();
  }
}
