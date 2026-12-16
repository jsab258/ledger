// Procedural mesh building. Vertex layout: pos3, normal3, tangent4, uv2, ao1.
import { v3, m4 } from './math.js';
import { VERTEX_FLOATS } from './gl.js';

export class MeshBuilder {
  constructor() {
    this.v = [];
    this.i = [];
    this.n = 0;
  }

  vert(p, n, t, tw, u, v, ao = 1) {
    this.v.push(p[0], p[1], p[2], n[0], n[1], n[2], t[0], t[1], t[2], tw, u, v, ao);
    return this.n++;
  }

  // Quad given counter-clockwise from the front: a -> b -> c -> d.
  // opts: uvScale (uv units per metre), uv (offset [u,v]), ao (number or [a,b,c,d]), flipU
  quad(a, b, c, d, opts = {}) {
    const s = opts.uvScale ?? 1;
    const off = opts.uv ?? [0, 0];
    let n = v3.norm(v3.cross(v3.sub(b, a), v3.sub(d, a)));
    if (opts.normal) n = opts.normal;
    let t = v3.norm(v3.sub(b, a));
    if (opts.tangent) t = opts.tangent;
    const bt = v3.cross(n, t);
    const dirV = v3.sub(d, a);
    const tw = v3.dot(bt, dirV) >= 0 ? 1 : -1;
    const uLen = v3.dist(a, b) * s, vLen = v3.dist(a, d) * s;
    const ao = opts.ao ?? 1;
    const a0 = Array.isArray(ao) ? ao[0] : ao;
    const a1 = Array.isArray(ao) ? ao[1] : ao;
    const a2 = Array.isArray(ao) ? ao[2] : ao;
    const a3 = Array.isArray(ao) ? ao[3] : ao;
    const flip = opts.flipU ? -1 : 1;
    const base = this.n;
    this.vert(a, n, t, tw, off[0], off[1], a0);
    this.vert(b, n, t, tw, off[0] + flip * uLen, off[1], a1);
    this.vert(c, n, t, tw, off[0] + flip * uLen, off[1] + vLen, a2);
    this.vert(d, n, t, tw, off[0], off[1] + vLen, a3);
    this.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
    return this;
  }

  // Triangle (ccw from front), uv from planar projection along tangent/bitangent.
  tri(a, b, c, opts = {}) {
    const s = opts.uvScale ?? 1;
    let n = v3.norm(v3.cross(v3.sub(b, a), v3.sub(c, a)));
    if (opts.normal) n = opts.normal;
    const t = v3.norm(v3.sub(b, a));
    const bt = v3.cross(n, t);
    const tw = v3.dot(bt, v3.sub(c, a)) >= 0 ? 1 : -1;
    const ao = opts.ao ?? 1;
    const base = this.n;
    const p = [a, b, c];
    const uvs = p.map((q) => {
      const r = v3.sub(q, a);
      return [v3.dot(r, t) * s, v3.dot(r, v3.scale(bt, tw)) * s];
    });
    for (let k = 0; k < 3; k++) this.vert(p[k], n, t, tw, uvs[k][0], uvs[k][1], ao);
    this.i.push(base, base + 1, base + 2);
    return this;
  }

