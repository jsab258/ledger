// A second (third) real car beside the player's: the same car.js, the same handling.json, the same walls, dents and damage.
// collide.js knows one player's car; here every police car gets the same treatment from its own side (Bumps), and stands in the shared list
// `Collide.parked` as a car that moves by itself (PoliceCar), so that the player's car, traffic, walkers and the camera meet it without any change to them.
import { Car } from '../car.js';
import { Collide, Shell } from '../collide.js';
import { keep, give, keepCar, giveCar, keepBumps, giveBumps } from './keep.js';
const { abs, min, max, floor, sqrt } = Math;

/**
 * The ground under the pandas. car.js asks for it twenty-four times a step, and most of what a panda costs is that. Where the ground is even (nothing but road or pavement in a square of 25 cm) it is remembered at the corners of the square
 * and read from there, right to a millimetre and a half; at kerbs, drains and everything uneven the true ground is asked as before. The same place always gives the same answer, whoever asked before. Frank's own car is not touched by this.
 */
export function remembered(ground) {
  const S = .25, N = 128, tiles = new Array(4096), o = { h: 0, nx: 0, ny: 1, nz: 0, s: 0 }; let last = null, lk = -1; const get = (i, j) => { const a = i >> 7, b = j >> 7, k = (a + 32) * 64 + b + 32; if (k === lk) return last; let t = tiles[k]; if (!t) (tiles[k] = t = { a: a * N, b: b * N, h: new Float64Array(N * N).fill(NaN), s: new Uint8Array(N * N), is: new Uint8Array(N * N) }); lk = k; return last = t; };
  const node = (i, j) => { const t = get(i, j), k = (j - t.b) * N + i - t.a; let h = t.h[k]; if (h !== h) { ground(i * S, j * S, o); h = t.h[k] = o.h; t.s[k] = o.s; } return h; }, surf = (i, j) => { const t = get(i, j); return t.s[(j - t.b) * N + i - t.a]; };
  return (x, z, out) => {
    if (!(x > -1000 && x < 1000 && z > -1000 && z < 1000)) return ground(x, z, out); const u = x / S, v = z / S, i = floor(u), j = floor(v); let t = get(i, j); const k = (j - t.b) * N + i - t.a, is = t.is[k]; if (is === 2) return ground(x, z, out); const a = node(i, j), b = node(i + 1, j), c = node(i, j + 1), d = node(i + 1, j + 1);
    if (!is) { const s = surf(i, j), q = (a + b + c + d) / 4; let ok = surf(i + 1, j) === s && surf(i, j + 1) === s && surf(i + 1, j + 1) === s; if (ok) for (const [f, g] of [[.5, .5], [.25, .5], [.75, .5], [.5, .25], [.5, .75]]) { ground((i + f) * S, (j + g) * S, o); if (o.s !== s || abs(o.h - (a * (1 - f) * (1 - g) + b * f * (1 - g) + c * (1 - f) * g + d * f * g)) > .0015) { ok = false; break; } } void q; t = get(i, j); t.is[k] = ok ? 1 : 2; if (!ok) return ground(x, z, out); }
    const f = u - i, g = v - j, h0 = a + (b - a) * f, h1 = c + (d - c) * f, nx = -((b - a) * (1 - g) + (d - c) * g) / S, nz = -(h1 - h0) / S, l = 1 / sqrt(nx * nx + 1 + nz * nz); out.h = h0 + (h1 - h0) * g; out.nx = nx * l; out.ny = l; out.nz = nz * l; out.s = surf(i, j); return out;
  };
}

/** walls, parked cars, traffic and people on the ground, as ONE police car meets them. It moves nothing but that car; what it pushes is moved by the town's own Collide */
class Bumps extends Collide {
  constructor(world, handling, me) { super({ STATICS: [], OVER: world.over }, handling); this.world = world; this.me = me; this.layout = world.layout; this.solids = world.solids; this.grid = world.grid; this.movers = []; }
  near(x, z, r, car) { return this.world.near(x, z, r, car); }
  get parked() { return this.world ? this.world.parked : []; } set parked(v) {}
  get gates() { return this.world ? this.world.gates : []; } set gates(v) {}
  get soft() { return this.world ? this.world.soft : []; } set soft(v) {}
  get loose() { return []; } set loose(v) {}
  step(dt) {
    this.time += dt; const car = this.car, S = car.shell, L = this.list ??= []; S.place(car.x, car.z, car.yaw); car.touching = null;
    const say = (kind, thing, mat) => h => this.report(kind, thing, mat, h), around = [...this.near(car.x, car.z, S.r + .6, true)];
    const gen = (A, b) => { L.length = 0; if (b.shell) this.onCar(A.shell, b.shell, L); else if (b.kind === 'box') this.onBox(A.shell, b, L); else this.onPost(A.shell, b, L); return L.length; };
    for (const s of around) if (gen(this.body, s)) { if (this.K.gives[s.name] && this.knock(s, L)) continue; this.solve(L, this.body, null, dt, say(s.kind === 'box' ? 'wall' : 'post', s, s.mat)); if (s.kind === 'post') this.snag(s, L); }
    // cars: the player's own is met from his side (the town's Collide), two police cars from the side of the one with the lower number
    const busy = this.busy ??= []; busy.length = 0; for (const p of this.parked) if (p !== this.me && !p.gone && !(p.police && p.n < this.me.n) && abs(p.x - car.x) < 7 && abs(p.z - car.z) < 7) busy.push(p);
    const F = this.K.free; for (const p of busy) { const on = gen(this.body, p) > 0; if (!on) continue; this.solve(L, this.body, this.asBody(p), dt, say('car', p, 'car')); if (!p.police && car.engineOn && car.thrA > F.gas && abs(car.speed) < F.shoveBelow) p.pushed = min(1, (p.pushed || 0) + dt * 2); }
    for (let r = 0; r < 6; r++) { let deep = 0; for (const p of busy) if (gen(this.body, p)) deep = max(deep, this.part(L, this.body, this.asBody(p))); for (const s of around) if (gen(this.body, s)) deep = max(deep, this.part(L, this.body, null)); if (deep < .004) break; }
    if (this.soft.length) this.yieldTo(dt); this.jam(around, gen); this.workFree(dt); if (this.backT > .5) this.furrow(around, gen);
  }
}
const REST = ['car', 'shell', 'bumps', 'dim', 'world', 'body', 'home'];

