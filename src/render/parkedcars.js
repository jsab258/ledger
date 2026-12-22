// Builds: LOOK-F01-CARS (C5b: the parked cars of the street, made in code). 4.6.1 gives the standard (fictional makes
// only; a class blended, never a car copied; no maker's mark) and 4.5 the parked places. The cars are the driving
// study's car (production/lane/blueprint/quay-run/source/src/gfx/carmodel.js, Quay Run, 18 Nov 2026) ported here on
// his words of 14 Dec 22:08 (build/DECISIONS.md B-159), never run as a second copy: its lofted shell (sill, lower
// side, shoulder crease, glass leaning inward, roof, the arches cut out with their liners), its swept bumpers with
// the valance, its lathed wheels and their painted trims, its lamp lenses and its livery sheet (shut lines, rubbing
// strips, handles, window surrounds); and, as the floor for every class, what its own car carries (buildPlayerCar):
// glass seen through to the seats and a wheel on the right, door mirrors, wipers at rest, grille slats, mud flaps,
// an aerial, readable plates. Not ported: the driver, the hung doors, damage, lit lamps and the rain film on the
// glass (a parked car is still and empty), and the study's plainer traffic bodies (below the floor).
// data/vehicles.json is the authored list (parked_cars at parked_places, each a model of a class with its colour,
// its length, its doors and its invented plate); data/street-dress.json holds the four class shapes (rules
// car_small_hatch, car_family_saloon, car_estate, car_van: the study's STYLES), car_fit and car_classes_on_street.
// Each car is its own object tree with its own meshes, marked and listed through towncars.js; a class that fails its
// own check comes off the street by car_classes_on_street and the game goes on without it (his ruling of 2 Oct: no
// cars is better than box cars). Right-hand drive: the wheel is on the car's right. The old prototype's cars
// (cars.js: the cab and the traffic) are not these and are not reused here.
// Presentation only: nothing here is game state, it reads no clock and takes no chance.
import { THREE, textTex, canvas, tex } from './core.js';
import { Dresser, hex, clamp, lerp } from './dressbuilder.js';
import { listCar } from './towncars.js';
import DRESS from '../../data/street-dress.json' with { type: 'json' };
import VEH_TEXT from '../../data/vehicles.json' with { type: 'text' };

const VEH = JSON.parse(VEH_TEXT);
const rule = (id) => {
  const r = DRESS.rules.find((q) => q.id === id);
  if (!r) throw new Error('data/street-dress.json holds no rule called ' + id);
  return r.value;
};
// vehicles.json's classes to the step's four (the lorry, the ambulance and the float are working vehicles, not these)
const KINDS = ['small_hatch', 'family_saloon', 'estate', 'van'];
const KIND_OF = { small: 'small_hatch', hatch: 'small_hatch', saloon: 'family_saloon', estate: 'estate', van: 'van' };
const D2R = Math.PI / 180, clamp01 = (v) => clamp(v, 0, 1);
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
// colours of the parts that are not paint (linear, as the study's vertex colours)
const DARK = [0.03, 0.03, 0.035], BUMP = [0.045, 0.045, 0.05], SEAT = [0.07, 0.07, 0.09], FASCIA = [0.045, 0.045, 0.05], SHELF = [0.05, 0.05, 0.055];
const STRIP = [0.2, 0.2, 0.21], SLAT = [0.3, 0.3, 0.32], PIPE = [0.4, 0.4, 0.42], ROD = [0.2, 0.2, 0.2], WHITE = [1, 1, 1];

// The study's little mesh builder (its gfx/core.js Geo), kept in the study's frame: x to the car's left, y up, z
// forward, the ground at y = 0. into() hands a finished part to a dresser's bucket in the game's car frame (x
// forward, y to the left, z up), so the grime bake, the far share and the placing stay the dresser's.
class Geo {
  constructor() {
    this.p = [];
    this.n = [];
    this.u = [];
    this.c = [];
    this.i = [];
  }
  get count() {
    return this.p.length / 3;
  }
  vert(x, y, z, nx, ny, nz, u, v, r = 1, g = 1, b = 1) {
    this.p.push(x, y, z);
    this.n.push(nx, ny, nz);
    this.u.push(u, v);
    this.c.push(r, g, b);
    return this.p.length / 3 - 1;
  }
  tri(a, b, c) {
    this.i.push(a, b, c);
  }
  // a, b, c, d anticlockwise seen from the front
  quad(a, b, c, d, col = WHITE, uv = [0, 0, 1, 1]) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l;
    ny /= l;
    nz /= l;
    const k = this.count, [u0, v0, u1, v1] = uv;
    this.vert(a[0], a[1], a[2], nx, ny, nz, u0, v0, col[0], col[1], col[2]);
    this.vert(b[0], b[1], b[2], nx, ny, nz, u1, v0, col[0], col[1], col[2]);
    this.vert(c[0], c[1], c[2], nx, ny, nz, u1, v1, col[0], col[1], col[2]);
    this.vert(d[0], d[1], d[2], nx, ny, nz, u0, v1, col[0], col[1], col[2]);
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
    return k;
  }
  // smooth normals over shared corners (what the study took from three's computeVertexNormals)
  smooth() {
    const p = this.p, n = this.n;
    n.fill(0);
    for (let t = 0; t < this.i.length; t += 3) {
      const a = this.i[t] * 3, b = this.i[t + 1] * 3, c = this.i[t + 2] * 3;
      const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      for (const k of [a, b, c]) {
        n[k] += nx;
        n[k + 1] += ny;
        n[k + 2] += nz;
      }
    }
    for (let k = 0; k < n.length; k += 3) {
      const l = Math.hypot(n[k], n[k + 1], n[k + 2]) || 1;
      n[k] /= l;
      n[k + 1] /= l;
      n[k + 2] /= l;
    }
    return this;
  }
  into(B, name, col) {
    const bk = B.bucket(name), p = this.p, n = this.n, c = this.c, at = [];
    for (let k = 0, q = 0; k < p.length; k += 3, q++) at.push(B.v(bk, p[k + 2], p[k], p[k + 1], n[k + 2], n[k], n[k + 1], col || [c[k], c[k + 1], c[k + 2]], this.u[q * 2], this.u[q * 2 + 1]));
    for (let t = 0; t < this.i.length; t += 3) bk.idx(at[this.i[t]], at[this.i[t + 1]], at[this.i[t + 2]]);
  }
}

