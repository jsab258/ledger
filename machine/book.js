// The phrase book: which stretches of which recordings show what. Times in seconds of the recording as it lies in ref/;
// ten groups run at double speed there: at the end of this file their times are doubled, as clips.js stretches them.
//   from..to  the stretch;  set  the hand sets out;  on  it is there;  off  it leaves;  home  it is back.  hands: L, R or B (both), as recorded; everything can be mirrored.
export const REACH = [
  // forward at chest height, standing, out and back in one go
  { src: '15_06', hands: 'B', from: .35, set: .72, on: 1.48, off: 1.82, home: 2.45, to: 2.95 },
  { src: '15_06', hands: 'B', from: 5.0, set: 5.35, on: 6.3, off: 6.62, home: 7.3, to: 7.75 },
  { src: '15_06', hands: 'B', from: 7.45, set: 7.85, on: 8.68, off: 8.85, home: 9.6, to: 10.0 },
  { src: '15_06', hands: 'B', from: 9.75, set: 10.15, on: 11.1, off: 11.4, home: 12.1, to: 12.55 },
  { src: '15_06', hands: 'B', from: 12.25, set: 12.65, on: 13.6, off: 13.85, home: 14.5, to: 14.9 },
  { src: '15_06', hands: 'B', from: 14.85, set: 15.3, on: 16.1, off: 16.3, home: 16.95, to: 17.4 },
  // high, flat feet and on the toes
  { src: '15_07', hands: 'B', from: .7, set: 1.2, on: 2.1, off: 2.5, home: 3.25, to: 3.75 },
  { src: '15_07', hands: 'B', from: 3.3, set: 3.75, on: 4.85, off: 5.15, home: 6.0, to: 6.4 },
  { src: '15_07', hands: 'B', from: 6.05, set: 6.4, on: 7.4, off: 7.9, home: 8.65, to: 9.2 },
  { src: '15_07', hands: 'B', from: 9.1, set: 9.5, on: 10.5, off: 10.6, home: 11.35, to: 11.75, toes: 1 },
  { src: '15_07', hands: 'B', from: 11.35, set: 11.7, on: 12.75, off: 12.95, home: 13.75, to: 14.1, toes: 1 },
  { src: '15_07', hands: 'B', from: 13.75, set: 14.1, on: 15.15, off: 15.35, home: 16.2, to: 16.55, toes: 1 },
  { src: '15_07', hands: 'B', from: 16.15, set: 16.5, on: 17.5, off: 17.75, home: 18.55, to: 19.1, toes: 1 },
  // out only, and the hands stay there until 'end': a way back is taken from LEAVE. Feet where they are:
  { src: '79_76', hands: 'B', from: .2, set: .68, on: 1.1, end: 2.3, up: 1, stays: 9.2 },
  { src: '33_01b', hands: 'B', from: 2.0, set: 2.3, on: 2.66, end: 2.72, up: 1 },
  { src: '33_01b', hands: 'B', from: 15.85, set: 16.12, on: 16.44, end: 16.5, up: 1 },
  { src: '80_01', hands: 'B', from: .25, set: .72, on: 1.22, end: 1.36, up: 1, stays: 6.15 },
  { src: '79_20', hands: 'B', from: .6, set: .95, on: 1.38, end: 1.6, up: 1, stays: 5.3 },
  { src: '81_10', hands: 'B', from: .9, set: 1.62, on: 2.3, end: 2.9, up: 1, step: 1, stays: 12.62 },
  { src: '79_36', hands: 'R', from: .3, set: .95, on: 1.5, end: 1.56, up: 1, stays: 3.56 },
  { src: '80_25', hands: 'L', from: .9, set: 1.62, on: 2.17, end: 2.4, up: 1, stays: 7.7 },
  // and with a step or some steps in
  { src: '62_19', hands: 'B', from: 0, set: 1.0, on: 1.6, end: 2.1, step: 1, up: 1 },
  { src: '62_10', hands: 'B', from: 0, set: .78, on: 1.5, end: 2.6, step: 1 },
  { src: '62_07', hands: 'B', from: 0, set: 1.1, on: 1.92, end: 3.0, step: 1 },
  { src: '62_03', hands: 'B', from: 1.3, set: 2.3, on: 2.8, end: 3.0, step: 1 },
  { src: '82_16', hands: 'R', from: 0, set: .5, on: 1.55, end: 2.8, step: 1, up: 1 },
  { src: '22_04b', hands: 'R', from: 0, set: .15, on: .95, end: 1.7, step: 1, up: 1, walk: 1 },
  // one hand, up to the ear or down from it
  { src: '79_36', hands: 'R', from: .3, set: .95, on: 1.5, off: 1.56, home: 2.05, to: 2.9, ends: 'ear' },
  { src: '80_25', hands: 'L', from: .9, set: 1.62, on: 2.15, off: 2.45, home: 2.8, to: 4.4, ends: 'ear' },
  { src: '80_25', hands: 'L', from: 6.2, set: 7.2, on: 7.78, off: 7.86, home: 8.35, to: 9.2, starts: 'ear' },
  { src: '22_13a', hands: 'L', from: 1.45, set: 1.66, on: 2.3, off: 2.68, home: 3.22, to: 4.7, offer: 1 },
  { src: '22_13b', hands: 'R', from: .5, set: 1.72, on: 2.28, off: 2.7, home: 3.3, to: 4.2, offer: 1 },
  // down to the floor or to something low
  { src: '26_09', hands: 'R', from: .25, set: .55, on: 2.18, off: 2.42, home: 3.55, to: 5.4, low: 1 },
  { src: '26_10', hands: 'B', from: .3, set: .7, on: 2.2, off: 2.52, home: 3.75, to: 4.55, low: 1, load: 1 },
  { src: '115_01', hands: 'B', from: 0, set: .55, on: 1.08, off: 1.27, home: 1.85, to: 2.15, low: 1, bow: 1, load: 1 },
  { src: '115_06', hands: 'B', from: .1, set: .4, on: .78, off: .86, home: 1.4, to: 1.62, low: 1, load: 1 },
  { src: '143_11', hands: 'B', from: 1.3, set: 1.72, on: 2.08, off: 2.22, home: 2.46, to: 2.48, low: 1, load: 1, step: 1 },
  { src: '143_11', hands: 'B', from: 3.55, set: 3.8, on: 4.2, off: 4.42, home: 4.7, to: 5.2, low: 1, load: 1, step: 1 },
  { src: '143_13', hands: 'B', from: .35, set: .7, on: 1.08, off: 1.2, home: 1.48, to: 1.52, low: 1, load: 1, step: 1 },
  { src: '143_13', hands: 'B', from: 2.85, set: 3.05, on: 3.45, off: 3.7, home: 4.05, to: 4.6, low: 1, load: 1, step: 1 },
  { src: '143_10', hands: 'L', from: .8, set: 1.1, on: 1.5, off: 1.54, home: 1.78, to: 1.82, low: 1, step: 1 },
  { src: '143_10', hands: 'L', from: 2.75, set: 2.97, on: 3.3, off: 3.34, home: 3.6, to: 4.4, low: 1, step: 1 },
  { src: '70_04', hands: 'R', from: .9, set: 1.4, on: 2.15, off: 2.4, home: 3.1, to: 3.9, low: 1, aside: 1 },
  { src: '70_04', hands: 'R', from: 10.6, set: 11.1, on: 12.25, off: 12.55, home: 13.4, to: 13.9, low: 1, aside: 1 } ];