  // Axis aligned box given min/max corners. opts: uvScale, aoTop, aoBottom, skip=[...faces]
  // face names: 'px','nx','py','ny','pz','nz'. uvOffsetSeed shifts uv so faces do not all start alike.
  box(min, max, opts = {}) {
    const [x0, y0, z0] = min, [x1, y1, z1] = max;
    const s = opts.uvScale ?? 1;
    const skip = opts.skip || [];
    const aoTop = opts.aoTop ?? 1, aoBot = opts.aoBottom ?? (opts.ao ?? 1);
    const seed = opts.uvSeed ?? 0;
    const off = opts.uv ?? [0, 0];
    const q = (name, a, b, c, d, ao) => {
      if (skip.includes(name)) return;
      const o = opts.aoFace && opts.aoFace[name] !== undefined ? opts.aoFace[name] : ao;
      this.quad(a, b, c, d, { uvScale: s, ao: o, uv: [off[0] + seed * 0.37, off[1] + seed * 0.61] });
    };
    // +X face (x = x1): looking from +x, a=(x1,y0,z1) b=(x1,y0,z0) c=(x1,y1,z0) d=(x1,y1,z1)
    q('px', [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [aoBot, aoBot, aoTop, aoTop]);
    q('nx', [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [aoBot, aoBot, aoTop, aoTop]);
    q('pz', [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [aoBot, aoBot, aoTop, aoTop]);
    q('nz', [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [aoBot, aoBot, aoTop, aoTop]);
    q('py', [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], aoTop);
    q('ny', [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], aoBot);
    return this;
  }

  // Vertically oriented cylinder centred at (cx, cz) between y0 and y1.
  cylinder(cx, cz, y0, y1, rBottom, rTop, segs = 20, opts = {}) {
    const s = opts.uvScale ?? 1;
    const capTop = opts.capTop ?? true;
    const capBottom = opts.capBottom ?? false;
    const aoBot = opts.aoBottom ?? 1, aoTop = opts.aoTop ?? 1;
    const a0 = opts.ao0 ?? 0, a1 = opts.ao1 ?? Math.PI * 2;
    const slant = Math.atan2(rBottom - rTop, y1 - y0);
    const base = this.n;
    const ringV = (y1 - y0) * s;
    for (let i = 0; i <= segs; i++) {
      const a = a0 + ((a1 - a0) * i) / segs;
      const c = Math.cos(a), sn = Math.sin(a);
      // outward normal for a cone-ish side
      const n = v3.norm([c * Math.cos(slant), Math.sin(slant), sn * Math.cos(slant)]);
      const t = [-sn, 0, c];
      const u = ((a - a0) * ((rBottom + rTop) * 0.5)) * s;
      this.vert([cx + c * rBottom, y0, cz + sn * rBottom], n, t, 1, u, 0, aoBot);
      this.vert([cx + c * rTop, y1, cz + sn * rTop], n, t, 1, u, ringV, aoTop);
    }
    for (let i = 0; i < segs; i++) {
      const b = base + i * 2;
      // outward-facing winding: viewed from outside, going left to right with y up
      this.i.push(b, b + 1, b + 3, b, b + 3, b + 2);
    }
    if (capTop && rTop > 0) {
      const cn = [0, 1, 0];
      const ct = [1, 0, 0];
      const cb = this.n;
      this.vert([cx, y1, cz], cn, ct, 1, cx * s, cz * s, aoTop);
      for (let i = 0; i <= segs; i++) {
        const a = a0 + ((a1 - a0) * i) / segs;
        const px = cx + Math.cos(a) * rTop, pz = cz + Math.sin(a) * rTop;
        this.vert([px, y1, pz], cn, ct, 1, px * s, pz * s, aoTop);
      }
      for (let i = 0; i < segs; i++) this.i.push(cb, cb + 1 + i + 1, cb + 1 + i);
    }
    if (capBottom && rBottom > 0) {
      const cn = [0, -1, 0];
      const ct = [1, 0, 0];
      const cb = this.n;
      this.vert([cx, y0, cz], cn, ct, 1, cx * s, cz * s, aoBot);
      for (let i = 0; i <= segs; i++) {
        const a = a0 + ((a1 - a0) * i) / segs;
        const px = cx + Math.cos(a) * rBottom, pz = cz + Math.sin(a) * rBottom;
        this.vert([px, y0, pz], cn, ct, 1, px * s, pz * s, aoBot);
      }
      for (let i = 0; i < segs; i++) this.i.push(cb, cb + 1 + i, cb + 1 + i + 1);
    }
    return this;
  }

  // Horizontal disc / annulus at height y facing up (or down with flip).
  disc(cx, cz, y, rInner, rOuter, segs = 24, opts = {}) {
    const s = opts.uvScale ?? 1;
    const up = opts.up !== false;
    const ao = opts.ao ?? 1;
    const n = up ? [0, 1, 0] : [0, -1, 0];
    const base = this.n;
    const a0 = opts.a0 ?? 0, a1 = opts.a1 ?? Math.PI * 2;
    for (let i = 0; i <= segs; i++) {
      const a = a0 + ((a1 - a0) * i) / segs;
      const c = Math.cos(a), sn = Math.sin(a);
      const pin = [cx + c * rInner, y, cz + sn * rInner];
      const pout = [cx + c * rOuter, y, cz + sn * rOuter];
      this.vert(pin, n, [1, 0, 0], 1, pin[0] * s, pin[2] * s, ao);
      this.vert(pout, n, [1, 0, 0], 1, pout[0] * s, pout[2] * s, ao);
    }
    for (let i = 0; i < segs; i++) {
      const b = base + i * 2;
      if (up) this.i.push(b, b + 1, b + 3, b, b + 3, b + 2);
      else this.i.push(b, b + 3, b + 1, b, b + 2, b + 3);
    }
    return this;
  }

  // UV sphere centred at c with radii rx, ry, rz. Useful for drones, lamps, tanks.
  sphere(cx, cy, cz, rx, ry, rz, segs = 16, rings = 10, opts = {}) {
    const s = opts.uvScale ?? 1;
    const base = this.n;
    const ao = opts.ao ?? 1;
    for (let r = 0; r <= rings; r++) {
      const phi = (r / rings) * Math.PI; // 0 top
      const sp = Math.sin(phi), cp = Math.cos(phi);
      for (let i = 0; i <= segs; i++) {
        const th = (i / segs) * Math.PI * 2;
        const c = Math.cos(th), sn = Math.sin(th);
        const nx = sp * c, ny = cp, nz = sp * sn;
        // normal of ellipsoid
        const n = v3.norm([nx / rx, ny / ry, nz / rz]);
        const t = [-sn, 0, c];
        this.vert([cx + nx * rx, cy + ny * ry, cz + nz * rz], n, t, 1, (i / segs) * Math.PI * 2 * ((rx + rz) * 0.5) * s, (r / rings) * Math.PI * ry * s, ao);
      }
    }
    const row = segs + 1;
    for (let r = 0; r < rings; r++) {
      for (let i = 0; i < segs; i++) {
        const a = base + r * row + i;
        const b = a + 1, c = a + row, d = c + 1;
        this.i.push(a, b, c, b, d, c);
      }
    }
    return this;
  }

  transform(m) {
    const v = this.v;
    for (let i = 0; i < v.length; i += VERTEX_FLOATS) {
      const p = m4.transformDir(m, [v[i], v[i + 1], v[i + 2]]);
      const off = [m[12], m[13], m[14]];
      v[i] = p[0] + off[0]; v[i + 1] = p[1] + off[1]; v[i + 2] = p[2] + off[2];
      const n = v3.norm(m4.transformDir(m, [v[i + 3], v[i + 4], v[i + 5]]));
      v[i + 3] = n[0]; v[i + 4] = n[1]; v[i + 5] = n[2];
      const t = v3.norm(m4.transformDir(m, [v[i + 6], v[i + 7], v[i + 8]]));
      v[i + 6] = t[0]; v[i + 7] = t[1]; v[i + 8] = t[2];
    }
    return this;
  }

  clone() {
    const b = new MeshBuilder();
    b.v = this.v.slice();
    b.i = this.i.slice();
    b.n = this.n;
    return b;
  }

  // Append another builder's geometry.
  append(other) {
    const base = this.n;
    for (let k = 0; k < other.v.length; k++) this.v.push(other.v[k]);
    for (let k = 0; k < other.i.length; k++) this.i.push(other.i[k] + base);
    this.n += other.n;
    return this;
  }

  build() {
    return { vertices: new Float32Array(this.v), indices: new Uint32Array(this.i) };
  }
}

// Buckets of geometry by material name.
export class WorldBuilder {
  constructor() {
    this.buckets = new Map();
  }
  mat(name) {
    if (!this.buckets.has(name)) this.buckets.set(name, new MeshBuilder());
    return this.buckets.get(name);
  }
  build() {
    const out = {};
    for (const [name, b] of this.buckets) {
      if (b.n > 0) out[name] = b.build();
    }
    return out;
  }
}
