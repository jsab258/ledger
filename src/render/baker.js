// Builds: 5.12.5 (C5 left the texture baker out; L04a makes it, part 1 of the street dressed the Saltline way).
// One shader bakes every surface recipe on the graphics card at load (Saltline's method, code note 2.6): target 0
// the albedo, square-root encoded so 8 bits keep the darks; targets 1 and 2 the occlusion with roughness and
// metalness, and the height in 16 bits over two channels. A Sobel pass turns the height into a normal map. The
// two final targets are then copied out and the bake targets, height and all, are freed: what the map town keeps
// is three ordinary textures per recipe. Every recipe is tileable and its uv is in metres (one tile is so many
// metres), so the caller sets the texture's repeat from the tile's size and the surface's own uv scale, and a
// wall, a road and a kerb can share one bake. Sizes follow the quality preset (5.12.7: texture size 512, 1,024,
// 1,024; the hero asphalt goes to 2,048 only on ultra, which this build does not offer). Load time only.
// The recipes are LEDGER's own, written from the line-by-line note's numbers, never Saltline's code: brick,
// paving flags, granite, setts, asphalt, slate, lime render and pebbledash. Painted timber is not here: it is the
// shared paint layer of look.js and grime.js (5.12.5), drawn in world space on the material itself.
// Presentation only: nothing here is game state.
import { THREE } from './core.js';
import { lookNum } from './look.js';

// a hex colour as linear RGB (three's colour management reads hex as sRGB and holds the working space's linear)
const lin = (c) => {
  const k = new THREE.Color(c);
  return new THREE.Vector3(k.r, k.g, k.b);
};
// The recipe numbers live in data/look.json (one home for the look's numbers; B-112); a missing row is a fault.
const N = (id) => lookNum(id);

// 5.12.7: the preset's texture size, the same ladder the rest of the look uses.
export function bakeSize(quality) {
  return quality === 'low' ? N('look.bake_size_low') : quality === 'medium' ? N('look.bake_size_medium') : N('look.bake_size_high');
}

