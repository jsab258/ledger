// Assault rifle: procedural view model, recoil/ADS/reload animation, hitscan firing.
import { MeshBuilder } from './geometry.js';
import { m4, v3, clamp, lerp, makeRng } from './math.js';

const rng = makeRng(9001);
const rand = (a, b) => a + rng() * (b - a);

// Ray vs list of AABBs. Returns {t, point, normal} for the nearest hit or null.
export function raycastAABBs(origin, dir, maxDist, colliders) {
  let best = null;
  for (const c of colliders) {
    let tmin = -Infinity, tmax = Infinity, axis = -1, nsign = 1;
    let ok = true;
    for (let i = 0; i < 3; i++) {
      const o = origin[i], d = dir[i];
      if (Math.abs(d) < 1e-9) {
        if (o < c.min[i] || o > c.max[i]) { ok = false; break; }
        continue;
      }
      let t1 = (c.min[i] - o) / d, t2 = (c.max[i] - o) / d, sg = -1;
      if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; sg = 1; }
      if (t1 > tmin) { tmin = t1; axis = i; nsign = sg; }
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) { ok = false; break; }
    }
    if (!ok || axis < 0) continue;
    let t = tmin;
    if (t < 0) { t = tmax; nsign = -nsign; }
    if (t < 0 || t > maxDist) continue;
    if (!best || t < best.t) {
      const normal = [0, 0, 0];
      normal[axis] = nsign;
      best = { t, point: [origin[0] + dir[0] * t, origin[1] + dir[1] * t, origin[2] + dir[2] * t], normal };
    }
  }
  return best;
}

// Camera world matrix from camera basis (view space -> world).
export function cameraWorldMatrix(camera) {
  const f = v3.norm(camera.forward);
  let r = v3.cross(f, [0, 1, 0]);
  if (v3.len(r) < 1e-4) r = [1, 0, 0];
  r = v3.norm(r);
  const u = v3.cross(r, f);
  const m = new Float32Array(16);
  m[0] = r[0]; m[1] = r[1]; m[2] = r[2]; m[3] = 0;
  m[4] = u[0]; m[5] = u[1]; m[6] = u[2]; m[7] = 0;
  m[8] = -f[0]; m[9] = -f[1]; m[10] = -f[2]; m[11] = 0;
  m[12] = camera.pos[0]; m[13] = camera.pos[1]; m[14] = camera.pos[2]; m[15] = 1;
  return m;
}

function cylZ(b, x, y, zRear, len, r0, r1, segs = 12, uvScale = 4) {
  const t = new MeshBuilder();
  t.cylinder(0, 0, 0, len, r0, r1, segs, { uvScale, capTop: true, capBottom: false });
  t.transform(m4.multiply(m4.translate(x, y, zRear), m4.rotX(-Math.PI / 2)));
  b.append(t);
}

function part(mat, fn) {
  const b = new MeshBuilder();
  fn(b);
  return { mat, builder: b };
}

