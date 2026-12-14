// Road, quay, pavements, kerbs and painted markings, generated from the same functions the physics uses.
import * as THREE from 'three';
import { Geo, lit, U, WET_PARS, WET_SURFACE } from './core.js';
import { blocks, sdBlocks, groundY, baseY, hillSlope, RW, PW, KERB, LANE, QUAY_Z0, QUAY_EDGE, ROUNDABOUT, ZEBRA, trenches, potholes, SX, SZ } from '../world.js';
import { lanes, NODES, PARKED, GIVEWAY, ROUNDABOUT_NODE } from '../traffic.js';
import { SIGNAL_NODE } from '../signals.js';

const WET_U = ['uPudTex', 'uNoise', 'uPudRect', 'uPudTh', 'uWet', 'uRain', 'uTime'];
export function groundMaterial(tex, opt) {
  const m = new THREE.MeshStandardMaterial({ map: tex ? tex.map : null, normalMap: tex ? tex.normal : null, roughness: opt.rough, metalness: 0, vertexColors: true });
  if (tex) m.normalScale = new THREE.Vector2(opt.ns || 1, opt.ns || 1);
  if (opt.offset) { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -4; }
  return lit(m, { key: 'g' + opt.key, uniforms: WET_U, fpars: WET_PARS, surface: WET_SURFACE(opt.pud, opt.wetRough) });
}

// Outline of a block as points with outward normals (clockwise seen from above).
export function outline(b, step = 1.5) {
  const out = [], r = b.r, x0 = b.x0, x1 = b.x1, z0 = b.z0, z1 = b.z1;
  const line = (ax, az, bx, bz, nx, nz) => { const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / step)); for (let i = 0; i < n; i++) { const t = i / n; out.push({ x: ax + (bx - ax) * t, z: az + (bz - az) * t, nx, nz }); } };
  const arc = (cx, cz, a0) => { if (r <= 0) return; for (let i = 0; i < 8; i++) { const a = a0 + i / 8 * Math.PI / 2; out.push({ x: cx + Math.cos(a) * r, z: cz + Math.sin(a) * r, nx: Math.cos(a), nz: Math.sin(a) }); } };
  line(x0 + r, z0, x1 - r, z0, 0, -1); arc(x1 - r, z0 + r, -Math.PI / 2);
  line(x1, z0 + r, x1, z1 - r, 1, 0); arc(x1 - r, z1 - r, 0);
  line(x1 - r, z1, x0 + r, z1, 0, 1); arc(x0 + r, z1 - r, Math.PI / 2);
  line(x0, z1 - r, x0, z0 + r, -1, 0); arc(x0 + r, z0 + r, Math.PI);
  return out;
}
const inTown = (x, z) => x > -74 && x < 74 && z > -188 && z < 121;
function insideOther(b, x, z) { for (const o of blocks) { if (o === b) continue; if (x > o.x0 + 0.02 && x < o.x1 - 0.02 && z > o.z0 + 0.02 && z < o.z1 - 0.02) return true; } return false; }

