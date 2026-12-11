// Materials baked at load, the way Saltline bakes its paint, rust and rain: every surface here is drawn in code
// from a seed, never loaded from a file. Each bake writes three pictures for one tile: the colour, a height field
// from which a normal map is made, and a roughness map. A facade material then carries the town's own grime
// (world-space, so a wall of many pieces reads as one wall, never as a tiled repeat) and the rain: wet faces darker
// and glossier, a splash band where the wall meets the ground. Written for LEDGER from the methods in
// production/lane/blueprint/look/SALTLINE-CODE-NOTE-2026-12-01.md (2.6, 2.7), not from Saltline's code.
import * as THREE from 'three';
import { canvas, tex, U } from './core.js';

// ---------- noise ----------
// A hash on whole lattice points, and tileable value noise: the lattice wraps at `per`, so a baked tile repeats
// without a seam and its repeat is invisible in the world.
const hash2 = (x, y, s) => {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const wrap = (i, per) => ((i % per) + per) % per;
function vnoise(x, y, per, s) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const x0 = wrap(xi, per), x1 = wrap(xi + 1, per), y0 = wrap(yi, per), y1 = wrap(yi + 1, per);
  const a = hash2(x0, y0, s), b = hash2(x1, y0, s), c = hash2(x0, y1, s), d = hash2(x1, y1, s);
  return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v;
}
function fbm(x, y, per, oct, s) {
  let sum = 0, amp = 0.5, norm = 0, p = per, sx = x, sy = y;
  for (let o = 0; o < oct; o++) {
    sum += amp * vnoise(sx, sy, p, s + o * 37);
    norm += amp;
    amp *= 0.5;
    p *= 2;
    sx *= 2;
    sy *= 2;
  }
  return sum / norm;
}
const sat = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (a, b, v) => {
  const t = sat((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;
const mixc = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const mulc = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const clampc = (a) => a.map(sat);

// Tileable Voronoi (F1, cell id, cell random) over a grid of cells, one feature point a cell.
function voronoi(u, v, cells, s) {
  const x = u * cells, y = v * cells, xi = Math.floor(x), yi = Math.floor(y);
  let best = 9, second = 9, id = 0, rnd = 0;
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      const cx = wrap(xi + dx, cells), cy = wrap(yi + dy, cells);
      const px = xi + dx + hash2(cx, cy, s), py = yi + dy + hash2(cx, cy, s + 71);
      const d = Math.hypot(px - x, py - y);
      if (d < best) {
        second = best;
        best = d;
        id = cx * 131 + cy * 17 + dx * 3 + dy;
        rnd = hash2(cx, cy, s + 142);
      } else if (d < second) second = d;
    }
  return { f1: best, edge: second - best, rnd, id };
}

// ---------- baking ----------
// fn(x, y) gets the pixel's place in the tile (0..1, both axes) and answers colour (sRGB 0..1), height (0..1) and
// roughness (0..1). Three canvases come back, the height one turned into a tangent-space normal map.
function bakeTile(size, name, fn, normalStrength = 2) {
  const c = canvas(size, size), x = c.getContext('2d');
  const img = x.createImageData(size, size);
  const hc = canvas(size, size), hx = hc.getContext('2d');
  const himg = hx.createImageData(size, size);
  const rc = canvas(size, size), rx = rc.getContext('2d');
  const rimg = rx.createImageData(size, size);
  for (let py = 0; py < size; py++) {
    const v = 1 - (py + 0.5) / size; // canvas y runs down, texture v runs up
    for (let px = 0; px < size; px++) {
      const u = (px + 0.5) / size;
      const o = fn(u, v);
      const i = (py * size + px) * 4;
      const col = o.col || o;
      const h = o.h == null ? 0.5 : o.h;
      const r = o.r == null ? 0.8 : o.r;
      img.data[i] = sat(col[0]) * 255;
      img.data[i + 1] = sat(col[1]) * 255;
      img.data[i + 2] = sat(col[2]) * 255;
      img.data[i + 3] = 255;
      const hv = sat(h) * 255;
      himg.data[i] = himg.data[i + 1] = himg.data[i + 2] = hv;
      himg.data[i + 3] = 255;
      const rv = sat(r) * 255;
      rimg.data[i] = rimg.data[i + 1] = rimg.data[i + 2] = rv;
      rimg.data[i + 3] = 255;
    }
  }
  x.putImageData(img, 0, 0);
  hx.putImageData(himg, 0, 0);
  rx.putImageData(rimg, 0, 0);
  const albedo = tex(c, true, true);
  albedo.name = name + ' colour';
  const normal = normalFromCanvas(hc, normalStrength);
  normal.name = name + ' normal';
  const rough = tex(rc, true, false);
  rough.name = name + ' roughness';
  return { map: albedo, normalMap: normal, roughnessMap: rough };
}
function normalFromCanvas(hc, strength) {
  const S = hc.width,
    src = hc.getContext('2d').getImageData(0, 0, S, S).data,
    out = canvas(S, S),
    o = out.getContext('2d'),
    img = o.createImageData(S, S);
  const H = (x, y) => src[(((y + S) % S) * S + ((x + S) % S)) * 4] / 255;
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const dx = ((H(x + 1, y) - H(x - 1, y)) * strength) / 1,
        dy = ((H(x, y + 1) - H(x, y - 1)) * strength) / 1;
      const l = Math.hypot(dx, dy, 1);
      const i = (y * S + x) * 4;
      img.data[i] = (-dx / l) * 0.5 * 255 + 127.5;
      img.data[i + 1] = (dy / l) * 0.5 * 255 + 127.5;
      img.data[i + 2] = (1 / l) * 0.5 * 255 + 127.5;
      img.data[i + 3] = 255;
    }
  o.putImageData(img, 0, 0);
  return tex(out, true, false);
}

// ---------- brick ----------
// 24 courses x 8 bricks in a 1.8 m tile: a 225 x 75 mm brick with a 10 mm joint, close to a Victorian common brick.
// Running bond, per-brick firing colour, pitting, efflorescence, soot, and mortar that has weathered unevenly.
// `kind` picks the clay: red (Rubery), soot (a smoke-blackened common), yellow (a buff Gault brick).
const BRICK = {
  red: {
    mortar: [0.54, 0.49, 0.41],
    tones: [
      [0.46, 0.25, 0.19],
      [0.41, 0.23, 0.18],
      [0.5, 0.28, 0.2],
      [0.36, 0.2, 0.16],
      [0.43, 0.23, 0.17],
      [0.4, 0.25, 0.21],
    ],
    rough: 0.82,
  },
  soot: {
    mortar: [0.4, 0.37, 0.32],
    tones: [
      [0.31, 0.23, 0.2],
      [0.26, 0.21, 0.19],
      [0.34, 0.26, 0.21],
      [0.22, 0.18, 0.17],
      [0.29, 0.23, 0.19],
      [0.27, 0.22, 0.2],
    ],
    rough: 0.86,
  },
  yellow: {
    mortar: [0.45, 0.42, 0.36],
    tones: [
      [0.46, 0.38, 0.25],
      [0.42, 0.35, 0.23],
      [0.5, 0.41, 0.27],
      [0.39, 0.33, 0.22],
      [0.44, 0.36, 0.24],
      [0.47, 0.4, 0.28],
    ],
    rough: 0.8,
  },
};
export function brickBake(kind = 'red', seed = 1) {
  const P = BRICK[kind] || BRICK.red;
  const rows = 24, cols = 8;
  return bakeTile(
    512,
    'brick ' + kind,
    (u, v) => {
      const y = v * rows, row = Math.floor(y), fy = y - row;
      const x = u * cols + 0.5 * (row & 1), bc = Math.floor(x), fx = x - bc;
      const id = hash2(wrap(bc, cols), wrap(row, rows), seed + 3);
      const id2 = hash2(wrap(bc, cols), wrap(row, rows), seed + 8);
      // joint width wanders with the course, as hand-laid mortar does
      const wob = (fbm(u, v, 16, 2, seed + 11) - 0.5) * 0.08;
      const mx = 0.05 + wob, my = 0.085 + wob; // half-joint share of a brick cell (roughly 10 mm both ways)
      const inBrick = fx > mx && fx < 1 - mx && fy > my && fy < 1 - my;
      const face = fbm(u * 3, v * 3, 96, 3, seed + 17);
      const pit = smooth(0.72, 0.84, fbm(u * 5, v * 5, 128, 3, seed + 21));
      let tone = P.tones[Math.floor(id * P.tones.length) % P.tones.length];
      tone = mulc(tone, 0.82 + 0.36 * face);
      tone = mixc(tone, [0.13, 0.11, 0.1], smooth(0.78, 1, id2) * 0.55); // some bricks burnt dark
      tone = mulc(tone, 1 - pit * 0.28);
      const eff = smooth(0.66, 0.86, fbm(u * 2, v * 2, 48, 3, seed + 31)) * 0.4;
      tone = mixc(tone, [0.56, 0.53, 0.47], eff);
      const mortarN = fbm(u * 4, v * 4, 160, 3, seed + 41);
      let mcol = mulc(P.mortar, 0.8 + 0.4 * mortarN);
      mcol = mulc(mcol, 0.86 + 0.22 * fbm(u, v, 8, 3, seed + 44)); // damp and soot in the joints
      let col = inBrick ? tone : mcol;
      // soot: broad patches, heavier toward the bottom of the tile (repeated in the world along the wall)
      const soot = smooth(0.5, 0.85, fbm(u * 2.6, v * 2.6, 16, 3, seed + 51));
      col = mulc(col, 1 - soot * 0.14);
      const speck = fbm(u * 12, v * 12, 512, 2, seed + 61);
      col = mulc(col, 0.94 + 0.12 * speck);
      const h = inBrick ? 0.62 + (face - 0.5) * 0.18 - pit * 0.22 : 0.24 + mortarN * 0.08;
      const r = (inBrick ? P.rough : 0.95) + (face - 0.5) * 0.1 + pit * 0.12;
      return { col: clampc(col), h, r };
    },
    7,
  );
}

// ---------- lime render (pebbledash-free stucco) ----------
export function renderBake(seed = 2) {
  return bakeTile(
    512,
    'render',
    (u, v) => {
      const big = fbm(u, v, 4, 4, seed + 1), mid = fbm(u, v, 20, 4, seed + 2), fine = fbm(u, v, 180, 3, seed + 3);
      let col = [0.63, 0.6, 0.54];
      col = mulc(col, 0.86 + 0.24 * big + 0.1 * (mid - 0.5));
      // damp and soot: a low cloud of grey, plus rust runs from old ironwork
      const damp = smooth(0.5, 0.82, fbm(u * 1.5, v * 1.5, 6, 4, seed + 4));
      col = mixc(col, [0.38, 0.37, 0.34], damp * 0.35);
      const streak = smooth(0.6, 0.86, fbm(u * 40, v * 2, 160, 2, seed + 5));
      col = mixc(col, [0.33, 0.3, 0.26], streak * 0.22);
      // hairline cracks and a few blown patches
      const jitter = (fbm(u, v, 6, 3, seed + 7) - 0.5) * 0.1;
      const cr = voronoi(u + jitter, v, 5, seed + 8);
      const crack = smooth(0.012, 0.002, cr.edge) * smooth(0.5, 0.7, fbm(u, v, 3, 2, seed + 9));
      col = mulc(col, 1 - crack * 0.35);
      const blown = smooth(0.84, 0.9, fbm(u, v, 9, 4, seed + 10));
      col = mixc(col, [0.5, 0.47, 0.42], blown * 0.5);
      const lime = smooth(0.7, 0.9, fbm(u, v, 3, 3, seed + 12));
      col = mixc(col, [0.68, 0.66, 0.6], lime * 0.18);
      const h = 0.55 + (mid - 0.5) * 0.14 + (fine - 0.5) * 0.06 - crack * 0.3 - blown * 0.2;
      const r = 0.9 + (fine - 0.5) * 0.06;
      return { col: clampc(col), h, r };
    },
    1.6,
  );
}

// ---------- dressed stone: sills, lintels, copings, kerbs ----------
export function stoneBake(seed = 3, warm = true) {
  const base = warm ? [0.47, 0.44, 0.39] : [0.4, 0.41, 0.41];
  return bakeTile(
    256,
    'stone',
    (u, v) => {
      const big = fbm(u, v, 3, 3, seed + 1), mid = fbm(u, v, 18, 4, seed + 2), fine = fbm(u, v, 120, 3, seed + 3);
      let col = mulc(base, 0.82 + 0.28 * big + 0.12 * (mid - 0.5));
      // tooling: short parallel chisel marks, then weather and lichen at the joint
      const tool = Math.sin((u * 90 + (mid - 0.5) * 8) * Math.PI) * 0.5 + 0.5;
      col = mulc(col, 0.96 + 0.06 * tool);
      const chip = smooth(0.8, 0.9, fbm(u, v, 14, 4, seed + 4));
      col = mulc(col, 1 - chip * 0.22);
      const moss = smooth(0.78, 0.95, fbm(u * 1.4, v * 1.4, 7, 4, seed + 5));
      col = mixc(col, [0.3, 0.34, 0.24], moss * 0.32);
      const h = 0.62 + (mid - 0.5) * 0.16 - chip * 0.28 + tool * 0.03;
      const r = 0.86 + (fine - 0.5) * 0.06 + moss * 0.1;
      return { col: clampc(col), h, r };
    },
    2.2,
  );
}

// ---------- slate roof ----------
// Courses of overlapping slates, each its own tone, with moss and a wet sheen in the joints.
export function slateBake(seed = 4) {
  const rows = 12, cols = 7;
  return bakeTile(
    512,
    'slate',
    (u, v) => {
      const y = v * rows, row = Math.floor(y), fy = y - row;
      const x = u * cols + 0.5 * (row & 1), bc = Math.floor(x), fx = x - bc;
      const id = hash2(wrap(bc, cols), wrap(row, rows), seed + 2);
      const joint = 0.018;
      const inSlate = fx > joint && fx < 1 - joint;
      const base = mixc([0.17, 0.18, 0.2], [0.26, 0.27, 0.29], id);
      const mott = fbm(u * 3, v * 3, 24, 3, seed + 6);
      let colour = mulc(base, 0.8 + 0.35 * mott);
      const up = 1 - fy; // the exposed part of a course, toward the eaves edge
      colour = mulc(colour, 0.86 + 0.2 * up);
      const moss = smooth(0.76, 0.95, fbm(u * 2, v * 2, 9, 4, seed + 9));
      colour = mixc(colour, [0.27, 0.31, 0.22], moss * 0.35);
      const rain = smooth(0.55, 0.8, fbm(u * 30, v * 2, 140, 2, seed + 10));
      colour = mulc(colour, 1 - rain * 0.12);
      const h = inSlate ? 0.5 + 0.28 * fy + (mott - 0.5) * 0.06 : 0.2;
      const r = 0.62 + (mott - 0.5) * 0.12 + moss * 0.3 + rain * 0.1;
      return { col: clampc(colour), h, r };
    },
    3,
  );
}

// ---------- pavement flags ----------
// 600 x 900 mm flags in a 2.4 m tile, joints of sand, chipped corners, a patch of tar repair, stains and wear.
export function flagsBake(seed = 5) {
  const rows = 4, cols = 3;
  return bakeTile(
    512,
    'flags',
    (u, v) => {
      const y = v * rows, row = Math.floor(y), fy = y - row;
      const x = u * cols + (row & 1 ? 0.5 : 0), bc = Math.floor(x), fx = x - bc;
      const id = hash2(wrap(bc, cols), wrap(row, rows), seed + 1);
      const j = 0.012;
      const joint = fx < j || fx > 1 - j || fy < j * 1.4 || fy > 1 - j * 1.4;
      const chip = smooth(0.72, 0.9, hash2(wrap(bc, cols), wrap(row, rows), seed + 3) + (fbm(u * 8, v * 8, 64, 3, seed + 4) - 0.5) * 0.5);
      const grain = fbm(u * 4, v * 4, 64, 4, seed + 6);
      const fine = fbm(u * 8, v * 8, 300, 3, seed + 7);
      let col = mixc([0.36, 0.35, 0.33], [0.47, 0.46, 0.43], id);
      col = mulc(col, 0.85 + 0.25 * grain + 0.08 * (fine - 0.5));
      // worn pale paths, dark damp and oil, a tar patch on a few flags
      const damp = smooth(0.55, 0.85, fbm(u * 1.5, v * 1.5, 5, 4, seed + 8));
      col = mixc(col, [0.27, 0.27, 0.26], damp * 0.35);
      const tar = id > 0.9 ? smooth(0.65, 0.72, fbm(u * 4, v * 4, 22, 3, seed + 9)) : 0;
      col = mixc(col, [0.13, 0.13, 0.13], tar * 0.8);
      col = mulc(col, 1 - chip * 0.15);
      const sand = mixc([0.3, 0.29, 0.26], col, joint ? 0 : 1);
      const h = joint ? 0.16 + grain * 0.08 : 0.66 + (grain - 0.5) * 0.12 - chip * 0.22;
      const r = joint ? 0.98 : 0.85 - tar * 0.4 + damp * 0.05 + (fine - 0.5) * 0.05;
      return { col: clampc(sand), h, r };
    },
    2.4,
  );
}

// ---------- granite setts ----------
export function settsBake(seed = 6) {
  const rows = 10, cols = 7;
  return bakeTile(
    512,
    'setts',
    (u, v) => {
      const y = v * rows, row = Math.floor(y), fy = y - row;
      const x = u * cols + 0.5 * (row & 1), bc = Math.floor(x), fx = x - bc;
      const id = hash2(wrap(bc, cols), wrap(row, rows), seed + 2);
      const j = 0.05;
      const joint = fx < j || fx > 1 - j || fy < j || fy > 1 - j;
      const grain = fbm(u * 5, v * 5, 80, 4, seed + 4);
      const fine = fbm(u * 10, v * 10, 320, 3, seed + 5);
      let col = mixc([0.28, 0.28, 0.29], [0.4, 0.4, 0.41], id);
      col = mulc(col, 0.82 + 0.3 * grain + 0.08 * (fine - 0.5));
      const damp = smooth(0.5, 0.9, fbm(u, v, 4, 3, seed + 7));
      col = mixc(col, [0.2, 0.2, 0.21], damp * 0.3);
      const worn = smooth(0.2, 0.5, id) * 0.1;
      col = mulc(col, 1 - worn);
      const jc = mixc([0.16, 0.16, 0.17], col, joint ? 0 : 1);
      const h = joint ? 0.18 + grain * 0.06 : 0.6 + (grain - 0.5) * 0.14;
      const r = joint ? 0.96 : 0.78 + (fine - 0.5) * 0.06 + damp * 0.12;
      return { col: clampc(jc), h, r };
    },
    2.6,
  );
}

// ---------- asphalt ----------
// Aggregate in two sizes over a bituminous ground, crack sealant, a worn patch and oil: the road the rain will
// darken and gloss (the wetness itself is the ground shader's).
export function asphaltBake(seed = 7) {
  return bakeTile(
    512,
    'asphalt',
    (u, v) => {
      const a = voronoi(u, v, 90, seed + 1), b = voronoi(u, v, 210, seed + 2);
      const big = fbm(u, v, 3, 4, seed + 3), mid = fbm(u, v, 24, 4, seed + 4), fine = fbm(u, v, 300, 2, seed + 5);
      const stoneA = smooth(0.46, 0.3, a.f1 - (a.edge) * 0.3) * (0.5 + 0.5 * a.rnd);
      const stoneB = smooth(0.46, 0.3, b.f1) * (0.5 + 0.5 * b.rnd) * 0.7;
      let col = mulc([0.11, 0.11, 0.115], 0.8 + 0.4 * mid);
      const st = mixc([0.2, 0.2, 0.21], [0.3, 0.29, 0.27], a.rnd);
      col = mixc(col, st, stoneA * 0.75 * (0.4 + 0.6 * big));
      col = mixc(col, [0.18, 0.18, 0.19], stoneB * 0.45);
      col = mulc(col, 0.82 + 0.36 * big);
      // a patch of fresh, darker bitumen and its tar edge
      const patch = smooth(0.62, 0.68, fbm(u * 1.2 + 3, v * 1.2, 4, 3, seed + 8));
      col = mixc(col, [0.075, 0.075, 0.08], patch * 0.6);
      const oil = smooth(0.74, 0.88, fbm(u + 0.5, v, 5, 4, seed + 9));
      col = mulc(col, 1 - oil * 0.4);
      const crackN = fbm(u + 0.13, v + 0.4, 3, 3, seed + 11);
      const crack = smooth(0.016, 0.008, Math.abs(crackN - 0.5)) * smooth(0.5, 0.7, fbm(u, v, 2, 2, seed + 12));
      col = mixc(col, [0.06, 0.06, 0.065], crack * 0.9);
      const h = 0.42 + stoneA * 0.22 + stoneB * 0.12 + fine * 0.08 - patch * 0.04 - crack * 0.18;
      const r = mix(0.9, 0.72, stoneA * (0.4 + 0.6 * big)) + (mid - 0.5) * 0.1;
      return { col: clampc(col), h, r };
    },
    2.0,
  );
}

// ---------- sash glass ----------
// Four painted panes for a sash window, each with the sky's pale reflection and the room behind: dark, net
// curtains, a warm lamp, and newspaper taped over a pane (a derelict house). Drawn once, copied into one atlas.
export function glassAtlas() {
  const W = 512, H = 256, c = canvas(W, H), x = c.getContext('2d');
  for (let k = 0; k < 4; k++) {
    const ox = k * 128;
    const g = x.createLinearGradient(ox, 0, ox + 128, H);
    if (k === 0) {
      g.addColorStop(0, '#2c363c');
      g.addColorStop(0.45, '#13181b');
      g.addColorStop(1, '#080b0d');
    } else if (k === 1) {
      g.addColorStop(0, '#414c52');
      g.addColorStop(0.5, '#20262a');
      g.addColorStop(1, '#101416');
    } else if (k === 2) {
      g.addColorStop(0, '#6a6250');
      g.addColorStop(0.5, '#3e352a');
      g.addColorStop(1, '#181512');
    } else {
      g.addColorStop(0, '#4a4f4a');
      g.addColorStop(1, '#20231f');
    }
    x.fillStyle = g;
    x.fillRect(ox, 0, 128, H);
    // the street reflected in the upper pane: a pale wash and two soft building shapes
    x.fillStyle = 'rgba(190,200,205,0.09)';
    x.beginPath();
    x.moveTo(ox, 0);
    x.lineTo(ox + 128, 0);
    x.lineTo(ox + 88, 118);
    x.lineTo(ox, 140);
    x.fill();
    x.fillStyle = 'rgba(25,28,30,0.5)';
    x.beginPath();
    x.moveTo(ox + 8, 120);
    x.lineTo(ox + 40, 96);
    x.lineTo(ox + 44, 150);
    x.lineTo(ox + 8, 176);
    x.fill();
    if (k === 1) {
      // net curtain across the lower sash, with its flare
      x.fillStyle = 'rgba(215,210,196,0.42)';
      x.fillRect(ox, 128, 128, 128);
      for (let i = 0; i < 18; i++) {
        x.fillStyle = 'rgba(255,255,250,' + (0.05 + (i % 3) * 0.03) + ')';
        x.fillRect(ox + 4 + i * 7, 128, 3, 128);
      }
      x.fillStyle = 'rgba(245,240,225,0.5)';
      x.fillRect(ox, 126, 128, 5);
    }
    if (k === 2) {
      // a warm lamp and the shape of a shade behind the glass
      const lg = x.createRadialGradient(ox + 92, 92, 4, ox + 92, 92, 60);
      lg.addColorStop(0, 'rgba(255,214,150,0.85)');
      lg.addColorStop(1, 'rgba(255,190,110,0)');
      x.fillStyle = lg;
      x.fillRect(ox, 20, 128, 160);
      x.fillStyle = 'rgba(70,52,36,0.5)';
      x.fillRect(ox + 18, 150, 92, 8);
    }
    if (k === 3) {
      // newspaper taped over the lower panes
      for (const [px, py, pw, ph, a] of [[8, 132, 54, 74, 0.85], [66, 146, 48, 60, 0.8]]) {
        x.fillStyle = `rgba(196,188,166,${a})`;
        x.fillRect(ox + px, py, pw, ph);
        x.fillStyle = 'rgba(40,40,40,0.55)';
        for (let l = 0; l < 7; l++) x.fillRect(ox + px + 4, py + 8 + l * 8, pw - 10 - ((l * 5) % 12), 2);
      }
    }
    // grime in the corners and a general darkening at the foot of the pane
    const vign = x.createRadialGradient(ox + 64, 128, 46, ox + 64, 140, 150);
    vign.addColorStop(0, 'rgba(0,0,0,0)');
    vign.addColorStop(1, 'rgba(8,10,12,0.5)');
    x.fillStyle = vign;
    x.fillRect(ox, 0, 128, H);
    x.fillStyle = 'rgba(10,12,12,0.28)';
    x.fillRect(ox, H - 22, 128, 22);
  }
  return tex(c, false);
}

// ---------- painted joinery ----------
// One flat painted surface with brush drag and chalking, tinted per part by the material's colour. Used for
// sashes, door cases, fascias, bargeboards and shopfront joinery.
export function paintBake(seed = 9) {
  return bakeTile(
    256,
    'paint',
    (u, v) => {
      const drag = fbm(u * 20, v * 0.6, 90, 3, seed + 1);
      const chalk = smooth(0.6, 0.9, fbm(u, v, 3, 4, seed + 2));
      const dirt = smooth(0.5, 0.85, fbm(u * 2, v * 2, 7, 4, seed + 3));
      const col = mulc([0.82, 0.8, 0.74], 0.86 + 0.16 * drag + 0.08 * (0.5 - chalk));
      const h = 0.55 + (drag - 0.5) * 0.05;
      const r = 0.55 + chalk * 0.18 + dirt * 0.16;
      return { col: clampc(mixc(col, [0.3, 0.28, 0.25], dirt * 0.2)), h, r };
    },
    0.6,
  );
}

// ---------- the facade material ----------
// A standard material carrying the bake, patched with the town's lamp light (core.js lit), then with world-space
// macro variation, grime up from the ground and rain wetness. One wall of many pieces thus looks like one wall,
// dark at its foot and darker and glossier where the rain has soaked it.
const FACADE_PARS = `
uniform float uWet;
float fh(vec3 p){ p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float fn3(vec3 x){
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(fh(i), fh(i + vec3(1.0,0.0,0.0)), f.x), mix(fh(i + vec3(0.0,1.0,0.0)), fh(i + vec3(1.0,1.0,0.0)), f.x), f.y),
             mix(mix(fh(i + vec3(0.0,0.0,1.0)), fh(i + vec3(1.0,0.0,1.0)), f.x), mix(fh(i + vec3(0.0,1.0,1.0)), fh(i + vec3(1.0,1.0,1.0)), f.x), f.y), f.z);
}
`;
const FACADE_APPLY = `
{ vec3 fWn = normalize(cross(dFdx(vWp), dFdy(vWp)));
  float fUp = smoothstep(0.15, 0.85, abs(fWn.y));
  float fMac = fn3(vWp * 0.09) * 0.65 + fn3(vWp * 0.31 + 7.3) * 0.35;
  diffuseColor.rgb *= 0.88 + 0.24 * fMac;
  float fVert = 1.0 - fUp;
  float fStreak = fn3(vec3((vWp.x + vWp.z) * 6.0, vWp.y * 0.45, 2.0)) * fn3(vec3((vWp.x + vWp.z) * 19.0, vWp.y * 1.3, 5.0));
  fStreak = smoothstep(0.1, 0.4, fStreak) * fVert;
  diffuseColor.rgb *= 1.0 - fStreak * 0.2;
  // damp and soot rising from the pavement: a wall is darkest where its foot meets the wet ground
  float fFoot = smoothstep(2.1, 0.0, vWp.y) * fVert;
  diffuseColor.rgb *= 1.0 - fFoot * (0.3 + 0.2 * fMac);
  float fLow = smoothstep(0.7, 0.0, vWp.y) * fVert;
  diffuseColor.rgb *= 1.0 - fLow * 0.16;
  diffuseColor.rgb *= 1.0 - uWet * fVert * 0.08;
}
`;
const FACADE_ROUGH = `
{ float fFootW = smoothstep(1.7, 0.0, vWp.y);
  roughnessFactor = mix(roughnessFactor, max(0.18, roughnessFactor * 0.72), uWet * 0.7);
  roughnessFactor = clamp(roughnessFactor - fFootW * 0.1 * uWet, 0.12, 1.0);
}
`;
export function facade(mat, opts = {}) {
  const base = mat.onBeforeCompile;
  const apply = opts.apply !== false, rough = opts.rough !== false;
  mat.onBeforeCompile = (sh) => {
    if (base) base(sh);
    sh.uniforms.uWet = U.uWet;
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + FACADE_PARS);
    if (apply) sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n' + FACADE_APPLY);
    if (rough) sh.fragmentShader = sh.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + FACADE_ROUGH);
  };
  const key = mat.customProgramCacheKey ? mat.customProgramCacheKey() : '';
  mat.customProgramCacheKey = () => 'facade|' + key;
  return mat;
}

// The makes, called once per town build and shared by every front. The seed per material keeps two bakes of the
// same clay from being the same picture.
export function bakeSet(seed0 = 1) {
  return {
    brick: { red: brickBake('red', seed0 + 1), soot: brickBake('soot', seed0 + 2), yellow: brickBake('yellow', seed0 + 3) },
    render: renderBake(seed0 + 4),
    stone: stoneBake(seed0 + 5),
    slate: slateBake(seed0 + 6),
    flags: flagsBake(seed0 + 7),
    setts: settsBake(seed0 + 8),
    asphalt: asphaltBake(seed0 + 9),
    paint: paintBake(seed0 + 10),
    glass: glassAtlas(),
  };
}

export { THREE };
