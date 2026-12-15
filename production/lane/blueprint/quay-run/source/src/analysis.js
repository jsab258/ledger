// Works the results out of telemetry, and out of nothing else: every function here reads only the rounded
// columns a telemetry file holds, so a result can be reproduced from the saved CSV alone.
//
// Conventions used throughout:
//  - a "crossing" (0 to 30 mph, speed after 100 m, 63% of yaw rate, field of view at a speed) is found on the
//    straight line between the two rows either side of it;
//  - "stays under" times (self-centring, handbrake settle, recovery) are the time of the first row from which
//    the condition holds for good, without interpolation;
//  - a result a drive could not produce is null.
import { MPH, RAD } from './util.js';
import { SLALOM, CIRCLE } from './testground.js';
import { METRIC_KEYS } from './targets.js';
import { CAR_NAME } from './telemetry.js';
import { atan2, hypot } from './dmath.js';

const HZ = 120, TAU = 2 * Math.PI;
const r4 = (v) => (v == null || !isFinite(v) ? null : Math.round(v * 1e4) / 1e4);

// Time (or any column `out`) at which column `c` first reaches `v` going up, from row i0 on. null if never.
function crossUp(T, c, v, out = 't', i0 = 0) {
  const a = T.c[c], o = T.c[out];
  for (let i = Math.max(i0, 0); i < T.n; i++) {
    if (a[i] >= v) { if (i === i0 || a[i] === a[i - 1]) return o[i]; const f = (v - a[i - 1]) / (a[i] - a[i - 1]); return o[i - 1] + (o[i] - o[i - 1]) * f; }
  }
  return null;
}
// Least-squares straight line y = a + b x.
function linfit(xs, ys) {
  const n = xs.length; if (n < 2) return null;
  let sx = 0, sy = 0; for (let i = 0; i < n; i++) { sx += xs[i]; sy += ys[i]; }
  const mx = sx / n, my = sy / n; let sxx = 0, sxy = 0;
  for (let i = 0; i < n; i++) { const dx = xs[i] - mx; sxx += dx * dx; sxy += dx * (ys[i] - my); }
  if (sxx < 1e-12) return null;
  const b = sxy / sxx; return { a: my - b * mx, b, at: (x) => my + b * (x - mx) };
}
// Least-squares circle through points (algebraic fit). Returns { x, y, r }.
function circleFit(xs, ys) {
  const n = xs.length; if (n < 3) return null;
  let mx = 0, my = 0; for (let i = 0; i < n; i++) { mx += xs[i]; my += ys[i]; } mx /= n; my /= n;
  let suu = 0, suv = 0, svv = 0, suuu = 0, svvv = 0, suvv = 0, svuu = 0;
  for (let i = 0; i < n; i++) { const u = xs[i] - mx, v = ys[i] - my; suu += u * u; suv += u * v; svv += v * v; suuu += u * u * u; svvv += v * v * v; suvv += u * v * v; svuu += v * u * u; }
  const det = suu * svv - suv * suv; if (Math.abs(det) < 1e-12) return null;
  const e = 0.5 * (suuu + suvv), f = 0.5 * (svvv + svuu), uc = (e * svv - f * suv) / det, vc = (f * suu - e * suv) / det;
  return { x: mx + uc, y: my + vc, r: Math.sqrt(uc * uc + vc * vc + (suu + svv) / n) };
}
const median = (a) => { if (!a.length) return null; const s = Float64Array.from(a).sort(), m = s.length >> 1; return s.length % 2 ? s[m] : 0.5 * (s[m - 1] + s[m]); };
const wrap = (a) => a - TAU * Math.round(a / TAU);

// ---- D1 straight run
export function analyseD1(T) {
  const c = T.c, n = T.n, m = {};
  m['M1.0_30_s'] = crossUp(T, 'speed', 30 / MPH); m['M1.0_60_s'] = crossUp(T, 'speed', 60 / MPH);
  let top = 0; for (let i = 0; i < n; i++) if (c.speed[i] > top) top = c.speed[i];
  m['M2.top_speed_mph'] = top * MPH;
  const v100 = crossUp(T, 'y', 100, 'speed'); m['M2.speed_at_100m_mph'] = v100 == null ? null : v100 * MPH;
  m['M2.top_speed_settled'] = c.t[n - 1] < 150 - 1e-6;
  let pk = 0; for (let i = 0; i < n && c.t[i] <= 5 + 1e-9; i++) if (Math.abs(c.pitch_deg[i]) > Math.abs(pk)) pk = c.pitch_deg[i];
  m['M6.pitch_throttle_deg'] = pk;
  return m;
}

