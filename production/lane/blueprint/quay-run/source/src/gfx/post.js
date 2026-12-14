// An optional last pass over the finished picture: a little motion blur at speed. The picture is drawn into a
// buffer and copied to the screen with the edges of the view smeared along lines through the point the car is
// heading for. The middle of the view, where the car sits, stays sharp. Nothing else is added: no speed lines.
import * as THREE from 'three';

// Returns null where the graphics card cannot draw into a high-range buffer; the game then simply has no blur.
export function makeBlur(renderer) {
  const ext = renderer.extensions;
  if (!renderer.capabilities.isWebGL2 && !ext.has('OES_texture_half_float')) return null;
  if (!ext.has('EXT_color_buffer_float') && !ext.has('EXT_color_buffer_half_float')) return null;
  const size = new THREE.Vector2();
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, depthBuffer: true });
  const mat = new THREE.ShaderMaterial({
    uniforms: { tD: { value: rt.texture }, uK: { value: 0 }, uC: { value: new THREE.Vector2(0.5, 0.5) }, uAsp: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `
      uniform sampler2D tD; uniform float uK; uniform float uAsp; uniform vec2 uC; varying vec2 vUv;
      void main() {
        vec2 d = vUv - uC; vec2 e = vec2(d.x * uAsp, d.y); float r2 = dot(e, e);
        vec2 s = d * (uK * smoothstep(0.03, 0.55, r2));          // the smear grows from nothing in the middle to its full length at the edges
        vec3 c = vec3(0.0);
        for (int i = 0; i < 8; i++) c += texture2D(tD, vUv - s * (float(i) / 7.0)).rgb;
        gl_FragColor = vec4(c * 0.125, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    depthTest: false, depthWrite: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); quad.frustumCulled = false;
  const sc = new THREE.Scene(); sc.add(quad); const cam = new THREE.Camera();
  return {
    // k: length of the smear at the edge of the view as a share of the distance to the centre. cx, cy: the centre (0..1).
    render(scene, camera, k, cx, cy) {
      renderer.getDrawingBufferSize(size); if (rt.width !== size.x || rt.height !== size.y) rt.setSize(size.x, size.y);
      renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(null);
      mat.uniforms.uK.value = k; mat.uniforms.uC.value.set(cx, cy); mat.uniforms.uAsp.value = size.x / Math.max(1, size.y);
      renderer.render(sc, cam);
    },
  };
}
