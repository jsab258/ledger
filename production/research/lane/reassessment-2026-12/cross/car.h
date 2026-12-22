// The car: a rigid body on four sprung wheels with real tyres. From car.js, line by line, same names.
// Axes as in the browser build: x east, y up, z south, metres. The car faces +Z, its left is +X.
#pragma once
#include "ground.h"

struct CarNumbers {
  Real mass, axleFront, axleRear, trackHalf, wheelInertia, travelUp, travelDown, bumpStop, rollHelp, pitchHelp, drag, mostLoad, steepest; int substeps;
  std::array<Real, 3> cg, inertia; std::array<Real, 2> spring, antiRoll, damperBump, damperRebound;
  struct { Real after, gas, speed, up, sick; } spinHeld;
  struct { Real from, stiff, drag, feltFrom, fullAt, least, most; } kerb;
  struct { Real per, calm, lift, time; } heavy;
  struct { std::array<Real, 2> talk, cornerStiff; Real radius, longGrip, loadLoss, slipStiff, relaxLong, relaxSide, shape, peakAt, rolling, stillDamp, handbrakeGrip, slowBelow, slowPeak, stillBelow; std::vector<Real> grip; } tyre;
  struct { Real wide, linear, power, maxDeg, turnRate, wall, returnRate, damping, ackermann, catchFrom, catchGain, wheelDeg, wheelCurve, handbrakeLock, catchAbove; std::array<Real, 2> edge; Table lockByMph; struct { Table decel; Real from, full, gas, gasTo, front; } scrub; } steer;
  struct { Real idle, launch, limit, reverseGear, efficiency, shiftTime, throttleLag, crankTime, reverseLeast, damagePower, easeBand, reverseMph, crankSick, throttleOff, stallWait, limitSoft, easeLeast, dragUntil; // "final" is a word C++ keeps for itself
    Real finalDrive; struct { Real sink, homeMph, shunt, shuntTime, shuntRate; Table pull; } bite; Table torque, pedal, holdMph, sickMph; std::vector<Real> gears; std::array<Real, 2> up, down, startSick, rpmLag, shiftWait; struct { Real from, seldom, often, left; } misfire; } engine;
  Table coast; struct { Real decel, front, power, lag, hold, handbrake, holdBelow; } brake;
  struct { Real delay, pedal, brake, still, rocks, leaveBelow, catch_, stopFrom, stopPer; } reverse;
  struct { Real from, full, after, room, gas, rub, band, hard, hardGas, least; std::array<Real, 2> ease, fade, hardFade, hardAfter, hardEase; Table mphByGas; } corner;
  struct { Real from, straighten, yawDamp, withHandbrake, above; } assist;
  struct { Real from, full, power, front, rear, side, pull, answer, pullMax, pullFull, toe, drag, stallFrom, stallSick, dazeFrom, dazeMost, ends, radiator, dragEnds, dazePer, dazeLeast, dazedBrake; } wounds;
#define R1(o, a) get(j[#o][#a], o.a);
  void read(const Json& j) {
    READ(mass); READ(axleFront); READ(axleRear); READ(trackHalf); READ(wheelInertia); READ(travelUp); READ(travelDown); READ(bumpStop); READ(rollHelp); READ(pitchHelp); READ(drag); READ(mostLoad); READ(steepest); READ(substeps); READ(cg); READ(inertia); READ(spring); READ(antiRoll); READ(damperBump); READ(damperRebound); READ(coast);
    R1(spinHeld, after) R1(spinHeld, gas) R1(spinHeld, speed) R1(spinHeld, up) R1(spinHeld, sick)
    R1(kerb, from) R1(kerb, stiff) R1(kerb, drag) R1(kerb, feltFrom) R1(kerb, fullAt) R1(kerb, least) R1(kerb, most) R1(heavy, per) R1(heavy, calm) R1(heavy, lift) R1(heavy, time)
    R1(tyre, talk) R1(tyre, cornerStiff) R1(tyre, radius) R1(tyre, longGrip) R1(tyre, loadLoss) R1(tyre, slipStiff) R1(tyre, relaxLong) R1(tyre, relaxSide) R1(tyre, shape) R1(tyre, peakAt) R1(tyre, rolling) R1(tyre, stillDamp) R1(tyre, handbrakeGrip) R1(tyre, slowBelow) R1(tyre, slowPeak) R1(tyre, stillBelow) R1(tyre, grip)
    R1(steer, wide) R1(steer, linear) R1(steer, power) R1(steer, maxDeg) R1(steer, turnRate) R1(steer, wall) R1(steer, returnRate) R1(steer, damping) R1(steer, ackermann) R1(steer, catchFrom) R1(steer, catchGain) R1(steer, wheelDeg) R1(steer, wheelCurve) R1(steer, handbrakeLock) R1(steer, catchAbove) R1(steer, edge) R1(steer, lockByMph)
    { const Json& s = j["steer"]["scrub"]; get(s["decel"], steer.scrub.decel); get(s["from"], steer.scrub.from); get(s["full"], steer.scrub.full); get(s["gas"], steer.scrub.gas); get(s["gasTo"], steer.scrub.gasTo); get(s["front"], steer.scrub.front); }
    R1(engine, idle) R1(engine, launch) R1(engine, limit) R1(engine, reverseGear) R1(engine, efficiency) R1(engine, shiftTime) R1(engine, throttleLag) R1(engine, crankTime) R1(engine, reverseLeast) R1(engine, damagePower) R1(engine, easeBand) R1(engine, reverseMph) R1(engine, crankSick) R1(engine, throttleOff) R1(engine, stallWait) R1(engine, limitSoft) R1(engine, easeLeast) R1(engine, dragUntil) get(j["engine"]["final"], engine.finalDrive);
    R1(engine, torque) R1(engine, pedal) R1(engine, holdMph) R1(engine, sickMph) R1(engine, gears) R1(engine, up) R1(engine, down) R1(engine, startSick) R1(engine, rpmLag) R1(engine, shiftWait)
    { const Json& s = j["engine"]["bite"]; get(s["sink"], engine.bite.sink); get(s["homeMph"], engine.bite.homeMph); get(s["shunt"], engine.bite.shunt); get(s["shuntTime"], engine.bite.shuntTime); get(s["shuntRate"], engine.bite.shuntRate); get(s["pull"], engine.bite.pull); }
    { const Json& s = j["engine"]["misfire"]; get(s["from"], engine.misfire.from); get(s["seldom"], engine.misfire.seldom); get(s["often"], engine.misfire.often); get(s["left"], engine.misfire.left); }
    R1(brake, decel) R1(brake, front) R1(brake, power) R1(brake, lag) R1(brake, hold) R1(brake, handbrake) R1(brake, holdBelow)
    R1(reverse, delay) R1(reverse, pedal) R1(reverse, brake) R1(reverse, still) R1(reverse, rocks) R1(reverse, leaveBelow) get(j["reverse"]["catch"], reverse.catch_); R1(reverse, stopFrom) R1(reverse, stopPer)
    R1(corner, from) R1(corner, full) R1(corner, after) R1(corner, room) R1(corner, gas) R1(corner, rub) R1(corner, band) R1(corner, hard) R1(corner, hardGas) R1(corner, least) R1(corner, ease) R1(corner, fade) R1(corner, hardFade) R1(corner, hardAfter) R1(corner, hardEase) R1(corner, mphByGas)
    R1(assist, from) R1(assist, straighten) R1(assist, yawDamp) R1(assist, withHandbrake) R1(assist, above)
    R1(wounds, from) R1(wounds, full) R1(wounds, power) R1(wounds, front) R1(wounds, rear) R1(wounds, side) R1(wounds, pull) R1(wounds, answer) R1(wounds, pullMax) R1(wounds, pullFull) R1(wounds, toe) R1(wounds, drag) R1(wounds, stallFrom) R1(wounds, stallSick) R1(wounds, dazeFrom) R1(wounds, dazeMost) R1(wounds, ends) R1(wounds, radiator) R1(wounds, dragEnds) R1(wounds, dazePer) R1(wounds, dazeLeast) R1(wounds, dazedBrake)
  }
};
struct V3 { Real x = 0, y = 0, z = 0; };
struct Pedals { Real throttle = 0, brake = 0, stop = 0, handbrake = 0, steer = 0; };
struct Wheel { int i = 0; bool front = true, first = true, air = false; Real lx = 0, lz = 0, n0 = 0, y = 0, c = 0, cd = 0, g = 0, omega = 0, spin = 0, steer = 0, dx = 0, dy = 0, load = 0, slip = 0, slide = 0, bump = 0, fx = 0, fy = 0, toe = 0, drag = 0, use = 0, hx = 0, hy = 0, hz = 0; int surf = 0; };
struct Wounds { Real engine = 0, pull = 0, radiator = 0, front = 0, rear = 0, left = 0, right = 0; int hits = 0; };
struct Event { const char* type; Real v = 0; int wheel = -1, gear = 0; Real x = 0, y = 0, z = 0, nx = 0, nz = 0; std::string mat, kind, other; bool second = false, light = false, flat = false, foot = false; Real speed = 0; };
struct ShellLink { virtual ~ShellLink() = default; virtual Real most(int side) const = 0; virtual void reset() = 0; }; // the bent sheet metal, in collide

