// Traffic and street life: lanes that keep to the left, junction rules, AI drivers, parked cars,
// loose crates and pedestrians. No rendering here.
import { RW, LANE, PW, KERB, ZEBRA, baseY, sdBlocks, blocks, crates as crateSpots, QUAY_EDGE } from './world.js';
import { Body2D } from './collide.js';
import { rng, clamp, clamp01, angDiff, smoothstep, lerp, approach, TAU } from './util.js';
import { Damage } from './damage.js';
import { SIGNAL_NODE, signalGroup, mayGo } from './signals.js';

const MOUTH = RW + 2.4;   // lanes end here; the give-way line is painted just beyond
export const NODES = { A: [-66, 60], B: [0, 60], C: [66, 60], D: [-66, 0], E: [0, 0], F: [66, 0], G: [-66, -60], H: [0, -60], I: [66, -60], J: [0, -180], K: [66, -180] };
const EDGES = [['A', 'B'], ['B', 'C'], ['D', 'E'], ['E', 'F'], ['G', 'H'], ['H', 'I'], ['J', 'K'], ['A', 'D'], ['D', 'G'], ['B', 'E'], ['E', 'H'], ['H', 'J'], ['C', 'F'], ['F', 'I'], ['I', 'K']];
// At node X, drivers arriving from the listed neighbours meet a give-way line.
export const GIVEWAY = { B: ['E'], D: ['E'], F: ['E'], I: ['H'], E: ['B', 'D', 'F', 'H'] };      // H, the crossroads of Back Street and Hill Road, has traffic lights instead (signals.js)
export const ROUNDABOUT_NODE = 'E';

// Parked cars: kerb side, pointing the way their lane runs. [x, z, heading, style, colour]
const KX = RW - 0.2 - 0.82;   // centre of a parked car from the street centre line
export const PARKED = [];
{
  const r = rng(11), sty = () => (r() < 0.2 ? 3 : Math.floor(r() * 3)); let last = 3; const col = () => (last = (last + 1 + Math.floor(r() * 6)) % 8);   // never the same colour twice running
  // Each row sits mid-block, so a driver who has to wait for oncoming traffic has room to do it clear of the junction.
  for (const x of [-36.3, -30.7, -25.1, 29.7, 35.3]) PARKED.push([x, -60 - KX, Math.PI / 2, sty(), col()]);        // Back Street, north kerb, facing east
  for (const z of [-38, -32.4, 25.7, 31.3]) PARKED.push([-66 - KX, z, Math.PI, sty(), col()]);                     // West Street, west kerb, facing north
  for (const z of [-30, 28, 33.6]) PARKED.push([66 + KX, z, 0, sty(), col()]);                                     // East Street, east kerb, facing south
  for (const z of [-92, -97.6, -128, -150]) PARKED.push([KX, z, 0, sty(), col()]);                                 // Hill Road, east kerb, facing downhill
  for (const x of [-30, -27.1, 12]) PARKED.push([x, QUAY_EDGE - 3.4, 0, sty(), col()]);                            // on the quay, nose to the water
}

