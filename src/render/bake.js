// Builds: LOOK-1 (the whole look in one pass; 5.12.5 the baker's tiles and Labels; 5.3.1). The map town's baked
// textures and its one label sheet, as F01 makes them (production/lane/blueprint/look/F01-fable-quay-street/src/
// 40-textures.js: bake, bakeTextures, Sheet, distress, drawBoard), set on the game's own data: the bricks' and the
// flags' tones are the rows of data/look.json (look.colour.*, the Hook sheet's), and every letter is drawn in a listed
// period face (faces.js). Every tile is drawn in code at load, colour and height together, and the height is turned
// into a normal map. UVs are in metres, so a tile's repeat is its size in metres. Nothing is downloaded.
// Presentation only: no clock, and chance only from the seeds written here.
import { THREE } from './core.js';
import { worldFont } from './faces.js';
import { lookNum } from './look.js';
import { rng, strSeed, lerp, sstep } from './dressbuilder.js';

const h3 = (x, y, z) => {
  let n = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 1274126177);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};
// value noise that wraps every `per` cells (pery up and down), so a tile meets itself
function tnoise(x, y, per, seed = 0, pery = per) {
  const xi = Math.floor(x), yi = Math.floor(y);
  let fx = x - xi, fy = y - yi;
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);
  const x0 = ((xi % per) + per) % per, x1 = (x0 + 1) % per, y0 = ((yi % pery) + pery) % pery, y1 = (y0 + 1) % pery;
  const a = h3(x0, y0, seed), b = h3(x1, y0, seed), c = h3(x0, y1, seed), d = h3(x1, y1, seed);
  return a + (b - a) * fx + (c + (d - c) * fx - a - (b - a) * fx) * fy;
}
function tfbm(u, v, per, seed, oct = 4) {
  let s = 0, a = 0.5, f = per, t = 0;
  for (let i = 0; i < oct; i++) {
    s += a * tnoise(u * f, v * f, f, seed + i * 13);
    t += a;
    a *= 0.5;
    f *= 2;
  }
  return s / t;
}
// bake(W, H, fn): fn(u, v, out) fills out = [r, g, b (sRGB 0..1), height 0..1]; gives the colour and normal textures
function bake(W, H, fn, o = {}) {
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const cx = cv.getContext('2d'), im = cx.createImageData(W, H), d = im.data;
  const ht = new Float32Array(W * H), out = [0, 0, 0, 0];
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      fn((i + 0.5) / W, (j + 0.5) / H, out);
      const k = ((H - 1 - j) * W + i) * 4;
      d[k] = out[0] * 255;
      d[k + 1] = out[1] * 255;
      d[k + 2] = out[2] * 255;
      d[k + 3] = 255;
      ht[j * W + i] = out[3];
    }
  cx.putImageData(im, 0, 0);
  const map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace;
  const nc = document.createElement('canvas');
  nc.width = W;
  nc.height = H;
  const nx = nc.getContext('2d'), nim = nx.createImageData(W, H), nd = nim.data, s = ((o.strength || 2) * W) / 512;
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      const l = ht[j * W + ((i + W - 1) % W)], r = ht[j * W + ((i + 1) % W)], dn = ht[((j + H - 1) % H) * W + i], up = ht[((j + 1) % H) * W + i];
      let x = (l - r) * s, y = (dn - up) * s, z = 1;
      const n = Math.hypot(x, y, z);
      x /= n;
      y /= n;
      z /= n;
      const k = ((H - 1 - j) * W + i) * 4;
      nd[k] = (x * 0.5 + 0.5) * 255;
      nd[k + 1] = (y * 0.5 + 0.5) * 255;
      nd[k + 2] = (z * 0.5 + 0.5) * 255;
      nd[k + 3] = 255;
    }
  nx.putImageData(nim, 0, 0);
  const nrm = new THREE.CanvasTexture(nc);
  for (const t of [map, nrm]) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8;
    t.repeat.set(1 / (o.tile ? o.tile[0] : 1), 1 / (o.tile ? o.tile[1] : 1));
  }
  return { map, nrm, tile: o.tile || [1, 1] };
}
const tonesOf = (name) => {
  const out = [];
  for (let i = 1; i < 12; i++) {
    try {
      out.push(lookNum('look.colour.' + name + '_' + i));
    } catch (e) {
      break;
    }
  }
  return out;
};

