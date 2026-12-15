// Buildings and street furniture: brick terraces and corner shops, slate roofs with chimney stacks,
// lamp columns, bollards and chain, signs, the quay wall and the harbour.
import * as THREE from 'three';
import { Geo, lit, U, WET_PARS } from './core.js';
import { ATLAS, SHOP_NAMES } from './tex.js';
import { blocks, baseY, hillY, PW, RW, KERB, lamps, bollards, cornerBollards, beacons, QUAY_EDGE, QUAY_Z0, ZEBRA, SX, SZ } from '../world.js';
import { lanes, NODES, ROUNDABOUT_NODE } from '../traffic.js';
import { rng, clamp } from '../util.js';

const BRICKS = [[0.5, 0.25, 0.19], [0.4, 0.2, 0.17], [0.58, 0.46, 0.33], [0.36, 0.26, 0.22], [0.47, 0.22, 0.16]];
const PAINTS = [[0.82, 0.78, 0.66], [0.84, 0.84, 0.82], [0.62, 0.71, 0.78], [0.82, 0.66, 0.64], [0.6, 0.6, 0.58], [0.7, 0.78, 0.68], [0.86, 0.8, 0.56]];
const DOORS = [[0.45, 0.08, 0.07], [0.1, 0.17, 0.36], [0.08, 0.26, 0.15], [0.05, 0.05, 0.05], [0.3, 0.17, 0.09], [0.8, 0.8, 0.76], [0.72, 0.58, 0.12], [0.3, 0.1, 0.3]];
const STONE = [0.72, 0.69, 0.62], DARK = [0.035, 0.035, 0.04], SLATE = [0.9, 0.92, 1.0];
const DEPTH = 7.5;

