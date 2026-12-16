// First-person controller: collision against AABBs, walking, sprinting, jumping, view bob.
import { m4, v3, clamp } from './math.js';

const STEP = 0.38;
const GRAVITY = 22.0;
const EPS = 1e-3;

export class Player {
  constructor(level) {
    this.level = level;
    this.colliders = level.colliders;
    this.pos = [...level.playerSpawn.pos];
    this.vel = [0, 0, 0];
    this.yaw = level.playerSpawn.yaw || 0;
    this.pitch = level.playerSpawn.pitch || 0;
    this.radius = 0.34;
    this.height = 1.8;
    this.eyeHeight = 1.64;
    this.onGround = true;
    this.bobPhase = 0;
    this.bobAmount = 0;
    this.landDip = 0;
    this.stepSmooth = 0;
    this.speedWalk = 4.6;
    this.speedSprint = 7.0;
    this.fovBase = 78 * Math.PI / 180;
    this.fovCurrent = this.fovBase;
    this.ads = 0;
    this.alive = true;
    this.dead = false;
    this.health = 100;
    this.maxHealth = 100;
    this.hurtFlash = 0;
    this.hurtDir = null;
    this.regenDelay = 0;
    this.stepCounter = 0;
    this.onFootstep = null;
    this.lastPos = [...this.pos];
  }

  reset() {
    const sp = this.level.playerSpawn;
    this.pos = [...sp.pos];
    this.vel = [0, 0, 0];
    this.yaw = sp.yaw || 0; this.pitch = sp.pitch || 0;
    this.onGround = true;
    this.bobPhase = 0; this.bobAmount = 0; this.landDip = 0; this.stepSmooth = 0;
    this.health = this.maxHealth; this.dead = false; this.hurtFlash = 0; this.hurtDir = null; this.regenDelay = 0;
    this.fovCurrent = this.fovBase;
    this.stepCounter = 0;
  }

  hurt(dmg, dir) {
    if (this.dead) return;
    this.health = Math.max(0, this.health - dmg);
    this.hurtFlash = Math.min(1, this.hurtFlash + dmg / 28);
    this.hurtDir = dir || null;
    this.regenDelay = 4.0;
    if (this.health <= 0) this.dead = true;
  }

  get feet() { return this.pos; }
  get eye() {
    const bobY = Math.sin(this.bobPhase * 2) * 0.035 * this.bobAmount;
    return [this.pos[0], this.pos[1] + this.eyeHeight - this.landDip - this.stepSmooth + bobY, this.pos[2]];
  }
  get forward() {
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    return [-Math.sin(this.yaw) * cp, sp, -Math.cos(this.yaw) * cp];
  }
  get camera() {
    const e = this.eye;
    return { pos: e, forward: this.forward, fov: this.fovCurrent };
  }

  overlaps(c, x, z, r) {
    return x + r > c.min[0] && x - r < c.max[0] && z + r > c.min[2] && z - r < c.max[2];
  }

