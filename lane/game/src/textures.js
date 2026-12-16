// Procedural texture library: every surface is painted by code at load time.
// Each material yields an albedo map, a tangent-space normal map and an ORM map
// (R = occlusion, G = roughness, B = metalness).
import { makeNoise, makeRng, clamp, lerp, smoothstep } from './math.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function heightToNormal(height, w, h, strength) {
  const out = new Uint8ClampedArray(w * h * 4);
  const at = (x, y) => height[((y + h) % h) * w + ((x + w) % w)];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = at(x - 1, y - 1), t = at(x, y - 1), tr = at(x + 1, y - 1);
      const l = at(x - 1, y), r = at(x + 1, y);
      const bl = at(x - 1, y + 1), b = at(x, y + 1), br = at(x + 1, y + 1);
      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      // tangent space: +x right, +y up (image y goes down, flip)
      let nx = -dx, ny = dy, nz = 1;
      const il = 1 / Math.hypot(nx, ny, nz);
      nx *= il; ny *= il; nz *= il;
      const i = (y * w + x) * 4;
      out[i] = (nx * 0.5 + 0.5) * 255;
      out[i + 1] = (ny * 0.5 + 0.5) * 255;
      out[i + 2] = (nz * 0.5 + 0.5) * 255;
      out[i + 3] = 255;
    }
  }
  return new ImageData(out, w, h);
}

function heightToAO(height, w, h, radius, strength) {
  const out = new Float32Array(w * h);
  const at = (x, y) => height[((y + h) % h) * w + ((x + w) % w)];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = at(x, y);
      let avg = 0, n = 0;
      for (let k = 1; k <= radius; k += Math.max(1, radius >> 1)) {
        avg += at(x + k, y) + at(x - k, y) + at(x, y + k) + at(x, y - k)
          + at(x + k, y + k) + at(x - k, y - k) + at(x + k, y - k) + at(x - k, y + k);
        n += 8;
      }
      const occ = clamp(1 + (c - avg / n) * strength, 0.25, 1);
      out[y * w + x] = occ;
    }
  }
  return out;
}

// Builds the three maps from a per-pixel shade function returning
// [r, g, b, height, roughness, metalness, aoOptional] with colours 0..1.
function buildMaps(size, shade, opts = {}) {
  const w = size, h = size;
  const albedo = new ImageData(w, h);
  const orm = new ImageData(w, h);
  const height = new Float32Array(w * h);
  const aoIn = opts.ao ? new Float32Array(w * h) : null;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const s = shade(x / w, y / h, x, y);
      const i = (y * w + x) * 4;
      albedo.data[i] = clamp(s[0], 0, 1) * 255;
      albedo.data[i + 1] = clamp(s[1], 0, 1) * 255;
      albedo.data[i + 2] = clamp(s[2], 0, 1) * 255;
      albedo.data[i + 3] = 255;
      height[y * w + x] = s[3];
      orm.data[i] = 255;
      orm.data[i + 1] = clamp(s[4], 0, 1) * 255;
      orm.data[i + 2] = clamp(s[5], 0, 1) * 255;
      orm.data[i + 3] = 255;
      if (aoIn) aoIn[y * w + x] = s[6];
    }
  }
  const normal = heightToNormal(height, w, h, opts.normalStrength ?? 4);
  const ao = opts.ao ? heightToAO(height, w, h, opts.aoRadius ?? 6, opts.aoStrength ?? 2.5) : null;
  if (ao) {
    for (let p = 0; p < w * h; p++) {
      const i = p * 4;
      const auto = ao[p];
      const given = aoIn[p];
      orm.data[i] = clamp(Math.min(auto * 1.0, 1) * lerp(1, given, 0.85), 0.15, 1) * 255;
    }
  }
  return { albedo, normal, orm };
}

// ---------------------------------------------------------------- materials