// ---- lanes and junction connectors as polylines -------------------------------------------
function poly(pts) {
  const n = pts.length / 2, cum = new Float32Array(n); let len = 0;
  for (let i = 1; i < n; i++) { len += Math.hypot(pts[i * 2] - pts[i * 2 - 2], pts[i * 2 + 1] - pts[i * 2 - 1]); cum[i] = len; }
  return { pts, cum, n, len };
}
export function polyAt(P, s, out) {
  if (s <= 0) { out[0] = P.pts[0]; out[1] = P.pts[1]; return 0; }
  if (s >= P.len) { out[0] = P.pts[P.n * 2 - 2]; out[1] = P.pts[P.n * 2 - 1]; return P.n - 2; }
  let lo = 0, hi = P.n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (P.cum[m] <= s) lo = m; else hi = m; }
  const t = (s - P.cum[lo]) / (P.cum[hi] - P.cum[lo]);
  out[0] = P.pts[lo * 2] + (P.pts[hi * 2] - P.pts[lo * 2]) * t; out[1] = P.pts[lo * 2 + 1] + (P.pts[hi * 2 + 1] - P.pts[lo * 2 + 1]) * t;
  return lo;
}
function bezier(out, p0, p1, p2, p3, steps, skipFirst) {
  for (let i = skipFirst ? 1 : 0; i <= steps; i++) { const t = i / steps, u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; out.push(a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]); }
}
export const lanes = {}, connectors = {}, nodeConns = {};
export const GIVE_UP_S = 60;   // a driver who has sat still this long, unseen, gives up and is put down elsewhere
export const ROUND = 2.8;     // how far out from the lane's line a driver goes to get round something standing in it, metres
// Is this a stretch where nobody goes round anything? Where parked cars narrow the road over the next 34 m, on
// either side, there is no room; and nobody pulls out on the approach to the zebra crossing.
export function narrowAt(seg, s) {
  const rv = lanes[seg.to + seg.from], over = (L, a, b) => !!(L && L.zones && L.zones.some((z) => z[1] > a && z[0] < b));
  if (seg.id === 'DE' || seg.id === 'ED') { const sz = (ZEBRA.x - seg.pts[0]) * seg.dx; if (sz > s - 6 && sz < s + 38) return true; }
  return over(seg, s - 4, s + 34) || over(rv, seg.len - s - 34, seg.len - s + 4);
}
const adj = {}; for (const k in NODES) adj[k] = [];
for (const [a, b] of EDGES) { adj[a].push(b); adj[b].push(a); }
for (const [a, b] of EDGES) for (const [u, v] of [[a, b], [b, a]]) {
  const U = NODES[u], V = NODES[v], L = Math.hypot(V[0] - U[0], V[1] - U[1]), dx = (V[0] - U[0]) / L, dz = (V[1] - U[1]) / L, lx = dz, lz = -dx;
  const len = L - 2 * MOUTH, pts = [];
  // parked cars on this side push the driving line toward the middle of the road
  // (they move out early and tuck back in promptly); traffic coming the other way eases toward its own kerb
  const bumps = [], eases = [], offs = [];
  for (const pk of PARKED) { const rx = pk[0] - U[0], rz = pk[1] - U[1], along = rx * dx + rz * dz - MOUTH, side = rx * lx + rz * lz; if (along < -4 || along > len + 4) continue; if (side > 1.2 && side < RW) bumps.push(along); else if (side < -1.2 && side > -RW) eases.push(along); }
  const n = Math.ceil(len / 1.5);
  for (let i = 0; i <= n; i++) {
    const t = len * i / n; let off = 0, ease = 0;
    for (const b of bumps) { const dl = t - b; off = Math.max(off, 1 - (dl < 0 ? smoothstep(4.4, 17, -dl) : smoothstep(4.4, 12.5, dl))); }
    for (const b of eases) ease = Math.max(ease, 1 - smoothstep(4.4, 14, Math.abs(t - b)));
    const o = LANE - 1.38 * off + 0.35 * ease; offs.push(off);
    pts.push(U[0] + dx * (MOUTH + t) + lx * o, U[1] + dz * (MOUTH + t) + lz * o);
  }
  const P = poly(pts); P.kind = 'lane'; P.from = u; P.to = v; P.dx = dx; P.dz = dz; P.id = u + v; P.limit = 11; P.giveWay = (GIVEWAY[v] || []).includes(u);
  // stretches where this lane borrows road from the other direction
  const zones = []; let z0 = -1;
  for (let i = 0; i <= n; i++) { const t = len * i / n, inz = offs[i] > 0.22; if (inz && z0 < 0) z0 = t; if ((!inz || i === n) && z0 >= 0) { zones.push([z0, t]); z0 = -1; } }
  P.zones = zones.length ? zones : null;
  lanes[u + v] = P;
}
for (const n in NODES) {
  nodeConns[n] = [];
  for (const u of adj[n]) for (const v of adj[n]) {
    if (u === v) continue;
    const Lin = lanes[u + n], Lout = lanes[n + v];
    const p0 = [Lin.pts[Lin.n * 2 - 2], Lin.pts[Lin.n * 2 - 1]], p3 = [Lout.pts[0], Lout.pts[1]];
    const cross = Lin.dx * Lout.dz - Lin.dz * Lout.dx, dot = Lin.dx * Lout.dx + Lin.dz * Lout.dz;
    // heading (sin,cos): turning left raises the heading, which makes this cross product negative
    const turn = dot > 0.9 ? 0 : cross < 0 ? 1 : -1;   // 1 = left, -1 = right, 0 = straight on
    const chord = Math.hypot(p3[0] - p0[0], p3[1] - p0[1]), pts = [];
    const N = NODES[n];
    if (n === ROUNDABOUT_NODE && turn <= 0) {
      // pass to the left of the painted dome, as on any mini-roundabout
      const lx = Lin.dz, lz = -Lin.dx;
      // straight on: pass west of the dome; turning right: go round its far side and leave heading out
      const via = turn === 0 ? [N[0] + lx * 2.5, N[1] + lz * 2.5] : [N[0] + Lin.dx * 2.4, N[1] + Lin.dz * 2.4];
      const tx = turn === 0 ? Lin.dx : Lout.dx, tz = turn === 0 ? Lin.dz : Lout.dz;
      const k1 = Math.hypot(via[0] - p0[0], via[1] - p0[1]) * 0.36, k2 = Math.hypot(p3[0] - via[0], p3[1] - via[1]) * 0.36;
      bezier(pts, p0, [p0[0] + Lin.dx * k1, p0[1] + Lin.dz * k1], [via[0] - tx * k1, via[1] - tz * k1], via, 10, false);
      bezier(pts, via, [via[0] + tx * k2, via[1] + tz * k2], [p3[0] - Lout.dx * k2, p3[1] - Lout.dz * k2], p3, 10, true);
    } else {
      const k = chord * (turn === 0 ? 0.33 : 0.39);
      bezier(pts, p0, [p0[0] + Lin.dx * k, p0[1] + Lin.dz * k], [p3[0] - Lout.dx * k, p3[1] - Lout.dz * k], p3, 14, false);
    }
    const P = poly(pts); P.kind = 'conn'; P.node = n; P.from = u; P.to = v; P.turn = turn; P.id = u + n + v;
    P.limit = n === ROUNDABOUT_NODE ? 4.6 : turn === 1 ? 3.6 : turn === -1 ? 4.8 : 8.5;
    connectors[P.id] = P; nodeConns[n].push(P);
  }
}
// Which pairs of connectors at a junction cannot be used at the same time.
const conflicts = {};
for (const n in NODES) for (const a of nodeConns[n]) for (const b of nodeConns[n]) {
  if (a === b || a.from === b.from) continue;
  let hit = a.to === b.to;
  for (let i = 1; i < a.n - 1 && !hit; i++) for (let j = 1; j < b.n - 1; j++) if (Math.hypot(a.pts[i * 2] - b.pts[j * 2], a.pts[i * 2 + 1] - b.pts[j * 2 + 1]) < 2.3) { hit = true; break; }
  if (hit) conflicts[a.id + '|' + b.id] = true;
}
const conflict = (a, b) => conflicts[a.id + '|' + b.id] === true;
// the arm on a driver's right at the roundabout: rotate the arrival direction a quarter turn clockwise
function armOnRight(node, from) {
  const N = NODES[node], F = NODES[from], dx = N[0] - F[0], dz = N[1] - F[1], rx = -dz, rz = dx;   // right of travel
  let best = null, bd = 0.5;
  for (const o of adj[node]) { const O = NODES[o], ox = O[0] - N[0], oz = O[1] - N[1], l = Math.hypot(ox, oz), d = (ox * rx + oz * rz) / (l * Math.hypot(rx, rz)); if (d > bd) { bd = d; best = o; } }
  return best;
}

const tmp = [0, 0], tmp2 = [0, 0];
const STYLES = [{ hw: 0.82, hl: 1.98, m: 980, h: 1.4 }, { hw: 0.84, hl: 2.14, m: 1080, h: 1.4 }, { hw: 0.83, hl: 2.12, m: 1120, h: 1.41 }, { hw: 0.9, hl: 2.2, m: 1350, h: 1.8 }];   // hatch, saloon, estate, van: half width, half length, mass, roof height

