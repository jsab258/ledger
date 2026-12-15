// Builds: 5.12.6 5.12.8 (LOOK-1: the light in the air).
// A half-resolution pass walks each pixel's line of sight through the air, from the eye to what the pixel shows, and
// adds the light the air throws back toward the eye: in a bright spell the key's own shafts (lit where the key's
// shadow picture says the sun reaches, brighter looking toward the sun), and by night the cones that hang under the
// nearest lanterns (each lantern a point at its height throwing down inside the data's cone). A blur that keeps to
// each pixel's own depth follows, and the light is added to the high-range picture ahead of bloom and exposure.
// The air's own veil stays the scene's (effects.js: the data's density and ceiling): this pass only adds light and
// hides nothing. The method is F01's (production/lane/blueprint/look/F01-fable-quay-street/src/70-render.js GLSL_VOL
// and GLSL_VBLUR: a jittered march, two lobes of forward scatter, a depth-aware blur), which took it from Saltline's
// note on light in the air, without F01's own fog term. Every number is a row of data/look.json (look.air_light).
// Presentation only: it reads no clock and no chance.
import { THREE } from './core.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const PLACE = `uniform sampler2D tDepth; uniform vec4 uCam;
  float zAt(vec2 uv){ float d = texture2D(tDepth, uv).x; return uCam.x * uCam.y / (uCam.y - d * (uCam.y - uCam.x)); }`;
const MARCH = (steps, lamps) => `${PLACE}
  uniform mat4 uViewInv; uniform sampler2D tShadow; uniform mat4 uShadowM; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec4 uAir; uniform vec2 uAir2;
  uniform vec4 uLamp[${lamps}]; uniform vec3 uLampCol; uniform vec2 uCone; varying vec2 vUv;
  float hg(float mu, float g){ float g2 = g * g; return (1.0 - g2) / (12.566 * pow(1.0 + g2 - 2.0 * g * mu, 1.5)); }
  void main(){
    float z = min(zAt(vUv), uAir.y);
    vec3 vp = vec3((vUv * 2.0 - 1.0) * vec2(uCam.z * uCam.w, uCam.z), -1.0);
    vec3 ro = (uViewInv * vec4(0.0, 0.0, 0.0, 1.0)).xyz, rd = normalize((uViewInv * vec4(vp, 0.0)).xyz);
    float dist = z * length(vp), mu = dot(rd, uSunDir), ph = min(hg(mu, 0.78) * 0.55 + hg(mu, 0.25) * 0.45, 1.15);
    float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))), tPrev = 0.0; vec3 ins = vec3(0.0);
    for (int i = 0; i < ${steps}; i++) {
      float f = (float(i) + jit) / ${steps}.0, t = dist * f * (0.35 + 0.65 * f), ds = t - tPrev; tPrev = t;
      vec3 p = ro + rd * t; float dens = uAir.x * (0.3 + 0.7 * exp(-max(p.y, 0.0) / uAir2.x));
      vec3 Li = vec3(0.0);
      if (uAir.z > 0.0) {
        vec4 sc = uShadowM * vec4(p, 1.0); sc.xyz /= sc.w; float lit = 1.0;
        if (sc.x > 0.0 && sc.x < 1.0 && sc.y > 0.0 && sc.y < 1.0 && sc.z < 1.0) lit = step(sc.z - 0.0006, texture2D(tShadow, sc.xy).r);
        Li += uSunCol * ph * lit * uAir.z * mix(2.3, 0.55, smoothstep(4.0, 85.0, t));
      }
      if (uAir.w > 0.0) {
        for (int k = 0; k < ${lamps}; k++) {
          vec3 v = p - uLamp[k].xyz; float d2 = dot(v, v), c = -v.y * inversesqrt(d2 + 1e-4);
          Li += uLampCol * (uLamp[k].w * uAir.w * smoothstep(uCone.y, uCone.x, c) / (d2 + uAir2.y));
        }
      }
      ins += Li * dens * ds;
    }
    gl_FragColor = vec4(ins, 1.0); }`;
// the blur keeps to each pixel's own depth, at the walk's own half size
const BLUR = `${PLACE}
  uniform sampler2D tAir; uniform vec2 uTexel; varying vec2 vUv;
  float z0; vec3 sum; float wsum;
  void tap(float x, float y){ vec2 uv = vUv + vec2(x, y) * uTexel; float w = max(1.0 - abs(zAt(uv) - z0) / (0.3 + 0.12 * z0), 0.02); sum += texture2D(tAir, uv).rgb * w; wsum += w; }
  void main(){ z0 = zAt(vUv); sum = vec3(0.0); wsum = 0.0;
    tap(0.0, 0.0); tap(1.0, 0.0); tap(-1.0, 0.0); tap(0.5, 0.87); tap(-0.5, 0.87); tap(0.5, -0.87); tap(-0.5, -0.87);
    tap(2.0, 0.0); tap(-2.0, 0.0); tap(1.0, 1.73); tap(-1.0, 1.73); tap(1.0, -1.73); tap(-1.0, -1.73);
    gl_FragColor = vec4(sum / max(wsum, 1e-4), 1.0); }`;
// the light is added to the picture; the scene's depth is not read here, so the picture's own buffer may be drawn into
const ADD = `uniform sampler2D tDiffuse; uniform sampler2D tAir; varying vec2 vUv;
  void main(){ vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = vec4(c.rgb + texture2D(tAir, vUv).rgb, c.a); }`;
const quad = (frag, uniforms) => new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VERT, fragmentShader: frag }));
export const AIR_LAMPS = 8;

// camera: the camera the scene was drawn through. holder.depth: the scene's depth picture (motion.js DepthNote).
// o: look.air_light: [the air's scatter a metre, how far the walk goes (m), the key's share, the lamps' share, the
// height the air thins by (m), a lamp's own size (m, squared in the fall-off), steps].
// The frame sets: sun (direction, colour, the shadow picture and its matrix; on false when no shafts are drawn),
// lamps (up to eight places with their strength), lampColour, cone (cosines of the inner and outer half angles), air
// (the weather's share of the scatter).
export class AirLight extends Pass {
  constructor(camera, holder, o) {
    super();
    this.camera = camera;
    this.holder = holder;
    this.o = o;
    this.rt = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: false, type: THREE.HalfFloatType });
    this.rt2 = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: false, type: THREE.HalfFloatType });
    const cam = { value: new THREE.Vector4() };
    this.qMarch = quad(MARCH(Math.round(o[6]), AIR_LAMPS), {
      tDepth: { value: null },
      uCam: cam,
      uViewInv: { value: new THREE.Matrix4() },
      tShadow: { value: null },
      uShadowM: { value: new THREE.Matrix4() },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunCol: { value: new THREE.Vector3() },
      uAir: { value: new THREE.Vector4(o[0], o[1], 0, 0) },
      uAir2: { value: new THREE.Vector2(o[4], o[5] * o[5]) },
      uLamp: { value: Array.from({ length: AIR_LAMPS }, () => new THREE.Vector4(0, -1e4, 0, 0)) },
      uLampCol: { value: new THREE.Vector3() },
      uCone: { value: new THREE.Vector2(0.9, 0.7) },
    });
    this.qBlur = quad(BLUR, { tDepth: { value: null }, uCam: cam, tAir: { value: this.rt.texture }, uTexel: { value: new THREE.Vector2() } });
    this.qAdd = quad(ADD, { tDiffuse: { value: null }, tAir: { value: this.rt2.texture } });
    this.on = false;
  }
  get u() {
    return this.qMarch.material.uniforms;
  }
  setSize(w, h) {
    this.rt.setSize(Math.max(1, Math.round(w / 2)), Math.max(1, Math.round(h / 2)));
    this.rt2.setSize(this.rt.width, this.rt.height);
    this.qBlur.material.uniforms.uTexel.value.set(1 / this.rt.width, 1 / this.rt.height);
  }
  render(renderer, writeBuffer, readBuffer) {
    const depth = this.holder.depth;
    this.needsSwap = !!(this.on && depth);
    if (!this.needsSwap) return;
    const old = renderer.getRenderTarget(),
      a = this.qMarch.material.uniforms,
      c = this.camera;
    a.uCam.value.set(c.near, c.far, Math.tan((c.fov * Math.PI) / 360), c.aspect);
    a.uViewInv.value.copy(c.matrixWorld);
    a.tDepth.value = this.qBlur.material.uniforms.tDepth.value = depth;
    this.qAdd.material.uniforms.tDiffuse.value = readBuffer.texture;
    renderer.setRenderTarget(this.rt);
    this.qMarch.render(renderer);
    renderer.setRenderTarget(this.rt2);
    this.qBlur.render(renderer);
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    this.qAdd.render(renderer);
    renderer.setRenderTarget(old);
  }
  dispose() {
    this.rt.dispose();
    this.rt2.dispose();
    this.qMarch.dispose();
    this.qBlur.dispose();
    this.qAdd.dispose();
  }
}