// ---- the study's shell: a loft of cross-sections along the length ----
const topAt = (S, z) => {
  const t = S.top;
  if (z <= t[0][0]) return t[0][1];
  for (let i = 1; i < t.length; i++)
    if (z <= t[i][0]) {
      const a = t[i - 1], b = t[i];
      return a[1] + ((b[1] - a[1]) * (z - a[0])) / (b[0] - a[0]);
    }
  return t[t.length - 1][1];
};
const widthAt = (S, z) => {
  const fr = clamp01((z - (S.zF - 0.5)) / 0.5), rr = clamp01((S.zR + 0.46 - z) / 0.46);
  return S.halfW * (1 - 0.075 * fr * fr - 0.19 * Math.pow(fr, 6)) * (1 - 0.05 * rr * rr - 0.2 * Math.pow(rr, 6));
};
// PC2-2: the underside rises over the rear overhang, from the sill behind the rear arch to tail_lift_m at the tail
const tailLift = (S, F, z) => (F.tail_lift_m || 0) * smoothstep(-S.axle - S.arch - 0.04, S.zR, z);
function ringAt(S, F, z) {
  const SILL = F.sill_m + tailLift(S, F, z), TUMBLE = Math.tan(F.tumble_deg * D2R);
  const T = topAt(S, z), W = widthAt(S, z), yb = Math.min(S.belt, T - 0.03), g = smoothstep(0.07, 0.2, T - yb), Wl = W - 0.03, p = [];
  p[0] = [0, SILL];
  p[1] = [Wl * 0.55, SILL];
  p[2] = [Wl - 0.035, SILL];
  p[3] = [Wl, SILL + 0.045];
  p[4] = [W - 0.012, SILL + 0.12];
  for (let k = 1; k <= 6; k++) {
    const t = k / 7;
    p[4 + k] = [W - 0.012 * (1 - t) * (1 - t), lerp(SILL + 0.12, yb, t)];
  }
  p[11] = [W, yb];
  p[12] = [W - 0.02, yb + 0.014];
  const h = T - yb, ye = T - 0.06, xe = W - 0.02 - Math.max(0, ye - yb - 0.014) * TUMBLE;
  const deck = [[W - 0.035, yb + 0.014 + h * 0.35], [W - 0.06, yb + 0.014 + h * 0.7], [W - 0.09, T - 0.008], [W - 0.13, T], [(W - 0.13) * 0.66, T + 0.008], [(W - 0.13) * 0.33, T + 0.014], [0, T + 0.016]];
  const glass = [[lerp(W - 0.02, xe, 1 / 3), lerp(yb + 0.014, ye, 1 / 3)], [lerp(W - 0.02, xe, 2 / 3), lerp(yb + 0.014, ye, 2 / 3)], [xe, ye], [xe - 0.055, ye + 0.042], [(xe - 0.055) * 0.66, T - 0.002], [(xe - 0.055) * 0.33, T + 0.004], [0, T + 0.006]];
  for (let k = 0; k < 7; k++) p[13 + k] = [lerp(deck[k][0], glass[k][0], g), lerp(deck[k][1], glass[k][1], g)];
  return { p, T, W, yb, g };
}
const BANDS = [[0, 3], [3, 11], [11, 12], [12, 15], [15, 16], [16, 19]];
const inRange = (rs, z) => rs.some((r) => z > r[0] && z < r[1]);

// The shell's parts by material: paint (with the livery's places), dark (underside, scuttle, end caps, arch liners)
// and glass (side windows and both screens).
function shell(S, F) {
  const SILL = F.sill_m;
  // stations: forced at every feature, filled in between
  const forced = new Set([S.zR, S.zF, -S.axle - S.arch - 0.04, -S.axle + S.arch + 0.04, S.axle - S.arch - 0.04, S.axle + S.arch + 0.04, -S.axle, S.axle]);
  for (const t of S.top) forced.add(t[0]);
  for (const r of [...S.side, S.front, S.rear, S.scuttle]) {
    forced.add(r[0]);
    forced.add(r[1]);
  }
  const fz = [...forced].filter((z) => z >= S.zR && z <= S.zF).sort((a, b) => a - b), zs = [];
  for (let i = 0; i < fz.length - 1; i++) {
    const n = Math.max(1, Math.ceil((fz[i + 1] - fz[i]) / F.station_m));
    for (let k = 0; k < n; k++) zs.push(fz[i] + ((fz[i + 1] - fz[i]) * k) / n);
  }
  zs.push(fz[fz.length - 1]);
  const ns = zs.length, rings = zs.map((z) => ringAt(S, F, z));
  // the vertex grid of one side: [z, y, x]
  const V = rings.map((r, i) => r.p.map((q) => [zs[i], q[1], q[0]]));
  // wheel arches: nearby corners are drawn onto the arch's circle, then the cells inside it are left out
  const arches = [[S.axle, F.arch_centre_m, S.arch], [-S.axle, F.arch_centre_m, S.arch - 0.01]];
  for (let i = 0; i < ns; i++)
    for (let j = 2; j <= 11; j++)
      for (const [az, ay, R] of arches) {
        const v = V[i][j], dz = v[0] - az, dy = v[1] - ay, d = Math.hypot(dz, dy);
        if (d > R - 0.05 && d < R + 0.046 && d > 1e-4) {
          v[0] = az + (dz / d) * R;
          v[1] = ay + (dy / d) * R;
          v[2] += 0.012;
        }
      }
  const inArch = (z, y) => arches.some(([az, ay, R]) => Math.hypot(z - az, y - ay) < R - 0.012);
  const G = { paint: new Geo(), dark: new Geo(), glass: new Geo() }, maps = {}, L = S.zF - S.zR;
  const emit = (grp, band, i, j, side) => {
    const key = band + ':' + i + ':' + j + ':' + side, M = maps[grp] || (maps[grp] = new Map());
    let k = M.get(key);
    if (k !== undefined) return k;
    const v = V[i][j], x = v[2] * side, u = (v[0] - S.zR) / L, top = BANDS[band][0] >= 15;
    k = G[grp].vert(x, v[1], v[0], 0, 1, 0, u, top ? 0.5 + 0.5 * (0.5 + x / 1.9) : (v[1] / 1.9) * 0.5);
    M.set(key, k);
    return k;
  };
  for (let b = 0; b < BANDS.length; b++)
    for (let j = BANDS[b][0]; j < BANDS[b][1]; j++)
      for (let i = 0; i < ns - 1; i++) {
        const zm = (V[i][j][0] + V[i + 1][j][0] + V[i][j + 1][0] + V[i + 1][j + 1][0]) / 4, ym = (V[i][j][1] + V[i + 1][j][1] + V[i][j + 1][1] + V[i + 1][j + 1][1]) / 4;
        const gm = Math.min(rings[i].g, rings[i + 1].g);
        let grp = 'paint';
        if (j < 3) grp = 'dark';
        else if (j < 11) {
          if (inArch(zm, ym)) continue;
        } else if (j >= 12 && j < 15) {
          if (gm > 0.98 && inRange(S.side, zm)) grp = 'glass';
        } else if (j >= 16) {
          if ((zm > S.front[0] && zm < S.front[1]) || (zm > S.rear[0] && zm < S.rear[1])) grp = 'glass';
          else if (zm > S.scuttle[0] && zm < S.scuttle[1]) grp = 'dark';
        }
        for (const side of [1, -1]) {
          const a = emit(grp, b, i, j, side), c = emit(grp, b, i + 1, j, side), d = emit(grp, b, i + 1, j + 1, side), e = emit(grp, b, i, j + 1, side);
          if (side > 0) {
            G[grp].tri(a, d, c);
            G[grp].tri(a, e, d);
          } else {
            G[grp].tri(a, c, d);
            G[grp].tri(a, d, e);
          }
        }
      }
  for (const k in G) G[k].smooth();
  // end caps: the nose and tail panels between the bumper and the lamps, in the body's paint (PC2 fix 2: they were
  // drawn in black, and below the bumper that read as a flat black slab; the valance now closes the end below the
  // bumper). uv: a plain white place of the livery sheet, so the paint's own colour comes through. And the arch
  // liners: a dark tunnel behind each cut-out.
  const flat = new Geo(), caps = new Geo(), CU = 0.003, CV = (0.75 / 1.9) * 0.5;
  for (const [i, dir] of [[0, -1], [ns - 1, 1]]) {
    const cy = (SILL + rings[i].T) / 2;
    for (const side of [1, -1])
      for (let j = 0; j < 19; j++) {
        const c = caps.vert(0, cy, zs[i], 0, 0, dir, CU, CV), a = caps.vert(V[i][j][2] * side, V[i][j][1], zs[i], 0, 0, dir, CU, CV), b = caps.vert(V[i][j + 1][2] * side, V[i][j + 1][1], zs[i], 0, 0, dir, CU, CV);
        if (side * dir > 0) caps.tri(c, a, b);
        else caps.tri(c, b, a);
      }
  }
  for (const [az, ay, R] of arches)
    for (const side of [1, -1]) {
      const n = 14, W0 = widthAt(S, az);
      for (let k = 0; k < n; k++) {
        const a0 = -0.3 + ((Math.PI + 0.6) * k) / n, a1 = -0.3 + ((Math.PI + 0.6) * (k + 1)) / n;
        const p0 = [az + Math.cos(a0) * R, ay + Math.sin(a0) * R], p1 = [az + Math.cos(a1) * R, ay + Math.sin(a1) * R];
        const A = [side * (W0 + 0.005), p0[1], p0[0]], Bq = [side * (W0 + 0.005), p1[1], p1[0]], C = [side * (W0 - 0.27), p1[1], p1[0]], D = [side * (W0 - 0.27), p0[1], p0[0]];
        if (side > 0) flat.quad(A, Bq, C, D);
        else flat.quad(Bq, A, D, C);
        const E = [side * (W0 - 0.27), ay - 0.1, az], kk = flat.count;
        for (const q of [D, C, E]) flat.vert(q[0], q[1], q[2], side, 0, 0, 0, 0);
        if (side > 0) flat.tri(kk, kk + 1, kk + 2);
        else flat.tri(kk, kk + 2, kk + 1);
      }
    }
  return { paint: G.paint, dark: G.dark, glass: G.glass, flat, caps };
}

