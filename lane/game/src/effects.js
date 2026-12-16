// Particles, tracers, decals and transient lights. All geometry is rebuilt per frame
// into MeshBuilders and submitted to the renderer's dynamic pool.
import { MeshBuilder } from './geometry.js';
import { v3, clamp, lerp, makeRng } from './math.js';

const rng = makeRng(4242);
const rand = (a = 1, b) => (b === undefined ? rng() * a : a + rng() * (b - a));

export class Effects {
  constructor() {
    this.particles = [];
    this.decals = [];
    this.tracers = [];
    this.lights = [];
    this.maxDecals = 70;
    this.maxParticles = 600;
    this.time = 0;
    this.dustAcc = 0;
    this.steamAcc = 0;
    this.rainAcc = 0;
  }

  // Floating dust motes inside a light shaft (frustum from top rect to a wider bottom rect).
  spawnDust(shaft) {
    if (this.particles.length >= this.maxParticles) return;
    const f = Math.pow(rng(), 0.8); // 0 at top .. 1 at bottom
    const hw = lerp(shaft.w0 / 2, shaft.w1 / 2, f) * 0.9;
    const hd = lerp(shaft.d0 / 2, shaft.d1 / 2, f) * 0.9;
    const pos = [shaft.top[0] + rand(-hw, hw), shaft.top[1] - f * shaft.h, shaft.top[2] + rand(-hd, hd)];
    this.particles.push({
      type: 'dust', pos, vel: [rand(-0.05, 0.05), rand(-0.03, 0.02), rand(-0.05, 0.05)],
      life: rand(4, 9), maxLife: 9, size: rand(0.008, 0.02), grav: -0.004, drag: 0.3, phase: rand(0, 6.28),
    });
  }

  // Continuous steam jet leaking beside the pump plinth.
  ambientSteam(dt) {
    this.steamAcc += dt * 13;
    while (this.steamAcc >= 1) {
      this.steamAcc -= 1;
      if (this.particles.length >= this.maxParticles) return;
      const pos = [-3.35 + rand(-0.04, 0.04), 0.08 + rand(0, 0.05), -12.05 + rand(-0.04, 0.04)];
      this.particles.push({
        type: 'steam', pos, vel: [rand(-0.35, 0.35), rand(1.3, 2.3), rand(-0.35, 0.35)],
        life: rand(1.5, 2.6), maxLife: 2.6, size: rand(0.045, 0.08), grav: -0.3, drag: 1.15, grow: 2.4, rot: rand(0, 6.28),
      });
    }
  }

  // Rain falling through the broken skylights into the light shafts.
  ambientRain(shafts, dt) {
    if (!shafts) return;
    this.rainAcc += dt * 34;
    while (this.rainAcc >= 1) {
      this.rainAcc -= 1;
      if (this.particles.length >= this.maxParticles) return;
      const s = shafts[Math.floor(rng() * shafts.length)];
      const hw = s.w0 * 0.46, hd = s.d0 * 0.46;
      this.particles.push({
        type: 'rain', pos: [s.top[0] + rand(-hw, hw), s.top[1] - rand(0, 0.7), s.top[2] + rand(-hd, hd)],
        vel: [rand(-0.08, 0.08), -rand(8.5, 10.5), rand(-0.08, 0.08)], life: 1.1, maxLife: 1.1,
        size: rand(0.006, 0.011), grav: 0, drag: 0, len: rand(0.22, 0.4),
      });
    }
  }

  ambientDust(shafts, dt) {
    if (!shafts) return;
    this.dustAcc += dt * 8;
    while (this.dustAcc >= 1) {
      this.dustAcc -= 1;
      const s = shafts[Math.floor(rng() * shafts.length)];
      if (s) this.spawnDust(s);
    }
  }

  reset() {
    this.particles.length = 0;
    this.decals.length = 0;
    this.tracers.length = 0;
    this.lights.length = 0;
  }

  // ---- spawners
  sparks(pos, normal, count = 10, speed = 4.5, color = 0) {
    for (let i = 0; i < count && this.particles.length < this.maxParticles; i++) {
      const rnd = v3.norm([rand(-1, 1), rand(-1, 1), rand(-1, 1)]);
      const d = v3.norm(v3.add(v3.scale(normal, 0.75), rnd));
      const s = speed * rand(0.25, 1.0);
      this.particles.push({
        type: 'spark', pos: [...pos], vel: v3.scale(d, s), life: rand(0.18, 0.5), maxLife: 0.5,
        size: rand(0.012, 0.028), grav: 9.5, drag: 1.2, stretch: true,
      });
    }
  }

