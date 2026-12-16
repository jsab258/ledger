// WebGL2 helpers: programs, textures, meshes, framebuffers.

export function createProgram(gl, vsSrc, fsSrc, name = 'prog') {
  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(sh);
      console.error(`[shader ${name}] compile error:\n${log}`);
      throw new Error(`Shader ${name} failed: ${log}`);
    }
    return sh;
  };
  const vs = compile(gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  const p = gl.createProgram();
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(p);
    console.error(`[shader ${name}] link error:\n${log}`);
    throw new Error(`Program ${name} failed: ${log}`);
  }
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  const uniforms = {};
  const warned = new Set();
  const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) {
    const info = gl.getActiveUniform(p, i);
    const base = info.name.replace(/\[0\]$/, '');
    uniforms[base] = gl.getUniformLocation(p, info.name);
  }
  const wrapped = new Proxy(uniforms, {
    get(target, prop) {
      if (typeof prop === 'string' && !(prop in target)) {
        if (!warned.has(name + '.' + prop)) { warned.add(name + '.' + prop); console.warn(`[shader ${name}] missing uniform ${prop}`); }
        return null;
      }
      return target[prop];
    },
  });
  return { program: p, uniforms: wrapped, name };
}

// Upload an RGBA8 canvas or ImageData to a mipmapped repeating texture.
export function createTexture(gl, source, opts = {}) {
  const { mipmap = true, wrap = gl.REPEAT, aniso = true, srgb = false } = opts;
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  let w, h, data;
  if (source instanceof HTMLCanvasElement || source instanceof OffscreenCanvas) {
    w = source.width; h = source.height;
  } else if (source && source.data) {
    w = source.width; h = source.height; data = source.data;
  } else if (source && source.w) {
    w = source.w; h = source.h; data = source.data;
  }
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  if (source instanceof Uint8Array || source instanceof Uint8ClampedArray) {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, source);
  } else {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, source);
  }
  if (mipmap) gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mipmap ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
  if (aniso) {
    const ext = gl.getExtension('EXT_texture_filter_anisotropic');
    if (ext) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  }
  gl.bindTexture(gl.TEXTURE_2D, null);
  return tex;
}

// Mesh: interleaved vertex buffer with pos(3) normal(3) tangent(4) uv(2) ao(1) = 13 floats.
export const VERTEX_FLOATS = 13;

export function createMesh(gl, geom) {
  // geom: { vertices: Float32Array (interleaved, 13 floats), indices: Uint32Array }
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, geom.vertices, gl.STATIC_DRAW);
  const stride = VERTEX_FLOATS * 4;
  const attr = (loc, size, off) => {
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, off * 4);
  };
  attr(0, 3, 0); // pos
  attr(1, 3, 3); // normal
  attr(2, 4, 6); // tangent
  attr(3, 2, 10); // uv
  attr(4, 1, 12); // ao
  const ibo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geom.indices, gl.STATIC_DRAW);
  gl.bindVertexArray(null);
  return { vao, vbo, ibo, count: geom.indices.length, indexType: gl.UNSIGNED_INT, vertexCount: geom.vertices.length / VERTEX_FLOATS };
}

// Dynamic mesh whose vertex/index data may be replaced each frame.
export function createDynamicMesh(gl, maxVerts, maxIndices, layout = VERTEX_FLOATS) {
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, maxVerts * layout * 4, gl.DYNAMIC_DRAW);
  const stride = layout * 4;
  const attr = (loc, size, off) => {
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, off * 4);
  };
  attr(0, 3, 0); attr(1, 3, 3); attr(2, 4, 6); attr(3, 2, 10); attr(4, 1, 12);
  const ibo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, maxIndices * 4, gl.DYNAMIC_DRAW);
  gl.bindVertexArray(null);
  return { vao, vbo, ibo, maxVerts, maxIndices, count: 0, layout };
}

export function uploadDynamicMesh(gl, mesh, vertices, indices) {
  gl.bindBuffer(gl.ARRAY_BUFFER, mesh.vbo);
  gl.bufferSubData(gl.ARRAY_BUFFER, 0, vertices);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.ibo);
  gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, indices);
  mesh.count = indices.length;
}

export function createTarget(gl, w, h, opts = {}) {
  const { format = gl.RGBA16F, type = gl.HALF_FLOAT, filter = gl.LINEAR, depth = false, depthTexture = false } = opts;
  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  const color = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, color);
  gl.texImage2D(gl.TEXTURE_2D, 0, format, w, h, 0, gl.RGBA, type, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, color, 0);
  let depthTex = null;
  if (depth || depthTexture) {
    depthTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, depthTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, w, h, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depthTex, 0);
  }
  const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
  if (status !== gl.FRAMEBUFFER_COMPLETE) console.error('Framebuffer incomplete', status, w, h);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { fbo, color, depth: depthTex, w, h };
}

export function createShadowTarget(gl, size) {
  const fbo = gl.createFramebuffer();
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, size, size, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  // comparison mode for hardware PCF
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0);
  gl.drawBuffers([gl.NONE]);
  gl.readBuffer(gl.NONE);
  const st = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
  if (st !== gl.FRAMEBUFFER_COMPLETE) console.error('Shadow framebuffer incomplete', st);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { fbo, depth: tex, size };
}
