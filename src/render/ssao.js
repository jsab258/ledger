// Builds: 5.12.5's contact shadow from the screen, as the code note does it (2.3 passes 1 to 3 and 6; 4, the
// occlusion row): half-resolution ambient occlusion rebuilt from the scene's depth, normals rebuilt from depth;
// 12 taps in a three-turn spiral (Scalable Ambient Obscurance's estimator, the falloff (R^2 - v.v) cubed); radius
// 0.9 m growing with distance as 0.6 + 0.4 x clamp(z / 12); bias 0.015 + 0.004 z; faded out between 70 and 140 m;
// a 7-tap depth-aware bilateral blur, horizontal then vertical (tolerance 0.04); then the composite at full size:
// a joint bilateral upsample (4 taps, weight 1 / (0.015 + |dz| / z)), applied to ambient light only, faded on lit
// pixels by smoothstep(0.16, 0.85, luma x exposure), strength 0.95 x (1 - 0.8 x lit), a faint cool tint
// (0, 0.03, 0.07). In high range, before bloom and exposure. Off on low (5.12.7). Every number is data/look.json's.
// Render code only: it reads the depth the scene pass wrote and changes no state.
import { THREE } from './core.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { num } from '../game/data.js';

const O = {
  taps: num('look.ao_taps'),
  turns: num('look.ao_spiral_turns'),
  radius: num('look.ao_radius_m'),
  nearShare: num('look.ao_radius_near_share'),
  growZ: num('look.ao_radius_grow_z_m'),
  bias: num('look.ao_bias_m'),
  biasPerM: num('look.ao_bias_per_m'),
  fadeNear: num('look.ao_fade_near_m'),
  fadeFar: num('look.ao_fade_far_m'),
  intensity: num('look.ao_intensity'),
  blurTol: num('look.ao_blur_tolerance'),
  upEps: num('look.ao_upsample_eps'),
  litLo: num('look.ao_lit_lo'),
  litHi: num('look.ao_lit_hi'),
  strength: num('look.ao_strength'),
  litShare: num('look.ao_lit_share'),
  tint: [num('look.ao_tint_r'), num('look.ao_tint_g'), num('look.ao_tint_b')],
  scale: num('look.ao_resolution'),
};
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }';
// the view-space point under a screen place, from the depth buffer and the camera's inverse projection
const VIEW = `uniform sampler2D tDepth; uniform mat4 uInvProj;
  vec3 viewAt(vec2 uv){ float d = texture2D(tDepth, uv).x; vec4 p = uInvProj * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return p.xyz / p.w; }`;

