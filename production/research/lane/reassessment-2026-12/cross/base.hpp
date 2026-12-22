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
inline constexpr Real PI = Real(3.141592653589793238462643383279502884L);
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

// ---- JSON (Unreal has its own reader; this stands in for it here)
struct Json {
  enum Kind { Null, Bool, Num, Str, Arr, Obj } kind = Null; double num = 0; std::string str; std::vector<Json> arr; std::map<std::string, Json> obj;
  const Json& operator[](const std::string& k) const { auto i = obj.find(k); if (i == obj.end()) throw std::runtime_error("no such number in the file: " + k); return i->second; }
  const Json& operator[](size_t i) const { return arr.at(i); }
  bool has(const std::string& k) const { return obj.count(k) > 0; }
  size_t size() const { return arr.size(); }
  static Json parse(const std::string& s) { size_t i = 0; Json j = value(s, i); return j; }
  static Json load(const std::string& path) { std::ifstream f(path, std::ios::binary); if (!f) throw std::runtime_error("cannot open " + path); std::stringstream b; b << f.rdbuf(); return parse(b.str()); }
private:
  static void ws(const std::string& s, size_t& i) { while (i < s.size() && (s[i] == ' ' || s[i] == '\n' || s[i] == '\r' || s[i] == '\t')) i++; }
  static Json value(const std::string& s, size_t& i) {
    ws(s, i); Json j; const char c = s.at(i);
    if (c == '{') { j.kind = Obj; i++; ws(s, i); if (s[i] == '}') { i++; return j; } for (;;) { ws(s, i); Json k = value(s, i); ws(s, i); if (s.at(i++) != ':') throw std::runtime_error("colon"); j.obj[k.str] = value(s, i); ws(s, i); const char e = s.at(i++); if (e == '}') return j; if (e != ',') throw std::runtime_error("comma"); } }
    if (c == '[') { j.kind = Arr; i++; ws(s, i); if (s[i] == ']') { i++; return j; } for (;;) { j.arr.push_back(value(s, i)); ws(s, i); const char e = s.at(i++); if (e == ']') return j; if (e != ',') throw std::runtime_error("comma"); } }
    if (c == '"') { j.kind = Str; i++; while (s.at(i) != '"') { if (s[i] == '\\') i++; j.str += s[i++]; } i++; return j; }
    if (!s.compare(i, 4, "true")) { j.kind = Bool; j.num = 1; i += 4; return j; }
    if (!s.compare(i, 5, "false")) { j.kind = Bool; i += 5; return j; }
    if (!s.compare(i, 4, "null")) { i += 4; return j; }
    char* e; j.kind = Num; j.num = std::strtod(s.c_str() + i, &e); if (e == s.c_str() + i) throw std::runtime_error("number"); i = e - s.c_str(); return j;
  }
};
inline void get(const Json& j, Real& v) { v = Real(j.num); }
inline void get(const Json& j, int& v) { v = int(j.num); }
template <size_t N> void get(const Json& j, std::array<Real, N>& v) { for (size_t i = 0; i < N; i++) v[i] = Real(j[i].num); }
inline void get(const Json& j, std::vector<Real>& v) { v.clear(); for (auto& e : j.arr) v.push_back(Real(e.num)); }
inline void get(const Json& j, Table& v) { v.clear(); for (auto& e : j.arr) v.push_back({ Real(e[0].num), Real(e[1].num) }); }
#define READ(name) get(j[#name], name)
