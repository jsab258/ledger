// game.js - one try in the yard: who is there, what is heard, what a shot does to things and people. Runs without any picture.
import { N } from './num.js';
import { rng, hyp, clamp } from './util.js';
import { makeMap, placeName } from './map.js';
import { Place } from './geom.js';
import { fire } from './shot.js';
import { Frank } from './frank.js';

let MAP = null, PLACE = null;
export class Game {
  constructor(o = {}) {
    this.o = o; this.seed = o.seed ?? 1; this.R = rng(this.seed); this.map = MAP ||= makeMap(); this.place = PLACE ||= new Place(MAP); this.t = 0; this.ev = []; this.men = []; this.props = []; this.over = null; this.scene = o.scene || 'range'; const s = o.at || { x: 27, z: 2.7, yaw: -Math.PI / 2 }; this.frank = new Frank(this, s);
    this.w = { place: this.place, bodies: [this.frank], props: this.props, R: this.R, wet: this.map.wet, floor: this.map.floor };
  }
  step(h) { const dt = 1 / N.clock.hz; this.ev.length = 0; this.t += dt; this.frank.step(dt, h); for (const m of this.men) m.step(dt); return this.ev; }
  say2(kind, o) { this.ev.push({ kind, t: this.t, ...o }); }
  gunSound(who, k, n) { this.ev.push({ kind: 'gun', what: k, n, who, x: who.x, z: who.z, y: 1.2, gun: who.gun }); }
  shot(who, o, d, kind, muzzle) { const s = fire(this.w, o, d, kind, who); s.muzzle = muzzle || o; this.ev.push({ kind: 'shot', who, s, gun: kind, x: s.muzzle[0], y: s.muzzle[1], z: s.muzzle[2] }); return s; }
}
export { placeName };
