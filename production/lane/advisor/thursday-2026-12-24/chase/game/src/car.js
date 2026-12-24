// The car: a rigid body on four sprung wheels with real tyres. Knows nothing of the scene.
// Give it the numbers of handling.json and a ground function ground(x, z, out) -> {h, nx, ny, nz, s}.
// Axes: x east, y up, z south; the car faces its own +Z, its left is +X; yaw grows when it turns left.
const { abs, min, max, sin, cos, asin, atan, atan2, sqrt, sign, exp, PI } = Math;
const hypot = (a, b, c = 0, d = 0) => Math.sqrt(a * a + b * b + c * c + d * d); // the built-in one is slow and leaves rubbish
export const MPH = 0.44704, DEG = PI / 180, G = 9.81;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lag = (x, to, tau, dt) => x + (to - x) * (1 - Math.exp(-dt / max(tau, 1e-4)));
// how uneven a place is, -1 to 1: the same place is always the same
const chance = (i, j, k) => { let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 1442695041)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 2147483648 - 1; };
const uneven = (x, z, k) => { const i = Math.floor(x), j = Math.floor(z), a = x - i, b = z - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), p = chance(i, j, k), q = chance(i + 1, j, k), r = chance(i, j + 1, k); return p + (q - p) * u + (r - p) * v + (p - q - r + chance(i + 1, j + 1, k)) * u * v; };
const KEEP = ['px', 'py', 'pz', 'vx', 'vy', 'vz', 'wx', 'wy', 'wz', 'steerA', 'steerV', 'thrA', 'brkA', 'hand', 'gear', 'shiftT', 'rpm', 'engineOn', 'rev', 'revT', 'latG', 'lonG', 'stallT', 'crankT', 'dazed', 'sinceShift', 'shock', 'vPrev', 'biteT', 'bites', 'age', 'neutralT', 'tries', 'wantStart', 'driver', 'wallT', 'wallSide', 'heldT', 'slack', 'clutch', 'next', 'bendT'];
export function table(t, x) { // [[x, y], ...] straight lines between, flat outside
  if (x <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (x <= t[i][0]) { const a = t[i - 1], b = t[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return t[t.length - 1][1];
}
export class Car {
  constructor(handling, ground) {
    const H = this.H = handling.car; this.ground = ground; this.o = { h: 0, nx: 0, ny: 1, nz: 0, s: 0 };
    this.tyreR = H.tyre.radius; this.mass = H.mass;
    const L = H.axleFront + H.axleRear, wf = (H.axleRear + H.cg[2]) / L;
    this.wheels = [0, 1, 2, 3].map(i => ({ i, front: i < 2, lx: (i % 2 ? -1 : 1) * H.trackHalf, lz: i < 2 ? H.axleFront : -H.axleRear, n0: H.mass * G * (i < 2 ? wf : 1 - wf) / 2,
      y: H.tyre.radius, c: 0, omega: 0, spin: 0, steer: 0, dx: 0, dy: 0, load: 0, slip: 0, slide: 0, surf: 0, bump: 0, air: false, fx: 0, fy: 0, toe: 0, drag: 0 }));
    this.events = []; this.turned = 0; this.R = new Float64Array(9); this.q = [0, 0, 0, 1]; this.place(0, 0, 0);
  }
  place(x, z, yaw) {
    const o = this.ground(x, z, this.o), H = this.H; this.q = [0, sin(yaw / 2), 0, cos(yaw / 2)]; this.vx = this.vy = this.vz = this.wx = this.wy = this.wz = 0;
    this.px = x + sin(yaw) * H.cg[2]; this.py = o.h + H.cg[1]; this.pz = z + cos(yaw) * H.cg[2];
    for (const w of this.wheels) { w.omega = w.dx = w.dy = w.c = w.r = w.kd = 0; w.first = true; }
    this.shock = 0; this.steerA = this.steerV = 0; this.thrA = this.brkA = this.hand = 0; this.gear = 1; this.shiftT = 0; this.rpm = H.engine.idle; this.engineOn = this.engineOn ?? false; this.rev = false; this.revT = 0; this.latG = this.lonG = 0; this.stallT = 0; this.crankT = 0; this.dazed = 0; this.sinceShift = 9; this.clutch = 1; this.next = 0; this.bendT = 0;
    this.damage = this.damage ?? this.whole(); this.lights = { brake: false, reverse: false }; this.frame(); this.read();
  }
  /** set down a little further on, springs and speed as they are */
  shift(x, z, yaw) { const d = yaw - this.yaw, S = sin(d / 2), C = cos(d / 2), [a, b, c, w] = this.q, ox = this.px - this.x, oz = this.pz - this.z, s = sin(d), k = cos(d); this.q = [C * a + S * c, C * b + S * w, C * c - S * a, C * w - S * b]; this.px = x + ox * k + oz * s; this.pz = z - ox * s + oz * k; this.x = x; this.z = z; this.yaw = yaw; }
  /** everything the sums need to go on from here, as plain numbers, and back again: for the diary of the pad (padlog.js) and for tests that play a thumb again */
  save() { const o = { q: [...this.q], damage: { ...this.damage }, wheels: this.wheels.map(w => [w.omega, w.spin % (2 * PI), w.dx, w.dy, w.c, w.toe, w.drag, w.use || 0, w.first ? 1 : 0, w.r || 0]) }; for (const k of KEEP) if (this[k] !== undefined) o[k] = this[k]; if (this.shell && this.damage.hits) o.dents = this.shell.depth.map(a => Array.from(a, v => Math.round(v * 1e4) / 1e4)); return o; }
  load(o) { for (const k of KEEP) this[k] = o[k]; this.clutch ??= 1; this.next ??= 0; this.bendT ??= 0; this.q = [...o.q]; this.damage = { ...o.damage }; this.wheels.forEach((w, i) => { [w.omega, w.spin, w.dx, w.dy, w.c, w.toe, w.drag, w.use = 0, w.first = 0, w.r = 0] = o.wheels[i]; w.bump = w.kd = 0; }); if (this.shell && o.dents) { o.dents.forEach((a, i) => this.shell.depth[i].set(a)); this.shell.commit(); } this.read(); this.shell?.place(this.x, this.z, this.yaw); }
  whole() { return { engine: 0, pull: 0, radiator: 0, front: 0, rear: 0, left: 0, right: 0, hits: 0 }; }
  mend() { this.damage = this.whole(); for (const w of this.wheels) w.toe = w.drag = 0; this.shell?.reset(); }
  // a blow: v = closing speed (m/s), at world point x, z. Sheet metal is bent by collide.js; here the car's health suffers
  struck(v, x, z, thing) {
    const K = this.H.wounds, D = this.damage, R = this.R, dx = x - this.px, dz = z - this.pz, lx = R[0] * dx + R[2] * dz, lz = R[6] * dx + R[8] * dz; if (v < K.from) return; const dose = ((v - K.from) / (K.full - K.from)) ** K.power, end = lz > this.H.axleFront * K.ends ? 'front' : lz < -this.H.axleRear * K.ends ? 'rear' : 'side';
    D.hits++; D.engine = min(1, D.engine + dose * K[end]); if (end === 'front') D.radiator = min(1, D.radiator + dose * K.radiator); const s = lx > .1 ? 1 : lx < -.1 ? -1 : (D.hits % 2 ? 1 : -1), i = lz > 0 ? (s > 0 ? 0 : 1) : (s > 0 ? 2 : 3), w = this.wheels[i];
    if (lz > 0) { D.pull = clamp(D.pull - s * dose * K.pull * DEG, -K.pullMax * DEG, K.pullMax * DEG); w.toe = clamp(w.toe - s * dose * K.toe * DEG, -K.toe * DEG, K.toe * DEG); } w.drag = min(K.drag, w.drag + dose * K.drag * (end === 'side' ? 1 : K.dragEnds));
    if (v > K.dazeFrom) this.dazed = max(this.dazed || 0, clamp(v * K.dazePer, K.dazeLeast, K.dazeMost));
    if (v > K.stallFrom * (1 - K.stallSick * D.engine) && this.engineOn) { this.engineOn = false; this.stallT = this.H.engine.stallWait; this.wantStart = true; this.tries = 0; this.events.push({ type: 'stall' }); }
  }
  /** how far the front wheels go for a stick at a (0..1) at this speed, in degrees: up to half way gently, for small corrections, from there on to the full lock. steer.tight makes all of it tighter or wider */
  lock(a, mph) { const S = this.H.steer, h = S.edge[0], f = x => S.linear * x + (1 - S.linear) * x ** S.power, half = table(S.halfByMph, mph), u = min(1, (a - h) / (S.edge[1] - h)); return S.tight * (u <= 0 ? half * f(a) / f(h) : half + (table(S.lockByMph, mph) - half) * u * (S.outer + (1 - S.outer) * u)); }
  wound() { const S = this.shell, D = this.damage; if (!S) return; D.front = S.most(0); D.rear = S.most(1); D.left = S.most(2); D.right = S.most(3); }
  startEngine(now) { if (now) { this.engineOn = true; this.rpm = this.H.engine.idle; } else if (!this.engineOn && !(this.crankT > 0)) { this.crankT = this.H.engine.crankTime * (1 + this.H.engine.crankSick * this.damage.engine); this.events.push({ type: 'crank' }); } }
  stopEngine() { this.rev = false; this.revT = 0; this.gear = 1; if (this.engineOn) { this.engineOn = false; this.events.push({ type: 'stop' }); } }
  setSpeed(v) { this.frame(); const R = this.R; this.vx = R[6] * v; this.vy = R[7] * v; this.vz = R[8] * v; for (const w of this.wheels) w.omega = v / this.tyreR; this.pickGear(true); this.read(); }
  frame() { // columns of the rotation: left (0..2), up (3..5), front (6..8)
    const [x, y, z, w] = this.q, R = this.R; R[0] = 1 - 2 * (y * y + z * z); R[1] = 2 * (x * y + w * z); R[2] = 2 * (x * z - w * y); R[3] = 2 * (x * y - w * z); R[4] = 1 - 2 * (x * x + z * z); R[5] = 2 * (y * z + w * x); R[6] = 2 * (x * z + w * y); R[7] = 2 * (y * z - w * x); R[8] = 1 - 2 * (x * x + y * y);
  }
  toWorld(lx, ly, lz, out = {}) { const R = this.R, c = this.H.cg; lx -= c[0]; ly -= c[1]; lz -= c[2]; out.x = this.px + R[0] * lx + R[3] * ly + R[6] * lz; out.y = this.py + R[1] * lx + R[4] * ly + R[7] * lz; out.z = this.pz + R[2] * lx + R[5] * ly + R[8] * lz; return out; }
  velAt(x, y, z, out = {}) { const rx = x - this.px, ry = y - this.py, rz = z - this.pz; out.x = this.vx + this.wy * rz - this.wz * ry; out.y = this.vy + this.wz * rx - this.wx * rz; out.z = this.vz + this.wx * ry - this.wy * rx; return out; }
  impulse(x, y, z, jx, jy, jz) { const m = this.H.mass; this.shock = min(1, (this.shock || 0) + hypot(jx, jz) / m / this.H.heavy.per); const rx = x - this.px, ry = y - this.py, rz = z - this.pz; this.vx += jx / m; this.vy += jy / m; this.vz += jz / m; this.spinBy(ry * jz - rz * jy, rz * jx - rx * jz, rx * jy - ry * jx); }
  spinBy(tx, ty, tz) { const R = this.R, I = this.H.inertia; const a = (R[0] * tx + R[1] * ty + R[2] * tz) / I[0], b = (R[3] * tx + R[4] * ty + R[5] * tz) / I[1], c = (R[6] * tx + R[7] * ty + R[8] * tz) / I[2]; this.wx += R[0] * a + R[3] * b + R[6] * c; this.wy += R[1] * a + R[4] * b + R[7] * c; this.wz += R[2] * a + R[5] * b + R[8] * c; }

  step(dt, k) {
    this.events.length = 0; this.control(dt, k); const n = this.H.substeps; for (let i = 0; i < n; i++) this.move(dt / n); this.read();
    const vf = this.speed; this.latG = lag(this.latG, -this.wy * vf / G, .05, dt); this.lonG = lag(this.lonG, (vf - (this.vPrev ?? vf)) / dt / G, .05, dt); this.vPrev = vf;
  }
  // hands and feet: what the pad asks for becomes wheel angle, throttle, brake and gear
  control(dt, k) {
    const H = this.H, v = this.speed, av = abs(v), D = this.damage; let thr = clamp(k.throttle || 0, 0, 1), brk = clamp(k.brake || 0, 0, 1);
    if (this.rev) { if (thr > H.reverse.pedal && v > -H.reverse.leaveBelow) { this.rev = false; this.revT = 0; this.gear = 1; } else { const t = thr; thr = brk; brk = t > H.reverse.pedal ? min(1, H.reverse.stopFrom + H.reverse.stopPer * t) : t; /* rolling back and he wants to go forward: he stops her firmly first */ } }
    else if ((av < H.reverse.still || av < H.reverse.rocks && abs(this.wheels[2].omega) + abs(this.wheels[3].omega) < .02) && brk > H.reverse.brake && thr < H.reverse.pedal) { this.revT += dt; if (this.revT > H.reverse.delay) { this.rev = true; this.gear = -1; this.events.push({ type: 'gear', gear: -1 }); } } else this.revT = 0;
    if (!this.rev && !this.rocked && v < -H.reverse.catch && thr > .05) brk = max(brk, min(1, .4 + thr)); // rolling back with his foot on the gas: he stops her first
    if (k.stop > 0) { thr = 0; brk = max(brk, k.stop); } // the game itself wants her to stand (he is getting out, the picture goes dark): a brake that is never the gas, also in reverse
    if (this.dazed > 0) { this.dazed -= dt; thr = 0; brk = max(brk, H.wounds.dazedBrake); } // for a moment he only hangs on and stands on the brake
    // steering
    const S = H.steer, s = this.stick = clamp(k.steer || 0, -1, 1), want = sign(s) * min(S.maxDeg, this.lock(abs(s), av / MPH) * (1 + (S.handbrakeLock - 1) * this.hand)) * DEG;
    this.tail = av > S.catchAbove[0] ? atan2(this.vSide - this.wy * (H.axleRear + H.cg[2]), av) * smooth(S.catchAbove[0], S.catchAbove[1], av) : 0; /* how far the back axle runs off its own line: only that is a tail coming round. Her middle always moves across a little in a tight turn */ const over = abs(this.tail) - S.catchFrom * DEG; // help him catch the tail
    let target = want + (over > 0 && !(k.handbrake > .3) ? -sign(this.tail) * sign(v) * over * S.catchGain : 0); target = clamp(target, -S.maxDeg * DEG, S.maxDeg * DEG);
    if ((this.wallT = max(0, (this.wallT || 0) - dt)) > 0 && !this.rev && thr > .3) target = this.wallSide > 0 ? min(target, S.wall * DEG) : max(target, -S.wall * DEG); // pressed against a wall with the gas on: the bricks hold the wheels nearly straight, she grinds along instead of digging in
    const far = max(abs(target), abs(this.steerA)) / (DEG * min(S.maxDeg, this.lock(1, abs(this.speed) / MPH))), fast = smooth(S.straight[0], S.straight[1], abs(this.speed) / MPH), w = abs(target) < abs(this.steerA) ? S.returnRate * (1 - S.heavy[2] * smooth(S.heavy[0], S.heavy[1], far)) * (1 - fast) + S.straight[2] * fast /* at speed the wheel springs back as soon as he lets go */ : S.turnRate * (1 - S.heavy[2] * smooth(S.heavy[0], S.heavy[1], far)); /* the further she is turned the harder it goes: small corrections stay quick, big ones take their time */ this.steerV += ((target - this.steerA) * w * w - 2 * S.damping * w * this.steerV) * dt; this.steerA += this.steerV * dt;
    // in a bend nothing slows her but what her tyres lose, and the trigger alone says how fast she takes it (BRIEF-2: the help that lifted his foot and rubbed the front tyres is gone)
    // feet
    this.thrA = lag(this.thrA, thr, thr > this.thrA ? H.engine.throttleLag : H.engine.throttleOff, dt); this.brkA = lag(this.brkA, brk, H.brake.lag, dt); this.hand = clamp(k.handbrake || 0, 0, 1);
    this.lights.brake = brk > .04 && !(this.dazed > 0 && !((this.rev ? k.throttle : k.brake) > .04)); this.lights.reverse = this.rev && this.engineOn && (this.neutralT = brk > .04 || thr > .04 || av > .15 ? 0 : (this.neutralT || 0) + dt) < .8; /* standing with both feet off he has put her out of gear */
    this.talk = this.driver ? smooth(H.tyre.talk[0], H.tyre.talk[1], abs(this.latG)) * smooth(4, 8, av) : 0; // how near the tyres are to letting go in a bend: heard and felt before they do
    // engine and gears
    const E = H.engine; this.sinceShift += dt;
    if (!this.engineOn && this.driver && !(this.crankT > 0)) { this.stallT = (this.stallT || 0) - dt; if (this.stallT <= 0 && (thr > .1 || this.wantStart)) { this.startEngine(); this.stallT = .35; } }
    if (this.crankT > 0) { this.crankT -= dt; if (this.crankT <= 0) { this.crankT = 0; this.tries = (this.tries || 0) + 1; if (D.engine < E.startSick[0] || this.tries % (D.engine > E.startSick[1] ? 3 : 2) === 0) { this.wantStart = false; this.engineOn = true; this.rpm = E.idle * 1.5; this.events.push({ type: 'start' }); } else this.events.push({ type: 'crankFail' }); } }
    // a driver has his gear before the bend: while she turns none is changed; must it be after all, the clutch goes out and comes in softly, so that neither push nor turning jerks (row A13)
    { const B = E.bend; this.bendT = abs(this.latG) > B.from && av > 1 ? B.keep : max(0, this.bendT - dt); if (this.shiftT > 0) this.shiftT -= dt; else if (this.next && !this.rev) { this.clutch = max(0, this.clutch - dt / B.soft); if (!this.clutch) this.change(this.next, B.gap); } else { this.next = 0; this.clutch = min(1, this.clutch + dt / B.soft); this.pickGear(false); } }
    const g = this.rev ? E.reverseGear : E.gears[this.gear - 1], ratio = g * E.final, wr = abs(this.wheels[2].omega + this.wheels[3].omega) / 2 * ratio * 60 / (2 * PI), dir = this.rev ? -1 : 1;
    // pulling away: the revs flare, sink while the clutch comes home and climb again with the wheels; the drive line winds up like a spring, so she surges, eases and surges at every bite
    const bog = E.bite, geared = this.shiftT <= 0 && this.engineOn, launch = E.idle + (E.launch - E.idle) * this.thrA * (1 - (1 - bog.sink) * smooth(0, bog.homeMph * MPH, av)); { const on = geared && this.thrA > .06; if (on && !this.bites) this.biteT = this.clutch < 1 ? 9 : 0; this.bites = on; this.biteT = min(9, (this.biteT ?? 9) + dt); } const surge = 1 + bog.shunt * this.thrA * exp(-this.biteT / bog.shuntTime) * sin(2 * PI * bog.shuntRate * this.biteT);
    const to = !this.engineOn ? (this.crankT > 0 ? 220 + 60 * sin(this.crankT * 40) : 0) : geared ? max(wr, this.gear <= 1 ? launch : E.idle) : max(E.idle, wr * .8); this.rpm = lag(this.rpm, to, geared ? E.rpmLag[0] : E.rpmLag[1], dt);
    this.age = (this.age || 0) + dt; const Q = E.misfire, miss = D.engine > Q.from && sin(this.age * 9.1) + sin(this.age * 23.7) + sin(this.age * 3.3) > Q.seldom - Q.often * D.engine ? Q.left : 1, power = this.rev ? max(E.reverseLeast, 1 - E.damagePower * D.engine) : max(0, 1 - E.damagePower * D.engine) * miss; this.drive = 0; if (geared && this.thrA > .01) { const cut = clamp((E.limit - this.rpm) / E.limitSoft, 0, 1); const ill = this.rev ? max(8, table(E.sickMph, D.engine)) : table(E.sickMph, D.engine), vh = min(ill, this.rev ? E.reverseMph * this.thrA : table(E.holdMph, this.thrA)) * MPH, ease = clamp((vh - av) / (E.easeBand * vh + E.easeLeast), 0, 1); this.drive = dir * table(E.torque, this.rpm) * table(E.pedal, this.thrA) * table(bog.pull, av / MPH) * surge * ease * power * cut * ratio * E.efficiency / 2 * this.clutch; }
    this.throttle = this.engineOn ? this.thrA : 0; this.brake = this.brkA;
    // slowing by itself: engine drag and tired bearings, as a brake on the driven wheels
    const free = clamp(1 - this.thrA / E.dragUntil, 0, 1); this.turned = min(1, abs(this.steerA) / (DEG * min(S.maxDeg, this.lock(1, av / MPH)))); this.coast = H.mass * table(H.coast, av) * free * this.tyreR / 2; this.shares = S.dragFront * smooth(.2, .7, this.turned) * (1 - this.hand); /* the engine's drag: in a bend the front wheels carry this share of it. All of it at the back cost the tail its grip, and she swung round when he lifted his foot */
    this.hold = av < H.brake.holdBelow && this.thrA < .03 ? H.brake.hold * H.mass * this.tyreR / 4 : 0;
  }
  pickGear(now) {
    const E = this.H.engine; if (this.rev) return; const av = abs(this.speed), rpmOf = i => av / this.tyreR * E.gears[i - 1] * E.final * 60 / (2 * PI), t = this.thrA; let g = max(1, this.gear);
    const B = E.bend, bend = !now && this.bendT > 0, off = t < E.dragUntil, q = bend && off ? max(t, B.ready) : t; /* foot off the gas in a bend: the gear he will want on the way out */ let up = E.up[0] + (E.up[1] - E.up[0]) * q, down = E.down[0] + (E.down[1] - E.down[0]) * q; if (bend && !off) { up = min(B.most, up * B.later); down = B.least + (E.down[1] - B.least) * smooth(.6, .95, t); }
    if (now) { g = 1; while (g < E.gears.length && rpmOf(g) > up) g++; this.gear = g; return; }
    let n = g; if (g < E.gears.length && rpmOf(g) > up && this.sinceShift > E.shiftWait[0] && !this.loose) n = g + 1; else if (g > 1 && rpmOf(g) < down && this.sinceShift > E.shiftWait[1] && !(bend && g === 2 && av > B.first * MPH)) n = g - 1; /* first gear in a bend only spins the inside wheel */
    if (n !== g) { if (bend && !off) this.next = n; else this.change(n, E.shiftTime); }
  }
  change(n, T) { this.gear = n; this.next = 0; this.shiftT = T; this.sinceShift = 0; this.events.push({ type: 'gear', gear: n }); }
  height(x, z, fx, fz) { // the road as a round tyre feels it: kerbs come softly
    const R = this.tyreR, o = this.o; let best = -1e9; for (let i = -2; i <= 2; i++) { const u = i * .11, y = this.ground(x + fx * u, z + fz * u, o).h + sqrt(R * R - u * u) - R; if (y > best) best = y; } return best;
  }
  /** what the springs feel of a worn street: long waves, each side its own, and here and there a patch or a sunken drain. Metres. The wheel itself is drawn on the road */
  rough(w) {
    const R = this.H.road, k = smooth(R.wakes[0], R.wakes[1], abs(this.speed)) * (1 - R.bend[2] * smooth(R.bend[0], R.bend[1], abs(this.latG))); /* leaning on two wheels she keeps still: nothing may shake her in a bend (row A13) */ if (k <= 0) return 0; const x = w.hx, z = w.hz, P = R.patch, i = Math.floor(x / P.cell), j = Math.floor(z / P.cell), dx = x - (i + .5 + .28 * chance(i, j, 7)) * P.cell, dz = z - (j + .5 + .28 * chance(i, j, 8)) * P.cell, d = (dx * dx + dz * dz) / (P.wide * P.wide); let y = 0; for (const q of R.waves) y += q[1] * uneven(x / q[0], z / q[0], w.lx > 0 ? 1 : 2);
    if (d < 1) y += P.high * (chance(i, j, 9) - .35) * (1 - d) * (1 - d); return y * k;
  }
  move(dt) {
    const H = this.H, T = H.tyre, R = this.R, W = this.wheels, tr = this.tyreR, m = H.mass; this.frame();
    let Fx = 0, Fy = -m * G, Fz = 0, Tx = 0, Ty = 0, Tz = 0; const hl = hypot(R[6], R[8]) || 1, hx = R[6] / hl, hz = R[8] / hl;
    for (const w of W) { const ly = tr - H.cg[1], lz = w.lz - H.cg[2], lx = w.lx - H.cg[0]; w.hx = this.px + R[0] * lx + R[3] * ly + R[6] * lz; w.hy = this.py + R[1] * lx + R[4] * ly + R[7] * lz; w.hz = this.pz + R[2] * lx + R[5] * ly + R[8] * lz;
      w.g = this.height(w.hx, w.hz, hx, hz); const r = this.rough(w), c = w.g + tr - w.hy + r; w.cd = w.first ? 0 : clamp((c - w.c) / dt, -3, 3); w.kd = w.first ? 0 : w.cd - (r - w.r) / dt; /* what comes from kerbs alone */ w.first = false; w.c = c; w.r = r; }
    const side = H.steer.ackermann; this.pullK = min(1, table(H.steer.halfByMph, abs(this.speed) / MPH) / table(H.steer.halfByMph, H.wounds.pullFull)) * (1 - H.wounds.answer * this.turned); // bent steering never takes more than its share of the lock, and the further he turns the wheel the better she answers
    for (const w of W) {
      const i = w.front ? 0 : 1, sp = H.spring[i], other = W[w.i ^ 1], hang = clamp((w.c + H.travelDown + .03) / .05, 0, 1);
      let N = w.n0 + sp * w.c + H.antiRoll[i] * (w.c - other.c) + (w.cd > 0 ? H.damperBump[i] : H.damperRebound[i]) * w.cd; if (w.c > H.travelUp) N += H.bumpStop * (w.c - H.travelUp); const pace = clamp(abs(this.speed) / H.kerb.fullAt, H.kerb.least, H.kerb.most), knock = w.kd > H.kerb.from ? (w.kd - H.kerb.from) * H.kerb.stiff * pace : 0; N = clamp((N + knock) * hang, 0, m * G * H.mostLoad); w.load = N; w.air = N <= 0;
      if (w.kd > H.kerb.feltFrom) { if (w.kd > w.bump) w.bump = w.kd; } else if (w.bump) { this.events.push({ type: 'kerb', wheel: w.i, v: w.bump * pace }); w.bump = 0; }
      const o = this.ground(w.hx, w.hz, this.o); w.surf = o.s; let nx = o.nx, ny = o.ny, nz = o.nz; if (ny < H.steepest) { const f = sqrt(1 - H.steepest ** 2) / (hypot(nx, nz) || 1); nx *= f; nz *= f; ny = H.steepest; }
      // steer: the inside wheel turns more; damage pulls and toes
      let d = 0; if (w.front) { d = this.steerA + this.damage.pull * this.pullK; d *= 1 + side * d * (w.lx > 0 ? -1 : 1); d += w.toe * this.pullK; } w.steer = d;
      const sd = sin(d), cd = cos(d); let fx = -R[0] * sd + R[6] * cd, fy = -R[1] * sd + R[7] * cd, fz = -R[2] * sd + R[8] * cd; const k = fx * nx + fy * ny + fz * nz; fx -= nx * k; fy -= ny * k; fz -= nz * k; const fl = sqrt(fx * fx + fy * fy + fz * fz) || 1; fx /= fl; fy /= fl; fz /= fl;
      const lx = ny * fz - nz * fy, ly = nz * fx - nx * fz, lz = nx * fy - ny * fx; // left = up x front
      const rx = w.hx - this.px, ry = w.g - this.py, rz = w.hz - this.pz, vx = this.vx + this.wy * rz - this.wz * ry, vy = this.vy + this.wz * rx - this.wx * rz, vz = this.vz + this.wx * ry - this.wy * rx;
      const vl = vx * fx + vy * fy + vz * fz, vs = vx * lx + vy * ly + vz * lz, sx = vl - w.omega * tr, roll = abs(w.omega * tr);
      const grip = (T.grip[w.surf] ?? T.grip[0]) * (w.front ? 1 : 1 - (1 - T.handbrakeGrip) * this.hand), mu = grip * (1 - T.loadLoss * (N / w.n0 - 1)), cx = T.slipStiff * N / T.relaxLong, cy = T.cornerStiff[i] * N / T.relaxSide;
      w.dx = (w.dx + sx * dt) / (1 + roll * dt / T.relaxLong); w.dy = (w.dy + vs * dt) / (1 + roll * dt / T.relaxSide);
      let ff = 0, fs = 0; if (N > 1) { const ax = cx * w.dx / (mu * T.longGrip * N), ay = cy * w.dy / (mu * N), u = hypot(ax, ay), lim = roll < T.slowBelow ? T.slowPeak : T.peakAt; if (u > lim) { w.dx *= lim / u; w.dy *= lim / u; } const uu = min(u, lim), s = uu > 1e-6 ? sin(T.shape * atan(uu / T.shape)) / uu : 1; const cut = u > lim ? lim / u : 1; ff = -ax * cut * s * mu * T.longGrip * N; fs = -ay * cut * s * mu * N; w.use = u;
        const calm = clamp(1 - roll / T.stillBelow, 0, 1); if (calm > 0) { fs -= clamp(vs * T.stillDamp * calm, -mu * N * .5, mu * N * .5); if (abs(w.omega) < .01) ff -= clamp(sx * T.stillDamp * calm, -mu * N * .5, mu * N * .5); } } else { w.dx = w.dy = 0; w.use = 0; }
      if (this.slack > .01) fs *= 1 - this.slack * (w.front ? .95 : .8); /* collide.js works her off something: the tyres let her slide sideways */ w.fx = ff; w.fy = fs; w.slip = hypot(sx, vs); w.slide = clamp((w.use - 1.1) / 1.2, 0, 1) * w.slip;
      // wheel turning
      const drv = w.front ? 0 : this.drive * (1 - H.engine.openDiff * max(0, clamp(((other.use || 0) - 1.4) / 1.6, 0, 1) - clamp(((w.use || 0) - 1.4) / 1.6, 0, 1))); /* a plain differential: when the inside wheel spins, the outside one gets no more than that one can hold, and keeps its grip sideways */ let om = w.omega + (drv - ff * tr) * dt / H.wheelInertia; const bt = H.brake.decel * m * tr * (w.front ? H.brake.front : 1 - H.brake.front) / 2 * this.brkA ** H.brake.power + (w.front ? this.coast * this.shares : this.hand * H.brake.handbrake * m * tr / 2 + this.coast * (1 - this.shares)) + this.hold + T.rolling * N * tr + w.drag * N * tr;
      const db = bt * dt / H.wheelInertia; om = abs(om) <= db ? 0 : om - sign(om) * db; { const Z = H.spinHeld; if (!w.front && this.thrA > .1 && this.engineOn) { if (this.heldT > Z.after && this.thrA > Z.gas && this.damage.engine < Z.sick && this.shiftT <= 0) om += clamp((this.rev ? -1 : 1) * Z.speed * this.thrA / tr - om, -Z.up * dt, Z.up * dt); const most = (abs(vl) + Z.speed) / tr; om = clamp(om, -most, most); } } /* held fast with the foot down: the driven wheels spin on the damp road */ w.omega = om;
      // forces on the body; the height at which sideways and lengthways pull reaches it sets lean and dive
      const stop = knock ? knock * H.kerb.drag * min(1, w.cd / max(1, abs(vl))) * clamp(vl, -1, 1) : 0, X = nx * N + fx * (ff - stop) + lx * fs, Y = ny * N + fy * ff + ly * fs, Z = nz * N + fz * (ff - stop) + lz * fs; Fx += X; Fy += Y; Fz += Z;
      Tx += ry * Z - rz * Y; Ty += rz * X - rx * Z; Tz += rx * Y - ry * X;
      const rc = H.rollHelp, pc = H.pitchHelp; if (rc) { Tx += rc * lz * fs * 1; Tz -= rc * lx * fs * 1; } if (pc) { Tx += pc * fz * ff; Tz -= pc * fx * ff; } // lift the point of attack by rc, pc metres
    }
    const sp = sqrt(this.vx ** 2 + this.vy ** 2 + this.vz ** 2); Fx -= H.drag * sp * this.vx; Fy -= H.drag * sp * this.vy; Fz -= H.drag * sp * this.vz;
    // a hand on the shoulder: calms a spin unless he asks for one
    const vf = this.vx * R[6] + this.vy * R[7] + this.vz * R[8], vside = this.vx * R[0] + this.vy * R[1] + this.vz * R[2]; if (abs(vf) > H.assist.above[0] && !this.noHelp) { const b = atan2(vside - this.wy * (H.axleRear + H.cg[2]), abs(vf)) * smooth(H.assist.above[0], H.assist.above[1], abs(vf)), ex = abs(b) - H.assist.from * DEG, h = this.hand > .3 ? H.assist.withHandbrake : 1; if (ex > 0) Ty += sign(b) * sign(vf) * ex * H.assist.straighten * h; Ty -= this.wy * H.assist.yawDamp * h; const fast = abs(this.wy) / DEG - H.assist.most * H.steer.tight; if (fast > 0 && !(this.shock > .02)) Ty -= sign(this.wy) * fast * DEG * H.assist.holds * (1 - this.hand); /* never whips round (row A6), whatever foot and ground do; a blow and the handbrake may */ }
    this.vx += Fx / m * dt; this.vy += Fy / m * dt; this.vz += Fz / m * dt; this.spinBy(Tx * dt, Ty * dt, Tz * dt);
    if (this.shock > 0) { const K = H.heavy, k = exp(-dt * K.calm * this.shock); this.wx *= k; this.wz *= k; if (this.vy > 0) this.vy *= exp(-dt * K.lift * this.shock); this.shock = this.shock < .01 ? 0 : this.shock * exp(-dt / K.time); } // folding metal eats the blow: a ton of car rocks, it does not hop
    this.px += this.vx * dt; this.py += this.vy * dt; this.pz += this.vz * dt; const q = this.q, [x, y, z, w] = q, a = this.wx * dt / 2, b = this.wy * dt / 2, c = this.wz * dt / 2;
    q[0] = x + a * w + b * z - c * y; q[1] = y + b * w + c * x - a * z; q[2] = z + c * w + a * y - b * x; q[3] = w - a * x - b * y - c * z; const l = 1 / hypot(q[0], q[1], q[2], q[3]); for (let i = 0; i < 4; i++) q[i] *= l;
    for (const w of W) { w.spin += w.omega * dt; w.y = tr + clamp(w.c - w.r, -H.travelDown, H.travelUp + .03); }
  }
  read() { // what others may look at
    this.frame(); const R = this.R, p = this.toWorld(0, 0, 0, this.org ??= {}); this.x = p.x; this.y = p.y; this.z = p.z; this.speed = this.vx * R[6] + this.vy * R[7] + this.vz * R[8]; this.vSide = this.vx * R[0] + this.vy * R[1] + this.vz * R[2]; this.yaw = atan2(R[6], R[8]); this.pitch = -asin(clamp(R[7], -1, 1)); this.roll = asin(clamp(R[1], -1, 1)); this.yawRate = this.wy;
    { const S = this.H.steer, v = abs(this.speed) / MPH, f = abs(this.steerA) / (DEG * min(S.maxDeg, this.lock(1, v))); /* share of what the full stick gives at this speed */ this.steerWheel = sign(this.steerA) * min(1, (1 + S.wheelCurve) * f / (1 + S.wheelCurve * f) * table(S.wheelByMph, v)) * S.wheelDeg * DEG + clamp(((this.wheels[0].r || 0) - (this.wheels[1].r || 0)) * S.kick, -S.kickMost, S.kickMost) * DEG; /* and it trembles with the road: worn joints */ }
  }
}