// A bumper with its valance: a C-section swept round one end of the car.
function bumper(S, F, front) {
  const g = new Geo(), pts = [], zEnd = front ? S.zF : S.zR, sgn = front ? 1 : -1, z0 = sgn * (S.axle + S.arch + 0.03);
  const n = 12;
  for (let i = 0; i <= n; i++) {
    const t = i / n, z = z0 + (zEnd - z0) * (1 - Math.pow(1 - t, 2.2));
    pts.push([widthAt(S, z), z]);
  }
  const wE = widthAt(S, zEnd);
  for (let i = 1; i <= 4; i++) pts.push([wE * (1 - i / 4), zEnd]);
  // PC2 fix 2: the bumper's face carries a grey rubbing strip along its middle, as a 1990 saloon's moulded bumper did
  const prof = [[0.0, 0.262], [0.05, 0.3], [0.052, 0.355], [0.064, 0.362], [0.066, 0.4], [0.064, 0.418], [0.054, 0.425], [0.056, 0.47], [0.012, 0.52], [-0.02, 0.525]];
  const segCol = [BUMP, BUMP, STRIP, STRIP, STRIP, STRIP, BUMP, BUMP, BUMP];
  const lift = front ? 0 : F.rear_bumper_lift_m || 0;
  if (lift) for (const q of prof) q[1] += lift;
  const nrm = (i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], tx = b[0] - a[0], tz = b[1] - a[1], l = Math.hypot(tx, tz) || 1;
    return [(-tz / l) * sgn, (tx / l) * sgn]; // outward in (x, z)
  };
  for (const side of [1, -1])
    for (let i = 0; i < pts.length - 1; i++) {
      const n0 = nrm(i), n1 = nrm(i + 1);
      for (let k = 0; k < prof.length - 1; k++) {
        const P = (pt, nn, pr) => [side * (pt[0] + nn[0] * pr[0]), pr[1], pt[1] + nn[1] * pr[0]];
        const A = P(pts[i], n0, prof[k]), Bq = P(pts[i + 1], n1, prof[k]), C = P(pts[i + 1], n1, prof[k + 1]), D = P(pts[i], n0, prof[k + 1]);
        if (side * sgn > 0) g.quad(Bq, A, D, C, segCol[k]);
        else g.quad(A, Bq, C, D, segCol[k]);
      }
    }
  return g;
}
// PC2 fix 2: the valance under a bumper, swept round the end as the bumper is: a body-coloured apron from the
// bumper's foot down to the sill line, its lip turned in under the car, so nothing flat and dark hangs there.
function valance(S, front) {
  const g = new Geo(), pts = [], zEnd = front ? S.zF : S.zR, sgn = front ? 1 : -1, z0 = sgn * (S.axle + S.arch + 0.03);
  const n = 12;
  for (let i = 0; i <= n; i++) {
    const t = i / n, z = z0 + (zEnd - z0) * (1 - Math.pow(1 - t, 2.2));
    pts.push([widthAt(S, z), z]);
  }
  const wE = widthAt(S, zEnd);
  for (let i = 1; i <= 4; i++) pts.push([wE * (1 - i / 4), zEnd]);
  const prof = [[-0.06, 0.18], [-0.01, 0.185], [0.022, 0.2], [0.03, 0.23], [0.02, 0.265]];
  const uv = [0.003, (0.75 / 1.9) * 0.5, 0.003, (0.75 / 1.9) * 0.5];
  const nrm = (i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], tx = b[0] - a[0], tz = b[1] - a[1], l = Math.hypot(tx, tz) || 1;
    return [(-tz / l) * sgn, (tx / l) * sgn];
  };
  for (const side of [1, -1])
    for (let i = 0; i < pts.length - 1; i++) {
      const n0 = nrm(i), n1 = nrm(i + 1);
      for (let k = 0; k < prof.length - 1; k++) {
        const P = (pt, nn, pr) => [side * (pt[0] + nn[0] * pr[0]), pr[1], pt[1] + nn[1] * pr[0]];
        const A = P(pts[i], n0, prof[k]), Bq = P(pts[i + 1], n1, prof[k]), C = P(pts[i + 1], n1, prof[k + 1]), D = P(pts[i], n0, prof[k + 1]);
        if (side * sgn > 0) g.quad(Bq, A, D, C, WHITE, uv);
        else g.quad(A, Bq, C, D, WHITE, uv);
      }
    }
  return g.smooth();
}

// One wheel: tyre and steel rim as a lathe with a painted face, at (cx, cy, cz); f is 1 on the car's left and -1 on
// its right (the same wheel turned half round, its face outward).
function wheel(g, cx, cy, cz, f, R, Wd) {
  const seg = 20, h = Wd / 2, rr = 0.172;
  // from the outer face's centre round the tread to the inner face: [radius, how far outboard]
  const prof = [[0.0, h * 0.5], [0.06, h * 0.5], [0.075, h * 0.62], [rr - 0.02, h * 0.62], [rr, h * 0.92], [R - 0.045, h * 1.0], [R - 0.012, h * 0.82], [R, h * 0.5], [R, -h * 0.5], [R - 0.012, -h * 0.82], [R - 0.045, -h], [rr, -h * 0.9], [0.0, -h * 0.9]];
  for (let k = 0; k < seg; k++) {
    const a0 = (k / seg) * Math.PI * 2, a1 = ((k + 1) / seg) * Math.PI * 2;
    for (let i = 0; i < prof.length - 1; i++) {
      const p = prof[i], q = prof[i + 1], face = i < 6, kk = g.count;
      for (const [pr, a] of [[p, a0], [p, a1], [q, a1], [q, a0]]) {
        const t = face ? [0.5 + ((Math.cos(a) * pr[0]) / R) * 0.5, 0.5 + ((Math.sin(a) * pr[0]) / R) * 0.5] : [0.02, 0.02];
        g.vert(cx + f * pr[1], cy + Math.cos(a) * pr[0], cz + f * Math.sin(a) * pr[0], 0, 1, 0, t[0], t[1]);
      }
      g.tri(kk, kk + 2, kk + 1);
      g.tri(kk, kk + 3, kk + 2);
    }
  }
}

