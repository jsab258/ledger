// Everybody else on the street while it goes on. Other people's cars pull in for the blue lamp; walkers stop at the kerb, freeze, jump clear, and look after it.
// Cars: traffic.js Movers are nudged through the fields they read anyway. Walkers: `wish` says for each what he would do now; a body (people.js, or the test's stick men) does it.
import { clamp, wrap, hyp } from './small.js';
const { abs, max, min, sin, cos, atan2 } = Math;

export class Folk {
  constructor(chase) { this.C = chase; this.R = chase.R.folk; this.wish = new Map(); this.s = { mem: {}, t: 0, pulled: 0, froze: 0, jumped: 0, pointed: 0 }; }
  save() { return JSON.parse(JSON.stringify({ s: this.s, wish: [...this.wish] })); } load(o) { o = JSON.parse(JSON.stringify(o)); this.s = o.s; this.wish = new Map(o.wish); }

  // ---- cars
  traffic(ctx) {
    const R = this.R; for (const m of ctx.traffic || []) { if (m.gone || m.state !== 'drive' || !m.round) continue; let b = null, bd = R.pull * 2; for (const p of this.C.cars) { if (p.gone || !p.siren) continue; const d = hyp(p.x - m.x, p.z - m.z), on = (m.x - p.x) * sin(p.yaw) + (m.z - p.z) * cos(p.yaw); if (d < bd && on > -4) { bd = d; b = p; } } const k = 'pull' + m.no, X = b ? this.crossing(m) : null; if (b && bd > R.pull && !(X === 'before' || X === 'in' && abs(m.v || 0) < 2.2)) b = null;
      if (!b) { this.s.mem[k] = 0; continue; } if (!this.s.mem[k]) { this.s.mem[k] = 1; this.s.pulled++; } if (!m.round.some(r => r.ref === 'blue')) m.round.push({ ref: 'blue', i0: m.i + 2, i1: m.i + 34, need: -R.pullBy }); if (X === 'in') { if (abs(m.v || 0) < 2.2) m.vWant = 0; continue; } /* he does not stop in the middle of a crossing, he clears it; but he does not set off across one either */ m.vWant = min(m.vWant, bd < R.pull * .55 || X === 'before' ? 0 : R.pullPace); m.most = max(m.most || 0, 3); m.brake = true; }
  }

  /** is he in a crossing, or about to drive into one */
  crossing(m) { const S = sin(m.yaw), K = cos(m.yaw); for (const n of this.C.net.nodes) { if (n.out.length < 3) continue; const dx = n.x - m.x, dz = n.z - m.z; if (abs(dx) > 18 || abs(dz) > 18) continue; const on = dx * S + dz * K, off = abs(dx * K - dz * S); if (off > 5) continue; if (on < 5.5 && on > -8) return 'in'; if (on >= 5.5 && on < 15) return 'before'; } return null; }