export const TEX = {};
export function bakeTextures() {
  if (TEX.done) return TEX;
  const S = lookNum('look.bake_px');
  const BK = lookNum('look.brick_bake'); // tone spread, a burnt brick's share of its tone, dark stretcher share, blotch, speck, burnt header share, how far a brick's tone stands from the mean of its kind
  const mortar = lookNum('look.colour.mortar_bed_rgb'), red = tonesOf('brick_red'), soot = tonesOf('brick_soot'), buff = tonesOf('brick_buff');
  const dk = lookNum('look.brick_dark_share');
  const BRICKS = {
    red: { t: red, m: mortar, burn: BK[1] },
    brown: { t: soot.map((c) => c.map((v) => v * dk[0])), m: mortar.map((v) => v * 0.92), burn: BK[1] + 0.06 },
    buff: { t: buff, m: mortar, burn: BK[1] + 0.1 },
    dark: { t: soot.map((c) => [c[0] * dk[1], c[1] * dk[1] * 1.04, c[2] * dk[1] * 1.1]), m: mortar.map((v) => v * 0.8), burn: BK[1] + 0.12 },
  };
  // brick in English garden wall bond (three stretcher courses, then a header course), 28 courses of 85.7 mm a tile
  for (const kind of Object.keys(BRICKS)) {
    const B = BRICKS[kind], sd = strSeed(kind) % 997, nt = B.t.length;
    const mean = [0, 1, 2].map((q) => B.t.reduce((a, c) => a + c[q], 0) / nt);
    B.t = B.t.map((c) => c.map((v, q) => mean[q] + (v - mean[q]) * BK[6]));
    TEX['brick_' + kind] = bake(S, S, (u, v, o) => {
      const cr = v * 28, ci = Math.floor(cr), yf = cr - ci, head = ci % 4 === 3;
      const n = head ? 20 : 10, s = u * n + (head ? 0.25 : (ci % 2) * 0.5 + (ci % 4 === 1 ? 0.25 : 0)), bi = Math.floor(s), xf = s - bi;
      const rag = (tnoise(u * 180, v * 180, 180, sd) - 0.5) * 0.02;
      const jx = (head ? 0.084 : 0.042) / 2, jy = 0.117 / 2, ex = Math.min(xf, 1 - xf) - jx + rag * (head ? 2 : 1), ey = Math.min(yf, 1 - yf) - jy + rag * 2.2;
      const e = Math.min(ex * (head ? 119 : 238), ey * 85.7); // millimetres inside the brick's edge
      const bw = ((bi % n) + n) % n, hb = h3(bw, ci, sd), hb2 = h3(bw, ci, sd + 5), hb3 = h3(bw, ci, sd + 9);
      const c = B.t[Math.floor(hb * nt) % nt];
      let k = 1 - BK[0] / 2 + BK[0] * hb2;
      if (head && hb3 < BK[5]) k *= B.burn; // burnt headers
      else if (hb3 > 1 - BK[2]) k *= B.burn * 0.9; // the odd dark stretcher
      const sp = tnoise(u * 330, v * 330, 330, sd + 2), bl = tfbm(u, v, 6, sd + 3, 3);
      k *= 1 - BK[4] / 2 + BK[4] * sp;
      k *= 1 - BK[3] / 2 + BK[3] * bl;
      const mt = 0.9 + 0.2 * tnoise(u * 90, v * 90, 90, sd + 4);
      const inb = sstep(-0.6, 1.4, e);
      o[0] = lerp(B.m[0] * mt, c[0] * k, inb);
      o[1] = lerp(B.m[1] * mt, c[1] * k, inb);
      o[2] = lerp(B.m[2] * mt, c[2] * k, inb);
      o[3] = lerp(0.18 + 0.1 * sp, 0.62 + 0.25 * hb2 + 0.1 * sp, sstep(-0.5, 3.5, e));
    }, { tile: [2.38, 2.4], strength: 3.2 });
  }
  // painted render: a near-white coat with mottle and hairline cracks; the paint's own colour is in the vertices
  TEX.render = bake(S, S, (u, v, o) => {
    const a = tfbm(u, v, 5, 21, 4), b = tnoise(u * 240, v * 240, 240, 22), cr = Math.abs(tfbm(u + a * 0.05, v, 7, 23, 3) - 0.5), crk = 1 - sstep(0.0, 0.006, cr);
    const k = 0.86 + 0.14 * a + 0.05 * (b - 0.5) - 0.3 * crk * sstep(0.45, 0.6, tfbm(u, v, 3, 29, 2));
    o[0] = k;
    o[1] = k * 0.995;
    o[2] = k * 0.98;
    o[3] = 0.5 + 0.25 * (b - 0.5) + 0.2 * a - 0.3 * crk;
  }, { tile: [3, 3], strength: 1.1 });
  // pebbledash: small stones thrown on wet render
  TEX.pebble = bake(S, S, (u, v, o) => {
    const g = 150, x = u * g, y = v * g, xi = Math.floor(x), yi = Math.floor(y);
    let best = 9, id = 0;
    for (let j = -1; j <= 1; j++)
      for (let i = -1; i <= 1; i++) {
        const cx = xi + i, cy = yi + j, wx = ((cx % g) + g) % g, wy = ((cy % g) + g) % g, px = cx + h3(wx, wy, 31), py = cy + h3(wx, wy, 32), d = Math.hypot(x - px, y - py);
        if (d < best) {
          best = d;
          id = h3(wx, wy, 33);
        }
      }
    const st = 1 - sstep(0.25, 0.5, best), a = tfbm(u, v, 5, 34, 3), tone = 0.62 + 0.3 * id, base = 0.6 + 0.12 * a;
    o[0] = lerp(base, tone, st);
    o[1] = lerp(base * 0.98, tone * (0.94 + 0.08 * id), st);
    o[2] = lerp(base * 0.93, tone * (0.84 + 0.14 * id), st);
    o[3] = 0.3 + 0.6 * st * (0.6 + 0.4 * id);
  }, { tile: [1.6, 1.6], strength: 2.6 });
  // Welsh slate: courses of 0.2 m, slates 0.3 m wide, every slate its own tone, a dark line under each tail
  TEX.slate = bake(S, S, (u, v, o) => {
    const cr = v * 12, ci = Math.floor(cr), yf = cr - ci, s = u * 8 + (ci % 2) * 0.5, bi = Math.floor(s), xf = s - bi;
    const bw = ((bi % 8) + 8) % 8, hb = h3(bw, ci, 41), hb2 = h3(bw, ci, 42), hb3 = h3(bw, ci, 43);
    const gr = tnoise(u * 40, v * 200, 40, 44), sp = tnoise(u * 260, v * 260, 260, 45);
    const k = 0.2 + 0.11 * hb + 0.05 * (gr - 0.5) + 0.04 * (sp - 0.5);
    let r = k * 0.98, g = k * 1.02, b = k * 1.13;
    // blue-grey Welsh slate; the odd one a shade toward purple or green, the odd one paler
    if (hb2 > 0.8) {
      r = k * 1.04;
      g = k * 1.0;
      b = k * 1.13;
    } else if (hb2 < 0.12) {
      r = k * 0.97;
      g = k * 1.045;
      b = k * 1.08;
    }
    if (hb3 > 0.9) {
      r *= 1.16;
      g *= 1.16;
      b *= 1.15;
    }
    const lich = sstep(0.74, 0.8, tfbm(u, v, 9, 46, 3)) * sstep(0.5, 0.8, tnoise(u * 60, v * 60, 60, 47));
    r = lerp(r, 0.46, lich * 0.55);
    g = lerp(g, 0.47, lich * 0.55);
    b = lerp(b, 0.36, lich * 0.55);
    const side = sstep(0.0, 0.02, Math.min(xf, 1 - xf)), tail = sstep(0.0, 0.07, yf), sh = 0.45 + 0.55 * tail * side;
    o[0] = r * sh;
    o[1] = g * sh;
    o[2] = b * sh;
    o[3] = (1 - yf) * 0.8 * side + 0.1 * hb;
  }, { tile: [2.4, 2.4], strength: 1.6 });
  // paving flags, three feet by two, in broken bond: the data's own greys (no pink one: JUDGING.md), dirt in the joints
  {
    const FB = lookNum('look.flag_bake'), joint = lookNum('look.colour.paving_joint_rgb'), raw = tonesOf('paving'), nf = raw.length;
    const fmean = [0, 1, 2].map((q) => raw.reduce((a, c) => a + c[q], 0) / nf), flags = raw.map((c) => c.map((v, q) => fmean[q] + (v - fmean[q]) * FB[3]));
    TEX.flags = bake(S, S, (u, v, o) => {
      const cr = v * 6, ci = Math.floor(cr), yf = cr - ci, s = u * 4 + (ci % 2) * 0.5 + (ci % 3) * 0.17, bi = Math.floor(s), xf = s - bi;
      const id0 = ((bi % 4) + 4) % 4, hb = h3(id0, ci, 51), hb2 = h3(id0, ci, 52), hb3 = h3(id0, ci, 53);
      const ex = Math.min(xf, 1 - xf) * 900, ey = Math.min(yf, 1 - yf) * 600, e = Math.min(ex, ey) + (tnoise(u * 120, v * 120, 120, 54) - 0.5) * 5;
      const ag = tnoise(u * 420, v * 420, 420, 55), mo = tfbm(u, v, 6, 56, 4), fine = tnoise(u * 150, v * 150, 150, 57);
      const c = flags[Math.floor(hb2 * nf) % nf];
      const k = 1 + FB[0] * (hb - 0.5) + FB[1] * (ag - 0.5) + FB[2] * (mo - 0.5) + 0.06 * (fine - 0.5);
      let r = c[0] * k, g = c[1] * k, b = c[2] * k;
      // a cracked flag here and there
      if (hb3 > 0.86) {
        const cx = xf - 0.5 + (yf - 0.5) * (hb - 0.5) * 2 + (tnoise(u * 40, v * 40, 40, 58) - 0.5) * 0.1, ck = 1 - sstep(0.0, 0.012, Math.abs(cx));
        r *= 1 - 0.6 * ck;
        g *= 1 - 0.6 * ck;
        b *= 1 - 0.6 * ck;
      }
      const inb = sstep(3, 8, e), edge = sstep(8, 40, e), jr = 0.85 + 0.3 * fine;
      o[0] = lerp(joint[0] * jr, r * (0.9 + 0.1 * edge), inb);
      o[1] = lerp(joint[1] * jr, g * (0.9 + 0.1 * edge), inb);
      o[2] = lerp(joint[2] * jr, b * (0.9 + 0.1 * edge), inb);
      o[3] = lerp(0.15, 0.6 + (hb - 0.5) * 0.25 + (xf - 0.5) * (hb2 - 0.5) * 0.3 + (yf - 0.5) * (hb3 - 0.5) * 0.3 + 0.05 * ag, sstep(2, 9, e));
    }, { tile: [3.6, 3.6], strength: 2.2 });
  }
  // granite setts, four inches by eight, rounded tops and dark joints
  TEX.setts = bake(S, S, (u, v, o) => {
    const cr = v * 20, ci = Math.floor(cr), yf = cr - ci, s = u * 10 + h3(ci, 3, 61) * 3, bi = Math.floor(s), xf = s - bi;
    const wi = ((bi % 10) + 10) % 10, hb = h3(wi, ci, 62), hb2 = h3(wi, ci, 63);
    const ex = Math.min(xf, 1 - xf) * 200, ey = Math.min(yf, 1 - yf) * 100, e = Math.min(ex, ey) + (tnoise(u * 160, v * 160, 160, 64) - 0.5) * 10;
    // grey granite with a little warmth, every sett its own tone; the odd one browner or bluer by a hair
    const sp = tnoise(u * 400, v * 400, 400, 65), k = 0.35 + 0.1 * hb + 0.1 * (sp - 0.5);
    let r = k * 1.02, g = k, b = k * 0.965;
    if (hb2 > 0.75) {
      r = k * 1.04;
      g = k * 1.0;
      b = k * 0.945;
    } else if (hb2 < 0.15) {
      r = k * 0.99;
      g = k * 1.0;
      b = k * 1.0;
    }
    const inb = sstep(4, 12, e), dome = sstep(0, 38, e);
    o[0] = lerp(0.1, r, inb);
    o[1] = lerp(0.1, g, inb);
    o[2] = lerp(0.09, b, inb);
    o[3] = lerp(0.05, 0.45 + 0.4 * dome + 0.15 * hb, inb);
  }, { tile: [2, 2], strength: 3.4 });
  // road metal: dark binder with pale stone showing through
  TEX.asphalt = bake(S, S, (u, v, o) => {
    const g = 190, x = u * g, y = v * g, xi = Math.floor(x), yi = Math.floor(y);
    let best = 9, id = 0;
    for (let j = -1; j <= 1; j++)
      for (let i = -1; i <= 1; i++) {
        const cx = xi + i, cy = yi + j, wx = ((cx % g) + g) % g, wy = ((cy % g) + g) % g, px = cx + h3(wx, wy, 71), py = cy + h3(wx, wy, 72), d = Math.hypot(x - px, y - py);
        if (d < best) {
          best = d;
          id = h3(wx, wy, 73);
        }
      }
    const st = (1 - sstep(0.18, 0.46, best)) * sstep(0.35, 0.6, id), mo = tfbm(u, v, 5, 74, 4), fine = tnoise(u * 500, v * 500, 500, 75);
    const base = 0.21 + 0.06 * (mo - 0.5) + 0.05 * (fine - 0.5), stone = 0.36 + 0.3 * id;
    o[0] = lerp(base, stone, st * 0.8);
    o[1] = lerp(base, stone * 0.99, st * 0.8);
    o[2] = lerp(base * 1.03, stone * 0.95, st * 0.8);
    o[3] = 0.35 + 0.5 * st + 0.15 * fine;
  }, { tile: [2, 2], strength: 2.0 });
  // sawn boards, grain along u, a board every 150 mm with its own tone; butt joints and nail heads. F01's judges
  // found the deck too evenly striped, so the boards' tones keep closer together and the wide weathering leads.
  TEX.planks = bake(S, S, (u, v, o) => {
    const cr = v * 16, ci = Math.floor(cr), yf = cr - ci, hb = h3(ci, 1, 81), hb2 = h3(ci, 2, 82);
    const gr = tnoise(u * 3 + hb * 9, v * 300, 3, 83 + ci, 300), gr2 = tnoise(u * 9, v * 520, 9, 84, 520), wav = tnoise(u * 2, ci + 0.5, 2, 85, 16), wide = tfbm(u, v, 3, 86, 3);
    const bu = (u + hb2) % 1, butt = 1 - sstep(0.0, 0.003, Math.abs(bu - 0.5)), gap = 1 - sstep(0.02, 0.06, Math.min(yf, 1 - yf));
    const nail = 1 - sstep(0.003, 0.006, Math.hypot((Math.abs(bu - 0.5) - 0.012) * 2.4, (Math.abs(yf - 0.5) - 0.28) * 0.15));
    const k = 0.3 + 0.06 * hb + 0.08 * (gr - 0.5) + 0.06 * (gr2 - 0.5) + 0.04 * (wav - 0.5) + 0.12 * (wide - 0.5);
    let r = k * 1.06, g = k * 1.0, b = k * 0.92;
    if (hb2 > 0.6) {
      r = k * 1.0;
      g = k * 1.0;
      b = k * 0.97;
    }
    const dk2 = Math.max(gap, butt);
    o[0] = lerp(r, 0.04, dk2);
    o[1] = lerp(g, 0.04, dk2);
    o[2] = lerp(b, 0.035, dk2);
    if (nail > 0.5) {
      o[0] = 0.12;
      o[1] = 0.1;
      o[2] = 0.09;
    }
    o[3] = lerp(0.55 + 0.2 * (gr - 0.5) + 0.12 * Math.abs(yf - 0.5) + 0.1 * hb, 0.0, dk2);
  }, { tile: [2.4, 2.4], strength: 2.4 });
  // cast concrete and dressed stone: pores, pour lines and stains
  TEX.concrete = bake(512, 512, (u, v, o) => {
    const a = tfbm(u, v, 4, 91, 4), b = tnoise(u * 200, v * 200, 200, 92), p = sstep(0.82, 0.9, tnoise(u * 90, v * 90, 90, 93)), k = 0.5 + 0.16 * (a - 0.5) + 0.06 * (b - 0.5) - 0.2 * p;
    o[0] = k * 1.01;
    o[1] = k;
    o[2] = k * 0.96;
    o[3] = 0.5 + 0.2 * (b - 0.5) - 0.4 * p;
  }, { tile: [2.5, 2.5], strength: 1.4 });
  // plain fine grain for paint, metal and plastics (colour comes from the vertices)
  TEX.fine = bake(256, 256, (u, v, o) => {
    const a = tnoise(u * 64, v * 64, 64, 95), b = tfbm(u, v, 4, 96, 3), k = 0.93 + 0.07 * b;
    o[0] = o[1] = o[2] = k;
    o[3] = 0.5 + 0.3 * (a - 0.5);
  }, { tile: [0.5, 0.5], strength: 0.5 });
  // shader noise: four plain random channels, read with bilinear filtering
  {
    const N = 256, d = new Uint8Array(N * N * 4), r = rng(1990);
    for (let i = 0; i < d.length; i++) d[i] = r() * 256;
    const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.magFilter = t.minFilter = THREE.LinearFilter;
    t.needsUpdate = true;
    TEX.noise = t;
  }
  TEX.done = true;
  return TEX;
}

