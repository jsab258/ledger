// The phrase book: which stretches of which recordings show what. Times in seconds of the recording.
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
  { src: '79_76', hands: 'B', from: .2, set: .68, on: 1.1, end: 2.3, up: 1 },
  { src: '33_01b', hands: 'B', from: 2.0, set: 2.3, on: 2.66, end: 2.72, up: 1 },
  { src: '33_01b', hands: 'B', from: 15.85, set: 16.12, on: 16.44, end: 16.5, up: 1 },
  { src: '80_01', hands: 'B', from: .25, set: .72, on: 1.22, end: 1.36, up: 1 },
  { src: '79_36', hands: 'R', from: .3, set: .95, on: 1.5, end: 1.56, up: 1 },
  { src: '80_25', hands: 'L', from: .9, set: 1.62, on: 2.17, end: 2.4, up: 1 },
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
  { src: '115_06', hands: 'B', from: .1, set: .4, on: .78, off: .86, home: 1.4, to: 1.62, low: 1, load: 1 } ];
// ways back from a thing: the hands go home, the feet stay, or step back, or turn away
export const LEAVE = {
  stay: [{ src: '79_76', from: 9.2, off: 9.32, home: 9.68, to: 10.4, hands: 'B' }, { src: '79_20', from: 5.3, off: 5.42, home: 5.83, to: 6.2, hands: 'B' }, { src: '81_10', from: 12.62, off: 12.78, home: 13.2, to: 13.34, hands: 'B' }, { src: '80_01', from: 6.15, off: 6.27, home: 6.62, to: 7.05, hands: 'B' }, { src: '79_36', from: 3.56, off: 3.68, home: 4.15, to: 4.3, hands: 'R' }, { src: '80_25', from: 7.7, off: 7.86, home: 8.35, to: 9.2, hands: 'L' }],
  back: [{ src: '62_18', from: 3.5, off: 3.62, home: 3.95, to: 4.72, hands: 'B' }, { src: '62_20', from: 6.95, off: 7.06, home: 7.42, to: 8.03, hands: 'B' }, { src: '62_10', from: 15.62, off: 15.74, home: 16.12, to: 16.85, hands: 'B' }, { src: '62_19', from: 4.3, off: 4.4, home: 4.72, to: 5.5, hands: 'B' }, { src: '62_01', from: 7.55, off: 7.66, home: 8.05, to: 9.0, hands: 'B' }],
  turn: [{ src: '62_13', from: 9.2, off: 9.3, home: 9.75, to: 10.5, hands: 'B' }, { src: '62_03', from: 10.3, off: 10.42, home: 10.8, to: 11.48, hands: 'B' }] };
// calm stretches: standing and sitting
export const STAND = [['18_08a', 1.95, 9.3], ['40_10', .1, 4.5], ['22_13a', 4.75, 7.6], ['26_09', 3.7, 6.1], ['56_06', .1, 2.4], ['62_07', 4.05, 6.75], ['62_10', 1.65, 4.4]];
export const SIT = [['18_12a', 2.9, 10.0], ['13_04', 13.2, 17.8], ['13_04', 4.8, 7.6], ['18_12b', 6.7, 8.6], ['113_15', 2.9, 4.35]];
// steps from standing to standing: metres forward and to the left, seconds
export const STEP = {
  back: [{ src: '62_18', from: 3.72, to: 4.7, m: -.48 }, { src: '62_07', from: 8.13, to: 9.15, m: -.38 }, { src: '62_03', from: .13, to: 1.25, m: -.41 }, { src: '56_04', from: 15.37, to: 16.6, m: -.47 }],
  forth: [{ src: '62_19', from: .65, to: 1.62, m: .47 }, { src: '62_10', from: .4, to: 1.55, m: .53 }, { src: '62_07', from: .7, to: 1.95, m: .57 }, { src: '62_03', from: 1.3, to: 2.8, m: .79 }],
  left: [{ src: '56_03', from: 4.38, to: 5.25, m: .2 }, { src: '56_04', from: 8.0, to: 8.95, m: .31 }], right: [{ src: '13_20', from: 11.72, to: 12.5, m: -.19 }, { src: '56_06', from: 15.8, to: 16.95, m: -.29 }] };
// sitting down and getting up. seat: height of the hip joint when seated over that when standing
export const SEAT = { down: [{ src: '75_18', from: 0, to: 1.35, on: .68 }, { src: '113_15', from: 0.3, to: 4.3, on: 2.45, walk: 1 }, { src: '143_18', from: .2, to: 2.2, on: 1.45 }, { src: '143_18', from: 3.0, to: 4.75, on: 4.1 }], up: [{ src: '75_18', from: 1.05, to: 2.5, off: 1.55 }, { src: '111_09', from: .4, to: 6.5, off: 3.0 }, { src: '113_15', from: 3.0, to: 7.9, off: 4.7 }, { src: '143_18', from: 1.9, to: 3.3, off: 2.42 }, { src: '143_18', from: 4.3, to: 6.2, off: 5.0 }] };