/** One police car: the physics of the player's car, and what the rest of the game reads of somebody else's car (traffic.js Mover: x, z, yaw, shell, state, horn, brake ...) */
export class PoliceCar {
  constructor({ n = 0, handling, ground, world, model = 2, tint = 0, name = 'panda' }) {
    this.n = n; this.id = 'police' + n; this.police = true; this.mover = true; this.model = model; this.tint = tint; this.name = name; this.who = 'man';
    this.car = new Car(handling, ground); this.shell = new Shell(handling.car.dims); this.dim = { ...handling.car.dims, mass: handling.car.mass }; this.m = handling.car.mass; this.I = handling.car.inertia[1];
    this.bumps = new Bumps(world, handling, this); this.bumps.adopt(this.car, this.shell); this.world = world;
    // fields other people's code reads of a car that drives by itself
    this.no = 100 + n; this.gone = true; this.horn = 0; this.ind = 0; this.hazard = false; this.pitchOf = 1; this.sway = this.nod = this.bow = this.tip = this.look = this.hand = 0; this.home = { x: 0, z: 0, yaw: 0 }; this.struckBy = 0; this.pushed = 0; this.why = null; this.away = false; this.room = false; this.lamps = true;
    this.blue = false; this.siren = false; this.flash = false; this.car.engineOn = true; this.car.driver = true;
  }
  get x() { return this.car.x; } set x(v) { const d = v - this.car.x; this.car.x += d; this.car.px += d; }
  get z() { return this.car.z; } set z(v) { const d = v - this.car.z; this.car.z += d; this.car.pz += d; }
  get y() { return this.car.y; } get py() { return this.car.y; }
  get yaw() { return this.car.yaw; } set yaw(v) {}
  get vx() { return this.car.vx; } set vx(v) { this.car.vx = v; }
  get vz() { return this.car.vz; } set vz(v) { this.car.vz = v; }
  get w() { return this.car.wy; } set w(v) { this.car.wy = v; }
  get v() { return this.car.speed; } set v(v) {}
  get steer() { return -this.car.steerA; } get spin() { return this.car.wheels[2].spin; } get brake() { return this.car.lights.brake; }
  get a() { return (this.car.lonG || 0) * 9.81; } get age() { return this.bumps.time; }
  get tiltP() { return this.car.pitch; } get tiltR() { return this.car.roll; }
  get wheelY() { return this.car.wheels.map(w => w.hy === undefined ? this.car.y : w.g); }
  /** the town's Collide leaves it alone unless the player's car touches it: its own step has already been done */
  get asleep() { return true; } set asleep(v) {} get still() { return Math.abs(this.car.speed) < .3 ? 9 : 0; } set still(v) {}
  get state() { return this.gone ? 'gone' : 'drive'; }
  /** the town asks how badly it is bent */
  dented() { return Math.max(...this.shell.depth.map(a => Math.max(...a))); }
  step() {} reset() { this.leave(); } settle() {} think() {} sit() {} springs() {}
  impulse(x, z, jx, jz) { const c = this.car; c.impulse(x, c.y + this.bumps.K.hitHeight, z, jx, 0, jz); this.gotX = x; this.gotZ = z; }
  /** off the road, or on it */
  leave() { this.gone = true; this.blue = this.siren = this.flash = false; this.horn = 0; this.car.place(900, 900 + 9 * this.no, 0); this.shell.place(900, 900 + 9 * this.no, 0); }
  enter(x, z, yaw, speed = 0, whole = true) { if (whole) this.car.mend(); this.gone = false; this.car.place(x, z, yaw); this.car.engineOn = true; this.car.driver = true; if (speed) this.car.setSpeed(speed); this.shell.place(this.car.x, this.car.z, this.car.yaw); this.home = { x, z, yaw }; this.fresh = true; }
  /** one step of 1/120 s with hands and feet as a pad gives them: { steer (+ = right), throttle, brake, handbrake } */
  drive(dt, pad) { if (this.gone) return; this.car.step(dt, pad); this.bumps.step(dt); this.horn = Math.max(0, this.horn - dt); }
  save() { return { p: keep(this, REST), home: { ...this.home }, car: keepCar(this.car, this.body), b: keepBumps(this.bumps) }; }
  load(o) { give(this, o.p, REST); this.home = { ...o.home }; this.world.asBody(this); giveCar(this.car, o.car, this.body); giveBumps(this.bumps, o.b); }
}