  smoke(pos, normal, count = 3, scale = 1) {
    for (let i = 0; i < count && this.particles.length < this.maxParticles; i++) {
      const d = v3.norm(v3.add(normal, [rand(-0.4, 0.4), rand(0.0, 0.5), rand(-0.4, 0.4)]));
      this.particles.push({
        type: 'smoke', pos: [...pos], vel: v3.add(v3.scale(d, rand(0.3, 0.9) * scale), [0, 0.25, 0]),
        life: rand(0.7, 1.5), maxLife: 1.5, size: rand(0.06, 0.12) * scale, grav: -0.25, drag: 1.8, grow: 1.6,
      });
    }
  }

  glow(pos, vel, life, size, type = 'spark') {
    this.particles.push({ type: 'glow', pos: [...pos], vel: [...vel], life, maxLife: life, size, grav: 0, drag: 0.5 });
  }

  casing(pos, dir) {
    if (this.particles.length >= this.maxParticles) return;
    const side = [rand(-0.2, 0.2), 0, rand(-0.2, 0.2)];
    this.particles.push({
      type: 'casing', pos: [...pos],
      vel: [dir[0] * rand(1.0, 1.8) + side[0], rand(1.0, 1.7), dir[2] * rand(1.0, 1.8) + side[2]],
      life: 2.4, maxLife: 2.4, size: rand(0.007, 0.011), grav: 9.5, drag: 0.7, spin0: rand(0, 6.28), settled: false,
    });
  }

