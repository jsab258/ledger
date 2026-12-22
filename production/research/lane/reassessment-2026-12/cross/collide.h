// Everything solid, seen from above: walls, posts, cars that crumple and are shoved, light things that fly, and round people. From collide.js, same names.
#pragma once
#include "car.h"
#include <functional>
#include <unordered_map>

inline constexpr int NF = 16, NS = 24; enum Side { FRONT, REAR, LEFT, RIGHT }; inline constexpr Real CELL = 6;
inline int floor_(Real x) { return (int)std::floor(x); }
inline int iclamp(int x, int a, int b) { return x < a ? a : x > b ? b : x; }
inline Real or1(Real x) { return x != 0 ? x : 1; } // JavaScript's "x || 1"

struct CollideNumbers {
  Real dentFrom, crushBase, crushPer, crushSharp, crushSide, tearFrom, jamDent, maxDentEnds, maxDentSides, friction, frictionWall, bounce, spring, springParked, springMover, hitHeight, hitLow, sideGrip, rearGrip, rollGrip, crushCar;
  std::array<Real, 2> nose, hitFull; std::array<Real, 3> creep, aside; std::map<std::string, std::array<Real, 4>> gives;
  struct { Real from, every, step, time, lag, to, slow, deep, wide; } foresee; struct { Real from, to, most; } driverDoor; struct { Real from, full, square, share, dent, felt; } snag; struct { Real from, per, most; } people;
  struct { Real after, dead, gas, wheel, strong, mid, below, speed, push, at, small, keep, notch, giveBack, look, far, little, back, backBelow, wallBelow, wallSpeed, wallKeep, spinBelow, shoveBelow; std::array<Real, 3> shove; } free;
  struct { Real drag, turn, rate; std::array<Real, 2> angle; } rub; struct { std::array<Real, 3> tip; std::array<Real, 4> nod; Real from, per, most, every, wall, other; } throw_;
  void read(const Json& j) {
    READ(dentFrom); READ(crushBase); READ(crushPer); READ(crushSharp); READ(crushSide); READ(tearFrom); READ(jamDent); READ(maxDentEnds); READ(maxDentSides); READ(friction); READ(frictionWall); READ(bounce); READ(spring); READ(springParked); READ(springMover); READ(hitHeight); READ(hitLow); READ(sideGrip); READ(rearGrip); READ(rollGrip); READ(crushCar); READ(nose); READ(hitFull); READ(creep); READ(aside);
    for (auto& [k, v] : j["gives"].obj) get(v, gives[k]);
    R1(foresee, from) R1(foresee, every) R1(foresee, step) R1(foresee, time) R1(foresee, lag) R1(foresee, to) R1(foresee, slow) R1(foresee, deep) R1(foresee, wide) R1(driverDoor, from) R1(driverDoor, to) R1(driverDoor, most) R1(snag, from) R1(snag, full) R1(snag, square) R1(snag, share) R1(snag, dent) R1(snag, felt) R1(people, from) R1(people, per) R1(people, most)
    R1(free, after) R1(free, dead) R1(free, gas) R1(free, wheel) R1(free, strong) R1(free, mid) R1(free, below) R1(free, speed) R1(free, push) R1(free, at) R1(free, small) R1(free, keep) R1(free, notch) R1(free, giveBack) R1(free, look) R1(free, far) R1(free, little) R1(free, back) R1(free, backBelow) R1(free, wallBelow) R1(free, wallSpeed) R1(free, wallKeep) R1(free, spinBelow) R1(free, shoveBelow) R1(free, shove)
    R1(rub, drag) R1(rub, turn) R1(rub, rate) R1(rub, angle) const Json& t = j["throw"]; get(t["tip"], throw_.tip); get(t["nod"], throw_.nod); get(t["from"], throw_.from); get(t["per"], throw_.per); get(t["most"], throw_.most); get(t["every"], throw_.every); get(t["wall"], throw_.wall); get(t["other"], throw_.other);
  }
};
struct Dims { Real front, rear, half, corner, axleF, axleR, mass = 0; void read(const Json& j) { READ(front); READ(rear); READ(half); READ(corner); READ(axleF); READ(axleR); if (j.has("mass")) READ(mass); } };
struct P2 { Real x = 0, z = 0; }; struct Inside { Real depth = 0; int side = 0; };

// ---- the outline of a car, which keeps every dent
class Shell : public ShellLink {
public:
  Dims d; std::vector<float> depth[4], scrape[4]; int version = 0, n = 0; Real L = 0, r = 0, ox = 0, oz = 0, yaw = 0, c = 1, s = 0; std::vector<std::array<int, 2>> pts; std::vector<Real> lx, lz, wx, wz; bool dirty = false, touched = false, hasCabin = false; struct { Real from = 0, to = 0, most = 0; } cabin; Real peak = 0, peakAt = -9;
  explicit Shell(const Dims& dim) : d(dim) {
    for (int i = 0; i < 4; i++) { depth[i].assign(i < 2 ? NF : NS, 0.f); scrape[i].assign(i < 2 ? NF : NS, 0.f); } L = d.front + d.rear;
    for (int k = NF - 1; k >= 0; k--) pts.push_back({ FRONT, k }); for (int k = NS - 1; k >= 0; k--) pts.push_back({ RIGHT, k }); for (int k = 0; k < NF; k++) pts.push_back({ REAR, k }); for (int k = 0; k < NS; k++) pts.push_back({ LEFT, k });
    n = (int)pts.size(); lx.assign(n, 0); lz.assign(n, 0); wx.assign(n, 0); wz.assign(n, 0); r = hypot_(max_(d.front, d.rear), d.half) + Real(.1); shape();
  }
  void reset() override { for (auto& a : depth) std::fill(a.begin(), a.end(), 0.f); for (auto& a : scrape) std::fill(a.begin(), a.end(), 0.f); version++; shape(); }
  Real at(int side, int k) const { return side < 2 ? -d.half + (k + Real(.5)) * 2 * d.half / NF : -d.rear + (k + Real(.5)) * L / NS; }
  int index(int side, Real t) const { return side < 2 ? iclamp(floor_((t + d.half) / (2 * d.half) * NF), 0, NF - 1) : iclamp(floor_((t + d.rear) / L * NS), 0, NS - 1); }
  Real inset(Real over) const { const Real q = d.corner; return over <= 0 ? 0 : q - M::sqrt(max_(0, q * q - over * over)); }
  Real line(int side, Real t) const {
    const int m = side < 2 ? NF : NS; const Real u = side < 2 ? (t + d.half) / (2 * d.half) * m - Real(.5) : (t + d.rear) / L * m - Real(.5); const int i = iclamp(floor_(u), 0, m - 2); const Real f = clamp(u - i, 0, 1), a = depth[side][i], b = depth[side][i + 1], dent = a + (b - a) * f;
    if (side < 2) return (side == FRONT ? d.front : d.rear) - inset(abs_(t) - (d.half - d.corner)) - dent; return d.half - max_(inset(t - (d.front - d.corner)), inset(-t - (d.rear - d.corner))) - dent;
  }
  void shape() { const Real e = d.half - Real(.06), F[2] = { line(FRONT, e), line(FRONT, -e) }, B[2] = { line(REAR, e), line(REAR, -e) }; for (int i = 0; i < n; i++) { const auto [sd, k] = pts[i]; const int q = sd == LEFT ? 0 : 1; const Real t = sd < 2 ? at(sd, k) : clamp(at(sd, k), -B[q], F[q]), v = line(sd, t); if (sd < 2) { lx[i] = t; lz[i] = sd == FRONT ? v : -v; } else { lz[i] = t; lx[i] = sd == LEFT ? v : -v; } } }
  void place(Real x, Real z, Real a) { c = M::cos(a); s = M::sin(a); ox = x; oz = z; yaw = a; for (int i = 0; i < n; i++) { wx[i] = x + lx[i] * c + lz[i] * s; wz[i] = z - lx[i] * s + lz[i] * c; } }
  P2 local(Real x, Real z) const { const Real a = x - ox, b = z - oz; return { a * c - b * s, a * s + b * c }; }
  bool inside(Real x, Real z, Inside& o) const { if (abs_(x) >= d.half || z >= d.front || z <= -d.rear) return false; const Real e[4] = { line(FRONT, x) - z, z + line(REAR, x), line(LEFT, z) - x, x + line(RIGHT, z) }; int b = 0; for (int i = 0; i < 4; i++) { if (e[i] <= 0) return false; if (e[i] < e[b]) b = i; } o.depth = e[b]; o.side = b; return true; }
  Real limitAt(int side, int k, Real limit) const { if (!hasCabin || side != RIGHT) return limit; const Real z = at(side, k); return z > cabin.from && z < cabin.to ? min_(limit, cabin.most) : limit; }
  Real push(int side, int k, Real more, Real limit) { limit = limitAt(side, k, limit); auto& D = depth[side]; const int m = (int)D.size(); const Real step = side < 2 ? 2 * d.half / NF : L / NS, to = min_(limit, D[k] + more), slope = side < 2 ? Real(1.5) : Real(1.1), got = to - D[k]; if (got <= 0) return 0; for (int j = 0; j < m; j++) { const Real w = to - slope * std::abs(j - k) * step; if (w > D[j]) D[j] = (float)(hasCabin ? max_(D[j], limitAt(side, j, w)) : w); } dirty = true; return got; }
  void commit() { if (dirty) { dirty = false; version++; shape(); } }
  Real most(int side) const override { Real m = 0; for (float e : depth[side]) m = max_(m, e); return m; }
};
inline constexpr Real OUTW[4][2] = { { 0, 1 }, { 0, -1 }, { 1, 0 }, { -1, 0 } };

// ---- things: one common head, so that "what did she touch" can be anything
enum class Kind { Box, Post, Car, Loose, Own };
struct Thing { Kind kind = Kind::Box; std::string id, name, mat; virtual ~Thing() = default; };
struct Solid : Thing { Real x = 0, z = 0, hx = 9, hz = 9, r = 0, y0 = 0, h = 9, c = 1, s = 0, rad = 0, eye = 0, snagT = -9; bool on = true, down = false, hasFoot = true; int mark = 0; };
struct Contact { Real x, z, nx, nz, d; int side, k, side2 = -1, k2 = 0; bool sharp = false, soft = false, siden = false, side2n = false; Real v0 = 0, j = 0, jt = 0, cap = Real(1e30); };
struct Hit { Real v = 0, slide = 0, x = 0, z = 0, nx = 0, nz = 0, j = 0; bool soft = false, sharp = false; };
class Body { public: virtual ~Body() = default; Shell* shell = nullptr; bool own = false, mover = false; Real tossed = -9, nodded = -9;
  virtual Real m() const = 0; virtual Real I() const = 0; virtual Real x() const = 0; virtual Real z() const = 0; virtual Real vx() const = 0; virtual Real vz() const = 0; virtual Real w() const = 0;
  virtual void hit(Real x, Real z, Real jx, Real jz) = 0; virtual void turn(Real dw) = 0; virtual void move(Real dx, Real dz) = 0; virtual void tip(Real) {} };