  // ---- walkers, five times a second
  step(dt, ctx) {
    const s = this.s, C = this.C, R = this.R; s.t += dt; if (s.t < .2) return; const T = s.t; s.t = 0; const L = ctx.people || []; if (!L.length) return; const cars = []; if (!C.him.man) cars.push(this.of(ctx.car, C.H.car.dims, 'his')); for (const p of C.cars) if (!p.gone) cars.push({ ...this.of(p.car, C.H.car.dims, p.id), yaw: p.car.yaw, blue: p.blue }); const on = C.s.phase === 'chase' || C.s.phase === 'signal';
    for (const p of L) {
      if (p.down) { this.wish.delete(p.id); continue; } const m = s.mem['w' + p.id] ??= { after: 0, frozen: 0 }; m.after = max(0, m.after - T); m.frozen = max(0, m.frozen - T); let w = null, soon = 9, road = C.L.kerbDist ? C.L.kerbDist(p.x, p.z) < .1 : C.net.near(p.x, p.z, {}).off < 0;
      for (const c of cars) { const v = hyp(c.vx, c.vz), dx = p.x - c.x, dz = p.z - c.z, d = hyp(dx, dz); if (v < 2.2 && c.blue && d < 9 && !w) { const S = sin(c.yaw), K = cos(c.yaw), on = dx * S + dz * K, off = dx * K - dz * S; if (on > 0 && on < c.front + 5 && abs(off) < c.half + .9) { const g = off >= 0 ? 1 : -1; w = { mode: 'aside', dx: K * g, dz: -S * g, x: c.x, z: c.z, secs: .6 }; } continue; } /* the panda stands and wants to get on, and he is before its bonnet: he steps aside */ if (v < 2.2 || d > 45) continue; const ux = c.vx / v, uz = c.vz / v, ahead = dx * ux + dz * uz, side = dx * uz - dz * ux; /* + = he stands left of its way */ const t = (ahead - c.front) / v; if (ahead < -1) { if (d < 22 && on && v > 7) { m.after = max(m.after, R.lookAfter); m.ax = c.x; m.az = c.z; m.ref = c.id; } continue; } const gap = abs(side) - c.half - .3;
        if (t < R.jump && gap < .75 && t < soon) { soon = t; const g = side >= 0 ? 1 : -1; w = { mode: 'jump', dx: uz * g, dz: -ux * g, x: c.x, z: c.z, secs: .8 }; } else if (t < 3.2 && gap < 3.4 && road && !w && v > 6) { w = { mode: 'freeze', x: c.x, z: c.z, secs: .7 }; } else if (!w && !road && t < 4 && gap < 6 && on && v > 6) w = { mode: 'wait', x: c.x, z: c.z, secs: .8 }; }
      if (!w) { let near = null, nd = R.hearSiren; for (const q of C.cars) if (!q.gone && q.siren) { const d = hyp(q.x - p.x, q.z - p.z); if (d < nd) { nd = d; near = q; } } if (m.after > 0) { const c = cars.find(c => c.id === m.ref); w = { mode: 'after', x: c?.x ?? m.ax, z: c?.z ?? m.az, secs: m.after }; if (!m.told && ['chase', 'search'].includes(C.s.phase) && this.point(p, m)) w.mode = 'point'; } else if (near && m.saw?.man && !m.told && ['chase', 'search'].includes(C.s.phase) && this.point(p, m)) w = { mode: 'point', x: m.saw.x, z: m.saw.z, secs: 2 }; else if (near) w = { mode: road ? 'hurry' : nd < 45 ? 'wait' : 'look', x: near.x, z: near.z, secs: .5 }; else m.told = false; }
      const was = this.wish.get(p.id)?.mode; if (w) { if (w.mode === 'freeze' && was !== 'freeze') s.froze++; if (w.mode === 'jump' && was !== 'jump') { s.jumped++; C.cue('gasp', { x: p.x, z: p.z, y: 1.6, strength: .5, reach: 20, id: p.id }); } this.wish.set(p.id, w); } else this.wish.delete(p.id);
    }
  }
  of(c, d, id) { return { id, x: c.x, z: c.z, vx: c.vx, vz: c.vz, half: d.half, front: d.front }; }
  /** a passer-by who saw which way he went shows it to a panda that has lost him: only what he saw himself, only when it comes near */
  point(p, m) {
    const C = this.C, s = C.s; for (const c of C.crews) { if (c.car.gone || c.s.seenT < 2.5 || !['chase', 'search'].includes(c.s.role)) continue; const d = hyp(c.car.x - p.x, c.car.z - p.z); if (d > 24) continue; if (m.ref !== 'his' && !m.saw) return false; const at = m.saw; if (!at || s.t - at.t > (at.man ? 90 : 14)) return false; /* somebody who runs away from a car he has just left is remembered longer than a car that went by */ m.told = true; this.s.pointed++; c.told({ x: at.x, z: at.z, vx: at.vx, vz: at.vz, wide: 14, t: at.t, man: at.man }, s.t, 'told'); C.cue('shout', { x: p.x, z: p.z, y: 1.6, line: 'passer_way', text: 'He went down there! Down there, look!', who: 'passer', id: p.id, strength: .7, reach: 35 }); return true; } return false;
  }
  /** called with every bystander who has Frank in sight: he can only point where he saw him go */
  noted(id, h, t) { const m = this.s.mem['w' + id] ??= { after: 0, frozen: 0 }; m.saw = { x: h.x, z: h.z, vx: h.vx, vz: h.vz, t, man: !!h.man }; }
  /** for people.js of the game: turns heads and shoulders of its passers-by; walking and jumping it does by itself */
  toGame(list) { for (const p of list) { const w = this.wish.get(p.id ?? p.i); if (!w || !p.look) continue; if (['after', 'point', 'look', 'wait'].includes(w.mode)) p.look(w.x, 1.1, w.z, .5); if (w.mode === 'wait' || w.mode === 'freeze') p.pause = max(p.pause || 0, .5); } }
}
