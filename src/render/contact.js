// Builds: 5.12.5 (C5: the contact shadow from the screen, occlusion on ambient light only).
// A half-resolution pass rebuilds each pixel's place from the depth picture and counts how much of the ground and
// walls near it (a spiral of taps over a radius in metres that grows with distance) stand between it and the open
// sky; a depth-aware blur and the mix follow at full size. The darkening is faded on lit pixels, so it grounds
// what stands on the street and puts no grey wash on lit surfaces, and carries a faint cool tint. It works on the
// high-range scene before the measure, bloom and exposure. Off on the low preset (5.12.7). Every number is a row
// of data/look.json. Presentation only.
import { THREE } from './core.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const PLACE = `uniform sampler2D tDepth; uniform vec4 uCam;
  float zAt(vec2 uv){ float d = texture2D(tDepth, uv).x; return uCam.x * uCam.y / (uCam.y - d * (uCam.y - uCam.x)); }
  vec3 pAt(vec2 uv){ float z = zAt(uv); return vec3((uv * 2.0 - 1.0) * vec2(uCam.z * uCam.w, uCam.z) * z, z); }`;
const OCCLUDE = (taps) => `${PLACE}
  uniform vec4 uRad; uniform vec2 uBias; uniform vec2 uFade; uniform float uTurns; uniform float uShare; varying vec2 vUv;
  void main(){
    if (texture2D(tDepth, vUv).x >= 0.999999) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }   // the sky
    vec3 p = pAt(vUv), n = -normalize(cross(dFdx(p), dFdy(p)));
    float r = uRad.x * (uRad.y + uRad.z * clamp(p.z / uRad.w, 0.0, 1.0)), ruv = 0.5 * r / (p.z * uCam.z), bias = uBias.x + uBias.y * p.z;
    float a0 = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853, s = 0.0;
    for (int i = 0; i < ${taps}; i++) {
      float t = (float(i) + 0.5) / ${taps}.0, a = a0 + t * uTurns * 6.2831853;
      vec3 v = pAt(vUv + vec2(cos(a) / uCam.w, sin(a)) * t * ruv) - p;
      float d2 = dot(v, v);
      s += max(dot(v, n) - bias, 0.0) / (d2 + 0.02) * (1.0 - smoothstep(r * r, 4.0 * r * r, d2));
    }
    gl_FragColor = vec4(clamp(s * uShare / ${taps}.0, 0.0, 1.0) * (1.0 - smoothstep(uFade.x, uFade.y, p.z)), 0.0, 0.0, 1.0); }`;
const MIX = `${PLACE}
  uniform sampler2D tDiffuse; uniform sampler2D tAo; uniform vec2 uTexel; uniform float uExposure; uniform vec4 uLit; uniform vec3 uTint; varying vec2 vUv;
  float z0; float sum; float wsum;
  void tap(float x, float y){ vec2 uv = vUv + vec2(x, y) * uTexel; float w = max(1.0 - abs(zAt(uv) - z0) / (0.1 + 0.05 * z0), 0.0); sum += texture2D(tAo, uv).x * w; wsum += w; }
  void main(){ vec4 c = texture2D(tDiffuse, vUv);
    z0 = zAt(vUv); sum = 0.0; wsum = 0.0;
    tap(0.0, 0.0); tap(1.5, 0.0); tap(-1.5, 0.0); tap(0.75, 1.3); tap(-0.75, 1.3); tap(0.75, -1.3); tap(-0.75, -1.3);   // seven taps, by depth
    float ao = sum / max(wsum, 1e-4);
    float lit = smoothstep(uLit.x, uLit.y, dot(c.rgb, vec3(0.2126, 0.7152, 0.0722)) * uExposure);
    float k = ao * uLit.z * (1.0 - uLit.w * lit);
    gl_FragColor = vec4(c.rgb * ((1.0 - k) + k * uTint), c.a); }`;
const quad = (frag, uniforms) => new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VERT, fragmentShader: frag }));

// o: the rows of data/look.json (taps [count, turns], radius [m, near share, far share, by m], bias [base, a metre],
// fade [from m, to m], lit [low, high, strength, lit share], tint, share); exposure is set every frame by the look.
export class ContactShadow extends Pass {
  constructor(camera, o) {
    super();
    this.camera = camera;
    this.exposure = 1;
    this.rt = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: false });
    const cam = { value: new THREE.Vector4() };
    this.qAo = quad(OCCLUDE(o.taps[0]), {
      tDepth: { value: null },
      uCam: cam,
      uRad: { value: new THREE.Vector4(...o.radius) },
      uBias: { value: new THREE.Vector2(...o.bias) },
      uFade: { value: new THREE.Vector2(...o.fade) },
      uTurns: { value: o.taps[1] },
      uShare: { value: o.share },
    });
    this.qMix = quad(MIX, {
      tDepth: { value: null },
      uCam: cam,
      tDiffuse: { value: null },
      tAo: { value: this.rt.texture },
      uTexel: { value: new THREE.Vector2() },
      uExposure: { value: 1 },
      uLit: { value: new THREE.Vector4(...o.lit) },
      uTint: { value: new THREE.Vector3(...o.tint) },
    });
  }
  setSize(w, h) {
    this.rt.setSize(Math.max(1, Math.round(w / 2)), Math.max(1, Math.round(h / 2)));
    this.qMix.material.uniforms.uTexel.value.set(1 / this.rt.width, 1 / this.rt.height);
  }
  render(renderer, writeBuffer, readBuffer) {
    const old = renderer.getRenderTarget(),
      a = this.qAo.material.uniforms,
      m = this.qMix.material.uniforms,
      c = this.camera;
    a.uCam.value.set(c.near, c.far, Math.tan((c.fov * Math.PI) / 360), c.aspect);
    a.tDepth.value = m.tDepth.value = readBuffer.depthTexture;
    m.tDiffuse.value = readBuffer.texture;
    m.uExposure.value = this.exposure;
    renderer.setRenderTarget(this.rt);
    this.qAo.render(renderer);
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    this.qMix.render(renderer);
    renderer.setRenderTarget(old);
  }
  dispose() {
    this.rt.dispose();
    this.qAo.dispose();
    this.qMix.dispose();
  }
}