class Car {
public:
  const CarNumbers& H; const IGround* ground; mutable Ground o; Real tyreR, mass; std::array<Wheel, 4> wheels; std::vector<Event> events; ShellLink* shell = nullptr;
  Real R[9], q[4] = { 0, 0, 0, 1 }; Real px = 0, py = 0, pz = 0, vx = 0, vy = 0, vz = 0, wx = 0, wy = 0, wz = 0; Real x = 0, y = 0, z = 0, speed = 0, vSide = 0, yaw = 0, pitch = 0, roll = 0, yawRate = 0, steerWheel = 0;
  Real turned = 0, shock = 0, steerA = 0, steerV = 0, thrA = 0, brkA = 0, hand = 0, shiftT = 0, rpm = 0, revT = 0, latG = 0, lonG = 0, stallT = 0, crankT = 0, dazed = 0, sinceShift = 9; int gear = 1, tries = 0; bool engineOn = false, rev = false, wantStart = false;
  Wounds damage; struct { bool brake = false, reverse = false; } lights; bool hasPrev = false; Real vPrev = 0, stick = 0, corner = 0, cornerS = 0, cornerT = 0, cornerTo = 0, tight = 0, neutralT = 0, talk = 0, biteT = 9, age = 0, drive = 0, throttle = 0, brake = 0, coast = 0, rubs = 0, shares = 0, hold = 0, pullK = 0; bool bites = false;
  // set from outside (collide, the game). "Nothing set yet" in the browser means these values here
  bool driver = false, rocked = false, loose = false, noHelp = false; Real wallT = 0, wallSide = 0, meets = 99, slack = 0, heldT = 0, softT = -99;