// Builds the rifle parts in gun space: +x right, +y up, -z towards the muzzle.
function buildRifleParts() {
  const M = 'gun_metal', P = 'gun_polymer', A = 'gun_accent', G = 'sight_glow', D = 'grunge_dark';
  const parts = [];
  const box = (mat, min, max, uvScale = 6.0, rotX = 0, pivot = null) => {
    const b = new MeshBuilder();
    b.box(min, max, { uvScale, uvSeed: Math.round((min[0] + min[2]) * 53) });
    if (rotX) {
      const px = pivot ?? [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
      b.transform(m4.multiply(m4.translate(px[0], px[1], px[2]), m4.multiply(m4.rotX(rotX), m4.translate(-px[0], -px[1], -px[2]))));
    }
    parts.push({ mat, builder: b });
  };
  const cyl = (mat, x, y, zRear, len, r0, r1, segs = 12, uvScale = 6.0) => {
    const b = new MeshBuilder();
    cylZ(b, x, y, zRear, len, r0, r1, segs, uvScale);
    parts.push({ mat, builder: b });
  };
  // tube that starts at (x, y, zRear) and runs backwards (+z) tilted down by tiltX and sideways by yawY
  const tube = (mat, x, y, zRear, len, r, tiltX, yawY) => {
    const b = new MeshBuilder();
    b.cylinder(0, 0, 0, len, r, r * 0.84, 10, { uvScale: 3.2, capTop: true, capBottom: false });
    const m = m4.multiply(m4.translate(x, y, zRear), m4.multiply(m4.rotX(tiltX), m4.multiply(m4.rotY(yawY), m4.rotX(Math.PI / 2))));
    b.transform(m);
    parts.push({ mat, builder: b });
  };

  // ---- receivers
  box(M, [-0.026, 0.014, -0.22], [0.026, 0.072, 0.185], 5.0);          // upper receiver
  box(P, [-0.023, -0.03, -0.10], [0.023, 0.016, 0.175], 6.0);           // lower receiver
  box(M, [-0.029, -0.052, -0.145], [0.029, 0.016, -0.088], 5.0);        // flared magazine well
  box(D, [0.026, 0.038, -0.09], [0.0285, 0.058, -0.02], 8.0);           // ejection port
  box(A, [0.026, 0.044, -0.03], [0.034, 0.052, 0.012], 8.0);            // bolt carrier
  box(M, [-0.040, 0.050, 0.02], [-0.026, 0.058, 0.085], 6.0);           // charging handle (left)
  box(M, [-0.027, -0.012, 0.0], [-0.0255, 0.0, 0.012], 8.0);            // takedown pins
  box(M, [-0.027, 0.024, 0.06], [-0.0255, 0.036, 0.072], 8.0);
  box(D, [-0.024, 0.02, -0.07], [-0.0225, 0.06, 0.02], 8.0);            // left side inset plate
  // ---- handguard: octagonal tube with rings and slots
  cyl(P, 0, 0.044, -0.62, 0.41, 0.036, 0.036, 8, 8.0);
  for (const z of [-0.585, -0.50, -0.415, -0.33, -0.245]) cyl(M, 0, 0.044, z, 0.012, 0.0385, 0.0385, 8, 6.0);
  for (const z of [-0.55, -0.465, -0.38, -0.295]) {
    box(D, [-0.039, 0.036, z], [-0.033, 0.052, z + 0.045], 8.0);
    box(D, [0.033, 0.036, z], [0.039, 0.052, z + 0.045], 8.0);
  }
  // ---- top rail (slim base + fine teeth)
  box(M, [-0.010, 0.070, -0.60], [0.010, 0.079, 0.19], 6.0);
  for (let z = -0.59; z < 0.175; z += 0.022) box(M, [-0.0115, 0.079, z], [0.0115, 0.0835, z + 0.013], 8.0);
  // ---- barrel, gas block, muzzle brake
  cyl(M, 0, 0.044, -0.73, 0.12, 0.0115, 0.0115, 12, 6.0);
  box(M, [-0.012, 0.03, -0.655], [0.012, 0.066, -0.615], 6.0);
  cyl(M, 0, 0.044, -0.815, 0.09, 0.019, 0.019, 12, 6.0);
  for (const z of [-0.80, -0.765, -0.735]) cyl(D, 0, 0.044, z, 0.012, 0.0205, 0.0205, 12, 6.0);
  cyl(M, 0, 0.044, -0.832, 0.018, 0.0155, 0.0155, 12, 6.0);
  // ---- stock: buffer tube + polymer body + rubber butt pad
  cyl(M, 0, 0.052, 0.43, 0.25, 0.0155, 0.0155, 10, 6.0);
  box(P, [-0.021, 0.0, 0.30], [0.021, 0.066, 0.425], 6.0);
  box(P, [-0.019, 0.066, 0.315], [0.019, 0.079, 0.405], 6.0);
  box(D, [-0.024, -0.025, 0.425], [0.024, 0.078, 0.45], 8.0);
  box(M, [-0.012, -0.02, 0.20], [0.012, 0.002, 0.31], 6.0);            // stock strut
  // ---- pistol grip, trigger, guard
  box(P, [-0.017, -0.15, 0.085], [0.017, -0.02, 0.14], 6.0, -0.3, [0, -0.02, 0.11]);
  box(M, [-0.007, -0.062, 0.02], [0.007, -0.055, 0.10], 6.0);
  box(M, [-0.004, -0.05, 0.045], [0.004, -0.015, 0.055], 6.0);
  box(P, [-0.014, -0.012, -0.44], [0.014, 0.03, -0.39], 6.0);           // angled foregrip
  // ---- holographic sight
  box(M, [-0.022, 0.079, -0.10], [0.022, 0.094, 0.015], 6.0);
  box(M, [-0.022, 0.094, -0.095], [-0.016, 0.156, -0.078], 6.0);
  box(M, [0.016, 0.094, -0.095], [0.022, 0.156, -0.078], 6.0);
  box(M, [-0.022, 0.148, -0.095], [0.022, 0.158, -0.078], 6.0);
  box(M, [-0.026, 0.082, -0.075], [-0.022, 0.09, -0.03], 8.0);          // side button pod
  box(G, [-0.0025, 0.121, -0.088], [0.0025, 0.127, -0.084], 1.0);       // reticle dot
  // folded iron sights
  box(M, [-0.012, 0.083, 0.14], [0.012, 0.095, 0.17], 6.0);
  box(M, [-0.005, 0.079, -0.585], [0.005, 0.095, -0.565], 6.0);
  // ---- weapon torch on the left of the handguard + glowing lens
  cyl(M, -0.048, 0.044, -0.40, 0.11, 0.0135, 0.0155, 10, 6.0);
  cyl('lamp_cool', -0.048, 0.044, -0.508, 0.006, 0.0115, 0.0115, 10, 1.0);
  box(M, [-0.048, 0.032, -0.462], [-0.034, 0.058, -0.442], 6.0);
  // ammo indicator strips
  box(G, [-0.0245, 0.03, 0.10], [-0.0238, 0.038, 0.13], 1.0);
  box(G, [0.0238, 0.03, 0.10], [0.0245, 0.038, 0.13], 1.0);

  // ---- curved magazine (separate so reload can animate it)
  {
    const mag = new MeshBuilder();
    mag.box([-0.015, -0.14, -0.05], [0.015, 0.01, 0.025], { uvScale: 7.0 });
    mag.transform(m4.multiply(m4.translate(0, 0.01, -0.01), m4.multiply(m4.rotX(0.14), m4.translate(0, -0.01, 0.01))));
    const lower = new MeshBuilder();
    lower.box([-0.015, -0.24, -0.075], [0.015, -0.125, 0.0], { uvScale: 7.0 });
    lower.transform(m4.multiply(m4.translate(0, -0.125, -0.02), m4.multiply(m4.rotX(0.34), m4.translate(0, 0.125, 0.02))));
    mag.append(lower);
    parts.push({ mat: P, builder: mag, mag: true });
    const plate = new MeshBuilder();
    plate.box([-0.017, -0.26, -0.085], [0.017, -0.235, 0.0], { uvScale: 7.0 });
    plate.transform(m4.multiply(m4.translate(0, -0.125, -0.02), m4.multiply(m4.rotX(0.34), m4.translate(0, 0.125, 0.02))));
    parts.push({ mat: M, builder: plate, mag: true });
  }

  // ---- gloved hands: small wrap-around shapes, forearms angled out of frame
  box('glove', [-0.026, -0.105, 0.075], [0.026, -0.035, 0.158], 8.0);          // right hand on grip
  box('glove', [0.0, -0.10, 0.052], [0.024, -0.045, 0.085], 8.0);              // curled fingers
  box('glove', [-0.011, -0.07, 0.03], [0.013, -0.047, 0.085], 8.0);            // trigger finger
  tube('glove', 0.01, -0.09, 0.15, 0.19, 0.032, 1.15, 0.4);                   // right forearm
  box('glove', [-0.032, -0.064, -0.50], [0.032, -0.004, -0.40], 8.0);          // left palm under handguard
  box('glove', [-0.041, -0.04, -0.49], [-0.025, 0.026, -0.41], 8.0);           // left fingers up the left side
  box('glove', [0.026, -0.045, -0.48], [0.040, 0.01, -0.42], 8.0);             // left thumb on the right
  tube('glove', -0.006, -0.05, -0.40, 0.17, 0.032, 1.25, -0.42);               // left forearm
  // scale the whole rifle to a realistic carbine length (~0.95 m)
  const S = 0.82;
  for (const p of parts) p.builder.transform(m4.scale(S, S, S));
  return parts;
}

const HIP_POS = [0.175, -0.175, -0.40];
const ADS_POS = [0.0, -0.104, -0.165];
const MUZZLE_LOCAL = [0, 0.036, -0.68];

export class Weapon {
  constructor(player, effects) {
    this.player = player;
    this.effects = effects;
    this.parts = buildRifleParts();
    this.magazine = 30;
    this.ammo = 30;
    this.reserve = 150;
    this.fireRate = 10.5; // rounds per second
    this.fireTimer = 0;
    this.reloadTime = 1.9;
    this.reloadT = 0; // 0 = not reloading, else counts down
    this.adsBlend = 0;
    this.adsTarget = 0;
    this.kick = { z: 0, vz: 0, rx: 0, vrx: 0, ry: 0, vry: 0 };
    this.sway = { x: 0, y: 0, rx: 0, ry: 0 };
    this.prevYaw = 0; this.prevPitch = 0;
    this.spread = 0.016;
    this.heat = 0;
    this.hitMarker = 0;
    this.shotsFired = 0;
    this.hits = 0;
    this.reloading = false;
    this.time = 0;
    this.lastShotEmpty = 0;
    this.recoilRecover = { pitch: 0, yaw: 0 };
    // callbacks (wired by main/audio)
    this.onShot = null;
    this.onReloadStart = null;
    this.onReloadEnd = null;
    this.onEmpty = null;
    this.onHit = null;
  }

  reset() {
    this.ammo = this.magazine;
    this.reserve = 150;
    this.fireTimer = 0;
    this.reloadT = 0;
    this.reloading = false;
    this.adsBlend = 0; this.adsTarget = 0;
    this.kick = { z: 0, vz: 0, rx: 0, vrx: 0, ry: 0, vry: 0 };
    this.sway = { x: 0, y: 0, rx: 0, ry: 0 };
    this.prevYaw = this.player.yaw; this.prevPitch = this.player.pitch;
    this.heat = 0; this.hitMarker = 0; this.shotsFired = 0; this.hits = 0;
  }

  get muzzleWorld() {
    const cam = this.player.camera;
    const cw = cameraWorldMatrix(cam);
    const gm = this.gunMatrix(cam);
    return m4.transformPoint(m4.multiply(cw, gm), MUZZLE_LOCAL);
  }

  gunMatrix(camera) {
    // local gun transform in view space: translate * rotY * rotX * rotZ
    const p = this.player;
    const t = this.time;
    const ads = this.adsBlend;
    const pos = [
      lerp(HIP_POS[0], ADS_POS[0], ads),
      lerp(HIP_POS[1], ADS_POS[1], ads),
      lerp(HIP_POS[2], ADS_POS[2], ads),
    ];
    // idle breathing + movement bob
    const bob = p.bobAmount;
    const ph = p.bobPhase;
    const swayScale = lerp(1, 0.25, ads);
    pos[0] += (Math.sin(ph) * 0.012 * bob + Math.sin(t * 1.3) * 0.0015 + this.sway.x) * swayScale;
    pos[1] += (-Math.abs(Math.cos(ph)) * 0.010 * bob + Math.sin(t * 2.1) * 0.0012 + this.sway.y) * swayScale;
    // recoil: kick back and up
    pos[2] += this.kick.z * 0.9;
    let rx = -this.kick.rx + this.sway.rx + Math.sin(t * 1.1) * 0.004;
    let ry = this.sway.ry + this.kick.ry;
    let rz = lerp(0.06, 0.0, ads) + Math.sin(ph) * 0.025 * bob;
    // reload animation
    if (this.reloading && this.reloadT > 0) {
      const r = 1 - this.reloadT / this.reloadTime; // 0 -> 1
      const dip = Math.sin(Math.min(1, r * 1.15) * Math.PI);
      pos[1] -= dip * 0.13;
      pos[0] += dip * 0.02;
      rx -= dip * 0.42;
      rz += dip * 0.55;
      ry += dip * 0.12;
    }
    const m = m4.identity();
    const tr = m4.translate(pos[0], pos[1], pos[2]);
    const rotY = m4.rotY(ry);
    const rotX = m4.rotX(rx);
    const rotZ = m4.rotZ(rz);
    return m4.multiply(tr, m4.multiply(rotY, m4.multiply(rotX, rotZ)));
  }

  startReload() {
    if (this.reloading || this.ammo >= this.magazine || this.reserve <= 0) return;
    this.reloading = true;
    this.reloadT = this.reloadTime;
    if (this.onReloadStart) this.onReloadStart();
  }

  finishReload() {
    const need = this.magazine - this.ammo;
    const take = Math.min(need, this.reserve);
    this.ammo += take;
    this.reserve -= take;
    this.reloading = false;
    this.reloadT = 0;
    if (this.onReloadEnd) this.onReloadEnd();
  }

  update(dt, input, camera, enemies) {
    this.time += dt;
    this.fireTimer -= dt;
    this.hitMarker = Math.max(0, this.hitMarker - dt);

    // look sway: lag behind mouse movement
    const dyaw = this.player.yaw - this.prevYaw;
    const dpitch = this.player.pitch - this.prevPitch;
    this.prevYaw = this.player.yaw; this.prevPitch = this.player.pitch;
    const clampD = (v, m) => clamp(v, -m, m);
    this.sway.x = lerp(this.sway.x, clampD(dyaw * 0.9, 0.03), Math.min(1, dt * 14));
    this.sway.y = lerp(this.sway.y, clampD(-dpitch * 0.7, 0.02), Math.min(1, dt * 14));
    this.sway.ry = lerp(this.sway.ry, clampD(dyaw * 0.6, 0.05), Math.min(1, dt * 14));
    this.sway.rx = lerp(this.sway.rx, clampD(-dpitch * 0.6, 0.05), Math.min(1, dt * 14));

    // recoil spring back
    const k = this.kick;
    const spring = 220, damp = 22;
    k.vz += (-k.z * spring - k.vz * damp) * dt; k.z += k.vz * dt;
    k.vrx += (-k.rx * spring - k.vrx * damp) * dt; k.rx += k.vrx * dt;
    k.vry += (-k.ry * spring - k.vry * damp) * dt; k.ry += k.vry * dt;

    // ADS blend
    this.adsTarget = input.ads && !this.reloading ? 1 : 0;
    this.adsBlend = lerp(this.adsBlend, this.adsTarget, Math.min(1, dt * 12));

    // reload timer
    if (this.reloading) {
      this.reloadT -= dt;
      if (this.reloadT <= 0) this.finishReload();
    }
    if (input.reload) this.startReload();

    // firing
    const wantFire = input.fire && !this.reloading;
    if (wantFire && this.fireTimer <= 0) {
      if (this.ammo > 0) {
        this.fire(camera, enemies);
      } else {
        if (this.time - this.lastShotEmpty > 0.25) {
          this.lastShotEmpty = this.time;
          if (this.onEmpty) this.onEmpty();
          this.startReload();
        }
      }
    }
    // heat decays spread
    this.heat = Math.max(0, this.heat - dt * 1.6);
  }

  fire(camera, enemies) {
    this.ammo--;
    this.shotsFired++;
    this.fireTimer = 1 / this.fireRate;
    const ads = this.adsBlend;
    const moveFactor = clamp(this.player.bobAmount, 0, 1.3);
    const baseSpread = lerp(0.014, 0.0025, ads) + moveFactor * 0.012 + this.heat * 0.011 + (this.player.onGround ? 0 : 0.02);
    const spread = baseSpread;
    this.heat = Math.min(1, this.heat + 0.16);

    // spread direction
    const f = camera.forward;
    const right = v3.norm(v3.cross(f, [0, 1, 0]));
    const up = v3.cross(right, f);
    const ang = rng() * Math.PI * 2;
    const rad = Math.sqrt(rng()) * spread;
    const dir = v3.norm(v3.add(f, v3.add(v3.scale(right, Math.cos(ang) * rad), v3.scale(up, Math.sin(ang) * rad))));

    const origin = camera.pos;
    const maxDist = 70;
    const wallHit = raycastAABBs(origin, dir, maxDist, this.player.colliders);

    // enemy sphere tests
    let bestEnemy = null, bestT = wallHit ? wallHit.t : maxDist;
    if (enemies) {
      for (const e of enemies) {
        if (!e.alive) continue;
        const c = e.hitCenter || e.pos;
        const oc = v3.sub(origin, c);
        const b = v3.dot(oc, dir);
        const cc = v3.dot(oc, oc) - e.radius * e.radius;
        const disc = b * b - cc;
        if (disc < 0) continue;
        const t = -b - Math.sqrt(disc);
        if (t > 0 && t < bestT) { bestT = t; bestEnemy = e; }
      }
    }

    const muzzle = this.muzzleWorld;
    const endPoint = [origin[0] + dir[0] * bestT, origin[1] + dir[1] * bestT, origin[2] + dir[2] * bestT];

    if (bestEnemy) {
      const e = bestEnemy;
      this.hitMarker = 0.14;
      this.hits++;
      if (e.takeHit) e.takeHit(24, endPoint, dir, "player");
      this.effects.sparks(endPoint, v3.scale(dir, -1), 14, 5.5, 1);
      this.effects.glow(endPoint, [0, 0, 0], 0.09, 0.14, 'glow');
      if (this.onHit) this.onHit(true);
    } else if (wallHit) {
      const n = wallHit.normal;
      this.effects.decal(wallHit.point, n, 0.05);
      this.effects.sparks(wallHit.point, n, 9, 4.5, 0);
      this.effects.smoke(wallHit.point, n, 2, 0.8);
      this.effects.glow(wallHit.point, [0, 0, 0], 0.06, 0.07, 'glow');
      if (this.onHit) this.onHit(false);
    }

    // tracer from muzzle to impact
    this.effects.tracer(muzzle, endPoint);
    // shell casing kicked out of the ejection port to the right
    {
      const cw = cameraWorldMatrix(camera);
      const gm = this.gunMatrix(camera);
      const ej = m4.transformPoint(m4.multiply(cw, gm), [0.05, 0.065, -0.05]);
      const f = camera.forward;
      let r = v3.cross(f, [0, 1, 0]); r = v3.len(r) < 1e-4 ? [1, 0, 0] : v3.norm(r);
      this.effects.casing(ej, r);
    }
    // muzzle flash: glow particles + brief light
    const fwd = v3.norm(v3.sub(endPoint, muzzle));
    this.effects.glow(muzzle, v3.scale(fwd, 0.5), 0.05, 0.16, 'glow');
    this.effects.glow(muzzle, [0, 0, 0], 0.06, 0.1, 'glow');
    this.effects.sparks(muzzle, fwd, 4, 3.5, 1);
    this.effects.light(muzzle, [1.0, 0.68, 0.36], 5.5, 10, 0.075);

    // recoil: weapon kick and camera punch
    this.kick.vz += 2.6 + rng() * 0.6;
    this.kick.vrx -= 7.0 + rng() * 2.0;
    this.kick.vry += (rng() - 0.5) * 2.4;
    const punch = lerp(1.0, 0.55, ads);
    this.player.pitch = clamp(this.player.pitch + 0.0085 * punch + rng() * 0.003, -1.45, 1.45);
    this.player.yaw += (rng() - 0.5) * 0.006 * punch;

    if (this.onShot) this.onShot();
  }

  build(camera, renderer) {
    if (!camera) return;
    const cw = cameraWorldMatrix(camera);
    const gm = this.gunMatrix(camera);
    const full = m4.multiply(cw, gm);
    for (const part of this.parts) {
      const b = part.builder.clone();
      if (part.mag && this.reloading) {
        // magazine drops out during reload and slides back in
        const r = 1 - this.reloadT / this.reloadTime;
        let drop = 0;
        if (r < 0.25) drop = r / 0.25 * 0.0;
        else if (r < 0.55) drop = (r - 0.25) / 0.3;
        else if (r < 0.8) drop = 1 - (r - 0.55) / 0.25;
        else drop = 0;
        b.transform(m4.translate(0, -drop * 0.32, drop * 0.05));
      }
      b.transform(full);
      renderer.addDynamic(part.mat, b);
    }
  }
}