function materialConcreteWall(noise) {
  const n = noise;
  const fbm = n.fbm;
  const lines = (t, w) => {
    const d = Math.abs(t - Math.round(t));
    return 1 - smoothstep(0, w, d);
  };
  return buildMaps(512, (u, v) => {
    const big = fbm(u * 4, v * 4, 5, 4);
    const med = fbm(u * 16 + 3.1, v * 16 + 1.7, 4, 16);
    const fine = fbm(u * 64, v * 64, 3, 64);
    const grain = n.vnoise(u * 256, v * 256, 256);
    let base = 0.54 + (big - 0.5) * 0.22 + (med - 0.5) * 0.12 + (fine - 0.5) * 0.05 + (grain - 0.5) * 0.025;
    // damp patches and vertical water streaks
    const damp = smoothstep(0.5, 0.72, fbm(u * 3 + 11, v * 3 + 5, 4, 3));
    const streak = smoothstep(0.52, 0.8, fbm(u * 26 + 4, v * 1.1 + 9, 3, 26)) * smoothstep(0.8, 0.1, v);
    base *= 1 - damp * 0.16 - streak * 0.2;
    let r = base * 1.01, g = base * 1.0, b = base * 0.95;
    r *= 1 - streak * 0.04; g *= 1 - streak * 0.07; b *= 1 - streak * 0.09;
    // formwork seams: horizontal bands and vertical joints
    const seamH = lines(v * 2, 0.0045);
    const seamV = lines(u * 3, 0.003);
    const seam = Math.max(seamH, seamV);
    base *= 1 - seam * 0.32;
    r *= 1 - seam * 0.32; g *= 1 - seam * 0.32; b *= 1 - seam * 0.32;
    // tie holes
    let hole = 0;
    for (let ix = 0; ix < 3; ix++) {
      for (let iy = 0; iy < 4; iy++) {
        const cx = (ix + 0.5) / 3, cy = (iy + 0.25) / 4;
        let dx = Math.abs(u - cx), dy = Math.abs(v - cy);
        dx = Math.min(dx, 1 - dx); dy = Math.min(dy, 1 - dy);
        const d = Math.hypot(dx, dy);
        hole = Math.max(hole, 1 - smoothstep(0.003, 0.006, d));
      }
    }
    const hk = 1 - hole * 0.4;
    // faint pitting
    const pit = smoothstep(0.8, 0.9, fbm(u * 70 + 9, v * 70 + 2, 2, 70));
    const height = 0.5 + (med - 0.5) * 0.07 + (fine - 0.5) * 0.05 + (big - 0.5) * 0.04 - seam * 0.22 - hole * 0.25 - pit * 0.05;
    const rough = clamp(0.86 + (med - 0.5) * 0.08 - damp * 0.14 - streak * 0.08, 0.4, 0.98);
    return [r * hk, g * hk, b * hk, height, rough, 0.0];
  }, { normalStrength: 2.4, ao: true, aoStrength: 2.2 });
}

function materialConcreteFloor(noise) {
  const n = noise; const fbm = n.fbm;
  const crackField = (u, v) => {
    // ridged noise creates thin wandering dark lines
    const a = Math.abs(fbm(u * 4 + 13.2, v * 4 + 7.7, 3, 4) - 0.5);
    return 1 - smoothstep(0.0, 0.004, a);
  };
  return buildMaps(512, (u, v) => {
    const big = fbm(u * 3, v * 3, 5, 3);
    const med = fbm(u * 14 + 5, v * 14 + 2, 4, 14);
    const fine = fbm(u * 64, v * 64, 3, 64);
    const grain = n.vnoise(u * 256, v * 256, 256);
    let base = 0.41 + (big - 0.5) * 0.14 + (med - 0.5) * 0.07 + (fine - 0.5) * 0.04 + (grain - 0.5) * 0.025;
    // expansion joints at tile edges and mid tile
    const jx = Math.abs(((u * 2) % 1 + 1) % 1 - 0.0); const jy = Math.abs(((v * 2) % 1 + 1) % 1 - 0.0);
    const jd = Math.min(jx, 1 - jx, jy, 1 - jy);
    const joint = 1 - smoothstep(0.0, 0.005, jd);
    // sparse hairline cracks
    const crack = crackField(u, v) * smoothstep(0.45, 0.62, fbm(u * 2.5 + 4, v * 2.5 + 9, 2, 2.5)) * 0.7;
    base *= 1 - joint * 0.5 - crack * 0.35;
    // oil / water stains: darker and glossier
    const stain = smoothstep(0.56, 0.78, fbm(u * 2.6 + 21, v * 2.6 + 8, 4, 2.6));
    // dust / scuff lighter patches
    const dust = smoothstep(0.55, 0.8, fbm(u * 5 + 2, v * 5 + 12, 3, 5));
    let r = base * 1.03, g = base * 1.0, b = base * 0.95;
    r = lerp(r, r * 0.62, stain); g = lerp(g, g * 0.62, stain); b = lerp(b, b * 0.66, stain);
    r = lerp(r, r * 1.14 + 0.012, dust * 0.6); g = lerp(g, g * 1.12 + 0.012, dust * 0.6); b = lerp(b, b * 1.08 + 0.01, dust * 0.6);
    const height = 0.5 + (med - 0.5) * 0.04 + (fine - 0.5) * 0.03 - joint * 0.45 - crack * 0.18;
    const rough = clamp(0.68 - stain * 0.3 + dust * 0.18 + (med - 0.5) * 0.12, 0.25, 0.97);
    return [r, g, b, height, rough, 0.0];
  }, { normalStrength: 2.6, ao: true, aoStrength: 2.4 });
}

