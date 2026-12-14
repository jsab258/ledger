// Procedural textures: everything is generated in code, there are no image files.
import * as THREE from 'three';
import { rng, fbm, vnoise, clamp01, smoothstep } from '../util.js';

function finish(t, srgb, repeat = true, aniso = 8) {
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = aniso; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}
// Build an albedo texture and a matching normal map from a height function and a colour function.
// h(u,v) returns height in arbitrary units (tiled over 0..1); col(u,v,h) returns [r,g,b] 0..255.
function surface(size, h, col, strength) {
  const H = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) H[y * size + x] = h(x / size, y / size);
  const a = new Uint8Array(size * size * 4), n = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x, xl = H[y * size + ((x + size - 1) % size)], xr = H[y * size + ((x + 1) % size)], yu = H[((y + size - 1) % size) * size + x], yd = H[((y + 1) % size) * size + x];
    let nx = (xl - xr) * strength, ny = (yu - yd) * strength, nz = 1; const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
    n[i * 4] = (nx * 0.5 + 0.5) * 255; n[i * 4 + 1] = (ny * 0.5 + 0.5) * 255; n[i * 4 + 2] = (nz * 0.5 + 0.5) * 255; n[i * 4 + 3] = 255;
    const c = col(x / size, y / size, H[i]); a[i * 4] = c[0]; a[i * 4 + 1] = c[1]; a[i * 4 + 2] = c[2]; a[i * 4 + 3] = 255;
  }
  return { map: finish(new THREE.DataTexture(a, size, size, THREE.RGBAFormat), true), normal: finish(new THREE.DataTexture(n, size, size, THREE.RGBAFormat), false) };
}
const tile = (f, u, v, s) => { // tileable noise by blending four shifted copies
  const a = f(u * s, v * s), b = f((u - 1) * s, v * s), c = f(u * s, (v - 1) * s), d = f((u - 1) * s, (v - 1) * s);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
};

