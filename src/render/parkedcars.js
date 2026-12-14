// Builds: LOOK-F01-CARS (C5b: the parked cars of the street, made in code). 4.6.1 gives the standard (fictional makes
// only; a class blended, never a car copied; no maker's mark) and 4.5 the parked places. data/vehicles.json is the
// authored list (parked_cars at parked_places, each a model of a class with its colour and its invented plate);
// data/street-dress.json holds the four class shapes (rules car_small_hatch, car_family_saloon, car_estate, car_van),
// car_fit and car_classes_on_street. Each car is its own object tree with its own meshes, marked and listed through
// towncars.js; a class that fails its own check comes off the street by car_classes_on_street and the game goes on
// without it (his ruling of 2 Oct: no cars is better than box cars). Right-hand drive: the wheel is on the car's
// right. The old prototype's cars (cars.js: the cab and the traffic) are not these and are not reused here.
// Presentation only: nothing here is game state, it reads no clock and takes no chance.
import { THREE, textTex } from './core.js';
import { Dresser, hex, mulc, clamp, lerp, TAU } from './dressbuilder.js';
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
const ease = (t) => t * t * (3 - 2 * t);
// ring levels: the body side from sill to shoulder, and the cabin from belt to roof (shares of each height)
const SIDE_T = [0, 0.12, 0.26, 0.4, 0.455, 0.6, 0.74, 0.87, 1],
  CAB_T = [0.045, 0.11, 0.3, 0.5, 0.7, 0.875, 0.95],
  TOP_Y = [0.86, 0.62, 0.34, 0];
const STRIP = 3; // the side level the rubbing strip starts at