function materialMetalPanel(noise, tint = [1, 1, 1]) {
  const n = noise; const fbm = n.fbm;
  return buildMaps(512, (u, v) => {
    const big = fbm(u * 4 + 1, v * 4 + 2, 4, 4);
    const med = fbm(u * 20 + 7, v * 20 + 3, 4, 20);
    const fine = fbm(u * 90, v * 90, 3, 90);
    const paint = [0.40 * tint[0], 0.43 * tint[1], 0.40 * tint[2]];
    const shade = 1 + (big - 0.5) * 0.22 + (med - 0.5) * 0.10;
    let r = paint[0] * shade, g = paint[1] * shade, b = paint[2] * shade;
    // panel seams: horizontal rows every 1/2 tile, vertical joints staggered
    const row = Math.floor(v * 2);
    const uu = u + (row % 2) * 0.25;
    const dv = Math.abs(v * 2 - Math.round(v * 2)) / 2;
    const du = Math.abs(uu * 2 - Math.round(uu * 2)) / 2;
    const seam = Math.max(1 - smoothstep(0.0, 0.004, dv), 1 - smoothstep(0, 0.004, du));
    // rivets along the horizontal seams only
    let rivet = 0;
    if (dv < 0.03) {
      const rvx = (u * 16) % 1;
      const d = Math.hypot((rvx - 0.5) * (1 / 16), dv);
      rivet = 1 - smoothstep(0.004, 0.007, d);
    }
    // paint chips: small sparse flakes that expose rust
    const chipN = fbm(u * 34 + 31, v * 34 + 17, 4, 34);
    const chipEdge = 0.765 - seam * 0.08;
    const chip = smoothstep(chipEdge, chipEdge + 0.018, chipN);
    const rustN = fbm(u * 60, v * 60, 3, 60);
    const rustCol = [0.23 + rustN * 0.1, 0.11 + rustN * 0.05, 0.06 + rustN * 0.03];
    r = lerp(r, rustCol[0], chip); g = lerp(g, rustCol[1], chip); b = lerp(b, rustCol[2], chip);
    // grime: gentle vertical streaks plus darkening near seams and rivets
    const grime = smoothstep(0.52, 0.85, fbm(u * 22 + 5, v * 1.4 + 1, 3, 22)) * 0.22 + seam * 0.35 + rivet * 0.2;
    r *= 1 - grime * 0.3; g *= 1 - grime * 0.3; b *= 1 - grime * 0.28;
    // a few scratches
    const scr = smoothstep(0.86, 0.92, fbm(u * 5 + 50, v * 140 + 3, 2, 140)) * 0.45;
    r = lerp(r, 0.58, scr); g = lerp(g, 0.59, scr); b = lerp(b, 0.6, scr);
    const height = 0.5 + (med - 0.5) * 0.03 + rivet * 0.18 - seam * 0.3 - chip * 0.04;
    const rough = clamp(0.46 + (med - 0.5) * 0.12 + chip * 0.36 + grime * 0.08, 0.25, 0.95);
    const metal = clamp(chip * 0.55 + rivet * 0.35, 0, 1);
    return [r, g, b, height, rough, metal];
  }, { normalStrength: 2.0, ao: true, aoStrength: 2.4 });
}