// The textures, made once: the wheel's face, and one livery sheet a class and door count (panel gaps, rubbing
// strip, handles, the black window surrounds; the lower half is the side view, the upper half the plan view). The
// sheet is white where the paint shows, so each car's own colour comes through it.
let WHEEL_TEX = null;
function wheelTex() {
  if (WHEEL_TEX) return WHEEL_TEX;
  const c = canvas(256, 256), g = c.getContext('2d'), cx = 128, R = 128;
  g.fillStyle = '#0a0a0b';
  g.fillRect(0, 0, 256, 256);
  const disc = (r, col) => {
    g.fillStyle = col;
    g.beginPath();
    g.arc(cx, cx, R * r, 0, 7);
    g.fill();
  };
  disc(0.985, '#131314'); // sidewall
  g.strokeStyle = '#1d1d1f';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(cx, cx, R * 0.86, 0, 7);
  g.stroke();
  disc(0.62, '#8f9499'); // steel rim
  disc(0.5, '#6c7176');
  g.fillStyle = '#0c0c0d'; // vent slots
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    g.beginPath();
    g.ellipse(cx + Math.cos(a) * R * 0.41, cx + Math.sin(a) * R * 0.41, R * 0.07, R * 0.045, a, 0, 7);
    g.fill();
  }
  disc(0.26, '#b9bdc2'); // a plain cap, no maker's mark
  g.fillStyle = '#7d8287';
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + 0.4;
    g.beginPath();
    g.arc(cx + Math.cos(a) * R * 0.17, cx + Math.sin(a) * R * 0.17, R * 0.03, 0, 7);
    g.fill();
  }
  return (WHEEL_TEX = tex(c, false, true));
}
const LIVERY = new Map();
function liveryOf(kind, doorCount) {
  const key = kind + ':' + (doorCount > 3 ? 4 : 2);
  if (LIVERY.has(key)) return LIVERY.get(key);
  const S = rule('car_' + kind), van = kind === 'van', c = canvas(1024, 512), g = c.getContext('2d'), L = S.zF - S.zR;
  const sx = (z) => ((z - S.zR) / L) * 1024, sy = (y) => 512 - (y / 1.9) * 256, tx = sx, ty = (x) => 256 - (0.5 + x / 1.9) * 256;
  g.fillStyle = '#fff';
  g.fillRect(0, 0, 1024, 512);
  const line = (pts, w, col) => {
    g.strokeStyle = col;
    g.lineWidth = w;
    g.beginPath();
    pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
    g.stroke();
  };
  const GAP = 'rgba(20,20,22,0.85)';
  // ---- the side view: shut lines and handles, the rubbing strip, the sill, the window surrounds
  const b = S.belt, front = [0.02, S.front[1] - 0.04], doors = van ? [[0.08, 1.02]] : doorCount > 3 ? [[-0.98, -0.02], front] : [front];
  for (const d of doors) {
    line([[sx(d[0]), sy(0.26)], [sx(d[0]), sy(b)]], 2, GAP);
    line([[sx(d[1]), sy(0.26)], [sx(d[1]), sy(b)]], 2, GAP);
    line([[sx(d[0]), sy(0.26)], [sx(d[1]), sy(0.26)]], 2, GAP);
    g.fillStyle = '#18181a';
    g.fillRect(sx(d[0] + 0.06), sy(0.8), sx(d[0] + 0.19) - sx(d[0] + 0.06), 5);
  }
  g.fillStyle = '#141416';
  const strip = (z0, z1) => g.fillRect(sx(z0), sy(0.6), sx(z1) - sx(z0), sy(0.535) - sy(0.6));
  strip(-S.axle + S.arch + 0.02, S.axle - S.arch - 0.02);
  strip(S.axle + S.arch + 0.02, S.zF - 0.1);
  strip(S.zR + 0.1, -S.axle - S.arch - 0.02);
  g.fillStyle = '#18181a';
  g.fillRect(0, sy(0.275), 1024, sy(0.2) - sy(0.275)); // sill and valance in black
  g.fillStyle = '#161618';
  for (const r of S.side) g.fillRect(sx(r[0] - 0.035), sy(1.5), sx(r[1] + 0.035) - sx(r[0] - 0.035), sy(b + 0.012) - sy(1.5));
  if (!van) line([[sx(S.rear[1] + 0.3), sy(b + 0.02)], [sx(S.rear[1] + 0.3), sy(1.34)]], 1.5, 'rgba(20,20,22,0.35)');
  // ---- the plan view: bonnet, gutters, the screens' surrounds, the grille and lamp recess at the nose
  const W = S.halfW;
  line([[tx(S.scuttle[1]), ty(-W + 0.12)], [tx(S.scuttle[1]), ty(W - 0.12)]], 2, GAP);
  line([[tx(S.scuttle[1]), ty(-W + 0.12)], [tx(S.zF - 0.12), ty(-W + 0.16)]], 2, GAP);
  line([[tx(S.scuttle[1]), ty(W - 0.12)], [tx(S.zF - 0.12), ty(W - 0.16)]], 2, GAP);
  line([[tx(S.zF - 0.12), ty(-W + 0.16)], [tx(S.zF - 0.12), ty(W - 0.16)]], 2, GAP);
  for (const s of [-1, 1]) line([[tx(S.front[0] + 0.02), ty(s * (W - 0.24))], [tx(S.rear[1] > -5 ? S.rear[1] : -1.9), ty(s * (W - 0.24))]], 2.5, 'rgba(20,20,22,0.7)');
  g.fillStyle = '#161618';
  g.fillRect(tx(S.front[0] - 0.02), 0, tx(S.front[1] + 0.03) - tx(S.front[0] - 0.02), 256);
  if (S.rear[0] > -5) g.fillRect(tx(S.rear[0] - 0.03), 0, tx(S.rear[1] + 0.03) - tx(S.rear[0] - 0.03), 256);
  g.fillStyle = '#0c0c0d';
  g.fillRect(tx(S.zF - 0.075), ty(0.62), 1024 - tx(S.zF - 0.075), ty(-0.62) - ty(0.62));
  const t = tex(c, false, true);
  LIVERY.set(key, t);
  return t;
}

