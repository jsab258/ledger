// How large a brick is. The pictures of the game's wall pack are laid at a course of 67 to 77 mm (v3_walls.json, metres a tile divided by the courses in the picture, counted on 24 December 2026);
// Measured on photographs: 85 to 88 mm a course and 216 to 224 mm a brick with its joint in Levenshulme, 1994 (production/research/phase5-procedural/TERRACE-KIT-TABLE-2026-10-29.md), 79 to 81 mm a course in Hull (the session on the owner's PC, 24 December). 82.5 mm lies between them: four courses to 13 inches.
// The session on the PC sets the same size in a file of its own, hook/sizes.js. Where that file is, leave this one out (JOIN.md, top).
// `course` in spec.js never changed what one sees: it only shifts the picture. What one sees is set here. No three.js, no new picture: the picture is laid a little higher and a little shorter.
import { Frame, LAYER } from '../world/kit.js';
/** courses in one tile of each picture, and the length of a stretcher with its joint as the pack lays it, in metres */
export const PICTURE = { brick_a: [28, .236], brick_b: [36, .225], brick_c: [32, .282], brick_d: [24, .239], brick_e: [30, .264], brick_dark: [22, .211], brick_paint: [22, .232], brick_worn: [20, .225], brick_buff: [28, .223], brick_f: [14, .211] };
/** what it should be: 82.5 mm by 220 to 225 for everything before 1919; the house of 1952 (brick_buff) has the smaller brick of its time, 75 mm (judgement: no photograph measured) */
export const COURSE = { brick_buff: .075 }, OLD = .0825, LONG = .222;
/** [along the brick, up the wall]: how much larger than the pack lays it. Never squeezed by more than 15 in 100, or the joints look wrong */
export const stretch = (name, metres) => { const [rows, long] = PICTURE[name]; return [Math.max(.85, Math.min(1.1, LONG / long)), (COURSE[name] ?? OLD) / (metres / rows)]; };
let K = null; const table = SCALE => { K = []; for (const n of Object.keys(PICTURE)) if (LAYER[n] !== undefined) K[LAYER[n]] = stretch(n, SCALE[LAYER[n]]); };
/** a Frame of the game that lays brick at its true size. Everything else is the game's own */
export class HookFrame extends Frame {
  at(u, v, w, turn = 0) { return new HookFrame(this.b, this.g, this.x + this.rx * u + this.nx * w, this.y + v, this.z + this.rz * u + this.nz * w, this.yaw + turn, this.gy); }
  face(q, n, uv, m, ao) { const k = K && K[m.l]; return super.face(q, n, k && !m.raw ? uv.map(([a, b]) => m.r ? [a / k[1], b / k[0]] : [a / k[0], b / k[1]]) : uv, m, ao); }
}
/** called once before the first wall */
export const trueBricks = SCALE => table(SCALE);
