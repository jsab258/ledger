// Eyes and ears. This is the ONLY file that is given the truth about where Frank is. Everything the police do rests on what comes out of here:
// a look { x, z, yaw, vx, vz, ... } or null, a noise { x, z (about), how } or null. mind.js never sees the player's car.
import { clamp, wrap, hyp, smooth } from './small.js';
const { abs, sin, cos, atan2, min, max } = Math;
export const RUNGS = ['nothing', 'a noise', 'a shape', 'a mark', 'a face', 'known']; // the evening's own ladder (rules/senses.js)

export class Senses {
  /** ray(ax, ay, az, bx, by, bz, r) = share of the way that is free (Collide.ray); height(x, z); light(x, z) 0..1 (1 = day); night() 0..1 */
  constructor({ ray, height, light, night, rules }) { Object.assign(this, { ray, height, light, night, R: rules }); }
  /** share of a car (or a man) that can be made out from an eye: three points on it, 0..1 */
  open(ex, ey, ez, t) { const y = t.y + (t.man ? 1.5 : 1.22); if (t.man) return this.ray(ex, ey, ez, t.x, y, t.z, .02) > .995 ? 1 : 0; const s = sin(t.yaw), c = cos(t.yaw); let n = 0; for (const f of [0, 1.7, -1.8]) { const x = t.x + s * f, z = t.z + c * f; if (this.ray(ex, ey, ez, x, y - abs(f) * .1, z, .02) > .995) n++; } return n / 3; }
  /** how far off he can be made out. looked for: somebody already watches this car */
  range(t, held, lost = false) {
    const S = this.R.sight, L = this.light(t.x, t.z), day = L > .9 ? 1 : 0; if (lost && !t.man) { if (!t.lamps && hyp(t.vx, t.vz) < .4) return S.parked[day]; /* a dark car that stands is one of many parked cars: to know it they have to be near */ return min(S.again[day], this.range(t, held)); /* once lost, two lamps across the water are anybody's */ }
    const dark = 1 - smooth(.55, .95, L), own = (S.darkBase + S.darkLight * Math.pow(L, S.power)) * (t.man ? 1 : S.carTimes);
    if (!held) { const k = S.spot * (hyp(t.vx, t.vz) > S.fastFrom ? S.fastTimes : 1); return min(k, t.lamps && !t.man ? k : own); } // a car that goes far too fast is noticed from further off
    if (t.man) return min(own * 1.6, 70 + 60 * (1 - dark)); return (1 - dark) * S.hold + dark * (t.lamps ? S.holdLamps : own * 1.4);
  }
  /**
   * One pair of eyes. eye = { x, y, z, yaw (where the body faces), gaze (where he looks, world), gazeHalf, front }, held: he is after him already.
   * Gives null or what he makes out: place, movement, how much of him, the light, whether the plate and the face could be read from there.
   */
  look(eye, t, held = false, lost = false) {
    const S = this.R.sight, dx = t.x - eye.x, dz = t.z - eye.z, d = hyp(dx, dz), to = atan2(dx, dz); if (d > this.range(t, held, lost)) return null;
    const ahead = abs(wrap(to - eye.yaw)), side = abs(wrap(to - (eye.gaze ?? eye.yaw))); const mirror = eye.lamps && d < S.mirror && ahead > 2.6; /* straight behind them: in the mirror. A driver looks into it on an ordinary round too */ if (d > S.close && ahead > (eye.front ?? S.front) && side > (eye.half ?? S.half) && !mirror) return null;
    const open = this.open(eye.x, eye.y, eye.z, t); if (open < .3) return null; const L = this.light(t.x, t.z), lit = max(L, eye.lamps && d < 26 && ahead < .5 ? .85 : 0);
    const from = wrap(atan2(-dx, -dz) - t.yaw), end = min(abs(from), Math.PI - abs(from)); // 0: straight before or behind him, where the plates are
    return { x: t.x, z: t.z, yaw: t.yaw, vx: t.vx, vz: t.vz, d, open, man: !!t.man, lamps: !!t.lamps, brake: !!t.brake, plate: !t.man && d < S.plate * clamp(lit / S.plateLight, .3, 1) && lit > .3 && end < .75 && lit >= S.plateLight * .6, behind: abs(from) > Math.PI / 2, face: this.facing(d, lit, from, t), light: lit };
  }
  /** can his face be made out from there: 0 no, else how quickly */
  facing(d, lit, from, t) { const S = this.R.sight; if (d > S.face * lit) return 0; if (t.man) return abs(from) < 1.4 ? 1 : 0; return abs(from) < 2.0 ? (d < 5 && lit > .3 ? S.inCar[0] : S.inCar[1]) : 0; }
  /** what somebody hears of him: { x, z (about where), d, how } or null. noise: { kind, reach } */
  hear(ear, src, reach, luck) { const H = this.R.hear, r = reach * (1 + (H.night - 1) * this.night()) * (ear.deaf ? H.ownSiren : 1), dx = src.x - ear.x, dz = src.z - ear.z, d = hyp(dx, dz); if (d > r) return null; const w = H.wrong * d, a = atan2(dx, dz) + luck.bell() * .12, e = max(2, d + luck.bell() * w); return { x: ear.x + sin(a) * e, z: ear.z + cos(a) * e, d, wide: 4 + w }; }
  /** which rung of the ladder a bystander reaches with a man or a car (evening: 35, 18, 8, 25 m, by light) */
  rung(d, light, { car = false, knows = false, turned = false } = {}) { const r = m => m * light; let n = 0; if (d <= r(car ? 60 : 35)) n = 2; if (d <= r(car ? 40 : 18)) n = 3; if (!turned && d <= r(8) * (car ? .75 : 1)) n = 4; if (!turned && knows && d <= r(25) * (car ? .5 : 1)) n = 5; return n; }
}