// One car in the game's car frame: x forward (the nose ahead), y to its left, z up, the wheels on z = 0.
// lean: the road's rise along the car, metres a metre forward (the car is sheared to it, never sunk in a slope).
function carBody(B, kind, look, lean = 0) {
  if (lean) {
    const v = B.v;
    B.v = (bk, x, y, z, ...rest) => v.call(B, bk, x, y, z + lean * x, ...rest);
    try {
      return carBody(B, kind, look, 0);
    } finally {
      B.v = v;
    }
  }
  const S = rule('car_' + kind), F = rule('car_fit'), van = kind === 'van', k = S.halfW / 0.82, up = S.belt - 0.9;
  const paint = look.paint;
  // the study's frame to the game's: (left, up, forward) to (forward, left, up)
  const G = (p) => [p[2], p[0], p[1]];
  const box = (m, cx, cy, cz, sx, sy, sz, col) => B.box(m, cz - sz / 2, cx - sx / 2, cy - sy / 2, cz + sz / 2, cx + sx / 2, cy + sy / 2, col);
  // ---- the shell, the bumpers and the wheels
  const sh = shell(S, F);
  sh.paint.into(B, 'paint', paint);
  sh.dark.into(B, 'trim', DARK);
  sh.flat.into(B, 'trim', DARK);
  sh.caps.into(B, 'paint', paint);
  sh.glass.into(B, 'glass', WHITE);
  bumper(S, F, true).into(B, 'trim');
  bumper(S, F, false).into(B, 'trim');
  valance(S, true).into(B, 'paint', paint); // PC2-2: the front only; the tail rises behind the rear wheels (car_fit.tail_lift_m)
  const R = F.wheel_radius_m, Wd = F.wheel_width_m, wg = new Geo();
  for (const z of [S.axle, -S.axle]) for (const f of [1, -1]) wheel(wg, f * (widthAt(S, z) - 0.032 - Wd / 2), R, z, f, R, Wd);
  wg.smooth().into(B, 'wheel');
  // B4f (Finish 4; review 20 on B2): the dry patch under a parked car was a flat near-black sheet fixed to the body: hard
  // at its edges, tilting and sinking with the car as it squatted and braked, so it came and went. No car carries one
  // now; what lies under a car is the soft shadow every other thing has, laid on the ground itself (render/sync.js)
  // ---- lamp lenses lying on the nose and the tail (the study's lamp set), and the plates
  const t = S.top;
  const zOn = (y, front) => {
    if (front) {
      for (let i = t.length - 1; i > 0; i--) {
        const a = t[i - 1], b = t[i];
        if (a[0] > 0.5 && (y - a[1]) * (y - b[1]) <= 0 && a[1] !== b[1]) return a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]);
      }
      return S.zF;
    }
    for (let i = 1; i < t.length; i++) {
      const a = t[i - 1], b = t[i];
      if (b[0] < -0.5 && (y - a[1]) * (y - b[1]) <= 0 && a[1] !== b[1]) return a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]);
    }
    return S.zR;
  };
  const lg = new Geo();
  const lens = (x0, x1, y0, y1, front, col, out = front ? 0.02 : 0.012) => {
    const e = front ? out : -out, za = zOn(y0, front) + e, zb = zOn(y1, front) + e, lo = Math.min(x0, x1) * k, hi = Math.max(x0, x1) * k;
    if (front) lg.quad([lo, y0, za], [hi, y0, za], [hi, y1, zb], [lo, y1, zb], col);
    else lg.quad([hi, y0, za], [lo, y0, za], [lo, y1, zb], [hi, y1, zb], col);
  };
  const hy = van ? [0.6, 0.76] : [0.555, 0.675], ty = van ? [0.72, 1.02] : [0.66, 0.83], py = van ? [0.6, 0.71] : [0.69, 0.8];
  for (const s of [-1, 1]) {
    lens(s * 0.26, s * 0.54, hy[0], hy[1], true, [0.62, 0.62, 0.58]);
    lens(s * 0.55, s * 0.63, hy[0], hy[1], true, [0.62, 0.3, 0.02]);
    lens(s * 0.36, s * 0.58, ty[0], ty[1], false, [0.4, 0.015, 0.012]);
    lens(s * 0.58, s * 0.655, ty[0], ty[1], false, [0.6, 0.28, 0.02]);
  }
  lg.into(B, 'bright');
  if (look.lamps) {
    // PC2 fix 7 (the build's review 13): the brake lamps, lit while the car brakes: the red lenses again, a touch
    // proud of the unlit ones, in their own part that carLamps() shows and hides
    const bl = new Geo();
    for (const s of [-1, 1]) {
      const za = zOn(ty[0], false) - 0.016, zb = zOn(ty[1], false) - 0.016, lo = Math.min(s * 0.36, s * 0.58) * k, hi = Math.max(s * 0.36, s * 0.58) * k;
      bl.quad([hi, ty[0], za], [lo, ty[0], za], [lo, ty[1], zb], [hi, ty[1], zb], WHITE);
    }
    bl.into(B, 'brake', [1, 0.16, 0.1]);
  }
  const [pw, ph] = F.plate_m, uv4 = [[0, 0], [1, 0], [1, 1], [0, 1]];
  {
    const x = S.zF + 0.062, z0 = 0.39 - ph / 2;
    B.quad('plateF', [x, -pw / 2, z0], [x, pw / 2, z0], [x, pw / 2, z0 + ph], [x, -pw / 2, z0 + ph], WHITE, uv4);
    const xa = zOn(py[0], false) - 0.016, xb = zOn(py[0] + ph, false) - 0.016;
    B.quad('plateR', [xa, pw / 2, py[0]], [xa, -pw / 2, py[0]], [xb, -pw / 2, py[0] + ph], [xb, pw / 2, py[0] + ph], WHITE, uv4);
  }
  // ---- what the study's own car carries: grille slats, door mirrors, mud flaps, the tail pipe, an aerial
  box('trim', 0, hy[0] + 0.065, zOn(hy[0] + 0.065, true) + 0.004, 0.52 * k, 0.12, 0.012, DARK); // the grille's black mesh behind the slats
  for (let q = 0; q < 4; q++) box('bright', 0, hy[0] + 0.02 + q * 0.03, zOn(hy[0] + 0.02 + q * 0.03, true) + 0.012, 0.5 * k, 0.012, 0.02, SLAT);
  const mz = S.front[1] - 0.19, mw = widthAt(S, mz);
  for (const s of [1, -1]) {
    box('trim', s * (mw + 0.055), S.belt + 0.085, mz, 0.07, 0.12, 0.17, DARK);
    box('trim', s * (mw + 0.02), S.belt + 0.05, mz + 0.02, 0.05, 0.03, 0.06, DARK);
    for (const az of [S.axle, -S.axle]) box('trim', s * (widthAt(S, az) - 0.12), 0.3, az - S.arch - 0.045, 0.2, 0.2, 0.012, DARK);
  }
  B.tube('bright', [G([0.42 * k, 0.23, S.zR + 0.22]), G([0.42 * k, 0.225, S.zR - 0.015])], 0.024, 8, PIPE);
  {
    const az = S.front[1] + 0.12, ax = widthAt(S, az) - 0.1, ay = topAt(S, az) - 0.02;
    B.cyl('trim', az, ax, ay, ay + 0.6, 0.004, 0.003, 5, ROD);
  }
  // ---- wipers at rest: two on the screen and one on a tailgate, each arm and blade lying low along its glass
  const wiper = (pz, px, len, bl, back) => {
    const sgn = back ? 1 : -1, y0 = topAt(S, pz), r = Math.atan2(topAt(S, pz + sgn * 0.25) - y0, 0.25);
    const e2 = [0, Math.sin(r), sgn * Math.cos(r)], nn = [0, Math.cos(r), -sgn * Math.sin(r)], a = (back ? 84 : 82) * D2R, sx = back ? -1 : 1;
    const d = [sx * Math.sin(a), Math.cos(a) * e2[1], Math.cos(a) * e2[2]];
    const P = (q, lift) => G([px + d[0] * q + nn[0] * lift, y0 + d[1] * q + nn[1] * lift, pz + d[2] * q + nn[2] * lift]);
    B.bar('trim', P(0, 0.018), P(len, 0.018), 0.018, 0.014, DARK);
    B.bar('trim', P(len - bl * 0.8, 0.026), P(len + bl * 0.2, 0.026), 0.022, 0.016, DARK);
  };
  wiper(S.front[1] + 0.005, -0.3 * k, 0.46, 0.4, false);
  wiper(S.front[1] + 0.005, 0.16 * k, 0.44, 0.4, false);
  if (kind === 'small_hatch' || kind === 'estate') wiper(S.rear[0] + 0.032, 0, 0.3, 0.3, true);
  // ---- inside, seen through the glass: the floor tub, the fascia, the seats, door cards, and the wheel on the right
  const tub0 = S.zR + 0.24, tub1 = S.front[1] + 0.07, wI = 1.36 * k;
  // PC2 fix 2 (17 Dec): the cabin's floor tub stops behind the rear seat (a van's at its bulkhead), as a real
  // shell's does; it used to run on into the boot, where its dark back stood as a slab behind the rear bumper.
  // Behind the seat a hatch or an estate has a flat load floor, seen through its tailgate glass; a saloon's boot is shut.
  const seatBack = van ? -0.47 : Math.max(-1.2, S.rear[1] - 0.2) - 0.14, tubR = Math.max(tub0, seatBack);
  box('trim', 0, 0.42, (tubR + tub1) / 2, wI, 0.4, tub1 - tubR, DARK);
  if (!van && (kind === 'small_hatch' || kind === 'estate')) {
    const y = 0.62;
    B.quad('trim', G([-wI / 2, y, tub0]), G([wI / 2, y, tub0]), G([wI / 2, y, tubR]), G([-wI / 2, y, tubR]), SHELF);
  }
  // PC2 fix 3 (17 Dec): the fascia, the seats, their head restraints and the rear bench are shaped parts, not boxes:
  // a soft loft over rounded rings (soft() below), a moulded fascia with the instrument hood over the wheel
  // on the right and the centre stack, as a 1990 saloon's cabin reads through its glass.
  fascia(B, S, k, up, wI);
  for (const x of [-0.36 * k, 0.36 * k]) {
    soft(B, { x: 0.02, y: x, z: 0.5 + up, sx: 0.5, sy: 0.5, sz: 0.15, dip: 0.025, nose: 0.03 }, SEAT); // the cushion
    soft(B, { x: -0.25, y: x, z: 0.8 + up, sx: 0.13, sy: 0.49, sz: 0.62, lean: 0.24, bolster: 0.05, lumbar: 0.015 }, SEAT); // the back
    soft(B, { x: -0.31, y: x, z: 1.2 + up, sx: 0.1, sy: 0.25, sz: 0.15, lean: 0.12, pillow: true }, SEAT); // the head restraint
    for (const py of [-0.06, 0.06]) B.cyl('trim', -0.31, x + py, 1.08 + up, 1.14 + up, 0.006, 0.006, 6, ROD);
  }
  if (van) {
    // no glass behind the cab: a bulkhead behind the seats
    const bh = topAt(S, -0.45) - 0.1;
    box('trim', 0, (0.22 + bh) / 2, -0.45, 2 * (S.halfW - 0.08), bh - 0.22, 0.04, DARK);
  } else {
    const bz = Math.max(-1.2, S.rear[1] - 0.2), s0 = S.zR + 0.22, bw = 1.26 * k;
    soft(B, { x: bz + 0.28, y: 0, z: 0.52, sx: 0.48, sy: bw, sz: 0.15, dip: 0.02, nose: 0.03, seats: 2 }, SEAT);
    soft(B, { x: bz, y: 0, z: 0.79, sx: 0.13, sy: bw, sz: 0.52, lean: 0.2, bolster: 0.035, lumbar: 0.012, seats: 2 }, SEAT);
    box('trim', 0, 0.9, (s0 + bz) / 2 - 0.03, 1.3 * k, 0.04, bz - s0 - 0.06, SHELF); // the parcel shelf, or an estate's load cover
  }
  for (const s of [1, -1]) {
    const x = s * (S.halfW - 0.07), a = G([x, 0.27, tub0]), b = G([x, 0.27, tub1]), c = G([x, S.belt - 0.03, tub1]), d = G([x, S.belt - 0.03, tub0]);
    B.quad('trim', a, b, c, d, DARK);
  }
  {
    // right-hand drive: the car's right is the study's x below 0
    const cx = -0.36 * k, cy = 0.93 + up, cz = S.front[1] - 0.49, rim = [];
    for (let q = 0; q <= 18; q++) {
      const a = (q / 18) * Math.PI * 2;
      rim.push(G([cx + Math.cos(a) * 0.185, cy + Math.sin(a) * 0.185 * Math.cos(0.42), cz - Math.sin(a) * 0.185 * Math.sin(0.42)]));
    }
    B.tube('trim', rim, 0.018, 6, DARK);
    B.bar('trim', G([cx, cy, cz]), G([cx, cy - 0.1, cz + 0.26]), 0.04, 0.04, DARK);
    B.bar('trim', G([cx - 0.17, cy, cz]), G([cx + 0.17, cy, cz]), 0.03, 0.02, DARK);
  }
}