export class Traffic {
  constructor(sim, nAI = 8) {
    this.sim = sim; this.r = rng(2024);
    this.bodies = []; this.ai = []; this.parked = []; this.crates = []; this.peds = []; this.resv = {}; for (const n in NODES) this.resv[n] = new Map();
    this.gaveUp = 0; this.playerBody = { x: 0, z: 0, hl: 1.98, kin: false };      // stands for the player's car when drivers go round it
    for (const pk of PARKED) { const st = STYLES[pk[3]], b = new Body2D(pk[0], pk[1], pk[2], st.hw, st.hl, st.m, st.h); b.style = pk[3]; b.colour = pk[4]; b.home = [pk[0], pk[1], pk[2]]; b.kind = 'parked'; this.parked.push(b); this.bodies.push(b); }
    for (const c of crateSpots) { const b = new Body2D(c.x, c.z, c.rot, c.s, c.s, 45 + c.h * 60, c.h); b.kind = 'crate'; b.muLat = b.muLong = 4.5; b.home = [c.x, c.z, c.rot]; this.crates.push(b); this.bodies.push(b); }
    const laneIds = Object.keys(lanes);
    for (let i = 0; i < nAI; i++) {
      const st = i === 5 ? 3 : i % 3, S = STYLES[st], b = new Body2D(0, 0, 0, S.hw, S.hl, S.m, S.h);
      b.kind = 'ai'; b.kin = true; b.awake = true; b.style = st; b.colour = (i * 3 + 1) % 8; b.idx = i;
      const a = { b, seg: null, s: 0, next: null, v: 0, vWant: 0, state: 'drive', wait: 0, held: 0, hold: false, crashT: 0, blockT: 0, brake: false, ind: 0, hazard: false, steer: 0, pace: 0.86 + this.r() * 0.26, tick: i % 6, honk: 0, off: 0, wheel: 0, lat: 0,
        dmg: new Damage(), forGood: false, fullT: 0, restT: 0, cutT: 0, swerveT: 0, aside: false, personT: 0, smoke: 0, stillT: 0 };
      this.ai.push(a); this.bodies.push(b);
      this.spawn(a, lanes[laneIds[(i * 5 + 2) % laneIds.length]], 6 + this.r() * 20);
    }
    this.zebraBusy = false; this.makePeds();
  }
  // Junction reservations: two drivers whose paths cross are never let into a junction together.
  canEnter(a, conn) { const R = this.resv[conn.node]; for (const [o, c] of R) if (o !== a && conflicts[conn.id + '|' + c.id]) return false; return true; }
  release(a) { for (const n in this.resv) this.resv[n].delete(a); }
  // A parked car narrows the road. Whoever has it on their side waits short of it until nothing is coming
  // the other way. Returns the distance to the waiting point, or a huge number if the way is clear.
  narrowStop(seg, s, v, self, withPlayer) {
    if (!seg.zones) return 1e9;
    const opp = lanes[seg.to + seg.from];
    for (const z of seg.zones) {
      if (s > z[0] - 0.5) continue;                          // already moving out, alongside or past
      const d0 = z[0] - s; if (d0 > 16 + v * 3.5) break;      // not there yet
      const tClear = (z[1] - s + 4) / Math.max(v, 4.5) + 1.2;
      for (const o of this.ai) {
        if (o.b === self || o.state !== 'drive') continue;
        let t;
        if (o.seg === opp) t = seg.len - o.s;
        else if (o.seg.kind === 'conn' && lanes[o.seg.node + o.seg.to] === opp) t = seg.len + (o.seg.len - o.s);
        else if (o.next && o.next.kind === 'conn' && lanes[o.next.node + o.next.to] === opp && o.seg.len - o.s < 14) t = seg.len + o.next.len + (o.seg.len - o.s);
        else continue;
        if (t < z[0] - 6) continue;                          // it is past the narrow part
        if (t <= z[1] || (t - z[1]) / Math.max(o.v, 3) < tClear) return d0;
      }
      if (withPlayer) {
        const U = NODES[seg.from], c = this.sim.car, o = this.sim.proxy.o, rx = o[0] - U[0], rz = o[2] - U[1];
        const t = rx * seg.dx + rz * seg.dz - MOUTH, q = rx * seg.dz - rz * seg.dx, vo = -(c.vel[0] * seg.dx + c.vel[2] * seg.dz);   // q: metres toward our kerb from the centre line
        if (Math.abs(q) < RW + 0.6 && t > z[0] - 6 && t < seg.len + 25) {
          if (vo > 1.5 && (t <= z[1] || (t - z[1]) / vo < tClear)) return d0;      // coming toward us
          if (Math.abs(vo) <= 1.5 && t <= z[1] + 3 && q < 0.2 && q > -2.1) return d0;   // sitting in the gap we would need
        }
      }
      return 1e9;
    }
    return 1e9;
  }
  // The demo driver asks the same question traffic does before it pulls out.
  playerMayEnter(seg, next, s, v) { return !this.mustYield({ seg, next, s, v, state: 'drive', b: { idx: -1 } }, true) && this.canEnter(null, next); }

  pickNext(P) {
    if (P.kind === 'conn') return lanes[P.node + P.to];
    const opts = nodeConns[P.to].filter((c) => c.from === P.from);
    return opts[Math.floor(this.r() * opts.length)];
  }
  spawn(a, lane, s) {
    this.release(a);
    a.seg = lane; a.s = clamp(s, 2, lane.len - 2); a.next = this.pickNext(lane); a.state = 'drive'; a.hazard = false; a.crashT = 0; a.v = 0; a.blockT = 0; a.off = 0; a.offWant = 0; a.pass = null;
    a.dmg.reset(); a.forGood = false; a.cutT = 0; a.swerveT = 0; a.aside = false; a.personT = 0; a.smoke = 0; a.stillT = 0;
    const i = polyAt(lane, a.s, tmp), b = a.b;
    b.x = tmp[0]; b.z = tmp[1]; b.yaw = Math.atan2(lane.pts[i * 2 + 2] - lane.pts[i * 2], lane.pts[i * 2 + 3] - lane.pts[i * 2 + 1]);
    b.kin = true; b.awake = true; b.vx = b.vz = b.wy = 0; b.sync();
  }
  // point on the route ahead of a, following into the next segment
  ahead(a, dist, out) {
    let P = a.seg, s = a.s + dist;
    if (s > P.len && a.next) { s -= P.len; P = a.next; if (s > P.len) { const P2 = P.kind === 'conn' ? lanes[P.node + P.to] : null; if (P2) { s -= P.len; P = P2; } else s = P.len; } }
    polyAt(P, s, out); return P;
  }

  // Is the way ahead blocked? Returns the gap in metres to the first body or the player on the route.
  scan(a, maxD) {
    const sim = this.sim, pb = sim.proxy.box, me = a.b;
    let hitD = 1e9; this._hitV = 0; this._hitBody = null; this._hitPlayer = false; this._hitPerson = false;
    const W = sim.walker && sim.walker.onFoot ? sim.walker : null;
    for (let d = me.hl + 0.6; d < maxD; d += 1.5) {
      this.ahead(a, d, tmp); const x = tmp[0] + a.latx * a.off, z = tmp[1] + a.latz * a.off;
      // the player's car
      let dx = x - pb.x, dz = z - pb.z;
      if (Math.abs(dx * pb.ux + dz * pb.uz) < pb.hu + 1.0 && Math.abs(dx * pb.vx + dz * pb.vz) < pb.hv + 0.9) { hitD = d - me.hl; this._hitPlayer = true; const v = sim.car.vel; this._hitV = v[0] * a.fx + v[2] * a.fz; break; }
      // a person on foot in the road ahead (the player out of the car)
      if (W) { for (let k = 0; k < 2; k++) { dx = x - W.x - W.vel[0] * k * 0.9; dz = z - W.z - W.vel[2] * k * 0.9; if (Math.abs(dx * a.latx + dz * a.latz) < me.hw + 0.8 && Math.abs(dx * a.fx + dz * a.fz) < 1.1) { hitD = d - me.hl; this._hitPerson = true; this._hitV = Math.max(0, W.vel[0] * a.fx + W.vel[2] * a.fz); break; } } if (this._hitPerson) break; }      // where they are, and where their walk takes them in a second
      let found = null;
      for (const o of this.bodies) {
        if (o === me || o.kind === 'crate') continue;
        dx = x - o.x; dz = z - o.z; if (dx * dx + dz * dz > 12) continue;
        const b = o.box; if (Math.abs(dx * b.ux + dz * b.uz) < b.hu + 0.95 && Math.abs(dx * b.vx + dz * b.vz) < b.hv + 0.9) { found = o; break; }
      }
      if (found) { hitD = d - me.hl; this._hitBody = found; this._hitV = found.vx * a.fx + found.vz * a.fz; break; }
    }
    return hitD;
  }