// ---- D2 braking: one run. Returns { dist, pitch, front } (pitch and front load read at -0.8 g).
// The braking distance is measured from the first brake row to the stop: the furthest point the car reaches.
// After a hard stop the body rocks back on its springs (a few centimetres at the centre of mass) before the
// speed falls to 0.01 m/s and the run ends, so the last row can lie a little behind the stop. Measuring to the
// furthest point gives the same answer whether a run happened to end before that rock or after it.
export function analyseBrake(T) {
  const c = T.c, n = T.n, kb = T.firstOf('brake');
  if (kb < 0 || c.speed[n - 1] > 0.0100001) return null;
  let dist = 0; for (let i = kb + 1; i < n; i++) { const dd = hypot(c.x[i] - c.x[kb], c.y[i] - c.y[kb]); if (dd > dist) dist = dd; }
  // the last second before braking, plus the braking rows from 0.5 s after the brake until speed falls under 1 m/s
  const g = [], pt = [], fl = [];
  for (let i = Math.max(0, kb - HZ); i < kb; i++) { g.push(c.long_g[i]); pt.push(c.pitch_deg[i]); fl.push(c.front_load_share[i]); }
  for (let i = kb + HZ / 2; i < n && c.speed[i] >= 1; i++) { g.push(c.long_g[i]); pt.push(c.pitch_deg[i]); fl.push(c.front_load_share[i]); }
  const fp = linfit(g, pt), ff = linfit(g, fl);
  return { dist, pitch: fp ? fp.at(-0.8) : null, front: ff ? ff.at(-0.8) : null };
}

// ---- D3 turning circle: circle through the outer edge of the outer front tyre over the last full turn
export function analyseD3(T) {
  const c = T.c, n = T.n, kl = T.firstOf('lock'); if (kl < 0) return { 'M4.turning_circle_m': null };
  const hEnd = c.heading[n - 1]; if (hEnd - c.heading[kl] < TAU) return { 'M4.turning_circle_m': null };
  const xs = [], ys = [];
  for (let i = kl; i < n; i++) if (c.heading[i] >= hEnd - TAU) { xs.push(c.wfl_x[i]); ys.push(c.wfl_y[i]); }   // turning right: the outer tyre is the front left
  const f = circleFit(xs, ys);
  return { 'M4.turning_circle_m': f ? 2 * f.r : null };
}

// ---- D4 slalom
// Clean: the run got to the end, and the car's centre passed each cone on its own side (+x for the first cone,
// then alternating), never coming closer than 0.9 m to it.
export function slalomClean(T) {
  const c = T.c, n = T.n;
  if (c.y[n - 1] < SLALOM.yOut + SLALOM.runOut - 1e-6) return false;
  for (let k = 0; k < SLALOM.n; k++) {
    const yc = SLALOM.y0 + k * SLALOM.gap, side = k % 2 === 0 ? 1 : -1;
    const xAt = crossUp(T, 'y', yc, 'x'); if (xAt == null || xAt * side <= 0) return false;
    let best = 1e9;
    for (let i = 1; i < n; i++) {
      if (c.y[i] < yc - 6 || c.y[i - 1] > yc + 6) continue;
      // distance from the cone (0, yc) to the segment between two rows
      const ax = c.x[i - 1], ay = c.y[i - 1] - yc, bx = c.x[i] - ax, by = c.y[i] - yc - ay, l2 = bx * bx + by * by;
      let u = l2 > 0 ? -(ax * bx + ay * by) / l2 : 0; u = u < 0 ? 0 : u > 1 ? 1 : u;
      const d = hypot(ax + bx * u, ay + by * u); if (d < best) best = d;
    }
    if (best < SLALOM.clear) return false;
  }
  return true;
}
// The delay (0 to 1 s) between steer and yaw rate that lines them up best over the cones.
export function slalomYawLag(T) {
  const c = T.c, n = T.n, k0 = T.firstOf('cones'); if (k0 < 0) return null;
  let k1 = k0; while (k1 < n && T.phaseAt(k1) === 'cones') k1++;
  if (k1 - k0 < HZ) return null;
  let best = -2, lag = null;
  for (let d = 0; d <= HZ; d++) {
    let sa = 0, sb = 0, m = 0; for (let i = k0; i < k1 && i + d < n; i++) { sa += c.steer[i]; sb += c.yaw_rate[i + d]; m++; }
    if (m < HZ) break; sa /= m; sb /= m;
    let saa = 0, sbb = 0, sab = 0; for (let i = k0; i < k1 && i + d < n; i++) { const a = c.steer[i] - sa, b = c.yaw_rate[i + d] - sb; saa += a * a; sbb += b * b; sab += a * b; }
    const r = saa > 0 && sbb > 0 ? sab / Math.sqrt(saa * sbb) : -2;
    if (r > best) { best = r; lag = d / HZ; }
  }
  return lag;
}