function materialMetalPlate(noise) {
  const n = noise; const fbm = n.fbm;
  return buildMaps(512, (u, v) => {
    const big = fbm(u * 4, v * 4, 4, 4);
    const med = fbm(u * 18 + 3, v * 18 + 6, 4, 18);
    const fine = n.vnoise(u * 128, v * 128, 128);
    // diamond tread: two families of staggered raised lozenges on a 16x16 grid
    const gx = u * 16, gy = v * 16;
    const cx = Math.floor(gx), cy = Math.floor(gy);
    const fx = gx - cx - 0.5, fy = gy - cy - 0.5;
    const diag = ((cx + cy) & 1) === 0 ? 1 : -1;
    const rx = fx * Math.SQRT1_2 + fy * Math.SQRT1_2 * diag;
    const ry = -fx * Math.SQRT1_2 * diag + fy * Math.SQRT1_2;
    const loz = (1 - smoothstep(0.16, 0.26, Math.abs(rx) * 1.6 + Math.abs(ry) * 0.7)) * (1 - smoothstep(0.3, 0.45, Math.abs(rx) + Math.abs(ry) * 2.2));
    let base = 0.30 + (big - 0.5) * 0.08 + (med - 0.5) * 0.06 + (fine - 0.5) * 0.03;
    const rust = smoothstep(0.52, 0.72, fbm(u * 9 + 14, v * 9 + 3, 4, 9));
    let r = base * 1.05, g = base * 1.02, b = base * 1.05;
    r = lerp(r, 0.26, rust * 0.75); g = lerp(g, 0.13, rust * 0.75); b = lerp(b, 0.07, rust * 0.75);
    r += loz * 0.07; g += loz * 0.07; b += loz * 0.07;
    // plate seams every half tile
    const dv = Math.abs(v * 2 - Math.round(v * 2)) / 2, du = Math.abs(u * 2 - Math.round(u * 2)) / 2;
    const seam = Math.max(1 - smoothstep(0, 0.007, dv), 1 - smoothstep(0, 0.007, du));
    r *= 1 - seam * 0.5; g *= 1 - seam * 0.5; b *= 1 - seam * 0.5;
    const height = 0.4 + loz * 0.5 + (med - 0.5) * 0.06 - seam * 0.5;
    const rough = clamp(0.42 + (med - 0.5) * 0.2 + rust * 0.45 - loz * 0.12, 0.2, 0.95);
    const metal = clamp(0.85 - rust * 0.6, 0, 1);
    return [r, g, b, height, rough, metal];
  }, { normalStrength: 5.0, ao: true, aoStrength: 2.5 });
}

function materialHazard(noise) {
  const n = noise; const fbm = n.fbm;
  return buildMaps(256, (u, v) => {
    // diagonal stripes, 6 pairs per tile
    const t = (u + v) * 6;
    const stripe = (t - Math.floor(t)) < 0.5 ? 1 : 0;
    const big = fbm(u * 5 + 4, v * 5 + 1, 4, 5);
    const med = fbm(u * 24 + 2, v * 24 + 9, 3, 24);
    const wear = fbm(u * 10 + 30, v * 10 + 12, 4, 10);
    const paintCol = stripe ? [0.72, 0.55, 0.08] : [0.07, 0.07, 0.075];
    let r = paintCol[0] * (0.85 + (big - 0.5) * 0.3 + (med - 0.5) * 0.15);
    let g = paintCol[1] * (0.85 + (big - 0.5) * 0.3 + (med - 0.5) * 0.15);
    let b = paintCol[2] * (0.85 + (big - 0.5) * 0.3 + (med - 0.5) * 0.15);
    const chip = smoothstep(0.60, 0.68, wear);
    r = lerp(r, 0.20, chip); g = lerp(g, 0.19, chip); b = lerp(b, 0.18, chip);
    const height = 0.5 + (med - 0.5) * 0.08 - chip * 0.15;
    const rough = clamp(0.55 + chip * 0.3 + (med - 0.5) * 0.2, 0.2, 0.95);
    return [r, g, b, height, rough, chip * 0.7];
  }, { normalStrength: 3.5, ao: true, aoStrength: 2.5 });
}

