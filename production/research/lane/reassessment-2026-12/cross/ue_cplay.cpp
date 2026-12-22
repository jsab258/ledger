#define PI (3.1415926535897932f)
#include "collide.h"
#include "extras.h"
#include <chrono>
#include <filesystem>
int main(int n, char** v) {
  const Json F = Json::load(v[1]), LY = Json::load("drives_layout.json"); CarNumbers H; H.read(F["car"]); CollideNumbers CK; CK.read(F["collide"]); const std::string out = v[2]; std::filesystem::create_directories(out); town::Town T; const Real DT = Real(1.0 / 120); double secs = 0; long steps = 0; std::vector<Dims> dims; for (auto& p : F["parked"].arr) { Dims d; d.read(p); dims.push_back(d); } Dims own; own.read(F["car"]["dims"]);
  for (int f = 3; f < n; f++) {
    const std::string name = v[f]; const Json d = Json::load("cdrives/" + name + ".json"); const int N = (int)d["n"].num; std::ifstream b("cdrives/" + name + ".bin", std::ios::binary); std::vector<double> a(size_t(N) * 11); b.read((char*)a.data(), a.size() * 8);
    Collide W(LY, CK, &T); Car car(H, &T); Shell shell(own); W.adopt(car, shell); std::vector<std::unique_ptr<Parked>> parked; for (auto& p : LY["PARKED"].arr) { const int m = (int)p["model"].num; parked.push_back(std::make_unique<Parked>(p["id"].str, m, Real(p["x"].num), Real(p["z"].num), Real(p["yaw"].num), dims[(m - 1) % dims.size()], CK, &T)); W.parked.push_back(parked.back().get()); }
    std::vector<std::unique_ptr<Loose>> loose; for (auto& l : LY["LOOSE"].arr) { loose.push_back(std::make_unique<Loose>(l, !l.has("hx"), &T)); W.loose.push_back(loose.back().get()); } for (auto& s : d["soft"].arr) W.soft.push_back({ Real(s["x"].num), Real(s["z"].num), Real(s["r"].num), Real(s["vx"].num), Real(s["vz"].num) });
    auto put = [&](Real x, Real z, Real yaw, Real sp) { car.place(x, z, yaw); if (sp != 0) car.setSpeed(sp); shell.place(car.x, car.z, car.yaw); }; extrasBegin(d, W); const auto& pl = d["place"].arr; car.place(Real(pl[0].num), Real(pl[1].num), Real(pl[2].num)); car.driver = true; car.startEngine(true); if (d["speed"].num != 0) car.setSpeed(Real(d["speed"].num)); shell.place(car.x, car.z, car.yaw); Round man{ car.x + 3, car.z + 3 };
    std::vector<double> o; std::string ev; const auto& Q = d["calls"].arr; size_t q = 0; Ground gr; const auto t0 = std::chrono::steady_clock::now();
    for (int i = 0; i < N; i++) {
      while (q < Q.size() && (int)Q[q]["step"].num == i) { const auto& k = Q[q++]; const auto& g = k["args"].arr; if (k["fn"].str == "put") put(Real(g[0].num), Real(g[1].num), Real(g[2].num), Real(g[3].num)); else return 1; }
      const double* p = &a[size_t(i) * 11]; extrasStep(d, W, car, i, DT); car.step(DT, { Real(p[0]), Real(p[1]), Real(p[2]), Real(p[3]), Real(p[4]) }); W.step(DT); man.x += Real(p[5]) * DT; man.z += Real(p[6]) * DT; W.pushCircle(man, Real(.26)); T.at(man.x, man.z, gr); const Real y = gr.h + Real(1.5), rx = Real(p[7]), ry = Real(p[8]), rz = Real(p[9]), l = or1(M::sqrt(rx * rx + rz * rz)); const Real ray = W.ray(man.x, y, man.z, man.x + rx, y + ry, man.z + rz, Real(p[10]), true); const Face fc = W.wallFace(man.x, y, man.z, man.x + rx, y + ry, man.z + rz, -rx / l, -rz / l, Real(.1));
      const Car& c = car; for (Real e : { c.x, c.y, c.z, c.yaw, c.pitch, c.roll, c.speed, c.vSide }) o.push_back(e); for (auto& w : c.wheels) o.push_back(w.steer); for (auto& w : c.wheels) o.push_back(w.omega); for (auto& w : c.wheels) o.push_back(w.y); for (auto& w : c.wheels) o.push_back(w.load); for (auto& w : c.wheels) o.push_back(w.slip); for (Real e : { c.rpm, Real(c.gear), c.steerWheel, c.throttle, c.brake, c.latG, c.lonG, c.yawRate, Real(c.engineOn), Real(c.rev) }) o.push_back(e);
      const Wounds& D = c.damage; for (Real e : { D.engine, D.pull, D.radiator, D.front, D.rear, Real(D.hits), c.meets }) o.push_back(e); for (auto& s : shell.depth) for (float e : s) o.push_back(e); for (auto& k : parked) for (Real e : { k->X, k->Z, k->yaw, k->W, k->sway, k->Y }) o.push_back(e); for (auto& k : loose) for (Real e : { k->x, k->y, k->z, k->q[0], k->q[1], k->q[2], k->q[3] }) o.push_back(e); for (Real e : { man.x, man.z, ray, fc.ok ? fc.x : 0, fc.ok ? fc.z : 0, fc.ok ? fc.d : 0, c.slack, c.heldT }) o.push_back(e);
      for (auto& e : c.events) { char s[200]; const std::string t = e.type; int m = snprintf(s, 200, "%d %s", i, e.type); if (t == "gear") m += snprintf(s + m, 200 - m, " gear %d", e.gear); if (t == "kerb") m += snprintf(s + m, 200 - m, " wheel %d", e.wheel); if (!e.kind.empty()) m += snprintf(s + m, 200 - m, " %s %s %s%s%s", e.kind.c_str(), e.other.c_str(), e.mat.c_str(), e.second ? " second" : "", e.flat ? " flat" : ""); if (t == "kerb" || !e.kind.empty()) m += snprintf(s + m, 200 - m, " v %.6f", (double)e.v); ev += s; ev += '\n'; }
    }
    secs += std::chrono::duration<double>(std::chrono::steady_clock::now() - t0).count(); steps += N; std::ofstream(out + "/" + name + ".f64", std::ios::binary).write((char*)o.data(), o.size() * 8); std::ofstream(out + "/" + name + ".events") << (ev.empty() ? "\n" : ev);
  }
  if (!Json::faults().empty()) printf("MISSING:%s\n", Json::faults().c_str());
  printf("C++: %ld steps, %.1f microseconds a step\n", steps, secs / steps * 1e6);
#ifdef REPLAY
  M::report();
#endif
}
