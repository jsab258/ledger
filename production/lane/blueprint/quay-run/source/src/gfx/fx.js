// Effects: glow sprites for every lamp, streak reflections on the wet road, rain, spray and other particles.
import * as THREE from 'three';
import { U, WET_PARS, pal } from './core.js';
import { lamps, beacons, groundY, blockedLine, QUAY_EDGE, env } from '../world.js';
import { clamp, clamp01, lerp } from '../util.js';

const FOGU = () => ({ fogColor: { value: new THREE.Color() }, fogDensity: { value: 0.004 } });

// ---- glow sprites: camera-facing additive discs, optionally visible only from one side ----
export class Glows {
  constructor(scene, cap = 520) {
    this.cap = cap; this.n = 0; this.nStatic = 0;
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.pos = new Float32Array(cap * 3); this.col = new Float32Array(cap * 4); this.dir = new Float32Array(cap * 4);
    this.aPos = new THREE.InstancedBufferAttribute(this.pos, 3); this.aCol = new THREE.InstancedBufferAttribute(this.col, 4); this.aDir = new THREE.InstancedBufferAttribute(this.dir, 4);
    for (const a of [this.aPos, this.aCol, this.aDir]) a.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aPos', this.aPos); g.setAttribute('aCol', this.aCol); g.setAttribute('aDir', this.aDir);
    const m = new THREE.ShaderMaterial({
      uniforms: { ...FOGU(), uRain: U.uRain }, fog: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec3 aPos; attribute vec4 aCol; attribute vec4 aDir; uniform float fogDensity, uRain; varying vec2 vUv; varying vec3 vCol; varying float vHalo;
        void main(){ vec4 mv = viewMatrix * vec4( aPos, 1.0 ); float vis = 1.0;
          if ( aDir.w > 0.0 ) { vec3 tc = normalize( cameraPosition - aPos ); vis = pow( max( dot( tc, aDir.xyz ), 0.0 ), aDir.w ); }
          float dist = - mv.z; float size = aCol.a * ( 1.0 + dist * 0.014 ) * ( 1.0 + uRain * 0.35 );
          mv.xy += position.xy * size; mv.z += 0.35;
          gl_Position = projectionMatrix * mv;
          vCol = aCol.rgb * vis * exp( - fogDensity * fogDensity * dist * dist * 0.3 ); vUv = position.xy * 2.0; vHalo = 0.16 + uRain * 0.2; }`,
      fragmentShader: `varying vec2 vUv; varying vec3 vCol; varying float vHalo;
        void main(){ float d = length( vUv ); float a = exp( - d * d * 26.0 ) + exp( - d * 4.2 ) * vHalo * ( 1.0 - smoothstep( 0.6, 1.0, d ) ); gl_FragColor = vec4( vCol * a, 1.0 );
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 20; scene.add(this.mesh); this.geo = g;
  }
  // dir (dx,dy,dz,sharp): sharp 0 = seen from everywhere
  add(x, y, z, r, g, b, size, dx = 0, dy = 0, dz = 0, sharp = 0) {
    const i = this.n; if (i >= this.cap) return; this.n++;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z; this.col[i * 4] = r; this.col[i * 4 + 1] = g; this.col[i * 4 + 2] = b; this.col[i * 4 + 3] = size;
    this.dir[i * 4] = dx; this.dir[i * 4 + 1] = dy; this.dir[i * 4 + 2] = dz; this.dir[i * 4 + 3] = sharp;
  }
  lockStatic() { this.nStatic = this.n; }
  begin() { this.n = this.nStatic; }
  end() { this.geo.instanceCount = this.n; this.aPos.needsUpdate = this.aCol.needsUpdate = this.aDir.needsUpdate = true; }
}

// ---- wet-road reflections: a soft streak laid on the ground between the eye and each light ----
const SEG = 6;
export class Streaks {
  constructor(scene, cap = 260) {
    this.cap = cap; this.n = 0;
    const nv = cap * (SEG + 1) * 2;
    this.p = new Float32Array(nv * 3); this.c = new Float32Array(nv * 4); const idx = [];
    for (let s = 0; s < cap; s++) for (let k = 0; k < SEG; k++) { const a = s * (SEG + 1) * 2 + k * 2; idx.push(a, a + 1, a + 3, a, a + 3, a + 2); }
    const g = new THREE.BufferGeometry(); this.aP = new THREE.BufferAttribute(this.p, 3); this.aC = new THREE.BufferAttribute(this.c, 4);
    this.aP.setUsage(THREE.DynamicDrawUsage); this.aC.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.aP); g.setAttribute('aCol', this.aC); g.setIndex(idx);
    const m = new THREE.ShaderMaterial({
      uniforms: { ...FOGU(), uPudTex: U.uPudTex, uNoise: U.uNoise, uPudRect: U.uPudRect, uPudTh: U.uPudTh, uWet: U.uWet, uRain: U.uRain, uTime: U.uTime }, fog: true,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8,
      vertexShader: `attribute vec4 aCol; varying vec4 vCol; varying vec3 vW; varying float vFogDepth;
        void main(){ vCol = aCol; vW = position; vec4 mv = viewMatrix * vec4( position, 1.0 ); vFogDepth = - mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec4 vCol; varying vec3 vW; varying float vFogDepth; uniform float fogDensity; ${WET_PARS}
        void main(){
          float across = 1.0 - vCol.a * vCol.a; across *= across;
          float pud = puddleAt( vW.xz );
          float grit = texture2D( uNoise, vW.xz * 1.7 ).b * 0.7 + texture2D( uNoise, vW.xz * 0.37 ).r * 0.6;
          float rough = mix( 0.25 + 1.1 * grit * grit, 1.0, pud );                       // tarmac breaks the reflection up; standing water does not
          float k = uWet * ( 0.5 + 0.75 * pud ) * rough * across;
          gl_FragColor = vec4( vCol.rgb * k, 1.0 );
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor.rgb *= exp( - fogDensity * fogDensity * vFogDepth * vFogDepth * 0.5 );
        }`,
    });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; scene.add(this.mesh); this.geo = g;
  }
  begin(cam) { this.n = 0; this.cx = cam.position.x; this.cy = cam.position.y; this.cz = cam.position.z; this.cg = groundY(this.cx, this.cz); }
  // one light: position, colour, half-width at the light, strength
  add(lx, ly, lz, r, g, b, w, gain = 1) {
    if (this.n >= this.cap) return;
    const dx = lx - this.cx, dz = lz - this.cz, dist = Math.hypot(dx, dz); if (dist < 0.8 || dist > 150) return;
    const yRef = groundY(lx, lz), hc = Math.max(0.3, this.cy - yRef), hl = Math.max(0.15, ly - yRef);
    const s0 = dist * hc / (hc + hl), sa = s0 * 0.42, sb = Math.min(dist * 0.985, s0 + (dist - s0) * 0.82);
    const ux = dx / dist, uz = dz / dist, px = -uz, pz = ux, base = this.n * (SEG + 1) * 2, fall = gain / (1 + dist * 0.02);
    for (let k = 0; k <= SEG; k++) {
      const t = k / SEG, s = sa + (sb - sa) * t * t * 0.6 + (sb - sa) * t * 0.4;
      const x = this.cx + ux * s, z = this.cz + uz * s, y = groundY(x, z) + 0.035, ww = w * (0.35 + 0.65 * s / dist) + s * 0.012;
      const e = s < s0 ? (s - sa) / (s0 - sa) : 1 - (s - s0) / (sb - s0), I = fall * Math.pow(clamp01(e), s < s0 ? 2.2 : 0.8);
      const o = (base + k * 2) * 3, oc = (base + k * 2) * 4;
      this.p[o] = x - px * ww; this.p[o + 1] = y; this.p[o + 2] = z - pz * ww; this.p[o + 3] = x + px * ww; this.p[o + 4] = y; this.p[o + 5] = z + pz * ww;
      this.c[oc] = r * I; this.c[oc + 1] = g * I; this.c[oc + 2] = b * I; this.c[oc + 3] = -1; this.c[oc + 4] = r * I; this.c[oc + 5] = g * I; this.c[oc + 6] = b * I; this.c[oc + 7] = 1;
    }
    this.n++;
  }
  end() { this.geo.setDrawRange(0, this.n * SEG * 6); this.aP.needsUpdate = this.aC.needsUpdate = true; }
}

// ---- rain: short lines in a box that follows the camera, stretched by the camera's own speed ----
export class Rain {
  constructor(scene, count = 7000) {
    const g = new THREE.BufferGeometry(), seed = new Float32Array(count * 2 * 3), end = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) { const a = Math.random(), b = Math.random(), c = Math.random(); for (let k = 0; k < 2; k++) { seed[(i * 2 + k) * 3] = a; seed[(i * 2 + k) * 3 + 1] = b; seed[(i * 2 + k) * 3 + 2] = c; end[i * 2 + k] = k; } }
    g.setAttribute('position', new THREE.BufferAttribute(seed, 3)); g.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
    this.u = { uCentre: { value: new THREE.Vector3() }, uFall: { value: new THREE.Vector3(0.6, -8.5, 0.3) }, uRel: { value: new THREE.Vector3(0, -8.5, 0) }, uTime: U.uTime, uBox: { value: new THREE.Vector3(26, 13, 26) }, uCol: { value: new THREE.Color(0.5, 0.55, 0.62) }, uBeamPos: U.uBeamPos, uBeamDir: U.uBeamDir, uBeamOn: U.uBeamOn, uLampTint: { value: new THREE.Color(1, 0.55, 0.15) }, uAlpha: { value: 0.3 } };
    const m = new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute float aEnd; uniform vec3 uCentre, uFall, uRel, uBox, uBeamPos, uBeamDir; uniform float uTime, uBeamOn; varying float vA; varying float vBeam;
        void main(){ vec3 w = position * uBox + uFall * uTime; vec3 rel = mod( w - uCentre + uBox * 0.5, uBox ) - uBox * 0.5; vec3 p = uCentre + rel - uRel * ( aEnd * 0.045 );
          vec4 mv = viewMatrix * vec4( p, 1.0 ); gl_Position = projectionMatrix * mv; float d = - mv.z;
          vA = ( 1.0 - aEnd * 0.7 ) * smoothstep( 0.4, 2.5, d ) * ( 1.0 - smoothstep( 9.0, 15.0, length( rel ) ) );
          vec3 tb = p - uBeamPos; float bl = length( tb ); vBeam = uBeamOn * pow( max( dot( tb / max( bl, 0.01 ), uBeamDir ), 0.0 ), 9.0 ) * ( 1.0 - smoothstep( 6.0, 34.0, bl ) ) * smoothstep( 0.5, 2.5, bl ); }`,
      fragmentShader: `uniform vec3 uCol; uniform float uAlpha; varying float vA; varying float vBeam; void main(){ gl_FragColor = vec4( ( uCol * uAlpha + vec3( 1.0, 0.95, 0.85 ) * vBeam * 0.9 ) * vA, 1.0 ); }` });
    this.lines = new THREE.LineSegments(g, m); this.lines.frustumCulled = false; this.lines.renderOrder = 30; scene.add(this.lines); this.count = count; this.geo = g;
  }
  update(cam, camVel, rainF, fwd) {
    const u = this.u; this.lines.visible = rainF > 0.02; if (!this.lines.visible) return;
    u.uCentre.value.copy(cam.position).addScaledVector(fwd, 7);
    u.uRel.value.set(u.uFall.value.x - camVel.x, u.uFall.value.y - camVel.y, u.uFall.value.z - camVel.z);
    this.geo.setDrawRange(0, Math.floor(this.count * clamp01(0.18 + rainF * 0.82)) * 2);
    u.uCol.value.copy(pal.hemiSky).multiplyScalar(0.55 + pal.hemi * 0.6).lerp(u.uLampTint.value, pal.lamp * 0.35); u.uAlpha.value = 0.22 + 0.2 * rainF;
  }
}

// ---- particles: tyre spray, puddle splashes, steam, exhaust, sparks, broken glass ----
export class Particles {
  constructor(scene, cap = 900) {
    this.cap = cap; this.i = 0;
    this.pos = new Float32Array(cap * 3); this.vel = new Float32Array(cap * 3); this.col = new Float32Array(cap * 4); this.dat = new Float32Array(cap * 4);   // dat: life, maxLife, size0, size1
    this.a0 = new Float32Array(cap); this.par = new Float32Array(cap * 3);                                                                                                                // gravity, drag, additive
    const g = new THREE.BufferGeometry(); this.aP = new THREE.BufferAttribute(this.pos, 3); this.aC = new THREE.BufferAttribute(this.col, 4); this.aS = new THREE.BufferAttribute(new Float32Array(cap * 2), 2);
    for (const a of [this.aP, this.aC, this.aS]) a.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.aP); g.setAttribute('aCol', this.aC); g.setAttribute('aSize', this.aS);
    const m = new THREE.ShaderMaterial({ uniforms: { uH: { value: 600 }, ...FOGU() }, fog: true, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 aCol; attribute vec2 aSize; uniform float uH; varying vec4 vCol; varying float vAdd; void main(){ vec4 mv = viewMatrix * vec4( position, 1.0 ); gl_Position = projectionMatrix * mv; gl_PointSize = min( 220.0, aSize.x * uH / max( 0.3, - mv.z ) ); vCol = aCol; vAdd = aSize.y; }`,
      fragmentShader: `varying vec4 vCol; varying float vAdd; void main(){ vec2 d = gl_PointCoord - 0.5; float r = length( d ) * 2.0; float a = ( 1.0 - smoothstep( 0.25, 1.0, r ) ) * vCol.a; if ( a < 0.003 ) discard; gl_FragColor = vec4( vCol.rgb * a, a * ( 1.0 - vAdd ) );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    this.pts = new THREE.Points(g, m); this.pts.frustumCulled = false; this.pts.renderOrder = 25; scene.add(this.pts); this.mat = m;
    for (let i = 0; i < cap; i++) this.dat[i * 4] = -1;
  }
  spawn(x, y, z, vx, vy, vz, life, s0, s1, r, g, b, a, grav = 0, drag = 1, add = 0) {
    const i = this.i; this.i = (i + 1) % this.cap;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z; this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.dat[i * 4] = life; this.dat[i * 4 + 1] = life; this.dat[i * 4 + 2] = s0; this.dat[i * 4 + 3] = s1; this.col[i * 4] = r; this.col[i * 4 + 1] = g; this.col[i * 4 + 2] = b; this.col[i * 4 + 3] = 0; this.a0[i] = a;
    this.par[i * 3] = grav; this.par[i * 3 + 1] = drag; this.par[i * 3 + 2] = add;
  }
  update(dt, h) {
    const S = this.aS.array, C = this.col; this.mat.uniforms.uH.value = h * 0.9;
    for (let i = 0; i < this.cap; i++) {
      let life = this.dat[i * 4]; if (life < 0) continue;
      life -= dt; this.dat[i * 4] = life; if (life < 0) { S[i * 2] = 0; C[i * 4 + 3] = 0; continue; }
      const t = 1 - life / this.dat[i * 4 + 1], dr = Math.exp(-this.par[i * 3 + 1] * dt);
      this.vel[i * 3] *= dr; this.vel[i * 3 + 1] = this.vel[i * 3 + 1] * dr - this.par[i * 3] * dt; this.vel[i * 3 + 2] *= dr;
      this.pos[i * 3] += this.vel[i * 3] * dt; this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt; this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      S[i * 2] = lerp(this.dat[i * 4 + 2], this.dat[i * 4 + 3], t); S[i * 2 + 1] = this.par[i * 3 + 2];
      C[i * 4 + 3] = this.a0[i] * (t < 0.08 ? t / 0.08 : 1) * (1 - t) * (1 - t * 0.5);
    }
    this.aP.needsUpdate = this.aC.needsUpdate = this.aS.needsUpdate = true;
  }
}

// Fill the glow and streak lists for this frame.
export function staticGlows(G, town) {
  for (const l of lamps) G.add(l.hx, l.hy - 0.12, l.hz, 1, 0.5, 0.1, 0.9);
  // harbour: riding lights on the boats, the light at the end of the breakwater comes from the dynamic pass
  for (const b of town.boats) G.add(b.x, 2.0, QUAY_EDGE + 2.4, 0.9, 0.85, 0.7, 0.35);
  for (let i = 0; i < 14; i++) { const x = -260 + i * 41 + (i % 3) * 9; G.add(x, 4 + (i % 4) * 3, 330 + (i % 5) * 14, 1, 0.6 + (i % 2) * 0.3, 0.2 + (i % 3) * 0.2, 1.4); }
  G.lockStatic();
}