  mustYield(a, isPlayer) {
    const lane = a.seg, conn = a.next, node = lane.to, N = NODES[node], sim = this.sim;
    if (!conn || nodeConns[node].length <= 2) return false;
    const myGive = lane.giveWay, right = node === ROUNDABOUT_NODE ? armOnRight(node, lane.from) : null;
    for (const o of this.ai) {
      if (o === a || o.state !== 'drive') continue;
      if (o.seg.kind === 'conn' && o.seg.node === node) { if (conflict(conn, o.seg)) return true; continue; }
      if (o.seg.kind !== 'lane' || o.seg.to !== node || o.seg.from === lane.from || !o.next) continue;
      if (node === SIGNAL_NODE && signalGroup(o.seg.from) !== signalGroup(lane.from)) continue;      // held by their red light
      const eta = (o.seg.len - o.s) / Math.max(o.v, 3);
      if (!conflict(conn, o.next)) continue;
      if (node === ROUNDABOUT_NODE) { if (o.seg.from === right && eta < 3.4) return true; if (eta < 0.8 && o.b.idx < a.b.idx) return true; }
      else if (myGive) { if (!o.seg.giveWay && eta < 4.2) return true; if (o.seg.giveWay && eta < 1.2 && o.b.idx < a.b.idx) return true; }
      else if (conn.turn === -1 && !o.seg.giveWay && eta < 3.4) return true;      // turning right across the oncoming lane
    }
    // crashed or shunted bodies sitting in the junction
    for (const o of this.bodies) if (o.kind !== 'crate' && o !== a.b && !(o.kin && o.kind === 'ai' && !o.full) && Math.abs(o.x - N[0]) < 4.9 && Math.abs(o.z - N[1]) < 4.9) return true;
    if (isPlayer) return false;
    // the player: give way if they are in the junction, or bearing down on it while we sit at a give-way line
    const c = sim.car, o = sim.proxy.o, dx = N[0] - o[0], dz = N[1] - o[2], dist = Math.hypot(dx, dz);
    if (Math.abs(dx) < 4.9 && Math.abs(dz) < 4.9) return true;
    if (dist < 30 && (myGive || conn.turn === -1)) {
      const closing = (c.vel[0] * dx + c.vel[2] * dz) / dist;
      const mine = (dx * lane.dx + dz * lane.dz) / dist;          // 1 if the player is coming up our own arm
      if (closing > 2.5 && mine < 0.8 && dist / closing < 4.5) return true;
    }
    return false;
  }

  step(dt) {
    const sim = this.sim;
    for (const b of this.bodies) if (!b.kin) b.integrate(dt);
    for (const a of this.ai) this.stepAI(a, dt);
    for (const p of this.peds) this.stepPed(p, dt);
    this.zebraBusy = this.peds.some((p) => p.state === 'cross' || p.state === 'wait');
    // tidy up: shunted parked cars and crates go home once nobody is near to see it
    this.tidyT = (this.tidyT || 0) + dt;
    if (this.tidyT > 2) {
      this.tidyT = 0; const o = sim.proxy.o;
      for (const b of this.bodies) if (b.home && !b.awake && (Math.abs(b.x - b.home[0]) > 0.4 || Math.abs(b.z - b.home[1]) > 0.4) && Math.hypot(b.x - o[0], b.z - o[2]) > 70 && !sim.visible(b.x, b.z)) { b.x = b.home[0]; b.z = b.home[1]; b.yaw = b.home[2]; b.sync(); b.hit = 0; }
    }
  }