// ---- a parked car: slides on its tyres when shoved
class Parked : public Thing, public Body {
public:
  const CollideNumbers& K; const IGround* ground; Dims dim; Shell metal; int model = 1; Real mass, turnI, hx0, hz0, hyaw; Real X = 0, Z = 0, Y = 0, yaw = 0, VX = 0, VZ = 0, W = 0, sway = 0, swayV = 0, nod = 0, nodV = 0, still = 0, tiltP = 0, tiltR = 0, py = 0, pushed = 0, v = 0; bool asleep = true, gone = false, by = false, driving = false, hasWalls = false; std::array<Real, 4> wheelY{}; std::vector<Solid*> walls; mutable Ground o;
  Parked(const std::string& ident, int mod, Real x, Real z, Real a, const Dims& dm, const CollideNumbers& k, const IGround* g) : K(k), ground(g), dim(dm), metal(dm), model(mod), hx0(x), hz0(z), hyaw(a) { id = ident; kind = Kind::Car; mat = "car"; shell = &metal; mass = dm.mass; turnI = dm.mass * (dm.half * dm.half * 4 + M::pow(dm.front + dm.rear, 2)) / 12 * Real(.85); reset(); }
  void reset() { X = hx0; Z = hz0; yaw = hyaw; VX = VZ = W = 0; asleep = true; sway = swayV = nod = nodV = 0; metal.reset(); metal.place(X, Z, yaw); settle(); py = Y; }
  void settle() { const Real c = M::cos(yaw), s = M::sin(yaw), a = dim.half - Real(.14), f = dim.axleF, r = dim.axleR; auto h = [&](Real lx, Real lz) { ground->at(X + lx * c + lz * s, Z - lx * s + lz * c, o); return o.h; }; const Real fl = h(a, f), fr = h(-a, f), rl = h(a, -r), rr = h(-a, -r); Y = (fl + fr + rl + rr) / 4; tiltP = -M::atan2((fl + fr - rl - rr) / 2, f + r); tiltR = M::atan2((fl + rl - fr - rr) / 2, 2 * a); wheelY = { fl, fr, rl, rr }; }
  void impulse(Real x, Real z, Real jx, Real jz) { asleep = false; still = 0; VX += jx / mass; VZ += jz / mass; W += ((z - Z) * jx - (x - X) * jz) / turnI; const Real c = M::cos(yaw), s = M::sin(yaw), side = (jx * c - jz * s) / mass, along = (jx * s + jz * c) / mass; swayV -= side * Real(.42); nodV -= along * Real(.3); }
  void springs(Real dt, Real lean = 0, Real dive = 0, Real damp = Real(2.7)) { swayV += (90 * (lean - sway) - damp * swayV) * dt; sway = clamp(sway + swayV * dt, Real(-.12), Real(.12)); nodV += (110 * (dive - nod) - (damp + Real(.5)) * nodV) * dt; nod = clamp(nod + nodV * dt, Real(-.07), Real(.07)); }
  void step(Real dt) {
    springs(dt); if (asleep) return; const Real c = M::cos(yaw), s = M::sin(yaw), a = dim.half - Real(.14); const auto& Q = K.creep; const auto& Sh = K.free.shove; const Real U = pushed, low = Q[0] + (Sh[2] - Q[0]) * U, N = mass * G / 4 * (low + (1 - low) * smooth(Q[1] + (Sh[0] - Q[1]) * U, Q[2] + (Sh[1] - Q[2]) * U, hypot_(VX, VZ) + abs_(W))); Real Fx = 0, Fz = 0, T = 0;
    const Real P[4][3] = { { a, dim.axleF, 0 }, { -a, dim.axleF, 0 }, { a, -dim.axleR, 1 }, { -a, -dim.axleR, 1 } };
    for (auto& p : P) { const Real lx = p[0], lz = p[1]; const bool rear = p[2] > 0; const Real rx = lx * c + lz * s, rz = -lx * s + lz * c, ux = VX + W * rz, uz = VZ - W * rx, vf = ux * s + uz * c, vl = ux * c - uz * s, sp = hypot_(vf, vl), fl = -N * K.sideGrip * clamp(vl / Real(.15), -1, 1) * (sp > Real(.15) ? abs_(vl) / sp : 1), ff = -N * (rear ? K.rearGrip : K.rollGrip) * clamp(vf / Real(.15), -1, 1) * (rear && sp > Real(.15) ? abs_(vf) / sp : 1), fx = fl * c + ff * s, fz = -fl * s + ff * c; Fx += fx; Fz += fz; T += rz * fx - rx * fz; }
    VX += Fx / mass * dt; VZ += Fz / mass * dt; W += T / turnI * dt; X += VX * dt; Z += VZ * dt; yaw += W * dt;
    if (hypot_(VX, VZ) < Real(.03) && abs_(W) < Real(.03)) { still += dt; if (still > Real(.3)) { asleep = true; VX = VZ = W = 0; } } else still = 0; metal.place(X, Z, yaw); settle();
  }
  Real m() const override { return mass; } Real I() const override { return turnI; } Real x() const override { return X; } Real z() const override { return Z; } Real vx() const override { return VX; } Real vz() const override { return VZ; } Real w() const override { return W; }
  void hit(Real x, Real z, Real jx, Real jz) override { impulse(x, z, jx, jz); } void turn(Real dw) override { W += dw; }
  void move(Real dx, Real dz) override { X += dx; Z += dz; if (asleep && abs_(dx) + abs_(dz) > Real(.002)) { asleep = false; still = 0; } metal.place(X, Z, yaw); }
};

// ---- light things: eight corners fall, tumble and settle
class Loose : public Thing {
public:
  const IGround* ground; Real hx, hy, hz, r, rin, long_, h, m, I[3], homeX, homeY = 0, homeZ, homeYaw; bool round, bit = false, held = false, asleep = true, homeOn = false, laying = false; Real x = 0, y = 0, z = 0, q[4] = { 0, 0, 0, 1 }, vx = 0, vy = 0, vz = 0, wx = 0, wy = 0, wz = 0, still = 0, base = -99, lay = 0, life = 0, pinT = -9, pnx = 0, pnz = 0, off = 0, R[9]; std::array<Real, 7> prev{}; mutable Ground o;
  Loose(const Json& d, bool isRound, const IGround* g) : ground(g) { kind = Kind::Loose; id = d["id"].str; name = mat = d["kind"].str; round = isRound; const Real dr = Real(d["r"].num); hx = d.has("hx") ? Real(d["hx"].num) : dr; hz = d.has("hz") ? Real(d["hz"].num) : dr; hy = Real(d["h"].num) / 2; r = round ? dr : hypot_(hx, hz) * Real(.85); rin = round ? dr : min_(hx, hz); long_ = round || max_(hx, hz) < Real(1.5) * rin ? 0 : max_(hx, hz) - rin; h = Real(d["h"].num); m = Real(d["mass"].num);
    const Real a = Real(4) / 12 * m; I[0] = a * (M::pow(hy, 2) + M::pow(hz, 2)); I[1] = a * (M::pow(hx, 2) + M::pow(hz, 2)); I[2] = a * (M::pow(hx, 2) + M::pow(hy, 2)); homeX = Real(d["x"].num); homeZ = Real(d["z"].num); homeYaw = d.has("yaw") ? Real(d["yaw"].num) : 0; homeOn = d.has("y"); if (homeOn) homeY = Real(d["y"].num); reset(); }
  void reset() { if (!homeOn) { ground->at(homeX, homeZ, o); put(homeX, o.h, homeZ, homeYaw); } else put(homeX, homeY, homeZ, homeYaw); }
  void put(Real nx, Real ny, Real nz, Real yaw) { x = nx; y = ny + hy; z = nz; q[0] = 0; q[1] = M::sin(yaw / 2); q[2] = 0; q[3] = M::cos(yaw / 2); vx = vy = vz = wx = wy = wz = 0; asleep = true; still = 0; keep(); }
  void keep() { prev = { x, y, z, q[0], q[1], q[2], q[3] }; }
  void wake() { if (asleep) life = 0; asleep = false; still = 0; laying = false; }
  Real* mats() { const Real a = q[0], b = q[1], c = q[2], w = q[3]; R[0] = 1 - 2 * (b * b + c * c); R[1] = 2 * (a * b + w * c); R[2] = 2 * (a * c - w * b); R[3] = 2 * (a * b - w * c); R[4] = 1 - 2 * (a * a + c * c); R[5] = 2 * (b * c + w * a); R[6] = 2 * (a * c + w * b); R[7] = 2 * (b * c - w * a); R[8] = 1 - 2 * (a * a + b * b); return R; }
  void turn(Real tx, Real ty, Real tz) { const Real* k = mats(); const Real a = (k[0] * tx + k[1] * ty + k[2] * tz) / I[0], b = (k[3] * tx + k[4] * ty + k[5] * tz) / I[1], c = (k[6] * tx + k[7] * ty + k[8] * tz) / I[2]; wx += k[0] * a + k[3] * b + k[6] * c; wy += k[1] * a + k[4] * b + k[7] * c; wz += k[2] * a + k[5] * b + k[8] * c; }
  void layDown(Real dt) {
    mats(); ground->at(x, z, o); const Real top = max_(o.h, base); const int i = hy <= hx && hy <= hz ? 3 : hx <= hz ? 0 : 6; const bool even = !(o.ny < Real(.95)); const Real nx = even ? o.nx : 0, ny = even ? o.ny : 1, nz = even ? o.nz : 0, g = R[i] * nx + R[i + 1] * ny + R[i + 2] * nz < 0 ? -1 : 1, ax = R[i] * g, ay = R[i + 1] * g, az = R[i + 2] * g;
    Real cx = ay * nz - az * ny, cy = az * nx - ax * nz, cz = ax * ny - ay * nx; const Real l = hypot_(cx, cy, cz), left = M::atan2(l, ax * nx + ay * ny + az * nz); lay = min_(11, lay + 26 * dt); const Real t = min_(left, lay * dt);
    if (l > Real(1e-6) && t > 0) { const Real k = M::sin(t / 2) / l, w = M::cos(t / 2), a = q[0], b = q[1], c = q[2], u = q[3]; cx *= k; cy *= k; cz *= k; q[0] = w * a + cx * u + cy * c - cz * b; q[1] = w * b + cy * u + cz * a - cx * c; q[2] = w * c + cz * u + cx * b - cy * a; q[3] = w * u - cx * a - cy * b - cz * c; mats(); }
    const Real v = hypot_(vx, vz), f = v > 0 ? max_(0, v - Real(5.5) * dt) / v : 0; vx *= f; vz *= f; vy = wx = wy = wz = 0; x += vx * dt; z += vz * dt; const Real foot = top + abs_(R[0] * nx + R[1] * ny + R[2] * nz) * hx + abs_(R[3] * nx + R[4] * ny + R[5] * nz) * hy + abs_(R[6] * nx + R[7] * ny + R[8] * nz) * hz; y = max_(foot, y - 3 * dt);
    if (left - t < Real(.004) && v < Real(.03) && y - foot < Real(.002)) { asleep = true; y = foot; vx = vz = 0; laying = false; }
  }
  void impulse(Real rx, Real ry, Real rz, Real jx, Real jy, Real jz) { wake(); vx += jx / m; vy += jy / m; vz += jz / m; turn(ry * jz - rz * jy, rz * jx - rx * jz, rx * jy - ry * jx); }
  void step(Real dt) {
    keep(); if (asleep) return; if (laying) { layDown(dt); return; }
    vy -= G * dt; const Real w = hypot_(wx, wy, wz), most = bit ? 13 : 25; if (w > most) { wx *= most / w; wy *= most / w; wz *= most / w; }
    x += vx * dt; y += vy * dt; z += vz * dt; { const Real X = q[0], Y = q[1], Z = q[2], k = q[3], a = wx * dt / 2, b = wy * dt / 2, c = wz * dt / 2; q[0] = X + a * k + b * Z - c * Y; q[1] = Y + b * k + c * X - a * Z; q[2] = Z + c * k + a * Y - b * X; q[3] = k - a * X - b * Y - c * Z; const Real l = 1 / hypot_(q[0], q[1], q[2], q[3]); for (Real& e : q) e *= l; }
    mats(); ground->at(x, z, o); const Real top = max_(o.h, base); Real deep = 0; int touch = 0;
    for (int i = 0; i < 8; i++) { const Real lx = i & 1 ? hx : -hx, ly = i & 2 ? hy : -hy, lz = i & 4 ? hz : -hz, rx = R[0] * lx + R[3] * ly + R[6] * lz, ry = R[1] * lx + R[4] * ly + R[7] * lz, rz = R[2] * lx + R[5] * ly + R[8] * lz, d = top - (y + ry); if (d <= 0) continue; deep = max_(deep, d); touch++;
      const Real ux = vx + wy * rz - wz * ry, uy = vy + wz * rx - wx * rz, uz = vz + wx * ry - wy * rx, me = m / (1 + m * (rx * rx + rz * rz) / I[1] * Real(.9)); if (uy < 0) { const Real jy = -(1 + (uy < -1 ? Real(.25) : 0)) * uy * me, vt = hypot_(ux, uz), jt = min_(Real(.55) * jy, vt * me); vx -= vt > Real(1e-4) ? ux / vt * jt / m : 0; vz -= vt > Real(1e-4) ? uz / vt * jt / m : 0; vy += jy / m; turn(ry * (-uz / or1(vt) * jt) - rz * jy, rz * (-ux / or1(vt) * jt) - rx * (-uz / or1(vt) * jt), rx * jy - ry * (-ux / or1(vt) * jt)); } }
    if (deep > 0) { y += deep * Real(.6); wx *= 1 - 2 * dt; wy *= 1 - 2 * dt; wz *= 1 - 2 * dt; } Real e = hypot_(vx, vy, vz) + Real(.2) * hypot_(wx, wy, wz); if (touch > 1 && e < Real(.7) && R[4] > Real(.985)) { y = top + hy; vy = 0; wx = wz = 0; const Real yaw = M::atan2(R[6], R[8]); q[0] = 0; q[1] = M::sin(yaw / 2); q[2] = 0; q[3] = M::cos(yaw / 2); } if (touch > 2 && e < Real(.6)) { const Real k = Real(.82); vx *= k; vz *= k; wx *= k; wy *= k; wz *= k; e = hypot_(vx, vz) + Real(.2) * hypot_(wx, wy, wz); }
    if (bit && touch) { bool stop = e < Real(1.6); if (!stop) { life += dt; stop = life > Real(.9); } if (stop) { lay = Real(1.5); laying = true; return; } } if (touch && e < Real(.16)) { still += dt; if (still > Real(.35)) { asleep = true; vx = vy = vz = wx = wy = wz = 0; } } else still = 0;
  }
};
inline Real heavy(const Loose& o) { return M::sqrt(6 / (6 + o.m)); }
inline Real liftOf(const Loose& o, Real v) { return o.bit ? min_(Real(.7), v * Real(.06)) : min_(3, v * Real(.22)) * heavy(o); }
inline Real highest(const Loose& o) { return o.bit ? Real(2.2) : Real(3.4) * heavy(o); }

