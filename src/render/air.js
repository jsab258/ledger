// J07a exploration: air with depth, after SALTLINE-CODE-NOTE 2.4. A half-size raymarch through the scene's own
// depth picture: the air's density falls with height, the sun scatters in it with a two-lobe phase (so looking
// toward the sun is much brighter), and beyond 170 m an analytic far haze takes over. The result is blurred and
// composited as colour times transmittance plus in-scatter, before bloom and the grade. Presentation only.
import { THREE } from './core.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const MARCH = `uniform sampler2D tDepth; uniform mat4 uProjInv; uniform mat4 uCamWorld; uniform vec3 uCamPos; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uAmbCol; uniform float uDensity; uniform float uFar; uniform float uSunVis; uniform float uWeather; varying vec2 vUv;
  float hg(float mu, float g){ float g2 = g * g; return (1.0 - g2) / (12.5664 * pow(max(1.0 + g2 - 2.0 * g * mu, 1e-4), 1.5)); }
  float hash(float n){ return fract(sin(n) * 43758.5453); }
  void main(){
    float dz = texture2D(tDepth, vUv).x;
    if (dz >= 0.99999) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }   // the sky carries its own air
    vec2 ndc = vUv * 2.0 - 1.0;
    vec4 vp = uProjInv * vec4(ndc, dz * 2.0 - 1.0, 1.0);
    vp.xyz /= max(vp.w, 1e-6);
    vec3 wp = (uCamWorld * vec4(vp.xyz, 1.0)).xyz;
    vec3 d = wp - uCamPos; float dist = length(d);
    vec3 rd = d / max(dist, 1e-4);
    float maxD = min(dist, uFar);
    float mu = dot(rd, uSunDir);
    float ph = hg(mu, 0.78) * 0.55 + hg(mu, 0.25) * 0.45;
    vec3 sunS = uSunCol * ph * uSunVis * 5.6;
    float jitter = hash(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)));
    float tPrev = 0.0, trans = 1.0; vec3 inscat = vec3(0.0);
    for (int i = 0; i < __STEPS__; i++) {
      float f = (float(i) + jitter) / float(__STEPS__);
      float t = maxD * (f * f * 0.72 + f * 0.28);          // steps packed toward the eye
      vec3 p = uCamPos + rd * t;
      float h = max(p.y, 0.0);
      float shape = 0.30 + 0.70 * exp(-h / 5.5);           // density falls with height
      float dens = uDensity * shape * uWeather;
      float dt = max(t - tPrev, 0.0);
      inscat += trans * dens * (sunS + uAmbCol) * dt;
      trans *= exp(-dens * dt);
      tPrev = t;
    }
    gl_FragColor = vec4(inscat, trans);
  }`;
const BLUR = `uniform sampler2D tAir; uniform vec2 uTexel; varying vec2 vUv;
  void main(){ vec4 s = texture2D(tAir, vUv) * 4.0;
    s += texture2D(tAir, vUv + vec2(uTexel.x, 0.0)) * 2.0; s += texture2D(tAir, vUv - vec2(uTexel.x, 0.0)) * 2.0;
    s += texture2D(tAir, vUv + vec2(0.0, uTexel.y)) * 2.0; s += texture2D(tAir, vUv - vec2(0.0, uTexel.y)) * 2.0;
    s += texture2D(tAir, vUv + uTexel); s += texture2D(tAir, vUv - uTexel);
    s += texture2D(tAir, vUv + vec2(uTexel.x, -uTexel.y)); s += texture2D(tAir, vUv + vec2(-uTexel.x, uTexel.y));
    gl_FragColor = s / 16.0; }`;
const MIX = `uniform sampler2D tDiffuse; uniform sampler2D tAir; varying vec2 vUv;
  void main(){ vec4 c = texture2D(tDiffuse, vUv); vec4 a = texture2D(tAir, vUv);
    vec3 col = c.rgb * a.a + a.rgb;
    gl_FragColor = vec4(col, c.a); }`;
const quad = (frag, uniforms) => new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VERT, fragmentShader: frag }));

// o: { steps, density, farM, farHaze } from data/look.json's look.salt_air_* rows.
export class AirPass extends Pass {
  constructor(o) {
    super();
    this.o = o;
    this.rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false });
    this.rt2 = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false });
    this.qMarch = quad(MARCH.replaceAll("__STEPS__", String(o.steps)), {
      tDepth: { value: null },
      uProjInv: { value: new THREE.Matrix4() },
      uCamWorld: { value: new THREE.Matrix4() },
      uCamPos: { value: new THREE.Vector3() },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunCol: { value: new THREE.Color(1, 0.8, 0.6) },
      uAmbCol: { value: new THREE.Color(0.1, 0.11, 0.12) },
      uDensity: { value: o.density },
      uFar: { value: o.farM },
      uSunVis: { value: 1 },
      uWeather: { value: 1 },
    });
    this.qBlur = quad(BLUR, { tAir: { value: null }, uTexel: { value: new THREE.Vector2(1 / 2, 1 / 2) } });
    this.qMix = quad(MIX, { tDiffuse: { value: null }, tAir: { value: null } });
  }
  setDepth(depthTexture) { this.qMarch.material.uniforms.tDepth.value = depthTexture; }
  setSize(w, h) {
    this.w = w; this.h = h;
    const hw = Math.max(1, Math.round(w / 2)), hh = Math.max(1, Math.round(h / 2));
    this.rt.setSize(hw, hh); this.rt2.setSize(hw, hh);
    this.qBlur.material.uniforms.uTexel.value.set(1 / hw, 1 / hh);
  }
  render(renderer, writeBuffer, readBuffer) {
    const old = renderer.getRenderTarget(), m = this.qMarch.material.uniforms;
    renderer.setRenderTarget(this.rt); this.qMarch.render(renderer);
    this.qBlur.material.uniforms.tAir.value = this.rt.texture;
    renderer.setRenderTarget(this.rt2); this.qBlur.render(renderer);
    const u = this.qMix.material.uniforms;
    u.tDiffuse.value = readBuffer.texture; u.tAir.value = this.rt2.texture;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer); this.qMix.render(renderer);
    renderer.setRenderTarget(old);
  }
  dispose() { this.rt.dispose(); this.rt2.dispose(); this.qMarch.dispose(); this.qBlur.dispose(); this.qMix.dispose(); }
}