// ---- PC2 fix 3: soft furnishings and the fascia, in the game's car frame (x forward, y to the left, z up) ----
// A padded part as a loft over rounded rings across its width, closed at both ends by rings drawn in to a point, so it
// has no flat sides and no hard corners. o: centre (x, y, z), size (sx deep, sy wide, sz tall); lean tips its top back
// (radians); bolster thickens its front at the sides; lumbar swells its front at the lower back; dip hollows the top
// (a seat's cushion); nose rounds the front edge down; pillow rounds every way; seats: the number of places along it
// (a bench's two dips).
function soft(B, o, col) {
  const N = 18, L = o.lean || 0, cl = Math.cos(L), sl = Math.sin(L), hw = o.sy / 2;
  const across = [-1, -0.97, -0.88, -0.7, -0.35, 0, 0.35, 0.7, 0.88, 0.97, 1];
  const shrink = [0.25, 0.72, 0.93, 1, 1, 1, 1, 1, 0.93, 0.72, 0.25];
  const secs = [];
  for (let i = 0; i < across.length; i++) {
    const t = across[i], f = o.pillow ? Math.sqrt(Math.max(0.06, 1 - t * t)) : shrink[i], side = Math.abs(t), ring = [];
    const seatT = o.seats ? Math.abs(Math.sin(((t + 1) / 2) * Math.PI * o.seats)) : 1 - side;
    for (let j = 0; j < N; j++) {
      const a = (j / N) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      // a rounded square (superellipse) in (depth, height)
      let u = Math.sign(ca) * Math.pow(Math.abs(ca), 0.45) * (o.sx / 2) * f, w = Math.sign(sa) * Math.pow(Math.abs(sa), 0.45) * (o.sz / 2) * f;
      if (u > 0 && o.bolster) u += o.bolster * smoothstep(0.55, 0.95, side);
      if (u > 0 && o.lumbar) u += o.lumbar * Math.max(0, 1 - Math.abs(w / (o.sz / 2) + 0.35) * 2.2) * seatT;
      if (w > 0 && o.dip) w -= o.dip * seatT * Math.max(0, ca * 0.5 + 0.5) * (1 - side * side);
      if (o.nose && u > 0 && w > 0) w -= o.nose * Math.pow(Math.max(0, ca), 3);
      ring.push([o.x + u * cl - w * sl, o.y + t * hw, o.z + u * sl + w * cl]);
    }
    secs.push(ring);
  }
  B.loft('trim', secs, col);
}
// The fascia: a moulded profile in (forward, up) swept across the cabin, its top under the screen, the instrument
// hood standing over the wheel on the right (the car's right is y below 0), the centre stack running down to the
// tunnel; closed at both doors by rings drawn in.
function fascia(B, S, k, up, wI) {
  const x1 = S.front[1], z0 = 0.77 + up;
  const base = [[x1, 0.2], [x1 - 0.2, 0.21], [x1 - 0.36, 0.205], [x1 - 0.4, 0.18], [x1 - 0.39, 0.1], [x1 - 0.35, 0.03], [x1 - 0.33, -0.03], [x1 - 0.27, -0.05], [x1 - 0.1, -0.02], [x1, 0.06]];
  const hood = [[0, 0], [0, 0.03], [-0.03, 0.09], [-0.04, 0.1], [-0.02, 0.06], [0, 0.02], [0, 0], [0, 0], [0, 0], [0, 0]];
  const stack = [[0, 0], [0, 0], [0, 0], [0, 0], [-0.02, 0], [-0.08, -0.06], [-0.14, -0.16], [-0.12, -0.2], [0, -0.1], [0, 0]];
  const ys = [1, 0.985, 0.94, 0.7, 0.3, 0.12, 0, -0.12, -0.22, -0.3, -0.55, -0.72, -0.8, -0.94, -0.985, -1];
  const secs = ys.map((t) => {
    const y = (t * wI) / 2, side = Math.abs(t), f = side > 0.98 ? 0.86 : side > 0.93 ? 0.96 : 1;
    const h = t < -0.2 && t > -0.8 ? smoothstep(-0.2, -0.32, t) * smoothstep(-0.8, -0.68, t) : 0; // over the wheel
    const c = smoothstep(0.24, 0.06, side); // the centre stack
    const cx = x1 - 0.2, cz = z0 + 0.08;
    return base.map((p, j) => {
      const px = p[0] + hood[j][0] * h + stack[j][0] * c, pz = z0 + p[1] + hood[j][1] * h + stack[j][1] * c;
      return [cx + (px - cx) * f, y, cz + (pz - cz) * f];
    });
  });
  B.loft('trim', secs, FASCIA);
}