struct Soft { Real x, z, r, vx = 0, vz = 0; }; struct Way { bool hit = false; Real nx = 0, nz = 0, d = 0, x = 0, z = 0; bool inside = false; }; struct Face { bool ok = false; Real x = 0, z = 0, d = 0, f = 0, top = 0; const Solid* wall = nullptr; }; struct Round { Real x, z, nx = 0, nz = 0; const Thing* hit = nullptr; };
/** where a line enters an upright box, 0..1 (1 = it does not) */
inline Real slab(Real ox, Real oy, Real oz, Real dx, Real dy, Real dz, Real c, Real s, Real hu, Real hv, Real y0, Real y1) {
  Real t0 = 0, t1 = 1, o = ox * c - oz * s, d = dx * c - dz * s, a, b; if (abs_(d) < Real(1e-9)) { if (o < -hu || o > hu) return 1; } else { a = (-hu - o) / d; b = (hu - o) / d; if (a > b) { t0 = max_(t0, b); t1 = min_(t1, a); } else { t0 = max_(t0, a); t1 = min_(t1, b); } if (t0 > t1) return 1; }
  if (abs_(dy) < Real(1e-9)) { if (oy < y0 || oy > y1) return 1; } else { a = (y0 - oy) / dy; b = (y1 - oy) / dy; if (a > b) { t0 = max_(t0, b); t1 = min_(t1, a); } else { t0 = max_(t0, a); t1 = min_(t1, b); } if (t0 > t1) return 1; }
  o = ox * s + oz * c; d = dx * s + dz * c; if (abs_(d) < Real(1e-9)) { if (o < -hv || o > hv) return 1; } else { a = (-hv - o) / d; b = (hv - o) / d; if (a > b) { t0 = max_(t0, b); t1 = min_(t1, a); } else { t0 = max_(t0, a); t1 = min_(t1, b); } if (t0 > t1) return 1; } return t0 > 0 ? t0 : 1;
}

class Collide {
public:
  const CollideNumbers& K; const IGround* ground; std::vector<std::unique_ptr<Solid>> solids; std::vector<std::array<Real, 6>> over; std::unordered_map<int, std::vector<Solid*>> grid; std::vector<std::unique_ptr<Solid>> gates; std::vector<Parked*> parked, movers; bool haveMovers = false; std::vector<Loose*> loose; std::vector<Soft> soft; Real time = 0; std::map<std::string, Real> last; std::vector<Solid*> found; int mark = 0;
  Car* car = nullptr; Shell* metal = nullptr; std::vector<Contact> list, saw, look, gave; std::unique_ptr<Shell> scout; std::vector<Parked*> busy; Real blow = 0, seeT = 0, lastHit = -9, backT = 0; bool hadHit = false, ghost = false, loosen = false; struct { bool on = false; const Thing* thing = nullptr; const Solid* solid = nullptr; const Parked* other = nullptr; int kind = 0; Hit h; } touching; // kind 0 wall, 1 post, 2 car
  struct { bool has = false; Real x = 0, z = 0, yaw = 0; int n = 0; } fit; struct { Real t = 0, keep = 0, look = 0, side = 0, wall = 0, off = 0; int g = 0; } work; struct { bool has = false; Real x = 0, z = 0, v = 0; } went; std::function<void(Loose&, Real)> onFlick;
  struct Own : Body { Car* car; Collide* W; Real m() const override { return car->H.mass; } Real I() const override { return car->H.inertia[1]; } Real x() const override { return car->px; } Real z() const override { return car->pz; } Real vx() const override { return car->vx; } Real vz() const override { return car->vz; } Real w() const override { return car->wy; }
    void hit(Real x, Real z, Real jx, Real jz) override { const auto& K = W->K; const Real H = K.hitHeight; car->impulse(x, car->y + H + (K.hitLow - H) * clamp((W->blow - K.hitFull[0]) / (K.hitFull[1] - K.hitFull[0]), 0, 1), z, jx, 0, jz); } void turn(Real dw) override { car->wy += dw; }
    void tip(Real a) override { const Real* R = car->R; car->wx += R[0] * a; car->wy += R[1] * a; car->wz += R[2] * a; } void move(Real dx, Real dz) override { car->px += dx; car->pz += dz; car->x += dx; car->z += dz; shell->place(car->x, car->z, car->yaw); } } body; struct OwnThing : Thing { OwnThing() { kind = Kind::Own; id = "own"; } } ownThing;

  Collide(const Json& layout, const CollideNumbers& k, const IGround* g) : K(k), ground(g) {
    for (auto& e : layout["OVER"].arr) { std::array<Real, 6> a; get(e, a); over.push_back(a); }
    for (auto& e : layout["STATICS"].arr) { auto s = std::make_unique<Solid>(); s->id = e["id"].str; s->name = e["name"].str; s->mat = e["mat"].str; s->kind = e["kind"].str == "box" ? Kind::Box : Kind::Post; s->x = Real(e["x"].num); s->z = Real(e["z"].num); s->y0 = Real(e["y0"].num); s->h = Real(e["h"].num); s->eye = e.has("eye") ? Real(e["eye"].num) : s->h; const Real yaw = e.has("yaw") ? Real(e["yaw"].num) : 0; s->c = M::cos(yaw); s->s = M::sin(yaw); const bool box = s->kind == Kind::Box; if (box) { s->hx = Real(e["hx"].num); s->hz = Real(e["hz"].num); s->rad = hypot_(s->hx, s->hz); } else { s->r = Real(e["r"].num); s->rad = s->r; } solids.push_back(std::move(s)); }
    for (auto& p : solids) { Solid& s = *p; const bool box = s.kind == Kind::Box; const Real ex = box ? abs_(s.c) * s.hx + abs_(s.s) * s.hz : s.r, ez = box ? abs_(s.s) * s.hx + abs_(s.c) * s.hz : s.r; for (int i = floor_((s.x - ex) / CELL); i <= floor_((s.x + ex) / CELL); i++) for (int j = floor_((s.z - ez) / CELL); j <= floor_((s.z + ez) / CELL); j++) grid[i * 4096 + j].push_back(&s); }
  }
  void adopt(Car& c, Shell& shell) { car = &c; metal = &shell; c.shell = &shell; shell.hasCabin = true; shell.cabin = { K.driverDoor.from, K.driverDoor.to, K.driverDoor.most }; body.car = &c; body.W = this; body.shell = &shell; body.own = true; shell.place(c.x, c.z, c.yaw); }
  const std::vector<Solid*>& near(Real x, Real z, Real r) { found.clear(); const int m = ++mark; for (int i = floor_((x - r) / CELL); i <= floor_((x + r) / CELL); i++) for (int j = floor_((z - r) / CELL); j <= floor_((z + r) / CELL); j++) { auto a = grid.find(i * 4096 + j); if (a != grid.end()) for (Solid* s : a->second) if (s->mark != m) { s->mark = m; if (!s->down && hypot_(s->x - x, s->z - z) < r + s->rad) found.push_back(s); } } return found; }