  update(dt, input) {
    this.hurtFlash = Math.max(0, this.hurtFlash - dt * 1.8);
    // suit auto-repair: health regenerates after 4 s without damage
    if (this.regenDelay > 0) this.regenDelay = Math.max(0, this.regenDelay - dt);
    else if (!this.dead && this.health < this.maxHealth) this.health = Math.min(this.maxHealth, this.health + 13 * dt);
    // look
    this.yaw -= input.lookX || 0;
    this.pitch = clamp(this.pitch - (input.lookY || 0), -1.45, 1.45);

    // movement wish direction in local space
    const f = (input.forward ? 1 : 0) - (input.back ? 1 : 0);
    const s = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    const sprinting = input.sprint && f > 0 && !input.ads;
    const speed = (input.ads ? this.speedWalk * 0.6 : sprinting ? this.speedSprint : this.speedWalk);
    let wx = 0, wz = 0;
    if (f || s) {
      const sinY = Math.sin(this.yaw), cosY = Math.cos(this.yaw);
      // forward = (-sin, -cos), right = (cos, -sin)
      wx = -sinY * f + cosY * s;
      wz = -cosY * f - sinY * s;
      const l = Math.hypot(wx, wz);
      wx = (wx / l) * speed; wz = (wz / l) * speed;
    }
    // acceleration
    const accel = this.onGround ? 14 : 4;
    this.vel[0] += (wx - this.vel[0]) * Math.min(1, accel * dt);
    this.vel[2] += (wz - this.vel[2]) * Math.min(1, accel * dt);

    if (input.jump && this.onGround) {
      this.vel[1] = 6.4;
      this.onGround = false;
    }
    this.vel[1] -= GRAVITY * dt;
    if (this.vel[1] < -30) this.vel[1] = -30;

    const r = this.radius, H = this.height;
    const wasGround = this.onGround;

    // --- horizontal move, X then Z, ignoring obstacles low enough to step over
    const footY = this.pos[1];
    const moveAxis = (axis, delta) => {
      if (delta === 0) return;
      this.pos[axis] += delta;
      for (const c of this.colliders) {
        if (c.max[1] <= footY + STEP || c.min[1] >= footY + H) continue;
        if (!this.overlaps(c, this.pos[0], this.pos[2], r)) continue;
        // resolve along the moved axis
        if (axis === 0) {
          if (delta > 0) this.pos[0] = c.min[0] - r - EPS; else this.pos[0] = c.max[0] + r + EPS;
        } else {
          if (delta > 0) this.pos[2] = c.min[2] - r - EPS; else this.pos[2] = c.max[2] + r + EPS;
        }
        this.vel[axis] = 0;
      }
    };
    moveAxis(0, this.vel[0] * dt);
    moveAxis(2, this.vel[2] * dt);

    // --- vertical move
    const prevY = this.pos[1];
    this.pos[1] += this.vel[1] * dt;
    this.onGround = false;
    let support = -Infinity;
    for (const c of this.colliders) {
      if (!this.overlaps(c, this.pos[0], this.pos[2], r)) continue;
      if (c.min[1] >= prevY + H - 0.35 && this.vel[1] > 0) {
        // head bump
        if (this.pos[1] + H > c.min[1]) { this.pos[1] = c.min[1] - H; this.vel[1] = 0; }
      }
      if (this.pos[1] <= c.max[1] + 0.02 && prevY >= c.max[1] - 0.15 && this.vel[1] <= 0) {
        if (c.max[1] > support) support = c.max[1];
      }
    }
    let stepped = false;
    if (support > -Infinity) {
      if (!wasGround && this.vel[1] < -4) this.landDip = Math.min(0.16, -this.vel[1] * 0.012);
      this.pos[1] = support;
      this.vel[1] = 0;
      this.onGround = true;
    } else if (this.vel[1] <= 0.01) {
      // step-up: find highest top within step height under the footprint
      let top = -Infinity;
      for (const c of this.colliders) {
        if (!this.overlaps(c, this.pos[0], this.pos[2], r * 0.92)) continue;
        const cy = c.max[1];
        if (cy > footY + 0.002 && cy <= footY + STEP + 0.02 && c.min[1] < cy) {
          // check clearance above the box
          const headClear = !this.colliders.some((o) => o !== c && o.min[1] < cy + H - 0.05 && o.max[1] > cy + 1.0 && this.overlaps(o, this.pos[0], this.pos[2], r * 0.92));
          if (headClear && cy > top) top = cy;
        }
      }
      if (top > -Infinity) {
        this.pos[1] = Math.min(this.pos[1] + Math.max(0, top - this.pos[1]), top);
        if (this.pos[1] >= top - 0.02) { this.pos[1] = top; this.vel[1] = 0; this.onGround = true; stepped = true; }
      }
    }
    if (wasGround && this.onGround && !stepped) {
      // stay glued to floor when walking down small ledges is not needed; gravity handles falls
    }

    // smooth visual step/landing
    this.stepSmooth *= Math.max(0, 1 - dt * 12);
    this.landDip = Math.max(0, this.landDip - dt * 0.9);

    // view bob and footsteps
    const hSpeed = Math.hypot(this.vel[0], this.vel[2]);
    const targetBob = this.onGround ? clamp(hSpeed / this.speedWalk, 0, 1.3) : 0;
    this.bobAmount += (targetBob - this.bobAmount) * Math.min(1, dt * 8);
    if (this.onGround && hSpeed > 0.5) {
      this.bobPhase += dt * (sprinting ? 12.5 : 9.5) * clamp(hSpeed / this.speedWalk, 0.4, 1.3);
      const stepPhase = Math.floor(this.bobPhase / Math.PI);
      if (stepPhase !== this.stepCounter) {
        this.stepCounter = stepPhase;
        if (this.onFootstep) this.onFootstep(sprinting);
      }
    }
    // FOV kick for sprint / ADS
    const targetFov = this.fovBase * (input.ads ? 0.68 : sprinting ? 1.07 : 1.0);
    this.fovCurrent += (targetFov - this.fovCurrent) * Math.min(1, dt * 10);
  }
}