  explosion(pos, scale = 1) {
    this.glow(pos, [0, 0, 0], 0.12, 0.55 * scale, 'glow');
    // debris chunks
    for (let i = 0; i < 7; i++) {
      const d = v3.norm([rand(-1, 1), rand(0.0, 1), rand(-1, 1)]);
      this.particles.push({ type: 'spark', pos: [pos[0], pos[1], pos[2]], vel: v3.scale(d, rand(2.2, 6.0) * scale), life: rand(0.6, 1.2), maxLife: 1.2, size: rand(0.03, 0.06) * scale, grav: 9.5, drag: 0.8, stretch: false });
    }
    this.glow(pos, [0, 0.4, 0], 0.22, 0.35 * scale, 'glow');
    this.sparks(pos, [0, 1, 0], Math.round(26 * scale), 7.5 * scale, 1);
    this.smoke(pos, [0, 1, 0], Math.round(7 * scale), 1.6 * scale);
    // fire ring
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + rand(0.3);
      this.glow(pos, [Math.cos(a) * 2.2 * scale, rand(0.5, 1.8), Math.sin(a) * 2.2 * scale], rand(0.25, 0.45), 0.22 * scale, 'spark');
    }
    this.light(pos, [1.0, 0.55, 0.2], 7.0 * scale, 12 * scale, 0.28);
  }

  tracer(from, to) {
    this.tracers.push({ from: [...from], to: [...to], life: 0.055, maxLife: 0.055 });
  }

  decal(pos, normal, size = 0.055) {
    this.decals.push({ pos: [...pos], normal: [...normal], size, rot: rand(0, Math.PI * 2) });
    if (this.decals.length > this.maxDecals) this.decals.shift();
  }

  light(pos, color, intensity, range, life) {
    this.lights.push({ pos: [...pos], color, intensity, range, type: 'point', life, maxLife: life, factor: 1 });
  }

  // ---- simulation
  update(dt) {
    this.time += dt;
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) { this.particles.splice(i, 1); continue; }
      p.vel[1] -= p.grav * dt;
      const drag = Math.max(0, 1 - p.drag * dt);
      p.vel[0] *= drag; p.vel[1] *= drag; p.vel[2] *= drag;
      p.pos[0] += p.vel[0] * dt; p.pos[1] += p.vel[1] * dt; p.pos[2] += p.vel[2] * dt;
      if (p.grow) p.size += p.size * p.grow * dt * 0.4;
      // bounce sparks and casings on the floor so they do not sink
      if (p.type === 'rain' && p.pos[1] < 0.03) {
        p.life = 0;
        // small splash bloom where the drop meets the floor (capped)
        if (this.particles.length < this.maxParticles) {
          this.particles.push({ type: 'splash', pos: [p.pos[0], 0.035, p.pos[2]], vel: [0, 0.15, 0], life: 0.24, maxLife: 0.24, size: 0.016, grav: 0, drag: 2.5 });
        }
      }
      if ((p.type === 'spark' || p.type === 'casing') && p.pos[1] < 0.02) {
        p.pos[1] = 0.02; p.vel[1] = Math.abs(p.vel[1]) * 0.35; p.vel[0] *= 0.6; p.vel[2] *= 0.6;
        if (p.type === 'casing' && p.vel[1] < 0.6 && !p.settled) { p.settled = true; p.vel = [0, 0, 0]; p.grav = 0; p.drag = 0; p.life = Math.min(p.life, 0.8); }
      }
    }
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const t = this.tracers[i];
      t.life -= dt;
      if (t.life <= 0) this.tracers.splice(i, 1);
    }
    for (let i = this.lights.length - 1; i >= 0; i--) {
      const l = this.lights[i];
      l.life -= dt;
      if (l.life <= 0) { this.lights.splice(i, 1); continue; }
      const k = l.life / l.maxLife;
      l.factor = k * k;
    }
  }

  getLights() {
    return this.lights;
  }

  // ---- build geometry for this frame
  build(camera, renderer) {
    const f = camera.forward;
    let right = v3.cross(f, [0, 1, 0]);
    if (v3.len(right) < 1e-4) right = [1, 0, 0];
    right = v3.norm(right);
    const up = v3.cross(right, f);
    const viewDir = f;

    // ---- particles
    const builders = {};
    const getB = (mat) => (builders[mat] || (builders[mat] = new MeshBuilder()));
    const billboard = (b, pos, r, u, size, rot, alpha, uvScale = 1) => {
      const c = Math.cos(rot), s = Math.sin(rot);
      const ax = v3.add(v3.scale(r, c * size), v3.scale(u, s * size));
      const ay = v3.add(v3.scale(r, -s * size), v3.scale(u, c * size));
      const p0 = v3.sub(v3.sub(pos, ax), ay), p1 = v3.add(v3.sub(pos, ay), ax);
      const p2 = v3.add(v3.add(pos, ax), ay), p3 = v3.sub(v3.add(pos, ay), ax);
      const n = v3.scale(viewDir, -1);
      const base = b.n;
      b.vert(p0, n, right, 1, 0, 0, alpha);
      b.vert(p1, n, right, 1, uvScale, 0, alpha);
      b.vert(p2, n, right, 1, uvScale, uvScale, alpha);
      b.vert(p3, n, right, 1, 0, uvScale, alpha);
      b.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
    };
    // sparks as camera-facing stretched quads
    for (const p of this.particles) {
      const k = clamp(p.life / p.maxLife, 0, 1);
      if (p.type === 'spark') {
        const speed = v3.len(p.vel);
        const dir = speed > 0.05 ? v3.scale(p.vel, 1 / speed) : [0, 1, 0];
        const side = v3.norm(v3.cross(dir, viewDir));
        const len = Math.max(p.size, speed * 0.022);
        const w = p.size * 0.55;
        const a = v3.add(p.pos, v3.scale(dir, len));
        const n = v3.scale(viewDir, -1);
        const b = getB('spark');
        const base = b.n;
        const pts = [
          v3.sub(p.pos, v3.scale(side, w)), v3.add(p.pos, v3.scale(side, w)),
          v3.add(a, v3.scale(side, w * 0.6)), v3.sub(a, v3.scale(side, w * 0.6)),
        ];
        b.vert(pts[0], n, right, 1, 0, 0, k);
        b.vert(pts[1], n, right, 1, 1, 0, k);
        b.vert(pts[2], n, right, 1, 1, 1, k * 0.2);
        b.vert(pts[3], n, right, 1, 0, 1, k * 0.2);
        b.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
      } else if (p.type === 'glow') {
        const alpha = k;
        billboard(getB('spark'), p.pos, right, up, p.size * (0.6 + k * 0.6), p.rot || 0, alpha, 1);
      } else if (p.type === 'smoke') {
        const alpha = Math.min(1, k * 1.6) * 0.9;
        billboard(getB('smoke'), p.pos, right, up, p.size, p.rot || 0, alpha, 1);
      } else if (p.type === 'casing') {
        billboard(getB('casing'), p.pos, right, up, p.size, p.settled ? p.spin0 : p.spin0 + this.time * 19, 1, 1);
      } else if (p.type === 'steam') {
        const env = Math.min(1, k * 2.5) * Math.min(1, (1 - k) * 3.0);
        billboard(getB('steam'), p.pos, right, up, p.size, p.rot || 0, env * 0.85, 1);
      } else if (p.type === 'rain') {
        // streak along the velocity, camera facing ribbon
        const dir = [0, -1, 0];
        let side = v3.cross(dir, viewDir);
        side = v3.len(side) < 1e-4 ? right : v3.norm(side);
        const w = p.size;
        const tip = [p.pos[0], p.pos[1] + p.len, p.pos[2]];
        const n = v3.scale(viewDir, -1);
        const b = getB('rain');
        const base = b.n;
        b.vert([p.pos[0] - side[0] * w, p.pos[1] - side[1] * w, p.pos[2] - side[2] * w], n, right, 1, 0, 0, k * 0.9);
        b.vert([p.pos[0] + side[0] * w, p.pos[1] + side[1] * w, p.pos[2] + side[2] * w], n, right, 1, 1, 0, k * 0.9);
        b.vert([tip[0] + side[0] * w * 0.3, tip[1] + side[1] * w * 0.3, tip[2] + side[2] * w * 0.3], n, right, 1, 1, 1, 0.05);
        b.vert([tip[0] - side[0] * w * 0.3, tip[1] - side[1] * w * 0.3, tip[2] - side[2] * w * 0.3], n, right, 1, 0, 1, 0.05);
        b.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
      } else if (p.type === 'splash') {
        billboard(getB('rain'), p.pos, right, up, p.size * (1 + (1 - k) * 2.6), p.phase || 0, k * 0.55, 1);
      } else if (p.type === 'dust') {
        const env = Math.sin(Math.min(1, k) * Math.PI);
        const tw = 0.55 + 0.45 * Math.sin(this.time * 1.8 + p.phase);
        billboard(getB('dust'), p.pos, right, up, p.size, p.phase, env * tw * 0.65, 1);
      }
    }
    for (const [mat, b] of Object.entries(builders)) renderer.addDynamic(mat, b);

    // ---- tracers
    if (this.tracers.length) {
      const b = getB('tracer');
      for (const t of this.tracers) {
        const k = t.life / t.maxLife;
        const dir = v3.sub(t.to, t.from);
        const len = v3.len(dir);
        if (len < 0.01) continue;
        const d = v3.scale(dir, 1 / len);
        let side = v3.cross(d, viewDir);
        if (v3.len(side) < 1e-4) side = right;
        side = v3.norm(side);
        const w = 0.012 + 0.006 * k;
        const n = v3.scale(viewDir, -1);
        const a = v3.sub(t.from, v3.scale(d, 0.02));
        const z = t.to;
        const base = b.n;
        b.vert(v3.sub(a, v3.scale(side, w)), n, right, 1, 0, 0, k * 0.35);
        b.vert(v3.add(a, v3.scale(side, w)), n, right, 1, 1, 0, k * 0.35);
        b.vert(v3.add(z, v3.scale(side, w * 0.5)), n, right, 1, 1, 1, k);
        b.vert(v3.sub(z, v3.scale(side, w * 0.5)), n, right, 1, 0, 1, k);
        b.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
      }
    }

    // ---- decals
    if (this.decals.length) {
      const b = getB('decal_hole');
      for (const d of this.decals) {
        const n = v3.norm(d.normal);
        const ref = Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
        let t = v3.norm(v3.cross(ref, n));
        let bt = v3.cross(n, t);
        const c = Math.cos(d.rot), s = Math.sin(d.rot);
        const t2 = v3.add(v3.scale(t, c), v3.scale(bt, s));
        const b2 = v3.sub(v3.scale(bt, c), v3.scale(t, s));
        const p = v3.add(d.pos, v3.scale(n, 0.006));
        const sz = d.size;
        const a = v3.sub(v3.sub(p, v3.scale(t2, sz)), v3.scale(b2, sz));
        const bb = v3.add(v3.sub(p, v3.scale(b2, sz)), v3.scale(t2, sz));
        const cc = v3.add(v3.add(p, v3.scale(t2, sz)), v3.scale(b2, sz));
        const dd = v3.sub(v3.add(p, v3.scale(b2, sz)), v3.scale(t2, sz));
        b.quad(a, bb, cc, dd, { uvScale: 1 / (2 * sz), normal: n, ao: 1 });
      }
    }
  }
}
