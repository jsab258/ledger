// The town's ground as numbers: height, normal, surface. From layout.js.
#pragma once
#include "base.hpp"
struct Ground { Real h = 0, nx = 0, ny = 1, nz = 0; int s = 0; };
struct IGround { virtual ~IGround() = default; virtual void at(Real x, Real z, Ground& o) const = 0; };
struct Flat : IGround { void at(Real, Real, Ground& o) const override { o = Ground{}; } };

namespace town {
enum Surf { ROAD, PAVING, SETTS, CONCRETE, GRAVEL, GRASS };
inline constexpr Real X = 100, Z = 28, HALF = 4.5, KERB = 0.11, KERB_W = 0.05, CROWN = 0.06, PAVE = 2.2, PAVE_S = 3.0, RAD = 5.5, FALL = 0.02, LANE = 2.2, GATE_X = -68, GATE_HALF = 4, YX0 = -88, YX1 = -50, YZ1 = 70;
inline Real streetH(Real z) {
  const Real s = 20 - z; if (s <= 0) return 0; if (s >= 40) return 2.4; if (s < 8) return 0.075 * s * s / 16;
  if (s > 32) { const Real e = 40 - s; return 2.4 - 0.075 * e * e / 16; } return 0.075 * (s - 4);
}
inline Real sm(Real a, Real b, Real v) { const Real t = (v - a) / (b - a); return t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); }
inline Real kerbDist(Real x, Real z) {
  const Real ax = x < 0 ? -x : x, az = z < 0 ? -z : z, far = az - (Z + HALF), qz = az - (Z - HALF - RAD), rz = qz > 0 ? qz : 0;
  Real qx = ax - (X - HALF - RAD), rx = qx > 0 ? qx : 0, m = qx > qz ? qx : qz; const Real block = RAD - (M::sqrt(rx * rx + rz * rz) + (m < 0 ? m : 0));
  qx = (X + HALF + RAD) - ax; rx = qx > 0 ? qx : 0; m = qx > qz ? qx : qz; const Real flank = RAD - (M::sqrt(rx * rx + rz * rz) + (m < 0 ? m : 0));
  return far > block ? (far > flank ? far : flank) : (block > flank ? block : flank);
}
#include "dips.inc"
inline constexpr int CELL = 8, NX = 32, NZ = 24, OX = -128, OZ = -48;
inline const std::vector<std::vector<int>>& buckets() {
  static const auto B = [] { std::vector<std::vector<int>> b(NX * NZ); int n = 0;
    for (const auto& d : DIPS) { const int x0 = (int)std::floor((d[0] - d[2] - OX) / CELL), x1 = (int)std::floor((d[0] + d[2] - OX) / CELL), z0 = (int)std::floor((d[1] - d[3] - OZ) / CELL), z1 = (int)std::floor((d[1] + d[3] - OZ) / CELL);
      for (int i = x0; i <= x1; i++) for (int j = z0; j <= z1; j++) if (i >= 0 && j >= 0 && i < NX && j < NZ) b[j * NX + i].push_back(n); n++; } return b; }();
  return B;
}
inline Real dip(Real x, Real z) {
  const int i = (int)std::floor((x - OX) / CELL), j = (int)std::floor((z - OZ) / CELL); if (i < 0 || j < 0 || i >= NX || j >= NZ) return 0;
  Real v = 0; for (int k : buckets()[j * NX + i]) { const auto& d = DIPS[k]; const Real a = (x - d[0]) / d[2], c = (z - d[1]) / d[3], r = 1 - a * a - c * c; if (r > 0) v += d[4] * r * r; } return v;
}
inline bool inGravel(Real x, Real z) { static constexpr Real Q[3][4] = { { -82.5, 62.5, 5.4, 6.0 }, { -60.4, 65.6, 7.5, 4.4 }, { -84.4, 47, 3.4, 5.0 } }; for (auto& g : Q) { const Real a = (x - g[0]) / g[2], b = (z - g[1]) / g[3]; if (a * a + b * b < 1) return true; } return false; }
inline Real height(Real x, Real z) {
  const Real d = kerbDist(x, z), ax = x < 0 ? -x : x, az = z < 0 ? -z : z;
  // JavaScript works these calls out from left to right; C++ may not, so each has its own line
  const Real s1 = M::sin(0.21 * z), s2 = M::sin(0.62 * x + 1.1 * s1), s3 = M::sin(0.93 * x - 0.41 * z + 2), s4 = M::sin(0.37 * z + 0.17 * x);
  Real y = streetH(z) + 0.007 * s2 + 0.005 * s3 + 0.004 * s4;
  if (d <= 0) { const Real u = d < -HALF ? 0 : (HALF + d) / HALF; return y + CROWN * (1 - u * u) - dip(x, z); }
  const bool south = z > 28; const Real W = south ? PAVE_S : PAVE, top = KERB + FALL * W;
  const Real drop = south ? 1 - sm(GATE_HALF, GATE_HALF + 1, abs_(x - GATE_X)) : (ax < X && az < 4) ? 1 - sm(LANE, LANE + 1.3, az) : 0, k = KERB + (0.025 - KERB) * drop;
  if (d < KERB_W) return y + k * sm(0, KERB_W, d) - dip(x, z);
  const Real f = d < W ? (d - KERB_W) / (W - KERB_W) : 1; Real v = k + (top - k) * f;
  if (ax < X && az < 4 && d > PAVE) { const Real w = 1 - sm(86.5, 93.3, ax), l = 1 - sm(2.7, 4, az); y += (1.2 - streetH(z)) * w * l; if (az < LANE) { const Real e = az / LANE; v -= 0.05 * (1 - e * e) * w; } }
  return y + v - dip(x, z);
}
inline int surface(Real x, Real z) {
  const Real d = kerbDist(x, z), ax = x < 0 ? -x : x, az = z < 0 ? -z : z; if (d < 0) return ROAD; if (ax < X && az < LANE + 0.02) return SETTS;
  if (z > 28) { if (d < PAVE_S) return abs_(x - GATE_X) < GATE_HALF ? CONCRETE : PAVING; if (x > YX0 && x < YX1 && z < YZ1) return inGravel(x, z) ? GRAVEL : CONCRETE; return CONCRETE; }
  return d <= PAVE + 1.4 ? PAVING : GRASS;
}
struct Town : IGround { void at(Real x, Real z, Ground& o) const override {
  static constexpr Real E = 0.012; const Real h = height(x, z), a = height(x - E, z), b = height(x + E, z), c = height(x, z - E), d = height(x, z + E);
  const Real nx = (a - b) / (2 * E), nz = (c - d) / (2 * E), l = 1 / M::sqrt(nx * nx + 1 + nz * nz); o.h = h; o.nx = nx * l; o.ny = l; o.nz = nz * l; o.s = surface(x, z);
} };
}