// walks with a load: from standing to standing, most of them with a turn
export const WALK = { two: [{ src: '143_11', from: 2.5, to: 3.82 }, { src: '143_13', from: 1.5, to: 3.05 }, { src: '62_20', from: 3.45, to: 4.7 }], one: [{ src: '143_10', from: 1.8, to: 2.95, hands: 'L' }, { src: '70_01', from: 2.95, to: 5.15, hands: 'L', pace: 1.22 }, { src: '70_01', from: 2.2, to: 4.4, hands: 'L', pace: 1.22 }, { src: '70_01', from: 2.55, to: 4.75, hands: 'L', pace: 1.22 }, { src: '70_01', from: 3.3, to: 5.5, hands: 'L', pace: 1.22 }] };
// from standing into walking: 'go' the first step begins, any time from 'a' to 'b' may be the seam
export const WALKIN = [{ src: '143_10', from: .1, a: .5, b: .98 }, { src: '143_11', from: .65, a: 1.05, b: 1.6 }, { src: '86_09', from: 0, a: .8, b: 3.3 }];
// from a fast step into standing: any time from 'a' to 'b' may be the seam. Sideways, backwards, forwards
export const STOP = [{ src: '56_04', a: 15.95, b: 16.4, to: 17.7 }, { src: '143_20', a: 3.17, b: 3.42, to: 3.75 }, { src: '56_06', a: 14.05, b: 15.0, to: 16.2 }, { src: '56_08', a: 14.55, b: 15.45, to: 16.8 }, { src: '62_10', a: .8, b: 1.2, to: 1.65 }, { src: '41_08', a: 15.0, b: 16.0, to: 17.2 }, { src: '86_01', a: 2.8, b: 3.6, to: 4.6 }];
// heavy things pushed and pulled along the ground; on: the hands are there; go: it moves; off: the hands let go
export const SHIFT = { push: [{ src: '82_06', from: .35, set: .6, on: 1.62, go: 2.0, off: 8.35, to: 9.0 }, { src: '81_05', from: .5, set: .75, on: 1.55, go: 2.0, off: 10.45, to: 11.35 }, { src: '81_06', from: .3, set: .5, on: 1.5, go: 1.9, off: 10.1, to: 10.55 }], walk: [{ from: 2.4, to: 4.75 }, { from: 2.75, to: 5.3 }, { from: 7.5, to: 10.0 }, { from: 8.35, to: 11.0 }], pull: [{ src: '81_07', from: 0, set: .3, on: .98, cut: 1.0, again: 2.95, go: 2.2, off: 9.55, to: 9.95 }] };
// ways back from a thing: the hands go home, the feet stay, or step back, or turn away
export const LEAVE = {
  stay: [{ src: '79_76', from: 9.2, off: 9.32, home: 9.68, to: 10.4, hands: 'B' }, { src: '79_20', from: 5.3, off: 5.42, home: 5.83, to: 6.2, hands: 'B' }, { src: '81_10', from: 12.62, off: 12.78, home: 13.2, to: 13.34, hands: 'B' }, { src: '80_01', from: 6.15, off: 6.27, home: 6.62, to: 7.05, hands: 'B' }, { src: '79_36', from: 3.56, off: 3.68, home: 4.15, to: 4.3, hands: 'R' }, { src: '80_25', from: 7.7, off: 7.86, home: 8.35, to: 9.2, hands: 'L' }],
  back: [{ src: '62_18', from: 3.5, off: 3.62, home: 3.95, to: 4.72, hands: 'B' }, { src: '62_20', from: 6.95, off: 7.06, home: 7.42, to: 8.03, hands: 'B' }, { src: '62_19', from: 4.3, off: 4.4, home: 4.72, to: 5.5, hands: 'B' }, { src: '62_01', from: 7.55, off: 7.66, home: 8.05, to: 9.0, hands: 'B' }],
  turn: [{ src: '62_13', from: 9.2, off: 9.3, home: 9.75, to: 10.5, hands: 'B' }, { src: '62_03', from: 10.3, off: 10.42, home: 10.8, to: 11.48, hands: 'B' }] };
