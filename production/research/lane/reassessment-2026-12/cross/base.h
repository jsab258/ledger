// What every translated file needs: the number type, the maths, a small JSON reader. No engine, standard C++20.
#pragma once
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include <array>
#include <fstream>
#include <map>
#include <memory>
#include <sstream>
#include <stdexcept>
#include <string>
#include <vector>
#ifndef REAL
#define REAL double
#endif
using Real = REAL;

// ---- the maths behind one door, so that a test can swap the library (see replay.hpp)
#ifdef REPLAY
#include "replay.hpp"
#else
namespace M {
inline Real sin(Real x) { return std::sin(x); }
inline Real cos(Real x) { return std::cos(x); }
inline Real tan(Real x) { return std::tan(x); }
inline Real asin(Real x) { return std::asin(x); }
inline Real acos(Real x) { return std::acos(x); }
inline Real atan(Real x) { return std::atan(x); }
inline Real atan2(Real y, Real x) { return std::atan2(y, x); }
inline Real exp(Real x) { return std::exp(x); }
inline Real pow(Real x, Real y) { return std::pow(x, y); }
inline Real sqrt(Real x) { return std::sqrt(x); }
}
#endif
inline constexpr Real Pi_ = Real(3.141592653589793238462643383279502884L);
inline constexpr Real MPH = Real(0.44704L), DEG = Real(3.141592653589793 / 180), G = Real(9.81L);
inline Real abs_(Real x) { return std::fabs(x); }
inline Real min_(Real a, Real b) { return b < a ? b : a; }
inline Real max_(Real a, Real b) { return b > a ? b : a; }
inline Real sign_(Real x) { return x > 0 ? Real(1) : x < 0 ? Real(-1) : x; }
inline Real clamp(Real x, Real a, Real b) { return x < a ? a : x > b ? b : x; }
inline Real smooth(Real a, Real b, Real x) { const Real t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
inline Real lag(Real x, Real to, Real tau, Real dt) { return x + (to - x) * (1 - M::exp(-dt / max_(tau, Real(1e-4)))); }
inline Real hypot_(Real a, Real b, Real c = 0, Real d = 0) { return M::sqrt(a * a + b * b + c * c + d * d); }
using Table = std::vector<std::array<Real, 2>>;
inline Real table(const Table& t, Real x) {
  if (x <= t[0][0]) return t[0][1];
  for (size_t i = 1; i < t.size(); i++) if (x <= t[i][0]) { const auto &a = t[i - 1], &b = t[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }
  return t.back()[1];
}

// ---- JSON: read by MiniJson.h, the reader our Unreal module already has. A name that is missing is kept as a fault and said at the end, since Unreal builds without exceptions
#include "MiniJson.h"
struct Json { typedef LedgerVignette::Value V; std::shared_ptr<V> root; const V* v = nullptr; mutable std::vector<Json> kids; double num = 0; std::string str; struct Items { std::vector<Json> list; const Json& at(size_t i) const { return list.at(i); } size_t size() const { return list.size(); } auto begin() const { return list.begin(); } auto end() const { return list.end(); } const Json& operator[](size_t i) const { return list[i]; } } arr; std::map<std::string, Json> obj;
  static std::string& faults() { static std::string f; return f; }
  static Json of(const V& x) { Json j; j.num = x.Type == LedgerVignette::T_BOOL ? (x.Bool ? 1 : 0) : x.Num; j.str = x.Str; for (auto& e : x.Arr) j.arr.list.push_back(of(e)); for (auto& e : x.Obj) j.obj[e.first] = of(e.second); return j; }
  const Json& operator[](const std::string& k) const { static const Json none; auto i = obj.find(k); if (i == obj.end()) { faults() += " " + k; return none; } return i->second; }
  const Json& operator[](size_t i) const { static const Json none; if (i >= arr.size()) { faults() += " [short list]"; return none; } return arr.list[i]; }
  bool has(const std::string& k) const { return obj.count(k) > 0; } size_t size() const { return arr.size(); }
  static Json load(const std::string& path) { std::ifstream f(path, std::ios::binary); std::stringstream b; b << f.rdbuf(); V x; std::string err; if (!f || !LedgerCore::MiniJson::Deserialize(b.str(), x, err)) { faults() += " " + path + ": " + err; return {}; } return of(x); }
};
inline void get(const Json& j, Real& v) { v = Real(j.num); }
inline void get(const Json& j, int& v) { v = int(j.num); }
template <size_t N> void get(const Json& j, std::array<Real, N>& v) { for (size_t i = 0; i < N; i++) v[i] = Real(j[i].num); }
inline void get(const Json& j, std::vector<Real>& v) { v.clear(); for (auto& e : j.arr) v.push_back(Real(e.num)); }
inline void get(const Json& j, Table& v) { v.clear(); for (auto& e : j.arr) v.push_back({ Real(e[0].num), Real(e[1].num) }); }
#define READ(name) get(j[#name], name)
