// Hostile security drones: procedural model, simple AI, projectiles.
import { MeshBuilder } from './geometry.js';
import { m4, v3, clamp, lerp, makeRng } from './math.js';
import { raycastAABBs, cameraWorldMatrix } from './weapon.js';

const rng = makeRng(31337);
const rand = (a, b) => a + rng() * (b - a);

function cylinderZ(cx, cy, zFront, len, r, segs = 12, uvScale = 4) {
  const t = new MeshBuilder();
  t.cylinder(0, 0, 0, len, r, r, segs, { uvScale, capTop: true, capBottom: true });
  t.transform(m4.multiply(m4.translate(cx, cy, zFront), m4.rotX(Math.PI / 2)));
  return t;
}

function buildDroneParts() {
  const parts = [];
  const add = (mat, b) => parts.push({ mat, builder: b });
  // hull
  {
    const b = new MeshBuilder();
    b.sphere(0, 0, 0, 0.36, 0.26, 0.36, 20, 12, { uvScale: 3.0 });
    add('drone_shell', b);
  }
  {
    const b = new MeshBuilder();
    b.cylinder(0, 0, -0.34, -0.2, 0.2, 0.26, 16, { uvScale: 3.0, capTop: true, capBottom: true });
    b.cylinder(0, 0, 0.2, 0.31, 0.24, 0.1, 16, { uvScale: 3.0, capTop: true });
    add('drone_dark', b);
  }
  // brow armour plate
  {
    const b = new MeshBuilder();
    b.box([-0.3, 0.09, -0.3], [0.3, 0.18, 0.1], { uvScale: 3.0 });
    b.box([-0.14, 0.18, -0.08], [0.14, 0.26, 0.14], { uvScale: 3.0 });
    add('drone_shell', b);
  }
  // eye socket + lens
  {
    const b = new MeshBuilder();
    b.append(cylinderZ(0, -0.02, -0.2, 0.2, 0.13, 16, 3.0));
    add('drone_dark', b);
  }
  {
    const b = new MeshBuilder();
    b.sphere(0, -0.02, -0.39, 0.095, 0.095, 0.05, 14, 8, { uvScale: 3.0 });
    add('drone_eye', b);
  }
  // side pods with thrusters
  for (const sx of [-1, 1]) {
    const b = new MeshBuilder();
    const x0 = Math.min(sx * 0.5, sx * 0.36), x1 = Math.max(sx * 0.5, sx * 0.36);
    b.box([x0, -0.09, -0.13], [x1, 0.07, 0.15], { uvScale: 3.0 });
    b.cylinder(sx * 0.43, 0.02, -0.24, -0.08, 0.09, 0.075, 12, { uvScale: 3.0, capBottom: true });
    add('drone_dark', b);
    // thruster glow disc
    const g = new MeshBuilder();
    g.disc(sx * 0.43, 0.02, -0.255, 0.0, 0.07, 12, { up: false, uvScale: 1 });
    add('drone_eye_blue', g);
    // side gun barrel
    const gb = new MeshBuilder();
    gb.append(cylinderZ(sx * 0.16, -0.13, -0.24, 0.3, 0.028, 10, 4.0));
    add('drone_dark', gb);
  }
  // antenna
  {
    const b = new MeshBuilder();
    b.box([0.12, 0.24, 0.06], [0.14, 0.52, 0.08], { uvScale: 4.0 });
    b.box([0.11, 0.52, 0.05], [0.15, 0.56, 0.09], { uvScale: 4.0 });
    add('metal_red', b);
  }
  return parts;
}

export class EnemyManager {
  constructor(level, effects, player) {
    this.level = level;
    this.effects = effects;
    this.player = player;
    this.parts = buildDroneParts();
    this.list = [];
    this.shots = [];
    this.kills = 0;
    this.total = level.botSpawns.length;
    this.alerted = false;
    this.onPlayerHit = null;
    this.onDroneKilled = null;
    this.onDroneShot = null;
    this.spawnAll();
  }