// ---------- the shader, shared by every recipe ----------
const COMMON = `
precision highp float;
layout(location = 0) out vec4 oOut0;
layout(location = 1) out vec4 oOut1;
layout(location = 2) out vec4 oOut2;

uniform vec2 uTile;
uniform float uSeed;
uniform int uRecipe;
uniform vec3 uPal0;
uniform vec3 uPal1;
uniform vec3 uPal2;
uniform vec3 uPal3;
uniform vec3 uMortar;
uniform vec4 uP;
uniform vec4 uQ;
in vec2 vUv;

float clamp01(float v) { return clamp(v, 0.0, 1.0); }
float invSS(float a, float b, float x) { return 1.0 - smoothstep(a, b, x); }
float wrapCell(float v, float n) { return mod(v, max(n, 1.0)); }

// PCG-style hash: a tileable lattice needs a hash that folds, so lattice and cell indices are taken modulo the
// cell count before this is called (Saltline's shared noise toolkit, its own code rewritten).
float h21(vec2 p, float s) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031 + s * vec3(0.13, 0.17, 0.19));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
// value noise on a periodic lattice: one repeat over the tile
float vnoise(vec2 p, vec2 per, float s) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = h21(mod(i, per), s);
  float b = h21(mod(i + vec2(1.0, 0.0), per), s);
  float c = h21(mod(i + vec2(0.0, 1.0), per), s);
  float d = h21(mod(i + vec2(1.0, 1.0), per), s);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p, vec2 per, int oct, float s) {
  float sum = 0.0, amp = 0.5, norm = 0.0;
  vec2 q = p, pe = per;
  for (int i = 0; i < 6; i++) {
    if (i >= oct) break;
    sum += amp * vnoise(q, pe, s + float(i) * 7.31);
    norm += amp;
    q *= 2.0;
    pe *= 2.0;
    amp *= 0.5;
  }
  return sum / max(norm, 1e-4);
}
// Voronoi F1, F2 and a cell id on a periodic lattice (Saltline's aggregate, rewritten): return is (F1, F2, id)
vec3 voro(vec2 p, float cells, float s) {
  p *= cells;
  vec2 ip = floor(p), fp = fract(p);
  float f1 = 9.0, f2 = 9.0, id = 0.0;
  for (int y = -1; y <= 1; y++)
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 wc = mod(ip + g, vec2(cells));
      vec2 jit = vec2(h21(wc, s), h21(wc + 17.0, s + 3.1));
      vec2 r = g + jit - fp;
      float d = dot(r, r);
      if (d < f1) { f2 = f1; f1 = d; id = h21(wc + 41.0, s + 8.7); }
      else if (d < f2) { f2 = d; }
    }
  return vec3(sqrt(f1), sqrt(f2), id);
}
// the rounded edge of a cell: a face begins to stand proud this far inside the joint, so every edge catches light
float faceOf(float dx, float dy, float rnd) {
  return smoothstep(0.0, rnd, min(dx, dy));
}
struct Surf { vec3 alb; float rough; float metal; float ao; float h; };

// Late-Victorian brick, stretcher bond (the brief allows Flemish or stretcher): ten bricks across, courses of
// 86 mm (5.3.1's dated-photograph prior), 10 mm joints. Per-brick colour and grain, mortar with noise, soot and
// rain wash streaks. uP: pitch, course, joint, per-brick colour spread; uQ: soot, wash.
Surf surfBrick(vec2 uv) {
  Surf s;
  vec2 m = uv * uTile;
  float rows = floor(uTile.y / uP.y + 0.5);
  float rowF = m.y / uP.y, row = floor(rowF), fy = rowF - row;
  float wr = wrapCell(row, rows);
  float colF = (m.x + mod(row, 2.0) * 0.5 * uP.x) / uP.x;
  float col = floor(colF), fx = colF - col;
  float wc = wrapCell(col, floor(uTile.x / uP.x + 0.5));
  float dx = min(fx, 1.0 - fx) * uP.x - uP.z * 0.5;
  float dy = min(fy, 1.0 - fy) * uP.y - uP.z * 0.5;
  float e = min(dx, dy);
  float face = faceOf(dx, dy, 0.0035);
  float id = h21(vec2(wc, wr), uSeed);
  float id2 = h21(vec2(wc, wr) + 5.0, uSeed + 11.3);
  vec3 bc = id < 0.45 ? uPal0 : (id < 0.8 ? uPal1 : uPal2);
  bc = mix(bc, uPal3, step(0.94, id2) * 0.6);
  float grain = fbm(uv, vec2(64.0), 4, uSeed + 5.0);
  bc *= 0.93 + 0.14 * grain;
  bc *= 1.0 + (id2 - 0.5) * uP.w;
  float mn = fbm(uv, vec2(90.0), 3, uSeed + 9.0);
  vec3 mc = uMortar * (0.8 + 0.4 * mn);
  // soot and weather settle in broad masses across several bricks, never in fine streaks that read as a stretched
  // picture on a gable seen at a grazing angle (the critique of o6-1990-02)
  float soot = smoothstep(0.42, 0.72, fbm(vec2(uv.x * 3.0, uv.y * 1.4), vec2(3.0, 2.0), 4, uSeed + 21.0)) * uQ.x;
  float wash = smoothstep(0.5, 0.8, fbm(vec2(uv.x * 5.0, uv.y * 1.8), vec2(5.0, 2.0), 3, uSeed + 33.0)) * uQ.y;
  float chip = step(0.88, id2) * invSS(0.004, 0.02, e) * face;
  s.alb = mix(mc, bc, face);
  s.alb = mix(s.alb, bc * 1.25, chip * 0.7);
  s.alb *= 1.0 - soot * 0.45;
  s.alb *= 1.0 + wash * 0.12;
  // the mortar's own shadow: a brick stands 4 mm proud of its joint, and the joint's edge is where the soot sits
  s.alb *= 1.0 - 0.28 * invSS(0.0, 0.012, e) * face;
  float mortarH = 0.22 + 0.08 * mn;
  s.h = mix(mortarH, 1.0 + 0.04 * grain, face) - chip * 0.35;
  s.h *= 0.9 + 0.1 * smoothstep(0.0, 0.006, e);
  s.ao = mix(0.42, 1.0, smoothstep(0.0, 0.05, e)) * (0.85 + 0.15 * grain);
  s.rough = mix(0.95, 0.84, face) + 0.04 * (mn - 0.5);
  s.metal = 0.0;
  return s;
}

// Paving flags, 600 by 600 and 600 by 900 mm (the brief's sizes; 5.3.1's photographs win on shape), six courses
// of 600 mm to the tile, each row laid in one size and staggered off the row below, so no joint runs on through
// the street. Worn edges, a few cracked, a few patched, dirt in the joints. uP: short, long, joint, rows; uQ:
// cracked share, patched share.
Surf surfFlags(vec2 uv) {
  Surf s;
  vec2 m = uv * uTile;
  float rows = uP.w, course = uTile.y / rows;
  float rowF = m.y / course, row = floor(rowF), fy = rowF - row;
  float wr = wrapCell(row, rows);
  float w = h21(vec2(wr, 1.0), uSeed) < 0.5 ? uP.x : uP.y;
  float shift = (mod(row, 2.0) + (h21(vec2(wr, 3.0), uSeed + 4.0) < 0.3 ? 0.5 : 0.0)) * 0.5 * w;
  float colF = (m.x + shift) / w, col = floor(colF), fx = colF - col;
  float wc = wrapCell(col, floor(uTile.x / w + 0.5));
  float dx = min(fx, 1.0 - fx) * w - uP.z * 0.5;
  float dy = min(fy, 1.0 - fy) * course - uP.z * 0.5;
  float e = min(dx, dy);
  float face = faceOf(dx, dy, 0.005);
  float id = h21(vec2(wc, wr) + 3.0, uSeed + 2.0);
  float id2 = h21(vec2(wc, wr) + 9.0, uSeed + 8.0);
  vec3 fc = id < 0.4 ? uPal0 : (id < 0.7 ? uPal1 : (id < 0.9 ? uPal2 : uPal3));
  // one flag to the next varies in its own tone, so the pavement never resolves to one even grid
  fc *= 0.9 + 0.2 * id2;
  fc *= 0.86 + 0.28 * fbm(uv, vec2(40.0), 4, uSeed + 13.0);
  // a damp patch spans several flags, so the pavement's grid is broken up by the weather, not only by the stones
  float damp = smoothstep(0.6, 0.84, fbm(uv, vec2(4.0), 3, uSeed + 41.0));
  fc *= 1.0 - damp * 0.2;
  float cracked = step(id2, uQ.x);
  float crack = cracked * invSS(0.0, 0.022, abs(fy - 0.55 + 0.16 * sin(fx * 9.0 + id * 11.0))) * smoothstep(0.08, 0.2, fx) * invSS(0.8, 0.92, fx) * face;
  float patched = step(id2, uQ.y) * (1.0 - cracked);
  patched *= smoothstep(0.12, 0.18, fx) * invSS(0.82, 0.88, fx) * smoothstep(0.12, 0.18, fy) * invSS(0.82, 0.88, fy);
  fc = mix(fc, uPal3 * 0.82, patched * 0.65);
  float dn = fbm(uv, vec2(90.0), 3, uSeed + 27.0);
  vec3 jc = uMortar * (0.55 + 0.5 * dn) * (0.7 + 0.5 * invSS(0.0, 0.05, e));
  s.alb = mix(jc, fc, face);
  s.alb *= 1.0 - 0.22 * invSS(0.0, 0.015, e) * face;
  s.alb *= 1.0 - crack * 0.45;
  // years of boots wear the arris pale and bright, which is the line that reads at distance
  s.alb = mix(s.alb, s.alb * 1.42 + 0.035, face * invSS(0.0, 0.03, e) * 0.7);
  float crown = 1.0 - pow(2.0 * max(abs(fx - 0.5), abs(fy - 0.5)), 1.5);
  s.h = mix(0.2 + 0.1 * dn, 0.78 + 0.14 * crown + 0.1 * fbm(uv, vec2(70.0), 3, uSeed + 3.0), face);
  s.h -= crack * 0.16;
  s.h -= patched * 0.05;
  s.ao = mix(0.45, 1.0, smoothstep(0.0, 0.06, e)) * (0.9 + 0.1 * dn);
  s.rough = mix(0.96, 0.86, face);
  s.metal = 0.0;
  return s;
}

// Granite: the quay's cope, its wall and the kerb stones take one ashlar recipe, 600 mm courses, 1.2 m blocks, a
// 6 mm joint, a split face of two speckle scales and a coarse wash of tone, a chip here and there. uP: course,
// block, joint, 0.
Surf surfGranite(vec2 uv) {
  Surf s;
  vec2 m = uv * uTile;
  float rows = floor(uTile.y / uP.x + 0.5);
  float rowF = m.y / uP.x, row = floor(rowF), fy = rowF - row;
  float wr = wrapCell(row, rows);
  float colF = (m.x + mod(row, 2.0) * 0.5 * uP.y) / uP.y;
  float col = floor(colF), fx = colF - col;
  float wc = wrapCell(col, floor(uTile.x / uP.y + 0.5));
  float dx = min(fx, 1.0 - fx) * uP.y - uP.z * 0.5;
  float dy = min(fy, 1.0 - fy) * uP.x - uP.z * 0.5;
  float e = min(dx, dy);
  float face = faceOf(dx, dy, 0.004);
  float id = h21(vec2(wc, wr), uSeed);
  float id2 = h21(vec2(wc, wr) + 7.0, uSeed + 4.0);
  vec3 gc = mix(uPal0, uPal1, id) * (0.9 + 0.2 * id2);
  float sp1 = fbm(uv, vec2(220.0), 3, uSeed + 6.0);
  float sp2 = fbm(uv, vec2(60.0), 4, uSeed + 17.0);
  gc *= 0.8 + 0.4 * (sp1 * 0.55 + sp2 * 0.45);
  gc = mix(gc, uPal2, step(0.93, id2) * 0.5);
  vec3 jc = uMortar * (0.7 + 0.4 * fbm(uv, vec2(85.0), 3, uSeed + 29.0));
  s.alb = mix(jc, gc, face);
  float chip = step(0.9, id2) * invSS(0.004, 0.02, e) * face;
  s.alb = mix(s.alb, uPal3, chip * 0.6);
  s.h = mix(0.28 + 0.08 * sp2, 0.9 + 0.1 * sp1, face) - chip * 0.2;
  s.h *= 0.9 + 0.1 * smoothstep(0.0, 0.008, e);
  s.ao = mix(0.6, 1.0, smoothstep(0.0, 0.04, e));
  s.rough = mix(0.94, 0.78, face);
  s.metal = 0.0;
  return s;
}

// Granite kerb stones: one course of 900 mm stones, 300 mm high, an 8 mm joint, the top edge chamfered and the
// face split like the quay's granite. The kerb's upright face is a curtain whose uv is metres along over 2 and
// metres up, so its repeat is set apart from the quay's. uP: stone, height, joint, 0.
Surf surfKerb(vec2 uv) {
  Surf s;
  vec2 m = uv * uTile;
  float h = uP.y;
  float row = floor(m.y / h);
  float fy = m.y / h - row;
  float colF = (m.x + mod(row, 2.0) * 0.5 * uP.x) / uP.x;
  float col = floor(colF), fx = colF - col;
  float wc = wrapCell(col, floor(uTile.x / uP.x + 0.5));
  float dx = min(fx, 1.0 - fx) * uP.x - uP.z * 0.5;
  float dy = min(fy, 1.0 - fy) * h - uP.z * 0.5;
  float e = min(dx, dy);
  float face = faceOf(dx, dy, 0.005);
  float id = h21(vec2(wc, row), uSeed);
  float id2 = h21(vec2(wc, row) + 31.0, uSeed + 5.0);
  vec3 gc = mix(uPal0, uPal1, id) * (0.9 + 0.2 * id2);
  gc *= 0.82 + 0.36 * fbm(uv, vec2(170.0), 3, uSeed + 9.0);
  // the chamfer along the stone's top edge catches the light
  float chamfer = invSS(0.012, 0.03, h - m.y + (uTile.y - h) * row);
  vec3 jc = uMortar * (0.6 + 0.3 * fbm(uv, vec2(70.0), 2, uSeed + 23.0));
  s.alb = mix(jc, gc, face);
  s.alb *= 1.0 + chamfer * 0.12;
  s.h = mix(0.18, 0.9 + 0.05 * fbm(uv, vec2(200.0), 2, uSeed + 2.0), face);
  s.h -= chamfer * 0.12;
  s.ao = mix(0.55, 1.0, smoothstep(0.0, 0.03, e));
  s.rough = mix(0.93, 0.8, face);
  s.metal = 0.0;
  return s;
}

// Granite setts in the gutter and on the foot-only ways: 100 mm setts, 12 mm joints, domed tops, dirt in the
// joints, worn rims. uP: sett, joint, rows, 0.
Surf surfSetts(vec2 uv) {
  Surf s;
  vec2 m = uv * uTile;
  float rows = uP.z, course = uTile.y / rows;
  float rowF = m.y / course, row = floor(rowF), fy = rowF - row;
  float wr = wrapCell(row, rows);
  float colF = (m.x + mod(row, 2.0) * 0.5 * uP.x) / uP.x;
  float col = floor(colF), fx = colF - col;
  float wc = wrapCell(col, floor(uTile.x / uP.x + 0.5));
  float dx = min(fx, 1.0 - fx) * uP.x - uP.y * 0.5;
  float dy = min(fy, 1.0 - fy) * course - uP.y * 0.5;
  float e = min(dx, dy);
  float face = faceOf(dx, dy, 0.004);
  float id = h21(vec2(wc, wr), uSeed);
  float id2 = h21(vec2(wc, wr) + 13.0, uSeed + 6.0);
  vec3 gc = mix(uPal0, uPal1, id);
  gc = mix(gc, uPal2, step(0.85, id2) * 0.6);
  gc *= 0.82 + 0.36 * fbm(uv, vec2(180.0), 3, uSeed + 2.0);
  float damp = smoothstep(0.58, 0.84, fbm(uv, vec2(3.0), 3, uSeed + 37.0));
  gc *= 1.0 - damp * 0.22;
  float dn = fbm(uv, vec2(120.0), 3, uSeed + 19.0);
  vec3 jc = uMortar * (0.62 + 0.38 * dn);
  s.alb = mix(jc, gc, face);
  s.alb *= 1.0 + invSS(0.0, 0.02, e) * 0.08 * face;
  // one sett in nine sits a little proud or sunk, so the field never resolves to one regular grid at distance
  float sit = (id2 - 0.5) * 0.1 * face;
  float dome = 1.0 - pow(2.0 * max(abs(fx - 0.5), abs(fy - 0.5)), 2.0);
  s.h = mix(0.2 + 0.08 * dn, 0.75 + 0.2 * dome, face) + sit;
  s.ao = mix(0.5, 1.0, smoothstep(0.0, 0.04, e)) * (0.92 + 0.08 * dn);
  s.rough = mix(0.95, 0.82, face);
  s.metal = 0.0;
  return s;
}

// Road tarmac (Saltline's asphalt, code note 2.6): two Voronoi layers of aggregate, 110 and 230 cells to the 2 m
// tile, a matrix of fines and bitumen, a crack sealant band, oil and patch stains, and the palest ghost of worn
// paint. The tile is 2 m, as the note's, so the aggregate stays crisp; the large-scale patches of a real trench
// are the material's world-space macro row (grime.js), never drawn into a tile that would repeat them every 2 m,
// and the street part lays the road's actual markings. uP: cells low, cells high, roughness, 0; uQ: paint ghost.
Surf surfAsphalt(vec2 uv) {
  Surf s;
  vec3 v1 = voro(uv, uP.x, uSeed);
  vec3 v2 = voro(uv, uP.y, uSeed + 3.7);
  float stones = smoothstep(0.015, 0.07, v1.y - v1.x);
  float fines = smoothstep(0.01, 0.04, v2.y - v2.x);
  float mid = fbm(uv, vec2(24.0), 4, uSeed + 5.0);
  float broad = fbm(uv, vec2(3.0), 3, uSeed + 7.0);
  vec3 base = uPal0 * (0.78 + 0.44 * mid) * (0.9 + 0.2 * broad);
  vec3 stone = mix(uPal1, uPal2, v1.z) * (0.9 + 0.2 * v2.z);
  vec3 col = mix(base, stone, stones * 0.45 + fines * 0.15);
  float stain = smoothstep(0.55, 0.84, fbm(uv, vec2(5.0), 4, uSeed + 11.0));
  col *= 1.0 - stain * 0.25;
  float seamY = 0.36 + 0.06 * fbm(vec2(uv.x * 4.0, 1.0), vec2(4.0, 1.0), 2, uSeed + 2.0);
  float seam = invSS(0.006, 0.02, abs(uv.y - seamY));
  col *= 1.0 + seam * 0.05;
  // a trench patched over: its fill is a shade off and its sealant edge a shade darker
  float trench = smoothstep(0.02, 0.05, uv.y - 0.58) * invSS(0.72, 0.75, uv.y) * smoothstep(0.06, 0.09, uv.x) * invSS(0.9, 0.94, uv.x);
  col *= 1.0 - trench * 0.06;
  seam += trench * smoothstep(0.03, 0.0, min(min(abs(uv.y - 0.58), abs(uv.y - 0.72)), min(abs(uv.x - 0.06), abs(uv.x - 0.94)))) * 0.5;
  float paint = smoothstep(0.72, 0.8, fbm(uv, vec2(2.0), 3, uSeed + 31.0)) * uQ.x;
  col = mix(col, uPal3, paint * 0.5);
  s.alb = col;
  s.h = 0.34 + 0.42 * stones + 0.2 * fines + 0.12 * mid + 0.08 * broad + seam * 0.04 - stain * 0.03;
  s.ao = 0.72 + 0.28 * (1.0 - stones * 0.6);
  s.rough = uP.z + 0.04 * (mid - 0.5) - seam * 0.06;
  s.metal = 0.0;
  return s;
}

// Welsh slate: 200 mm courses, 300 mm slates, staggered, each course's bottom edge standing over the one below,
// a dark blue-grey with a slate's own variation and a little moss and lichen. uP: course, slate width, joint, 0.
Surf surfSlate(vec2 uv) {
  Surf s;
  vec2 m = uv * uTile;
  float rows = floor(uTile.y / uP.x + 0.5);
  float rowF = m.y / uP.x, row = floor(rowF), fy = rowF - row;
  float wr = wrapCell(row, rows);
  float colF = (m.x + mod(row, 2.0) * 0.5 * uP.y) / uP.y;
  float col = floor(colF), fx = colF - col;
  float wc = wrapCell(col, floor(uTile.x / uP.y + 0.5));
  float dx = min(fx, 1.0 - fx) * uP.y - uP.z * 0.5;
  float dy = min(fy, 1.0 - fy) * uP.x - uP.z * 0.5;
  float e = min(dx, dy);
  float face = faceOf(dx, dy, 0.003);
  float id = h21(vec2(wc, wr), uSeed);
  float id2 = h21(vec2(wc, wr) + 23.0, uSeed + 7.0);
  vec3 sc = mix(uPal0, uPal1, id);
  sc = mix(sc, uPal2, step(0.9, id2) * 0.7);
  sc *= 0.9 + 0.2 * fbm(uv, vec2(90.0), 3, uSeed + 12.0);
  // the course above laps over the top of this one: a dark line there separates the rows
  sc *= 1.0 - 0.22 * smoothstep(0.86, 1.0, fy);
  float moss = smoothstep(0.62, 0.86, fbm(uv, vec2(26.0), 4, uSeed + 15.0)) * invSS(0.0, 0.35, fy);
  sc = mix(sc, uPal3, moss * 0.45);
  vec3 jc = uMortar * (0.5 + 0.3 * fbm(uv, vec2(80.0), 2, uSeed + 21.0));
  s.alb = mix(jc, sc, face);
  s.alb *= 1.0 + invSS(0.0, 0.02, e) * 0.06 * face;
  s.h = mix(0.12, 0.4 + 0.6 * (0.3 + 0.7 * fy), face);
  s.h *= 0.92 + 0.08 * smoothstep(0.0, 0.01, e);
  s.ao = mix(0.35, 1.0, smoothstep(0.0, 0.035, e)) * (0.92 + 0.08 * fy);
  s.rough = mix(0.92, 0.72, face);
  s.metal = 0.0;
  return s;
}

// Lime render: a trowelled coat with its own mottling, the arcs of the float, a patch repaired a shade off, hair
// cracks and vertical rain staining. uP: stain, 0, 0, 0. Staining under a sill needs the sill; the fronts part
// places its own streak decals there, and this recipe carries the general weather.
Surf surfRender(vec2 uv) {
  Surf s;
  float n = fbm(uv, vec2(8.0), 5, uSeed + 2.0);
  float arcs = fbm(vec2(uv.x * 4.0 + uv.y * 6.0, uv.y * 9.0), vec2(6.0, 9.0), 3, uSeed + 8.0);
  vec3 col = uPal0 * (0.9 + 0.16 * n + 0.05 * (arcs - 0.5));
  vec3 vv = voro(uv, 6.0, uSeed + 4.0);
  float crack = invSS(0.0, 0.02, vv.y - vv.x) * 0.5;
  float repair = smoothstep(0.56, 0.6, fbm(uv, vec2(2.5), 3, uSeed + 17.0));
  col = mix(col, uPal1 * (0.9 + 0.2 * n), repair * 0.7);
  float stain = smoothstep(0.58, 0.9, fbm(vec2(uv.x * 15.0, uv.y * 1.2), vec2(15.0, 2.0), 4, uSeed + 25.0)) * uP.x;
  col *= 1.0 - stain * 0.22 - crack * 0.2;
  s.alb = col;
  s.h = 0.55 + 0.08 * n - crack * 0.2 + repair * 0.03;
  s.ao = 0.85 + 0.15 * n;
  s.rough = 0.95;
  s.metal = 0.0;
  return s;
}

// Pebbledash: lime render thrown with grit, each stone a dome with its own tone under a coat of paint, shadow
// between the stones, a wash of weather over all. uP: cells, stain, 0, 0.
Surf surfDash(vec2 uv) {
  Surf s;
  vec3 v = voro(uv, uP.x, uSeed + 6.0);
  float gap = v.y - v.x;
  float dash = invSS(0.04, 0.16, gap);
  float n = fbm(uv, vec2(9.0), 4, uSeed + 14.0);
  vec3 stone = mix(uPal1, uPal2, v.z) * (0.85 + 0.3 * v.z);
  vec3 col = mix(uPal0 * (0.88 + 0.2 * n), stone, dash * 0.75);
  float stain = smoothstep(0.58, 0.9, fbm(vec2(uv.x * 14.0, uv.y * 1.1), vec2(14.0, 2.0), 4, uSeed + 27.0)) * uP.y;
  col *= 1.0 - stain * 0.2;
  s.alb = col;
  s.h = 0.25 + 0.75 * dash + 0.06 * n;
  s.ao = mix(0.45, 1.0, smoothstep(0.0, 0.12, gap));
  s.rough = 0.94;
  s.metal = 0.0;
  return s;
}

Surf surface(vec2 uv) {
  if (uRecipe == 0) return surfBrick(uv);
  if (uRecipe == 1) return surfFlags(uv);
  if (uRecipe == 2) return surfGranite(uv);
  if (uRecipe == 3) return surfSetts(uv);
  if (uRecipe == 4) return surfAsphalt(uv);
  if (uRecipe == 5) return surfSlate(uv);
  if (uRecipe == 6) return surfRender(uv);
  if (uRecipe == 8) return surfKerb(uv);
  return surfDash(uv);
}
`;

