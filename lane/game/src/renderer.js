// Forward PBR renderer with spot shadow map, bloom, ACES tone mapping and light shafts.
import { m4, v3, clamp } from './math.js';
import {
  createProgram, createTexture, createMesh, createDynamicMesh, uploadDynamicMesh,
  createTarget, createShadowTarget, VERTEX_FLOATS,
} from './gl.js';
import * as SH from './shaders.js';
import { MATERIALS } from './materials.js';

export const MAX_LIGHTS = 24;
const LIGHT_SCALE = 8.0;

function hash1(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export function flickerFactor(type, t, seed) {
  if (!type) return 1;
  if (type === 1) {
    // tired fluorescent tube: steady hum with occasional stutter
    const phase = Math.floor(t * 11 + seed * 3.1);
    const dip = hash1(phase + seed * 17.0) < 0.16 ? 0.18 : 1.0;
    const st = 0.86 + 0.14 * Math.sin(t * 47 + seed);
    const flutter = hash1(Math.floor(t * 60) + seed * 5.0) < 0.05 ? 0.4 : 1.0;
    return dip * st * flutter;
  }
  if (type === 2) {
    // rotating emergency beacon
    const p = 0.5 + 0.5 * Math.sin(t * 2.6 + seed * 1.9);
    return 0.35 + 0.65 * p * p;
  }
  if (type === 3) {
    // slowly breathing sodium lamp
    return 0.8 + 0.2 * Math.sin(t * 5.5 + seed * 2.3) * Math.sin(t * 1.3 + seed);
  }
  if (type === 4) {
    // failing lamp: random dropouts
    const step = Math.floor(t * 7 + seed * 5.0);
    const h = hash1(step + seed * 31.0);
    if (h < 0.22) return 0.12;
    if (h < 0.4) return 0.5 + 0.3 * hash1(step * 3.3);
    return 0.92 + 0.08 * Math.sin(t * 30);
  }
  return 1;
}

export class Renderer {
  constructor(canvas, level, maps) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL2 not available');
    this.gl = gl;
    gl.getExtension('EXT_color_buffer_float');
    gl.getExtension('EXT_color_buffer_half_float');
    gl.getExtension('OES_texture_float_linear');

    this.level = level;
    this.time = 0;
    this.width = 1280; this.height = 720;
    this.exposure = 1.15;
    this.bloomThreshold = 1.1;
    this.bloomStrength = 0.55;
    this.fogColor = [0.012, 0.016, 0.024];
    this.fogDensity = 0.02;
    this.ambientSky = [0.035, 0.045, 0.065];
    this.ambientGround = [0.015, 0.013, 0.012];
    this.damageFlash = 0;
    this.desaturate = 0;

    // --- programs
    this.progScene = createProgram(gl, SH.sceneVS, SH.sceneFS, 'scene');
    this.progDepth = createProgram(gl, SH.depthVS, SH.depthFS, 'depth');
    this.progBright = createProgram(gl, SH.fullscreenVS, SH.brightFS, 'bright');
    this.progBlur = createProgram(gl, SH.fullscreenVS, SH.blurFS, 'blur');
    this.progComposite = createProgram(gl, SH.fullscreenVS, SH.compositeFS, 'composite');
    this.progSSAO = createProgram(gl, SH.fullscreenVS, SH.ssaoFS, 'ssao');
    this.ssaoEnabled = true;
    this.ssaoStrength = 0.8;
    this.ssaoRadius = 0.55;
    this.ssaoBias = 0.05;
    this.ssaoIntensity = 1.15;
    this.progShaft = createProgram(gl, SH.shaftVS, SH.shaftFS, 'shaft');

    // --- textures for each material map set
    this.tex = {};
    for (const [name, m] of Object.entries(maps)) {
      this.tex[name] = {
        albedo: createTexture(gl, m.albedo),
        normal: createTexture(gl, m.normal),
        orm: createTexture(gl, m.orm),
      };
    }

    // --- static meshes
    this.staticDraws = [];
    for (const [matName, geom] of Object.entries(level.geometry)) {
      if (!MATERIALS[matName]) { console.warn('Unknown material', matName); continue; }
      const mesh = createMesh(gl, geom);
      this.staticDraws.push({ mat: matName, mesh, model: m4.identity(), modelNormal: m4.identity() });
    }

    // --- shadows
    this.shadow = createShadowTarget(gl, 1024);
    this.shadowVP = m4.identity();

    // --- fullscreen triangle
    this.fsVAO = gl.createVertexArray();
    gl.bindVertexArray(this.fsVAO);
    const fsBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, fsBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    // --- light shafts
    this.shafts = (level.shafts || []).map((s) => ({ ...s, mesh: this.buildShaftMesh(s) }));

    // --- dynamic geometry buffer pool
    this.dynPool = new Map(); // matName -> {mesh, capacity}
    this.dynBuilders = new Map(); // matName -> MeshBuilder

    // --- targets
    this.targets = null;
    this.resize(this.width, this.height);
  }

  buildShaftMesh(s) {
    const gl = this.gl;
    const [cx, yTop, cz] = s.top;
    const yBot = yTop - s.h;
    const hw0 = s.w0 / 2, hd0 = s.d0 / 2, hw1 = s.w1 / 2, hd1 = s.d1 / 2;
    const top = [[cx - hw0, yTop, cz + hd0], [cx + hw0, yTop, cz + hd0], [cx + hw0, yTop, cz - hd0], [cx - hw0, yTop, cz - hd0]];
    const bot = [[cx - hw1, yBot, cz + hd1], [cx + hw1, yBot, cz + hd1], [cx + hw1, yBot, cz - hd1], [cx - hw1, yBot, cz - hd1]];
    const norms = [[0, 0, 1], [1, 0, 0], [0, 0, -1], [-1, 0, 0]];
    const v = [], idx = [];
    for (let side = 0; side < 4; side++) {
      const a = side, b = (side + 1) % 4;
      const u0 = side * 0.25, u1 = (side + 1) * 0.25;
      const n = norms[side];
      const base = v.length / 8;
      // two triangles per side
      const pts = [
        [top[a], u0, 0], [top[b], u1, 0], [bot[b], u1, 1],
        [bot[a], u0, 1],
      ];
      for (const [p, u, vv] of pts) v.push(p[0], p[1], p[2], u, vv, n[0], n[1], n[2]);
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 32, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 32, 20);
    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(idx), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, count: idx.length, model: m4.identity() };
  }

  resize(w, h) {
    if (w === this.width && h === this.height && this.targets) return;
    this.width = w; this.height = h;
    this.canvas.width = w; this.canvas.height = h;
    const gl = this.gl;
    if (this.targets) {
      const t = this.targets;
      for (const k of ['scene']) { gl.deleteFramebuffer(t[k].fbo); gl.deleteTexture(t[k].color); if (t[k].depth) gl.deleteTexture(t[k].depth); }
      for (const lv of t.bloom) for (const k of ['a', 'b']) { gl.deleteFramebuffer(lv[k].fbo); gl.deleteTexture(lv[k].color); }
      for (const k of ['ssaoA', 'ssaoB']) { gl.deleteFramebuffer(t[k].fbo); gl.deleteTexture(t[k].color); }
    }
    const scene = createTarget(gl, w, h, { format: gl.RGBA16F, type: gl.HALF_FLOAT, filter: gl.LINEAR, depthTexture: true });
    const bloom = [];
    let bw = w, bh = h;
    for (let i = 0; i < 4; i++) {
      bw = Math.max(2, Math.floor(bw / 2)); bh = Math.max(2, Math.floor(bh / 2));
      bloom.push({
        w: bw, h: bh,
        a: createTarget(gl, bw, bh, { format: gl.RGBA16F, type: gl.HALF_FLOAT, filter: gl.LINEAR }),
        b: createTarget(gl, bw, bh, { format: gl.RGBA16F, type: gl.HALF_FLOAT, filter: gl.LINEAR }),
      });
    }
    const aw = Math.max(2, Math.floor(w / 2)), ah = Math.max(2, Math.floor(h / 2));
    const ssaoA = createTarget(gl, aw, ah, { format: gl.RGBA8, type: gl.UNSIGNED_BYTE, filter: gl.LINEAR });
    const ssaoB = createTarget(gl, aw, ah, { format: gl.RGBA8, type: gl.UNSIGNED_BYTE, filter: gl.LINEAR });
    this.targets = { scene, bloom, ssaoA, ssaoB };
  }

  // ---- per-frame dynamic geometry submission
  beginDynamic() {
    this.dynBuilders.clear();
  }
  addDynamic(matName, builder) {
    if (!MATERIALS[matName]) return;
    let dst = this.dynBuilders.get(matName);
    if (!dst) { dst = { v: [], i: [], n: 0 }; this.dynBuilders.set(matName, dst); }
    const base = dst.n;
    for (let k = 0; k < builder.v.length; k++) dst.v.push(builder.v[k]);
    for (let k = 0; k < builder.i.length; k++) dst.i.push(builder.i[k] + base);
    dst.n += builder.n;
  }

  uploadDyn(matName) {
    const gl = this.gl;
    let entry = this.dynPool.get(matName);
    const geom = this.dynBuilders.get(matName);
    const needV = geom.v.length / VERTEX_FLOATS, needI = geom.i.length;
    if (!entry) {
      entry = { mesh: createDynamicMesh(gl, Math.max(2048, needV * 2), Math.max(4096, needI * 2)), capV: Math.max(2048, needV * 2), capI: Math.max(4096, needI * 2) };
      this.dynPool.set(matName, entry);
    } else if (needV > entry.capV || needI > entry.capI) {
      gl.deleteVertexArray(entry.mesh.vao); gl.deleteBuffer(entry.mesh.vbo); gl.deleteBuffer(entry.mesh.ibo);
      const capV = Math.max(needV * 2, entry.capV * 2), capI = Math.max(needI * 2, entry.capI * 2);
      entry = { mesh: createDynamicMesh(gl, capV, capI), capV, capI };
      this.dynPool.set(matName, entry);
    }
    uploadDynamicMesh(gl, entry.mesh, new Float32Array(geom.v), new Uint32Array(geom.i));
    return entry.mesh;
  }

  // ---- main render
  render(camera, opts = {}) {
    const gl = this.gl;
    const w = this.width, h = this.height;
    const view = m4.lookAt(camera.pos, v3.add(camera.pos, camera.forward), [0, 1, 0]);
    const proj = m4.perspective(camera.fov, w / h, 0.08, 120);
    const viewProj = m4.multiply(proj, view);
    this.viewProj = viewProj;

    // collect lights: level lights + extra dynamic lights (flashlight, muzzle flash...)
    const allLights = [];
    const flick = opts.effectsEnabled === false ? 0 : 0;
    (this.level.lights || []).forEach((L, i) => {
      let pos = L.pos;
      if (L.swing) {
        // hanging high-bay lamps sway gently on their rods
        pos = [L.pos[0] + Math.sin(this.time * 0.8 + i * 1.7) * 0.15, L.pos[1], L.pos[2] + Math.cos(this.time * 0.61 + i * 2.3) * 0.11];
      }
      allLights.push({ ...L, pos, factor: flickerFactor(L.flicker, this.time, i + 1) });
    });
    if (opts.lights) for (const L of opts.lights) allLights.push(L);

    // shadow light: first light with shadow: true
    let shadowLight = null;
    for (const L of allLights) if (L.shadow) { shadowLight = L; break; }
    const shadowIndex = shadowLight ? allLights.indexOf(shadowLight) : -1;
    if (shadowLight) {
      const dir = v3.norm(shadowLight.dir);
      const up = Math.abs(dir[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0];
      const cosOuter = shadowLight.cone ? shadowLight.cone[0] : 0.3;
      const fov = Math.min(Math.PI * 0.9, Math.acos(clamp(cosOuter, -1, 1)) * 2 + 0.12);
      const sv = m4.lookAt(shadowLight.pos, v3.add(shadowLight.pos, dir), up);
      const sp = m4.perspective(fov, 1, 0.08, shadowLight.range);
      this.shadowVP = m4.multiply(sp, sv);
    }

    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.disable(gl.BLEND);

    // upload all dynamic geometry once per frame
    this._frameDyn = [];
    for (const matName of this.dynBuilders.keys()) {
      this._frameDyn.push({ matName, mesh: this.uploadDyn(matName) });
    }

    // ============ shadow pass
    if (shadowLight) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadow.fbo);
      gl.viewport(0, 0, this.shadow.size, this.shadow.size);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.colorMask(false, false, false, false);
      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.BACK);
      gl.useProgram(this.progDepth.program);
      gl.uniformMatrix4fv(this.progDepth.uniforms.uViewProj, false, this.shadowVP);
      const drawDepth = (mesh, model) => {
        gl.uniformMatrix4fv(this.progDepth.uniforms.uModel, false, model);
        gl.bindVertexArray(mesh.vao);
        gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_INT, 0);
      };
      for (const d of this.staticDraws) {
        const m = MATERIALS[d.mat];
        if (m.blend || m.noShadow) continue;
        drawDepth(d.mesh, d.model);
      }
      for (const dm of this._frameDyn) {
        const m = MATERIALS[dm.matName];
        if (m.blend || m.noShadow) continue;
        drawDepth(dm.mesh, m4.identity());
      }
      gl.colorMask(true, true, true, true);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }

    // ============ main geometry pass
    const t = this.targets;
    gl.bindFramebuffer(gl.FRAMEBUFFER, t.scene.fbo);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0.004, 0.005, 0.008, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.disable(gl.BLEND);

    const P = this.progScene;
    gl.useProgram(P.program);
    const U = P.uniforms;
    gl.uniformMatrix4fv(U.uViewProj, false, viewProj);
    gl.uniform3fv(U.uCamPos, camera.pos);
    gl.uniform3fv(U.uAmbSky, this.ambientSky);
    gl.uniform3fv(U.uAmbGround, this.ambientGround);
    gl.uniform3fv(U.uFogColor, this.fogColor);
    gl.uniform1f(U.uFogDensity, this.fogDensity);
    gl.uniform1f(U.uTime, this.time);
    gl.uniform1f(U.uShadowStrength, 1.0);
    gl.uniformMatrix4fv(U.uShadowVP, false, this.shadowVP);
    gl.activeTexture(gl.TEXTURE15);
    gl.bindTexture(gl.TEXTURE_2D, this.shadow.depth);
    gl.uniform1i(U.uShadowMap, 15);

    // fill light arrays
    const n = Math.min(allLights.length, MAX_LIGHTS);
    const lp = new Float32Array(MAX_LIGHTS * 3), lc = new Float32Array(MAX_LIGHTS * 3), ldir = new Float32Array(MAX_LIGHTS * 3);
    const lrange = new Float32Array(MAX_LIGHTS), lcone = new Float32Array(MAX_LIGHTS * 4);
    for (let i = 0; i < n; i++) {
      const L = allLights[i];
      const f = (L.factor ?? 1) * (L.intensity ?? 1) * LIGHT_SCALE;
      lp[i * 3] = L.pos[0]; lp[i * 3 + 1] = L.pos[1]; lp[i * 3 + 2] = L.pos[2];
      lc[i * 3] = L.color[0] * f; lc[i * 3 + 1] = L.color[1] * f; lc[i * 3 + 2] = L.color[2] * f;
      lrange[i] = L.range ?? 10;
      const d = L.dir ? v3.norm(L.dir) : [0, -1, 0];
      ldir[i * 3] = d[0]; ldir[i * 3 + 1] = d[1]; ldir[i * 3 + 2] = d[2];
      lcone[i * 4] = L.type === 'spot' ? 1 : 0;
      lcone[i * 4 + 1] = L.cone ? L.cone[0] : -2;
      lcone[i * 4 + 2] = L.cone ? L.cone[1] : -1;
      lcone[i * 4 + 3] = i === shadowIndex ? 1 : 0;
    }
    gl.uniform1i(U.uNumLights, n);
    gl.uniform3fv(U.uLightPos, lp);
    gl.uniform3fv(U.uLightColor, lc);
    gl.uniform1fv(U.uLightRange, lrange);
    gl.uniform3fv(U.uLightDir, ldir);
    gl.uniform4fv(U.uLightCone, lcone);
    gl.uniform1i(U.uShadowLightIdx, shadowIndex);

    const setupMat = (matName) => {
      const m = MATERIALS[matName];
      const tx = this.tex[m.map] || this.tex.grunge;
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tx.albedo);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tx.normal);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tx.orm);
      gl.uniform1i(U.uAlbedoMap, 0); gl.uniform1i(U.uNormalMap, 1); gl.uniform1i(U.uOrmMap, 2);
      gl.uniform3fv(U.uTint, m.tint || [1, 1, 1]);
      gl.uniform1f(U.uNormalStrength, m.normalStrength ?? 1.0);
      gl.uniform1f(U.uRoughMul, m.roughMul ?? 1.0);
      gl.uniform1f(U.uMetalMul, m.metalMul ?? 1.0);
      gl.uniform1f(U.uOpacity, m.opacity ?? 1.0);
      gl.uniform1f(U.uAOAffectsAlpha, m.aoAffectsAlpha ? 1.0 : 0.0);
      gl.uniform1f(U.uSkipMainLight, m.noShadow ? 1.0 : 0.0);
      gl.uniform1f(U.uUVScale, m.uvScale ?? 1.0);
      gl.uniform2fv(U.uUVOffset, m.uvOffset || [0, 0]);
      gl.uniform1f(U.uEmissive, m.emissiveStrength ?? 0);
      gl.uniform3fv(U.uEmissiveColor, m.emissive || [0, 0, 0]);
    };

    const drawMesh = (matName, mesh, model, modelNormal) => {
      setupMat(matName);
      gl.uniformMatrix4fv(U.uModel, false, model);
      gl.uniformMatrix4fv(U.uNormalMat, false, modelNormal || model);
      gl.bindVertexArray(mesh.vao);
      if (MATERIALS[matName].noCull || MATERIALS[matName].blend === 'alpha') gl.disable(gl.CULL_FACE);
      gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_INT, 0);
      if (MATERIALS[matName].noCull || MATERIALS[matName].blend === 'alpha') gl.enable(gl.CULL_FACE);
    };

    const isOpaque = (matName) => {
      const m = MATERIALS[matName];
      return !m.blend;
    };

    // opaque static
    for (const d of this.staticDraws) {
      if (isOpaque(d.mat)) drawMesh(d.mat, d.mesh, d.model, d.modelNormal);
    }
    // dynamic opaque
    for (const dm of this._frameDyn) {
      if (!isOpaque(dm.matName)) continue;
      drawMesh(dm.matName, dm.mesh, m4.identity(), m4.identity());
    }

    // ============ volumetric light shafts (additive)
    if (this.shafts.length) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.depthMask(false);
      gl.disable(gl.CULL_FACE);
      gl.useProgram(this.progShaft.program);
      const SU = this.progShaft.uniforms;
      gl.uniformMatrix4fv(SU.uViewProj, false, viewProj);
      gl.uniform3fv(SU.uCamPos, camera.pos);
      gl.uniform1f(SU.uTime, this.time);
      for (const s of this.shafts) {
        const f = flickerFactor(0, 0, 0);
        gl.uniformMatrix4fv(SU.uModel, false, s.mesh.model);
        gl.uniform3fv(SU.uColor, [s.color[0] * s.strength * 0.14, s.color[1] * s.strength * 0.14, s.color[2] * s.strength * 0.14]);
        gl.bindVertexArray(s.mesh.vao);
        gl.drawElements(gl.TRIANGLES, s.mesh.count, gl.UNSIGNED_INT, 0);
      }
      gl.depthMask(true);
      gl.enable(gl.CULL_FACE);
      gl.disable(gl.BLEND);
    }

    // ============ transparent geometry (glass, particles)
    gl.enable(gl.BLEND);
    gl.depthMask(false);
    gl.useProgram(P.program);
    // alpha blended first, then additive
    for (const pass of ['alpha', 'add']) {
      if (pass === 'alpha') gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      else gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      for (const d of this.staticDraws) {
        if (MATERIALS[d.mat].blend === pass) drawMesh(d.mat, d.mesh, d.model, d.modelNormal);
      }
      for (const dm of this._frameDyn) {
        if (MATERIALS[dm.matName].blend === pass) drawMesh(dm.matName, dm.mesh, m4.identity(), m4.identity());
      }
    }
    gl.depthMask(true);
    gl.disable(gl.BLEND);

    // ============ post: SSAO (half-res, depth based) then bloom
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.bindVertexArray(this.fsVAO);
    let aoTex = t.scene.color; // dummy when SSAO is off
    if (this.ssaoEnabled) {
      gl.useProgram(this.progSSAO.program);
      const AU = this.progSSAO.uniforms;
      gl.bindFramebuffer(gl.FRAMEBUFFER, t.ssaoA.fbo);
      gl.viewport(0, 0, t.ssaoA.w, t.ssaoA.h);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t.scene.depth);
      gl.uniform1i(AU.uDepth, 0);
      gl.uniformMatrix4fv(AU.uProj, false, proj);
      gl.uniformMatrix4fv(AU.uInvProj, false, m4.invert(proj));
      gl.uniform2f(AU.uTexel, 1 / t.ssaoA.w, 1 / t.ssaoA.h);
      gl.uniform1f(AU.uRadius, this.ssaoRadius);
      gl.uniform1f(AU.uBias, this.ssaoBias);
      gl.uniform1f(AU.uIntensity, this.ssaoIntensity);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      const aoBlur = (src, dst, dx, dy) => {
        gl.useProgram(this.progBlur.program);
        const U2 = this.progBlur.uniforms;
        gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fbo);
        gl.viewport(0, 0, dst.w, dst.h);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, src.color);
        gl.uniform1i(U2.uTex, 0);
        gl.uniform2f(U2.uDir, dx / src.w, dy / src.h);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      aoBlur(t.ssaoA, t.ssaoB, 1, 0);
      aoBlur(t.ssaoB, t.ssaoA, 0, 1);
      aoTex = t.ssaoA.color;
    }
    const bloom = t.bloom;
    // bright pass from scene
    gl.useProgram(this.progBright.program);
    let BU = this.progBright.uniforms;
    gl.bindFramebuffer(gl.FRAMEBUFFER, bloom[0].a.fbo);
    gl.viewport(0, 0, bloom[0].w, bloom[0].h);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t.scene.color);
    gl.uniform1i(BU.uTex, 0);
    gl.uniform2f(BU.uTexel, 1 / w, 1 / h);
    gl.uniform1f(BU.uThreshold, this.bloomThreshold);
    gl.uniform1f(BU.uKnee, 0.6);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const blurPass = (src, dst, dirX, dirY) => {
      gl.useProgram(this.progBlur.program);
      const U2 = this.progBlur.uniforms;
      gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fbo);
      gl.viewport(0, 0, dst.w, dst.h);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, src.color);
      gl.uniform1i(U2.uTex, 0);
      gl.uniform2f(U2.uDir, dirX / src.w, dirY / src.h);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    blurPass(bloom[0].a, bloom[0].b, 1, 0);
    blurPass(bloom[0].b, bloom[0].a, 0, 1);
    for (let i = 1; i < bloom.length; i++) {
      // downsample previous level into this level's a
      gl.useProgram(this.progBright.program);
      gl.bindFramebuffer(gl.FRAMEBUFFER, bloom[i].a.fbo);
      gl.viewport(0, 0, bloom[i].w, bloom[i].h);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, bloom[i - 1].a.color);
      gl.uniform1i(BU.uTex, 0);
      gl.uniform2f(BU.uTexel, 1 / bloom[i - 1].w, 1 / bloom[i - 1].h);
      gl.uniform1f(BU.uThreshold, 0.0);
      gl.uniform1f(BU.uKnee, 0.01);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      blurPass(bloom[i].a, bloom[i].b, 1, 0);
      blurPass(bloom[i].b, bloom[i].a, 0, 1);
    }

    // ============ composite to screen
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.useProgram(this.progComposite.program);
    const CU = this.progComposite.uniforms;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t.scene.color);
    gl.uniform1i(CU.uScene, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, bloom[0].a.color);
    gl.uniform1i(CU.uBloom, 1);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, aoTex);
    gl.uniform1i(CU.uAO, 2);
    gl.uniform1f(CU.uAOStrength, this.ssaoEnabled ? this.ssaoStrength : 0.0);
    gl.uniform1f(CU.uExposure, this.exposure);
    gl.uniform1f(CU.uBloomStrength, this.bloomStrength);
    gl.uniform1f(CU.uTime, this.time);
    gl.uniform1f(CU.uVignette, 0.55);
    gl.uniform1f(CU.uGrain, 0.028);
    gl.uniform1f(CU.uChroma, 0.012);
    gl.uniform1f(CU.uDamage, this.damageFlash);
    gl.uniform1f(CU.uDesaturate, this.desaturate);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
  }
}