export function makeTextures() {
  const T = {}, r = rng(99);
  // --- tarmac: coarse aggregate, 3 m tile
  T.tarmac = surface(256, (u, v) => tile((x, y) => fbm(x, y, 3), u, v, 40) * 0.6 + tile(vnoise, u, v, 110) * 0.4,
    (u, v, h) => { const g = 44 + h * 58 + tile(vnoise, u, v, 6) * 16; return [g, g, g * 1.04]; }, 2.2);
  // --- granite setts on the quay: 8 x 8 stones per tile (1.12 m x 1.6 m), rows staggered like the physics
  T.cobble = surface(256, (u, v) => {
    const row = Math.floor(v * 8), fx = (u * 8 + (row & 1) * 0.5) % 1, fy = (v * 8) % 1;
    const ex = Math.min(fx, 1 - fx), ey = Math.min(fy, 1 - fy), e = Math.min(ex * 1.4, ey * 2.0);
    return smoothstep(0.0, 0.22, e) * (0.75 + 0.25 * tile(vnoise, u, v, 30));
  }, (u, v, h) => {
    const row = Math.floor(v * 8), cx = Math.floor(u * 8 + (row & 1) * 0.5) % 8, t = ((cx * 7 + row * 13) % 11) / 11;
    const g = 30 + h * (70 + t * 34); return [g * 1.02, g, g * 0.95];
  }, 3.2);
  // --- paving slabs: 0.9 x 0.6 m, half-bond, tile 1.8 m x 1.2 m
  T.paving = surface(256, (u, v) => {
    const row = Math.floor(v * 2), fx = (u * 2 + (row & 1) * 0.5) % 1, fy = (v * 2) % 1;
    const e = Math.min(Math.min(fx, 1 - fx) * 0.9, Math.min(fy, 1 - fy) * 0.6);
    return smoothstep(0.0, 0.012, e) * (0.9 + 0.1 * tile(vnoise, u, v, 50));
  }, (u, v, h) => {
    const row = Math.floor(v * 2), cx = Math.floor(u * 2 + (row & 1) * 0.5) % 2, t = ((cx * 5 + row * 3) % 4) / 4;
    const g = (h < 0.5 ? 46 : 108 + t * 16) + tile(vnoise, u, v, 70) * 18; return [g * 1.03, g, g * 0.94];
  }, 2.6);
  // --- brick: stretcher bond, 8 bricks x 16 courses per tile (1.8 m x 1.2 m). Greyscale-ish, tinted per house.
  T.brick = surface(256, (u, v) => {
    const row = Math.floor(v * 16), fx = (u * 8 + (row & 1) * 0.5) % 1, fy = (v * 16) % 1;
    return smoothstep(0, 0.06, Math.min(Math.min(fx, 1 - fx) * 0.5, Math.min(fy, 1 - fy) * 0.33) * 3);
  }, (u, v, h) => {
    const row = Math.floor(v * 16), cx = Math.floor(u * 8 + (row & 1) * 0.5) % 8, t = ((cx * 37 + row * 91) % 17) / 17;
    const n = tile(vnoise, u, v, 90);
    if (h < 0.55) { const m = 150 + n * 30; return [m, m * 0.97, m * 0.9]; }
    const g = 150 + t * 70 + n * 26; return [g, g * 0.93, g * 0.88];
  }, 2.0);
  // --- slate roof: 6 slates x 10 courses, overlapped
  T.slate = surface(256, (u, v) => {
    const row = Math.floor(v * 10), fx = (u * 6 + (row & 1) * 0.5) % 1, fy = (v * 10) % 1;
    return fy * 0.8 + smoothstep(0, 0.04, Math.min(fx, 1 - fx)) * 0.2;
  }, (u, v, h) => {
    const row = Math.floor(v * 10), cx = Math.floor(u * 6 + (row & 1) * 0.5) % 6, t = ((cx * 11 + row * 7) % 9) / 9;
    const g = 62 + t * 30 + h * 22; return [g * 0.94, g * 0.98, g * 1.06];
  }, 1.6);
  // --- render / stucco / stone
  T.stucco = surface(128, (u, v) => tile(vnoise, u, v, 40), (u, v, h) => { const g = 205 + h * 40; return [g, g, g]; }, 1.2);
  T.stone = surface(256, (u, v) => {
    const row = Math.floor(v * 6), fx = (u * 4 + (row & 1) * 0.5) % 1, fy = (v * 6) % 1;
    return smoothstep(0, 0.05, Math.min(Math.min(fx, 1 - fx) * 0.6, Math.min(fy, 1 - fy) * 0.4) * 3) * (0.8 + 0.2 * tile(vnoise, u, v, 25));
  }, (u, v, h) => { const row = Math.floor(v * 6), cx = Math.floor(u * 4 + (row & 1) * 0.5) % 4, t = ((cx * 3 + row * 5) % 7) / 7; const g = 70 + h * (62 + t * 30); return [g * 1.02, g, g * 0.93]; }, 2.4);
  // --- smooth noise for shaders (four independent channels)
  { const s = 128, d = new Uint8Array(s * s * 4);
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const u = x / s, v = y / s, i = (y * s + x) * 4; d[i] = tile((a, b) => fbm(a, b, 4), u, v, 8) * 255; d[i + 1] = tile((a, b) => fbm(a + 9.1, b + 3.3, 3), u, v, 16) * 255; d[i + 2] = tile((a, b) => vnoise(a + 5.5, b + 1.2), u, v, 32) * 255; d[i + 3] = r() * 255; }
    T.noise = finish(new THREE.DataTexture(d, s, s, THREE.RGBAFormat), false, true, 1); }
  return T;
}

// Canvas helpers ---------------------------------------------------------------------------
export function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
export function canvasTex(c, srgb = true, repeat = false) { const t = new THREE.CanvasTexture(c); return finish(t, srgb, repeat, 8); }

