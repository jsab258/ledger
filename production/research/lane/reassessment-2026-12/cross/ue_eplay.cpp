#define PI (3.1415926535897932f)
#include "camera.h"
#include "extras.h"
#include <chrono>
#include <filesystem>
static bool set_(double x) { uint64_t u; memcpy(&u, &x, 8); return (u & 0x7ff0000000000000ull) != 0x7ff0000000000000ull; }
static std::vector<double> rd(const std::string& f) { std::ifstream b(f, std::ios::binary | std::ios::ate); if (!b) { fprintf(stderr, "no %s\n", f.c_str()); return {}; } std::vector<double> a(size_t(b.tellg()) / 8); b.seekg(0); b.read((char*)a.data(), a.size() * 8); return a; }
int main(int n, char** v) {
  const Json F = Json::load(v[1]), LY = Json::load("drives_layout.json"); CarNumbers H; H.read(F["car"]); CollideNumbers CK; CK.read(F["collide"]); CameraNumbers EK; EK.read(F["camera"]); const Real enterTime = Real(F["camera"]["enterTime"].num), leaveTime = Real(F["camera"]["leaveTime"].num); const std::string out = v[2]; std::filesystem::create_directories(out); town::Town T; const Real DT = Real(1.0 / 120); double secs = 0; long steps = 0; std::vector<Dims> dims; for (auto& p : F["parked"].arr) { Dims d; d.read(p); dims.push_back(d); } Dims own; own.read(F["car"]["dims"]);
  for (int f = 3; f < n; f++) {
    const std::string name = v[f]; const Json d = Json::load("cdrives/" + name + ".json"); const int N = (int)d["n"].num; const auto a = rd("cdrives/" + name + ".bin"), e = rd("cdrives/" + name + ".eye"); Collide W(LY, CK, &T); Car car(H, &T); Shell shell(own); W.adopt(car, shell); std::vector<std::unique_ptr<Parked>> parked; for (auto& p : LY["PARKED"].arr) { const int m = (int)p["model"].num; parked.push_back(std::make_unique<Parked>(p["id"].str, m, Real(p["x"].num), Real(p["z"].num), Real(p["yaw"].num), dims[(m - 1) % dims.size()], CK, &T)); W.parked.push_back(parked.back().get()); }
    std::vector<std::unique_ptr<Loose>> loose; for (auto& l : LY["LOOSE"].arr) { loose.push_back(std::make_unique<Loose>(l, !l.has("hx"), &T)); W.loose.push_back(loose.back().get()); } for (auto& s : d["soft"].arr) W.soft.push_back({ Real(s["x"].num), Real(s["z"].num), Real(s["r"].num), Real(s["vx"].num), Real(s["vz"].num) });
    auto put = [&](Real x, Real z, Real yaw, Real sp) { car.place(x, z, yaw); if (sp != 0) car.setSpeed(sp); shell.place(car.x, car.z, car.yaw); }; extrasBegin(d, W); const auto& pl = d["place"].arr; car.place(Real(pl[0].num), Real(pl[1].num), Real(pl[2].num)); car.driver = true; car.startEngine(true); if (d["speed"].num != 0) car.setSpeed(Real(d["speed"].num)); shell.place(car.x, car.z, car.yaw);
    Eye eye(EK, &T, &W); eye.cars = &W.parked; eye.tall = { Real(1.34), Real(1.41), Real(1.38), Real(1.36), Real(1.9) }; Man man; Round r2; auto inSeat = [&] { const V3 p = car.toWorld(Real(-.335), 0, Real(-.19)); man.x = p.x; man.z = p.z; man.y = eye.h(p.x, p.z); man.yaw = car.yaw; man.speed = 0; man.working = false; }; inSeat(); eye.jump(true, &car, nullptr); bool foot = false; size_t q = 0; const auto& Q = d["calls"].arr; std::vector<double> o; o.reserve(size_t(N) * 28); const auto t0 = std::chrono::steady_clock::now();
    for (int i = 0; i < N; i++) {
      while (q < Q.size() && (int)Q[q]["step"].num == i) { const auto& g = Q[q++]["args"].arr; put(Real(g[0].num), Real(g[1].num), Real(g[2].num), Real(g[3].num)); } const double *p = &a[size_t(i) * 11], *r = &e[size_t(i) * 7]; const bool on = r[4] > 0;
      if (on != foot) { foot = on; if (on) { const V3 w = car.toWorld(Real(1.55), 0, Real(-.25)); man.x = w.x; man.z = w.z; man.y = eye.h(w.x, w.z); eye.leave(leaveTime, man, &car, i & 1 ? -1 : 1); } else eye.enter(enterTime, &car, i & 1 ? -1 : 1); }
      car.step(DT, on ? Pedals{ 0, 0, 1, 0, 0 } : Pedals{ Real(p[0]), Real(p[1]), Real(p[2]), Real(p[3]), Real(p[4]) }); extrasStep(d, W, car, i, DT); W.step(DT);
      if (on) { r2.x = man.x + Real(p[5]) * DT; r2.z = man.z + Real(p[6]) * DT; W.pushCircle(r2, Real(.26)); man.x = r2.x; man.z = r2.z; man.y = eye.h(man.x, man.z); man.yaw = M::atan2(Real(p[5]), Real(p[6])); man.speed = M::sqrt(Real(p[5]) * Real(p[5]) + Real(p[6]) * Real(p[6])); man.working = set_(r[6]); if (man.working) { man.work = Real(r[6]); man.speed = 0; } } else inSeat();
      for (auto& k : car.events) if (!k.second) { const std::string t = k.type; if (t == "hit") eye.hit(k.v, k.nx, k.nz); else if (t == "scrape") eye.rub(k.v); else if (t == "kerb") eye.bump(k.v); }
      eye.view = (int)r[3]; eye.lid = Real(r[5]); const Look look{ Real(r[0]), Real(r[1]), 0, 0 }; eye.step(DT, car, &man, &look, r[2] > 0, !on); const Pose& P = eye.now; const Pose& D = eye.draw(Real(.37));
      for (Real k : { P.x, P.y, P.z, P.yaw, P.pitch, P.roll, P.fov, D.x, D.y, D.z, D.yaw, D.pitch, D.roll, D.fov, P.wall.ok ? P.wall.x : 0, P.wall.ok ? P.wall.z : 0, P.wall.ok ? P.wall.d : 0, car.x, car.y, car.z, car.yaw, car.speed, man.x, man.z, eye.car.block, eye.foot.block, eye.car.side, eye.car.over }) o.push_back(k);
    }
    secs += std::chrono::duration<double>(std::chrono::steady_clock::now() - t0).count(); steps += N; std::ofstream(out + "/" + name + ".f64", std::ios::binary).write((char*)o.data(), o.size() * 8);
  }
  if (!Json::faults().empty()) printf("MISSING:%s\n", Json::faults().c_str());
  printf("C++: %ld steps, %.1f microseconds a step (car, walls, eye)\n", steps, secs / steps * 1e6);
#ifdef REPLAY
  M::report();
#endif
}