  stepAI(a, dt) {
    const b = a.b, sim = this.sim;
    if (a.honk > 0) a.honk -= dt; if (a.cutT > 0) a.cutT -= dt;
    if (a.state === 'full') { this.stepFull(a, dt); return; }
    if (a.state === 'crashed') {
      a.crashT += dt; a.brake = true; a.hazard = true; a.v = Math.hypot(b.vx, b.vz); a.steer = 0;
      // too badly hit to drive on: it stays where it stopped, hazard lights on, until nobody is near to see it go
      if (a.forGood) { const o = sim.proxy.o, far = Math.hypot(b.x - o[0], b.z - o[2]); if (!b.awake && !sim.visible(b.x, b.z) && ((a.crashT > 20 && far > 60) || a.crashT > 90)) this.respawn(a); return; }
      if (b.awake || a.crashT < 4) return;
      // try to pull back into a lane we are roughly facing
      let best = null, bs = 0, bd = 4.2;
      const tryPath = (L) => {
        for (let s = 1; s < L.len - 1.5; s += 1) {
          const i = polyAt(L, s, tmp), d = Math.hypot(tmp[0] - b.x, tmp[1] - b.z); if (d >= bd) continue;
          if (Math.abs(angDiff(Math.atan2(L.pts[i * 2 + 2] - L.pts[i * 2], L.pts[i * 2 + 3] - L.pts[i * 2 + 1]), b.yaw)) > 1.0) continue;
          bd = d; best = L; bs = s;
        }
      };
      for (const id in lanes) tryPath(lanes[id]);
      for (const id in connectors) if (this.canEnter(a, connectors[id])) tryPath(connectors[id]);
      if (best && sdBlocks(b.x, b.z) > 0.9) { if (best.kind === 'conn') this.resv[best.node].set(a, best); a.seg = best; a.s = bs; a.next = this.pickNext(best); a.state = 'drive'; a.hazard = false; b.kin = true; b.awake = true; a.v = 0; a.held = 0; return; }
      const o = sim.proxy.o, far = Math.hypot(b.x - o[0], b.z - o[2]);
      if (!sim.visible(b.x, b.z) && ((a.crashT > 12 && far > 45) || a.crashT > 30)) this.respawn(a);
      return;
    }
    // Nobody waits for ever. A driver who has not moved for a minute, with nobody there to see it, gives up on that
    // road and is put down somewhere else in town (as a crashed car is): a jam cannot outlast the player's attention.
    if (a.v < 0.2) { a.stillT += dt; if (a.stillT > GIVE_UP_S && !sim.visible(b.x, b.z)) { const o = sim.proxy.o; if (a.stillT > GIVE_UP_S * 1.5 || Math.hypot(b.x - o[0], b.z - o[2]) > 45) { a.stillT = 0; this.gaveUp++; this.respawn(a); return; } } } else a.stillT = 0;
    const s = Math.sin(b.yaw), c = Math.cos(b.yaw);
    a.fx = s; a.fz = c; a.latx = -c; a.latz = s;   // lat = to the driver's right (toward the middle of the road)
    // where are we on the route: slide s forward to the nearest point
    const P = a.seg; let i = polyAt(P, a.s, tmp);
    for (let k = 0; k < 4 && i < P.n - 1; k++) { const sx = P.pts[i * 2 + 2] - P.pts[i * 2], sz = P.pts[i * 2 + 3] - P.pts[i * 2 + 1], l2 = sx * sx + sz * sz, t = ((b.x - P.pts[i * 2]) * sx + (b.z - P.pts[i * 2 + 1]) * sz) / l2; if (t > 1) { i++; continue; } a.s = Math.max(a.s, P.cum[i] + clamp01(t) * Math.sqrt(l2)); break; }
    if (a.s >= P.len - 0.05 || i >= P.n - 1) { if (P.kind === 'conn') this.resv[P.node].delete(a); a.seg = a.next; a.s = 0; a.next = this.pickNext(a.seg); a.wait = 0; }
    const seg = a.seg;

    // ---- plan (20 Hz): how fast may we go
    if (++a.tick >= 6) {
      a.tick = 0;
      let want = seg.limit * (seg.kind === 'lane' ? a.pace : 1), stopD = 1e9;
      const toEnd = seg.len - a.s;
      a.ind = 0;
      if (seg.kind === 'lane') {
        if (a.next) { want = Math.min(want, Math.sqrt(a.next.limit * a.next.limit + 2 * 1.9 * Math.max(0, toEnd - 1))); if (toEnd < 32) a.ind = a.next.turn; }
        if (toEnd < 34 && nodeConns[seg.to].length > 2) {
          const R = this.resv[seg.to];
          if (!R.has(a)) {
            const red = seg.to === SIGNAL_NODE && !mayGo(sim.time, seg.from, toEnd - 0.6, a.v);            // the traffic lights at the crossroads
            let stop = red || this.mustYield(a) || !this.canEnter(a, a.next);
            // everyone waiting for everyone else: after a moment the one who has waited longest goes
            if (stop) { a.wait += 0.05; if (!red && (a.wait > 9 || (a.wait > 2.5 && this.longestWaiter(seg.to, a))) && !this.junctionBusy(seg.to, a) && this.canEnter(a, a.next)) stop = false; } else a.wait = 0;
            a.hold = stop; if (stop) stopD = Math.max(0, toEnd - 0.6);
            else if (toEnd < 8 + a.v * 1.6) { R.set(a, a.next); a.held = 0; }          // committed: the junction is ours
          } else { a.hold = false; if (a.v < 0.3) { a.held += 0.05; if (a.held > 6) R.delete(a); } else a.held = 0; }   // do not sit on a reservation
        } else { a.wait = 0; a.hold = false; }
        { const dn = this.narrowStop(seg, a.s, a.v, b, true); if (dn < 1e8 && a.v * a.v < 2 * 3.2 * Math.max(dn - 1.2, 0.05) + 1) stopD = Math.min(stopD, Math.max(0, dn - 1.2)); }
        // zebra crossing on Fore Street
        if (this.zebraBusy && (seg.id === 'DE' || seg.id === 'ED')) { const dz = (ZEBRA.x - b.x) * seg.dx - b.hl - 2.4; if (dz > -1 && dz < 40) stopD = Math.min(stopD, Math.max(0, dz)); }
      } else { a.ind = seg.turn; }
      const maxD = 7 + a.v * 2.0 + a.v * a.v / 5;
      let gap = this.scan(a, maxD);
      if (gap < 1e8) {
        const hb = this._hitBody, headOn = !!hb && !a.pass && Math.abs(a.off) < 0.8 && Math.sin(hb.yaw) * a.fx + Math.cos(hb.yaw) * a.fz < -0.5 && hb.kind !== 'parked';      // facing us in our own lane: someone going round a parked car
        // Something standing in the lane that will have to be gone round (a wreck, a car shoved out of place, the
        // player's car left empty): stop well back from it. A car cannot move sideways without moving forward, so
        // it needs that room to steer out.
        const empty = this._hitPlayer && !this._hitPerson && !!sim.walker && sim.walker.state === 'foot' && Math.hypot(sim.car.vel[0], sim.car.vel[2]) < 0.3;
        const inWay = seg.kind === 'lane' && toEnd > 14 && (empty || (!!hb && !hb.kin));
        // (and for a driver who is going round something, room beyond the thing they are going round as well)
        let beyond = 1e9; if (headOn && hb.kind === 'ai') { const pa = this.ai[hb.idx]; if (pa && pa.pass) beyond = (pa.pass.x - b.x) * a.fx + (pa.pass.z - b.z) * a.fz - b.hl - 13; }
        const vo = Math.max(0, this._hitV), room = Math.min(beyond, gap - (this._hitPerson ? 2.6 : headOn ? 14 : inWay ? 8 : a.pass ? 1.2 : 2.2)), closing = a.v - vo;
        want = Math.min(want, room > 0 ? Math.sqrt(vo * vo + 2 * 2.6 * room) : Math.max(0, vo + room * 1.6));   // too close: drop below the speed of the one in front
        if (this._hitPerson) want = Math.min(want, room > 0 ? 0.75 * Math.sqrt(2 * 2.6 * room) : 0);      // for a person, earlier and firmer
        if (room < 0.4 && vo < 0.3) { a.blockT += 0.05; if (this._hitPlayer && !this._hitPerson && a.blockT > 4 && a.honk <= 0 && !(sim.walker && sim.walker.state === 'foot')) { this.horn(a, 0.7); a.blockT = 1.5; } } else a.blockT = Math.max(0, a.blockT - 0.1);
        // stopped for a person in the road: wait, and after about three seconds sound the horn (and again every few seconds)
        if (this._hitPerson && a.v < 0.3) { a.personT += 0.05; if (a.personT > 3 && a.honk <= 0) { this.horn(a, 0.8); a.personT = 0.4; } }
        // the player cuts in close ahead: brake hard (the speed rule above does that) and sound the horn
        if (this._hitPlayer && a.cutT <= 0 && closing > 2.5 && Math.max(0, gap - 1) / closing < 1.0 && Math.hypot(sim.car.vel[0], sim.car.vel[2]) > 1.5) { this.horn(a, 0.7); a.cutT = 4; want = Math.min(want, Math.max(0, vo - 1.5)); sim.events.push({ type: 'cutup', x: b.x, z: b.z }); }
        // braking alone will not avoid a slow crash: swerve a little, away from whatever is in the way
        if (seg.kind === 'lane' && a.swerveT <= 0 && closing > 1 && closing < 8 && (this._hitPlayer || (this._hitBody && !this._hitBody.kin)) && closing * closing / (2 * Math.max(gap - 1.2, 0.2)) > 5.5) {
          const ob = this._hitPlayer ? sim.proxy.box : this._hitBody, lat = (ob.x - b.x) * a.latx + (ob.z - b.z) * a.latz;      // + : it is toward the middle of the road from us
          a.offWant = lat >= 0 ? -0.7 : 1.2; a.swerveT = 1.4; sim.events.push({ type: 'swerve', x: b.x, z: b.z });
        }
        // ease round a stationary obstruction in the lane if the other side of the road is clear
        if (seg.kind === 'lane' && a.blockT > 2.5 && toEnd > 14 && !a.pass && !narrowAt(seg, a.s) && this.otherSideClear(a, 60, empty ? sim.proxy.box : this._hitBody)) {
          if (!this._hitPlayer && this._hitBody && !this._hitBody.kin) { a.offWant = ROUND; a.pass = this._hitBody; }
          // the player's car left empty in the lane (its driver is on foot) is one more parked car to go round
          else if (empty) { const q = sim.proxy.box, pk = this.playerBody; pk.x = q.x; pk.z = q.z; a.offWant = ROUND; a.pass = pk; }
        }
      } else a.blockT = Math.max(0, a.blockT - 0.1);
      if (!this._hitPerson) a.personT = 0;
      // a police car with its lights on, coming our way or close by: pull in to the kerb and stop until it has gone
      { const P = sim.police; let aside = false;
        if (P && P.lights) { const q = P.F.proxy.box, ex = b.x - q.x, ez = b.z - q.z, dp = Math.hypot(ex, ez), pv = P.F.veh.vel; aside = dp < 45 && (dp < 14 || (pv[0] * ex + pv[2] * ez) / (dp + 0.01) > 1.5); }
        // about to enter a junction: wait at the line instead
        if (aside && seg.kind === 'lane' && toEnd <= 7 && !this.resv[seg.to].has(a)) { a.hold = true; a.aside = true; stopD = Math.min(stopD, Math.max(0, toEnd - 0.6)); }
        else if (aside && seg.kind === 'lane' && toEnd > 7 && a.s > 3 && !a.pass && a.off < 0.9) {          // out on the other side going round something: finish that and get back across first, then pull in
          a.aside = true; want = Math.min(want, Math.max(0, a.v - 1));          // about 2.5 m/s2: firm, not an emergency stop
          if (!(seg.zones && seg.zones.some((z) => a.s > z[0] - 8 && a.s < z[1] + 6))) a.offWant = -0.6;      // not where parked cars already narrow the road
        } else if (a.aside) { a.aside = false; if (!a.pass && a.swerveT <= 0) a.offWant = 0; }
      }
      // keep the wider line until the obstruction is behind us
      if (a.pass) {
        const rel = (a.pass.x - b.x) * a.fx + (a.pass.z - b.z) * a.fz;
        if (rel < -(b.hl + a.pass.hl + 1.2) || seg.kind !== 'lane' || toEnd < 9) { a.pass = null; a.offWant = 0; }
        // Someone is coming after all, and we have hardly pulled out yet: tuck back in and wait. Further out than that
        // there is no going back (a car cannot move sideways standing still, and there is no room to roll forward
        // behind the obstruction): carry on round, and the driver coming the other way holds back for us.
        else if (a.off < 0.7 && rel > b.hl + a.pass.hl + 2.5 && !this.otherSideClear(a, 40, a.pass)) { a.pass = null; a.offWant = 0; a.blockT = 0; }
      }
      if (stopD < 1e8) want = Math.min(want, Math.sqrt(2 * 2.4 * stopD));
      a.vWant = want;
    }
    if (a.swerveT > 0) { a.swerveT -= dt; if (a.swerveT <= 0 && !a.pass && !a.aside) a.offWant = 0; }
    a.off = approach(a.off, a.offWant || 0, dt * (a.swerveT > 0 ? 3.2 : 1.1));
    const acc = clamp((a.vWant - a.v) / 0.4, -7, 1.7);
    a.v = Math.max(0, a.v + acc * dt); a.brake = acc < -0.7 || (a.v < 0.2 && a.vWant < 0.2);
    // told to wait at the line: never roll past the end of the lane, whatever the speed controller is doing
    if (a.hold && seg.kind === 'lane') a.v = Math.min(a.v, Math.sqrt(2 * 3.4 * Math.max(0, seg.len - 0.5 - a.s)));

    // ---- steer: pure pursuit on the route, bicycle model about the rear axle
    // The middle of the car chases a point on the route, so the nose swings as far outside the line as the tail cuts
    // inside it. A shorter reach in and near junctions keeps corners from being cut.
    const near = seg.kind === 'conn' || seg.len - a.s < 7, wb = 2.5, rx = b.x - s * 1.25, rz = b.z - c * 1.25;
    const look = near ? clamp(1.6 + 0.34 * a.v, 2.5, 5) : clamp(2.6 + 0.5 * a.v, 3.2, 8);
    this.ahead(a, look, tmp);
    const tx = tmp[0] + a.latx * a.off - b.x, tz = tmp[1] + a.latz * a.off - b.z, td = Math.hypot(tx, tz) || 1;
    const alpha = angDiff(Math.atan2(tx, tz), b.yaw);
    const steer = clamp(Math.atan(2 * wb * Math.sin(alpha) / td), -0.62, 0.62);
    a.steer += (steer - a.steer) * Math.min(1, dt * 9);
    const wy = a.v * Math.tan(a.steer) / wb;
    const nyaw = b.yaw + wy * dt, ns = Math.sin(nyaw), nc = Math.cos(nyaw);
    const nrx = rx + s * a.v * dt, nrz = rz + c * a.v * dt, nx = nrx + ns * 1.25, nz = nrz + nc * 1.25;
    b.vx = (nx - b.x) / dt; b.vz = (nz - b.z) / dt; b.wy = wy; b.x = nx; b.z = nz; b.yaw = nyaw; b.sync();
    a.wheel += a.v * dt / 0.29;
  }
  // is anything physically inside the junction (past the give-way lines)?
  junctionBusy(node, a) { const N = NODES[node]; for (const o of this.bodies) if (o !== a.b && o.kind !== 'crate' && Math.abs(o.x - N[0]) < 4.9 && Math.abs(o.z - N[1]) < 4.9) return true; if (a.b && a.b.idx === -1) return false; const p = this.sim.proxy.o; return Math.abs(p[0] - N[0]) < 4.9 && Math.abs(p[2] - N[1]) < 4.9; }
  longestWaiter(node, a) { for (const o of this.ai) if (o !== a && o.state === 'drive' && o.hold && o.seg.kind === 'lane' && o.seg.to === node && (o.wait > a.wait + 0.01 || (Math.abs(o.wait - a.wait) <= 0.01 && o.b.idx < a.b.idx))) return false; return true; }
  // Is the other side of the road clear for long enough to go round something? Going round takes about six seconds,
  // so nothing may be on the crown of the road or in the oncoming lane from a little behind us to `ahead` metres on
  // (no traffic, no police car, not the player's car), and no driver may be turning into that lane or about to.
  // skip: the thing being gone round, which may itself stand a little out toward the middle.
  otherSideClear(a, ahead, skip) {
    // measured along the road, not along the car: a car standing at a slight angle would look down the wrong strip
    const b = a.b, seg = a.seg, opp = seg.to + seg.from, onLane = seg.kind === 'lane', fx = onLane ? seg.dx : a.fx, fz = onLane ? seg.dz : a.fz;
    const hit = (x, z) => { const dx = x - b.x, dz = z - b.z, f = dx * fx + dz * fz, l = dz * fx - dx * fz; return f > -5 && f < ahead && l > 0.7 && l < 5; };
    for (const o of this.bodies) { if (o === b || o === skip || o.kind === 'crate' || o.kind === 'parked') continue; if (hit(o.x, o.z)) return false; }
    for (const o of this.ai) {
      if (o === a || o.state !== 'drive') continue;
      if (o.seg.kind === 'conn') { if (o.seg.node + o.seg.to === opp) return false; }
      else if (o.next && o.next.kind === 'conn' && o.next.node + o.next.to === opp && o.seg.len - o.s < 34) return false;
    }
    // the police car is no rail car, but its lane driver knows where it is going next (with lights on, from further off)
    const P = this.sim.police;
    if (P && P.F.body !== b && !P.direct && P.state !== 'done') { const A = P.auto, S = A.seg; if (S) { if (S.kind === 'conn') { if (S.node + S.to === opp) return false; } else if (A.next && A.next.kind === 'conn' && A.next.node + A.next.to === opp && S.len - A.s < (P.lights ? 60 : 34)) return false; } }
    // the player on foot out there (beside their driver's door, say: right-hand drive puts it on the road side)
    const W = this.sim.walker; if (W && W.state !== 'drive' && hit(W.x, W.z)) return false;
    const q = this.sim.proxy.box; return skip === q || skip === this.playerBody || !hit(q.x, q.z);
  }
  // A horn, heard by whoever is near: the page plays it with distance and side.
  horn(a, dur) { if (a.honk > 0) return; a.honk = dur + 0.5; this.sim.events.push({ type: 'horn', x: a.b.x, z: a.b.z, dur }); }
  // A rail car that has been hit goes on to the full physics model: a real car with tyres and weight, rolling and
  // sliding wherever the hit sends it. Returns the full car, or null when it cannot (no spare one free).
  wake(a) {
    const b = a.b; if (b.full) return b.full; if (a.state !== 'drive') return null;
    const F = this.sim.borrow(); if (!F) return null;
    const v = F.veh, c = v.ctl; v.reset(b.x, b.z, b.yaw, a.v); v.auto = true; v.assists = 1; c.throttle = c.brake = c.handbrake = c.steer = 0;
    F.dmg = a.dmg; F.body = b; F.ai = a; F.kind = 'ai'; F.touch = 9; F.crushV = 0; F.touching = false; F.proxy.box.hu = b.hw; F.proxy.box.hv = b.hl; F.proxy.sync();
    b.full = F; b.kin = true; this.release(a); a.state = 'full'; a.fullT = 0; a.restT = 0; a.hazard = true; a.off = 0; a.offWant = 0; a.pass = null; a.aside = false;
    this.sim.cars.push(F); return F;
  }
  // The driver of a car that was just hit: a moment of shock, then the brakes, steering into whatever slide there is.
  stepFull(a, dt) {
    const F = a.b.full, v = F.veh, c = v.ctl, sp = Math.hypot(v.vel[0], v.vel[2]);
    a.fullT += dt; a.v = sp; a.brake = a.fullT > 0.3; a.hazard = true; a.steer = v.steer; a.wheel += sp * dt / 0.29;
    c.throttle = 0; c.brake = a.fullT > 0.3 ? 0.8 : 0; c.handbrake = 0; c.steer = clamp(v.bodySlip * 1.4, -0.8, 0.8);
    if (sp < 0.25 && Math.abs(v.yawRate) < 0.2) a.restT += dt; else a.restT = 0;
    if (a.restT > 0.6 || a.fullT > 12) this.settle(a);
  }
  // At rest again: back to a flat body. Lightly hit, the driver collects themselves and drives on (about 1.5 s after
  // a bump, about 3.5 s after a dent). Crumpled or worse, the car stays where it stopped with its hazard lights on.
  settle(a) {
    const b = a.b, F = b.full; if (F) { F.mirror(); this.sim.giveBack(F); }
    b.kin = false; b.awake = false; b.vx = b.vz = b.wy = 0; b.braked = true; b.sync();
    a.state = 'crashed'; a.forGood = a.dmg.dead || a.dmg.worst >= 2; a.smoke = a.forGood ? Math.max(0.4, a.dmg.smoke) : 0; a.v = 0;
    a.crashT = a.forGood ? 0 : a.dmg.worst >= 1 ? 0.5 : 2.5;
  }
  // A crashed, flat car that is hit again.
  struck(a, mph) { a.dmg.hit(mph, 0, 0); if (a.dmg.dead || a.dmg.worst >= 2) { a.forGood = true; a.smoke = Math.max(a.smoke, 0.4); } }
  crash(a) { if (a.state === 'crashed') return; this.release(a); a.state = 'crashed'; a.crashT = 0; a.b.kin = false; a.b.awake = true; a.b.braked = true; a.hazard = true; a.off = 0; a.offWant = 0; }
  respawn(a) {
    const ids = Object.keys(lanes), o = this.sim.proxy.o;
    for (let k = 0; k < 30; k++) {
      const L = lanes[ids[Math.floor(this.r() * ids.length)]], s = 4 + this.r() * (L.len - 8); polyAt(L, s, tmp);
      if (Math.hypot(tmp[0] - o[0], tmp[1] - o[2]) < (k < 20 ? 60 : 30) || this.sim.visible(tmp[0], tmp[1])) continue;
      let clear = true; for (const q of this.bodies) if (q !== a.b && Math.hypot(q.x - tmp[0], q.z - tmp[1]) < 9) { clear = false; break; }
      if (clear) { this.spawn(a, L, s); a.b.hit = 0; return; }
    }
  }

