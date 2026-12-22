#define PI (3.1415926535897932f)
// play handling.json outdir drive...: the translation, fed with the same recorded inputs
#include "car.h"
#include <chrono>
#include <filesystem>
static bool set_(double x) { uint64_t u; memcpy(&u, &x, 8); return (u & 0x7ff0000000000000ull) != 0x7ff0000000000000ull; } // "not touched" is written as not-a-number; asked by its bits, because loose maths may forget about those
static const int IN = 11; static const double DT = 1.0 / 120;
int main(int n, char** v) {
  CarNumbers H; H.read(Json::load(v[1])["car"]); const std::string out = v[2]; std::filesystem::create_directories(out); town::Town T; Flat F; long steps = 0; double secs = 0;
  for (int f = 3; f < n; f++) {
    const std::string name = v[f]; const Json d = Json::load("drives/" + name + ".json"); std::ifstream b("drives/" + name + ".bin", std::ios::binary); const int N = (int)d["n"].num; std::vector<double> a(size_t(N) * IN); b.read((char*)a.data(), a.size() * 8); if (!b) { fprintf(stderr, "short file %s\n", name.c_str()); return 1; }
    Car c(H, d["ground"].str == "flat" ? (IGround*)&F : (IGround*)&T); c.place(d["place"][0].num, d["place"][1].num, d["place"][2].num); c.driver = d["driver"].num > 0; if (d["engineOn"].num > 0) c.startEngine(true); if (d["speed"].num != 0) c.setSpeed(d["speed"].num);
    std::vector<double> o; o.reserve(size_t(N) * 38); std::string ev; const auto& K = d["calls"].arr; size_t q = 0; const auto t0 = std::chrono::steady_clock::now();
    for (int i = 0; i < N; i++) {
      while (q < K.size() && (int)K[q]["step"].num == i) { const auto& k = K[q++]; const auto& g = k["args"].arr; auto A = [&](int j) { return Real(g.at(j).num); }; const std::string& fn = k["fn"].str;
        if (fn == "struck") c.struck(A(0), A(1), A(2)); else if (fn == "impulse") c.impulse(A(0), A(1), A(2), A(3), A(4), A(5)); else if (fn == "shift") c.shift(A(0), A(1), A(2)); else if (fn == "setSpeed") c.setSpeed(A(0)); else if (fn == "stopEngine") c.stopEngine(); else if (fn == "mend") c.mend(); else if (fn == "place") c.place(A(0), A(1), A(2)); else { fprintf(stderr, "unknown call %s\n", fn.c_str()); return 1; } }
      const double* p = &a[size_t(i) * IN]; if (set_(p[5])) c.meets = p[5]; if (set_(p[6])) c.slack = p[6]; if (set_(p[7])) c.wallT = p[7]; if (set_(p[8])) c.wallSide = p[8]; if (set_(p[9])) c.heldT = p[9]; if (set_(p[10])) c.loose = p[10] > 0;
      c.step(Real(DT), { Real(p[0]), Real(p[1]), Real(p[2]), Real(p[3]), Real(p[4]) });
      for (Real e : { c.x, c.y, c.z, c.yaw, c.pitch, c.roll, c.speed, c.vSide }) o.push_back(e); for (auto& w : c.wheels) o.push_back(w.steer); for (auto& w : c.wheels) o.push_back(w.omega); for (auto& w : c.wheels) o.push_back(w.y); for (auto& w : c.wheels) o.push_back(w.load); for (auto& w : c.wheels) o.push_back(w.slip);
      for (Real e : { c.rpm, Real(c.gear), c.steerWheel, c.throttle, c.brake, c.latG, c.lonG, c.yawRate, Real(c.engineOn), Real(c.rev) }) o.push_back(e);
      for (auto& e : c.events) { char s[96]; const std::string t = e.type; int m = snprintf(s, 96, "%d %s", i, e.type); if (t == "gear") m += snprintf(s + m, 96 - m, " gear %d", e.gear); if (t == "kerb") m += snprintf(s + m, 96 - m, " wheel %d v %.6f", e.wheel, (double)e.v); ev += s; ev += '\n'; }
    }
    secs += std::chrono::duration<double>(std::chrono::steady_clock::now() - t0).count(); steps += N;
    std::ofstream(out + "/" + name + ".f64", std::ios::binary).write((char*)o.data(), o.size() * 8); std::ofstream(out + "/" + name + ".events") << (ev.empty() ? "\n" : ev);
  }
  fprintf(stderr, "%ld steps, %.2f microseconds a step (with writing)\n", steps, secs / steps * 1e6);
#ifdef REPLAY
  M::report();
#endif
}