  // nudge a spawn point to a free floor spot if it overlaps level geometry
  freeSpawn(x, z) {
    const r = 0.5, y = 1.55;
    const clear = (px, pz) => !this.level.colliders.some((c) => px + r > c.min[0] && px - r < c.max[0] && pz + r > c.min[2] && pz - r < c.max[2] && y + 0.3 > c.min[1] && y - 0.3 < c.max[1]);
    if (clear(x, z)) return [x, z];
    for (let rad = 0.6; rad <= 4.0; rad += 0.6) {
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        const px = x + Math.cos(a) * rad, pz = z + Math.sin(a) * rad;
        if (clear(px, pz)) return [px, pz];
      }
    }
    return [x, z];
  }

  spawnAll() {
    this.list = [];
    this.kills = 0;
    this.alerted = false;
    this.shots = [];
    this.level.botSpawns.forEach(([sx, sz], i) => {
      const [x, z] = this.freeSpawn(sx, sz);
      const heavy = i === 7; // the far north unit is a heavy "warden" variant
      const e = {
        id: i, pos: [x, heavy ? 1.7 : 1.55, z], home: [x, heavy ? 1.7 : 1.55, z], yaw: rand(0, Math.PI * 2),
        hp: heavy ? 160 : 60, maxHp: heavy ? 160 : 60, alive: true, radius: heavy ? 0.64 : 0.48, hitCenter: [x, 1.55, z],
        heavy, scale: heavy ? 1.38 : 1.0,
        state: 'idle', fireT: rand(0.8, 2.2), charge: 0, burst: 0, strafeT: rand(1, 3), strafeDir: rng() > 0.5 ? 1 : -1,
        tiltX: 0, tiltZ: 0, phase: rand(0, 6.28), vel: [0, 0, 0], hitFlash: 0, spawnT: 0,
      };
      e.takeHit = (dmg, point, dir) => this.damage(e, dmg, point, dir);
      this.list.push(e);
    });
  }

  reset() { this.spawnAll(); }

  alertNear(pos, radius) {
    for (const e of this.list) {
      if (!e.alive || e.state !== 'idle') continue;
      if (v3.dist(e.pos, pos) < radius) e.state = 'chase';
    }
  }

  aliveCount() { return this.list.reduce((n, e) => n + (e.alive ? 1 : 0), 0); }

  overlapXZ(c, x, z, r, y) {
    return x + r > c.min[0] && x - r < c.max[0] && z + r > c.min[2] && z - r < c.max[2] && y + 0.3 > c.min[1] && y - 0.3 < c.max[1];
  }

  moveDrone(e, dx, dz) {
    const r = 0.46, y = e.pos[1];
    const tryMove = (nx, nz) => !this.level.colliders.some((c) => this.overlapXZ(c, nx, nz, r, y));
    if (tryMove(e.pos[0] + dx, e.pos[2] + dz)) { e.pos[0] += dx; e.pos[2] += dz; return; }
    if (tryMove(e.pos[0] + dx, e.pos[2])) { e.pos[0] += dx; return; }
    if (tryMove(e.pos[0], e.pos[2] + dz)) { e.pos[2] += dz; return; }
  }

  update(dt, time) {
    const p = this.player;
    const eye = p.eye;
    const chest = [p.pos[0], p.pos[1] + 1.05, p.pos[2]];
    const colliders = this.level.colliders;

    for (const e of this.list) {
      if (!e.alive) continue;
      e.hitFlash = Math.max(0, e.hitFlash - dt);
      e.spawnT += dt;
      const dpx = eye[0] - e.pos[0], dpy = eye[1] - e.pos[1], dpz = eye[2] - e.pos[2];
      const dist = Math.hypot(dpx, dpy, dpz);
      const toP = [dpx / dist, dpy / dist, dpz / dist];
      const wallHit = raycastAABBs(e.pos, toP, dist, colliders);
      const los = !wallHit;
      // alert if player is close, visible, or firing happened
      if (e.state === 'idle') {
        if (los && dist < 20 && !p.dead) e.state = 'chase';
      }
      if (e.state === 'chase' || e.state === 'idle') {
        let mx = 0, mz = 0;
        const speed = e.state === 'chase' ? (e.heavy ? 2.3 : 3.4) : 0.5;
        if (e.state === 'chase') {
          const px = e.pos[0] - eye[0], pz = e.pos[2] - eye[2];
          const hd = Math.hypot(px, pz) || 1;
          const nx = px / hd, nz = pz / hd; // away from player
          e.strafeT -= dt;
          if (e.strafeT <= 0) { e.strafeT = rand(1.4, 3.2); e.strafeDir = rng() > 0.5 ? 1 : -1; }
          // radial: approach if far, back off if too close
          let radial = 0;
          if (hd > 11) radial = -1; else if (hd < 5.5) radial = 1;
          const tangX = -nz * e.strafeDir, tangZ = nx * e.strafeDir;
          mx = nx * radial * 0.9 + tangX * 0.75;
          mz = nz * radial * 0.9 + tangZ * 0.75;
          const ml = Math.hypot(mx, mz) || 1;
          mx = mx / ml * speed; mz = mz / ml * speed;
        } else {
          // idle: slow wandering orbit around the home point, pulled gently back home
          const ang = time * 0.42 + e.phase;
          mx = Math.cos(ang) * 0.5 + (e.home[0] - e.pos[0]) * 0.7;
          mz = Math.sin(ang) * 0.5 + (e.home[2] - e.pos[2]) * 0.7;
          const ml = Math.hypot(mx, mz);
          if (ml > 1) { mx /= ml; mz /= ml; }
        }
        // separation from other drones
        for (const o of this.list) {
          if (o === e || !o.alive) continue;
          const sx = e.pos[0] - o.pos[0], sz = e.pos[2] - o.pos[2];
          const sd = Math.hypot(sx, sz);
          if (sd < 2.0 && sd > 0.001) { mx += (sx / sd) * (2.0 - sd) * 1.6; mz += (sz / sd) * (2.0 - sd) * 1.6; }
        }
        this.moveDrone(e, mx * dt, mz * dt);
        // hover height
        e.pos[1] = (e.heavy ? 1.7 : 1.55) + Math.sin(time * 2.1 + e.phase) * 0.09;
        // face the player
        const wantYaw = Math.atan2(-(eye[0] - e.pos[0]), -(eye[2] - e.pos[2]));
        let dy = wantYaw - e.yaw;
        while (dy > Math.PI) dy -= Math.PI * 2;
        while (dy < -Math.PI) dy += Math.PI * 2;
        e.yaw += dy * Math.min(1, dt * 4.5);
        e.tiltZ = lerp(e.tiltZ, clamp(mx * 0.05, -0.2, 0.2), Math.min(1, dt * 4));
        e.tiltX = lerp(e.tiltX, clamp(mz * 0.05, -0.2, 0.2), Math.min(1, dt * 4));

        if (e.state === 'chase' && !p.dead) {
          e.fireT -= dt;
          if (e.charge > 0) {
            e.charge -= dt;
            if (e.charge <= 0) {
              this.fireAt(e, chest);
              if (e.heavy && e.burst > 0) { e.burst--; e.charge = 0.17; }
              else { e.fireT = e.heavy ? rand(2.8, 3.9) : rand(2.2, 3.4); }
            }
          } else if (e.fireT <= 0 && los && dist < 24) {
            e.charge = e.heavy ? 0.55 : 0.42;
            if (e.heavy) e.burst = 2;
            if (this.onDroneShot) this.onDroneShot(e);
          }
        }
      }
      e.hitCenter[0] = e.pos[0]; e.hitCenter[1] = e.pos[1]; e.hitCenter[2] = e.pos[2];
    }

    // ---- projectiles
    for (let i = this.shots.length - 1; i >= 0; i--) {
      const s = this.shots[i];
      s.life -= dt;
      if (s.life <= 0) { this.shots.splice(i, 1); continue; }
      const step = v3.scale(s.vel, dt);
      const len = v3.len(step);
      const dir = v3.scale(step, 1 / len);
      // player hit test: distance from segment to player capsule centre
      let hitPlayer = false;
      if (!p.dead) {
        const c = [p.pos[0], p.pos[1] + 1.05, p.pos[2]];
        const oc = v3.sub(c, s.pos);
        const along = v3.dot(oc, dir);
        if (along > -0.4 && along < len + 0.4) {
          const closest = v3.add(s.pos, v3.scale(dir, clamp(along, 0, len)));
          const d = v3.dist(closest, [p.pos[0], clamp(closest[1], p.pos[1] + 0.3, p.pos[1] + 1.75), p.pos[2]]);
          if (d < 0.55) hitPlayer = true;
        }
      }
      const wallHit = raycastAABBs(s.pos, dir, len + 0.05, colliders);
      if (hitPlayer && (!wallHit || wallHit.t >= len * 0.5)) {
        const dmg = 5;
        if (p.hurt) p.hurt(dmg, eDir(s));
        this.effects.sparks(v3.add(s.pos, v3.scale(dir, len * 0.5)), v3.scale(dir, -1), 6, 3.0, 1);
        if (this.onPlayerHit) this.onPlayerHit(dmg);
        this.shots.splice(i, 1);
        continue;
      }
      if (wallHit) {
        this.effects.sparks(wallHit.point, wallHit.normal, 8, 3.5, 1);
        this.effects.glow(wallHit.point, [0, 0, 0], 0.08, 0.14, 'glow');
        this.shots.splice(i, 1);
        continue;
      }
      s.prev = [...s.pos];
      s.pos = v3.add(s.pos, step);
      s.trail = s.trail || [];
    }
  }

  fireAt(e, target) {
    const muzzle = v3.add(e.pos, [0, -0.13, 0]);
    // aim from drone forward
    const dx = target[0] - muzzle[0], dy = target[1] - muzzle[1], dz = target[2] - muzzle[2];
    const d = Math.hypot(dx, dy, dz) || 1;
    const speed = 17.0;
    // slight inaccuracy so strafing the player can dodge
    const sx = dx / d + rand(-0.085, 0.085), sy = dy / d + rand(-0.05, 0.05), sz = dz / d + rand(-0.085, 0.085);
    const sl = Math.hypot(sx, sy, sz);
    this.shots.push({
      pos: [muzzle[0] + (sx / sl) * 0.4, muzzle[1] + (sy / sl) * 0.4, muzzle[2] + (sz / sl) * 0.4],
      prev: [...muzzle],
      vel: [(sx / sl) * speed, (sy / sl) * speed, (sz / sl) * speed],
      life: 3.0,
    });
    this.effects.glow(muzzle, [0, 0, 0], 0.08, 0.16, 'glow');
    if (this.onDroneFired) this.onDroneFired(e);
  }

  // called by weapon hitscan
  damage(e, dmg, point, dir) {
    if (!e.alive) return;
    e.hp -= dmg;
    e.hitFlash = 0.12;
    if (e.state === 'idle') e.state = 'chase';
    if (e.hp <= 0) {
      e.alive = false;
      this.kills++;
      this.effects.explosion(e.pos, 1.1);
      if (this.onDroneKilled) this.onDroneKilled(e);
    }
  }

  build(camera, renderer, time) {
    for (const e of this.list) {
      if (!e.alive) continue;
      const bobY = Math.sin(time * 2.1 + e.phase) * 0.09;
      const shake = e.hitFlash > 0 ? Math.sin(time * 90) * 0.02 : 0;
      const sc = e.scale || 1;
      const m = m4.multiply(
        m4.translate(e.pos[0] + shake, e.pos[1], e.pos[2]),
        m4.multiply(m4.rotY(e.yaw), m4.multiply(m4.rotX(e.tiltX + shake), m4.multiply(m4.rotZ(e.tiltZ), m4.scale(sc, sc, sc)))),
      );
      for (const part of this.parts) {
        const b = part.builder.clone();
        b.transform(m);
        const mat = (e.heavy && part.mat === 'drone_eye') ? 'drone_eye_amber' : part.mat;
        renderer.addDynamic(mat, b);
      }
      // charge glow at the eye when about to shoot
      if (e.charge > 0) {
        const k = 1 - clamp(e.charge / 0.42, 0, 1);
        const eye = m4.transformPoint(m, [0, -0.02, -0.42]);
        const glow = new MeshBuilder();
        glow.sphere(eye[0], eye[1], eye[2], 0.06 + k * 0.1, 0.06 + k * 0.1, 0.06 + k * 0.1, 10, 6, { uvScale: 1 });
        // fake glow via additive material with alpha through ao not set -> keep opaque bright
        renderer.addDynamic(e.heavy ? 'drone_eye_amber' : 'drone_eye', glow);
      }
    }
    // projectiles as glowing cores with a tail
    if (this.shots.length) {
      const b = new MeshBuilder();
      const f = camera.forward;
      let right = v3.cross(f, [0, 1, 0]); right = v3.len(right) < 1e-4 ? [1, 0, 0] : v3.norm(right);
      const up = v3.cross(right, f);
      for (const s of this.shots) {
        const c = s.pos;
        const r = 0.11;
        const base = b.n;
        const p0 = [c[0] - right[0] * r - up[0] * r, c[1] - right[1] * r - up[1] * r, c[2] - right[2] * r - up[2] * r];
        const p1 = [c[0] + right[0] * r - up[0] * r, c[1] + right[1] * r - up[1] * r, c[2] + right[2] * r - up[2] * r];
        const p2 = [c[0] + right[0] * r + up[0] * r, c[1] + right[1] * r + up[1] * r, c[2] + right[2] * r + up[2] * r];
        const p3 = [c[0] - right[0] * r + up[0] * r, c[1] - right[1] * r + up[1] * r, c[2] - right[2] * r + up[2] * r];
        const n = v3.scale(f, -1);
        b.vert(p0, n, right, 1, 0, 0, 1); b.vert(p1, n, right, 1, 1, 0, 1);
        b.vert(p2, n, right, 1, 1, 1, 1); b.vert(p3, n, right, 1, 0, 1, 1);
        b.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
        // tail stretched backward along velocity
        const vd = v3.norm(s.vel);
        const tl = 0.55;
        const tail = [c[0] - vd[0] * tl, c[1] - vd[1] * tl, c[2] - vd[2] * tl];
        let side = v3.cross(vd, f); side = v3.len(side) < 1e-4 ? right : v3.norm(side);
        const w = 0.045;
        const b2 = b.n;
        b.vert([c[0] - side[0] * w, c[1] - side[1] * w, c[2] - side[2] * w], n, right, 1, 0, 0, 1);
        b.vert([c[0] + side[0] * w, c[1] + side[1] * w, c[2] + side[2] * w], n, right, 1, 1, 0, 1);
        b.vert([tail[0] + side[0] * w * 0.2, tail[1] + side[1] * w * 0.2, tail[2] + side[2] * w * 0.2], n, right, 1, 1, 1, 0.15);
        b.vert([tail[0] - side[0] * w * 0.2, tail[1] - side[1] * w * 0.2, tail[2] - side[2] * w * 0.2], n, right, 1, 0, 1, 0.15);
        b.i.push(b2, b2 + 1, b2 + 2, b2, b2 + 2, b2 + 3);
      }
      renderer.addDynamic('drone_shot', b);
    }
  }
}

function eDir(s) {
  const l = v3.len(s.vel) || 1;
  return [-s.vel[0] / l, -s.vel[1] / l, -s.vel[2] / l];
}