  Car(const CarNumbers& numbers, const IGround* g) : H(numbers), ground(g) {
    tyreR = H.tyre.radius; mass = H.mass; const Real L = H.axleFront + H.axleRear, wf = (H.axleRear + H.cg[2]) / L;
    for (int i = 0; i < 4; i++) { Wheel& w = wheels[i]; w = Wheel{}; w.i = i; w.front = i < 2; w.lx = (i % 2 ? -1 : 1) * H.trackHalf; w.lz = i < 2 ? H.axleFront : -H.axleRear; w.n0 = H.mass * G * (i < 2 ? wf : 1 - wf) / 2; w.y = H.tyre.radius; }
    place(0, 0, 0);
  }
  void place(Real nx, Real nz, Real nyaw) {
    ground->at(nx, nz, o); q[0] = 0; q[1] = M::sin(nyaw / 2); q[2] = 0; q[3] = M::cos(nyaw / 2); vx = vy = vz = wx = wy = wz = 0;
    px = nx + M::sin(nyaw) * H.cg[2]; py = o.h + H.cg[1]; pz = nz + M::cos(nyaw) * H.cg[2]; for (Wheel& w : wheels) { w.omega = w.dx = w.dy = w.c = 0; w.first = true; }
    shock = 0; steerA = steerV = 0; thrA = brkA = hand = 0; gear = 1; shiftT = 0; rpm = H.engine.idle; rev = false; revT = 0; latG = lonG = 0; stallT = 0; crankT = 0; dazed = 0; sinceShift = 9; lights = {}; frame(); read();
  }
  void shift(Real nx, Real nz, Real nyaw) { const Real d = nyaw - yaw, S = M::sin(d / 2), C = M::cos(d / 2), a = q[0], b = q[1], c = q[2], w = q[3], ox = px - x, oz = pz - z, s = M::sin(d), k = M::cos(d); q[0] = C * a + S * c; q[1] = C * b + S * w; q[2] = C * c - S * a; q[3] = C * w - S * b; px = nx + ox * k + oz * s; pz = nz - ox * s + oz * k; x = nx; z = nz; yaw = nyaw; }
  void mend() { damage = {}; for (Wheel& w : wheels) w.toe = w.drag = 0; if (shell) shell->reset(); }
  void struck(Real v, Real sx, Real sz) {
    const auto& K = H.wounds; Wounds& D = damage; const Real dx = sx - px, dz = sz - pz, lx = R[0] * dx + R[2] * dz, lz = R[6] * dx + R[8] * dz; if (v < K.from) return;
    const Real dose = M::pow((v - K.from) / (K.full - K.from), K.power); enum { Front, Rear, Side } end = lz > H.axleFront * K.ends ? Front : lz < -H.axleRear * K.ends ? Rear : Side;
    D.hits++; D.engine = min_(1, D.engine + dose * (end == Front ? K.front : end == Rear ? K.rear : K.side)); if (end == Front) D.radiator = min_(1, D.radiator + dose * K.radiator);
    const int s = lx > Real(.1) ? 1 : lx < Real(-.1) ? -1 : (D.hits % 2 ? 1 : -1), i = lz > 0 ? (s > 0 ? 0 : 1) : (s > 0 ? 2 : 3); Wheel& w = wheels[i];
    if (lz > 0) { D.pull = clamp(D.pull - s * dose * K.pull * DEG, -K.pullMax * DEG, K.pullMax * DEG); w.toe = clamp(w.toe - s * dose * K.toe * DEG, -K.toe * DEG, K.toe * DEG); } w.drag = min_(K.drag, w.drag + dose * K.drag * (end == Side ? 1 : K.dragEnds));
    if (v > K.dazeFrom) dazed = max_(dazed, clamp(v * K.dazePer, K.dazeLeast, K.dazeMost));
    if (v > K.stallFrom * (1 - K.stallSick * D.engine) && engineOn) { engineOn = false; stallT = H.engine.stallWait; wantStart = true; tries = 0; events.push_back({ "stall" }); }
  }
  Real turnAt(Real v, Real s) const { const auto& S = H.steer; const Real a = abs_(s), d = (S.linear * a + (1 - S.linear) * M::pow(a, S.power)) * min_(S.maxDeg, table(S.lockByMph, v / MPH)) * DEG; return -sign_(s) * v * M::tan(d) / ((H.axleFront + H.axleRear) * (1 + M::pow(v / S.wide, 2))); }
  void wound() { if (!shell) return; damage.front = shell->most(0); damage.rear = shell->most(1); damage.left = shell->most(2); damage.right = shell->most(3); }
  void startEngine(bool now = false) { if (now) { engineOn = true; rpm = H.engine.idle; } else if (!engineOn && !(crankT > 0)) { crankT = H.engine.crankTime * (1 + H.engine.crankSick * damage.engine); events.push_back({ "crank" }); } }
  void stopEngine() { rev = false; revT = 0; gear = 1; if (engineOn) { engineOn = false; events.push_back({ "stop" }); } }
  void setSpeed(Real v) { frame(); vx = R[6] * v; vy = R[7] * v; vz = R[8] * v; for (Wheel& w : wheels) w.omega = v / tyreR; pickGear(true); read(); }
  void frame() {
    const Real a = q[0], b = q[1], c = q[2], w = q[3]; R[0] = 1 - 2 * (b * b + c * c); R[1] = 2 * (a * b + w * c); R[2] = 2 * (a * c - w * b); R[3] = 2 * (a * b - w * c); R[4] = 1 - 2 * (a * a + c * c); R[5] = 2 * (b * c + w * a); R[6] = 2 * (a * c + w * b); R[7] = 2 * (b * c - w * a); R[8] = 1 - 2 * (a * a + b * b);
  }
  V3 toWorld(Real lx, Real ly, Real lz) const { const auto& c = H.cg; lx -= c[0]; ly -= c[1]; lz -= c[2]; return { px + R[0] * lx + R[3] * ly + R[6] * lz, py + R[1] * lx + R[4] * ly + R[7] * lz, pz + R[2] * lx + R[5] * ly + R[8] * lz }; }
  V3 velAt(Real ax, Real ay, Real az) const { const Real rx = ax - px, ry = ay - py, rz = az - pz; return { vx + wy * rz - wz * ry, vy + wz * rx - wx * rz, vz + wx * ry - wy * rx }; }
  void impulse(Real ax, Real ay, Real az, Real jx, Real jy, Real jz) { const Real m = H.mass; shock = min_(1, shock + hypot_(jx, jz) / m / H.heavy.per); const Real rx = ax - px, ry = ay - py, rz = az - pz; vx += jx / m; vy += jy / m; vz += jz / m; spinBy(ry * jz - rz * jy, rz * jx - rx * jz, rx * jy - ry * jx); }
  void spinBy(Real tx, Real ty, Real tz) { const auto& I = H.inertia; const Real a = (R[0] * tx + R[1] * ty + R[2] * tz) / I[0], b = (R[3] * tx + R[4] * ty + R[5] * tz) / I[1], c = (R[6] * tx + R[7] * ty + R[8] * tz) / I[2]; wx += R[0] * a + R[3] * b + R[6] * c; wy += R[1] * a + R[4] * b + R[7] * c; wz += R[2] * a + R[5] * b + R[8] * c; }