  // ---- contacts between a car's outline and a thing
  void onBox(const Shell& S, const Solid& b, std::vector<Contact>& out) const {
    const Real cu0 = (S.ox - b.x) * b.c - (S.oz - b.z) * b.s, cv0 = (S.ox - b.x) * b.s + (S.oz - b.z) * b.c, outU = cu0 > b.hx ? 1 : cu0 < -b.hx ? -1 : 0, outV = cv0 > b.hz ? 1 : cv0 < -b.hz ? -1 : 0, wayU = outU != 0 ? outU : or1(sign_(cu0)), wayV = outV != 0 ? outV : or1(sign_(cv0));
    for (int i = 0; i < S.n; i++) { const Real dx = S.wx[i] - b.x, dz = S.wz[i] - b.z, u = dx * b.c - dz * b.s, v = dx * b.s + dz * b.c; if (abs_(u) >= b.hx || abs_(v) >= b.hz) continue; const Real du = b.hx - u * wayU, dv = b.hz - v * wayV; const bool useU = outU != 0 && outV != 0 ? du < dv : outU != 0 ? true : outV != 0 ? false : du < dv; const Real g = useU ? wayU : wayV; out.push_back({ S.wx[i], S.wz[i], useU ? g * b.c : g * b.s, useU ? -g * b.s : g * b.c, useU ? du : dv, S.pts[i][0], S.pts[i][1] }); }
    for (int i = 0; i < 4; i++) { const Real u = i & 1 ? b.hx : -b.hx, v = i & 2 ? b.hz : -b.hz, x = b.x + u * b.c + v * b.s, z = b.z - u * b.s + v * b.c; const P2 l = S.local(x, z); Inside o; if (!S.inside(l.x, l.z, o)) continue; const Real* e = OUTW[o.side]; Contact c{ x, z, -(e[0] * S.c + e[1] * S.s), -(-e[0] * S.s + e[1] * S.c), o.depth, o.side, S.index(o.side, o.side < 2 ? l.x : l.z) }; c.sharp = true; out.push_back(c); }
  }
  void onPost(const Shell& S, Real x, Real z, Real r, std::vector<Contact>& out) const {
    const P2 l = S.local(x, z); const Real px = l.x, pz = l.z; const Dims& d = S.d; if (abs_(px) > d.half + r || pz > d.front + r || pz < -d.rear - r) return; Inside o;
    if (S.inside(px, pz, o)) { const Real* e = OUTW[o.side]; Contact c{ x, z, -(e[0] * S.c + e[1] * S.s), -(-e[0] * S.s + e[1] * S.c), o.depth + r, o.side, S.index(o.side, o.side < 2 ? px : pz) }; c.sharp = true; out.push_back(c); return; }
    Real best = Real(1e9), bx = 0, bz = 0; int bi = 0; for (int i = 0; i < S.n; i++) { const int j = (i + 1) % S.n; const Real ax = S.lx[i], az = S.lz[i], ex = S.lx[j] - ax, ez = S.lz[j] - az, t = clamp(((px - ax) * ex + (pz - az) * ez) / or1(ex * ex + ez * ez), 0, 1), qx = ax + ex * t, qz = az + ez * t, q = hypot_(px - qx, pz - qz); if (q < best) { best = q; bx = qx; bz = qz; bi = t < Real(.5) ? i : j; } }
    if (best < r) { const Real nx = (bx - px) / or1(best), nz = (bz - pz) / or1(best); Contact c{ x + (nx * S.c + nz * S.s) * r, z + (-nx * S.s + nz * S.c) * r, nx * S.c + nz * S.s, -nx * S.s + nz * S.c, r - best, S.pts[bi][0], S.pts[bi][1] }; c.sharp = true; out.push_back(c); }
  }
  void onSolid(const Shell& S, const Solid& s, std::vector<Contact>& out) const { if (s.kind == Kind::Box) onBox(S, s, out); else onPost(S, s.x, s.z, s.r, out); }
  void onCar(const Shell& A, const Shell& B, std::vector<Contact>& out) const {
    if (hypot_(A.ox - B.ox, A.oz - B.oz) > A.r + B.r) return; Inside o;
    for (int i = 0; i < A.n; i++) { const P2 l = B.local(A.wx[i], A.wz[i]); if (!B.inside(l.x, l.z, o)) continue; const Real* e = OUTW[o.side]; Contact c{ A.wx[i], A.wz[i], e[0] * B.c + e[1] * B.s, -e[0] * B.s + e[1] * B.c, o.depth, A.pts[i][0], A.pts[i][1] }; c.side2 = o.side; c.k2 = B.index(o.side, o.side < 2 ? l.x : l.z); out.push_back(c); }
    for (int i = 0; i < B.n; i++) { const P2 l = A.local(B.wx[i], B.wz[i]); if (!A.inside(l.x, l.z, o)) continue; const Real* e = OUTW[o.side]; Contact c{ B.wx[i], B.wz[i], -(e[0] * A.c + e[1] * A.s), -(-e[0] * A.s + e[1] * A.c), o.depth, o.side, A.index(o.side, o.side < 2 ? l.x : l.z) }; c.side2 = B.pts[i][0]; c.k2 = B.pts[i][1]; out.push_back(c); }
  }
  struct Vel { Real x, z, n; };
  static Vel closing(const Contact& c, const Body& A, const Body* B) { Vel o; o.x = A.vx() + A.w() * (c.z - A.z()); o.z = A.vz() - A.w() * (c.x - A.x()); if (B) { o.x -= B->vx() + B->w() * (c.z - B->z()); o.z -= B->vz() - B->w() * (c.x - B->x()); } o.n = o.x * c.nx + o.z * c.nz; return o; }
  static void face(Contact& c, const Shell& S, bool second, Real sg) { int& side = second ? c.side2 : c.side; int& k = second ? c.k2 : c.k; bool& n = second ? c.side2n : c.siden; const Real* e = OUTW[side]; const Real ax = c.nx * sg, az = c.nz * sg, lx = ax * S.c - az * S.s, lz = ax * S.s + az * S.c; n = false; if (-(e[0] * lx + e[1] * lz) > Real(.4)) return; n = true; const P2 o = S.local(c.x, c.z); if (abs_(lz) > abs_(lx)) { side = lz < 0 ? FRONT : REAR; k = S.index(side, o.x); } else { side = lx < 0 ? LEFT : RIGHT; k = S.index(side, o.z); } }
  Real yields(const Contact& c, const Shell& S) const { const auto& N = K.nose; return c.side < 2 ? N[0] + (1 - N[0]) * min_(1, S.depth[c.side][c.k] / N[1]) : 1; }
  Real room(const Contact& c, const Shell& S, const Body* B) const { const Real a = S.limitAt(c.side, c.k, c.side < 2 ? K.maxDentEnds : K.maxDentSides) - S.depth[c.side][c.k]; return B ? max_(a, (c.side2 < 2 ? K.maxDentEnds : K.maxDentSides) - B->shell->depth[c.side2][c.k2]) : a; }

