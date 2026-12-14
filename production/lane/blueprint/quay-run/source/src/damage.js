// Damage by impact speed, for any car. Pure logic: nothing is drawn or sounded here.
//
// What counts is the closing speed along the contact at first touch:
//   under 5 mph           nothing, a bump
//   5 to 15 mph           dents; lamps may break
//   15 to about 35 mph    panels crumple, the steering pulls to one side, the engine may smoke
//   about 35 mph and over the car will not drive on
// Enough smaller hits add up to the same end: a dent costs 1 point, a crumple 3, and at 8 points the car is done.
// So a chase survives a few scrapes and dents, and one big hit ends it.
import { clamp, clamp01 } from './util.js';

export const STAGE = { NONE: 0, DENT: 1, CRUMPLE: 2, WRECK: 3 };
export const STAGE_NAME = ['no damage', 'dented', 'crumpled', 'will not drive on'];
export const STAGE_MPH = [5, 15, 35];
export const WRECK_POINTS = 8;
export function stageOf(mph) { return mph < STAGE_MPH[0] ? 0 : mph < STAGE_MPH[1] ? 1 : mph < STAGE_MPH[2] ? 2 : 3; }
// How deep the body is pushed in where it was hit, metres, for the picture.
export function dentDepth(mph) { const s = stageOf(mph); return s === 0 ? 0 : s === 1 ? 0.012 + 0.02 * clamp01((mph - 5) / 10) : s === 2 ? 0.04 + 0.03 * clamp01((mph - 15) / 20) : 0.075; }

export class Damage {
  constructor() { this.reset(); }
  reset() {
    this.points = 0; this.worst = 0; this.count = [0, 0, 0, 0];
    this.pull = 0;          // steering pull, radians at the road wheels, + to the left
    this.power = 1;         // share of engine power left
    this.smoke = 0;         // 0 none, up to 1 thick
    this.dead = false;      // will not drive on
    this.last = 0; this.lastMph = 0;
  }
  // One impact. mph: closing speed along the contact at first touch. lx, lz: where on the car it landed, in metres
  // from the car's centre (+ left, + forward). Returns the stage of this impact.
  hit(mph, lx = 0, lz = 0) {
    const st = stageOf(mph); this.count[st]++; this.last = st; this.lastMph = mph;
    if (st === 0) return 0;
    if (st > this.worst) this.worst = st;
    this.points += st === 1 ? 1 : st === 2 ? 3 : WRECK_POINTS;
    if (st >= 2) {
      // a crumpled corner bends the steering toward the side that was hit; a hit square on the nose or tail bends it a little either way
      const side = Math.abs(lx) > 0.25 ? Math.sign(lx) : (this.count[2] + this.count[3]) % 2 ? 1 : -1;
      this.pull = clamp(this.pull + side * (0.012 + 0.01 * clamp01((mph - 15) / 20)), -0.045, 0.045);
      // the nose took it: the engine loses some power, and smokes after a hard one or a second one
      if (lz > 0.8) { this.power = Math.max(0.6, this.power - 0.12); if (this.power < 0.8 || mph > 25) this.smoke = Math.max(this.smoke, 0.5); }
    }
    if (st === 3 || this.points >= WRECK_POINTS) { this.dead = true; this.power = 0; this.smoke = 1; }
    return st;
  }
}