// ---------------------------------------------------------------------------------------------------------
// Labels: every sign, plate, notice and window is drawn on one sheet, so all lettered quads share one material.
// ask(key, w, h, draw) gives back the sheet's uv rectangle [u0, v0, u1, v1] (v up) and draws once a key.
// ---------------------------------------------------------------------------------------------------------
export class Sheet {
  constructor(size = 4096) {
    this.S = size;
    this.cv = document.createElement('canvas');
    this.cv.width = this.cv.height = size;
    this.x = this.cv.getContext('2d');
    this.px = 4;
    this.py = 4;
    this.rowH = 0;
    this.m = new Map();
    this.r = rng(77);
    this.tex = new THREE.CanvasTexture(this.cv);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 8;
  }
  ask(key, w, h, draw) {
    if (this.m.has(key)) return this.m.get(key);
    w = Math.ceil(w);
    h = Math.ceil(h);
    if (this.px + w + 8 > this.S) {
      this.px = 4;
      this.py += this.rowH + 8;
      this.rowH = 0;
    }
    if (this.py + h + 8 > this.S) return [0, 0, 0.001, 0.001]; // the sheet is full: the label is left blank
    const x = this.x, X = this.px, Y = this.py;
    x.save();
    x.beginPath();
    x.rect(X - 2, Y - 2, w + 4, h + 4);
    x.clip();
    x.translate(X, Y);
    draw(x, w, h, this.r);
    x.restore();
    this.px += w + 8;
    this.rowH = Math.max(this.rowH, h);
    const uv = [X / this.S, 1 - (Y + h) / this.S, (X + w) / this.S, 1 - Y / this.S];
    this.m.set(key, uv);
    return uv;
  }
  done() {
    this.tex.needsUpdate = true;
    return this.tex;
  }
}
// the kinds of lettering a label asks for (faces.js: each a listed period face)
export const F_SERIF = 'serif', F_SANS = 'plain', F_SLAB = 'slab', F_HAND = 'round';
export const face = (kind, px) => worldFont(kind, px);
// wear on a drawn label: chips, scratches and specks cut out so the paint under shows, then a few dark smudges
export function distress(x, w, h, r, amt, under = null) {
  x.save();
  x.globalCompositeOperation = under ? 'source-over' : 'destination-out';
  const n = Math.round((amt * w * h) / 700);
  for (let i = 0; i < n; i++) {
    const s = 0.6 + Math.pow(r(), 3) * 5;
    x.fillStyle = under || 'rgba(0,0,0,' + (0.5 + 0.5 * r()) + ')';
    x.beginPath();
    x.ellipse(r() * w, r() * h, s, s * (0.5 + r()), r() * 3, 0, 7);
    x.fill();
  }
  x.strokeStyle = under || 'rgba(0,0,0,0.7)';
  for (let i = 0; i < amt * 16; i++) {
    x.lineWidth = 0.5 + r() * 2;
    x.beginPath();
    const px = r() * w, py = r() * h;
    x.moveTo(px, py);
    x.lineTo(px + (r() - 0.5) * 60, py + (r() - 0.5) * 14);
    x.stroke();
  }
  x.restore();
  x.save();
  x.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < amt * 6; i++) {
    const px = r() * w, py = r() * h, s = 10 + r() * 40, g = x.createRadialGradient(px, py, 0, px, py, s);
    g.addColorStop(0, 'rgba(20,18,14,0.28)');
    g.addColorStop(1, 'rgba(20,18,14,0)');
    x.fillStyle = g;
    x.fillRect(px - s, py - s, s * 2, s * 2);
  }
  // rain streaks down from the top edge
  for (let i = 0; i < amt * 10; i++) {
    const px = r() * w, l = h * (0.3 + 0.7 * r()), g = x.createLinearGradient(0, 0, 0, l);
    g.addColorStop(0, 'rgba(15,14,12,0.22)');
    g.addColorStop(1, 'rgba(15,14,12,0)');
    x.fillStyle = g;
    x.fillRect(px, 0, 2 + r() * 6, l);
  }
  x.restore();
}
// a painted board with lettering: bg, fg colours; lines of [text, size share of height, face kind, (unused), colour, tracking]
export function drawBoard(x, w, h, r, o) {
  x.fillStyle = o.bg;
  x.fillRect(0, 0, w, h);
  if (o.border) {
    x.strokeStyle = o.border;
    x.lineWidth = Math.max(2, h * 0.035);
    x.strokeRect(h * 0.07, h * 0.07, w - h * 0.14, h - h * 0.14);
  }
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  const tot = o.lines.reduce((s, l) => s + l[1], 0), pad = (1 - Math.min(0.92, tot)) / 2;
  let yy = pad * h;
  for (const [text, sz, kind, , col, track] of o.lines) {
    const fs = sz * h * 0.82;
    x.font = face(kind || F_SERIF, fs);
    x.fillStyle = col || o.fg;
    const sp = track === undefined ? 0.06 : track;
    let tw = 0;
    for (const ch of text) tw += x.measureText(ch).width + fs * sp;
    tw -= fs * sp;
    const k = Math.min(1, (w * 0.9) / tw), px = w / 2 - (tw * k) / 2;
    x.save();
    x.translate(0, yy + (sz * h) / 2);
    x.scale(k, 1);
    x.textAlign = 'left';
    if (o.shadow) {
      x.fillStyle = o.shadow;
      let q = px / k + fs * 0.03;
      for (const ch of text) {
        x.fillText(ch, q, fs * 0.04);
        q += x.measureText(ch).width + fs * sp;
      }
      x.fillStyle = col || o.fg;
    }
    let q = px / k;
    for (const ch of text) {
      x.fillText(ch, q, 0);
      q += x.measureText(ch).width + fs * sp;
    }
    x.restore();
    yy += sz * h;
  }
  if (o.wear) distress(x, w, h, r, o.wear, o.under || 'rgba(60,52,44,0.55)');
}