  using Tell = std::function<void(const Hit&)>;
  Real solve(std::vector<Contact>& L, Body& A, Body* B, Real dt, const Tell& tell) {
    Shell& lastS = B ? *B->shell : *A.shell; const bool wall = !B && A.own; const Real w0 = A.w(), w1 = B ? B->w() : 0; if (L.empty()) { lastS.peak = 0; return 0; } Shell& S = *A.shell; for (Contact& c : L) { face(c, S, false, 1); if (B) face(c, *B->shell, true, -1); } Real vMax = 0, slide = 0, hx = 0, hz = 0, nx = 0, nz = 0, took = 0; int hn = 0;
    for (Contact& c : L) { const Vel v = closing(c, A, B); c.v0 = -v.n; c.j = 0; c.jt = 0; c.soft = c.v0 > K.dentFrom; if (c.v0 > vMax) vMax = c.v0; hx += c.x; hz += c.z; nx += c.nx; nz += c.nz; hn++; }
    int nsoft = 0; for (Contact& c : L) nsoft += c.soft; Real spring = 0; if (nsoft) { lastS.peak = max_(time - lastS.peakAt < Real(.15) ? lastS.peak : 0, vMax); lastS.peakAt = time; } else if (lastS.peak > Real(2.5)) { if (time - lastS.peakAt < Real(.15)) spring = (B ? B->mover ? K.springMover : K.springParked : K.spring) * lastS.peak; lastS.peak = 0; } if (A.own) blow = lastS.peak;
    const bool tear = wall && !loosen && hypot_(A.vx(), A.vz()) > K.tearFrom; const Real count = (Real)L.size();
    for (int it = 0; it < 6; it++) for (Contact& c : L) { const Vel v = closing(c, A, B); const Real rax = c.x - A.x(), raz = c.z - A.z(), ta = raz * c.nx - rax * c.nz; Real im = 1 / A.m() + ta * ta / A.I(); if (B) { const Real tb = (c.z - B->z()) * c.nx - (c.x - B->x()) * c.nz; im += 1 / B->m() + tb * tb / B->I(); }
      Real j = -(v.n - (c.soft ? 0 : max_(spring, c.v0 < Real(.6) ? 0 : K.bounce * c.v0))) / im, cap = Real(1e30); if (c.soft || (tear && c.sharp && c.d < Real(.03))) { const Real rm = room(c, S, B); cap = rm > Real(.01) ? (B ? K.crushCar : yields(c, S)) * (K.crushBase / (nsoft ? Real(nsoft) : count) + (c.sharp && !B ? K.crushSharp : K.crushPer)) * (c.side < 2 && (!B || c.side2 < 2) ? 1 : K.crushSide) * dt : Real(1e30); if (!c.soft) { c.cap = cap; cap += max_(spring, 0) / im; } } const Real J = clamp(c.j + j, 0, cap); j = J - c.j; c.j = J; if (j != 0) { A.hit(c.x, c.z, c.nx * j, c.nz * j); if (B) B->hit(c.x, c.z, -c.nx * j, -c.nz * j); took += j; }
      const Real tx = -c.nz, tz = c.nx, vt = v.x * tx + v.z * tz, tt = raz * tx - rax * tz; Real imt = 1 / A.m() + tt * tt / A.I(); if (B) { const Real tb = (c.z - B->z()) * tx - (c.x - B->x()) * tz; imt += 1 / B->m() + tb * tb / B->I(); } const Real mu = loosen ? 0 : wall ? K.frictionWall : K.friction, jt = clamp(c.jt - vt / imt / count, -mu * c.j, mu * c.j) - c.jt; c.jt += jt; if (jt != 0) { if (wall && c.side > 1) A.hit(A.x(), A.z(), tx * jt, tz * jt); else A.hit(c.x, c.z, tx * jt, tz * jt); if (B) B->hit(c.x, c.z, -tx * jt, -tz * jt); } slide = max_(slide, abs_(vt)); }
    auto worn = [&](Shell& q, int side, int k, bool sf) { float& a = q.scrape[side][k]; a = (float)min_(1, a + slide * dt * Real(.8) + (sf ? Real(.25) : 0)); q.touched = true; };
    for (Contact& c : L) { if (c.soft || (c.cap < Real(1e9) && c.j >= c.cap * Real(.98))) { const Real lim = c.side < 2 ? K.maxDentEnds : K.maxDentSides; if (B) { if (!c.siden) S.push(c.side, c.k, c.d * Real(.55), lim); if (!c.side2n) B->shell->push(c.side2, c.k2, c.d * Real(.55), c.side2 < 2 ? K.maxDentEnds : K.maxDentSides); } else if (!c.siden) S.push(c.side, c.k, c.d, lim); }
      if (slide > Real(.6)) { worn(S, c.side, c.k, c.soft); if (B) worn(*B->shell, c.side2, c.k2, c.soft); } }
    for (Shell* q : { &S, B ? B->shell : nullptr }) if (q) { if (q->dirty) { q->commit(); q->place(q->ox, q->oz, q->yaw); } if (q->touched) { q->touched = false; q->version++; } }
    const Real nl = or1(hypot_(nx, nz)); if (wall && slide > 2) rub(A, nx / nl, nz / nl, slide, dt); if (nsoft && vMax > K.throw_.from) toss(A, B, vMax, w0, w1, hx / hn, hz / hn); else if (A.own && vMax > K.throw_.nod[0]) nod(A, vMax, hx / hn, hz / hn);
    if (tell) { Hit h{ vMax, slide, hx / hn, hz / hn, nx / nl, nz / nl, took, nsoft > 0, false }; for (Contact& c : L) h.sharp = h.sharp || c.sharp; tell(h); } return vMax;
  }
  void rub(Body& A, Real nx, Real nz, Real slide, Real dt) {
    const auto& Q = K.rub; const Real sp = hypot_(A.vx(), A.vz()); if (sp < 1) return; const Real j = min_(Q.drag * smooth(1, 6, slide) * dt, sp * Real(.5)) * A.m(), jx = -A.vx() / sp * j, jz = -A.vz() / sp * j; A.hit(A.x(), A.z(), jx, jz);
    const Real s = M::sin(car->yaw), c = M::cos(car->yaw), along = s * nx + c * nz; if (abs_(along) > Real(.35)) return; const Real left = c * nx - s * nz, away = sign_(left), into = -car->steerWheel * -away, want = Q.angle[0] + (Q.angle[1] - Q.angle[0]) * clamp(into, 0, 1); if (into < Real(-.25) || along > want || A.w() * away > Q.rate) return; A.turn(away * min_(Q.turn * dt, Q.rate - A.w() * away));
  }
  void nod(Body& A, Real v, Real x, Real z) { const auto& Q = K.throw_; if (!A.own || time - A.nodded < Q.nod[3]) return; A.nodded = time; const Real s = A.shell->local(x, z).z; if (abs_(s) > Real(1.4)) A.tip(sign_(s) * max_(min_(Q.tip[2], max_(0, v - Q.tip[0]) * Q.tip[1]), min_(Q.nod[2], max_(0, v - Q.nod[0]) * Q.nod[1]))); }
  void toss(Body& A, Body* B, Real v, Real w0, Real w1, Real x, Real z) { const auto& Q = K.throw_; if (time - A.tossed < Q.every) return; A.tossed = time; const Real a = min_(Q.most, (v - Q.from) * Q.per), da = A.w() - w0, side = abs_(da) > Real(.02) ? sign_(da) : M::sin(x * Real(12.7) + z * Real(7.3)) < 0 ? -1 : 1; A.turn(side * a * (B ? 1 : Q.wall)); nod(A, v, x, z); if (B) { const Real db = B->w() - w1; B->turn((abs_(db) > Real(.02) ? sign_(db) : -side) * a * Q.other); } }
  Real part(std::vector<Contact>& L, Body& A, Body* B) {
    Real mx = 0, mz = 0, deep = 0; for (int it = 0; it < 3; it++) for (Contact& c : L) { const Real left = c.d - Real(.001) - (mx * c.nx + mz * c.nz); if (!it) deep = max_(deep, c.d); if (left > 0) { mx += c.nx * left; mz += c.nz * left; } }
    if (mx != 0 || mz != 0) { const Real l = hypot_(mx, mz), f = l > Real(.25) ? Real(.25) / l : 1; mx *= f; mz *= f; if (B) { const Real g = B->m() / (A.m() + B->m()); A.move(mx * g, mz * g); B->move(-mx * (1 - g), -mz * (1 - g)); } else A.move(mx, mz); } return deep;
  }
  bool gen(Body& A, const Solid& b) { list.clear(); onSolid(*A.shell, b, list); return !list.empty(); }
  bool gen(Body& A, const Parked& b) { list.clear(); onCar(*A.shell, b.metal, list); return !list.empty(); }
  static bool close(const Parked& p, const Parked& q) { return abs_(p.X - q.X) < 7 && abs_(p.Z - q.Z) < 7; }

