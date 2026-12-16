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
  const M = 'gun_metal', P = 'gun_polymer', A = 'gun_accent', G = 'sight_glow';
  const parts = [];
  const box = (mat, min, max, uvScale = 3.5, rotX = 0, pivot = null) => {
    const b = new MeshBuilder();
    b.box(min, max, { uvScale, uvSeed: Math.round((min[0] + min[2]) * 53) });
    if (rotX) {
      const px = pivot ?? [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
      b.transform(m4.multiply(m4.translate(px[0], px[1], px[2]), m4.multiply(m4.rotX(rotX), m4.translate(-px[0], -px[1], -px[2]))));
    }
    parts.push({ mat, builder: b });
  };
  // receivers
  box(M, [-0.031, 0.012, -0.24], [0.031, 0.076, 0.20], 4.0);
  box(P, [-0.027, -0.032, -0.10], [0.027, 0.014, 0.18], 5.0);
  // angled magazine well lip
  box(M, [-0.033, 0.012, -0.13], [0.033, 0.05, -0.10], 4.0);
  // ejection port + bolt (right side)
  box('grunge_dark', [0.031, 0.04, -0.10], [0.034, 0.062, -0.02], 6.0);
  box(A, [0.031, 0.052, -0.05], [0.042, 0.062, 0.0], 6.0);
  // charging handle (left)
  box(M, [-0.045, 0.05, 0.04], [-0.031, 0.062, 0.12], 4.0);
  // handguard with vent slots
  box(P, [-0.028, 0.02, -0.60], [0.028, 0.072, -0.24], 5.0);
  for (let i = 0; i < 5; i++) {
    const z = -0.56 + i * 0.065;
    box('grunge_dark', [-0.030, 0.036, z], [0.030, 0.05, z + 0.035], 6.0);
  }
  // side rails on handguard
  box(M, [-0.032, 0.03, -0.58], [-0.028, 0.062, -0.30], 4.0);
  box(M, [0.028, 0.03, -0.58], [0.032, 0.062, -0.30], 4.0);
  // top rail with teeth
  box(M, [-0.012, 0.076, -0.58], [0.012, 0.086, 0.20], 4.0);
  for (let z = -0.57; z < 0.19; z += 0.032) box(M, [-0.013, 0.086, z], [0.013, 0.093, z + 0.016], 4.0);
  // barrel + muzzle brake
  {
    const b = new MeshBuilder();
    cylZ(b, 0, 0.048, -0.60, 0.14, 0.013, 0.013, 12, 5.0);
    cylZ(b, 0, 0.048, -0.70, 0.075, 0.021, 0.021, 12, 5.0);
    cylZ(b, 0, 0.048, -0.775, 0.02, 0.017, 0.017, 12, 5.0);
    parts.push({ mat: M, builder: b });
  }
  // gas block
  box(M, [-0.014, 0.03, -0.645], [0.014, 0.068, -0.60], 4.0);
  // stock
  box(P, [-0.024, -0.008, 0.20], [0.024, 0.064, 0.40], 5.0);
  box(M, [-0.018, 0.064, 0.24], [0.018, 0.08, 0.36], 4.0);
  box(P, [-0.029, -0.035, 0.40], [0.029, 0.08, 0.428], 5.0);
  // pistol grip (raked)
  box(P, [-0.018, -0.155, 0.085], [0.018, -0.02, 0.148], 5.0, -0.28, [0, -0.02, 0.116]);
  // trigger guard + trigger
  box(M, [-0.008, -0.062, 0.02], [0.008, -0.055, 0.105], 4.0);
  box(M, [-0.006, -0.055, 0.095], [0.006, -0.02, 0.108], 4.0);
  box(M, [-0.005, -0.05, 0.045], [0.005, -0.02, 0.058], 4.0);
  // angled foregrip
  box(P, [-0.016, -0.02, -0.47], [0.016, 0.024, -0.40], 5.0);
  // holographic sight housing
  box(M, [-0.024, 0.086, -0.105], [0.024, 0.102, 0.02], 4.0);
  box(M, [-0.024, 0.102, -0.10], [-0.016, 0.158, -0.085], 4.0);
  box(M, [0.016, 0.102, -0.10], [0.024, 0.158, -0.085], 4.0);
  box(M, [-0.024, 0.15, -0.10], [0.024, 0.16, -0.085], 4.0);
  // rear iron sight + front post
  box(M, [-0.014, 0.086, 0.14], [0.014, 0.108, 0.165], 4.0);
  box(M, [-0.006, 0.086, -0.585], [0.006, 0.115, -0.57], 4.0);
  // glowing reticle dot + ammo indicator strip
  box(G, [-0.003, 0.124, -0.092], [0.003, 0.13, -0.088], 1.0);
  box(G, [-0.032, 0.034, 0.09], [-0.030, 0.044, 0.12], 1.0);
  box(G, [0.030, 0.034, 0.09], [0.032, 0.044, 0.12], 1.0);

  // magazine (separate so reload can animate it)
  const mag = new MeshBuilder();
  mag.box([-0.017, -0.21, -0.055], [0.017, -0.02, 0.03], { uvScale: 4.5 });
  mag.transform(m4.multiply(m4.translate(0, -0.02, 0.0), m4.multiply(m4.rotX(0.22), m4.translate(0, 0.02, -0.01))));
  parts.push({ mat: 'gun_metal', builder: mag, mag: true });
  // gloved hands (dark tactical gloves): right hand on the grip, left under the handguard
  box('glove', [-0.031, -0.115, 0.07], [0.031, -0.028, 0.17], 6.0);
  box('glove', [-0.014, -0.08, 0.02], [0.012, -0.052, 0.095], 6.0);
  box('glove', [-0.032, -0.14, 0.15], [0.036, -0.05, 0.36], 6.0, 0.18, [0, -0.1, 0.25]);
  box('glove', [-0.036, -0.075, -0.52], [0.036, 0.01, -0.39], 6.0);
  box('glove', [-0.042, -0.05, -0.50], [-0.024, 0.035, -0.40], 6.0);
  box('glove', [0.024, -0.05, -0.49], [0.042, 0.02, -0.41], 6.0);
  box('glove', [-0.06, -0.17, -0.40], [0.03, -0.05, -0.19], 6.0, 0.38, [-0.015, -0.11, -0.3]);
  // scale the whole rifle to a realistic carbine length (~0.95 m)
  const S = 0.82;
  for (const p of parts) p.builder.transform(m4.scale(S, S, S));
  return parts;
}

const HIP_POS = [0.175, -0.175, -0.40];
const ADS_POS = [0.0, -0.104, -0.165];
const MUZZLE_LOCAL = [0, 0.039, -0.66];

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