const VERT = `
precision highp float;
in vec3 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;
// pass 1: the albedo (square-root encoded) and the occlusion, roughness and metalness; the height in 16 bits
// over two channels of target 2 (Saltline's method, code note 2.6)
const FRAG_SURFACE = COMMON + `
uniform float uAO;
void main() {
  Surf s = surface(vUv);
  vec3 col = clamp(s.alb, 0.0, 1.0) * mix(1.0, clamp(s.ao, 0.0, 1.0), uAO);
  oOut0 = vec4(sqrt(col), 1.0);
  oOut1 = vec4(clamp(s.ao, 0.0, 1.0), clamp(s.rough, 0.03, 1.0), clamp(s.metal, 0.0, 1.0), 1.0);
  float v = floor(clamp(s.h, 0.0, 1.0) * 65535.0 + 0.5);
  oOut2 = vec4(floor(v / 256.0) / 255.0, mod(v, 256.0) / 255.0, 0.0, 1.0);
}
`;
// the Sobel pass: the height's slope, as a tangent-space normal map (green up the v axis, three's convention)
const FRAG_SOBEL = `
precision highp float;
layout(location = 0) out vec4 oOut0;
uniform sampler2D uHeight;
uniform vec2 uTexel;
uniform float uStrength;
in vec2 vUv;
float hOf(vec2 uv) {
  vec2 p = texture(uHeight, clamp(uv, uTexel * 0.5, vec2(1.0) - uTexel * 0.5)).rg;
  float v = floor(p.r * 255.0 + 0.5) * 256.0 + floor(p.g * 255.0 + 0.5);
  return v / 65535.0;
}
void main() {
  vec2 e = uTexel;
  float tl = hOf(vUv + vec2(-e.x, e.y)), tc = hOf(vUv + vec2(0.0, e.y)), tr = hOf(vUv + vec2(e.x, e.y));
  float ml = hOf(vUv + vec2(-e.x, 0.0)), mr = hOf(vUv + vec2(e.x, 0.0));
  float bl = hOf(vUv + vec2(-e.x, -e.y)), bc = hOf(vUv + vec2(0.0, -e.y)), br = hOf(vUv + vec2(e.x, -e.y));
  float dx = (tr + 2.0 * mr + br) - (tl + 2.0 * ml + bl);
  float dy = (tl + 2.0 * tc + tr) - (bl + 2.0 * bc + br);
  vec3 n = normalize(vec3(-dx * uStrength, -dy * uStrength, 1.0));
  oOut0 = vec4(n * 0.5 + 0.5, 1.0);
}
`;
// the copy: the bake's own three-picture target is temporary (the height is not needed once the normal map is
// made), so the two pictures that stay are copied into a two-picture target and the bake target is freed
const FRAG_COPY = `
precision highp float;
layout(location = 0) out vec4 oOut0;
layout(location = 1) out vec4 oOut1;
uniform sampler2D uA;
uniform sampler2D uO;
in vec2 vUv;
void main() {
  oOut0 = texture(uA, vUv);
  oOut1 = texture(uO, vUv);
}
`;

// ---------- recipes ----------
// The tile sizes are derived from the rows so the pattern closes exactly on itself: ten brick pitches across,
// 28 courses up, six flag courses, sixteen setts, and so on. Each recipe also names its Sobel strength.
const RECIPES = {
  brick: {
    id: 0,
    tile: () => [10 * N('look.bake_brick_pitch_mm') / 1000, N('look.bake_brick_courses') * N('look.brick_course_mm') / 1000],
    p: () => new THREE.Vector4(N('look.bake_brick_pitch_mm') / 1000, N('look.brick_course_mm') / 1000, N('look.bake_brick_joint_mm') / 1000, N('look.bake_brick_face_variation')),
    q: () => new THREE.Vector4(N('look.bake_brick_soot'), N('look.bake_brick_wash'), 0, 0),
    strength: () => N('look.bake_normal_brick'),
    mortar: '#6b6257',
    palette: ['#7c4030', '#8a4d3a', '#6b382c', '#94573f'],
  },
  flags: {
    id: 1,
    tile: () => [4 * N('look.bake_flag_long_mm') / 1000, N('look.bake_flag_rows') * N('look.bake_flag_short_mm') / 1000],
    p: () => new THREE.Vector4(N('look.bake_flag_short_mm') / 1000, N('look.bake_flag_long_mm') / 1000, N('look.bake_flag_joint_mm') / 1000, N('look.bake_flag_rows')),
    q: () => new THREE.Vector4(N('look.bake_flag_cracked'), N('look.bake_flag_patched'), 0, 0),
    strength: () => N('look.bake_normal_flags'),
    mortar: '#413f3a',
    palette: ['#5c5a54', '#6d6b65', '#4e4d48', '#77756e'],
  },
  granite: {
    id: 2,
    tile: () => [N('look.bake_granite_tile_m'), N('look.bake_granite_tile_m')],
    p: () => new THREE.Vector4(N('look.bake_granite_course_mm') / 1000, N('look.bake_granite_block_mm') / 1000, N('look.bake_granite_joint_mm') / 1000, 0),
    q: () => new THREE.Vector4(0, 0, 0, 0),
    strength: () => N('look.bake_normal_granite'),
    mortar: '#4a4945',
    palette: ['#565a5c', '#4b4e51', '#63666a', '#737572'],
  },
  kerb: {
    id: 8,
    tile: () => [(2 * N('look.bake_kerb_stone_mm')) / 1000, N('look.bake_kerb_height_mm') / 1000],
    p: () => new THREE.Vector4(N('look.bake_kerb_stone_mm') / 1000, N('look.bake_kerb_height_mm') / 1000, N('look.bake_kerb_joint_mm') / 1000, 0),
    q: () => new THREE.Vector4(0, 0, 0, 0),
    strength: () => N('look.bake_normal_kerb'),
    mortar: '#3f3e3a',
    palette: ['#5a5d5e', '#4e5153', '#66696a', '#74766f'],
  },
  setts: {
    id: 3,
    tile: () => [N('look.bake_setts_tile_m'), N('look.bake_setts_tile_m')],
    p: () => new THREE.Vector4(N('look.bake_sett_mm') / 1000, N('look.bake_sett_joint_mm') / 1000, Math.round(N('look.bake_setts_tile_m') / (N('look.bake_sett_mm') / 1000)), 0),
    q: () => new THREE.Vector4(0, 0, 0, 0),
    strength: () => N('look.bake_normal_setts'),
    mortar: '#57554f',
    palette: ['#565a5b', '#606364', '#4b4f51', '#6b6c67'],
  },
  asphalt: {
    id: 4,
    tile: () => [N('look.bake_asphalt_tile_m'), N('look.bake_asphalt_tile_m')],
    p: () => new THREE.Vector4(N('look.bake_asphalt_cells')[0], N('look.bake_asphalt_cells')[1], N('look.bake_asphalt_roughness'), 0),
    q: () => new THREE.Vector4(N('look.bake_asphalt_paint'), 0, 0, 0),
    strength: () => N('look.bake_normal_asphalt'),
    mortar: '#000000',
    palette: ['#353739', '#6b6d6e', '#2c2e31', '#7b7c79'],
  },
  slate: {
    id: 5,
    tile: () => [N('look.bake_slate_tile_m'), N('look.bake_slate_tile_m')],
    p: () => new THREE.Vector4(N('look.bake_slate_course_mm') / 1000, N('look.bake_slate_width_mm') / 1000, 0.003, 0),
    q: () => new THREE.Vector4(0, 0, 0, 0),
    strength: () => N('look.bake_normal_slate'),
    mortar: '#1c1e21',
    palette: ['#3a3f49', '#2b3039', '#474d58', '#525d49'],
  },
  render: {
    id: 6,
    tile: () => [N('look.bake_render_tile_m'), N('look.bake_render_tile_m')],
    p: () => new THREE.Vector4(N('look.bake_render_stain'), 0, 0, 0),
    q: () => new THREE.Vector4(0, 0, 0, 0),
    strength: () => N('look.bake_normal_render'),
    mortar: '#000000',
    palette: ['#c9c1ae', '#b8b09c', '#d3ccba', '#a9a292'],
  },
  pebbledash: {
    id: 7,
    tile: () => [N('look.bake_pebbledash_tile_m'), N('look.bake_pebbledash_tile_m')],
    p: () => new THREE.Vector4(N('look.bake_pebbledash_cells'), N('look.bake_render_stain'), 0, 0),
    q: () => new THREE.Vector4(0, 0, 0, 0),
    strength: () => N('look.bake_normal_pebbledash'),
    mortar: '#000000',
    palette: ['#b7ae9a', '#8f8a80', '#6f6b64', '#59604f'],
  },
};
export const BAKE_RECIPES = Object.keys(RECIPES);

const prepTarget = (t, aniso) => {
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = aniso;
  return t;
};
// a bake target lives for one bake: no mipmaps, no anisotropy; only the pictures that stay are prepared for use
const prepTemporary = (t) => {
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.generateMipmaps = false;
  t.minFilter = t.magFilter = THREE.NearestFilter;
  return t;
};

// One bake: the recipe into a three-picture target, the Sobel pass from its height into the normal target, then
// a copy of the albedo and the occlusion into the two-picture target that stays. The bake target (height and
// all), the Sobel target's shaders and the quad are freed before returning. The caller keeps map, orm and
// normalMap, sets their repeats for its own uv scale, and dispose() frees them.
export function bakeSurface(renderer, name, opts = {}) {
  const R = RECIPES[name];
  if (!R) throw new Error('the baker has no recipe called ' + name);
  const size = Math.round(opts.size || N('look.bake_size_high'));
  const tile = R.tile();
  const pal = (opts.palette || R.palette).map(lin);
  while (pal.length < 4) pal.push(pal[pal.length - 1]);
  const uniforms = {
    uTile: { value: new THREE.Vector2(tile[0], tile[1]) },
    uSeed: { value: (opts.seed == null ? 1 : opts.seed) * 7.31 + 3.7 },
    uRecipe: { value: R.id },
    uPal0: { value: pal[0] },
    uPal1: { value: pal[1] },
    uPal2: { value: pal[2] },
    uPal3: { value: pal[3] },
    uMortar: { value: lin(opts.mortar || R.mortar) },
    uP: { value: R.p() },
    uQ: { value: R.q() },
    uAO: { value: N('look.bake_ao_share') },
  };
  const rtBake = new THREE.WebGLRenderTarget(size, size, { count: 3, depthBuffer: false, stencilBuffer: false });
  rtBake.textures.forEach((t) => prepTemporary(t));
  // the card's own anisotropy, capped at 8: a pavement seen down its own length is where tiling aliases worst
  const aniso = Math.min(8, renderer.capabilities && renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4);
  const rtNormal = new THREE.WebGLRenderTarget(size, size, { depthBuffer: false, stencilBuffer: false });
  prepTarget(rtNormal.texture, aniso);
  const rtFinal = new THREE.WebGLRenderTarget(size, size, { count: 2, depthBuffer: false, stencilBuffer: false });
  rtFinal.textures.forEach((t) => prepTarget(t, aniso));
  const surfaceMat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: FRAG_SURFACE, uniforms });
  const sobelMat = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader: VERT,
    fragmentShader: FRAG_SOBEL,
    uniforms: {
      uHeight: { value: rtBake.textures[2] },
      uTexel: { value: new THREE.Vector2(1 / size, 1 / size) },
      uStrength: { value: R.strength() },
    },
  });
  const copyMat = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader: VERT,
    fragmentShader: FRAG_COPY,
    uniforms: { uA: { value: rtBake.textures[0] }, uO: { value: rtBake.textures[1] } },
  });
  const geometry = new THREE.PlaneGeometry(2, 2);
  const mesh = new THREE.Mesh(geometry, surfaceMat);
  mesh.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(mesh);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const prev = renderer.getRenderTarget();
  try {
    renderer.setRenderTarget(rtBake);
    renderer.render(scene, camera);
    mesh.material = sobelMat;
    renderer.setRenderTarget(rtNormal);
    renderer.render(scene, camera);
    mesh.material = copyMat;
    renderer.setRenderTarget(rtFinal);
    renderer.render(scene, camera);
  } finally {
    renderer.setRenderTarget(prev || null);
  }
  // the bake target and the bake's own shaders and quad are freed (5.12.5); the two final targets stay
  rtBake.dispose();
  surfaceMat.dispose();
  sobelMat.dispose();
  copyMat.dispose();
  geometry.dispose();
  const map = rtFinal.textures[0];
  const orm = rtFinal.textures[1];
  const normalMap = rtNormal.texture;
  map.name = orm.name = normalMap.name = 'bake ' + name;
  return {
    map,
    orm,
    normalMap,
    tile: [tile[0], tile[1]],
    dispose() {
      rtFinal.dispose();
      rtNormal.dispose();
    },
  };
}