// calm stretches: standing and sitting
export const STAND = [['18_08a', 1.95, 9.8], ['40_10', .1, 4.5], ['22_13a', 4.75, 7.6], ['26_09', 3.7, 6.1], ['56_06', .1, 2.4], ['18_08a', 13.9, 16.3], ['56_08', 0, 2.2], ['56_02', 6.7, 8.5], ['111_06', 10.85, 12.65], ['22_07b', .85, 2.5], ['22_15a', 2.55, 4.1], ['80_25', 0, 1.7], ['80_08', 0, 1.5], ['79_73', 5.85, 7.35], ['139_29', 0, 1.3], ['80_48', 0, 1.3], ['80_48', 8.27, 9.5], ['80_25', 8.25, 9.15], ['79_12', 7.67, 8.5], ['33_01b', 6.67, 7.45]];
export const SIT = [['18_12a', 2.9, 10.0], ['13_04', 13.2, 17.8], ['13_04', 4.8, 7.6], ['18_12b', 6.7, 8.6], ['113_15', 2.9, 4.35]];
// steps from standing to standing: metres forward and to the left, seconds
export const STEP = {
  back: [{ src: '62_18', from: 3.72, to: 4.7, m: -.48 }, { src: '62_07', from: 8.13, to: 9.15, m: -.38 }, { src: '62_03', from: .13, to: 1.25, m: -.41 }, { src: '62_19', from: 4.36, to: 5.13, m: -.41 }, { src: '143_24', from: 5.18, to: 5.98, m: -.5 }],
  forth: [{ src: '62_19', from: .65, to: 1.62, m: .47 }, { src: '62_10', from: .4, to: 1.2, m: .5 }, { src: '62_07', from: .7, to: 1.66, m: .55 }, { src: '62_03', from: 1.3, to: 2.45, m: .77 }, { src: '18_01a', from: .05, to: .95, m: .5 }, { src: '18_05a', from: .05, to: .85, m: .65 }],
  left: [{ src: '56_03', from: 4.38, to: 5.25, m: .2 }, { src: '56_04', from: 8.0, to: 8.95, m: .31 }], right: [{ src: '13_20', from: 11.72, to: 12.5, m: -.19 }, { src: '56_06', from: 15.8, to: 16.95, m: -.29 }] };