  void step(Real dt) {
    time += dt; Shell& S = *metal; S.place(car->x, car->z, car->yaw); touching.on = false; std::vector<Solid*> around; if (!ghost) around = near(car->x, car->z, S.r + Real(.6));
    for (Solid* s : around) if (gen(body, *s)) { if (K.gives.count(s->name) && knock(*s, list)) continue; const int kd = s->kind == Kind::Box ? 0 : 1; solve(list, body, nullptr, dt, [&](const Hit& h) { report(kd, s, s, nullptr, s->mat, h); }); if (s->kind == Kind::Post) snag(*s, list); }
    busy.clear(); for (Parked* p : parked) { const bool by = abs_(p->X - car->x) < 7 && abs_(p->Z - car->z) < 7; if (by || !p->asleep) { p->by = by; p->hasWalls = false; busy.push_back(p); } }
    for (Parked* p : busy) { const bool on = p->by && gen(body, *p); if (on) solve(list, body, p, dt, [&](const Hit& h) { report(2, p, nullptr, p, "car", h); }); const auto& F = K.free; p->pushed = on && car->engineOn && car->thrA > F.gas && abs_(car->speed) < F.shoveBelow && time - lastHit > Real(.8) ? min_(1, p->pushed + dt * 2) : max_(0, p->pushed - dt * 4); p->step(dt); if (p->asleep) continue;
      p->walls = near(p->X, p->Z, p->metal.r + Real(.6)); p->hasWalls = true; for (Solid* s : p->walls) if (gen(*p, *s)) solve(list, *p, nullptr, dt, [&](const Hit& h) { second(h, *p, s->id, s->mat); }); for (Parked* q : parked) if (q != p && close(*p, *q) && gen(*p, *q)) solve(list, *p, q, dt, [&](const Hit& h) { second(h, *p, q->id, "car"); }); }
    for (int r = 0; r < 6; r++) { Real deep = 0; for (Parked* p : busy) { if (p->by && gen(body, *p)) deep = max_(deep, part(list, body, p)); if (p->asleep) continue; for (Parked* q : parked) if (q != p && close(*p, *q) && gen(*p, *q)) deep = max_(deep, part(list, *p, q)); if (!p->hasWalls) { p->walls = near(p->X, p->Z, p->metal.r + Real(.6)); p->hasWalls = true; } for (Solid* s : p->walls) if (gen(*p, *s)) deep = max_(deep, part(list, *p, nullptr)); } for (Solid* s : around) if (gen(body, *s)) deep = max_(deep, part(list, body, nullptr)); if (deep < Real(.004)) break; }
    if (!soft.empty()) yieldTo(dt);
    foresee(dt); jam(around); workFree(dt); if (backT > Real(.5)) furrow(around);
    for (Loose* o : loose) if (!o->held) { if (abs_(o->x - car->x) < 4 && abs_(o->z - car->z) < 4) flick(*o, dt); for (Parked* p : moving()) if (!p->gone && abs_(o->x - p->X) < 4 && abs_(o->z - p->Z) < 4) knocked(*o, *p); if (!o->asleep) o->base = under(*o); o->step(dt); if (!o->asleep) { bounce(*o); meet(*o); } }
  }
  std::vector<Parked*>& moving() { if (!haveMovers) { haveMovers = true; for (Parked* p : parked) if (p->mover) movers.push_back(p); } return movers; }
  void snag(Solid& s, std::vector<Contact>& L) {
    const auto& Q = K.snag; Body& A = body; Shell& S = *metal; const bool fresh = time - s.snagT > Real(.5); s.snagT = time; const Real v = hypot_(A.vx(), A.vz()); if (!fresh || v < Q.from || L.empty()) return; size_t bi = 0; for (size_t i = 0; i < L.size(); i++) if (L[i].d > L[bi].d) bi = i; const Contact c = L[bi]; if (abs_(A.vx() * c.nx + A.vz() * c.nz) / v > Q.square) return; const Real w = clamp((v - Q.from) / (Q.full - Q.from), Real(.25), 1), j = A.m() * v * Q.share * w, jx = -A.vx() / v * j, jz = -A.vz() / v * j; A.hit(c.x, c.z, jx, jz);
    S.push(c.side, c.k, Q.dent * w, c.side < 2 ? K.maxDentEnds : K.maxDentSides); S.commit(); S.place(car->x, car->z, car->yaw); S.version++; last.erase(s.id); report(1, &s, &s, nullptr, s.mat, Hit{ v * Q.felt, v, c.x, c.z, c.nx, c.nz, j, true, true });
  }
  void yieldTo(Real dt) {
    const auto& Q = K.people; auto one = [&](const Shell& S, const Body& A, auto still) { Real left = Q.most * dt; for (const Soft& p : soft) { if (abs_(p.x - S.ox) > S.r + p.r || abs_(p.z - S.oz) > S.r + p.r) continue; gave.clear(); onPost(S, p.x, p.z, p.r, gave); for (const Contact& c : gave) { const Vel v = closing(c, A, nullptr); const Real n = v.n - p.vx * c.nx - p.vz * c.nz; if (n >= 0 || left <= 0) continue; const Real j = min_(min_(-n, min_(Q.most, Q.from + Q.per * c.d) * dt), left); left -= j; still(c.nx * j, c.nz * j); } } };
    Body& A = body; one(*metal, A, [&](Real x, Real z) { A.hit(A.x(), A.z(), x * A.m(), z * A.m()); car->softT = time; });
    for (Parked* p : moving()) if (!p->gone && !p->asleep) one(p->metal, *p, [&](Real x, Real z) { if (p->driving) p->v += x * M::sin(p->yaw) + z * M::cos(p->yaw); else { p->VX += x; p->VZ += z; } });
  }
  void foresee(Real dt) {
    const auto& Q = K.foresee; const Dims& D = metal->d; if (!(car->cornerT > 0) || ghost || car->speed < Q.from) { car->meets = 9; seeT = 0; return; } if ((seeT -= dt) > 0) return; seeT = Q.every;
    if (!scout) { Dims w = D; w.front = D.front + Q.wide; w.half = D.half + Q.wide; scout = std::make_unique<Shell>(w); } Shell& S = *scout; const Real h = Q.step, to = max_(Q.to, car->cornerTo); Real yaw = car->yaw, v = car->speed, w = car->wy, x = car->x - M::sin(yaw) * D.axleR, z = car->z - M::cos(yaw) * D.axleR; car->meets = 9;
    for (Real t = h; t <= Q.time; t += h) {
      w += (car->turnAt(v, car->stick) - w) * min_(1, h / Q.lag); yaw += w * h; v = max_(min_(v, to), v - Q.slow * h); const Real s = M::sin(yaw), c = M::cos(yaw); x += s * v * h; z += c * v * h; S.place(x + s * D.axleR, z + c * D.axleR, yaw); saw.clear();
      for (Solid* q : near(S.ox, S.oz, S.r + Real(.3))) if (!q->down) onSolid(S, *q, saw); for (Parked* p : parked) if (!p->gone && abs_(p->X - S.ox) < 5 && abs_(p->Z - S.oz) < 5 && hypot_(p->VX, p->VZ) < Real(.5)) onCar(S, p->metal, saw);
      for (Contact& q : saw) if (q.d > Q.deep) { car->meets = t; return; }
    }
  }
  void jam(const std::vector<Solid*>& around) {
    auto& F = fit; Real deep = 0; Contact h{}, tip{}; bool hasTip = false; Solid* by = nullptr; for (Solid* s : around) if (!s->down && gen(body, *s)) for (Contact& q : list) { if (q.d > deep) { deep = q.d; h = q; by = s; } if (q.sharp && !(hasTip && tip.d >= q.d)) { tip = q; hasTip = true; } }
    if (deep < Real(.03)) { F.has = true; F.x = car->x; F.z = car->z; F.yaw = car->yaw; F.n = 0; return; } if (deep < Real(.045) || !F.has || !(hypot_(car->x - F.x, car->z - F.z) < Real(.8)) || ++F.n > 3) return;
    const Real v = hypot_(car->vx, car->vz); const Hit at{ v * Real(.7), 0, h.x, h.z, h.nx, h.nz }; car->shift(F.x, F.z, F.yaw); metal->place(car->x, car->z, car->yaw); car->vx *= Real(.15); car->vz *= Real(.15); car->wy *= Real(.15);
    { Contact q = hasTip ? tip : h; Shell& S = *metal; face(q, S, false, 1); const Real lim = q.side < 2 ? K.maxDentEnds : K.maxDentSides, more = min_(lim, K.jamDent * max_(0, v - Real(1.5))) - S.depth[q.side][q.k]; if (more > 0) { S.push(q.side, q.k, more, lim); S.commit(); S.place(car->x, car->z, car->yaw); } }
    report(by->kind == Kind::Box ? 0 : 1, by, by, nullptr, by->mat, at);
  }
  void second(const Hit& h, const Parked& p, const std::string& other, const std::string& mat) { if (h.v > 1) { Event e{ "hit" }; e.v = h.v; e.x = h.x; e.y = p.Y + Real(.5); e.z = h.z; e.nx = h.nx; e.nz = h.nz; e.mat = mat; e.kind = "other"; e.other = other; e.second = true; car->events.push_back(e); } }
  void furrow(const std::vector<Solid*>& around) {
    Shell& S = *metal; for (Solid* o : around) if (!o->down && gen(body, *o)) for (Contact& c : list) { if (c.side < 2) continue; auto& a = S.depth[c.side]; const Real lim = K.maxDentSides; if (a[c.k] < lim) S.push(c.side, c.k, Real(.002), lim); for (int k = c.k + 1; k < std::min((int)a.size(), c.k + 3); k++) if (a[k] < a[c.k]) S.push(c.side, k, min_(Real(.004), Real(a[c.k]) - Real(a[k]) + Real(.001)), lim); } if (S.dirty) { S.commit(); S.place(car->x, car->z, car->yaw); S.version++; }
  }
  Real wayRound(const Solid* os, const Parked* op, int g, int dir) {
    Shell& S = *metal; const Real half = S.d.half, c = S.c, s = S.s, x = car->x, z = car->z, yaw = car->yaw; auto side = [&](Real a, Real b) { return (a - x) * c - (b - z) * s; }; Real a = Real(1e9), b = Real(-1e9); auto see = [&](Real px, Real pz) { const Real u = side(px, pz); if (u < a) a = u; if (u > b) b = u; };
    if (op) for (int i = 0; i < op->metal.n; i++) see(op->metal.wx[i], op->metal.wz[i]); else if (os->kind == Kind::Post) { const Real u = side(os->x, os->z); a = u - os->r; b = u + os->r; } else for (int i = 0; i < 4; i++) { const Real u = i & 1 ? os->hx : -os->hx, v = i & 2 ? os->hz : -os->hz; see(os->x + u * os->c + v * os->s, os->z - u * os->s + v * os->c); }
    const Real d = g > 0 ? b + half + Real(.06) : half - a + Real(.06); if (d < 0) return Real(.02) * g; bool ok = true; auto deep = [&] { for (Contact& h : look) if (h.d > Real(.06)) return true; return false; };
    const Real T[3][2] = { { d * Real(.5), 0 }, { d, 0 }, { d, Real(.7) * dir } }; for (auto& t : T) { const Real q = t[0], on = t[1]; S.place(x + c * g * q + s * on, z - s * g * q + c * on, yaw); for (Solid* w : near(S.ox, S.oz, S.r + Real(.3))) { if (w == os || w->down) continue; look.clear(); onSolid(S, *w, look); if (deep()) { ok = false; break; } } if (ok) for (Parked* p : parked) { if (p == op || p->gone || abs_(p->X - S.ox) > 5 || abs_(p->Z - S.oz) > 5) continue; look.clear(); onCar(S, p->metal, look); if (deep()) { ok = false; break; } } if (!ok) break; }
    S.place(x, z, yaw); return ok ? d * g : 0;
  }
  void workFree(Real dt) {
    const auto& F = K.free; Body& A = body; const bool t = touching.on; const Hit& h = touching.h; const Real s = M::sin(car->yaw), c = M::cos(car->yaw); const int dir = car->rev ? -1 : 1; const Dims& D = metal->d; auto& W = work; Real slack = 0;
    auto push = [&](Real g, Real at, Real most) { const Real gx = c * g, gz = -s * g; if (A.vx() * gx + A.vz() * gz > most) return; const Real j = A.m() * F.push * dt; A.hit(A.x() + s * at, A.z() + c * at, gx * j, gz * j); };
    auto slow = [&] { const Real v = (A.vx() * s + A.vz() * c) * dir; if (v > -F.giveBack) return; const Real j = min_(-F.giveBack - v, F.push * 2 * dt) * A.m() * dir; A.hit(A.x(), A.z(), s * j, c * j); };
    { auto& P = went; if (!P.has) { P.has = true; P.x = car->x; P.z = car->z; P.v = 0; } P.v += (min_(9, hypot_(car->x - P.x, car->z - P.z) / dt) - P.v) * min_(1, dt * 6); P.x = car->x; P.z = car->z; const bool held = t && car->rev && car->engineOn && car->thrA > F.gas && P.v < F.backBelow; backT = held ? min_(1, backT + dt) : max_(0, backT - dt * 2); loosen = backT > F.after * Real(.6);
      if (loosen) { slack = 1; const Real f = min_(1, (backT - F.after * Real(.6)) * 4) * F.back * car->H.mass * dt; if (-(A.vx() * s + A.vz() * c) < F.backBelow) car->impulse(car->px, car->py, car->pz, -s * f, 0, -c * f); } }
    const bool on = car->engineOn && car->thrA > F.gas && !(car->hand > Real(.5)); const Real st = car->steerA; const int turned = abs_(st) >= F.wheel ? -(int)sign_(st) : 0;
    const Real u = t ? (h.x - car->x) * c - (h.z - car->z) * s : 0, nl = t ? h.nx * c - h.nz * s : 0; const bool ahead = t && ((h.x - car->x) * s + (h.z - car->z) * c) * dir > (dir > 0 ? D.front : D.rear) * Real(.4);
    car->heldT = on && ahead && abs_(car->speed) < F.spinBelow ? min_(2, car->heldT + dt) : max_(0, car->heldT - dt * 3);
    const bool thin = t && (touching.kind == 1 || touching.kind == 2 || h.sharp || max_(touching.solid->hx, touching.solid->hz) < F.small);
    if (on && ahead && thin && abs_(car->speed) < F.below) {
      W.t = min_(2, W.t + dt); W.look -= dt; if (W.t > F.after && W.look <= 0) { W.look = F.look; const Solid* so = touching.solid; const bool big = so && so->kind == Kind::Box && max_(so->hx, so->hz) > F.small; const Real l = big ? 0 : wayRound(so, touching.other, 1, dir), r = big ? 0 : wayRound(so, touching.other, -1, dir); const int clear = abs_(st) > F.strong ? turned : 0;
        W.g = big ? (abs_(u) > F.mid * D.half ? -(int)sign_(u) : 0) : clear && (clear > 0 ? l : r) != 0 ? clear : clear && abs_(l != 0 ? l : r) > F.little ? 0 : l != 0 && (r == 0 || l < -r - (turned < 0 ? Real(.5) : turned > 0 ? Real(-.5) : 0)) && l < F.far ? 1 : r != 0 && -r < F.far ? -1 : 0; if (!clear && W.t < F.dead && min_(l != 0 ? l : 9, r != 0 ? -r : 9) > Real(.8) * D.half) W.g = 0; }
      if (W.g) { W.keep = F.keep; loosen = true; slack = 1; const int e = dir > 0 ? FRONT : REAR; const auto& q = metal->depth[e]; const int k = metal->index(e, u); const bool n = Real(q[k]) - Real(q[iclamp(k - 2 * W.g, 0, NF - 1)]) > F.notch; push(W.g, (n ? (dir > 0 ? D.front : D.rear) * Real(.95) : F.at) * dir, F.speed); slow(); }
    } else if (W.keep > 0 && W.g && on && abs_(car->speed) < 3) { W.keep -= dt; slack = Real(.7); push(W.g, F.at * dir, F.speed); slow(); } else { W.t = max_(0, W.t - dt * 2); W.g = 0; W.keep = W.look = 0; }
    const bool along = on && t && abs_(nl) > Real(.75) && turned == (int)sign_(nl) && abs_(car->speed) < F.wallBelow; if (along) { W.wall = sign_(nl); W.off = F.wallKeep; W.side = min_(1, W.side + dt); } else { W.off -= dt; if (W.off <= 0 || turned != (int)W.wall || !on) W.side = max_(0, W.side - dt * 3); }
    if (W.side > F.after * Real(.4) && W.off > 0 && turned == (int)W.wall) { loosen = true; slack = max_(slack, Real(.6) * (1 - smooth(F.wallBelow * Real(.5), F.wallBelow, abs_(car->speed)))); push(W.wall, 0, F.wallSpeed * min_(1, abs_(st) / Real(.25))); }
    car->rocked = W.g != 0; car->slack = slack > car->slack ? min_(slack, car->slack + dt * 8) : max_(slack, car->slack - dt * 5);
  }
  static const char* kindName(int k) { return k == 0 ? "wall" : k == 1 ? "post" : "car"; }
  void report(int kind, const Thing* thing, const Solid* so, const Parked* op, const std::string& mat, const Hit& h) {
    const std::string id = thing->id; const auto i = last.find(id); const bool known = i != last.end(); const Real was = known ? i->second : 0; last[id] = time; touching.on = true; touching.thing = thing; touching.solid = so; touching.other = op; touching.kind = kind; touching.h = h;
    if (kind == 0) { const Real nl = h.nx * M::cos(car->yaw) - h.nz * M::sin(car->yaw); if (abs_(nl) > Real(.75)) { car->wallSide = nl > 0 ? 1 : -1; car->wallT = Real(.3); } } const bool fresh = !known || time - was > Real(.12); auto tell = [&](const char* type, Real v) { Event e{ type }; e.v = v; e.x = h.x; e.y = car->y + Real(.5); e.z = h.z; e.nx = h.nx; e.nz = h.nz; e.mat = mat; e.kind = kindName(kind); e.other = id; car->events.push_back(e); };
    if (h.v > Real(.35) && (fresh || (h.v > Real(2.5) && time - (hadHit ? lastHit : 0) > Real(.08)))) { lastHit = time; hadHit = true; tell("hit", h.v); car->struck(h.v, h.x, h.z); } else if (h.slide > Real(.8)) tell("scrape", h.slide); car->wound();
  }
  bool knock(Solid& s, std::vector<Contact>& L) {
    const auto [from, share, most, dent] = K.gives.at(s.name); Shell& S = *metal; Contact* c = nullptr; Real v = 0; for (Contact& q : L) { const Real n = -closing(q, body, nullptr).n; if (n > v) { v = n; c = &q; } } if (!c || v < from) return false;
    s.down = true; const Real lost = min_(v * share, most), j = lost * body.m(); blow = 0; body.hit(c->x, c->z, c->nx * j, c->nz * j); face(*c, S, false, 1); if (!c->siden) { S.push(c->side, c->k, dent * min_(1, v / 12), K.maxDentEnds); if (S.dirty) { S.commit(); S.place(S.ox, S.oz, S.yaw); } }
    const Real h = lost * Real(1.6); Event e{ "hit" }; e.v = h; e.x = c->x; e.y = car->y + Real(.5); e.z = c->z; e.nx = c->nx; e.nz = c->nz; e.mat = s.mat; e.kind = "post"; e.other = s.id; e.flat = true; e.speed = v; car->events.push_back(e); const Real cx = c->x, cz = c->z; car->struck(h, cx, cz); car->wound(); return true;
  }
  void stand() { for (auto& s : solids) s->down = false; }