function materialPipe(noise) {
  const n = noise; const fbm = n.fbm;
  return buildMaps(256, (u, v) => {
    const big = fbm(u * 3 + 2, v * 6 + 1, 4, 6);
    const med = fbm(u * 12 + 4, v * 24 + 2, 3, 12);
    const rust = smoothstep(0.5, 0.72, fbm(u * 8 + 20, v * 8 + 5, 4, 8));
    // flange bands along v every 1/2
    const dv = Math.abs(v * 2 - Math.round(v * 2)) / 2;
    const band = 1 - smoothstep(0.02, 0.035, dv);
    let base = 0.46 + (big - 0.5) * 0.12 + (med - 0.5) * 0.08;
    let r = base * 1.0, g = base * 1.02, b = base * 1.06;
    r = lerp(r, 0.30, rust * 0.7); g = lerp(g, 0.15, rust * 0.7); b = lerp(b, 0.08, rust * 0.7);
    r += band * 0.06; g += band * 0.06; b += band * 0.06;
    const height = 0.5 + band * 0.3 + (med - 0.5) * 0.1 - rust * 0.08;
    const rough = clamp(0.38 + rust * 0.45 + (med - 0.5) * 0.15, 0.2, 0.95);
    const metal = clamp(0.8 - rust * 0.55, 0, 1);
    return [r, g, b, height, rough, metal];
  }, { normalStrength: 4.0, ao: true, aoStrength: 2.5 });
}

function materialRust(noise) {
  const n = noise; const fbm = n.fbm;
  return buildMaps(256, (u, v) => {
    const big = fbm(u * 5 + 1, v * 5 + 4, 5, 5);
    const med = fbm(u * 22 + 6, v * 22 + 2, 4, 22);
    const fine = fbm(u * 80, v * 80, 2, 80);
    const t = clamp(big * 0.6 + med * 0.4, 0, 1);
    const r = lerp(0.16, 0.42, t) + (fine - 0.5) * 0.1;
    const g = lerp(0.08, 0.21, t) + (fine - 0.5) * 0.05;
    const b = lerp(0.05, 0.10, t) + (fine - 0.5) * 0.03;
    const height = 0.45 + (med - 0.5) * 0.35 + (fine - 0.5) * 0.25;
    const rough = clamp(0.78 + (med - 0.5) * 0.2, 0.5, 1);
    return [r, g, b, height, rough, 0.25];
  }, { normalStrength: 5.0, ao: true, aoStrength: 3.0 });
}

// Neutral grunge texture for tinted/props/simple metal: colour comes from material tint.
function materialGrunge(noise) {
  const n = noise; const fbm = n.fbm;
  return buildMaps(256, (u, v) => {
    const big = fbm(u * 4 + 3, v * 4 + 7, 4, 4);
    const med = fbm(u * 20 + 1, v * 20 + 4, 16, 20);
    const fine = n.vnoise(u * 128, v * 128, 128);
    const b = 0.82 + (big - 0.5) * 0.14 + (med - 0.5) * 0.08 + (fine - 0.5) * 0.03;
    const wear = smoothstep(0.6, 0.8, fbm(u * 12 + 40, v * 12 + 8, 3, 12));
    return [b, b, b, 0.5 + (med - 0.5) * 0.06 + (fine - 0.5) * 0.04, clamp(0.55 + wear * 0.15 + (med - 0.5) * 0.15, 0.25, 1), 0];
  }, { normalStrength: 1.2, ao: false });
}