// ---- D5 step steer
export function analyseD5(T) {
  const c = T.c, n = T.n, ks = T.firstOf('step'), kr = T.firstOf('release'), m = { 'M5.yaw_63_s': null, 'M5.self_centre_s': null };
  if (ks < 0 || kr < 0) return m;
  let settled = 0; for (let i = kr - HZ / 2; i < kr; i++) settled += c.yaw_rate[i]; settled /= HZ / 2;
  if (Math.abs(settled) < 1e-6) return m;
  const sg = settled > 0 ? 1 : -1;
  for (let i = ks; i < kr; i++) {
    if (c.yaw_rate[i] * sg >= 0.632 * settled * sg) { const a = c.yaw_rate[i - 1] * sg, b = c.yaw_rate[i] * sg, f = i > ks && b > a ? (0.632 * settled * sg - a) / (b - a) : 1; m['M5.yaw_63_s'] = c.t[i - 1] + (c.t[i] - c.t[i - 1]) * f - c.t[ks]; break; }
  }
  const lim = 0.05 * Math.abs(settled); let j = n - 1; while (j >= kr && Math.abs(c.yaw_rate[j]) < lim) j--;
  if (j < n - 1) m['M5.self_centre_s'] = c.t[Math.max(j + 1, kr)] - c.t[kr];
  return m;
}

// ---- D6 steady circle, slide and recovery
export function analyseD6(T) {
  const c = T.c, n = T.n, ko = T.firstOf('recover'), end = ko < 0 ? n : ko;
  const m = { 'M6.roll_deg_at_0_5g': null, 'M8.max_steady_lat_g': null, 'M8.slide_onset_mph': null, 'M8.slide_onset_lat_g': null, 'M8.recovery_s': null };
  const on = new Uint8Array(n); for (let i = 0; i < end; i++) on[i] = Math.abs(hypot(c.x[i] - CIRCLE.x, c.y[i] - CIRCLE.y) - CIRCLE.r) <= CIRCLE.band ? 1 : 0;
  // highest 0.5 s average of lateral g while on the circle
  const W = HZ / 2; let sum = 0, run = 0, best = null;
  for (let i = 0; i < end; i++) {
    if (!on[i]) { run = 0; sum = 0; continue; }
    sum += c.lat_g[i]; run++;
    if (run > W) { sum -= c.lat_g[i - W]; run = W; }
    if (run === W && (best == null || sum / W > best)) best = sum / W;
  }
  m['M8.max_steady_lat_g'] = best;
  // roll against lateral g while on the circle, read at 0.5 g
  const gs = [], rs = []; for (let i = 0; i < end; i++) if (on[i]) { gs.push(c.lat_g[i]); rs.push(c.roll_deg[i]); }
  const f = linfit(gs, rs); m['M6.roll_deg_at_0_5g'] = f ? f.at(0.5) : null;
  if (ko < 0) return m;
  m['M8.slide_onset_mph'] = c.speed[ko] * MPH; m['M8.slide_onset_lat_g'] = c.lat_g[ko];
  // recovery: from onset until slip angle stays under 2 degrees and yaw rate under 0.1 rad/s for 0.5 s; the time
  // counted is when that 0.5 s began. Slip angle is the direction of travel (from the positions either side of a
  // row) relative to the heading.
  const ok = new Uint8Array(n);
  for (let i = ko; i < n; i++) {
    const a = Math.max(i - 1, 0), b = Math.min(i + 1, n - 1), dx = c.x[b] - c.x[a], dy = c.y[b] - c.y[a];
    const slip = dx * dx + dy * dy > 1e-8 ? wrap(atan2(dx, dy) - c.heading[i]) : 0;
    ok[i] = Math.abs(slip) < 2 / RAD && Math.abs(c.yaw_rate[i]) < 0.1 ? 1 : 0;
  }
  let cnt = 0;
  for (let i = n - 1; i >= ko; i--) { cnt = ok[i] ? cnt + 1 : 0; ok[i] = cnt > W ? 1 : 0; }     // ok[i] = holds for rows i .. i + 0.5 s
  for (let i = ko; i < n; i++) if (ok[i]) { m['M8.recovery_s'] = c.t[i] - c.t[ko]; break; }
  return m;
}