  // ---- light things
  Event looseHit(const Loose& o, const Way& q, Real v) const { Event e{ "hit" }; e.v = v; e.x = q.x; e.y = o.y; e.z = q.z; e.nx = -q.nx; e.nz = -q.nz; e.mat = o.name; e.kind = "loose"; e.other = o.id; e.light = true; return e; }
  void flick(Loose& o, Real dt) {
    if (o.bit && (o.asleep || o.laying) && o.y + o.hy < car->y + Real(.22)) return; const Shell& S = *metal; const Way q = circle(S, o.x, o.z, o.r); if (!q.hit || o.y - o.hy > car->y + Real(1.25)) return; const Real vx = car->vx + car->wy * (q.z - car->pz) - o.vx, vz = car->vz - car->wy * (q.x - car->px) - o.vz, vn = vx * q.nx + vz * q.nz; o.x += q.nx * q.d; o.z += q.nz * q.d;
    if (time - o.pinT < Real(.05) && q.nx * o.pnx + q.nz * o.pnz < Real(-.25)) { const Real tx = -o.pnz, tz = o.pnx, w = or1(sign_((o.x - car->x) * tx + (o.z - car->z) * tz)), v = Real(2.2) + Real(.3) * abs_(car->speed); o.wake(); o.x += tx * w * v * dt; o.z += tz * w * v * dt; o.vx = tx * w * v; o.vz = tz * w * v; if (o.vy > 0) o.vy = 0; return; } if (vn <= 0) return;
    const Real m = o.m * car->H.mass / (o.m + car->H.mass), j = (o.bit ? Real(.85) : Real(1.25)) * vn * m, low = clamp(Real(.45) - (o.y - car->y), Real(-.25), Real(.2)), up = liftOf(o, vn) * o.m; o.impulse(-q.nx * o.r * Real(.8), low, -q.nz * o.r * Real(.8), q.nx * j, up, q.nz * j); if (o.vy > highest(o)) o.vy = highest(o); car->impulse(q.x, car->y + Real(.5), q.z, -q.nx * j, 0, -q.nz * j);
    { const Real s = S.s, c = S.c; if (abs_(q.nx * s + q.nz * c) > Real(.7)) { const Real l = (o.x - car->x) * c - (o.z - car->z) * s; if (!(abs_(l) > Real(.04)) && o.off == 0) o.off = o.id.size() & 1 ? 1 : -1; const Real side = abs_(l) > Real(.04) ? sign_(l) : o.off, most = K.aside[0] + K.aside[1] * abs_(car->speed), go = min_(K.aside[2], most - side * (o.vx * c - o.vz * s)); if (go > 0) { o.vx += c * side * go; o.vz -= s * side * go; } } }
    if (vn > Real(.6)) car->events.push_back(looseHit(o, q, vn)); if (vn > 1 && onFlick) onFlick(o, vn);
  }
  void knocked(Loose& o, Parked& p) {
    if (o.bit && (o.asleep || o.laying) && o.y + o.hy < p.Y + Real(.22)) return; const Way q = circle(p.metal, o.x, o.z, o.r); if (!q.hit || o.y - o.hy > p.Y + Real(1.25)) return; const Real vx = p.VX + p.W * (q.z - p.Z) - o.vx, vz = p.VZ - p.W * (q.x - p.X) - o.vz, vn = vx * q.nx + vz * q.nz; o.wake(); o.x += q.nx * q.d; o.z += q.nz * q.d; if (vn <= 0) return; const Real j = Real(1.25) * vn * o.m, low = clamp(Real(.45) - (o.y - p.Y), Real(-.25), Real(.2)); o.impulse(-q.nx * o.r * Real(.8), low, -q.nz * o.r * Real(.8), q.nx * j, liftOf(o, vn) * o.m, q.nz * j); if (o.vy > highest(o)) o.vy = highest(o);
    { const Real s = M::sin(p.yaw), c = M::cos(p.yaw); if (abs_(q.nx * s + q.nz * c) > Real(.7)) { const Real side = (o.x - p.X) * c - (o.z - p.Z) * s < Real(-.05) ? -1 : 1, go = side * min_(Real(1.4), Real(.5) * hypot_(p.VX, p.VZ)) - (o.vx * c - o.vz * s); if (go * side > 0) { o.vx += c * go; o.vz -= s * go; } } }
    if (vn > Real(.6)) { Event e = looseHit(o, q, vn); e.second = true; car->events.push_back(e); }
  }
  Real under(const Loose& o) { Real top = -99; const Real foot = o.y - o.hy, reach = foot + max_(Real(.02), Real(.02) - o.vy * Real(.013)); for (Loose* p : loose) { if (p == &o || p->held || p->y > o.y) continue; const Real dx = o.x - p->x, dz = o.z - p->z, a = p->hx + p->hz; if (abs_(dx) > a || abs_(dz) > a) continue; const Real t = p->y + p->hy; if (t > reach || t < top) continue; if (p->round) { if (dx * dx + dz * dz > p->hx * p->hx) continue; } else { const Real* m = p->mats(); if (abs_(m[4]) < Real(.9) || abs_(m[0] * dx + m[2] * dz) > p->hx || abs_(m[6] * dx + m[8] * dz) > p->hz) continue; } top = t; } return top; }
  void meet(Loose& o) { for (Loose* p : loose) { if (p == &o || p->held) continue; const Real dx = p->x - o.x, dz = p->z - o.z, r = o.rin + p->rin; if (abs_(dx) > r || abs_(dz) > r) continue; const Real l = hypot_(dx, dz), d = r - l; if (d <= 0) continue; const Real lap = min_(o.y + o.hy, p->y + p->hy) - max_(o.y - o.hy, p->y - p->hy); if (lap < max_(Real(.035), Real(.9) * min_(o.hy, p->hy))) { if (p->asleep && p->y > o.y && hypot_(o.vx, o.vz) > Real(.12)) p->wake(); continue; }
      const Real nx = l > Real(.001) ? dx / l : 1, nz = l > Real(.001) ? dz / l : 0, v = (o.vx - p->vx) * nx + (o.vz - p->vz) * nz, q = o.m / (o.m + p->m); if (v > Real(.25)) { const Real j = Real(1.2) * v * o.m * p->m / (o.m + p->m); p->impulse(-nx * p->r * Real(.7), Real(.1), -nz * p->r * Real(.7), nx * j, 0, nz * j); o.vx -= nx * j / o.m; o.vz -= nz * j / o.m; } if (!p->asleep || d > Real(.02)) { if (p->asleep) p->wake(); p->x += nx * d * q * Real(.5); p->z += nz * d * q * Real(.5); o.x -= nx * d * (1 - q) * Real(.5); o.z -= nz * d * (1 - q) * Real(.5); } } }
  struct Edge { Real nx, nz, d; };
  Edge outline(Loose& o, Real x, Real z) {
    const Real dx = x - o.x, dz = z - o.z; const Real* m = o.mats(); if (o.round || abs_(m[4]) < Real(.9)) { Real l = hypot_(dx, dz); if (l == 0) l = Real(1e-6); return { dx / l, dz / l, l - (o.round ? o.hx : o.r) }; }
    const Real u = dx * m[0] + dz * m[2], v = dx * m[6] + dz * m[8], eu = abs_(u) - o.hx, ev = abs_(v) - o.hz; Real a = 0, b = 0, d; if (eu <= 0 && ev <= 0) { if (eu > ev) { a = or1(sign_(u)); d = eu; } else { b = or1(sign_(v)); d = ev; } } else { a = max_(eu, 0) * sign_(u); b = max_(ev, 0) * sign_(v); d = hypot_(a, b); a /= d; b /= d; } return { m[0] * a + m[6] * b, m[2] * a + m[8] * b, d };
  }
  void bounce(Loose& o) {
    for (Solid* s : near(o.x, o.z, o.r + Real(.3))) { if (o.y - o.hy > s->y0 + s->h) continue; for (int end = o.long_ != 0 ? -1 : 0; end < 2; end += 2) { Real px = 0, pz = 0; if (o.long_ != 0) { const Real* m = o.mats(); const int i = o.hx > o.hz ? 0 : 6; px = m[i] * o.long_ * end; pz = m[i + 2] * o.long_ * end; } const Way p = outOf(*s, o.x + px, o.z + pz, o.rin * Real(.97)); if (!p.hit) { if (o.long_ == 0) break; continue; } o.x += p.nx * p.d; o.z += p.nz * p.d; o.pinT = time; o.pnx = p.nx; o.pnz = p.nz; const Real v = o.vx * p.nx + o.vz * p.nz; if (v < 0) { o.vx -= Real(1.3) * v * p.nx; o.vz -= Real(1.3) * v * p.nz; o.wx *= Real(.8); o.wz *= Real(.8); } if (o.long_ == 0) break; } }
    for (Parked* c : parked) { if (abs_(c->X - o.x) > 4 || abs_(c->Z - o.z) > 4 || o.y > c->Y + Real(1.3) || (o.bit && o.laying && o.y + o.hy < c->Y + Real(.22))) continue; const Way q = circle(c->metal, o.x, o.z, o.r * Real(.8)); if (q.hit) { o.x += q.nx * q.d; o.z += q.nz * q.d; o.pinT = time; o.pnx = q.nx; o.pnz = q.nz; const Real v = o.vx * q.nx + o.vz * q.nz; if (v < 0) { o.vx -= Real(1.3) * v * q.nx; o.vz -= Real(1.3) * v * q.nz; } } }
  }
  static Way outOf(const Solid& s, Real x, Real z, Real r) {
    const Real dx = x - s.x, dz = z - s.z; if (s.kind == Kind::Post) { const Real l = hypot_(dx, dz), d = r + s.r - l; return d > 0 ? Way{ true, l != 0 ? dx / l : 1, l != 0 ? dz / l : 0, d } : Way{}; } const Real u = dx * s.c - dz * s.s, v = dx * s.s + dz * s.c, cu = clamp(u, -s.hx, s.hx), cv = clamp(v, -s.hz, s.hz); Real a = u - cu, b = v - cv, l = hypot_(a, b), d;
    if (l > Real(1e-9)) { d = r - l; if (d <= 0) return {}; a /= l; b /= l; } else { const Real eu = s.hx - abs_(u), ev = s.hz - abs_(v); if (eu < ev) { a = or1(sign_(u)); b = 0; d = eu + r; } else { a = 0; b = or1(sign_(v)); d = ev + r; } } return { true, a * s.c + b * s.s, -a * s.s + b * s.c, d };
  }
  static Way circle(const Shell& S, Real x, Real z, Real r) {
    if (hypot_(x - S.ox, z - S.oz) > S.r + r) return {}; const P2 l = S.local(x, z); const Real px = l.x, pz = l.z; Inside o; const bool ins = S.inside(px, pz, o); Real best = Real(1e9), bx = 0, bz = 0; for (int i = 0; i < S.n; i++) { const int j = (i + 1) % S.n; const Real ax = S.lx[i], az = S.lz[i], ex = S.lx[j] - ax, ez = S.lz[j] - az, t = clamp(((px - ax) * ex + (pz - az) * ez) / or1(ex * ex + ez * ez), 0, 1), qx = ax + ex * t, qz = az + ez * t, q = hypot_(px - qx, pz - qz); if (q < best) { best = q; bx = qx; bz = qz; } }
    if (!ins && best >= r) return {}; Real nx = (px - bx) / or1(best), nz = (pz - bz) / or1(best), d = r - best; if (ins) { nx = -nx; nz = -nz; d = r + best; } return { true, nx * S.c + nz * S.s, -nx * S.s + nz * S.c, d, S.ox + bx * S.c + bz * S.s, S.oz - bx * S.s + bz * S.c, ins };
  }
  // moves p out of walls, posts, cars and open doors; says what it touched. kid = a man light things stop fully (JavaScript: skip === null)
  const Thing* pushCircle(Round& p, Real r, const Thing* skip = nullptr, bool stiff = false) {
    p.hit = nullptr; p.nx = p.nz = 0; for (int it = 0; it < 4; it++) { bool any = false; auto free = [&](const Way& q, const Thing* th) { if (!q.hit || q.d <= Real(1e-5)) return; p.x += q.nx * q.d; p.z += q.nz * q.d; p.nx += q.nx; p.nz += q.nz; p.hit = th; any = true; };
      for (Solid* s : near(p.x, p.z, r + Real(.05))) free(outOf(*s, p.x, p.z, r), s); for (auto& g : gates) if (g->on && g.get() != skip && hypot_(g->x - p.x, g->z - p.z) < g->rad + r) free(outOf(*g, p.x, p.z, r), g.get()); if (car && skip != &ownThing) free(circle(*metal, p.x, p.z, r), &ownThing); for (Parked* c : parked) if (c != skip && abs_(c->X - p.x) < 4 && abs_(c->Z - p.z) < 4) free(circle(c->metal, p.x, p.z, r), c);
      for (Loose* o : loose) { if (o->held || o == skip || o->bit) continue; const Real dx = p.x - o->x, dz = p.z - o->z; if (abs_(dx) > Real(1.2) || abs_(dz) > Real(1.2)) continue; const Edge e = outline(*o, p.x, p.z); const Real d = r * Real(.85) - e.d; if (d <= Real(.001)) continue; ground->at(p.x, p.z, o->o); const Real g = o->o.h; if (o->y + o->hy < g + Real(.1) || o->y - o->hy > g + Real(1.75)) continue; const Real nx = e.nx, nz = e.nz, light = stiff ? 0 : clamp(1 - o->m / 26, 0, Real(.75)); if (light > 0) { o->wake(); o->x -= nx * d * light; o->z -= nz * d * light; const Real v = -(o->vx * nx + o->vz * nz); if (v < Real(1.1)) { o->vx -= nx * (Real(1.1) - v) * light; o->vz -= nz * (Real(1.1) - v) * light; } } p.x += nx * d * (1 - light); p.z += nz * d * (1 - light); if (d * (1 - light) > Real(.01)) { p.nx += nx; p.nz += nz; p.hit = o; any = true; } }
      if (!any) break; } return p.hit;
  }
  Real ray(Real ax, Real ay, Real az, Real bx, Real by, Real bz, Real r = Real(.15), bool cars = false) {
    const Real x = (ax + bx) / 2, z = (az + bz) / 2, dx = bx - ax, dy = by - ay, dz = bz - az, R = hypot_(dx, dz) / 2 + r; const auto& a = near(x, z, R); Real best = 1;
    for (Solid* s : a) { if (s->kind != Kind::Box) continue; const Real t = slab(ax - s->x, ay, az - s->z, dx, dy, dz, s->c, s->s, s->hx + r, s->hz + r, s->y0 - r, s->y0 + s->eye + r); if (t < best) best = t; }
    for (auto& o : over) { const Real cx = (o[0] + o[1]) / 2, cz = (o[2] + o[3]) / 2, hx = (o[1] - o[0]) / 2, hz = (o[3] - o[2]) / 2; if (abs_(cx - x) > hx + R || abs_(cz - z) > hz + R) continue; const Real t = slab(ax - cx, ay, az - cz, dx, dy, dz, 1, 0, hx + r, hz + r, o[4] - r, o[5] + r); if (t < best) best = t; }
    if (cars) for (Parked* c : parked) { if (hypot_(c->X - x, c->Z - z) >= R + 3) continue; const Real e = (c->dim.front - c->dim.rear) / 2, t = slab(ax - c->X - c->metal.s * e, ay, az - c->Z - c->metal.c * e, dx, dy, dz, c->metal.c, c->metal.s, c->dim.half + r, (c->dim.front + c->dim.rear) / 2 + r, c->Y - r, c->Y + Real(1.3) + r); if (t < best) best = t; }
    return best;
  }
  Face wallFace(Real ax, Real ay, Real az, Real bx, Real by, Real bz, Real vx, Real vz, Real least, const Face* but = nullptr) {
    const Real x = (ax + bx) / 2, z = (az + bz) / 2, dx = bx - ax, dy = by - ay, dz = bz - az, len = or1(hypot_(dx, dz)); const auto& nr = near(x, z, len / 2 + Real(.2)); Real best = 1; Face o;
    for (Solid* q : nr) { const Solid& s = *q; if (s.kind != Kind::Box) continue; const Real t = slab(ax - s.x, ay, az - s.z, dx, dy, dz, s.c, s.s, s.hx + Real(.06), s.hz + Real(.06), s.y0, s.y0 + s.eye); if (t >= best) continue;
      const Real ox = ax - s.x, oz = az - s.z, u = ox * s.c - oz * s.s, v = ox * s.s + oz * s.c, du = dx * s.c - dz * s.s, dv = dx * s.s + dz * s.c, tu = abs_(u) > s.hx ? (abs_(u) - s.hx) / max_(Real(1e-6), -sign_(u) * du) : -1, tv = abs_(v) > s.hz ? (abs_(v) - s.hz) / max_(Real(1e-6), -sign_(v) * dv) : -1; if (tu < 0 && tv < 0) continue;
      const bool A = tu >= tv; const Real k = sign_(A ? u : v), nx = A ? s.c * k : s.s * k, nz = A ? -s.s * k : s.c * k; if (nx * vx + nz * vz < least || (but && nx * but->x + nz * but->z > Real(.6))) continue; const Real h = abs_(A ? u : v) - (A ? s.hx : s.hz); best = t; const Real f = nx * s.x + nz * s.z + (A ? s.hx : s.hz); o = { true, nx, nz, f + clamp(h - Real(.17), Real(.02), Real(.2)), f, s.y0 + s.h, q }; }
    return o;
  }
  Solid& gate(const std::string& id, bool on, Real x, Real z, Real hx, Real hz, Real yaw) { Solid* g = nullptr; for (auto& q : gates) if (q->id == id) g = q.get(); if (!g) { gates.push_back(std::make_unique<Solid>()); g = gates.back().get(); g->id = id; g->mat = "car"; g->name = "door"; } g->on = on; g->x = x; g->z = z; g->hx = hx; g->hz = hz; g->c = M::cos(yaw); g->s = M::sin(yaw); g->rad = hypot_(hx, hz); return *g; }
};