// Emissive diffuser: frosted plastic with faint bright tubes.
function materialLamp(noise) {
  const w = 128, h = 128;
  const albedo = new ImageData(w, h), normal = new ImageData(w, h), orm = new ImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = x / w, v = y / h;
    const tube = Math.abs(Math.sin(v * Math.PI)); // bright centre lines
    const b = 0.55 + 0.45 * Math.pow(tube, 3);
    const i = (y * w + x) * 4;
    albedo.data[i] = albedo.data[i + 1] = albedo.data[i + 2] = 255;
    albedo.data[i + 3] = 255;
    normal.data[i] = 128; normal.data[i + 1] = 128; normal.data[i + 2] = 255; normal.data[i + 3] = 255;
    orm.data[i] = 255; orm.data[i + 1] = 60; orm.data[i + 2] = 0; orm.data[i + 3] = 255;
  }
  return { albedo, normal, orm };
}

function materialHole() {
  const w = 64, h = 64;
  const albedo = new ImageData(w, h), normal = new ImageData(w, h), orm = new ImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (x + 0.5) / w - 0.5, dy = (y + 0.5) / h - 0.5;
    const r = Math.hypot(dx, dy) * 2; // 0 centre .. 1 edge
    const ang = Math.atan2(dy, dx);
    const rim = 0.42 + 0.05 * Math.sin(ang * 5.0) + 0.03 * Math.sin(ang * 11.0 + 1.0);
    const dark = 1 - smoothstep(rim - 0.1, rim + 0.04, r);
    const halo = (1 - smoothstep(rim, 0.95, r)) * (1 - dark);
    const c = 0.03 + halo * 0.22 + (1 - smoothstep(0.0, r, 0.9)) * 0.03;
    const i = (y * w + x) * 4;
    const vC = clamp(c, 0, 1) * 255;
    albedo.data[i] = vC; albedo.data[i + 1] = vC * 0.95; albedo.data[i + 2] = vC * 0.9; albedo.data[i + 3] = 255;
    normal.data[i] = 128 + dx * 90 * halo; normal.data[i + 1] = 128 - dy * 90 * halo; normal.data[i + 2] = 255; normal.data[i + 3] = 255;
    orm.data[i] = 255; orm.data[i + 1] = (dark * 40 + (1 - dark) * 160); orm.data[i + 2] = 0; orm.data[i + 3] = 255;
  }
  return { albedo, normal, orm };
}

// Dark blued gun steel: brushed streaks, light edge wear, high metalness.
function materialGunmetal(noise) {
  const n = noise; const fbm = n.fbm;
  return buildMaps(256, (u, v) => {
    const big = fbm(u * 5 + 2, v * 5 + 7, 3, 5);
    const brush = fbm(u * 6 + 1, v * 90 + 3, 2, 90);
    const scratch = smoothstep(0.72, 0.86, fbm(u * 3 + 40, v * 60 + 9, 2, 60));
    const wear = smoothstep(0.6, 0.78, fbm(u * 9 + 17, v * 9 + 4, 3, 9));
    let r = 0.155 + (big - 0.5) * 0.05 + (brush - 0.5) * 0.04;
    let g = 0.16 + (big - 0.5) * 0.05 + (brush - 0.5) * 0.04;
    let b = 0.18 + (big - 0.5) * 0.05 + (brush - 0.5) * 0.04;
    r = lerp(r, 0.34, wear * 0.45 + scratch * 0.35); g = lerp(g, 0.35, wear * 0.45 + scratch * 0.35); b = lerp(b, 0.38, wear * 0.45 + scratch * 0.35);
    const height = 0.5 + (brush - 0.5) * 0.05 + scratch * 0.06 + (big - 0.5) * 0.03;
    const rough = clamp(0.30 + (big - 0.5) * 0.1 + brush * 0.08 + wear * 0.25 + scratch * 0.2, 0.15, 0.85);
    const metal = clamp(0.92 - wear * 0.1, 0, 1);
    return [r, g, b, height, rough, metal];
  }, { normalStrength: 1.4, ao: false });
}

