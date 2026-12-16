// Health and ammo pickups: small procedural crates that bob, glow and are collected on touch.
import { MeshBuilder } from './geometry.js';
import { m4, v3, clamp } from './math.js';

const DEFS = [
  { type: 'ammo', pos: [7.9, 0, -4.6] },
  { type: 'medkit', pos: [-8.4, 0, -10.4] },
  { type: 'ammo', pos: [16.2, 0, -8.9] },
  { type: 'medkit', pos: [5.4, 0, -19.4] },
];

function boxBuilder(fn) {
  const b = new MeshBuilder();
  fn(b);
  return b;
}

export class PickupManager {
  constructor(player, weapon, audio) {
    this.player = player;
    this.weapon = weapon;
    this.audio = audio;
    this.items = [];
    this.message = '';
    this.messageT = 0;
    this.messageColor = '#9dffc0';
    this.buildParts();
    this.reset();
  }

  buildParts() {
    // medkit: white case with a red cross on top and sides
    const white = boxBuilder((b) => {
      b.box([-0.19, 0, -0.14], [0.19, 0.2, 0.14], { uvScale: 5 });
      b.box([-0.2, 0.0, -0.15], [0.2, 0.04, 0.15], { uvScale: 5 });
      b.box([-0.055, 0.2, -0.03], [0.055, 0.215, 0.03], { uvScale: 5 });
    });
    const red = boxBuilder((b) => {
      b.box([-0.02, 0.2, -0.09], [0.02, 0.212, 0.09], { uvScale: 5 });
      b.box([-0.09, 0.2, -0.02], [0.09, 0.212, 0.02], { uvScale: 5 });
      b.box([-0.02, 0.08, -0.146], [0.02, 0.13, -0.14], { uvScale: 5 });
      b.box([-0.065, 0.095, -0.146], [0.065, 0.115, -0.14], { uvScale: 5 });
    });
    this.medParts = [
      { mat: 'medkit_white', builder: white },
      { mat: 'medkit_red', builder: red },
    ];
    // ammo box: olive crate with dark lid bands and a glowing cyan strip
    const olive = boxBuilder((b) => {
      b.box([-0.22, 0, -0.14], [0.22, 0.26, 0.14], { uvScale: 4 });
      b.box([-0.235, 0.2, -0.155], [0.235, 0.27, 0.155], { uvScale: 4 });
      b.box([-0.08, 0.27, -0.022], [0.08, 0.285, 0.022], { uvScale: 5 });
    });
    const strip = boxBuilder((b) => {
      b.box([-0.16, 0.09, -0.146], [0.16, 0.115, -0.14], { uvScale: 3 });
      b.box([-0.16, 0.09, 0.14], [0.16, 0.115, 0.146], { uvScale: 3 });
    });
    const band = boxBuilder((b) => {
      b.box([-0.225, 0.115, -0.145], [0.225, 0.17, 0.145], { uvScale: 4 });
    });
    this.ammoParts = [
      { mat: 'ammo_olive', builder: olive },
      { mat: 'gun_polymer', builder: band },
      { mat: 'emit_cyan', builder: strip },
    ];
  }

  reset() {
    this.items = DEFS.map((d, i) => ({ type: d.type, pos: [...d.pos], taken: false, phase: i * 1.7 }));
    this.message = '';
    this.messageT = 0;
  }

  notify(msg, color) {
    this.message = msg;
    this.messageColor = color;
    this.messageT = 2.2;
  }

  update(dt, time) {
    this.messageT = Math.max(0, this.messageT - dt);
    const p = this.player;
    if (p.dead) return;
    for (const it of this.items) {
      if (it.taken) continue;
      const dx = p.pos[0] - it.pos[0], dz = p.pos[2] - it.pos[2], dy = p.pos[1] - it.pos[1];
      if (dx * dx + dz * dz > 1.2 * 1.2 || Math.abs(dy) > 1.6) continue;
      if (it.type === 'medkit') {
        if (p.health >= p.maxHealth - 0.5) continue;
        const heal = Math.min(40, p.maxHealth - p.health);
        p.health += heal;
        it.taken = true;
        this.notify('+' + Math.round(heal) + ' VITALS', '#9dffc0');
        if (this.audio) this.audio.pickup('medkit');
      } else if (it.type === 'ammo') {
        const maxReserve = 240;
        if (this.weapon.reserve >= maxReserve) continue;
        const add = Math.min(60, maxReserve - this.weapon.reserve);
        this.weapon.reserve += add;
        it.taken = true;
        this.notify('+' + add + ' ROUNDS', '#7fd8ff');
        if (this.audio) this.audio.pickup('ammo');
      }
    }
  }

  build(camera, renderer, time) {
    for (const it of this.items) {
      if (it.taken) continue;
      const bob = Math.sin(time * 1.6 + it.phase) * 0.05;
      const spin = time * 0.9 + it.phase;
      const m = m4.multiply(m4.translate(it.pos[0], it.pos[1] + 0.42 + bob, it.pos[2]), m4.rotY(spin));
      const parts = it.type === 'medkit' ? this.medParts : this.ammoParts;
      for (const part of parts) {
        const b = part.builder.clone();
        b.transform(m);
        renderer.addDynamic(part.mat, b);
      }
    }
  }
}