// Facade atlas: windows, doors and shop fronts. RGB = frame colour (where A = 0) or the lit interior (where A = 1).
// Tiles are 128 px in a 8 x 4 grid.
export const ATLAS = { cols: 8, rows: 4 };
export function makeFacadeAtlas() {
  const S = 128, [c, g] = canvas(S * 8, S * 4), r = rng(5);
  const id = g.createImageData(S * 8, S * 4), D = id.data;
  const tileFn = (tx, ty, fn) => { for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const o = fn(x / S, y / S); const i = ((ty * S + y) * S * 8 + tx * S + x) * 4; D[i] = o[0]; D[i + 1] = o[1]; D[i + 2] = o[2]; D[i + 3] = o[3]; } };
  const frame = [232, 228, 216, 0], dark = [40, 38, 36, 0];
  // row 0: sash windows with different curtains / blinds (v = 0 is the top of the tile)
  for (let k = 0; k < 8; k++) {
    const cur = [[150, 60, 50], [70, 90, 120], [200, 180, 140], [90, 120, 90], [160, 150, 170], [210, 200, 190], [120, 80, 60], [60, 70, 90]][k], style = k % 4;
    tileFn(k, 0, (u, v) => {
      const b = 0.07; if (u < b || u > 1 - b || v < b * 0.8 || v > 1 - b * 0.8) return frame;
      if (Math.abs(v - 0.5) < 0.022 || (k % 2 === 0 && Math.abs(u - 0.5) < 0.016)) return frame;       // meeting rail, glazing bar
      let col = [255, 214, 150];                                                                         // room light
      const sh = 0.75 + 0.25 * Math.sin(u * 3.1) * (1 - v * 0.4); col = col.map((q) => q * sh);
      if (style === 0 && (u < 0.26 || u > 0.74)) col = cur.map((q, i) => q * 0.9 + col[i] * 0.25);       // drawn-back curtains
      if (style === 1) col = cur.map((q, i) => q * 0.75 + col[i] * 0.35 + 10 * Math.sin(u * 60));        // closed curtains glowing through
      if (style === 2 && v < 0.45) col = [235, 225, 200].map((q) => q * (0.9 + 0.1 * Math.sin(v * 160))); // blind half down
      if (style === 3 && v > 0.55) col = col.map((q) => q * 0.82);                                        // net curtain
      return [col[0], col[1], col[2], 255];
    });
  }
  // row 1: doors (greyscale panels, tinted per house) with a fanlight; tiles 0..3. Tiles 4..7: small upper windows.
  for (let k = 0; k < 4; k++) tileFn(k, 1, (u, v) => {
    if (v < 0.17) { const b = 0.06; if (u < b || u > 1 - b || v < 0.03 || v > 0.15) return frame; if (k % 2 && Math.abs(u - 0.5) < 0.02) return frame; return [255, 225, 170, 255]; }
    const b = 0.07; if (u < b || u > 1 - b) return frame;
    let s = 200; const px = Math.abs(((u - b) / (1 - 2 * b)) * 2 % 1 - 0.5), py = (v - 0.17) / 0.83;
    const inPanel = px < 0.36 && ((py > 0.06 && py < 0.44) || (py > 0.52 && py < 0.94));
    if (inPanel) s = 165 + (px > 0.33 || py < 0.08 || (py > 0.42 && py < 0.44) ? 40 : 0);
    if (k >= 2 && py > 0.06 && py < 0.3 && px < 0.3) return [250, 220, 165, 255];                          // glazed top panels
    if (Math.abs(u - 0.5) < 0.09 && Math.abs(py - 0.5) < 0.022) return [190, 160, 70, 0];                  // brass letterbox
    if (Math.hypot(u - 0.86, py - 0.52) < 0.03) return [190, 160, 70, 0];
    return [s, s, s, 0];
  });
  for (let k = 4; k < 8; k++) tileFn(k, 1, (u, v) => {
    const b = 0.08; if (u < b || u > 1 - b || v < b || v > 1 - b) return frame; if (Math.abs(u - 0.5) < 0.02 || Math.abs(v - 0.5) < 0.02) return frame;
    const t = k === 5 ? [150, 190, 255] : [255, 210, 150], f = k === 5 ? 0.7 + 0.3 * Math.sin(u * 9 + v * 5) : 0.8 + 0.2 * Math.cos(v * 4);
    return [t[0] * f, t[1] * f, t[2] * f, 255];
  });
  // row 2-3: shop fronts, each tile is 2 x 2 cells (256 px): a big window with stock in it, a door and a stall riser
  const shops = [[230, 215, 170], [200, 225, 235], [250, 225, 180], [215, 235, 205]];
  for (let k = 0; k < 4; k++) {
    const tint = shops[k], rr = rng(40 + k), items = []; for (let i = 0; i < 26; i++) items.push([rr(), rr(), 0.03 + rr() * 0.06, 0.05 + rr() * 0.12, rr()]);
    for (let y = 0; y < S * 2; y++) for (let x = 0; x < S * 2; x++) {
      const u = x / (S * 2), v = y / (S * 2), i = ((2 * S + y) * S * 8 + k * 2 * S + x) * 4; let o;
      const door = u > 0.74 && u < 0.95;
      if (v > 0.86 && !door) o = [58, 54, 50, 0];                               // stall riser
      else if (u < 0.035 || u > 0.965 || v < 0.03 || (Math.abs(u - 0.72) < 0.018)) o = dark;
      else if (door && (u < 0.765 || u > 0.925 || v > 0.93)) o = dark;
      else {
        let cc = [tint[0], tint[1], tint[2]]; const sh = 0.55 + 0.45 * (1 - v);                               // brighter toward the strip light at the top
        cc = cc.map((q) => q * sh);
        if (!door) { for (const it of items) { const sx = 0.05 + it[0] * 0.62, sy = 0.35 + Math.floor(it[1] * 3) * 0.17; if (Math.abs(u - sx) < it[2] && v > sy - it[3] && v < sy) { const d = 0.35 + it[4] * 0.5; cc = cc.map((q, j) => q * d * (j === Math.floor(it[4] * 3) ? 1.15 : 0.9)); } }
          if (Math.abs(((v - 0.35) / 0.17) % 1) < 0.05 && v > 0.3 && v < 0.86) cc = cc.map((q) => q * 0.55); }      // shelves
        else if (v > 0.5 && v < 0.53) cc = [40, 40, 40];
        o = [cc[0], cc[1], cc[2], 255];
      }
      D[i] = o[0]; D[i + 1] = o[1]; D[i + 2] = o[2]; D[i + 3] = o[3];
    }
  }
  g.putImageData(id, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.premultiplyAlpha = false; t.needsUpdate = true;
  return t;
}