// ---- D7 handbrake turn
export function analyseD7(T) {
  const c = T.c, n = T.n, kp = T.firstOf('turn'), m = { 'M9.handbrake_yaw_deg': null, 'M9.handbrake_settle_s': null };
  if (kp < 0) return m;
  let j = n - 1; while (j >= kp && Math.abs(c.yaw_rate[j]) < 0.1) j--;
  if (j === n - 1) return m;                                   // never settled
  const ks = Math.max(j + 1, kp);
  m['M9.handbrake_settle_s'] = c.t[ks] - c.t[kp]; m['M9.handbrake_yaw_deg'] = (c.heading[ks] - c.heading[kp]) * RAD;
  return m;
}

// ---- D8 camera run
export function analyseD8(T) {
  const c = T.c, n = T.n, kr = T.firstOf('run'), m = {};
  for (const k of ['cam_dist_m', 'cam_height_m', 'cam_lag_s', 'fov_0_deg', 'fov_30_deg', 'fov_60_deg', 'fov_90_deg', 'fov_widen_deg']) m['M10.' + k] = null;
  if (kr < 1) return m;
  const r = kr - 1, d0 = c.cam_dist[r];                         // the last row at rest
  m['M10.cam_dist_m'] = d0; m['M10.cam_height_m'] = c.cam_height[r]; m['M10.fov_0_deg'] = c.cam_fov[r];
  const lags = []; for (let i = kr; i < n; i++) if (c.speed[i] > 10) lags.push((c.cam_dist[i] - d0) / c.speed[i]);
  m['M10.cam_lag_s'] = median(lags);
  for (const s of [30, 60, 90]) m['M10.fov_' + s + '_deg'] = crossUp(T, 'speed', s / MPH, 'cam_fov', kr);
  if (m['M10.fov_90_deg'] != null) m['M10.fov_widen_deg'] = m['M10.fov_90_deg'] - m['M10.fov_0_deg'];
  return m;
}

// ---- everything: runs is { name: Telemetry } for whichever runs exist. Returns all metric keys, null where
// a drive has not been run or could not produce the number.
export function metricsFrom(runs) {
  const m = {}; for (const k of METRIC_KEYS) m[k] = null;
  const put = (o) => { for (const k in o) m[k] = typeof o[k] === 'number' ? r4(o[k]) : o[k]; };
  if (runs.D1) put(analyseD1(runs.D1));
  const dry = [], sp = [30, 50, 70];
  for (const s of sp) {
    const a = runs['D2-' + s] ? analyseBrake(runs['D2-' + s]) : null, b = runs['D2-wet-' + s] ? analyseBrake(runs['D2-wet-' + s]) : null;
    if (a) { m['M3.brake_' + s + '_m'] = r4(a.dist); dry.push(a); }
    if (b) m['M3.wet_brake_' + s + '_m'] = r4(b.dist);
    if (a && b && a.dist > 0) m['M3.wet_ratio_' + s] = r4(b.dist / a.dist);
  }
  if (dry.length === 3 && dry.every((d) => d.pitch != null && d.front != null)) {
    m['M6.pitch_brake_deg_at_0_8g'] = r4((dry[0].pitch + dry[1].pitch + dry[2].pitch) / 3);
    m['M7.front_load_brake_pct_at_0_8g'] = r4(100 * (dry[0].front + dry[1].front + dry[2].front) / 3);
  }
  if (runs.D3) put(analyseD3(runs.D3));
  let clean = null, any = false;
  for (let s = 30; s <= 50; s += 2) { const T = runs['D4-' + s]; if (!T) continue; any = true; if (slalomClean(T)) clean = s; }
  if (any) { m['M5.slalom_max_clean_mph'] = clean; if (runs['D4-30']) m['M5.slalom_yaw_lag_s'] = r4(slalomYawLag(runs['D4-30'])); }
  if (runs.D5) put(analyseD5(runs.D5));
  if (runs.D6) put(analyseD6(runs.D6));
  if (runs.D7) put(analyseD7(runs.D7));
  if (runs.D8) put(analyseD8(runs.D8));
  return m;
}
// The results file: one for all drives run.
export function resultsFile(metrics, set) { return { car: CAR_NAME, format: 'ledger-driving-result-1', target_set: set, metrics }; }
// Which metric keys each drive fills.
export { METRIC_KEYS };