// sitting down and getting up. seat: height of the hip joint when seated over that when standing
export const SEAT = { down: [{ src: '75_18', from: 0, to: 1.35, on: .68 }, { src: '113_15', from: 0.3, to: 4.3, on: 2.45, walk: 1 }, { src: '143_18', from: .2, to: 2.2, on: 1.45 }, { src: '143_18', from: 3.0, to: 4.75, on: 4.1 }], up: [{ src: '75_18', from: 1.05, to: 2.5, off: 1.55 }, { src: '111_09', from: .4, to: 6.5, off: 3.0 }, { src: '113_15', from: 3.0, to: 7.9, off: 4.7 }, { src: '143_18', from: 1.9, to: 3.3, off: 2.42 }, { src: '143_18', from: 4.3, to: 6.2, off: 5.0 }] };
// blows: from rest or from a raised guard; on: the hand is as far as it goes. home: the way back, taken from another blow where the recorded one goes on striking
// and how the fists are lowered again, with a step back
export const DOWN = { src: '144_20', from: 16.5, home: 17.1, to: 17.95 };
export const BLOW = [
  { src: '79_08', hands: 'R', from: .75, set: 1.05, on: 1.35, cut: 1.5, home: 1.47, up: 1.3 },
  { src: '79_08', hands: 'R', from: 2.28, set: 2.38, on: 2.6, cut: 3.55, home: 3.1, up: 1.3, hook: 1, hard: 1 },
  { src: '80_10', hands: 'R', from: .7, set: .98, on: 1.21, cut: 1.36, home: 1.33, up: 1.34 },
  { src: '143_23', hands: 'L', from: .1, set: .33, on: .535, cut: .98, home: .8, guard: 1 },
  { src: '143_23', hands: 'R', from: .8, set: .985, on: 1.165, cut: 1.6, home: 1.42, guard: 1, hard: 1 },
  { src: '144_20', hands: 'R', from: 1.05, set: 1.42, on: 1.67, cut: 2.05, home: 1.92, guard: 1 },
  { src: '144_20', hands: 'R', from: 2.3, set: 2.42, on: 2.68, cut: 3.05, home: 2.95, guard: 1, hard: 1 },
  { src: '144_20', hands: 'R', from: 3.8, set: 4.0, on: 4.27, cut: 4.62, home: 4.53, guard: 1 },
  { src: '144_20', hands: 'R', from: 4.35, set: 4.53, on: 4.82, cut: 5.18, home: 5.1, guard: 1, hard: 1 },
  { src: '144_20', hands: 'R', from: 5.5, set: 5.67, on: 5.95, cut: 6.32, home: 6.22, guard: 1, hard: 1 },
  { src: '144_20', hands: 'R', from: 6.05, set: 6.25, on: 6.52, cut: 6.9, home: 6.8, guard: 1 },
  { src: '144_20', hands: 'R', from: 8.2, set: 8.4, on: 8.72, cut: 9.02, home: 8.95, guard: 1 },
  { src: '144_20', hands: 'R', from: 11.3, set: 11.52, on: 11.75, cut: 12.1, home: 12.03, guard: 1 },
  { src: '13_17', hands: 'R', from: 1.35, set: 1.72, on: 1.99, cut: 2.75, home: 2.35, up: 1.35, guard: 1, hard: 1, lunge: 1 } ];