export class ContactShadowPass extends Pass {
  constructor() {
    super();
    this.camera = null;
    this.exposure = () => 1;
    const rt = () => new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    this.ao = rt();
    this.tmp = rt();
    this.aoMat = new THREE.ShaderMaterial({
      uniforms: {
        tDepth: { value: null },
        uInvProj: { value: new THREE.Matrix4() },
        uSrcTexel: { value: new THREE.Vector2() },
        uRes: { value: new THREE.Vector2() },
        uPxPerM: { value: 1 },
      },
      vertexShader: VS,
      // each half-size pixel: its view depth in green and its openness (1 open, 0 shut) in red
      fragmentShader: `${VIEW} uniform vec2 uSrcTexel; uniform vec2 uRes; uniform float uPxPerM; varying vec2 vUv;
        void main(){
          float d0 = texture2D(tDepth, vUv).x;
          if (d0 >= 1.0) { gl_FragColor = vec4(1.0, 1e4, 0.0, 1.0); return; }
          vec3 P = viewAt(vUv); float z = -P.z;
          vec2 tx = uSrcTexel * 2.0;
          vec3 px = viewAt(vUv + vec2(tx.x, 0.0)) - P, nx = P - viewAt(vUv - vec2(tx.x, 0.0));
          vec3 py = viewAt(vUv + vec2(0.0, tx.y)) - P, ny = P - viewAt(vUv - vec2(0.0, tx.y));
          vec3 n = normalize(cross(abs(px.z) < abs(nx.z) ? px : nx, abs(py.z) < abs(ny.z) ? py : ny));
          float R = ${O.radius.toFixed(4)} * (${O.nearShare.toFixed(4)} + ${(1 - O.nearShare).toFixed(4)} * clamp(z / ${O.growZ.toFixed(4)}, 0.0, 1.0));
          float R2 = R * R, bias = ${O.bias.toFixed(4)} + ${O.biasPerM.toFixed(4)} * z;
          float ssR = R * uPxPerM / z; // the radius on the half-size picture, in pixels
          vec2 pix = vUv * uRes;
          float phi = 6.2831853 * fract(52.9829189 * fract(dot(pix, vec2(0.06711056, 0.00583715)))); // interleaved noise, fixed per pixel
          float sum = 0.0;
          for (int i = 0; i < ${O.taps}; i++) {
            float a = (float(i) + 0.5) / ${O.taps.toFixed(1)};
            float ang = a * ${(O.turns * 6.2831853).toFixed(6)} + phi;
            vec2 uv = vUv + vec2(cos(ang), sin(ang)) * a * ssR / uRes;
            vec3 v = viewAt(uv) - P;
            float vv = dot(v, v), vn = dot(v, n);
            float f = max(R2 - vv, 0.0);
            sum += f * f * f * max((vn - bias) / (0.01 + vv), 0.0);
          }
          float open = max(0.0, 1.0 - sum * ${O.intensity.toFixed(4)} / (R2 * R2 * R2) * (5.0 / ${O.taps.toFixed(1)}));
          open = mix(open, 1.0, smoothstep(${O.fadeNear.toFixed(2)}, ${O.fadeFar.toFixed(2)}, z));
          gl_FragColor = vec4(open, z, 0.0, 1.0); }`,
      depthTest: false,
      depthWrite: false,
    });
    this.blurMat = new THREE.ShaderMaterial({
      uniforms: { tAO: { value: null }, uStep: { value: new THREE.Vector2() } },
      vertexShader: VS,
      // seven taps along one axis, each weighed by a binomial kernel and by how near its depth is (tolerance 0.04 of z)
      fragmentShader: `uniform sampler2D tAO; uniform vec2 uStep; varying vec2 vUv;
        void main(){ vec2 c = texture2D(tAO, vUv).rg; float s = 0.0, w = 0.0;
          for (int i = -3; i <= 3; i++) {
            vec2 t = texture2D(tAO, vUv + float(i) * uStep).rg;
            float k = (i == 0 ? 20.0 : (i == 1 || i == -1) ? 15.0 : (i == 2 || i == -2) ? 6.0 : 1.0);
            float dz = abs(t.g - c.g) / max(c.g, 1e-3);
            float wi = k * max(0.0, 1.0 - dz / ${O.blurTol.toFixed(4)});
            s += t.r * wi; w += wi; }
          gl_FragColor = vec4(w > 0.0 ? s / w : c.r, c.g, 0.0, 1.0); }`,
      depthTest: false,
      depthWrite: false,
    });
    this.mixMat = new THREE.ShaderMaterial({
      uniforms: {
        tScene: { value: null },
        tAO: { value: null },
        tDepth: { value: null },
        uInvProj: { value: new THREE.Matrix4() },
        uAOTexel: { value: new THREE.Vector2() },
        uExposure: { value: 1 },
        uTint: { value: new THREE.Vector3(...O.tint) },
      },
      vertexShader: VS,
      // the joint bilateral upsample of the half-size openness, then the ambient-only darkening with its cool tint
      fragmentShader: `${VIEW} uniform sampler2D tScene; uniform sampler2D tAO; uniform vec2 uAOTexel; uniform float uExposure; uniform vec3 uTint; varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tScene, vUv).rgb;
          float d0 = texture2D(tDepth, vUv).x;
          if (d0 >= 1.0) { gl_FragColor = vec4(c, 1.0); return; }
          float z = -viewAt(vUv).z;
          vec2 base = (floor(vUv / uAOTexel - 0.5) + 0.5) * uAOTexel;
          float s = 0.0, w = 0.0;
          for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
            vec2 t = texture2D(tAO, base + vec2(float(i), float(j)) * uAOTexel).rg;
            float wi = 1.0 / (${O.upEps.toFixed(4)} + abs(t.g - z) / z);
            s += t.r * wi; w += wi; }
          float open = s / w;
          float lit = smoothstep(${O.litLo.toFixed(4)}, ${O.litHi.toFixed(4)}, dot(c, vec3(0.2126, 0.7152, 0.0722)) * uExposure);
          float k = ${O.strength.toFixed(4)} * (1.0 - ${O.litShare.toFixed(4)} * lit);
          vec3 f = mix(vec3(1.0), vec3(open) + uTint * (1.0 - open), k);
          gl_FragColor = vec4(c * f, 1.0); }`,
      depthTest: false,
      depthWrite: false,
    });
    this.copyMat = new THREE.ShaderMaterial({
      uniforms: { tScene: { value: null } },
      vertexShader: VS,
      fragmentShader: 'uniform sampler2D tScene; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(tScene, vUv).rgb, 1.0); }',
      depthTest: false,
      depthWrite: false,
    });
    this.quad = new FullScreenQuad(null);
  }
  setSize(w, h) {
    const aw = Math.max(1, Math.floor(w * O.scale)),
      ah = Math.max(1, Math.floor(h * O.scale));
    this.ao.setSize(aw, ah);
    this.tmp.setSize(aw, ah);
  }
  render(renderer, writeBuffer, readBuffer) {
    const depth = readBuffer.depthTexture;
    if (!depth || !this.camera) {
      // no depth to read: the picture passes through unchanged
      this.copyMat.uniforms.tScene.value = readBuffer.texture;
      this.quad.material = this.copyMat;
      renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
      this.quad.render(renderer);
      return;
    }
    const keep = renderer.autoClear;
    renderer.autoClear = false;
    const cam = this.camera,
      aw = this.ao.width,
      ah = this.ao.height;
    // the openness at half size
    const a = this.aoMat.uniforms;
    a.tDepth.value = depth;
    a.uInvProj.value.copy(cam.projectionMatrixInverse);
    a.uSrcTexel.value.set(1 / readBuffer.width, 1 / readBuffer.height);
    a.uRes.value.set(aw, ah);
    a.uPxPerM.value = ah / (2 * Math.tan((cam.fov * Math.PI) / 360));
    this.quad.material = this.aoMat;
    renderer.setRenderTarget(this.ao);
    this.quad.render(renderer);
    // the blur, across then down
    const b = this.blurMat.uniforms;
    this.quad.material = this.blurMat;
    b.tAO.value = this.ao.texture;
    b.uStep.value.set(1 / aw, 0);
    renderer.setRenderTarget(this.tmp);
    this.quad.render(renderer);
    b.tAO.value = this.tmp.texture;
    b.uStep.value.set(0, 1 / ah);
    renderer.setRenderTarget(this.ao);
    this.quad.render(renderer);
    // the composite into the scene's colour
    const m = this.mixMat.uniforms;
    m.tScene.value = readBuffer.texture;
    m.tAO.value = this.ao.texture;
    m.tDepth.value = depth;
    m.uInvProj.value.copy(cam.projectionMatrixInverse);
    m.uAOTexel.value.set(1 / aw, 1 / ah);
    m.uExposure.value = this.exposure();
    this.quad.material = this.mixMat;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    this.quad.render(renderer);
    renderer.autoClear = keep;
  }
  dispose() {
    this.ao.dispose();
    this.tmp.dispose();
    this.aoMat.dispose();
    this.blurMat.dispose();
    this.mixMat.dispose();
    this.copyMat.dispose();
    this.quad.dispose();
  }
}