// One car in its own frame: x forward (the nose at +L/2), y to its left, z up, the wheels on z = 0.
// lean: the road's rise along the car, metres a metre forward (the car is sheared to it, never sunk in a slope).
function carBody(B, kind, L, W, paint, lean = 0) {
  if (lean) {
    const v = B.v;
    B.v = (bk, x, y, z, ...rest) => v.call(B, bk, x, y, z + lean * x, ...rest);
    try {
      return carBody(B, kind, L, W, paint, 0);
    } finally {
      B.v = v;
    }
  }
  const s = rule('car_' + kind), F = rule('car_fit');
  const S = { H: s[0], zc: s[1], wr: s[2], tw: s[3], uf: s[4], ur: s[5], hb0: s[6], belt: s[7], us0: s[8], us1: s[9], ur0: s[10], ur1: s[11], ht: s[12], uB: s[13], uC: s[14], roofW: s[15], uD: s[16], doors: s[17] };
  const [endU, tipW, drop, barrel, archGap, recess, snap, seamU, rise] = F;
  const hw = W / 2, X = (u) => (0.5 - u) * L;
  const end = (u) => 1 - Math.pow(1 - clamp(Math.min(u, 1 - u) / endU, 0, 1), 2.6); // 0 at the tips, 1 along the body
  const deck = (u) => {
    let z;
    if (u <= S.us0) z = lerp(S.hb0, S.belt, Math.pow(u / S.us0, 0.8));
    else if (u <= S.ur1) z = S.belt + (rise * (u - S.us0)) / (S.ur1 - S.us0);
    else z = lerp(S.belt + rise, S.ht, ease((u - S.ur1) / Math.max(1e-4, 1 - S.ur1)));
    return z - (1 - end(u)) * drop;
  };
  const crownAt = (u) => S.H - 0.025 * Math.pow((u - (S.us1 + S.ur0) / 2) / ((S.ur0 - S.us1) / 2), 2);
  const roof = (u) => {
    const d = deck(u);
    if (u <= S.us0 || u >= S.ur1) return d;
    if (u < S.us1) return lerp(d, S.H - 0.025, Math.pow((u - S.us0) / (S.us1 - S.us0), 0.85));
    if (u > S.ur0) return lerp(d, S.H - 0.025, Math.pow((S.ur1 - u) / (S.ur1 - S.ur0), 0.8));
    return crownAt(u);
  };
  // stations along the car: even ones, close ones at the tips, and a narrow pair at every shut line and pillar edge
  const seams = S.doors > 1 ? [S.us0 + 0.02, S.uB, S.uC + 0.035] : [S.us0 + 0.02, S.uB + (kind === 'van' ? 0.02 : 0.015)];
  const us = [];
  for (let i = 0; i <= 64; i++) us.push(i / 64);
  for (const t of [0.006, 0.014, 0.024, 0.038]) us.push(t, 1 - t);
  for (const q of seams) us.push(q - seamU, q + seamU);
  for (const q of [S.uB, S.uC, S.uD].filter((v) => v > 0)) us.push(q - 0.011, q + 0.011);
  us.sort((a, b) => a - b);
  const U = us.filter((u, i) => i === 0 || u - us[i - 1] > 4e-4);
  const isSeam = (ua, ub) => seams.some((q) => Math.abs((ua + ub) / 2 - q) < seamU * 0.6 && ub - ua < seamU * 2.5);

  // the ring at a station: the right half from the keel up and over, then its mirror
  const NH = 4 + SIDE_T.length + 2 + CAB_T.length + 1 + TOP_Y.length;
  const ringAt = (u) => {
    const e = end(u), k = lerp(tipW, 1, e), w = hw * k, wr = hw * S.roofW * k, zb = S.zc + (1 - e) * 0.1, d = deck(u), r = roof(u), cab = r > d + 0.012;
    const h = [[0, zb, 'u'], [w * 0.5, zb, 'u'], [w * 0.88, zb, 'u'], [w * 0.975, zb + 0.035, 's']];
    for (const t of SIDE_T) h.push([w * (1 - barrel * Math.pow(2 * t - 1, 2)), lerp(zb + 0.07, d - 0.03, t), 's']);
    h.push([w * 0.975, d - 0.008, 'h'], [w * 0.94, d, 'h']);
    const flat = (y) => d + 0.016 * (1 - (y / w) * (y / w));
    for (const g of CAB_T) {
      const y = lerp(w * 0.925, wr, Math.pow(g, 0.9));
      h.push([y, cab ? lerp(d, r, g) : flat(y), 'c']);
    }
    h.push([wr * 0.97, cab ? r - 0.006 : flat(wr * 0.97), 'k']);
    for (const f of TOP_Y) h.push([wr * f, cab ? r + 0.022 * (1 - f * f) : flat(wr * f), 't']);
    const out = h.map((p) => [p[0], p[1], p[2], 1]);
    for (let j = h.length - 2; j >= 1; j--) out.push([-h[j][0], h[j][1], h[j][2], -1]);
    return out;
  };
  const NJ = 2 * NH - 2, NI = U.length;
  const wheels = [[X(S.uf), S.wr], [X(S.ur), S.wr]], Ra = S.wr + archGap;
  const P = [], sunk = [], ZM = U.map((u) => (S.zc + roof(u)) / 2);
  for (let i = 0; i < NI; i++) {
    const row = [], sk = [];
    for (const [y, z, tag, side] of ringAt(U[i])) {
      let x = X(U[i]), yy = y, zz = z, inArch = false;
      if (tag === 's')
        for (const [wx, wz] of wheels) {
          let dd = Math.hypot(x - wx, zz - wz);
          if (Math.abs(dd - Ra) < snap && dd > 1e-6) {
            x = wx + ((x - wx) * Ra) / dd;
            zz = wz + ((zz - wz) * Ra) / dd;
            dd = Ra;
          }
          if (dd < Ra - 1e-4) inArch = true;
        }
      if (inArch) yy = side * (Math.abs(yy) - recess);
      row.push([x, yy, zz, tag]);
      sk.push(inArch);
    }
    P.push(row);
    sunk.push(sk);
  }
  // smooth normals over the grid, turned outward
  const N = [];
  for (let i = 0; i < NI; i++) {
    const row = [];
    for (let j = 0; j < NJ; j++) {
      const a = P[Math.min(NI - 1, i + 1)][j], b = P[Math.max(0, i - 1)][j], c = P[i][(j + 1) % NJ], d = P[i][(j + NJ - 1) % NJ], p = P[i][j];
      const ux = a[0] - b[0], uy = a[1] - b[1], uz = a[2] - b[2], vx = c[0] - d[0], vy = c[1] - d[1], vz = c[2] - d[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const l = Math.hypot(nx, ny, nz) || 1;
      const flip = ny * p[1] + nz * (p[2] - ZM[i]) < 0 ? -1 : 1; // outward from the middle of its own section
      row.push([(nx / l) * flip, (ny / l) * flip, (nz / l) * flip]);
    }
    N.push(row);
  }
  // what each quad of the skin is: paint, glass, or dark trim
  const BLACK = [0.012, 0.012, 0.013], RUBBER = [0.02, 0.02, 0.021], UNDER = [0.03, 0.028, 0.026];
  const sideGlass = (u) => {
    if (u < S.us0 + 0.42 * (S.us1 - S.us0) || roof(u) - deck(u) < 0.13) return false;
    const last = S.uD > 0 ? S.uD : S.uC > 0 ? S.uC : S.uB - 0.011;
    if (u > last) return false;
    for (const q of [S.uB, S.uC].filter((v) => v > 0 && v < last - 0.02)) if (Math.abs(u - q) < 0.011) return false;
    return true;
  };
  const screen = (u) => (u > S.us0 + 0.1 * (S.us1 - S.us0) && u < S.us1 - 0.05 * (S.us1 - S.us0)) || (S.uC > 0 && u > S.ur0 + 0.08 * (S.ur1 - S.ur0) && u < S.ur1 - 0.14 * (S.ur1 - S.ur0));
  const j0Side = 3, j0Cab = 4 + SIDE_T.length + 2, jK = j0Cab + CAB_T.length, tags = P[0].map((p) => p[3]);
  const half = (j) => (j < NH ? j : NJ - j); // the right half's index of a ring point
  const classOf = (i, j) => {
    const um = (U[i] + U[i + 1]) / 2, j1 = (j + 1) % NJ, lo = Math.min(half(j), half(j1)), ta = tags[j], tb = tags[j1];
    if (sunk[i][j] || sunk[i + 1][j] || sunk[i][j1] || sunk[i + 1][j1]) return ['trim', BLACK];
    if (ta === 'u' || tb === 'u') return ['trim', UNDER];
    if ((ta === 's' || ta === 'h') && (tb === 's' || tb === 'h')) {
      if (lo === j0Side + 1 + STRIP && um > 0.03 && um < 0.97) return ['trim', RUBBER];
      if (lo > j0Side && isSeam(U[i], U[i + 1])) return ['trim', BLACK];
      return ['paint', paint];
    }
    if (lo >= j0Cab - 1 && lo < jK) {
      // the cabin's side: belt, rubber, glass, rubber, cant rail
      const g = lo - (j0Cab - 1), tall = roof(um) - deck(um) > 0.13;
      if (!sideGlass(um)) return tall && S.uC > 0 && Math.abs(um - S.uB) < 0.011 && g >= 1 && g <= 6 ? ['trim', BLACK] : ['paint', paint];
      if (g === 0) return ['paint', paint];
      if (g === 1 || g === 6) return ['trim', RUBBER];
      return g < 6 ? ['glass', null] : ['paint', paint];
    }
    if (lo >= jK && screen(um) && roof(um) - deck(um) > 0.02) return lo === jK ? ['paint', paint] : ['glass', null];
    return ['paint', paint];
  };
  const made = new Map();
  const vert = (m, i, j, col) => {
    const key = m + ':' + (i * NJ + j) + (col ? ':' + col[0] + ',' + col[2] : '');
    let id = made.get(key);
    if (id === undefined) {
      const p = P[i][j], n = N[i][j];
      id = B.v(B.bucket(m), p[0], p[1], p[2], n[0], n[1], n[2], col || [1, 1, 1], U[i] * L, j / NJ);
      made.set(key, id);
    }
    return id;
  };
  for (let i = 0; i < NI - 1; i++)
    for (let j = 0; j < NJ; j++) {
      const j1 = (j + 1) % NJ, [m, col] = classOf(i, j);
      const a = P[i][j], b = P[i + 1][j], c = P[i + 1][j1], d = P[i][j1];
      // the quad's own facing against its corner's outward normal settles the winding
      const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], vx = d[0] - b[0], vy = d[1] - b[1], vz = d[2] - b[2];
      const gx = uy * vz - uz * vy, gy = uz * vx - ux * vz, gz = ux * vy - uy * vx;
      if (Math.hypot(gx, gy, gz) < 1e-10) continue;
      const n = N[i][j], out = gx * n[0] + gy * n[1] + gz * n[2] >= 0, bk = B.bucket(m);
      const A = vert(m, i, j, col), Bq = vert(m, i + 1, j, col), C = vert(m, i + 1, j1, col), D = vert(m, i, j1, col);
      if (out) {
        bk.idx(A, Bq, C);
        bk.idx(A, C, D);
      } else {
        bk.idx(A, C, Bq);
        bk.idx(A, D, C);
      }
    }
  // the two end faces
  for (const [i, nx] of [[0, 1], [NI - 1, -1]]) {
    const bk = B.bucket('paint'), ring = P[i], zs = ring.map((p) => p[2]), zm = (Math.min(...zs) + Math.max(...zs)) / 2;
    const c0 = B.v(bk, ring[0][0], 0, zm, nx, 0, 0, paint, 0, 0), ids = ring.map((p) => B.v(bk, p[0], p[1], p[2], nx, 0, 0, paint, p[1], p[2]));
    for (let j = 0; j < NJ; j++) {
      const p = ring[j], q = ring[(j + 1) % NJ], cross = p[1] * (q[2] - zm) - (p[2] - zm) * q[1];
      if (cross * nx >= 0) bk.idx(c0, ids[j], ids[(j + 1) % NJ]);
      else bk.idx(c0, ids[(j + 1) % NJ], ids[j]);
    }
  }

  // ---- wheels: a tyre and a pressed steel wheel with a plain cap, the axle across the car ----
  const wheel = (cx, cy, side) => {
    const R = S.wr, T = S.tw, o = (side * T) / 2, seg = 28;
    const ringOf = (m, r, a, col, nr, na) => {
      const ids = [];
      for (let k = 0; k <= seg; k++) {
        const t = (k / seg) * TAU, c = Math.cos(t), sn = Math.sin(t);
        ids.push(B.v(B.bucket(m), cx + r * c, cy + a, S.wr + r * sn, nr * c, na, nr * sn, typeof col === 'function' ? col(k) : col, k / seg, r));
      }
      return ids;
    };
    // both windings go in: the wheel's materials are two-sided, so each skin shows whichever way it was wound
    const skin = (m, rows) => {
      const bk = B.bucket(m);
      for (let q = 0; q < rows.length - 1; q++)
        for (let k = 0; k < seg; k++) {
          bk.idx(rows[q][k], rows[q][k + 1], rows[q + 1][k + 1]);
          bk.idx(rows[q][k], rows[q + 1][k + 1], rows[q + 1][k]);
        }
    };
    const TYRE = [0.022, 0.022, 0.024];
    const prof = [[R - 0.078, -T / 2 + 0.012], [R - 0.022, -T / 2], [R, -T / 2 + 0.022], [R, T / 2 - 0.022], [R - 0.022, T / 2], [R - 0.078, T / 2 - 0.012]];
    const pn = [[0, -1], [0.5, -0.87], [1, 0], [1, 0], [0.5, 0.87], [0, 1]];
    skin('trim', prof.map((p, q) => ringOf('trim', p[0], p[1], TYRE, pn[q][0], pn[q][1])));
    // the wheel's face, on the side away from the car: rim, dish with its slots, a plain domed cap (no maker's mark)
    const STEEL = [0.42, 0.43, 0.44], SLOT = [0.03, 0.03, 0.032], CAP = [0.55, 0.56, 0.57], slots = (k) => (k % 4 < 2 ? SLOT : STEEL);
    const face = [[R - 0.078, o - side * 0.012, STEEL], [R - 0.092, o - side * 0.002, STEEL], [R - 0.105, o - side * 0.03, STEEL], [R - 0.125, o - side * 0.034, slots], [R - 0.155, o - side * 0.03, slots], [0.085, o - side * 0.016, STEEL], [0.07, o - side * 0.004, CAP], [0.035, o + side * 0.004, CAP], [0, o + side * 0.006, CAP]];
    skin('bright', face.map((p) => ringOf('bright', p[0], p[1], p[2], 0.25, side * 0.97)));
    skin('trim', [[R - 0.078, -o + side * 0.012], [0, -o + side * 0.012]].map((p) => ringOf('trim', p[0], p[1], BLACK, 0, -side)));
  };
  const wy = hw - 0.035 - S.tw / 2;
  for (const [wx] of wheels) for (const sd of [1, -1]) wheel(wx, sd * wy, sd);

  // ---- the nose and the tail: bumpers, lamps, grille, plates ----
  const wt = hw * tipW, zn = S.zc + 0.1, xn = L / 2, xt = -L / 2;
  const LENS = [0.78, 0.8, 0.78], AMBER = [0.75, 0.3, 0.02], RED = [0.42, 0.012, 0.012], CLEAR = [0.7, 0.7, 0.68], BUMP = [0.028, 0.028, 0.03];
  for (const [x0, dir, top] of [[xn, 1, deck(0)], [xt, -1, deck(1)]]) {
    const b0 = zn + 0.03, b1 = zn + 0.17;
    B.box('trim', Math.min(x0 - dir * 0.1, x0 + dir * 0.05), -wt - 0.02, b0, Math.max(x0 - dir * 0.1, x0 + dir * 0.05), wt + 0.02, b1, BUMP, { bevel: 0.025 });
    for (const sd of [1, -1]) B.bar('trim', [x0 + dir * 0.02, sd * (wt - 0.01), (b0 + b1) / 2], [x0 - dir * endU * L * 0.8, sd * (hw + 0.012), (b0 + b1) / 2], 0.05, b1 - b0 - 0.02, BUMP);
    const face = (ya, yb, z0, z1, col, m = 'bright', proud = 0.012) => B.box(m, Math.min(x0 - dir * 0.02, x0 + dir * proud), Math.min(ya, yb), z0, Math.max(x0 - dir * 0.02, x0 + dir * proud), Math.max(ya, yb), z1, col, { bevel: 0.004 });
    if (dir > 0) {
      const z1 = top - 0.04, z0 = z1 - 0.12;
      for (const sd of [1, -1]) {
        face(sd * 0.5 * wt, sd * 0.94 * wt, z0, z1, LENS);
        face(sd * 0.56 * wt, sd * 0.86 * wt, b0 + 0.035, b0 + 0.085, AMBER, 'bright', 0.056);
      }
      face(-0.46 * wt, 0.46 * wt, z0, z1, BLACK, 'trim', 0.006);
      for (const f of [0.3, 0.62]) face(-0.46 * wt, 0.46 * wt, lerp(z0, z1, f), lerp(z0, z1, f) + 0.012, mulc(paint, 0.9), 'paint', 0.011);
    } else {
      const tall = kind === 'van', z0 = tall ? b1 + 0.12 : Math.min(b1 + 0.11, top - 0.2), z1 = tall ? z0 + 0.34 : z0 + 0.125;
      for (const sd of [1, -1]) {
        if (tall) {
          face(sd * 0.8 * wt, sd * 0.96 * wt, z0, lerp(z0, z1, 0.45), RED);
          face(sd * 0.8 * wt, sd * 0.96 * wt, lerp(z0, z1, 0.45), lerp(z0, z1, 0.8), AMBER);
          face(sd * 0.8 * wt, sd * 0.96 * wt, lerp(z0, z1, 0.8), z1, CLEAR);
        } else {
          face(sd * 0.7 * wt, sd * 0.96 * wt, z0, z1, AMBER);
          face(sd * 0.56 * wt, sd * 0.7 * wt, z0, z1, RED);
          face(sd * 0.48 * wt, sd * 0.56 * wt, z0, z1, CLEAR);
        }
      }
    }
    // the plate: white at the front, yellow at the back, black letters (invented, from the data)
    const pw = 0.52, ph = 0.11, pz = dir > 0 ? (b0 + b1) / 2 - ph / 2 : kind === 'van' ? b1 + 0.03 : Math.min(b1 + 0.115, top - 0.195), px = dir > 0 ? x0 + 0.052 : x0 - 0.022;
    B.quad(dir > 0 ? 'plateF' : 'plateR', [px, -dir * (pw / 2), pz], [px, dir * (pw / 2), pz], [px, dir * (pw / 2), pz + ph], [px, -dir * (pw / 2), pz + ph], [1, 1, 1], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  }

  // ---- the rest outside: door mirrors, handles, an aerial ----
  const sideY = (u) => hw * lerp(tipW, 1, end(u)) * 0.985;
  const um = S.us0 + 0.5 * (S.us1 - S.us0), zmir = deck(um) + 0.035;
  for (const sd of [1, -1]) {
    const y = sd * (sideY(um) - 0.02);
    B.box('trim', X(um) - 0.05, Math.min(y, y + sd * 0.14), zmir, X(um) + 0.03, Math.max(y, y + sd * 0.14), zmir + 0.1, BLACK, { bevel: 0.015 });
    for (const q of S.doors > 1 ? [S.uB - 0.03, S.uC] : [S.uB - 0.015]) {
      const yh = sd * (sideY(q) - 0.004), zh = deck(q) - 0.105;
      B.box('trim', X(q) - 0.05, Math.min(yh, yh + sd * 0.016), zh, X(q) + 0.05, Math.max(yh, yh + sd * 0.016), zh + 0.022, BLACK, { bevel: 0.004 });
    }
  }
  const ua = Math.max(0.05, S.us0 - 0.04);
  B.tube('trim', [[X(ua), hw * 0.8, deck(ua)], [X(ua) - 0.16, hw * 0.8, deck(ua) + 0.7]], 0.004, 5, [0.3, 0.3, 0.31]);

  // ---- inside, seen through the glass: a dark tub, the fascia, the seats, and the wheel on the right ----
  const SEAT = [0.05, 0.045, 0.045], DASH = [0.02, 0.02, 0.022], wi = hw * S.roofW - 0.07, zb = S.belt;
  const cabEnd = S.uC > 0 ? Math.min(S.ur1 - 0.02, (S.uD || S.uC) + 0.05) : S.uB + 0.02;
  B.box('trim', X(cabEnd), -wi - 0.05, zb - 0.34, X(S.us0 + 0.02), wi + 0.05, zb - 0.06, DASH);
  B.box('trim', X(S.us0 + 0.1), -wi - 0.03, zb - 0.1, X(S.us0 + 0.02), wi + 0.03, zb + 0.03, DASH, { bevel: 0.02 });
  const xs = X(S.uB - 0.035);
  for (const sd of [1, -1]) {
    const y = sd * wi * 0.52;
    B.box('trim', xs - 0.11, y - 0.23, zb - 0.3, xs, y + 0.23, zb + 0.27, SEAT, { bevel: 0.03 });
    B.box('trim', xs - 0.09, y - 0.12, zb + 0.3, xs - 0.02, y + 0.12, zb + 0.44, SEAT, { bevel: 0.025 });
  }
  if (S.uC > 0) {
    const xr = X(S.uC - 0.02);
    B.box('trim', xr - 0.12, -wi * 0.95, zb - 0.3, xr, wi * 0.95, zb + 0.2, SEAT, { bevel: 0.03 });
  }
  // right-hand drive: the car's right is y below 0
  const sx = X(S.us0 + 0.1) - 0.2, sy = -wi * 0.52, sz = zb + 0.02, rim = [];
  for (let k = 0; k <= 20; k++) {
    const t = (k / 20) * TAU;
    rim.push([sx + Math.sin(t) * 0.185 * 0.42, sy + Math.cos(t) * 0.185, sz + Math.sin(t) * 0.185 * 0.9]);
  }
  B.tube('trim', rim, 0.014, 6, BLACK);
  B.bar('trim', [sx, sy, sz], [sx + 0.24, sy, sz - 0.1], 0.04, 0.04, BLACK);
  B.bar('trim', [sx, sy - 0.17, sz], [sx, sy + 0.17, sz], 0.03, 0.02, BLACK);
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
// c: { MAP, root, put, levelOn, ZONE, mats: { paint, trim, bright, glass, plate(map) } }
export function parkCars(c) {
  const { MAP, root, put, levelOn, ZONE, mats } = c;
  const on = rule('car_classes_on_street'), gapKerb = rule('car_fit')[9];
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
    const sd = pl.side === 'left' ? 1 : -1, off = sd * (road.carriageway_m / 2 - gapKerb - mo.width_m / 2);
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
    const B = new Dresser(), B0 = new Dresser(), paint = hex(colours.get(car.colour));
    B.at(x, y, z, yaw, () => B.piece(() => carBody(B, kind, mo.length_m, mo.width_m, paint, lean)));
    carBody(B0, kind, mo.length_m, mo.width_m, paint); // the same car at the origin, for its name alone
    const geos = B.geometries(), group = new THREE.Group();
    group.name = 'car ' + car.id;
    const model = mo.id + '-' + hashOf(B0.geometries());
    for (const [name, geo] of geos) {
      const front = name === 'plateF';
      const m = front || name === 'plateR' ? mats.plate(textTex([car.plate], { w: 256, h: 54, bg: front ? '#e6e4d8' : '#d9a81c', fg: '#101010' })) : mats[name];
      const mesh = put(group, [geo], m, 'car ' + car.id + ' ' + name);
      if (mesh && name === 'glass') mesh.renderOrder = 2;
    }
    root.add(group);
    out.push(listCar({ id: car.id, kind, model, plate: car.plate, rhd: true, badges: 0, root: group }));
  }
  return out;
}