// both hands go to somebody's body with a step
export const SHOVE = [{ src: '22_05a', hands: 'B', from: 0, set: .02, on: .52, cut: .62 }, { src: '22_06b', hands: 'B', from: 0, set: .12, on: .68, cut: .8 }, { src: '81_10', hands: 'B', from: 1.1, set: 1.62, on: 2.28, cut: 2.6 }, { src: '80_01', hands: 'B', from: .25, set: .72, on: 1.22, cut: 1.36, still: 1 }];
// how somebody answers who is struck, shoved or frightened. hit: the moment it comes
export const HIT = {
  shove: [{ src: '143_20', from: 2.0, hit: 2.93, to: 3.62, speed: 1.45 }, { src: '62_18', from: 3.0, hit: 3.66, to: 4.72, speed: 1.9 }, { src: '62_03', from: 0, hit: .12, to: 1.25, speed: 1.8 }],
  strong: [{ src: '143_20', from: 2.0, hit: 2.93, to: 3.62, speed: 1.45 }, { src: '20_13b', from: 3.55, hit: 4.06, to: 5.3 }],
  aside: { src: '20_13b', from: 3.55, hit: 4.06, to: 5.3 }, // goes away to his left and turns to who pushed him
  belly: [{ src: '33_02a', from: .5, hit: .55, to: 1.05, speed: 1.3 }],
  on: [{ src: '62_10', from: .3, hit: .42, to: 1.55, speed: 1.8 }, { src: '62_19', from: .5, hit: .66, to: 1.62, speed: 1.8 }, { src: '62_07', from: .5, hit: .72, to: 1.95, speed: 1.9 }] };
// on the ground: sitting there, and up from it
export const GROUND = { sit: [['82_05', .2, 12.0]], up: [{ src: '140_08', from: 2.45, off: 4.25, stand: 5.3, to: 5.95 }] };

const DOUBLE = new Set(['33', '62', '75', '77', '79', '80', '115', '139', '141', '143']), TIMES = ['from', 'to', 'set', 'on', 'off', 'home', 'end', 'stays', 'cut', 'hit', 'stand', 'a', 'b'];
const stretch = e => { if (Array.isArray(e)) { if (typeof e[0] === 'string') { if (DOUBLE.has(e[0].split('_')[0])) { e[1] *= 2; e[2] *= 2; } } else e.forEach(stretch); return; } if (e.src) { if (DOUBLE.has(e.src.split('_')[0])) for (const k of TIMES) if (e[k] !== undefined) e[k] *= 2; if (e.back) stretch(e.back); return; } Object.values(e).forEach(stretch); };
[REACH, LEAVE, WALK, WALKIN, STOP, STAND, SIT, STEP, SEAT, BLOW, SHOVE, HIT, GROUND].forEach(stretch);