export function buildGround(X) {
  const { scene, T } = X, group = new THREE.Group(); scene.add(group);
  const nrm = (z) => { const s = hillSlope(z), l = Math.hypot(1, s); return [0, 1 / l, -s / l]; };

  // ---- carriageway and quay as a regular grid, skipping cells buried under the blocks
  const road = new Geo(), quay = new Geo(), step = 1.5;
  const cellGrid = (G, zA, zB, us, vs, shade) => {
    const nx = Math.round(141 / step), nz = Math.round((zB - zA) / step), idx = new Int32Array((nx + 1) * (nz + 1)).fill(-1);
    const X0 = -70.5;
    const vid = (i, j) => { const k = j * (nx + 1) + i; if (idx[k] >= 0) return idx[k]; const x = X0 + i * step, z = zA + j * step, sd = sdBlocks(x, z), n = nrm(z), c = shade(x, z); idx[k] = G.vert(x, sd > 0 ? groundY(x, z) : baseY(x, z) - 0.005, z, n[0], n[1], n[2], x / us, z / vs, c, c, c); return idx[k]; };
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = X0 + i * step, z = zA + j * step;
      if (Math.max(sdBlocks(x, z), sdBlocks(x + step, z), sdBlocks(x, z + step), sdBlocks(x + step, z + step)) < -0.2) continue;
      const a = vid(i, j), b = vid(i + 1, j), c = vid(i + 1, j + 1), d = vid(i, j + 1); G.tri(a, d, c); G.tri(a, c, b);
    }
  };
  // tyre-polished lanes are a touch lighter than the crown and gutters
  const laneShade = (x, z) => 1;
  cellGrid(road, QUAY_Z0 - Math.ceil((QUAY_Z0 + 186) / step) * step, QUAY_Z0, 3, 3, laneShade);
  cellGrid(quay, QUAY_Z0, QUAY_Z0 + 12, 1.12, 1.6, () => 1);
  const mTar = groundMaterial(T.tarmac, { key: 'tar', rough: 0.93, wetRough: 0.3, pud: 1, ns: 0.45 });
  const mCob = groundMaterial(T.cobble, { key: 'cob', rough: 0.86, wetRough: 0.24, pud: 1, ns: 1.6 });
  const roadMesh = new THREE.Mesh(road.build(), mTar), quayMesh = new THREE.Mesh(quay.build(), mCob);
  roadMesh.receiveShadow = quayMesh.receiveShadow = true; group.add(roadMesh, quayMesh);

  // ---- pavements, kerb stones and kerb faces along every block edge that faces a street
  const pave = new Geo(), kerb = new Geo();
  const KC = [0.62, 0.62, 0.6], PC = [1, 1, 1];
  for (const b of blocks) {
    const O = outline(b), n = O.length;
    for (let i = 0; i < n; i++) {
      const p = O[i], q = O[(i + 1) % n], mx = (p.x + q.x) / 2, mz = (p.z + q.z) / 2;
      if (!inTown(mx, mz) || insideOther(b, mx, mz)) continue;
      const yp = baseY(p.x, p.z) + KERB, yq = baseY(q.x, q.z) + KERB;
      const pt = (o, d, y) => [o.x - o.nx * d, y, o.z - o.nz * d];
      // top: granite kerb stone, then slabs back to the building line (a little under the walls)
      const kq = (d0, d1, G, col, us, vs) => { const a = pt(p, d0, baseY(p.x - p.nx * d0, p.z - p.nz * d0) + KERB), bq = pt(q, d0, baseY(q.x - q.nx * d0, q.z - q.nz * d0) + KERB), c = pt(q, d1, baseY(q.x - q.nx * d1, q.z - q.nz * d1) + KERB), d = pt(p, d1, baseY(p.x - p.nx * d1, p.z - p.nz * d1) + KERB); const k = G.count; const N = nrm(mz);
        for (const v of [a, bq, c, d]) G.vert(v[0], v[1], v[2], N[0], N[1], N[2], v[0] / us, v[2] / vs, col[0], col[1], col[2]); G.tri(k, k + 2, k + 1); G.tri(k, k + 3, k + 2); };
      kq(0, 0.16, kerb, KC, 0.9, 0.9); kq(0.16, PW + 0.25, pave, PC, 1.8, 1.2);
      // face
      const k = kerb.count, len = Math.hypot(q.x - p.x, q.z - p.z);
      kerb.vert(p.x, yp - KERB - 0.03, p.z, p.nx, 0, p.nz, 0, 0, 0.5, 0.5, 0.49); kerb.vert(q.x, yq - KERB - 0.03, q.z, q.nx, 0, q.nz, len / 0.9, 0, 0.5, 0.5, 0.49);
      kerb.vert(q.x, yq, q.z, q.nx, 0, q.nz, len / 0.9, 0.17, 0.62, 0.62, 0.6); kerb.vert(p.x, yp, p.z, p.nx, 0, p.nz, 0, 0.17, 0.62, 0.62, 0.6);
      kerb.tri(k, k + 2, k + 1); kerb.tri(k, k + 3, k + 2);
    }
  }
  const mPave = groundMaterial(T.paving, { key: 'pav', rough: 0.9, wetRough: 0.42, pud: 0, ns: 0.8 });
  const mKerb = groundMaterial(T.stucco, { key: 'kerb', rough: 0.85, wetRough: 0.4, pud: 0, ns: 0.5 });
  const paveMesh = new THREE.Mesh(pave.build(), mPave), kerbMesh = new THREE.Mesh(kerb.build(), mKerb);
  paveMesh.receiveShadow = kerbMesh.receiveShadow = true; group.add(paveMesh, kerbMesh);

  // ---- paint: centre lines, give-way lines, the zebra, yellow lines, the mini-roundabout, and tarmac patches
  const M = new Geo(), WHITE = [0.82, 0.82, 0.78], YELLOW = [0.78, 0.6, 0.08], PATCH = [0.05, 0.05, 0.055];
  const H = 0.012;
  // a flat strip from a to b, w wide, following the ground
  const strip = (ax, az, bx, bz, w, col, lift = H) => {
    const L = Math.hypot(bx - ax, bz - az); if (L < 1e-4) return; const dx = (bx - ax) / L, dz = (bz - az) / L, px = -dz * w / 2, pz = dx * w / 2, n = Math.max(1, Math.ceil(L / 1.5));
    for (let i = 0; i < n; i++) {
      const t0 = i / n * L, t1 = (i + 1) / n * L, k = M.count;
      for (const [t, s] of [[t0, 1], [t1, 1], [t1, -1], [t0, -1]]) { const x = ax + dx * t + px * s, z = az + dz * t + pz * s, N = nrm(z); M.vert(x, groundY(x, z) + lift, z, N[0], N[1], N[2], x, z, col[0], col[1], col[2]); }
      M.tri(k, k + 1, k + 2); M.tri(k, k + 2, k + 3);
    }
  };
  const dashed = (ax, az, bx, bz, w, mark, gap, col) => { const L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L; for (let t = 0; t + mark <= L + 0.01; t += mark + gap) strip(ax + dx * t, az + dz * t, ax + dx * (t + mark), az + dz * (t + mark), w, col); };
  const MOUTH = RW + 4.5, done = {};
  for (const id in lanes) {
    const L = lanes[id]; const key = [L.from, L.to].sort().join(''); const A = NODES[L.from], B = NODES[L.to];
    const len = Math.hypot(B[0] - A[0], B[1] - A[1]), dx = L.dx, dz = L.dz, lx = dz, lz = -dx;
    if (!done[key]) {
      done[key] = 1;
      // centre line, left out through the zebra's zig-zags
      const a0 = MOUTH + 1.2, a1 = len - MOUTH - 1.2;
      if (key === 'DE') { const zt = ZEBRA.x - A[0]; const t = Math.abs(zt); dashed(A[0] + dx * a0, A[1] + dz * a0, A[0] + dx * (t - 13), A[1] + dz * (t - 13), 0.1, 2, 4, WHITE); dashed(A[0] + dx * (t + 13), A[1] + dz * (t + 13), A[0] + dx * a1, A[1] + dz * a1, 0.1, 2, 4, WHITE); }
      else dashed(A[0] + dx * a0, A[1] + dz * a0, A[0] + dx * a1, A[1] + dz * a1, 0.1, 2, 4, WHITE);
    }
    if (L.to === SIGNAL_NODE) {
      // traffic lights: a solid stop line across our half of the road
      const ex = B[0] - dx * (RW + 0.55), ez = B[1] - dz * (RW + 0.55);
      strip(ex + lx * 0.12, ez + lz * 0.12, ex + lx * (RW - 0.25), ez + lz * (RW - 0.25), 0.3, WHITE);
    }
    if (L.giveWay) {
      // transverse give-way line across our half of the road at the junction mouth, and the triangle before it
      const ex = B[0] - dx * (RW + 0.55), ez = B[1] - dz * (RW + 0.55), rows = L.to === ROUNDABOUT_NODE ? 1 : 2;
      for (let rw = 0; rw < rows; rw++) for (let s = 0.15; s < RW - 0.3; s += 0.9) { const bx = ex - dx * rw * 0.5, bz = ez - dz * rw * 0.5; strip(bx + lx * s, bz + lz * s, bx + lx * (s + 0.6), bz + lz * (s + 0.6), 0.2, WHITE); }
      const tx = ex - dx * 2.2 + lx * LANE, tz = ez - dz * 2.2 + lz * LANE;      // triangle: base toward the junction
      const b1 = [tx + lx * 0.6, tz + lz * 0.6], b2 = [tx - lx * 0.6, tz - lz * 0.6], ap = [tx - dx * 3.4, tz - dz * 3.4];
      strip(b1[0], b1[1], b2[0], b2[1], 0.12, WHITE); strip(b1[0], b1[1], ap[0], ap[1], 0.12, WHITE); strip(b2[0], b2[1], ap[0], ap[1], 0.12, WHITE);
    }
  }
  // zebra: stripes, give-way dashes and zig-zags
  for (let k = 0, z = -RW + 0.25; z < RW - 0.3; z += 0.6, k++) if (k % 2 === 0) strip(ZEBRA.x - ZEBRA.w / 2, z + 0.3, ZEBRA.x + ZEBRA.w / 2, z + 0.3, 0.6, WHITE);
  for (const s of [-1, 1]) {
    const gx = ZEBRA.x + s * (ZEBRA.w / 2 + 1.1);
    for (let z = -RW + 0.2; z < RW - 0.4; z += 0.75) strip(gx, z, gx, z + 0.45, 0.2, WHITE);
    for (const zz of [-RW + 0.35, 0, RW - 0.35]) for (let i = 0; i < 8; i++) { const x0 = gx + s * (0.6 + i * 1.4), x1 = x0 + s * 1.4, o = (i % 2 ? 0.14 : -0.14); strip(x0, zz + o, x1, zz - o, 0.1, WHITE); }
  }
  // double yellow lines where there is no parking
  for (const b of blocks) {
    if (!b.inner) continue; const O = outline(b, 1.5), n = O.length;
    for (let i = 0; i < n; i++) {
      const p = O[i], q = O[(i + 1) % n], mx = (p.x + q.x) / 2, mz = (p.z + q.z) / 2;
      let near = false; for (const pk of PARKED) if (Math.hypot(pk[0] - mx, pk[1] - mz) < 9) { near = true; break; }
      if (near || Math.abs(mx - ZEBRA.x) < 13 && Math.abs(mz) < 5 || mz > QUAY_Z0 - 8) continue;
      for (const d of [0.26, 0.44]) strip(p.x + p.nx * d, p.z + p.nz * d, q.x + q.nx * d, q.z + q.nz * d, 0.085, YELLOW);
    }
  }
  for (const t of trenches) strip(t.x - (t.hx > t.hz ? t.hx : 0), t.z - (t.hx > t.hz ? 0 : t.hz), t.x + (t.hx > t.hz ? t.hx : 0), t.z + (t.hx > t.hz ? 0 : t.hz), Math.min(t.hx, t.hz) * 2, PATCH, 0.006);
  for (const p of potholes) for (let a = 0; a < 8; a++) { const a0 = a / 8 * Math.PI * 2; strip(p.x + Math.cos(a0) * p.r * 0.45, p.z + Math.sin(a0) * p.r * 0.45, p.x - Math.cos(a0) * p.r * 0.45, p.z - Math.sin(a0) * p.r * 0.45, p.r * 0.9, PATCH, 0.005); }
  // mini-roundabout: the painted dome and three arrows round it
  { const R = ROUNDABOUT, seg = 20, rings = 4, k0 = M.count;
    for (let j = 0; j <= rings; j++) for (let i = 0; i < seg; i++) { const rr = R.r * j / rings, a = i / seg * Math.PI * 2, x = R.x + Math.cos(a) * rr, z = R.z + Math.sin(a) * rr; M.vert(x, groundY(x, z) + 0.006, z, Math.cos(a) * 0.08, 1, Math.sin(a) * 0.08, x, z, WHITE[0], WHITE[1], WHITE[2]); }
    for (let j = 0; j < rings; j++) for (let i = 0; i < seg; i++) { const a = k0 + j * seg + i, b = k0 + j * seg + (i + 1) % seg, c = a + seg, d = b + seg; M.tri(a, b, c); M.tri(b, d, c); }
    for (let k = 0; k < 3; k++) { const a0 = k * 2.094 + 0.5; for (let i = 0; i < 5; i++) { const a = a0 + i * 0.16, b = a0 + (i + 1) * 0.16; strip(R.x + Math.cos(a) * 2.5, R.z + Math.sin(a) * 2.5, R.x + Math.cos(b) * 2.5, R.z + Math.sin(b) * 2.5, 0.22, WHITE); } }
  }
  // stone coping along the quay edge
  const mMark = groundMaterial(null, { key: 'mark', rough: 0.62, wetRough: 0.3, pud: 1, offset: true });
  const markMesh = new THREE.Mesh(M.build(), mMark); markMesh.receiveShadow = true; group.add(markMesh);
  X.groundMats = [mTar, mCob, mPave, mKerb, mMark];
  return group;
}
