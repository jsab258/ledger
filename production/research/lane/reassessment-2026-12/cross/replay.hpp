// The browser's own answers for sine, cosine, power ... looked up instead of worked out. A question the browser never asked (not the same to the last bit) is counted and answered by the C library.
#pragma once
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unordered_map>
namespace M {
struct Key { int f; uint64_t a, b; bool operator==(const Key& o) const { return f == o.f && a == o.a && b == o.b; } }; struct Hash { size_t operator()(const Key& k) const { uint64_t h = k.a * 0x9E3779B97F4A7C15ull ^ (k.b + 0x7F4A7C15ull) * 0xC2B2AE3D27D4EB4Full ^ (uint64_t)k.f << 56; return h ^ h >> 29; } };
inline std::unordered_map<Key, double, Hash>& book() { static auto B = [] { std::unordered_map<Key, double, Hash> m; FILE* f = fopen(getenv("MATHLOG"), "rb"); double r[4]; while (fread(r, 8, 4, f) == 4) { Key k; k.f = (int)r[0]; memcpy(&k.a, r + 1, 8); memcpy(&k.b, r + 2, 8); m[k] = r[3]; } fclose(f); return m; }(); return B; }
inline long asked = 0, unknown = 0, other[9], calls[9]; inline double worst = 0;
inline double ask(int f, double a, double b, double lib) { asked++; calls[f]++; Key k; k.f = f; memcpy(&k.a, &a, 8); memcpy(&k.b, &b, 8); auto i = book().find(k); if (i == book().end()) { unknown++; return lib; } if (i->second != lib) { other[f]++; const double u = std::fabs(i->second - lib) / (std::nextafter(std::fabs(lib), INFINITY) - std::fabs(lib)); if (u > worst) worst = u; } return i->second; }
inline double sin(double x) { return ask(0, x, 0, std::sin(x)); }
inline double cos(double x) { return ask(1, x, 0, std::cos(x)); }
inline double tan(double x) { return ask(2, x, 0, std::tan(x)); }
inline double asin(double x) { return ask(3, x, 0, std::asin(x)); }
inline double acos(double x) { return ask(4, x, 0, std::acos(x)); }
inline double atan(double x) { return ask(5, x, 0, std::atan(x)); }
inline double atan2(double y, double x) { return ask(6, y, x, std::atan2(y, x)); }
inline double exp(double x) { return ask(7, x, 0, std::exp(x)); }
inline double pow(double x, double y) { return ask(8, x, y, std::pow(x, y)); }
inline double sqrt(double x) { return std::sqrt(x); } // exact by rule on every machine
inline void report() { static const char* N[] = { "sin", "cos", "tan", "asin", "acos", "atan", "atan2", "exp", "pow" }; fprintf(stderr, "asked %ld, never asked by the browser %ld, most apart %.0f last places\n", asked, unknown, worst); for (int i = 0; i < 9; i++) if (calls[i]) fprintf(stderr, "  %s: %ld asked, C library answers otherwise in %ld (%.1f in a hundred)\n", N[i], calls[i], other[i], 100.0 * other[i] / calls[i]); }
}