// B2: the firm's cab, the game's one cab (INV-26; 4.6.1), built by the same carBody as every parked car (one car
// code), with the firm's roof sign (data/vehicles.json firm_fleet.roof_sign: MICKEY'S CARS, no roof light) and plate.
let CAB_MATS = null;
function cabMats() {
  if (CAB_MATS) return CAB_MATS;
  const std = (r, m) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: r, metalness: m, side: THREE.DoubleSide });
  CAB_MATS = {
    paint: new THREE.MeshStandardMaterial({ map: liveryOf('family_saloon', 4), vertexColors: true, roughness: 0.34, metalness: 0.05, side: THREE.DoubleSide }),
    trim: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }),
    wheel: new THREE.MeshLambertMaterial({ map: wheelTex(), side: THREE.DoubleSide }),
    bright: std(0.35, 0.12),
    glass: new THREE.MeshStandardMaterial({ color: 0x9fb7c4, transparent: true, opacity: 0.42, roughness: 0.12, metalness: 0.1, depthWrite: false, side: THREE.DoubleSide }),
    sign: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }),
    brake: new THREE.MeshBasicMaterial({ color: 0xff2a1a, side: THREE.DoubleSide, toneMapped: false }),
  };
  return CAB_MATS;
}
// B2 (B-194): the driver's seat of the firm's cars, [metres forward of the car's middle, metres to its right].
// Right-hand drive, so the seat is on the car's right; its one home is data/vehicles.json firm_fleet.driver_seat
// (the study's own car). driverSeat() is the seat as given; cabSeat() the seat of the cab buildCab draws, scaled
// with the class's half width as carBody scales the seats and the wheel it draws in front of the driver's.
export function driverSeat() {
  const d = (VEH.firm_fleet && VEH.firm_fleet.driver_seat) || null;
  if (!d || !Number.isFinite(d.right_m) || !Number.isFinite(d.forward_m)) throw new Error('data/vehicles.json firm_fleet holds no driver_seat');
  return [d.forward_m, d.right_m];
}
export function cabSeat() {
  return carSeat('saloon');
}
// B3 (1.2.10): the driver's seat of a car of this model (data/labs.json drive_yard.parked_cars model: saloon, estate,
// hatch, small, van), scaled with its class's half width as cabSeat scales the cab's; the cab is a family saloon.
export function carSeat(model) {
  const S = rule('car_' + (KIND_OF[model] || 'family_saloon')), [fw, rt] = driverSeat();
  return [fw, rt * (S.halfW / 0.82)];
}
// B3 (1.2.10): a parked car of the Driving yard, built by the same carBody as the cab and every parked car of the
// street (one car code, B-159), unscaled as the cab is: its class from its model, its colour and its plate from its
// own row (data/labs.json drive_yard.parked_cars); no roof sign. The same local frame as buildCab's.
const YARD_PAINT = new Map();
export function buildYardCar(o = {}) {
  const kind = KIND_OF[o.model] || 'family_saloon', doors = Number.isInteger(o.doors) ? o.doors : 4, plate = o.plate || '';
  const M = cabMats(), B = new Dresser(), look = { paint: hex(o.colour || '#6a6f66'), lamps: true };
  B.at(0, 0, 0, 0, () => B.piece(() => carBody(B, kind, look)));
  const key = kind + '/' + doors;
  if (!YARD_PAINT.has(key)) YARD_PAINT.set(key, new THREE.MeshStandardMaterial({ map: liveryOf(kind, doors), vertexColors: true, roughness: 0.34, metalness: 0.05, side: THREE.DoubleSide }));
  const mats = Object.assign({}, M, {
    paint: YARD_PAINT.get(key),
    plateF: new THREE.MeshLambertMaterial({ map: textTex([plate], { w: 256, h: 54, bg: '#e6e4d8', fg: '#101010' }) }),
    plateR: new THREE.MeshLambertMaterial({ map: textTex([plate], { w: 256, h: 54, bg: '#d9a81c', fg: '#101010' }) }),
  });
  const group = new THREE.Group();
  group.name = 'yard car ' + (o.id || kind);
  for (const [name, geo] of B.geometries()) {
    const m = mats[name] || mats.trim;
    const mesh = new THREE.Mesh(geo, m);
    mesh.name = group.name + ' ' + name;
    mesh.castShadow = mesh.receiveShadow = !m.transparent;
    if (name === 'glass') mesh.renderOrder = 2;
    group.add(mesh);
  }
  return group;
}
// The cab in its own group at the origin: local x forward (nose), y up, z minus left, the wheels on y = 0.
export function buildCab(o = {}) {
  // the firm's first cab from data/vehicles.json (make, colour, plate, roof sign: the one home of each fact)
  const fleet = VEH.firm_fleet || {}, first = (fleet.cars || []).find((c) => c.id === 'firm_car_one') || (fleet.cars || [])[0] || {};
  const col = (VEH.colours || []).find((c) => c.id === first.colour);
  const colour = o.colour || (col && col.hex) || '#e9e9e4', plate = o.plate || first.plate || 'E412 TKL', signText = o.sign || (fleet.roof_sign && fleet.roof_sign.text) || "MICKEY'S CARS";
  const M = cabMats(), S = rule('car_family_saloon'), k = S.halfW / 0.82, B = new Dresser();
  const look = { paint: hex(colour), lamps: true }, base = topAt(S, -0.15) + 0.015, signY = [1.0, 0.84, 0.16];
  B.at(0, 0, 0, 0, () =>
    B.piece(() => {
      carBody(B, 'family_saloon', look);
      B.box('sign', -0.24, -0.29, base, -0.06, 0.29, base + 0.15, signY);
    }),
  );
  const group = new THREE.Group();
  group.name = 'cab';
  const mats = Object.assign({}, M, {
    plateF: new THREE.MeshLambertMaterial({ map: textTex([plate], { w: 256, h: 54, bg: '#e6e4d8', fg: '#101010' }) }),
    plateR: new THREE.MeshLambertMaterial({ map: textTex([plate], { w: 256, h: 54, bg: '#d9a81c', fg: '#101010' }) }),
  });
  for (const [name, geo] of B.geometries()) {
    const m = mats[name] || mats.trim;
    const mesh = new THREE.Mesh(geo, m);
    mesh.name = 'cab ' + name;
    mesh.castShadow = mesh.receiveShadow = !m.transparent;
    if (name === 'glass') mesh.renderOrder = 2;
    group.add(mesh);
  }
  const faceMat = new THREE.MeshBasicMaterial({ map: textTex([signText], { w: 256, h: 64, bg: '#e8d24a', fg: '#14182a', font: 'slab' }) });
  for (const s of [1, -1]) {
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.56 * k, 0.13), faceMat);
    pl.position.set(-0.15 + s * 0.092, base + 0.075, 0);
    pl.rotation.y = (s * Math.PI) / 2;
    group.add(pl);
  }
  return group;
}