// Shop fascia lettering and road signs. Returns the texture and the uv rectangle of each label.
export const SHOP_NAMES = ['NEWSAGENT', 'BAKERY', 'CHEMIST', 'FISH & CHIPS', 'HARDWARE', 'LAUNDERETTE', 'GREENGROCER', 'BUTCHER', 'CAFE', 'BOOKS', 'FLORIST', 'BARBER', 'CHANDLERY', 'TAILOR', 'TV & RADIO', 'MINICABS'];
export function makeSignAtlas() {
  const [c, g] = canvas(1024, 1024), rects = {};
  const bgs = ['#1d3a2c', '#5a1a16', '#1c2f52', '#2b2b2b', '#6a4a12', '#234a55', '#3f1f45', '#4a3a26'];
  g.textBaseline = 'middle'; g.textAlign = 'center';
  SHOP_NAMES.forEach((n, i) => {
    const x = (i % 2) * 512, y = Math.floor(i / 2) * 80;
    g.fillStyle = bgs[i % bgs.length]; g.fillRect(x, y, 512, 80);
    g.strokeStyle = 'rgba(255,240,200,0.55)'; g.lineWidth = 3; g.strokeRect(x + 7, y + 7, 498, 66);
    g.fillStyle = i % 3 === 0 ? '#f0e2b0' : '#f4f1e8'; g.font = (i % 2 ? 'bold 46px Georgia, serif' : 'bold 44px "Arial Narrow", Arial, sans-serif');
    g.fillText(n.split('').join(n.length > 9 ? '' : ' '), x + 256, y + 42, 470);
    rects[n] = [x / 1024, y / 1024, 512 / 1024, 80 / 1024];
  });
  // road signs, each 128 px, on the bottom rows
  const sx = (i) => (i % 8) * 128, sy = (i) => 768 + Math.floor(i / 8) * 128;
  const tri = (i, draw, inv) => { const x = sx(i), y = sy(i); g.fillStyle = '#fff'; g.strokeStyle = '#c8102e'; g.lineWidth = 13; g.lineJoin = 'round'; g.beginPath(); if (inv) { g.moveTo(x + 10, y + 14); g.lineTo(x + 118, y + 14); g.lineTo(x + 64, y + 116); } else { g.moveTo(x + 64, y + 10); g.lineTo(x + 118, y + 112); g.lineTo(x + 10, y + 112); } g.closePath(); g.fill(); g.stroke(); draw && draw(x, y); };
  tri(0, (x, y) => { g.fillStyle = '#111'; g.font = 'bold 19px Arial'; g.fillText('GIVE', x + 64, y + 40); g.fillText('WAY', x + 64, y + 61); }, true);
  rects.giveway = [sx(0) / 1024, sy(0) / 1024, 0.125, 0.125];
  tri(1, (x, y) => { g.fillStyle = '#111'; g.beginPath(); g.moveTo(x + 34, y + 98); g.lineTo(x + 94, y + 98); g.lineTo(x + 94, y + 66); g.closePath(); g.fill(); g.font = 'bold 22px Arial'; g.fillText('20%', x + 58, y + 74); });
  rects.hill = [sx(1) / 1024, sy(1) / 1024, 0.125, 0.125];
  { const x = sx(2), y = sy(2); g.fillStyle = '#1456a8'; g.beginPath(); g.arc(x + 64, y + 64, 58, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 9; for (let k = 0; k < 3; k++) { const a = k * 2.094 - 0.4; g.beginPath(); g.arc(x + 64, y + 64, 30, a, a + 1.35); g.stroke(); const ex = x + 64 + Math.cos(a + 1.35) * 30, ey = y + 64 + Math.sin(a + 1.35) * 30; g.fillStyle = '#fff'; g.beginPath(); g.arc(ex, ey, 9, 0, 7); g.fill(); } rects.mini = [x / 1024, y / 1024, 0.125, 0.125]; }
  { const x = sx(3), y = sy(3); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 64, y + 64, 58, 0, 7); g.fill(); g.strokeStyle = '#c8102e'; g.lineWidth = 13; g.beginPath(); g.arc(x + 64, y + 64, 50, 0, 7); g.stroke(); g.fillStyle = '#111'; g.font = 'bold 52px Arial'; g.fillText('30', x + 64, y + 68); rects.thirty = [x / 1024, y / 1024, 0.125, 0.125]; }
  // number plates: front white, rear yellow, a few registrations (prefix letter for 1989 to 1991)
  const regs = ['H482 QRN', 'G217 TBL', 'F905 KWD', 'H731 AVM', 'E468 LJF', 'G852 PYC', 'D139 NTW', 'H604 RFX'];
  for (let i = 0; i < 8; i++) for (const rear of [0, 1]) {
    const w = 128, px = 512 + (i % 2) * 256 + (rear ? 128 : 0), py = 768 + Math.floor(i / 2) * 64;
    g.fillStyle = rear ? '#f2c40e' : '#f2f2ee'; g.fillRect(px, py, w, 32); g.fillStyle = '#111'; g.font = 'bold 22px Arial'; g.fillText(regs[i], px + 64, py + 17, 116);
    rects['plate' + i + (rear ? 'r' : 'f')] = [px / 1024, py / 1024, w / 1024, 32 / 1024];
  }
  const t = canvasTex(c, true, false);
  return { tex: t, rects };
}