  void step(Real dt, const Pedals& k) {
    events.clear(); control(dt, k); const int n = H.substeps; for (int i = 0; i < n; i++) move(dt / n); read();
    const Real vf = speed; latG = lag(latG, -wy * vf / G, Real(.05), dt); lonG = lag(lonG, (vf - (hasPrev ? vPrev : vf)) / dt / G, Real(.05), dt); vPrev = vf; hasPrev = true;
  }

private:
  void control(Real dt, const Pedals& k) {
    const Real v = speed, av = abs_(v); const Wounds& D = damage; Real thr = clamp(k.throttle, 0, 1), brk = clamp(k.brake, 0, 1); const auto& B = H.reverse;
    if (rev) { if (thr > B.pedal && v > -B.leaveBelow) { rev = false; revT = 0; gear = 1; } else { const Real t = thr; thr = brk; brk = t > B.pedal ? min_(1, B.stopFrom + B.stopPer * t) : t; } } // rolling back and he wants to go forward: he stops her firmly first
    else if ((av < B.still || (av < B.rocks && abs_(wheels[2].omega) + abs_(wheels[3].omega) < Real(.02))) && brk > B.brake && thr < B.pedal) { revT += dt; if (revT > B.delay) { rev = true; gear = -1; events.push_back({ "gear", 0, -1, -1 }); } } else revT = 0;
    if (!rev && !rocked && v < -B.catch_ && thr > Real(.05)) brk = max_(brk, min_(1, Real(.4) + thr)); // rolling back with his foot on the gas: he stops her first
    if (k.stop > 0) { thr = 0; brk = max_(brk, k.stop); } // the game itself wants her to stand
    if (dazed > 0) { dazed -= dt; thr = 0; brk = max_(brk, H.wounds.dazedBrake); }
    // steering
    const auto& S = H.steer; const Real s0 = clamp(k.steer, -1, 1); const auto& rim = S.edge; const Real s = stick = abs_(s0) > rim[0] ? sign_(s0) * min_(1, rim[0] + (abs_(s0) - rim[0]) * (1 - rim[0]) / (rim[1] - rim[0])) : s0, a = abs_(s);
    const Real want = sign_(s) * (S.linear * a + (1 - S.linear) * M::pow(a, S.power)) * min_(S.maxDeg, table(S.lockByMph, av / MPH) * (1 + (S.handbrakeLock - 1) * hand)) * DEG;
    const Real slipAngle = av > S.catchAbove ? M::atan2(vSide, av) : 0, over = abs_(slipAngle) - S.catchFrom * DEG; // help him catch the tail
    Real target = want + (over > 0 && !(k.handbrake > Real(.3)) ? -sign_(slipAngle) * sign_(v) * over * S.catchGain : 0); target = clamp(target, -S.maxDeg * DEG, S.maxDeg * DEG);
    wallT = max_(0, wallT - dt); if (wallT > 0 && !rev && thr > Real(.3)) target = wallSide > 0 ? min_(target, S.wall * DEG) : max_(target, -S.wall * DEG); // pressed against a wall with the gas on
    const Real w = abs_(target) < abs_(steerA) ? S.returnRate : S.turnRate; steerV += ((target - steerA) * w * w - 2 * S.damping * w * steerV) * dt; steerA += steerV * dt;
    // a corner
    const auto& CO = H.corner; const bool held = a > CO.from && !rev && v > 0 && !(k.handbrake > Real(.3)) && !(k.stop > 0) && !(wallT > 0); if (held && s * (cornerS != 0 ? cornerS : s) < 0) cornerT = 0; cornerS = held ? s : 0; cornerT = held ? min_(9, cornerT + dt) : 0;
    const Real cw = held && cornerT > CO.after ? smooth(CO.from, CO.full, a) * (1 - smooth(CO.fade[0], CO.fade[1], av / MPH)) : 0, was = corner; corner = cw > was ? min_(cw, was + dt / CO.ease[0]) : max_(cw, was - dt / CO.ease[1]);
    const Real go = held && meets < 9 ? smooth(CO.hardAfter[0], CO.hardAfter[1], cornerT) * smooth(CO.from, CO.full, a) * (1 - smooth(CO.hardFade[0], CO.hardFade[1], av / MPH)) : 0; tight = go > tight ? min_(go, tight + dt / CO.hardEase[0]) : max_(go, tight - dt / CO.hardEase[1]);
    Real rub = 0; cornerTo = table(CO.mphByGas, thr) * MPH; if (corner > 0) { const Real mph = av / MPH, to = cornerTo / MPH; thr = min_(thr, 1 - corner * (1 - CO.gas) * clamp((mph - to + CO.room) / CO.room, 0, 1)); rub = corner * CO.rub * clamp((mph - to) / CO.band, 0, 1); }
    if (tight > 0) { const Real f = tight * clamp((av / MPH - CO.least) / CO.band, 0, 1); rub = max_(rub, CO.hard * f); thr = min_(thr, 1 - f * (1 - CO.hardGas)); }
    // feet
    thrA = lag(thrA, thr, thr > thrA ? H.engine.throttleLag : H.engine.throttleOff, dt); brkA = lag(brkA, max_(brk, rub), H.brake.lag, dt); hand = clamp(k.handbrake, 0, 1);
    lights.brake = brk > Real(.04) && !(dazed > 0 && !((rev ? k.throttle : k.brake) > Real(.04)));
    if (rev && engineOn) { neutralT = brk > Real(.04) || thr > Real(.04) || av > Real(.15) ? 0 : neutralT + dt; lights.reverse = neutralT < Real(.8); } else lights.reverse = false;
    talk = driver ? smooth(H.tyre.talk[0], H.tyre.talk[1], abs_(latG)) * smooth(4, 8, av) : 0;
    // engine and gears
    const auto& E = H.engine; sinceShift += dt;
    if (!engineOn && driver && !(crankT > 0)) { stallT -= dt; if (stallT <= 0 && (thr > Real(.1) || wantStart)) { startEngine(); stallT = Real(.35); } }
    if (crankT > 0) { crankT -= dt; if (crankT <= 0) { crankT = 0; tries++; if (D.engine < E.startSick[0] || tries % (D.engine > E.startSick[1] ? 3 : 2) == 0) { wantStart = false; engineOn = true; rpm = E.idle * Real(1.5); events.push_back({ "start" }); } else events.push_back({ "crankFail" }); } }
    if (shiftT > 0) shiftT -= dt; else pickGear(false);
    const Real g = rev ? E.reverseGear : E.gears[gear - 1], ratio = g * E.finalDrive, wr = abs_(wheels[2].omega + wheels[3].omega) / 2 * ratio * 60 / (2 * Pi_), dir = rev ? -1 : 1;
    const auto& bog = E.bite; const bool geared = shiftT <= 0 && engineOn; const Real launch = E.idle + (E.launch - E.idle) * thrA * (1 - (1 - bog.sink) * smooth(0, bog.homeMph * MPH, av)); { const bool on = geared && thrA > Real(.06); if (on && !bites) biteT = 0; bites = on; biteT = min_(9, biteT + dt); } const Real surge = 1 + bog.shunt * thrA * M::exp(-biteT / bog.shuntTime) * M::sin(2 * Pi_ * bog.shuntRate * biteT);
    const Real to = !engineOn ? (crankT > 0 ? 220 + 60 * M::sin(crankT * 40) : 0) : geared ? max_(wr, gear <= 1 ? launch : E.idle) : max_(E.idle, wr * Real(.8)); rpm = lag(rpm, to, geared ? E.rpmLag[0] : E.rpmLag[1], dt);
    age += dt; const auto& Q = E.misfire; const Real miss = D.engine > Q.from && M::sin(age * Real(9.1)) + M::sin(age * Real(23.7)) + M::sin(age * Real(3.3)) > Q.seldom - Q.often * D.engine ? Q.left : 1, power = rev ? max_(E.reverseLeast, 1 - E.damagePower * D.engine) : max_(0, 1 - E.damagePower * D.engine) * miss; drive = 0;
    if (geared && thrA > Real(.01)) { const Real cut = clamp((E.limit - rpm) / E.limitSoft, 0, 1), ill = rev ? max_(8, table(E.sickMph, D.engine)) : table(E.sickMph, D.engine), vh = min_(ill, rev ? E.reverseMph * thrA : table(E.holdMph, thrA)) * MPH, ease = clamp((vh - av) / (E.easeBand * vh + E.easeLeast), 0, 1); drive = dir * table(E.torque, rpm) * table(E.pedal, thrA) * table(bog.pull, av / MPH) * surge * ease * power * cut * ratio * E.efficiency / 2; }
    throttle = engineOn ? thrA : 0; brake = brkA;
    // slowing by itself
    const Real free = clamp(1 - thrA / E.dragUntil, 0, 1), full = DEG * min_(S.maxDeg, table(S.lockByMph, av / MPH)); turned = min_(1, abs_(steerA) / full); const auto& sc = S.scrub; const Real scrub = speed > 0 ? table(sc.decel, av / MPH) * clamp((turned - sc.from) / (sc.full - sc.from), 0, 1) * clamp((sc.gasTo - thrA) / (sc.gasTo - sc.gas), 0, 1) : 0;
    coast = H.mass * table(H.coast, av) * free * tyreR / 2; rubs = H.mass * scrub * (1 - hand) * tyreR / 2; shares = sc.front * smooth(Real(.2), Real(.7), turned) * (1 - hand);
    hold = av < H.brake.holdBelow && thrA < Real(.03) ? H.brake.hold * H.mass * tyreR / 4 : 0;
  }
  void pickGear(bool now) {
    const auto& E = H.engine; if (rev) return; const Real av = abs_(speed), t = thrA; auto rpmOf = [&](int i) { return av / tyreR * E.gears[i - 1] * E.finalDrive * 60 / (2 * Pi_); }; int g = gear > 1 ? gear : 1; const int most = (int)E.gears.size();
    const Real up = E.up[0] + (E.up[1] - E.up[0]) * t, down = E.down[0] + (E.down[1] - E.down[0]) * t; if (now) { g = 1; while (g < most && rpmOf(g) > up) g++; gear = g; return; }
    int n = g; if (g < most && rpmOf(g) > up && sinceShift > E.shiftWait[0] && !loose) n = g + 1; else if (g > 1 && rpmOf(g) < down && sinceShift > E.shiftWait[1]) n = g - 1;
    if (n != g) { gear = n; shiftT = E.shiftTime; sinceShift = 0; events.push_back({ "gear", 0, -1, n }); }
  }
  Real height(Real ax, Real az, Real fx, Real fz) const { // the road as a round tyre feels it: kerbs come softly
    const Real T = tyreR; Real best = Real(-1e9); for (int i = -2; i <= 2; i++) { const Real u = i * Real(.11); ground->at(ax + fx * u, az + fz * u, o); const Real h = o.h + M::sqrt(T * T - u * u) - T; if (h > best) best = h; } return best;
  }
  void move(Real dt) {
    const auto& T = H.tyre; const Real tr = tyreR, m = H.mass; frame(); Real Fx = 0, Fy = -m * G, Fz = 0, Tx = 0, Ty = 0, Tz = 0; Real hl = hypot_(R[6], R[8]); if (hl == 0) hl = 1; const Real hx = R[6] / hl, hz = R[8] / hl;
    for (Wheel& w : wheels) { const Real ly = tr - H.cg[1], lz = w.lz - H.cg[2], lx = w.lx - H.cg[0]; w.hx = px + R[0] * lx + R[3] * ly + R[6] * lz; w.hy = py + R[1] * lx + R[4] * ly + R[7] * lz; w.hz = pz + R[2] * lx + R[5] * ly + R[8] * lz; w.g = height(w.hx, w.hz, hx, hz); const Real c = w.g + tr - w.hy; w.cd = w.first ? 0 : clamp((c - w.c) / dt, -3, 3); w.first = false; w.c = c; }
    const Real side = H.steer.ackermann; pullK = min_(1, table(H.steer.lockByMph, abs_(speed) / MPH) / table(H.steer.lockByMph, H.wounds.pullFull)) * (1 - H.wounds.answer * turned);
    for (Wheel& w : wheels) {
      const int i = w.front ? 0 : 1; const Real sp = H.spring[i]; const Wheel& other = wheels[w.i ^ 1]; const Real hang = clamp((w.c + H.travelDown + Real(.03)) / Real(.05), 0, 1);
      Real N = w.n0 + sp * w.c + H.antiRoll[i] * (w.c - other.c) + (w.cd > 0 ? H.damperBump[i] : H.damperRebound[i]) * w.cd; if (w.c > H.travelUp) N += H.bumpStop * (w.c - H.travelUp); const Real pace = clamp(abs_(speed) / H.kerb.fullAt, H.kerb.least, H.kerb.most), knock = w.cd > H.kerb.from ? (w.cd - H.kerb.from) * H.kerb.stiff * pace : 0; N = clamp((N + knock) * hang, 0, m * G * H.mostLoad); w.load = N; w.air = N <= 0;
      if (w.cd > H.kerb.feltFrom) { if (w.cd > w.bump) w.bump = w.cd; } else if (w.bump != 0) { events.push_back({ "kerb", w.bump * pace, w.i }); w.bump = 0; }
      ground->at(w.hx, w.hz, o); w.surf = o.s; Real nx = o.nx, ny = o.ny, nz = o.nz; if (ny < H.steepest) { Real l = hypot_(nx, nz); if (l == 0) l = 1; const Real f = M::sqrt(1 - M::pow(H.steepest, 2)) / l; nx *= f; nz *= f; ny = H.steepest; }
      Real d = 0; if (w.front) { d = steerA + damage.pull * pullK; d *= 1 + side * d * (w.lx > 0 ? -1 : 1); d += w.toe * pullK; } w.steer = d;
      const Real sd = M::sin(d), cd = M::cos(d); Real fx = -R[0] * sd + R[6] * cd, fy = -R[1] * sd + R[7] * cd, fz = -R[2] * sd + R[8] * cd; const Real k = fx * nx + fy * ny + fz * nz; fx -= nx * k; fy -= ny * k; fz -= nz * k; Real fl = M::sqrt(fx * fx + fy * fy + fz * fz); if (fl == 0) fl = 1; fx /= fl; fy /= fl; fz /= fl;
      const Real lx = ny * fz - nz * fy, ly = nz * fx - nx * fz, lz = nx * fy - ny * fx; // left = up x front
      const Real rx = w.hx - px, ry = w.g - py, rz = w.hz - pz, ux = vx + wy * rz - wz * ry, uy = vy + wz * rx - wx * rz, uz = vz + wx * ry - wy * rx;
      const Real vl = ux * fx + uy * fy + uz * fz, vs = ux * lx + uy * ly + uz * lz, sx = vl - w.omega * tr, rolls = abs_(w.omega * tr);
      const Real grip = (w.surf < (int)T.grip.size() ? T.grip[w.surf] : T.grip[0]) * (w.front ? 1 : 1 - (1 - T.handbrakeGrip) * hand), mu = grip * (1 - T.loadLoss * (N / w.n0 - 1)), cx = T.slipStiff * N / T.relaxLong, cy = T.cornerStiff[i] * N / T.relaxSide;
      w.dx = (w.dx + sx * dt) / (1 + rolls * dt / T.relaxLong); w.dy = (w.dy + vs * dt) / (1 + rolls * dt / T.relaxSide);
      Real ff = 0, fs = 0;
      if (N > 1) { const Real ax = cx * w.dx / (mu * T.longGrip * N), ay = cy * w.dy / (mu * N), u = hypot_(ax, ay), lim = rolls < T.slowBelow ? T.slowPeak : T.peakAt; if (u > lim) { w.dx *= lim / u; w.dy *= lim / u; } const Real uu = min_(u, lim), s = uu > Real(1e-6) ? M::sin(T.shape * M::atan(uu / T.shape)) / uu : 1, cut = u > lim ? lim / u : 1; ff = -ax * cut * s * mu * T.longGrip * N; fs = -ay * cut * s * mu * N; w.use = u;
        const Real calm = clamp(1 - rolls / T.stillBelow, 0, 1); if (calm > 0) { fs -= clamp(vs * T.stillDamp * calm, -mu * N * Real(.5), mu * N * Real(.5)); if (abs_(w.omega) < Real(.01)) ff -= clamp(sx * T.stillDamp * calm, -mu * N * Real(.5), mu * N * Real(.5)); } } else { w.dx = w.dy = 0; w.use = 0; }
      if (slack > Real(.01)) fs *= 1 - slack * (w.front ? Real(.95) : Real(.8)); w.fx = ff; w.fy = fs; w.slip = hypot_(sx, vs); w.slide = clamp((w.use - Real(1.1)) / Real(1.2), 0, 1) * w.slip;
      // wheel turning
      const Real drv = w.front ? 0 : drive; Real om = w.omega + (drv - ff * tr) * dt / H.wheelInertia; const Real bt = H.brake.decel * m * tr * (w.front ? H.brake.front : 1 - H.brake.front) / 2 * M::pow(brkA, H.brake.power) + (w.front ? rubs + coast * shares : hand * H.brake.handbrake * m * tr / 2 + coast * (1 - shares)) + hold + T.rolling * N * tr + w.drag * N * tr;
      const Real db = bt * dt / H.wheelInertia; om = abs_(om) <= db ? 0 : om - sign_(om) * db; { const auto& Z = H.spinHeld; if (!w.front && thrA > Real(.1) && engineOn) { if (heldT > Z.after && thrA > Z.gas && damage.engine < Z.sick && shiftT <= 0) om += clamp((rev ? -1 : 1) * Z.speed * thrA / tr - om, -Z.up * dt, Z.up * dt); const Real most = (abs_(vl) + Z.speed) / tr; om = clamp(om, -most, most); } } w.omega = om;
      // forces on the body
      const Real stop = knock != 0 ? knock * H.kerb.drag * min_(1, w.cd / max_(1, abs_(vl))) * clamp(vl, -1, 1) : 0, FX = nx * N + fx * (ff - stop) + lx * fs, FY = ny * N + fy * ff + ly * fs, FZ = nz * N + fz * (ff - stop) + lz * fs; Fx += FX; Fy += FY; Fz += FZ;
      Tx += ry * FZ - rz * FY; Ty += rz * FX - rx * FZ; Tz += rx * FY - ry * FX; const Real rc = H.rollHelp, pc = H.pitchHelp; if (rc != 0) { Tx += rc * lz * fs * 1; Tz -= rc * lx * fs * 1; } if (pc != 0) { Tx += pc * fz * ff; Tz -= pc * fx * ff; }
    }
    const Real sp = M::sqrt(M::pow(vx, 2) + M::pow(vy, 2) + M::pow(vz, 2)); Fx -= H.drag * sp * vx; Fy -= H.drag * sp * vy; Fz -= H.drag * sp * vz;
    // a hand on the shoulder: calms a spin unless he asks for one
    const Real vf = vx * R[6] + vy * R[7] + vz * R[8], vside = vx * R[0] + vy * R[1] + vz * R[2]; if (abs_(vf) > H.assist.above && !noHelp) { const Real b = M::atan2(vside, abs_(vf)), ex = abs_(b) - H.assist.from * DEG, h = hand > Real(.3) ? H.assist.withHandbrake : 1; if (ex > 0) Ty += sign_(b) * sign_(vf) * ex * H.assist.straighten * h; Ty -= wy * H.assist.yawDamp * h; }
    vx += Fx / m * dt; vy += Fy / m * dt; vz += Fz / m * dt; spinBy(Tx * dt, Ty * dt, Tz * dt);
    if (shock > 0) { const auto& K = H.heavy; const Real k = M::exp(-dt * K.calm * shock); wx *= k; wz *= k; if (vy > 0) vy *= M::exp(-dt * K.lift * shock); shock = shock < Real(.01) ? 0 : shock * M::exp(-dt / K.time); } // folding metal eats the blow
    px += vx * dt; py += vy * dt; pz += vz * dt; const Real a = wx * dt / 2, b = wy * dt / 2, c = wz * dt / 2, X = q[0], Y = q[1], Z = q[2], W = q[3];
    q[0] = X + a * W + b * Z - c * Y; q[1] = Y + b * W + c * X - a * Z; q[2] = Z + c * W + a * Y - b * X; q[3] = W - a * X - b * Y - c * Z; const Real l = 1 / hypot_(q[0], q[1], q[2], q[3]); for (Real& e : q) e *= l;
    for (Wheel& w : wheels) { w.spin += w.omega * dt; w.y = tr + clamp(w.c, -H.travelDown, H.travelUp + Real(.03)); }
  }
public:
  void read() {
    frame(); const V3 p = toWorld(0, 0, 0); x = p.x; y = p.y; z = p.z; speed = vx * R[6] + vy * R[7] + vz * R[8]; vSide = vx * R[0] + vy * R[1] + vz * R[2]; yaw = M::atan2(R[6], R[8]); pitch = -M::asin(clamp(R[7], -1, 1)); roll = M::asin(clamp(R[1], -1, 1)); yawRate = wy;
    const auto& S = H.steer; const Real f = clamp(steerA / (S.maxDeg * DEG), -1, 1); steerWheel = sign_(f) * M::pow(abs_(f), S.wheelCurve) * S.wheelDeg * DEG;
  }
};