// PC2 fix 7: a yard car's brake lamps on or off (the part named '... brake' that carBody draws when look.lamps is set)
export function carLamps(group, braking) {
  for (const m of group.children) if (/ brake$/.test(m.name)) m.visible = !!braking;
}

// A small hash of what was built (places, colours, which materials), so the model's name changes whenever the car does.
function hashOf(geos) {
  let h = 0x811c9dc5;
  const eat = (v) => {
    h ^= v & 0xff;
    h = Math.imul(h, 0x01000193);
    h ^= (v >> 8) & 0xff;
    h = Math.imul(h, 0x01000193);
  };
  for (const [name, g] of geos) {
    for (let i = 0; i < name.length; i++) eat(name.charCodeAt(i));
    const p = g.attributes.position.array, c = g.attributes.color.array;
    for (let i = 0; i < p.length; i += 7) eat(Math.round(p[i] * 500));
    for (let i = 0; i < c.length; i += 7) eat(Math.round(c[i] * 255));
    eat(g.index.count);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

// The parked cars of the data on the roads the map town draws, each its own marked object under the town's root.
// c: { MAP, root, put, levelOn, ZONE, mats: { paintOn(map), fadePaint(mesh, m), trim, bright, glass, fadeGlass(mesh), wheel(map), plate(map) } }
// where each stands, for the soft shadow under it (render/sync.js): the map's x and y, the road's height there, its turn,
// length and width
export const UNDER = [];
export function parkCars(c) {
  const { MAP, root, put, levelOn, ZONE, mats } = c;
  const paints = new Map(), paintOf = (map) => paints.get(map) || paints.set(map, mats.paintOn(map)).get(map);
  const on = rule('car_classes_on_street'), gapKerb = rule('car_fit').kerb_gap_m;
  const places = new Map(VEH.parked_places.map((p) => [p.id, p])), models = new Map(VEH.models.map((m) => [m.id, m])), colours = new Map(VEH.colours.map((q) => [q.id, q.hex]));
  const out = [];
  for (const car of VEH.parked_cars) {
    const pl = places.get(car.place), mo = models.get(car.model), kind = mo && KIND_OF[mo.class], road = pl && MAP.roads.find((r) => r.id === pl.road);
    if (!pl || !mo || !kind || !road || !colours.has(car.colour)) continue;
    // the place on its road: s metres from the road's first point, at the kerb of its side
    let s = (pl.s_from + pl.s_to) / 2, at = null;
    for (let i = 0; i < road.pts.length - 1 && !at; i++) {
      const a = road.pts[i], b = road.pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (s <= l || i === road.pts.length - 2) at = { x: a[0] + ((b[0] - a[0]) * s) / l, y: a[1] + ((b[1] - a[1]) * s) / l, dx: (b[0] - a[0]) / l, dy: (b[1] - a[1]) / l };
      else s -= l;
    }
    // the class's shape is scaled whole to the model's own length (data/vehicles.json owns it)
    const S = rule('car_' + kind), k = mo.length_m / (S.zF - S.zR);
    const sd = pl.side === 'left' ? 1 : -1, off = sd * (road.carriageway_m / 2 - gapKerb - S.halfW * k);
    const x = at.x - at.dy * off, y = at.y + at.dx * off;
    if (x < ZONE.x0 || x > ZONE.x1 || y < ZONE.y0 || y > ZONE.y1) continue;
    if (!on[KINDS.indexOf(kind)]) {
      // a class that failed its own check is listed and not made
      listCar({ id: car.id, kind, model: mo.id, plate: car.plate, rhd: true, badges: 0, root: null, withdrawn: 'its class is off the street (data/street-dress.json car_classes_on_street)' });
      continue;
    }
    const yaw = Math.atan2(at.dy, at.dx) + (pl.heading === 'against_road' ? Math.PI : 0), z = levelOn(road.id, x, y);
    // the road's rise under the car, from its level a wheelbase's half ahead and behind
    const fx = Math.cos(yaw), fy = Math.sin(yaw), h = mo.length_m / 4;
    const lean = (levelOn(road.id, x + fx * h, y + fy * h) - levelOn(road.id, x - fx * h, y - fy * h)) / (2 * h);
    const B = new Dresser(), B0 = new Dresser(), look = { paint: hex(colours.get(car.colour)) };
    B.at(x, y, z, yaw, () => B.piece(() => carBody(B, kind, look, lean)), k);
    carBody(B0, kind, look); // the same car at the origin, for its name alone
    const geos = B.geometries(), group = new THREE.Group();
    group.name = 'car ' + car.id;
    const model = mo.id + '-' + hashOf(B0.geometries());
    for (const [name, geo] of geos) {
      const front = name === 'plateF';
      const m = front || name === 'plateR' ? mats.plate(textTex([car.plate], { w: 256, h: 54, bg: front ? '#e6e4d8' : '#d9a81c', fg: '#101010' })) : name === 'paint' ? paintOf(liveryOf(kind, mo.doors)) : name === 'wheel' ? mats.wheel(wheelTex()) : mats[name];
      const mesh = put(group, [geo], m, 'car ' + car.id + ' ' + name);
      if (mesh && name === 'glass') {
        mesh.renderOrder = 2;
        mats.fadeGlass(mesh);
      }
      if (mesh && name === 'paint') mats.fadePaint(mesh, m);
    }
    root.add(group);
    out.push(listCar({ id: car.id, kind, model, plate: car.plate, rhd: true, badges: 0, root: group }));
    UNDER.push({ x, y, z, yaw, long: mo.length_m, wide: 2 * S.halfW * k, root: group });
  }
  return out;
}