export function buildTown(X) {
  const { scene, T } = X, r = rng(1990);
  const brick = new Geo(), plain = new Geo(), roof = new Geo(), pane = new Geo(), sign = new Geo(), metal = new Geo(), stone = new Geo(), lens = new Geo();
  const shopLights = [];           // lit shop windows: used for glow on the pavement and reflections in the wet road
  let shopN = 0;

  // one house (or shop) with its front along P0->P1; (nx,nz) points out to the street
  function house(x0, z0, x1, z1, nx, nz, o) {
    // internally the frontage always runs left to right as seen from the street
    if ((x1 - x0) * nz - (z1 - z0) * nx < 0) { let t = x0; x0 = x1; x1 = t; t = z0; z0 = z1; z1 = t; t = o.endA; o.endA = o.endB; o.endB = t; t = o.cornerA; o.cornerA = o.cornerB; o.cornerB = t; if (o.gable) { /* same flag for both ends */ } }
    const w = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / w, dz = (z1 - z0) / w;
    const yL = baseY(x0, z0) + KERB, yR = baseY(x1, z1) + KERB, yF = (yL + yR) / 2, yLo = Math.min(yL, yR) - 0.4;
    const he = o.storeys === 3 ? 8.2 : 5.5 + o.hv, ye = yF + he, rise = DEPTH / 2 * 0.84, yr = ye + rise;
    const bx = -nx * DEPTH, bz = -nz * DEPTH;                                 // back offset
    const G = o.paint ? plain : brick, col = o.col, us = o.paint ? 0.5 : 1 / 1.8, vs = o.paint ? 0.5 : 1 / 1.2;
    const P = (t, d, y) => [x0 + dx * t + nx * d, y, z0 + dz * t + nz * d];
    // walls: front, back, and the sides where they show
    G.quad(P(0, 0, yLo), P(w, 0, yLo), P(w, 0, ye), P(0, 0, ye), col, [o.u0, yLo * vs, o.u0 + w * us, ye * vs]);
    G.quad(P(w, -DEPTH, yLo), P(0, -DEPTH, yLo), P(0, -DEPTH, ye), P(w, -DEPTH, ye), col, [0, yLo * vs, w * us, ye * vs]);
    for (const [t, show, flip] of [[0, o.endA, true], [w, o.endB, false]]) {
      if (!show) continue;
      const a = P(t, 0, yLo), b = P(t, -DEPTH, yLo), c = P(t, -DEPTH, ye), d = P(t, 0, ye), g = P(t, -DEPTH / 2, yr);
      if (flip) { G.quad(b, a, d, c, col, [0, yLo * vs, DEPTH * us, ye * vs]); const k = G.count; const n = [-dx, 0, -dz]; for (const [v, uu, vv] of [[c, 0, ye * vs], [d, DEPTH * us, ye * vs], [g, DEPTH * us / 2, yr * vs]]) G.vert(v[0], v[1], v[2], n[0], n[1], n[2], uu, vv, col[0], col[1], col[2]); G.tri(k, k + 1, k + 2); }
      else { G.quad(a, b, c, d, col, [0, yLo * vs, DEPTH * us, ye * vs]); const k = G.count; const n = [dx, 0, dz]; for (const [v, uu, vv] of [[d, 0, ye * vs], [c, DEPTH * us, ye * vs], [g, DEPTH * us / 2, yr * vs]]) G.vert(v[0], v[1], v[2], n[0], n[1], n[2], uu, vv, col[0], col[1], col[2]); G.tri(k, k + 1, k + 2); }
    }
    // roof: two slopes with a small overhang at the eaves
    const ov = 0.28, sl = Math.hypot(DEPTH / 2 + ov, rise);
    roof.quad(P(0, ov, ye - 0.05), P(w, ov, ye - 0.05), P(w, -DEPTH / 2, yr), P(0, -DEPTH / 2, yr), SLATE, [o.u0 * 0.4, 0, (o.u0 + w) * 0.4, sl * 0.45]);
    roof.quad(P(w, -DEPTH - ov, ye - 0.05), P(0, -DEPTH - ov, ye - 0.05), P(0, -DEPTH / 2, yr), P(w, -DEPTH / 2, yr), SLATE, [0, 0, w * 0.4, sl * 0.45]);
    // gutter, drainpipe, chimney stack with pots, television aerial
    const gm = P(w / 2, ov - 0.02, ye - 0.08); plain.box(gm[0], gm[1], gm[2], Math.abs(dx) * w + Math.abs(nx) * 0.12, 0.1, Math.abs(dz) * w + Math.abs(nz) * 0.12, DARK);
    const dp = P(0.12, 0.06, (yLo + ye) / 2); plain.box(dp[0], dp[1], dp[2], 0.09, ye - yLo, 0.09, DARK);
    const ch = P(0.45, -DEPTH / 2, yr + 0.35), yaw = Math.atan2(dx, dz);
    brick.box(ch[0], ch[1], ch[2], 0.5, 1.5, 0.95, [o.col[0] * 0.8, o.col[1] * 0.8, o.col[2] * 0.8].map((q, i) => o.paint ? BRICKS[0][i] * 0.8 : q), yaw, 0.6, '-y');
    for (const s of [-0.24, 0.24]) { const cp = P(0.45 + s * 0, -DEPTH / 2 + s, yr + 1.1); plain.cyl(cp[0], cp[1], cp[2], 0.1, cp[1] + 0.32, 0.085, 6, [0.5, 0.24, 0.16]); }
    if (o.aerial) { const ap = P(0.45, -DEPTH / 2, yr + 1.1); metal.box(ap[0], ap[1] + 0.8, ap[2], 0.03, 1.6, 0.03, DARK); metal.box(ap[0], ap[1] + 1.5, ap[2], Math.abs(nx) * 0.9 + 0.03, 0.03, Math.abs(nz) * 0.9 + 0.03, DARK); for (const q of [-0.3, 0, 0.3]) metal.box(ap[0] + nx * q, ap[1] + 1.5, ap[2] + nz * q, Math.abs(dx) * 0.5 + 0.02, 0.02, Math.abs(dz) * 0.5 + 0.02, DARK); }

    // openings: quads just proud of the wall, textured from the facade atlas
    const tileUV = (tx, ty, tw = 1, th = 1) => [tx / ATLAS.cols, 1 - (ty + th) / ATLAS.rows, (tx + tw) / ATLAS.cols, 1 - ty / ATLAS.rows];
    const opening = (t0, y0, ww, hh, uv, tint, litv, kind, face = 0) => {
      // face 0 = front; 1 = end A side wall; 2 = end B side wall
      let a, b, c, d;
      if (face === 0) { a = P(t0, 0.035, y0); b = P(t0 + ww, 0.035, y0); c = P(t0 + ww, 0.035, y0 + hh); d = P(t0, 0.035, y0 + hh); }
      else if (face === 1) { a = P(-0.035, -t0 - ww, y0); b = P(-0.035, -t0, y0); c = P(-0.035, -t0, y0 + hh); d = P(-0.035, -t0 - ww, y0 + hh); }
      else { a = P(w + 0.035, -t0, y0); b = P(w + 0.035, -t0 - ww, y0); c = P(w + 0.035, -t0 - ww, y0 + hh); d = P(w + 0.035, -t0, y0 + hh); }
      pane.quad(a, b, c, d, tint, uv, [litv, kind]);
      return [(a[0] + b[0]) / 2, y0, (a[2] + b[2]) / 2];
    };
    const sill = (t0, y0, ww) => { const m = P(t0 + ww / 2, 0.06, y0 - 0.05); plain.box(m[0], m[1], m[2], Math.abs(dx) * (ww + 0.2) + Math.abs(nx) * 0.14, 0.09, Math.abs(dz) * (ww + 0.2) + Math.abs(nz) * 0.14, STONE); };
    const lintel = (t0, y0, ww) => { const m = P(t0 + ww / 2, 0.03, y0 + 0.11); plain.box(m[0], m[1], m[2], Math.abs(dx) * (ww + 0.24) + Math.abs(nx) * 0.07, 0.2, Math.abs(dz) * (ww + 0.24) + Math.abs(nz) * 0.07, STONE); };
    const win = (t0, y0, ww, hh, p, face = 0) => { const k = Math.floor(r() * 8), up = r() < 0.3, isTv = up && r() < 0.5, on = r() < p ? 0.55 + 0.45 * r() : 0; opening(t0, y0, ww, hh, up ? tileUV(4 + (isTv ? 1 : Math.floor(r() * 4)), 1) : tileUV(k, 0), [1, 1, 1], on, isTv ? 0.5 + r() * 0.5 : 0, face); if (face === 0) { sill(t0, y0, ww); lintel(t0, y0 + hh, ww); } };
    const floor2 = yF + 3.45, floor3 = yF + 6.05;
    if (o.shop) {
      // shop front: window and door in one tile, fascia board with lettering, sometimes an awning
      const k = shopN % 4, sw = w - 0.5; shopN++;
      const glow = 0.5 + 0.28 * r(); const c0 = opening(0.25, yF + 0.12, sw, 2.5, tileUV(k * 2, 2, 2, 2), [1, 1, 1], glow, 0);
      const fa = P(0.12, 0.09, yF + 2.72), fb = P(w - 0.12, 0.09, yF + 2.72), fc = P(w - 0.12, 0.09, yF + 3.38), fd = P(0.12, 0.09, yF + 3.38);
      const R = X.signs.rects[SHOP_NAMES[o.shop - 1]]; sign.quad(fa, fb, fc, fd, [1, 1, 1], [R[0], 1 - R[1] - R[3], R[0] + R[2], 1 - R[1]]);
      const fm = P(w / 2, 0.045, yF + 3.05); plain.box(fm[0], fm[1], fm[2], Math.abs(dx) * w + Math.abs(nx) * 0.09, 0.8, Math.abs(dz) * w + Math.abs(nz) * 0.09, DARK);
      if (o.awning) { const a = P(0.2, 0.1, yF + 2.7), b = P(w - 0.2, 0.1, yF + 2.7), c = P(w - 0.2, 1.25, yF + 2.25), d = P(0.2, 1.25, yF + 2.25), ac = PAINTS[(o.shop * 3) % PAINTS.length].map((q) => q * 0.8); const n = 6; for (let i = 0; i < n; i++) { const f0 = i / n, f1 = (i + 1) / n, L = (p, q, f) => [p[0] + (q[0] - p[0]) * f, p[1], p[2] + (q[2] - p[2]) * f]; plain.quad(L(a, b, f0), L(a, b, f1), L(d, c, f1), L(d, c, f0), i % 2 ? ac : [0.8, 0.78, 0.72]); plain.quad(L(a, b, f1), L(a, b, f0), L(d, c, f0), L(d, c, f1), i % 2 ? ac : [0.8, 0.78, 0.72]); } }
      const lm = P(w / 2, 0.3, yF + 1.4); shopLights.push({ x: lm[0], y: lm[1], z: lm[2], nx, nz, w: sw, tint: k, glow });
      if (o.cornerA) opening(0.5, yF + 0.12, 3.4, 2.5, tileUV(((k + 1) % 4) * 2, 2, 2, 2), [1, 1, 1], glow, 0, 1);
      if (o.cornerB) opening(0.5, yF + 0.12, 3.4, 2.5, tileUV(((k + 1) % 4) * 2, 2, 2, 2), [1, 1, 1], glow, 0, 2);
    } else {
      // front door (paired with the neighbour's), a ground-floor window, a step
      const doorT = o.mirror ? w - 1.35 : 0.4, winT = o.mirror ? 0.55 : 1.95, winW = Math.min(1.6, w - 2.9);
      const yd = baseY(x0 + dx * (doorT + 0.5), z0 + dz * (doorT + 0.5)) + KERB;
      opening(doorT, yd + 0.14, 0.98, 2.42, tileUV(Math.floor(r() * 4), 1), DOORS[Math.floor(r() * DOORS.length)], r() < 0.4 ? 1 : 0, 0);
      const st = P(doorT + 0.49, 0.16, yd + 0.07); plain.box(st[0], st[1], st[2], Math.abs(dx) * 1.2 + Math.abs(nx) * 0.34, 0.14, Math.abs(dz) * 1.2 + Math.abs(nz) * 0.34, STONE);
      lintel(doorT, yd + 2.56, 0.98);
      win(winT, yF + 0.95, winW, 1.5, 0.5);
      if (o.endA && o.gable) win(2.5, yF + 0.95, 1.3, 1.5, 0.4, 1);
      if (o.endB && o.gable) win(2.5, yF + 0.95, 1.3, 1.5, 0.4, 2);
    }
    // upper floors
    const n2 = w > 4.4 ? 2 : 1, ww = 1.05;
    for (let i = 0; i < n2; i++) { const t = n2 === 2 ? (i ? w - 0.75 - ww : 0.75) : (w - ww) / 2; win(t, floor2, ww, 1.4, 0.36); if (o.storeys === 3) win(t, floor3, ww, 1.25, 0.25); }
    if ((o.endA || o.endB) && o.gable) win(3.0, floor2, 1.05, 1.4, 0.3, o.endA ? 1 : 2);
    // one lit window on the back for anyone looking down from the hill
    if (r() < 0.45) { const a = P(w * 0.6, -DEPTH - 0.035, floor2), b = P(w * 0.6 - 1.0, -DEPTH - 0.035, floor2), c = P(w * 0.6 - 1.0, -DEPTH - 0.035, floor2 + 1.3), d = P(w * 0.6, -DEPTH - 0.035, floor2 + 1.3); pane.quad(a, b, c, d, [1, 1, 1], tileUV(Math.floor(r() * 8), 0), [1, 0]); }
  }

  // a terrace from A to B; o.shops marks which positions are shops (function of index and centre point)
  function terrace(ax, az, bx, bz, nx, nz, o = {}) {
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / (o.width || 4.75))), w = L / n, dx = (bx - ax) / L, dz = (bz - az) / L;
    let group = 0, paint = false, col = BRICKS[0], hv = 0, u0 = r() * 3;
    for (let i = 0; i < n; i++) {
      if (group <= 0) { group = 2 + Math.floor(r() * 4); paint = r() < (o.paintP ?? 0.3); const base = paint ? PAINTS[Math.floor(r() * PAINTS.length)] : BRICKS[Math.floor(r() * BRICKS.length)]; col = base; hv = (r() - 0.5) * 0.5; }
      group--;
      const x0 = ax + dx * w * i, z0 = az + dz * w * i, x1 = ax + dx * w * (i + 1), z1 = az + dz * w * (i + 1), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      const hill = cz < -64 && Math.abs(nx) > 0.5, sh = o.shop ? o.shop(i, n, cx, cz) : 0;
      const tint = paint ? col.map((q) => q * (0.92 + r() * 0.12)) : col.map((q) => q * (0.9 + r() * 0.2));
      house(x0, z0, x1, z1, nx, nz, { paint: paint || !!o.stone, col: o.stone ? [0.62, 0.6, 0.56] : tint, hv, storeys: o.storeys || (sh && r() < 0.45 ? 3 : (r() < 0.08 ? 3 : 2)), endA: i === 0 || hill, endB: i === n - 1 || hill, gable: (i === 0 && o.gableA) || (i === n - 1 && o.gableB),
        mirror: i % 2 === 1, u0, shop: sh, awning: sh && r() < 0.5, cornerA: sh && i === 0 && o.gableA, cornerB: sh && i === n - 1 && o.gableB, aerial: r() < 0.55 });
      u0 += w / 1.8;
    }
  }
  let shopSeq = 0; const nextShop = () => 1 + (shopSeq++ % SHOP_NAMES.length);
  // ---- inner blocks: houses on all four sides, shops on Fore Street, the quay front and the corners
  for (const b of blocks) {
    if (!b.inner) continue;
    const x0 = b.x0 + PW, x1 = b.x1 - PW, z0 = b.z0 + PW, z1 = b.z1 - PW;
    const onFore = (z) => Math.abs(z) < 8, onQuay = (z) => z > 50, onMarket = (x) => Math.abs(x) < 8;
    const shopFn = (edgeIsShopStreet) => (i, n, cx, cz) => (edgeIsShopStreet || i === 0 || i === n - 1) && b.id !== 'HILL' ? nextShop() : 0;
    terrace(x0, z0, x1, z0, 0, -1, { shop: shopFn(onFore(z0)), gableA: true, gableB: true });                      // north face
    terrace(x1, z1, x0, z1, 0, 1, { shop: shopFn(onFore(z1) || onQuay(z1)), gableA: true, gableB: true });          // south face
    terrace(x1, z0 + DEPTH, x1, z1 - DEPTH, 1, 0, { shop: (i, n, cx, cz) => (onMarket(x1) && i % 3 === 1 && b.id !== 'HILL' ? nextShop() : 0) });   // east face
    terrace(x0, z1 - DEPTH, x0, z0 + DEPTH, -1, 0, { shop: (i, n, cx, cz) => (onMarket(x0) && i % 3 === 1 && b.id !== 'HILL' ? nextShop() : 0) });  // west face
    // yards inside the block, seen from the hill
    const y = baseY(b.cx, b.z1) + 0.3; plain.quad([x0 + DEPTH, y + (hillY(z1 - DEPTH) - hillY(b.z1)), z1 - DEPTH], [x1 - DEPTH, y + (hillY(z1 - DEPTH) - hillY(b.z1)), z1 - DEPTH], [x1 - DEPTH, baseY(b.cx, z0 + DEPTH) + 0.3, z0 + DEPTH], [x0 + DEPTH, baseY(b.cx, z0 + DEPTH) + 0.3, z0 + DEPTH], [0.05, 0.055, 0.05]);
  }
  // ---- the outer rows that close the town in
  terrace(-69.3 - PW, 62, -69.3 - PW, -65.6, 1, 0, {});                                  // West Street, west side
  terrace(-69.3 - PW, -63.3 - PW, -3.3 - PW, -63.3 - PW, 0, 1, { gableB: true });         // Back Street, north side (west half)
  terrace(-3.3 - PW, -63.3 - PW - DEPTH, -3.3 - PW, -190, 1, 0, {});                      // Hill Road, west side
  terrace(69.3 + PW, -190, 69.3 + PW, 62, -1, 0, {});                                     // East Street and East Hill, east side
  terrace(69.3 + PW, -183.3 - PW, -3.3 - PW - DEPTH, -183.3 - PW, 0, 1, {});              // Top Road, north side
  // warehouses at each end of the quay, then the pier walls running out to sea
  terrace(-69.3 - PW, 79, -69.3 - PW, 62, 1, 0, { stone: true, storeys: 3, width: 8.5, paintP: 1 });
  terrace(69.3 + PW, 62, 69.3 + PW, 79, -1, 0, { stone: true, storeys: 3, width: 8.5, paintP: 1 });
  for (const s of [-1, 1]) { const x = s * (69.3 + PW); stone.quad([x, -2.6, s > 0 ? 79 : 121], [x, -2.6, s > 0 ? 121 : 79], [x, 3.4, s > 0 ? 121 : 79], [x, 3.4, s > 0 ? 79 : 121], [0.8, 0.8, 0.8], [0, 0, 42 / 3, 6 / 3]); stone.quad([x, 3.4, s > 0 ? 79 : 121], [x, 3.4, s > 0 ? 121 : 79], [x + s * 6, 3.4, s > 0 ? 121 : 79], [x + s * 6, 3.4, s > 0 ? 79 : 121], [0.6, 0.6, 0.6], [0, 0, 14, 2]); }

  // ---- quay: wall face down to the water, coping stones, bollards and chain
  const qy = (x) => baseY(x, QUAY_EDGE);
  for (let x = -69.3; x < 69.2; x += 6.3) { const xb = Math.min(69.3, x + 6.3);
    stone.quad([xb, -2.6, QUAY_EDGE + 0.4], [x, -2.6, QUAY_EDGE + 0.4], [x, qy(x) + 0.2, QUAY_EDGE + 0.4], [xb, qy(xb) + 0.2, QUAY_EDGE + 0.4], [0.75, 0.75, 0.75], [x / 3, 0, xb / 3, 1]);
    stone.box((x + xb) / 2, qy((x + xb) / 2) + 0.09, QUAY_EDGE + 0.06, xb - x, 0.22, 0.68, [1.05, 1.03, 0.98], 0, 0.4, '-y'); }
  for (const s of [-1, 1]) stone.quad([s * 69.3, -2.6, s > 0 ? 121 : QUAY_EDGE], [s * 69.3, -2.6, s > 0 ? QUAY_EDGE : 121], [s * 69.3, 0.14, s > 0 ? QUAY_EDGE : 121], [s * 69.3, 0.14, s > 0 ? 121 : QUAY_EDGE], [0.7, 0.7, 0.7], [0, 0, 15, 1]);
  const bollard = (x, z, y, sc, col) => { const prof = [[0.17, 0], [0.15, 0.12], [0.11, 0.42], [0.125, 0.54], [0.2, 0.6], [0.21, 0.68], [0.17, 0.76], [0.06, 0.8]]; for (let i = 0; i < prof.length - 1; i++) metal.cyl(x, y + prof[i][1] * sc, z, prof[i][0] * sc, y + prof[i + 1][1] * sc, prof[i + 1][0] * sc, 10, col, i === prof.length - 2); };
  bollards.forEach((b, i) => {
    const y = baseY(b.x, b.z); bollard(b.x, b.z, y, 1.05, [0.03, 0.03, 0.035]);
    if (i < bollards.length - 1) { const nb = bollards[i + 1]; for (let k = 0; k < 8; k++) { const t0 = k / 8, t1 = (k + 1) / 8, sag = (t) => 0.66 - 0.26 * (1 - Math.pow(2 * t - 1, 2)), xa = b.x + (nb.x - b.x) * t0, xb = b.x + (nb.x - b.x) * t1, ya = y + sag(t0), yb = y + sag(t1); metal.quad([xa, ya - 0.03, b.z + 0.02], [xb, yb - 0.03, b.z + 0.02], [xb, yb + 0.03, b.z + 0.02], [xa, ya + 0.03, b.z + 0.02], [0.04, 0.04, 0.045]); metal.quad([xb, yb - 0.03, b.z - 0.02], [xa, ya - 0.03, b.z - 0.02], [xa, ya + 0.03, b.z - 0.02], [xb, yb + 0.03, b.z - 0.02], [0.04, 0.04, 0.045]); } }
  });
  for (const b of cornerBollards) { const y = baseY(b.x, b.z) + KERB; metal.cyl(b.x, y, b.z, 0.085, y + 0.9, 0.075, 8, [0.03, 0.03, 0.035]); metal.cyl(b.x, y + 0.62, b.z, 0.09, y + 0.72, 0.09, 8, [0.75, 0.75, 0.72], false); }

  // ---- lamp columns with a low-pressure sodium lantern on an outreach arm
  for (const l of lamps) {
    const top = l.hy - l.y;
    metal.cyl(l.x, l.y, l.z, 0.1, l.y + top, 0.055, 6, [0.11, 0.13, 0.12]);
    metal.cyl(l.x, l.y, l.z, 0.14, l.y + 1.1, 0.12, 6, [0.1, 0.12, 0.11], false);
    const ax = l.hx - l.x, az = l.hz - l.z, al = Math.hypot(ax, az) || 1, mx = (l.x + l.hx) / 2, mz = (l.z + l.hz) / 2, yaw = Math.atan2(ax, az);
    metal.box(mx, l.hy + 0.05, mz, 0.06, 0.06, al, [0.11, 0.13, 0.12], yaw);
    metal.box(l.hx, l.hy + 0.0, l.hz, 0.24, 0.13, 0.85, [0.2, 0.2, 0.19], yaw);
    const c = Math.cos(yaw), s = Math.sin(yaw), Q = (u, v) => [l.hx + u * c + v * s, l.hy - 0.075, l.hz - u * s + v * c];
    lens.quad(Q(-0.1, 0.4), Q(0.1, 0.4), Q(0.1, -0.4), Q(-0.1, -0.4), [1, 1, 1]);
  }
  // ---- belisha beacons: banded poles (the flashing globes are separate)
  for (const b of beacons) for (let k = 0; k < 6; k++) metal.cyl(b.x, b.y + k * 0.38, b.z, 0.045, b.y + (k + 1) * 0.38, 0.045, 8, k % 2 ? [0.03, 0.03, 0.03] : [0.8, 0.8, 0.78], false);

  // ---- road signs on poles: give way, mini-roundabout, steep hill, 30
  const post = (x, z, yaw, rect, size = 0.75, h = 2.15) => {
    const y = baseY(x, z) + KERB; metal.cyl(x, y, z, 0.035, y + h + size / 2, 0.035, 6, [0.45, 0.45, 0.45], false);
    const c = Math.cos(yaw), s = Math.sin(yaw), R = X.signs.rects[rect], Q = (u, v) => [x + u * c + 0.045 * s, y + h + v, z - u * s + 0.045 * c];
    sign.quad(Q(-size / 2, -size / 2), Q(size / 2, -size / 2), Q(size / 2, size / 2), Q(-size / 2, size / 2), [1, 1, 1], [R[0], 1 - R[1] - R[3], R[0] + R[2], 1 - R[1]]);
    sign.quad(Q(size / 2, -size / 2).map((q, i) => q - [s * 0.09, 0, c * 0.09][i]), Q(-size / 2, -size / 2).map((q, i) => q - [s * 0.09, 0, c * 0.09][i]), Q(-size / 2, size / 2).map((q, i) => q - [s * 0.09, 0, c * 0.09][i]), Q(size / 2, size / 2).map((q, i) => q - [s * 0.09, 0, c * 0.09][i]), [0.25, 0.25, 0.25], [0.99, 0.99, 1, 1]);
  };
  for (const id in lanes) {
    const L = lanes[id]; if (!L.giveWay) continue; const B = NODES[L.to], lx = L.dz, lz = -L.dx;
    const px = B[0] - L.dx * (RW + 5.6) + lx * (RW + 0.55), pz = B[1] - L.dz * (RW + 5.6) + lz * (RW + 0.55), yaw = Math.atan2(-L.dx, -L.dz);
    post(px, pz, yaw, L.to === ROUNDABOUT_NODE ? 'mini' : 'giveway', 0.7);
  }
  post(-RW - 0.6, -52, Math.PI, 'hill', 0.8); post(RW + 0.6, -176, 0, 'hill', 0.8); post(66 - RW - 0.6, -52, Math.PI, 'hill', 0.8); post(66 + RW + 0.6, -176, 0, 'hill', 0.8);
  post(-RW - 0.6, 44, Math.PI, 'thirty', 0.6); post(-66 + RW + 0.6, -40, 0, 'thirty', 0.6);

  // ---- materials and meshes
  const mBrick = lit(new THREE.MeshStandardMaterial({ map: T.brick.map, normalMap: T.brick.normal, vertexColors: true, roughness: 0.92 }), { key: 'brick' });
  const mPlain = lit(new THREE.MeshStandardMaterial({ map: T.stucco.map, vertexColors: true, roughness: 0.85 }), { key: 'plain' });
  const mRoof = lit(new THREE.MeshStandardMaterial({ map: T.slate.map, normalMap: T.slate.normal, vertexColors: true, roughness: 0.5 }), { key: 'roof' });
  const mStone = lit(new THREE.MeshStandardMaterial({ map: T.stone.map, normalMap: T.stone.normal, vertexColors: true, roughness: 0.8 }), { key: 'stone' });
  const mMetal = lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.3 }), { key: 'metal' });
  const mSign = lit(new THREE.MeshStandardMaterial({ map: X.signs.tex, emissiveMap: X.signs.tex, emissive: new THREE.Color(1, 1, 1), emissiveIntensity: 0.2, roughness: 0.6 }), { key: 'sign' });
  const mLens = new THREE.MeshBasicMaterial({ color: 0xffa040, fog: false, side: THREE.DoubleSide });
  const mPane = new THREE.ShaderMaterial({
    uniforms: { uAtlas: { value: X.atlas }, uNight: U.uNight, uAmb: U.uAmb, uSkyRefl: U.uSkyRefl, uTime: U.uTime, fogColor: { value: new THREE.Color() }, fogDensity: { value: 0.004 } }, fog: true,
    vertexShader: `attribute vec2 aLit; varying vec2 vUv; varying vec3 vCol; varying vec2 vLit; varying vec3 vN; varying vec3 vV; varying float vFogDepth;
      void main(){ vUv = uv; vCol = color; vLit = aLit; vec4 mv = modelViewMatrix * vec4( position, 1.0 ); vN = normalMatrix * normal; vV = - mv.xyz; vFogDepth = - mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform sampler2D uAtlas; uniform float uNight, uTime, fogDensity; uniform vec3 uAmb, uSkyRefl, fogColor; varying vec2 vUv; varying vec3 vCol; varying vec2 vLit; varying vec3 vN; varying vec3 vV; varying float vFogDepth;
      #include <common>
      void main(){
        vec4 t = texture2D( uAtlas, vUv );
        float on = vLit.x * smoothstep( 0.12, 0.55, uNight );
        float fl = vLit.y > 0.01 ? 0.7 + 0.3 * sin( uTime * 6.3 + vLit.y * 50.0 ) * sin( uTime * 2.1 + vLit.y * 9.0 ) : 1.0;
        float fres = pow( 1.0 - abs( dot( normalize( vN ), normalize( vV ) ) ), 3.0 );
        vec3 dark = uSkyRefl * ( 0.22 + 0.7 * fres ) + t.rgb * 0.05 * ( 1.0 - uNight );
        vec3 glass = mix( dark, t.rgb * 1.25 * fl, on );
        vec3 frame = t.rgb * vCol * ( uAmb * 1.7 + vec3( 0.05, 0.03, 0.012 ) * uNight );
        gl_FragColor = vec4( mix( frame, glass, t.a ), 1.0 );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float ff = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth ); gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, ff );
      }`, vertexColors: true,
  });
  const add = (g, m, cast = true, extra) => { const mesh = new THREE.Mesh(extra ? g.build('aLit', 2) : g.build(), m); mesh.castShadow = cast; mesh.receiveShadow = true; scene.add(mesh); return mesh; };
  add(brick, mBrick); add(plain, mPlain); add(roof, mRoof); add(stone, mStone); add(metal, mMetal); add(sign, mSign, false); add(pane, mPane, false, true); const lensMesh = add(lens, mLens, false);

  // ---- harbour water
  const mWater = lit(new THREE.MeshStandardMaterial({ color: 0x0c1418, roughness: 0.08, metalness: 0 }), { key: 'water', uniforms: ['uNoise', 'uTime', 'uRain'], fpars: 'uniform sampler2D uNoise; uniform float uTime, uRain;\n',
    surface: `{ vec2 wp_ = vWPos.xz; vec2 a_ = texture2D( uNoise, wp_ * 0.045 + vec2( uTime * 0.012, uTime * 0.007 ) ).rg - 0.5; vec2 b_ = texture2D( uNoise, wp_ * 0.13 - vec2( uTime * 0.02, uTime * 0.011 ) ).gb - 0.5; vec2 c_ = texture2D( uNoise, wp_ * 0.6 + vec2( uTime * 0.05, 0.0 ) ).rb - 0.5;
      vec3 nw_ = normalize( vec3( a_.x * 0.5 + b_.x * 0.35 + c_.x * 0.16 * ( 0.4 + uRain ), 1.0, a_.y * 0.5 + b_.y * 0.35 + c_.y * 0.16 * ( 0.4 + uRain ) ) ); normal = normalize( ( viewMatrix * vec4( nw_, 0.0 ) ).xyz ); }` });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(900, 500, 1, 1).rotateX(-Math.PI / 2), mWater); water.position.set(0, -2.35, QUAY_EDGE + 250); scene.add(water);

  // ---- boats moored along the wall, a far breakwater with a light, and the hill behind the town
  const boats = [];
  { const hullG = new Geo(), HC = [[0.5, 0.12, 0.1], [0.1, 0.2, 0.36], [0.75, 0.75, 0.7], [0.08, 0.3, 0.22]];
    const boatGeo = (L, Wd, col) => { const g = new Geo(), n = 9; const sec = (i) => { const t = i / n, z = (t - 0.5) * L, wv = Wd / 2 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.25 + 0.12) * 0.5 + 0.0) , 0.7) * (t > 0.86 ? (1 - t) / 0.14 : 1), sheer = 0.25 * Math.pow(Math.abs(t - 0.45) * 2, 2); return { z, w: Math.max(0.03, wv), top: 0.75 + sheer, keel: -0.35 + 0.3 * Math.pow(t, 3) }; };
      for (let i = 0; i < n; i++) { const a = sec(i), b = sec(i + 1); for (const s of [-1, 1]) { const A = [s * a.w, a.top, a.z], B = [s * b.w, b.top, b.z], C = [s * b.w * 0.45, b.keel, b.z], D = [s * a.w * 0.45, a.keel, a.z]; if (s > 0) g.quad(D, C, B, A, col); else g.quad(C, D, A, B, col); const E = [0, b.keel - 0.1, b.z], F = [0, a.keel - 0.1, a.z]; if (s > 0) g.quad(F, E, C, D, [col[0] * 0.5, col[1] * 0.5, col[2] * 0.5]); else g.quad(E, F, D, C, [col[0] * 0.5, col[1] * 0.5, col[2] * 0.5]); }
        g.quad([-a.w * 0.92, a.top - 0.12, a.z], [a.w * 0.92, a.top - 0.12, a.z], [b.w * 0.92, b.top - 0.12, b.z], [-b.w * 0.92, b.top - 0.12, b.z], [0.35, 0.3, 0.24]); }
      g.box(0, 1.35, -L * 0.2, Wd * 0.5, 1.2, L * 0.22, [0.8, 0.78, 0.7]); g.box(0, 2.0, -L * 0.2, Wd * 0.58, 0.08, L * 0.26, [0.3, 0.12, 0.1]); g.cyl(0, 0.7, L * 0.12, 0.05, 4.2, 0.03, 5, [0.3, 0.24, 0.18]);
      return g.build(); };
    const mBoat = lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }), { key: 'boat' });
    [[-48, 0], [-21, 1], [6, 2], [38, 3], [58, 1]].forEach(([x, k], i) => { const m = new THREE.Mesh(boatGeo(6.5 + (i % 3) * 1.2, 2.5, HC[k]), mBoat); m.position.set(x, -2.3, QUAY_EDGE + 2.3 + (i % 2) * 0.5); m.rotation.y = Math.PI / 2 + (i % 2 ? 0.06 : -0.05); m.castShadow = true; scene.add(m); boats.push({ m, ph: i * 1.7, x, i }); });
  }
  // breakwater and distant shore as dark silhouettes
  { const g = new Geo(); g.box(-60, -0.9, 210, 190, 3.2, 5, [0.05, 0.05, 0.055]); g.cyl(30, 0.7, 210, 1.1, 7.5, 0.7, 8, [0.3, 0.3, 0.28]);
    // the hillside behind the town: a dark wall of ground with no detail, mostly lost in the murk
    for (let i = 0; i < 12; i++) { const a0 = Math.PI * (1.0 + i / 12), a1 = Math.PI * (1.0 + (i + 1) / 12), R = 330; const h = (k) => 22 + 26 * Math.abs(Math.sin(k * 1.7 + 0.4)) + 10 * Math.sin(k * 0.6); g.quad([Math.cos(a1) * R, 0, -190 + Math.sin(a1) * R * 0.5], [Math.cos(a0) * R, 0, -190 + Math.sin(a0) * R * 0.5], [Math.cos(a0) * R, h(i), -190 + Math.sin(a0) * R * 0.5], [Math.cos(a1) * R, h(i + 1), -190 + Math.sin(a1) * R * 0.5], [0.02, 0.025, 0.02]); }
    const m = new THREE.Mesh(g.build(), lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }), { key: 'far' })); scene.add(m); }

  return { shopLights, lensMesh, mLens, mSign, boats, water };
}