// Dipped-beam pattern for the headlamps: two lobes with a flat cut-off, kicked up toward the kerb side (left, in Britain).
export function makeBeamCookie() {
  const [c, g] = canvas(256, 256), id = g.createImageData(256, 256), D = id.data;
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
    const u = x / 255 * 2 - 1, v = 1 - y / 255 * 2;            // u: + is screen right when looking along the beam, v: + up
    const cut = -0.02 + (u < -0.05 ? Math.min(0.16, (-u - 0.05) * 0.35) : 0);   // kick-up on the left
    const below = smoothstep(cut + 0.03, cut - 0.05, v);
    const lobe = Math.exp(-(Math.pow((u + 0.2) / 0.5, 2) + Math.pow((v + 0.12) / 0.2, 2))) + Math.exp(-(Math.pow((u - 0.2) / 0.5, 2) + Math.pow((v + 0.12) / 0.2, 2)));
    const spread = Math.exp(-(u * u / 0.9 + Math.pow((v + 0.35) / 0.45, 2))) * 0.45;
    const edge = smoothstep(1.0, 0.8, Math.hypot(u, v));
    const s = clamp01((lobe * 0.9 + spread) * below + 0.035 * smoothstep(0.5, -0.3, v)) * edge;
    const i = (y * 256 + x) * 4; D[i] = D[i + 1] = D[i + 2] = Math.pow(s, 0.8) * 255; D[i + 3] = 255;
  }
  g.putImageData(id, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
}