// Matte black polymer with fine stipple grain.
function materialPolymer(noise) {
  const n = noise; const fbm = n.fbm;
  return buildMaps(256, (u, v) => {
    const big = fbm(u * 4 + 5, v * 4 + 1, 3, 4);
    const gran = fbm(u * 110 + 2, v * 110 + 7, 2, 110);
    const scuff = smoothstep(0.68, 0.84, fbm(u * 12 + 21, v * 12 + 9, 3, 12));
    const base = 0.085 + (big - 0.5) * 0.025 + (gran - 0.5) * 0.03 + scuff * 0.09;
    const height = 0.5 + (gran - 0.5) * 0.35 + (big - 0.5) * 0.05;
    const rough = clamp(0.60 + (gran - 0.5) * 0.15 - scuff * 0.18 + (big - 0.5) * 0.1, 0.3, 0.9);
    return [base, base * 1.02, base * 1.06, height, rough, 0.0];
  }, { normalStrength: 2.2, ao: false });
}

// Dark tactical glove fabric: woven pattern.
function materialFabric(noise) {
  const n = noise; const fbm = n.fbm;
  return buildMaps(128, (u, v) => {
    const big = fbm(u * 4 + 1, v * 4 + 3, 3, 4);
    const w1 = Math.sin((u + v) * Math.PI * 2 * 24);
    const w2 = Math.sin((u - v) * Math.PI * 2 * 24);
    const weave = (w1 * w2) * 0.5 + 0.5;
    const base = 0.075 + (big - 0.5) * 0.03 + (weave - 0.5) * 0.035;
    const height = 0.5 + (weave - 0.5) * 0.35 + (big - 0.5) * 0.1;
    const rough = clamp(0.88 + (weave - 0.5) * 0.08, 0.6, 1.0);
    return [base, base * 1.03, base * 1.02, height, rough, 0.0];
  }, { normalStrength: 1.4, ao: false });
}