  // ---- pedestrians ----------------------------------------------------------------------
  makePeds() {
    const r = this.r;
    this.loops = [];
    for (const b of blocks) {
      if (!b.inner) continue;
      const d = 1.2, x0 = b.x0 + d, x1 = b.x1 - d, z0 = b.z0 + d, z1 = b.z1 - d, rr = b.r - d, pts = [];
      const arc = (cx, cz, a0) => { for (let i = 0; i <= 6; i++) { const a = a0 + i / 6 * Math.PI / 2; pts.push(cx + Math.cos(a) * rr, cz + Math.sin(a) * rr); } };
      arc(x1 - rr, z1 - rr, 0); arc(x0 + rr, z1 - rr, Math.PI / 2); arc(x0 + rr, z0 + rr, Math.PI); arc(x1 - rr, z0 + rr, Math.PI * 1.5); pts.push(pts[0], pts[1]);
      const P = poly(pts); P.block = b; this.loops.push(P);
    }
    const plan = [0, 0, 1, 1, 2, 2, 3, 4, 0, 2];
    for (let i = 0; i < plan.length; i++) {
      const L = this.loops[plan[i]];
      this.peds.push({ loop: L, s: r() * L.len, dir: r() < 0.5 ? 1 : -1, speed: 1.15 + r() * 0.4, state: 'walk', t: 0, x: 0, z: 0, y: 0, yaw: 0, off: 0, offWant: 0, phase: r() * 6, moving: 1, umbrella: r() < 0.6, coat: Math.floor(r() * 6), build: 0.94 + r() * 0.14, pause: 6 + r() * 20, cx: 0, cz: 0, crossDir: 0, idx: i });
    }
    for (const p of this.peds) this.placePed(p);
  }
  placePed(p) {
    const L = p.loop, i = polyAt(L, p.s, tmp), tx = L.pts[i * 2 + 2] - L.pts[i * 2], tz = L.pts[i * 2 + 3] - L.pts[i * 2 + 1], tl = Math.hypot(tx, tz) || 1;
    // loop runs with the block on its left-hand side for dir = 1; the inward normal points at the houses
    const b = L.block; let nx = -tz / tl, nz = tx / tl; if ((b.cx - tmp[0]) * nx + (b.cz - tmp[1]) * nz < 0) { nx = -nx; nz = -nz; }
    p.nx = nx; p.nz = nz; p.x = tmp[0] + nx * p.off; p.z = tmp[1] + nz * p.off; p.y = baseY(p.x, p.z) + KERB;
    if (p.state === 'walk') p.yaw = Math.atan2(tx * p.dir, tz * p.dir);
  }
  stepPed(p, dt) {
    const sim = this.sim, car = sim.car, pb = sim.proxy.box, o = sim.proxy.o;
    const dx = p.x - pb.x, dz = p.z - pb.z, dist = Math.hypot(dx, dz);
    // a car on the pavement, or heading straight for us: step back against the houses and watch it
    let scared = false;
    if (dist < 9) {
      const sp = Math.hypot(car.vel[0], car.vel[2]);
      const px = pb.x + car.vel[0] * 0.7, pz = pb.z + car.vel[2] * 0.7, ex = p.x - px, ez = p.z - pz;
      const near = Math.abs(ex * pb.ux + ez * pb.uz) < pb.hu + 1.1 && Math.abs(ex * pb.vx + ez * pb.vz) < pb.hv + 1.4;
      const onPavement = sdBlocks(pb.x + pb.vx * 1.6, pb.z + pb.vz * 1.6) < 0.25 || sdBlocks(pb.x - pb.vx * 1.6, pb.z - pb.vz * 1.6) < 0.25;
      scared = (near && sp > 1) || (onPavement && dist < 7 && sp > 0.5);
    }
    if (p.state === 'cross') {
      // on the zebra: walk across, run for the kerb if a car is not going to stop
      const run = scared || (dist < 14 && Math.hypot(car.vel[0], car.vel[2]) > 6 && Math.abs(dz) < 5);
      const v = p.speed * (run ? 2.6 : 1.1);
      p.z += p.crossDir * v * dt; p.x += (ZEBRA.x - p.x) * Math.min(1, dt * 2); p.yaw = p.crossDir > 0 ? 0 : Math.PI; p.moving = run ? 2 : 1; p.y = baseY(p.x, p.z) + KERB * smoothstep(RW - 0.3, RW + 0.1, Math.abs(p.z));
      if (Math.abs(p.z) > RW + 1.2 && Math.sign(p.z) === p.crossDir) {   // arrived: join the loop on this side
        const L = this.loops[p.crossDir > 0 ? 0 : 2]; let bs = 0, bd = 1e9;
        for (let s = 0; s < L.len; s += 0.5) { polyAt(L, s, tmp); const d = Math.hypot(tmp[0] - p.x, tmp[1] - p.z); if (d < bd) { bd = d; bs = s; } }
        p.loop = L; p.s = bs; p.state = 'walk'; p.off = 0; p.pause = 10 + this.r() * 20; p.noCross = 25;
      }
      this.pushOut(p, pb); return;
    }
    if (p.state === 'wait') {
      p.t += dt; p.moving = Math.abs(p.off + 0.75) > 0.02 ? 1 : 0; p.off = approach(p.off, -0.75, dt * 1.2); this.placePed(p); p.yaw = p.crossDir > 0 ? 0 : Math.PI;
      // go when the player is not about to drive through, or has stopped for us
      const sp = Math.hypot(car.vel[0], car.vel[2]), ddx = ZEBRA.x - o[0], closing = sp > 1 ? (car.vel[0] * ddx) / sp : 0, far = Math.abs(ddx) / Math.max(sp, 0.5);
      const playerThreat = Math.abs(o[2]) < 6 && Math.abs(ddx) < 45 && closing > 0.5 && sp > 2.5 && far < 4.5;
      let aiThreat = false; for (const a of this.ai) if ((a.seg.id === 'DE' || a.seg.id === 'ED') && Math.abs(a.b.x - ZEBRA.x) < 9 && a.v > 1.2) aiThreat = true;
      if (p.t > 1.4 && !playerThreat && !aiThreat) { p.state = 'cross'; p.t = 0; }
      this.pushOut(p, pb); return;
    }
    if (scared) { p.offWant = 0.95; p.t = 1.2; p.moving = 0; p.yaw += angDiff(Math.atan2(pb.x - p.x, pb.z - p.z), p.yaw) * Math.min(1, dt * 6); }
    else if (p.t > 0) { p.t -= dt; p.moving = 0; }
    else {
      p.offWant = 0; p.moving = 1; p.pause -= dt; if (p.noCross > 0) p.noCross -= dt;
      if (p.pause < 0) { p.pause = 14 + this.r() * 25; p.t = 2 + this.r() * 4; if (this.r() < 0.3) p.dir = -p.dir; }   // stop for a shop window now and then
      p.s += p.dir * p.speed * dt; if (p.s < 0) p.s += p.loop.len; else if (p.s > p.loop.len) p.s -= p.loop.len;
      // passing the zebra on the Fore Street side: sometimes cross
      const bi = this.loops.indexOf(p.loop);
      if ((bi === 0 || bi === 2) && !(p.noCross > 0) && Math.abs(p.x - ZEBRA.x) < 0.5 && Math.abs(Math.abs(p.z) - (RW + 1.2)) < 0.4 && !this.zebraBusy && this.r() < 0.55) { p.state = 'wait'; p.t = 0; p.crossDir = bi === 0 ? -1 : 1; p.offWant = -0.75; }
      else if ((bi === 0 || bi === 2) && Math.abs(p.x - ZEBRA.x) < 0.5 && Math.abs(Math.abs(p.z) - (RW + 1.2)) < 0.4) p.noCross = 3;
    }
    p.off = approach(p.off, p.offWant, dt * (scared ? 3.2 : 1.2));
    this.placePed(p);
    this.pushOut(p, pb);
  }
  // Pedestrians are never run over: if the car's body reaches them they are moved clear of it.
  pushOut(p, pb) {
    const dx = p.x - pb.x, dz = p.z - pb.z, lu = dx * pb.ux + dz * pb.uz, lv = dx * pb.vx + dz * pb.vz, m = 0.42;
    if (Math.abs(lu) < pb.hu + m && Math.abs(lv) < pb.hv + m) {
      const pu = pb.hu + m - Math.abs(lu), pv = pb.hv + m - Math.abs(lv);
      if (pu < pv) { const s = lu >= 0 ? 1 : -1; p.x += pb.ux * pu * s; p.z += pb.uz * pu * s; } else { const s = lv >= 0 ? 1 : -1; p.x += pb.vx * pv * s; p.z += pb.vz * pv * s; }
      p.moving = 2;
    }
  }
}