// 5x7 stencil bitmap font for wall signage (drawn from scratch, no fonts).
const FONT5 = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  G: ["01110", "10001", "10000", "10111", "10001", "10001", "01110"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["01110", "00100", "00100", "00100", "00100", "00100", "01110"],
  J: ["00111", "00010", "00010", "00010", "00010", "10010", "01100"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  Q: ["01110", "10001", "10001", "10001", "10101", "10010", "01101"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
  W: ["10001", "10001", "10001", "10101", "10101", "10101", "01010"],
  X: ["10001", "10001", "01010", "00100", "01010", "10001", "10001"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  Z: ["11111", "00001", "00010", "00100", "01000", "10000", "11111"],
  0: ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  1: ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  2: ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  3: ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
  4: ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  5: ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  6: ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  7: ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  8: ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  9: ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  '-': ["00000", "00000", "00000", "11111", "00000", "00000", "00000"],
  ' ': ["00000", "00000", "00000", "00000", "00000", "00000", "00000"],
  '.': ["00000", "00000", "00000", "00000", "00000", "01100", "01100"],
  '/': ["00001", "00010", "00010", "00100", "01000", "01000", "10000"],
};

function materialSign(noise, lines, opts) {
  const w = 128, h = 128;
  const albedo = new ImageData(w, h), normal = new ImageData(w, h), orm = new ImageData(w, h);
  const bg = opts.bg, fg = opts.fg, border = opts.border || fg;
  // rasterise text into a mask
  const mask = new Uint8Array(w * h);
  const lineH = 10; // 7 rows + 3 gap
  const totalH = lines.length * lineH - 3;
  let maxW = 0;
  for (const ln of lines) maxW = Math.max(maxW, ln.length * 6 - 1);
  const scale = Math.max(1, Math.min(4, Math.floor(92 / maxW), Math.floor(84 / totalH)));
  const startY = Math.floor((h - totalH * scale) / 2);
  lines.forEach((ln, li) => {
    const lw = ln.length * 6 * scale - scale;
    let x0 = Math.floor((w - lw) / 2);
    const y0 = startY + li * lineH * scale;
    for (const ch of ln) {
      const g = FONT5[ch] || FONT5[' '];
      for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) {
        if (g[r][c] !== '1') continue;
        for (let dy = 0; dy < scale; dy++) for (let dx = 0; dx < scale; dx++) {
          const px = x0 + c * scale + dx, py = y0 + r * scale + dy;
          if (px >= 0 && px < w && py >= 0 && py < h) mask[py * w + px] = 1;
        }
      }
      x0 += 6 * scale;
    }
  });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = x / w, v = y / h;
    const n1 = noise.fbm(u * 14 + 3, v * 14 + 9, 3, 14);
    const wear = smoothstep(0.56, 0.8, noise.fbm(u * 26 + 11, v * 26 + 2, 3, 26));
    const edge = (x < 4 || y < 4 || x > w - 5 || y > h - 5) ? 1 : 0;
    const inner = (x < 7 || y < 7 || x > w - 8 || y > h - 8) ? 1 : 0;
    const frame = inner && !edge ? (opts.frame !== false ? 1 : 0) : 0;
    const inText = mask[(h - 1 - y) * w + x] && wear < 0.72; // flip vertically: image row 0 maps to v=0 (quad bottom)
    const base = [bg[0], bg[1], bg[2]];
    const bv = 0.85 + (n1 - 0.5) * 0.35;
    let r = base[0] * bv, g = base[1] * bv, b = base[2] * bv;
    const tc = inText ? fg : (frame ? border : null);
    if (tc) { r = tc[0]; g = tc[1]; b = tc[2]; }
    if (wear > 0.5) { const k = (wear - 0.5) * 0.6; r = lerp(r, base[0] * 0.5, k); g = lerp(g, base[1] * 0.5, k); b = lerp(b, base[2] * 0.5, k); }
    const i = (y * w + x) * 4;
    albedo.data[i] = clamp(r, 0, 1) * 255; albedo.data[i + 1] = clamp(g, 0, 1) * 255; albedo.data[i + 2] = clamp(b, 0, 1) * 255; albedo.data[i + 3] = 255;
    const hgt = 0.5 + (inText ? 0.08 : 0) + (n1 - 0.5) * 0.05;
    normal.data[i] = 128; normal.data[i + 1] = 128; normal.data[i + 2] = 255; normal.data[i + 3] = 255;
    orm.data[i] = 255; orm.data[i + 1] = (0.55 + (n1 - 0.5) * 0.2) * 255; orm.data[i + 2] = 0; orm.data[i + 3] = 255;
  }
  return { albedo, normal, orm };
}

const SIGN_DEFS = {
  sign_pump: { lines: ['PUMP BAY 7', 'SECTOR 7'], bg: [0.07, 0.10, 0.12], fg: [0.86, 0.86, 0.82], border: [0.75, 0.55, 0.15] },
  sign_danger: { lines: ['DANGER', 'HIGH PRESSURE'], bg: [0.62, 0.47, 0.07], fg: [0.05, 0.05, 0.05], border: [0.05, 0.05, 0.05] },
  sign_airlock: { lines: ['AIRLOCK A'], bg: [0.08, 0.10, 0.12], fg: [0.86, 0.86, 0.82], border: [0.75, 0.55, 0.15] },
  sign_extract: { lines: ['EXTRACTION'], bg: [0.05, 0.10, 0.07], fg: [0.25, 0.85, 0.42], border: [0.25, 0.85, 0.42] },
  sign_control: { lines: ['CONTROL', 'ROOM'], bg: [0.08, 0.10, 0.12], fg: [0.86, 0.86, 0.82], border: [0.2, 0.55, 0.65] },
};

const MATERIAL_FNS = {
  hole: materialHole,
  ...Object.fromEntries(Object.entries(SIGN_DEFS).map(([k, v]) => [k, (n) => materialSign(n, v.lines, v)])),
  concrete_wall: materialConcreteWall,
  concrete_floor: materialConcreteFloor,
  metal_panel: (n) => materialMetalPanel(n, [0.86, 1.0, 0.92]),
  metal_panel_dark: (n) => materialMetalPanel(n, [0.55, 0.58, 0.62]),
  metal_red: (n) => materialMetalPanel(n, [1.25, 0.5, 0.4]),
  metal_plate: materialMetalPlate,
  hazard: materialHazard,
  pipe: materialPipe,
  rust: materialRust,
  grunge: materialGrunge,
  gunmetal: materialGunmetal,
  polymer: materialPolymer,
  fabric: materialFabric,
  lamp: materialLamp,
};

export function buildMaterialMaps() {
  const noise = makeNoise(1337);
  const out = {};
  for (const [name, fn] of Object.entries(MATERIAL_FNS)) {
    out[name] = fn(noise);
  }
  return out;
}
