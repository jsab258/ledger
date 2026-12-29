// walker.js - a person's movement written as code. No recording, no clip, no table of poses: every joint is
// worked out each picture from the rules below. No imports but the table of joints, no garbage per picture.
//
// Axes: y up, z the way he faces at yaw 0, x to his left. Yaw turns z towards x (to his left).
// A joint's frame: y up along the bone towards its parent, z forward, x left; standing straight = no turn.
import { J, NJ, PARENT } from './body.js';
import { MIDDLE } from './middle.js';

const G = 9.81, TAU = Math.PI * 2, D2R = Math.PI / 180;
const N = 28, DT = 0.05;                                   // how far he looks ahead with his body: 1.4 s

const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const mix = (a, b, t) => a + (b - a) * t;
/** length of (a, b) and of (a, b, c): the same value to the last bit as Math.hypot, but that one makes an array at every call, and a step has hundreds of them */
function hyp(a, b) { a = Math.abs(a); b = Math.abs(b); const m = a > b ? a : b; if (!(m > 0)) return a + b; let n = a / m; const s = n * n; n = b / m; return Math.sqrt(s + n * n) * m; }
function hyp3(a, b, c) { a = Math.abs(a); b = Math.abs(b); c = Math.abs(c); const m = a > b ? (a > c ? a : c) : b > c ? b : c; if (!(m > 0)) return a + b + c; let n = a / m, s = n * n, p, e; n = b / m; n = n * n; p = s + n; e = (p - s) - n; s = p; n = c / m; return Math.sqrt(s + (n * n - e)) * m; }
const sm = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
const wrap = a => { a = (a + Math.PI) % TAU; return a < 0 ? a + Math.PI : a - Math.PI; };
const lin = (v, a, fa, b, fb) => v <= a ? fa : v >= b ? fb : fa + (fb - fa) * (v - a) / (b - a);
/** through three points a<b<c, smooth, flat outside */
const via = (v, a, fa, b, fb, c, fc) => v < b ? mix(fa, fb, clamp((v - a) / (b - a), 0, 1)) : mix(fb, fc, clamp((v - b) / (c - b), 0, 1));

/** What any body does. Angles in degrees where the name ends in D. Tuned against the ruler, by speed. */
export const HOW = {
  // rhythm
  stepA: 0.456, stepB: 0.817, stepMin: 0.8472, stepMinT: 1.0, betaA: 0.61, betaB: -0.0233, runBetaA: 0.2851, runBetaB: -0.0173, runStepA: 2.049, runStepB: 0.184,
  // balance: how firmly he presses against an error, how far the pressure can go under the foot (forward, sideways on one foot, on two), how fast the plan follows him
  press: 3.0, reachF: 0.14, reachS: 0.08, follow: 9,
  // wish to path
  tauU: 0.28, jerkTau: 0.07, accNow: 1.8, accWalk: 2.8, accRun: 6, accDown: 3.6, brkSpan: 0.72, turnW: 3.1, turnAcc: 10, turnAcc0: 9.5, headLead: 58, chestLook: 0.08, chestTurn: 0.015, kneeStandD: 8.5, stillQ: 0.45, turnMax: 2.0, turnSpot: 1.95, tauRhythm: 0.45, tauStop: 8, footAhead: 0.4, bankHip: 0.4, step1: 0.8, firstFall: 1.0, firstFar: 0.08, turnStep: 0.6, turnStep0: 0.85, twistD: 75, lost: 0.10, airMin: 2.0, regiveD: 4, riseA: 0.22, riseB: 0.14, nearD: 2, nearW: 22, notOver: 0.03, crossBy: 0.12, seeGo: 0.5, driftBy: 0.24, leanGo: 1.25, leanStop: 0.65, leanSee: 0.45, leanHold: 0.3, fallHips: 0.8, fallArm: 0.5, fallHead: 0.8, headGo: 0.9, headSee: 0.5, turnSit: 3, farGo: 0.08, stillTrunk: 0.65, turnCalm: 0.6, turnNarrow: 0.5, headChest: 0.55, headWag: 2.8, headInto: 0.01, turnLean: 2, turnArm: 4, turnElbow: 5, armInner: 0.7, elbowInner: 1.6, turnTilt: 0.3, slowTilt: 0.6, looseFrom: 8, looseTo: 12, varyFast: 0.7, varyRun: 0.9, bankTrunk: 0.3, turnFF: 1, armStand: 0.88, arm1b: 0.6, leanSlow: 1.2, sinkGo: 0.012, firstHold: -2, varyK: 3.6, varyC: 2.6, varyU: 0.022, varyZ: 8, vary: 1, thump: 1.15, thumpA: 165, thumpB: 100, thumpC: 128, steady: 0.8, fineC: 0.6, lowT: 0.09, wideMax: 0.32, overLean: 3, leanStand: 3, blowStand: 0.5, blowTilt: -30, swayV: 0.55, footSoft: 0.012, armNear: -0.08, armYaw: 1, armRoll: 0.5, armSide: 1.5, sideCalm: 0.6, gird: 0.4, bnkKneeD: 12, runBank: 0.95, runBrakeP: 1.0, runGoP: 0.42, arm1: 0.85, armHold1: 0.6, armGo: 0.8, armEnd: 0.4, armEndMax: 0.16, armSee: 6, easeIn: 0.45, easeT: 0.65, step2: 0.08, leadIn: 0.16, leadPad: 0.10, slowFold: 0.74, penK: [[1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1]],      // the pen's beats, arm and elbow / sideways / hand
  turnFrom: 0.7, turnThigh: -2, turnKnee: 3, runKneeIn: 0.199, glance: 30, glanceSlow: 12, glanceWalk: 13, restBody: 1.5, stirred: 0.3, rushK: 0.6, rushAt: 0.12, pivot: 1, pivOut: 0.3, pivIn: 0.4, turnList: 0.3, turnSwing: 0.5, headIntoV: 0.65, sideGo: 5, overFoot: 2.5, idleRol: 0.8, standHips: 1.5, idleArm: 2.6, idleElbow: 4, idleSide: 0.9, floorFor: 3, floorLook: 0.4, tauHalt: 0.4, armsDown: 0.9, puffUp: 7, puffOff: 22, breathe: 1.7, turnFirst: 0.15, floorWalk: 0.55, swingBack: 1.1, hipsGo: 0.6, hipsStop: 0.4, lookMore: 0.6, lookTilt: 0.22, pivBy: 0.4, hipOut: 0.8, hipIn: 0.75, yawIn0: 2.3, yawIn1: 1.6, yawOut1: 0.9, whipTurn: 0.4, yawOutAt: 0.16, whipAt: 0.05,
  // feet
  standW: 0.13, width: 0.07, twistW: 24, pitKeep: 0.03, dorsiKeep: 0.12, dorsiFast: 0.5, dorsiMore: 0.4, landSide: 0.7, leastD: 4.5, leastSoft: 0.006, lostD: 14, offLead: 1.2, toeOut: 4, toeStand: 11, copBack: -0.0809, copFront: 0.174, copOut: 0.00707, kneeLoadD: 17.4, kneeLoadV: 17.5157, kneeLoadT: 0.1688, unlockD: 5, riseMax: 1.08, pushD: 34, pushKneeD: 14, dorsiMaxD: 30, stepClear: 0.075, lowLift: 0.006, spotBow: 0.035, spotHeel: 0.022, spotDropD: 11, peel: 0.30, reach0: 0.64, reachR: 0.41, shoes: 0.056, kneeLeastD: 9, kneeOffPV: -0.05, foldV: -0.06, foldMost: 0.6, dorsiDV: -0.9693, landDV: -0.878, landDF: -7, slapW: 37, runFall: 63, runToe: 0.1265, slapIn: 3.5, slapT: 0.035, gapY: 0.0035, turnBend: 9, turnStiff: -2, turnFlat: 6, turnLoad: 5, turnFold: 0.22, kneeJerkD: 3, arcA: 0.05, arcB: 0.07, arcC: 0.10, arcD: 0.42, fallW: 36.1, footIn: 0.7457, clear: 0.010, footAcc: 45, footDown: -0.10, pitchIn: -2.2,
  calfD: 7, kneeHoldD: 8, kneeHoldV: -6, kneeHoldP: 0.331, kneeLowP: 0.37, kneeDipD: 0, dorsiLandD: 7.66, kneeSoftD: 4.0932, kneeOffD: 38.8436, kneeOffP: 0.414, kneeOffPow: 3.0004, kneeOffPowS: 2, kneeOffT: 0.25, toeMaxD: 18, heelSoft: 0.011,
  // the leg in the air: knee folds, opens, gives a little before the ground; the thigh overshoots and comes back
  kneeSwingD: 62.2, kneeSwingRunD: 114.5, runFoldAt: 0.558, runThighA: 0.529, runThighBD: 22.6, foldAt: 0.288, openAt: 0.9484, kneeEndD: 9.9474, kneeEndS: 7, kneeEndV: 0.2861, thighA: 0.65, thighAV: -0.1087, thighBD: 1.1055, thighBP: 0.9533, bumpA: 2.8, bumpB: 1.2, dorsiD: 3.6, dorsiEnd: 0.70, dorsiV: 1.2, dorsiV0: 2.2, land: 0.62, whipD: 8, heelInD: -5, fwdRun: 0.013, fwdRunPh: 0.7, fwdM: 0.0072, fwdPh: 0.955,
  // height; the hip joints sit this much ahead of the middle of his weight
  hipStand: 0.055, hipBack: -0.01, hipV: -0.02, standF: 0.031, hipAhead: 0.0373,
  kneeApexD: 14.6, kneeLandD: 13.6, apex: 0.274, apexV: 0.0252, up4: 0.0756, landR: -0.08, softA: 0, bobA: 1.5, bobA4: 0, bobAP: 0, bobPV: 0.056, runLandD: 26.1, runRise: 0.0225, runSoft: -0.10, runMid: 0.193, runMidV: 0.008, runOffPow: 0.503, runOffD: 17.3, runSway: -0.0148, runKneeOut: 0.09, legTurnD: [-2.7, -5.06, -3.2, 0.6], legOutD: -2.4, legFree: 0.75, legFoot: 0.62, circ: 0.002, swayX: 0.242, kneeSwingV: 3.3387, inEdgeD: 2.5, landEdgeD: 5, runHip: -0.0352, runLean: 6.45, runTilt: 1.22, runOpenAt: 0.889, runOpenD: 2, runHighAt: 0.614, brkBeta: 0.38, brkFoot: 0.62, brkKneeD: 10, brkToe: 0.22, brkRise: -0.005, runWidth: 0.0013, runCirc: 0.105, runSwayPh: -0.089, armInRun: 16, runOddE: 4, runOddA: 2.8, runDorsiD: 5.27, runDorsiEnd: 0.39, runDorsiV: 0.239,
  // pelvis
  pYawD: 5.6, pYawV: 0.4, pRollD: 3.6, pPitchD: 0.9, pYawPh: 0.0, pRollPh: 0.08, pRoll3: 0.38, pPitchPh: -0.04,
  // chest
  tYawD: 3.0, tRollD: 2.1, tPitchD: 0.8, tYawPh: 0.29, tYawPhV: 0.16, tRollPh: 0.07, tPitchPh: -0.09, leanD: 2.4, leanV: -1.4, tiltD: 3.0, headDownD: 12, neckD: 0, backBowD: 1.8, runBowD: 8, foreTwist: 0, pronSwing: 0.418,
  // unrest of each channel, against the middle: tremor (8.5 a second) and wobble (4.3 a second): pelvis turn, nod, tilt; chest turn, nod, tilt; head nod, tilt; elbows; arms; head turn; height; wrists; feet; forward, sideways. And how hard the heel's blow strikes each spring
  fineK: [1.4, 1.1, 2, 1.1, 1.1, 0.75, 0.9, 1.2, 1.44, 1.44, 0.8, 0.8, 1.4, 0.22, 4.8, 4.8, 4.32, 4.32, 6, 6, 1.5, 1.2, 2.16, 2.16], quickK: [1.9, 1, 1.5, 1.2, 0.6, 1.3, 0.8, 1.2, 1.6, 1.6, 1.3, 1.3, 0.9, 0.2, 5.2, 5.2, 4.81, 4.81, 7, 7, 1.9, 1.1, 3, 3], restK: [0.9, 0.55, 0.85, 0.9, 0.35, 0.95, 0.8, 1.0, 0.7, 0.7, 0.4, 0.4, 1.2, 0.03, 2.7, 2.7, 2.2, 2.2, 1, 1, 0.8, 0.8, 0.9, 0.9], blowK: [1, 0.5, 1, 0.25, 0.3, 1, 1, 0.35],
  // arms
  armA: 12.5, armV: 10.5, armBrisk: 11, penBrisk: 2, armBack: 4, arm0: -8.97, arm0V: 0.958, elbowStand: 30, elbow0: 34.5, elbowV: 0.142, elbowSwing: 9.8, elbowSwingV: 14, runArm: [13.9, -128, 2.5, -122], runElb: [8.2, -100, 6.7, 99], arm0Run: -27.7, elbow0Run: 104.7, armPh: 0.0028, armLate: 0.045, elbowPh: 0.0438, armInD: 1, armTurn: 0.9, armOutD: 4.3, armHold: 0.338, elbow2: 0.205, elbow2Ph: 0.108, armOutSw: 0.0022, wristArm: 0.164, wristLag: 0.0536, wristSide: 0.204,
};

/** The beats of the trunk. A person's pelvis, chest and head turn, nod and tilt once, twice, three times ... a stride.
    [size in degrees, moment in degrees of the stride] for beats 1 to 5, at a stroll (1.0 m/s), a brisk walk (1.6) and a run.
    Rounded averages of many people; "own" is how far one person differs from the next: his handwriting, drawn once from his seed. */
export const BEAT = {
  pYaw: { slow: [[3.89, 159], 0, [0.54, -126], 0, [0.22, -166]], brisk: [[6.63, 169], 0, [0.91, -112], 0, [0.06, -47]], run: [[2.63, -1], 0, [0.84, -166], 0, 0], own: [1.8, 0.4, 0.5, 0.25, 0.25] },
  pPit: { slow: [0, [0.81, 20], 0, [0.15, 49], 0], brisk: [0, [0.75, 60], 0, [0.26, 41], 0], run: [0, [1.59, 130], 0, [0.28, 167], 0], own: [0.2, 0.45, 0.1, 0.10, 0.04] },
  pRol: { slow: [[2.64, -37], 0, [1.03, -143], 0, [0.13, -162]], brisk: [[2.85, -36], 0, [1.55, -158], 0, [0.28, -140]], run: [[3.54, -107], 0, [1.40, -125], 0, [0.28, -78]], own: [1.4, 0.2, 0.45, 0.12, 0.12] },
  cYaw: { slow: [[3.03, 41], 0, [0.46, -129], 0, [0.12, 127]], brisk: [[2.72, 46], 0, [0.36, -114], 0, [0.06, 55]], run: [[10.27, 39], 0, [0.52, -124], 0, 0], own: [1.1, 0.35, 0.3, 0.1, 0.1] },
  cPit: { slow: [0, [0.86, 65], 0, [0.24, 28], 0], brisk: [0, [0.50, 56], 0, [0.07, 29], 0], run: [0, [2.64, -67], 0, [0.28, 107], 0], own: [0.25, 0.4, 0.1, 0.17, 0.06] },
  cRol: { slow: [[1.61, 145], 0, [0.30, 55], 0, 0], brisk: [[2.42, 141], 0, [0.42, 50], 0, 0], run: [[3.57, 121], 0, [0.18, -108], 0, 0], own: [0.8, 0.18, 0.16, 0.05, 0.04] },
  hYaw: { slow: [[1.34, 39], 0, [0.06, 92], 0, [0.07, 64]], brisk: [[1.62, 32], 0, [0.11, 51], 0, [0.13, 66]], run: [[5.77, 33], 0, [0.52, 96], 0, 0], own: [0.9, 0.35, 0.35, 0.15, 0.1] },
  hPit: { slow: [0, [0.27, -127], 0, [0.11, -147], 0], brisk: [0, [0.76, 119], 0, [0.16, 165], 0], run: [0, [1.22, 99], 0, [0.19, 87], 0], own: [0.4, 0.6, 0.25, 0.25, 0.15] },
  hRol: { slow: [[1.34, 158], 0, [0.22, -28], 0, 0], brisk: [[1.65, 159], 0, [0.27, -32], 0, [0.15, -101]], run: [[0.23, 64], 0, [0.38, -49], 0, 0], own: [0.8, 0.25, 0.25, 0.1, 0.1] },
  // how far the hips swing sideways beyond the middle of his weight: centimetres, not degrees (+ = to his left)
  pSid: { slow: [0, 0, 0, 0, 0], brisk: [0, 0, 0, 0, 0], run: [[0.93, 145], 0, [0.24, -140], 0, 0], own: [0.3, 0.1, 0.05, 0, 0] },
};
const DOF = Object.keys(BEAT);
// springs struck by the heel: pelvis turn, nod, tilt; chest turn, nod, tilt; head nod; the jolt up the spine
const KW = [30, 33, 32, 24, 26, 25, 29, 52], KZ = [0.34, 0.34, 0.36, 0.33, 0.30, 0.34, 0.33, 0.30];
// how hard (degrees a second, for a landing of the left foot at an ordinary walk), and in a run
const BLOW = { side: [1, 0, 1, 1, 0, 1, 0], walk: [36, -4, -24, 34, -22, -4, 12], run: [14, -20, -36, 35, -28, -4, 14] };
/** The arms' beats beyond the pendulum: level and beats 1 to 5 (cosine, sine), in degrees, for arm, elbow, sideways, palm, wrist, wrist sideways: what all people share stands in middle.js; how far one person, and one side, differs from the next: level, beats 1 to 5 */
const ARM_SD = [[2.5, 3, 0.5, 0.3, 0.2, 0.12], [2.5, 3, 1.5, 0.5, 0.3, 0.2], [3, 1.5, 0.6, 0.15, 0.1, 0.06], [12, 2.5, 1.8, 0.8, 0.4, 0.25], [1.5, 1, 0.6, 0.35, 0.3, 0.25], [1.5, 1.2, 0.7, 0.4, 0.3, 0.25]], UPW = [0.0028, 0.0028, 0.0010, 0.0010, 0.0006, 0.0006, 0.0006, 0.0006];
/** a sheet of his own laid over the middle person */
function person(s) {
  const m = MIDDLE, o = { ...s, pen: m.pen, how: { ...m.how, ...(s.how || {}) } }; for (const k in m.add) o[k] = m.add[k] + (s[k] ?? 0); for (const k in m.mul) o[k] = m.mul[k] * (s[k] ?? 1);
  if (s.waddle) { const c = Math.cos(TAU * 0.27), n = Math.sin(TAU * 0.27), q = [...m.pen.cRol]; q[0] -= s.waddle * c; q[1] -= s.waddle * n; o.pen = { ...m.pen, cRol: q }; }      // the chest goes over to the leg he stands on, so many degrees
  return o;
}
/** the same as pairs (cosine part, sine part), with the person's handwriting added */
const LOSS = { pRol: 1.18, pYaw: 0.93 };      // what the legs swallow of the hips' tilt on the way, and what they add to their turn
function writeBeats(own, gauss, size, pen) {
  const o = {}; for (const d of DOF) { const B = BEAT[d], pair = r => { const a = new Float64Array(10); r.forEach((x, i) => { if (x) { a[2 * i] = x[0] * D2R * Math.cos(x[1] * D2R); a[2 * i + 1] = -x[0] * D2R * Math.sin(x[1] * D2R); } }); return a; };
    const q = { s: pair(B.slow), b: pair(B.brisk), r: pair(B.run), now: 0 }; for (let i = 0; i < 5; i++) { const x = own * 0.7 * B.own[i] * D2R * gauss(), y = own * 0.7 * B.own[i] * D2R * gauss(); for (const k of 'sbr') { q[k][2 * i] += x; q[k][2 * i + 1] += y; } if (pen && pen[d]) for (const k of 'sb') { q[k][2 * i] += pen[d][2 * i] * D2R; q[k][2 * i + 1] += pen[d][2 * i + 1] * D2R; } if (own === 0) { const m = MIDDLE.pen[d]; q.r[2 * i] += 0.9 * (pen[d][2 * i] - m[2 * i]) * D2R; q.r[2 * i + 1] += 0.9 * (pen[d][2 * i + 1] - m[2 * i + 1]) * D2R; } } const z = (size && size[d] != null ? size[d] : 1); for (const k of 'sbr') for (let i = 0; i < 10; i++) q[k][i] *= z * (k === 'r' ? 1 : LOSS[d] ?? 1); o[d] = q; } return o;
}

export class Walker {
  constructor(body, sheet = {}, opt = {}) {
    const own = !sheet.pen && !sheet.plain; if (own) sheet = person(sheet);                  // a short sheet says only in what he differs from the middle of all people
    this.b = body; this.s = sheet; this.h = { ...HOW, ...(sheet.how || {}), ...(opt.how || {}) };
    this.P = new Float64Array(NJ * 3); this.Q = new Float64Array(NJ * 4);
    this.seed = (opt.seed ?? 1) >>> 0;
    this.px = new Float64Array(N + 1); this.pz = new Float64Array(N + 1); this.pax = new Float64Array(N + 1); this.paz = new Float64Array(N + 1);
    this.pth = new Float64Array(N + 1); this.pux = new Float64Array(N + 1); this.puz = new Float64Array(N + 1);
    this.ground = opt.ground || (() => 0); this.flat = !opt.ground; this.mind = opt.mind || null; this.hold = opt.hold || null; this.wW = [0, 0, 0, 0];      // mind: walls bend his wish, now and on the way ahead; hold: no footprint beyond a wall
    this.w = Math.sqrt(G / (body.standH * 1.04));
    const pen = sheet.pen, ow = sheet.own ?? 1; this.beats = writeBeats(pen && !own ? 0 : ow, () => this.gauss(), sheet.beat, pen);
    this.upw = UPW.map((a, i) => ow * a * 0.7 * this.gauss()); if (pen && pen.up) this.upw = pen.up.map((x, i) => x / 100 + (own ? this.upw[i] : 0));                       // up and down: the left step is not the right one
    // the arms' own hand: six joints (arm, elbow, sideways, palm, wrist, wrist sideways), each a level and five beats; what both sides share, and what one does more than the other
    { const both = new Float64Array(66), odd = new Float64Array(66), k = sheet.even ? 0 : sheet.odd ?? 1; if (!pen || own) for (let j = 0; j < 6; j++) for (let i = 0; i < 11; i++) { const z = ARM_SD[j][(i + 1) >> 1] * (i ? 0.7 : 1); both[11 * j + i] = z * ow * (i ? this.gauss() : 0); odd[11 * j + i] = z * k * this.gauss(); }
      this.pen = [1, -1].map((sd, n) => Float64Array.from({ length: 66 }, (_, i) => ((pen ? (n ? pen.R : pen.L)[i] : 0) + 0.7 * (both[i] + sd * odd[i])) * D2R * (this.h.penK[Math.floor(i / 11) === 2 ? 1 : Math.floor(i / 11) < 2 ? 0 : 2][(i % 11 + 1) >> 1]))); }
    // left is not right: small lasting differences between his legs
    const oq = sheet.even ? 0 : sheet.odd ?? 1, aq = pen && !own ? 0.7 : 1, g = k => oq * k * this.gauss(); this.whip = g(3.5); this.heel = g(7); this.odd = [1, -1].map(i => ({ knee: oq * i * 1.0 + g(1.3), hold: g(3.6), land: g(1.8), dorsi: g(3.6), off: g(2.8), out: g(3.0), circ: g(0.003), arm: 1 + aq * g(0.10), elbow: aq * g(1.2) * D2R, hang: aq * g(1.9), palm: aq * g(6), back: aq * g(1.9) * D2R, restA: g(1) * D2R, restE: g(1) * D2R, restS: g(1), turn: 1 + 0.25 * oq * this.gauss(), whip: g(2.5) + this.whip, heel: clamp(g(4) + this.heel, -14, 12) }));
    this.crook = [2.2, 1.6].map(k => oq * k * D2R * this.gauss());
    this.noise = new Slow(30, () => this.rnd(), sheet.calm ? 0 : 1);
    { let q = (Math.imul(this.seed | 0, 2654435761) ^ 0x5bd1e995) >>> 0; const r = () => (q = (Math.imul(q, 1664525) + 1013904223) >>> 0) / 4294967296, g = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(TAU * r()); r(); r(); const side = r() < 0.6 ? 1 : -1, a = 0.42 * Math.exp(0.6 * g()); this.loose = [side * Math.min(a, 1.0), -side * Math.min(a * Math.exp(0.45 * g()), 1.0)].map(x => x * (sheet.even ? 0 : sheet.loose ?? 1)); const c = z => clamp(z, -1.7, 1.7) * (sheet.even ? 0 : sheet.odd ?? 1) * D2R, eb = c(g()) * this.h.runOddE, ar = c(g()) * this.h.runOddA; this.runOdd = [eb, -eb, ar, -ar]; }      // how loose each wrist is
    this.vT = new Float64Array(144); this.v1 = new Float64Array(144); this.vX = new Float64Array(144); this.thT = this.thA = 1;
    this.sideL = [0, 0];                                                                 // how far to the side his hips are when a foot lands: what changes with the foot, what does not
    this.reset(opt.x || 0, opt.z || 0, opt.yaw || 0);
  }
  rnd() { let t = this.seed = (this.seed + 0x6D2B79F5) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  gauss() { return Math.sqrt(-2 * Math.log(1 - this.rnd())) * Math.cos(TAU * this.rnd()); }

  reset(x, z, yaw) {
    const b = this.b, w2 = this.stanceW() / 2;
    this.t = 0; this.bx = x; this.bz = z; this.ux = 0; this.uz = 0; this.ax = 0; this.az = 0; this.th = yaw; this.thd = 0; this.want = yaw;
    this.ph = 0.75; this.rate = 0.8; this.eng = 0; this.walking = false; this.run = 0; this.runT = 0;
    const lx = Math.cos(yaw), lz = -Math.sin(yaw), lz2 = Math.sin(yaw), lx2 = Math.cos(yaw), g = this.ground(x, z);
    this.f = [1, -1].map((s, i) => ({
      s, down: true, x: x + s * w2 * lx, z: z + s * w2 * lz, g, yaw: yaw + s * (this.h.toeStand + this.h.toeOut * (this.s.toeOut ?? 1) + (this.s.toeD ?? 0)) * D2R, pitch: 0, hs: 0, tc: 9, landed: false,
      phOff: 0.6, A: [0, 0, 0], a0: 0, a0d: 0, r0: 0, r0d: 0, l0: 0, l0d: 0, d0: 0, d0d: 0, pa: 0, pr: 0, pl: 0, pd: 0, toe: 0, load: 0.5, tr: 0.2,
      eL: 0, eW: 0, eT: 0, eC: 0, apex: 0, Az: 0, tx: x, tz: z, tg: g, tyaw: yaw, s1: 0, lift: 0,
    }));
    for (const f of this.f) { this.place(f); f.ox *= 0.7; f.x += f.ox * lz2 + f.s * f.oz * lx; f.z += f.ox * lx2 + f.s * f.oz * lz; f.yaw += f.s * f.oy; }      // nobody stands with his feet drawn up in line
    this.cx = x; this.cz = z; this.xix = x; this.xiz = z; this.vxi = 0; this.vzi = 0; this.cvx = 0; this.cvz = 0; this.pcx = x; this.pcz = z;
    this.y = b.standH - 0.004 + g; this.apexA = this.y; this.apexB = this.y; this.Az = 0; this.vy = 0;
    this.step1 = 0; this.pel = [0, 0, 0]; this.tr = [0, 0, 0];
    this.arm = [1, -1].map(s => ({ s, th: 0.05, thd: 0, e: 0.3, ed: 0, ab: 0.12, abd: 0, w: 0, wd: 0, sx: 0, sy: 0, sz: 0, vx: 0, vy: 0, vz: 0, amp: 1 }));
    this.gird = [0, 0]; this.girdv = [0, 0]; this.headY = yaw; this.headYv = 0; this.headP = 0; this.headPv = 0;
    this.glY = 0; this.glP = 0; this.glT = 1.5; this.shift = 0; this.shiftT = 0; this.shiftN = 4; this.shiftTo = 0;
    this.lvl = 0; this.jolt = 0; this.breath = 0; this.amp = 0; this.first = true;
  }
  stanceW() { return this.h.standW * (this.s.standWide ?? this.s.width ?? 1) * this.b.height / 1.8; }

  // ---- rhythm: how often he steps at a speed ------------------------------------------------------------
  cadence(v, run = this.run) { const on = this.on || 0; if (on < 0.02) return this.cad(v, run); return mix(this.cad(v, run), clamp(Math.min(v, this.vs || 9) / (this.tread || 0.3), 0.8, 2.6), sm(on * 1.2)); }
  cad(v, run = this.run) {                                                    // steps a second
    if (v < 0) return 1; const L = this.b.leg, h = this.h, q = (this.s.stride ?? 1) * (h.stepA + h.stepB * v / Math.sqrt(G * L)), f = v / (L * (q < 0.96 ? q : 0.96 + 0.13 * Math.tanh((q - 0.96) / 0.13)));      // a step can be only so long; faster than that he steps quicker
    const walk = Math.pow(mix(h.stepMin, h.stepMinT, this.tnq || 0) ** 4 + f ** 4, 0.25), k = Math.sqrt(0.875 / L);
    return mix(walk, (h.runStepA + h.runStepB * v) * k, run);
  }
  /** the first steps come as quickly as the walk he is going to take */
  rate1() { return Math.max(this.h.step1 * this.cadence(clamp(hyp(this.pux[16], this.puz[16]), 0.6, 1.8)), this.hurry || 0); }
  beta(v, run = this.run) { const h = this.h; return mix(clamp(h.betaA + h.betaB * (v - 0.9), 0.56, 0.70), mix(clamp(h.runBetaA + h.runBetaB * (v - 3), 0.26, 0.44), h.brkBeta, this.brk || 0), run); }

  step(dt, inp) {
    if (dt > 0.0185) { if (dt > 0.1) dt = 0.1; const n = Math.ceil(dt / 0.0175); for (let i = 0; i < n; i++) this.step(dt / n, inp); return; }      // a slow machine, or somebody far away: several small steps, for the springs and the balance need them
    this.t += dt; const h = this.h, b = this.b, s = this.s; this.toeK = Math.exp(-dt / 0.065); this.dt = dt; this.k60 = (dt * 60) ** 2;
    this.noise.step(dt); this.hush(dt); { const q = 1 - Math.exp(-dt / 0.11), T = this.vT, A = this.v1, X = this.vX; for (let i = 0; i < 144; i++) { A[i] += (T[i] - A[i]) * q; X[i] += (A[i] - X[i]) * q; } this.thA += (this.thT - this.thA) * q; }
    // ---- 1. the wish becomes a path -------------------------------------------------------------------
    let wx = inp.vx || 0, wz = inp.vz || 0; const ws = hyp(wx, wz);
    if (inp.face != null) this.want = inp.face; else if (ws > 0.08) this.want = Math.atan2(wx, wz);
    if (!this.flat) { this.terrain(dt, wx, wz); const v = this.vStep(ws); if (v < ws) { wx *= v / ws; wz *= v / ws; } }
    this.led = !!inp.plan; this.ahead(wx, wz, dt, inp.plan);
    const u = hyp(this.ux, this.uz);
    // walk or run
    const gait = inp.gait, wr = hyp(wx, wz); if ((this.runT < 0.5 ? gait !== 'walk' && (wr > 2.25 && u > 1.0 || gait === 'run' && wr > 1.2 && u > 0.9) && !(!this.flat && this.stairs(wx / wr, wz / wr, 1.6)) : gait === 'walk' || (gait !== 'run' || this.on > 0.3) && wr < 2.25 && (u < 2.15 && Math.max(hyp(this.pux[14], this.puz[14]), hyp(this.pux[20], this.puz[20])) < 2.0 || this.on > 0.4 && u < 3.2)) && !this.f.some(f => !f.down && f.ph > 0.80)) this.runT = 1 - this.runT;
    this.run += clamp(this.runT - this.run, -dt / 0.38, dt / 0.38);
    // braking out of a run: no more flight, the feet come down ahead of him, the hips sink
    { const af = (this.ax * this.ux + this.az * this.uz) / Math.max(u, 0.4), w = 12; this.brkv = (this.brkv || 0) + (w * w * (this.run * clamp((-af - 0.6) / 2.2, 0, 1) - (this.brk || 0)) - 2 * w * (this.brkv || 0)) * dt; this.brk = (this.brk || 0) + this.brkv * dt; const al = Math.abs(this.ax * this.uz - this.az * this.ux) / Math.max(u, 0.4); this.bnkv = (this.bnkv || 0) + (w * w * (this.run * clamp((al - 1.2) / 2.5, 0, 1) - (this.bnk || 0)) - 2 * w * (this.bnkv || 0)) * dt; this.bnk = (this.bnk || 0) + this.bnkv * dt; }      // braking, or thrown into a bend: on bent knees
    // ---- 2. the clock of the stride, and the feet that leave and land ---------------------------------
    const ve = hyp(u, 0.32 * Math.abs(this.thd));
    const beta = this.beta(u); this.betaN = beta;
    { const q = clamp(Math.abs(this.thd) / 2.6, 0, 1), a = clamp((hyp(this.ax, this.az) - 1) / 3, 0, 1) * (1 - this.run), w = 11; this.tnv = (this.tnv || 0) + (w * w * (Math.max(q, a * 0.6) - (this.tn || 0)) - 2 * w * (this.tnv || 0)) * dt; this.tn = (this.tn || 0) + this.tnv * dt;
      // who turns as he walks goes round on a straighter leg; only who throws himself about, or brakes hard, gives in the knees
      this.tbv = (this.tbv || 0) + (w * w * (h.turnStiff * (1 - Math.exp(-Math.abs(this.thd) / h.turnFrom)) + h.turnBend * a * 0.6 - (this.tb || 0)) - 2 * w * (this.tbv || 0)) * dt; this.tb = (this.tb || 0) + this.tbv * dt; this.kD = (this.s.kneeD ?? 0) * mix(0.45, 1, sm(this.eng) * sm(u / 0.5)); this.kDs = this.kDs == null ? this.kD : this.kDs + (this.kD - this.kDs) * (1 - Math.exp(-dt / 0.25)); this.tnk = (this.tnk || 0) + ((1 - Math.exp(-Math.abs(this.thd) / h.turnFrom)) - (this.tnk || 0)) * (1 - Math.exp(-dt / 0.15)); this.give = this.tb * lin(u, 0.2, 0.1, 0.8, 1) + this.kDs + (this.sit = (this.sit || 0) + (h.turnSit * clamp((Math.abs(this.thd) - 0.5) / 1.5, 0, 1.3) * (1 - sm((u - 0.35) / 0.5)) * (1 - this.run) - (this.sit || 0)) * (1 - Math.exp(-dt / 0.12)));
      const qa = clamp(hyp(this.ax, this.az) / 0.8 + Math.abs(this.thd) / 1.5, 0, 1); this.tnq = (this.tnq ?? 1) + (qa - (this.tnq ?? 1)) * (1 - Math.exp(-dt / 0.15)); }
    if (this.step1d) this.step1 *= Math.exp(-dt / 0.30);
    if (this.walking && this.step1 > 0.02) { const w = Math.min(hyp(this.pux[16], this.puz[16]), 1.8); if (this.uR < w && this.step1d) this.uR += (w - this.uR) * (1 - Math.exp(-dt / h.step2)); }      // from the first step on the legs keep the time of the walk to come
    this.thS = (this.thS || 0) + (Math.abs(this.thd) - (this.thS || 0)) * (1 - Math.exp(-dt / lin(u, 0.2, 0.05, 0.7, 0.22)));
    { const stop = hyp(this.pux[16], this.puz[16]) < 0.3; this.uR = this.walking ? (this.uR || 0) + (u - (this.uR || 0)) * (1 - Math.exp(-dt / (stop && u < this.uR ? h.tauStop : h.tauRhythm))) : 0; }            // the rhythm of the legs outlives the speed: he stops in step
    const f0 = this.f[0], f1 = this.f[1], run = this.run;
    const turnErr = Math.max(Math.abs(wrap(this.want - this.th)), Math.abs(wrap(this.at(this.pth, 0.6) - this.th)));
    if (!this.walking) {
      let soon = 9; if (inp.plan) for (let i = 0; i < 16; i++) { const v = hyp(this.pux[i], this.puz[i]); if (v > 0.10 && hyp(this.pux[i + 5], this.puz[i + 5]) > v) { soon = i * DT; break; } }      // he knows that he will go: he leans and shifts his weight before he does
      const away = hyp(this.px[N] - (f0.x + f1.x) / 2, this.pz[N] - (f0.z + f1.z) / 2) > h.driftBy || ws > 0.3 || (this.wishT = ws > 0.12 ? (this.wishT || 0) + dt : 0) > 0.6;      // a hand's breadth is taken by the hips, not by a step
      if (ws > 0.08 && away || turnErr > 0.45 || soon <= h.seeGo && away) this.setOff(beta, turnErr, ws > 0.08 || soon > h.seeGo ? 0 : Math.max(soon - 0.30, 0)); else if (this.stir) { this.stir = false; this.stirred = true; this.setOff(beta, 0); }
    }
    let rate = this.walking ? hyp3(Math.max(this.step1d ? this.cadence(mix(this.uR, u, sm((this.on || 0) * 1.5))) : 0, this.step1 * this.rate1()), lin(u, 0.2, h.turnStep0, 0.7, 0.05) * this.thS * (1 - this.run), h.turnStep * Math.tanh(this.thS / 0.5) * sm((u - 0.2) / 0.5) * (1 - this.run)) / 2 * (1 + 0.008 * this.noise.v[0] + this.tempo + (this.rush || 0)) : 0;
    { let c = 0; for (const f of this.f) if (!f.down) c = Math.max(c, f.cut || 0); this.rush = (this.rush || 0) + (h.rushK * clamp((c - h.rushAt) / 0.08, 0, 1) * (1 - run) - (this.rush || 0)) * (1 - Math.exp(-dt / (c > h.rushAt ? 0.05 : 0.15))); }      // the next footprint out of reach: he steps sooner
    { const a = f0.down ? f1.down ? null : f1 : f0; this.quick = (this.quick || 0) + ((a ? Math.max(0, h.airMin * (1 - a.phOff) - rate) * (1 - run) : 0) - (this.quick || 0)) * (1 - Math.exp(-dt / 0.05)); if (this.walking) rate += this.quick; }      // on the spot a foot is not carried about
    if (this.brk > 0.02) rate = mix(rate, Math.max(rate, u * beta / Math.max(h.brkSpan + 0.13 * (u - 2.8), 0.4)), clamp(this.brk, 0, 1) * run);      // who brakes takes shorter, quicker steps
    this.rate = this.walking ? rate : 0.8;
    this.eng += clamp((this.walking ? 1 : 0) - this.eng, -dt / 0.45, dt / 0.30);
    if (this.walking) {
      const p0 = this.ph; this.ph += rate * dt; this.goB = (this.goB || 0) * Math.exp(-dt / 0.9); if (this.goA != null) this.goA += rate * dt;
      for (const f of this.f) {
        const off = f.s > 0 ? 0 : 0.5; let a = p0 + off, c = this.ph + off; a -= Math.floor(a); c -= Math.floor(c);
        if (f.down) {
          if (c >= beta && c < 0.97 && f.live || f.live && c > mix(0.5, beta * 0.6, run) && c < 0.97 && f.rise > mix(h.riseMax, 1.28, run)) this.liftOff(f, a);
          else if (c < a) f.live = true;
        } else if (c < a) { this.land(f); f.live = true; }
      }
      this.ph -= Math.floor(this.ph);
      // the turn was over before the last foot had to go: it stays where it is
      if (f0.down && f1.down && u < 0.1 && Math.abs(this.thd) < 0.4 && hyp(this.pux[6], this.puz[6]) < 0.1 && hyp(this.pux[12], this.puz[12]) < 0.1) { const a = f0.tc < f1.tc ? f0 : f1, o = a === f0 ? f1 : f0; if (a.landed && a.tc > 0.05) this.stay(a, o, 0.13, 0.12); }
    }
    for (const f of this.f) { f.ph = this.ph + (f.s > 0 ? 0 : 0.5); f.ph -= Math.floor(f.ph); f.tc += dt; }
    // ---- 3. where the next feet go ----------------------------------------------------------------------
    this.aim(f0, f1, beta); this.aim(f1, f0, beta);
    // ---- 4. the pressure under the feet, and the body that follows it -----------------------------------
    this.weight(dt, beta);
    // ---- 5. height, pelvis, chest, head -----------------------------------------------------------------
    this.grasp(dt, inp.hand);
    this.trunk(dt, beta, u, inp);
    // ---- 6. legs, arms, and everything written out ------------------------------------------------------
    this.legs(dt, beta);
    this.arms(dt, u);
    this.first = false;
  }

  /** He who stands still holds every joint: nothing wanders. What the restless channels say is frozen as he comes to rest,
      and set anew only when something happens: the weight goes over, the head turns. */
  hush(dt) {
    const v = this.noise.v, N = v.length, o = this.nv || (this.nv = new Float64Array(N)); if (!this.nh) { this.nh = Float64Array.from(v); this.nt = Float64Array.from(v); this.nw = new Float64Array(N); }
    const H = this.nh, T = this.nt, V = this.nw, q = this.still = 1 - sm(this.eng) * sm((this.amp || 0) / 0.45), w = 3.2;
    for (let i = 0; i < N; i++) { if (q < 0.02) { H[i] = T[i] = v[i]; V[i] = 0; } else { V[i] += (w * w * (T[i] - H[i]) - 2 * w * V[i]) * dt; H[i] += V[i] * dt; } o[i] = i === 1 || i === 2 || i === 28 || i === 29 ? v[i] : mix(v[i], H[i] + this.h.stirred * v[i], q); }
  }
  /** something has happened: k 1 the whole posture is found anew, less for a small thing */
  anew(k) { const T = this.nt, a = Math.sqrt(1 - k * k * 0.75), g = this.s.calm ? 0 : 1; for (let i = 0; i < T.length; i++) T[i] = a * T[i] + g * 0.866 * k * this.gauss(); }

  /** steps ahead or underfoot? reads the ground along his way: how far to the next edge, how deep the treads are, how high they rise */
  terrain(dt, wx, wz) {
    this.tk = ((this.tk || 0) + 1) % 3; if (this.tk === 1) {
      const u = hyp(this.ux, this.uz), w = hyp(wx, wz); let dx = Math.sin(this.th), dz = Math.cos(this.th); if (u > 0.15) { dx = this.ux / u; dz = this.uz / u; } else if (w > 0.1) { dx = wx / w; dz = wz / w; }
      const far = Math.max(1.25, 0.6 + u * u / 6); let n = 0, next = 9, last = -9, tread = 0, m = 0, h0 = this.ground(this.bx - dx * 0.45, this.bz - dz * 0.45), first = h0, rise = 0;
      for (let d = -0.45; d < far; d += 0.03) { const h = this.ground(this.bx + dx * (d + 0.03), this.bz + dz * (d + 0.03)); if (Math.abs(h - h0) > 0.04) { if (n && d - last < 0.62 && d - last > 0.12) { tread += d - last; m++; } last = d; n++; if (d > 0.05 && next > 8) { next = d; rise = h - h0; } } h0 = h; }
      this.next = next; this.isStair = m > 0 && next < far - 0.15 || n > 0 && m > 0 && last > 0.05 ? 1 : 0; if (m) this.tread = mix(this.tread || tread / m, tread / m, 0.4); this.rise = rise;
    }
    this.on = (this.on || 0) + ((this.isStair ? sm((1.0 - Math.min(this.next, 1)) / 0.6) : 0) - (this.on || 0)) * (1 - Math.exp(-dt / 0.16));
  }
  /** are there steps that way? (one edge is a kerb: over that he runs) */
  stairs(dx, dz, far) { let n = 0, h0 = this.ground(this.bx - dx * 0.3, this.bz - dz * 0.3); for (let d = -0.25; d < far; d += 0.05) { const h = this.ground(this.bx + dx * d, this.bz + dz * d); if (Math.abs(h - h0) > 0.04) n++; h0 = h; } return n > 1; }
  /** the speed the steps allow: one tread a step */
  vStep(ws) { const on = this.on || 0; if (this.isStair && this.next < 8 && (this.run > 0.02 || ws > 2.25)) ws = Math.min(ws, Math.sqrt(0.36 + 6 * Math.max(0, this.next - 0.35 - 0.3 * hyp(this.ux, this.uz))));      // a runner slows down in time for the steps
    if (on < 0.01) return ws; const v = this.vs = (this.tread || 0.3) * clamp(0.85 + 0.66 * ws, 1.0, 2.1) * (this.s.vigour ?? 1); return Math.min(ws, mix(ws, v, sm(on * 1.4))); }
  /** a foot never stands half over an edge: moved along his way to the nearest place that carries the whole sole */
  settle(f, o, x, z, yaw, th) {
    const b = this.b, u = hyp(this.ux, this.uz), mx = u > 0.2 ? this.ux / u : Math.sin(th), mz = u > 0.2 ? this.uz / u : Math.cos(th), sx = Math.sin(yaw), cz = Math.cos(yaw), on = this.on || 0, halt = this.walking && hyp(this.pux[16], this.puz[16]) < 0.25, late = !f.down && (f.ph - f.phOff) / (1 - f.phOff) > 0.12 && !(f.nx != null && f.ph < 0.92 && hyp(f.nx - this.hX, f.nz - this.hZ) > this.hR + 0.10); let best = 1e9, bx = x, bz = z, bg = null;
    if (late && f.ng != null && f.nx != null && Math.abs(this.ground(x, z) - f.ng) > 0.03) { x = f.nx; z = f.nz; }          // once under way the choice is made: another tread is out of reach
    for (let way = 0; way < 2; way++) for (let i = way; i <= (way ? 18 : 34); i++) for (let sg = 1; sg >= -1; sg -= 2) {          // along his way; along an edge that runs beside him it is better to move over a little
      if (way && best < 0.06) { i = 99; break; } const d = sg * i * 0.01; if (i === 0 && sg < 0) continue; const px = x + (way ? mz : mx) * d, pz = z + (way ? -mx : mz) * d, g = this.ground(px, pz), at = a => this.ground(px + sx * a, pz + cz * a) - g; let hang = 0;
      const gh = at(-b.heelBack - 0.012), gt = at(b.ball + b.toeLen + 0.018); if (gh > 0.03 || gt > 0.03 || Math.abs(at(b.ball * 0.5)) > 0.03) continue;    // heel or toe in the step, or nothing under him
      if (gh < -0.03) { if (Math.abs(at(0.045)) > 0.03) continue; hang += 0.02; } if (gt < -0.03) { if (Math.abs(at(b.ball + 0.004)) > 0.03) continue; hang += 0.01; } if (gt < 0.03 && at(b.ball + b.toeLen + 0.10) > 0.03) hang += 0.10 * (1 - 0.8 * on);
      let c = i * 0.01 + hang; if (f.ng != null && Math.abs(g - f.ng) > 0.03) c += late ? 1 : f.down ? 0.05 : 0.30; if (o.down) { const e = Math.abs(g - o.g); if (e > 0.27) c += 1; if (halt) c += e > 0.03 ? 0.30 * on : 0; else if (on > 0.3 && e < 0.03) c += 0.26 * on; if (!halt && on > 0.2 && u > 0.25 && (px - o.x) * mx + (pz - o.z) * mz < 0.10) c += 0.5 * sm(on * 1.6); } if (i && c < best) c += 2 * Math.max(0, hyp(px - this.hX, pz - this.hZ) - this.hR); if (c < best) { if (this.hold && i) { this.hold(px, pz, x, z, _s); if (Math.abs(_s[0] - px) + Math.abs(_s[1] - pz) > 0.001) continue; } best = c; bx = px; bz = pz; bg = g; }
      if (i * 0.01 > best) { i = 99; break; }
    }
    if (bg == null) bg = this.ground(x, z); f.ng = bg; _s[0] = bx; _s[1] = bz; return bg;
  }

  /** The path of the body, and the same rule run ahead of time so the feet know where he will be. */
  ahead(wx, wz, dt, plan) {
    const h = this.h, us = hyp(this.ux, this.uz), ws = hyp(wx, wz);
    const down = plan ? 0 : sm((us - ws - 0.6) / 1.2) * this.run, lim1 = mix(lin(Math.max(us, ws), 1.9, h.accWalk, 4.0, h.accRun), h.accDown, down) * (this.s.vigour ?? 1), hurry = plan ? 0 : sm((ws - 2.25) / 1.2), aN = mix(h.accNow, 4.0, hurry), lim0 = mix(aN * (this.s.vigour ?? 1), lim1, this.run);
    // the foot he stands on can only do so much; the real change comes with the next foot
    const tn = this.walking ? (1 - Math.max(this.f[0].ph, this.f[1].ph)) / this.rate : 0.30; let clock = 0;
    let x = this.bx, z = this.bz, ux = this.ux, uz = this.uz, ax = this.ax, az = this.az, th = this.th, td = this.thd;
    { const a = this.f[0], c = this.f[1], k = a.down && (!c.down || a.load > c.load) ? a : c, tw = (this.th - k.yaw + k.s * h.toeOut * D2R) * Math.sign(this.thd || 1); this.twist = tw; }
    const tm0 = lin(us, 0.3, h.turnSpot, 1.0, h.turnMax) * (this.s.vigour ?? 1), tm1 = clamp((h.twistD * D2R - this.twist) * 7, 0.25, tm0); let tm = this.run > 0.5 ? h.turnMax : tm1;
    const am = lin(us, 0.3, h.turnAcc0, 1.0, h.turnAcc) * (this.s.vigour ?? 1);
    let rn = this.run, rT = this.runT; const vg = this.s.vigour ?? 1, lw = Math.min(lim1, mix(h.accWalk, 4.6, hurry) * vg);      // he breaks into a run only when he is fast enough: until then he gains speed as a walker does
    let want = this.want; const pw = this._pw || (this._pw = new Float64Array(3));
    const easy = !(this.walking && this.step1d) && this.run < 0.5; this.goT = this.walking ? (this.goT || 0) + dt : 0;             // from standing he first leans, then goes
    const go = (d) => {
      let w1 = want; if (plan) { plan(clock + d, x, z, pw); w1 = pw[2]; plan(clock, x, z, pw); wx = pw[0]; wz = pw[1]; want = pw[2]; }          // somebody who knows his way: the wish of every moment ahead
      const l0 = clock > 0 ? mix(aN * vg, lim1, rn) : lim0, lim = mix(easy ? l0 * mix(plan ? 1 : mix(h.easeIn, 0.6, hurry), 1, sm((this.goT + clock) / mix(h.easeT, 0.5, hurry))) : l0, mix(lw, lim1, rn), sm((clock - tn + 0.06) / 0.12)); clock += d;
      const gq = plan || this.run > 0.3 ? 1 : 1 - (1 - h.turnFirst) * sm((Math.abs(wrap(want - th)) - 0.7) / 0.9) * (1 - sm((hyp(ux, uz) - 0.3) / 0.5));      // from standing he first turns, then goes
      let vx = wx, vz = wz; const W = this.wW; if (this.mind) { W[0] = wx; W[1] = wz; this.mind(x, z, ux, uz, W); vx = W[0]; vz = W[1]; }
      const tu = !plan && wx * wx + wz * wz < 0.0025 ? mix(h.tauHalt, h.tauU, sm((us - 0.8) / 0.5)) : h.tauU; let ex = (vx * gq - ux) / tu, ez = (vz * gq - uz) / tu; const m = hyp(ex, ez);
      if (m > lim) { ex *= lim / m; ez *= lim / m; }
      const k = 1 - Math.exp(-d / h.jerkTau); ax += (ex - ax) * k; az += (ez - az) * k;
      ux += ax * d; uz += az * d; x += ux * d; z += uz * d; if (this.mind && (W[2] || W[3])) { x += W[2]; z += W[3]; const l = hyp(W[2], W[3]), nx = W[2] / l, nz = W[3] / l, v = Math.min(0, ux * nx + uz * nz), a = Math.min(0, ax * nx + az * nz); ux -= v * nx; uz -= v * nz; ax -= a * nx; az -= a * nz; } { const v = hyp(ux, uz), w = hyp(wx, wz); if (w > 2.25 && v > 1.0) rT = 1; else if (w < 2.25 && v < 2.0) rT = 0; rn += clamp(rT - rn, -d / 0.38, d / 0.38); }
      const e = wrap(want - th), ae = Math.abs(e), ff = plan ? wrap(w1 - want) / d * h.turnFF : 0, vd = clamp(Math.min(tm, h.turnW * ae, Math.sqrt(1.2 * am * ae)) * Math.sign(e) + ff, -tm, tm); td += clamp((vd - td) / 0.05, -1.5 * am, am) * d; th += td * d;
    };
    go(dt); clock = 0; tm = tm0; rn = this.run; rT = this.runT; this.bx = x; this.bz = z; this.ux = ux; this.uz = uz; this.ax = ax; this.az = az; this.th = th; this.thd = td;
    const X = this.px, Z = this.pz, A = this.pax, C = this.paz, T = this.pth, U = this.pux, V = this.puz;
    const Rn = this.prn || (this.prn = new Float64Array(N + 1)); Rn[0] = rn;
    X[0] = x; Z[0] = z; A[0] = ax; C[0] = az; T[0] = th; U[0] = ux; V[0] = uz;
    for (let i = 1; i <= N; i++) { go(DT); X[i] = x; Z[i] = z; A[i] = ax; C[i] = az; T[i] = th; U[i] = ux; V[i] = uz; Rn[i] = rn; }
  }
  at(arr, t) { t /= DT; if (t <= 0) return arr[0]; if (t >= N) return arr[N] + (arr === this.px ? this.pux[N] : arr === this.pz ? this.puz[N] : 0) * (t - N) * DT; const i = t | 0; return arr[i] + (arr[i + 1] - arr[i]) * (t - i); }

  setOff(beta, turnErr, early = 0) {
    const h = this.h;
    // which foot first: the inner one if he turns, else the one with less weight on it
    const e = wrap(this.at(this.pth, 1.0) - this.th); let first = this.stirFoot != null ? this.stirFoot : Math.abs(e) > 0.4 ? (e > 0 ? 0 : 1) : (this.f[0].load < this.f[1].load - 0.04 ? 0 : this.f[1].load < this.f[0].load - 0.04 ? 1 : (this.s.firstFoot ?? 1));
    this.stirFoot = null; this.step1 = 1; this.step1d = 0; const lead = (h.leadIn + (this.led ? 0 : h.leadPad) + early) * h.step1 * Math.max(this.cadence(0.7), this.rate1()) / 2; if (this.pos && !this.stirred) this.shove = (this.shove || 0) + clamp(hyp(this.ax, this.az) + 1.0, 0, 2) * 0.14 * (this.s.vigour ?? 1); this.stirred = false;                      // he presses into the ground this long before the foot leaves
    let p = beta - lead; this.goP = p; this.goA = p; this.goF = first; this.goB = turnErr > 0.45 ? 0 : 1; this.apx = 0; if (first === 1) p -= 0.5; this.ph = p - Math.floor(p);
    this.walking = true; this.tempo = 0; if (Math.abs(this.glY || 0) > 0.15 && this.rnd() < 0.5) { this.glT = Math.min(this.glT, 0.15 + 0.35 * this.rnd()); this.glHome = true; }       // he is off: the eyes go where he goes
    this.f[first].live = true; { const q = this.ph + (first ? 0 : 0.5); this.f[1 - first].live = q - Math.floor(q) < 0.5; }     // the other foot has its landing behind it, or is about to
    for (const f of this.f) { f.landed = false; f.hs = 0; }
    this.newStep(this.f[first]); this.newStep(this.f[1 - first]);
    { const f = this.f[1 - first]; f.first0 = true; f.k00 = f.pk ?? 0.16; f.p00 = this.ph + (f.s > 0 ? 0 : 0.5); f.p00 -= Math.floor(f.p00); if (f.p00 > 0.6) f.p00 -= 1; this.f[first].first0 = false; f.eG = 0; }
  }
  /** a step is never the same twice: drawn once per step, and it remembers a little of the last one */
  newStep(f) {
    const h = this.h, k = this.s.uneven ?? 1; f.eL = 0.35 * f.eL + 0.017 * k * this.gauss(); f.eW = 0.3 * f.eW + 0.025 * k * this.gauss();
    f.eT = 0.4 * f.eT + 2.5 * D2R * k * this.gauss(); f.eH = 0.3 * (f.eH || 0) + 2.4 * k * this.gauss(); f.eK = h.varyK * k * this.gauss(); f.eC = 0.3 * f.eC + h.varyC * k * this.gauss(); f.eU = h.varyU * k * this.gauss(); f.eZ = h.varyZ * k * this.gauss();
    this.tempo = (this.tempo || 0) * 0.4 + 0.009 * k * this.gauss();
  }
  /** nor is a swing of the arm or a turn of the chest: small extra waves, drawn anew at every landing and led over softly */
  vary() { const k = (this.s.uneven ?? 1) * (this.s.calm ? 0 : 1) * this.h.vary; for (let i = 0; i < 144; i++) this.vT[i] = 0.35 * this.vT[i] + 1.05 * k * this.gauss(); this.thT = clamp(1 + 0.75 * k * this.gauss(), -0.6, 2.8); }
  liftOff(f, ph) {
    f.fresh = true; f.swinging = false;
    const W = f.was || [0, 0, 0, 0, 0, 0], q = this.h.offLead, d = (v, i) => (v || 0) + q * ((v || 0) - W[i]);      // the speeds are measured over the last two pictures: carried on to this one
    f.k0 = f.pk; f.k0d = d(f.pkd, 4); f.u0 = f.pu; f.u0d = d(f.pud, 5);
    f.down = false; f.phOff = ph; f.a0 = f.pa; f.a0d = d(f.pad, 0); f.r0 = f.pr; f.r0d = d(f.prd, 1); f.l0 = f.pl; f.l0d = d(f.pld, 2); f.d0 = f.pd; f.d0d = d(f.pdd, 3);
    f.gx = f.x; f.gz = f.z; f.gg = f.g; f.pit0 = f.pitch; f.toe0 = f.toe || 0; f.gy0 = f.yaw; f.plan = null; f.L0 = [f.A[0], f.A[1], f.A[2]]; f.Lv = f.Av ? [f.Av[0], f.Av[1], f.Av[2]] : [0, 0, 0]; this.newStep(f);
  }
  land(f) {
    const h = this.h; this.step1d = 1; this.hurry = 0;
    f.down = true; f.x = f.tx + (f.ofx || 0); f.z = f.tz + (f.ofz || 0); f.g = f.ng ?? f.tg; f.dg = f.g - (f.gg ?? f.g); f.rel = f.g - this.f[f.s > 0 ? 1 : 0].g; f.yaw = f.tyaw; f.hs = f.hsT; f.hsd = f.hsT > 0 ? h.pitchIn * Math.min(this.amp, 1.8) * (1 - 0.5 * this.run) * clamp(f.hsT / 0.2, 0, 1) : 0; f.tc = 0; f.landed = true; f.n = (f.n || 0) + 1; f.ranIn = this.run > 0.5; f.pitL = f.hsT; f.kM = null; f.k1 = f.pk; f.k1d = clamp(f.pkd || 0, 0, 2.5); f.eG = 1.3 * (this.s.uneven ?? 1) * this.gauss(); f.pitch0 = f.pitch;
    const o = this.f[f.s > 0 ? 1 : 0];
    { const l = f.s * Math.sin((f.edge || 0) * D2R * Math.min(1, this.amp / 0.6)) * this.b.ankle - (f.lo || 0); f.x -= Math.cos(f.yaw) * l; f.z += Math.sin(f.yaw) * l; }
    if (!this.first) this.strike(f); this.vary();
    // stop here? the other foot would only shuffle
    const uN = hyp(this.pux[8], this.puz[8]);
    if (uN < 0.12) { this.tries = (this.tries || 0) + 1; this.stay(f, o, 0.12 + 0.07 * this.rnd(), 0.25); } else this.tries = 0;
  }
  /** he is where he wants to be, on foot f, and the other one, o, stands well enough: he stands */
  stay(f, o, near, turn) {
    this.aim(o, f, this.betaN); let far = hyp(o.nx - o.x, o.nz - o.z), dy = Math.abs(wrap(o.nyaw - o.yaw));
    { const i = 8, t = this.pth[i], sn = Math.sin(t), cs = Math.cos(t), W = this.stanceW() / 2 + (o.oz || 0), l = (o.x - this.px[i]) * cs - (o.z - this.pz[i]) * sn, a = (o.x - this.px[i]) * sn + (o.z - this.pz[i]) * cs + (this.h.copBack + this.h.copFront) / 2, d = hyp(l - o.s * W, Math.max(0, Math.abs(a) - 0.06)); if (d < far) { far = d; dy = Math.min(dy, Math.abs(wrap(o.yaw - t - o.s * (this.h.toeStand + this.h.toeOut) * D2R))); } }      // or it stands well enough for a man who stays here for a moment, wherever he goes after that
    if (!this.flat && (this.tries || 0) < 4 && (Math.abs((o.ng ?? o.g) - o.g) > 0.05 || Math.abs(f.g - o.g) > 0.05)) return;          // one foot a tread lower: nobody stays like that, he brings the feet together
    if (far < near && dy < 0.22 && Math.abs(wrap(this.want - this.th)) < turn && (this.off || 0) < 0.03) { this.walking = false; this.shift = clamp((f.s > 0 ? 1 : -1) * 0.25, -1, 1); this.shiftTo = this.shift; this.shiftT = 0; this.shiftN = 0.8 + 2.4 * this.rnd(); this.restT = 0; this.restN = 0.8 + 2.2 * this.rnd(); }
  }

  /** two shoes cannot be in one place: how far a foot at x, z must keep further to its own side to pass the standing foot o */
  apart(x, z, yaw, o, side, need) {
    const b = this.b, e0 = -0.6 * b.heelBack, e1 = b.ball + 0.75 * b.toeLen, so = Math.sin(o.yaw), co = Math.cos(o.yaw), st = Math.sin(yaw), ct = Math.cos(yaw), dx = x - o.x, dz = z - o.z; let m = 0; if (dx * dx + dz * dz > 0.25) return 0;
    for (let k = 0; k < 5; k++) {
      const a = e0 + (e1 - e0) * k / 4, px = dx + st * a, pz = dz + ct * a, qx = so * a - dx, qz = co * a - dz;
      let u = px * so + pz * co, e = u < e0 ? e0 - u : u > e1 ? u - e1 : 0; if (e < need) m = Math.max(m, Math.sqrt(need * need - e * e) - (px * co - pz * so) * side);
      u = qx * st + qz * ct; e = u < e0 ? e0 - u : u > e1 ? u - e1 : 0; if (e < need) m = Math.max(m, Math.sqrt(need * need - e * e) + (qx * ct - qz * st) * side);
    } return Math.min(m, 0.25);
  }
  /** a footprint that would tread on the other foot goes the shortest way free: to its own side, before the toes, or behind the heel */
  beside(o, x, z, yaw, side) {
    const b = this.b, need = this.h.shoes, e0 = -0.6 * b.heelBack, e1 = b.ball + 0.75 * b.toeLen, so = Math.sin(o.yaw), co = Math.cos(o.yaw), st = Math.sin(yaw), ct = Math.cos(yaw), q0x = o.x + so * e0, q0z = o.z + co * e0, q1x = o.x + so * e1, q1z = o.z + co * e1; let best = 9, bx = 0, bz = 0;
    for (let k = 0; k < 4; k++) {
      const dx = k === 0 ? co * side : k === 1 ? so : k === 2 ? -so : ct * side, dz = k === 0 ? -so * side : k === 1 ? co : k === 2 ? -co : -st * side, w = k === 2 ? 1.25 : 1; let last = 0;
      for (let m = 0; m * w < Math.min(best, 0.31); m += 0.02) { const px = x + dx * m, pz = z + dz * m, d = seg2(px + st * e0, pz + ct * e0, px + st * e1, pz + ct * e1, q0x, q0z, q1x, q1z); if (d >= need) { const g = m > 0 ? m - 0.02 * (d - need) / Math.max(d - last, 1e-4) : 0; if (g * w < best) { best = g * w; bx = dx * g; bz = dz * g; } break; } last = d; }
    } _s[0] = x + bx; _s[1] = z + bz;
  }
  /** The footprint: where he will be when he stands over it, moved against his acceleration, a little to the side. */
  aim(f, o, beta) {
    const h = this.h; let T = 1 / this.rate, tl = (1 - f.ph) * T, bl = beta;
    if (this.walking && Math.abs(this.at(this.prn, Math.min(tl, 1.2)) - this.run) > 0.01) {      // breaking into a run, or out of it: the steps to come keep another time than this one
      let p = f.ph, t = 0; for (let i = 0; i < N && p < 1; i++) { const v = hyp(this.pux[i], this.puz[i]), r = this.prn[i], q = mix(this.rate, this.cadence(v, r) / 2, Math.min(1, Math.abs(r - this.run))), d = Math.min(DT, (1 - p) / q); p += q * d; t += d; T = 1 / q; bl = mix(beta, this.beta(v, r), Math.min(1, Math.abs(r - this.run))); } tl = t;
    }
    let tm = tl + bl * T * 0.5;
    if (f.down && !this.walking) return;
    const th = this.at(this.pth, Math.min(tl + 0.12, tm)), rl = Math.abs(wrap(this.at(this.pth, tl + 0.12) - this.at(this.pth, Math.max(0, tl - 0.12)))) / 0.24, thf = this.at(this.pth, tl + h.footAhead * (1 - this.run) * mix(sm((rl - 0.15) / 0.7), 1, sm(hyp(this.at(this.pux, tm), this.at(this.puz, tm)) / 0.3))), sx = Math.sin(th), cz = Math.cos(th);
    let x = this.at(this.px, tm), z = this.at(this.pz, tm);
    const ux = this.at(this.pux, tm), uz = this.at(this.puz, tm), w2 = this.w * this.w, um = hyp(ux, uz);
    const fs = this.walking && !this.step1d ? sm(um / 0.6) * (1 - this.run) : 0, k = mix(1, mix(0.55, h.brkFoot, this.brk || 0), this.run) * (1 - h.firstFall * fs); { const ax = this.at(this.pax, tm), az = this.at(this.paz, tm), c = um > 0.3 ? (ax * uz - az * ux) / (um * um) * (mix(1, h.runBank, this.run) * (1 - h.firstFall * fs) - k) : 0; x -= (k * ax + c * uz) / w2; z -= (k * az - c * ux) / w2; }      // who leans into a bend puts his feet out
    const W = mix(mix(this.stanceW(), h.width * (this.s.width ?? 1) * this.b.height / 1.8, sm(um / 0.8)) * (1 - h.turnNarrow * sm(Math.abs(this.thd) / 1.2) * (1 - sm(um / 0.7))), h.runWidth, this.run) / 2;
    const mid = mix((h.copBack + h.copFront) / 2, h.runMid + h.runMidV * (um - 3.4), this.run), side = f.s * W + f.eW * (1 - 0.4 * this.run), fwd = -mid + f.eL * um * T * 0.5 + h.firstFar * um * fs;
    x += cz * side + sx * fwd; z += -sx * side + cz * fwd;
    if (um < 0.5 && f.ox) { const q = 1 - sm(um / 0.5), oz = f.s * f.oz * q, ox = f.ox * q; x += cz * oz + sx * ox; z += -sx * oz + cz * ox; }
    // no footprint further from the hips than a leg reaches without sinking to the ground
    { const e = Math.exp(-3 * tl), hx = this.at(this.px, tl) - (this.bx - this.cx) * e, hz = this.at(this.pz, tl) - (this.bz - this.cz) * e, dx = x - hx, dz = z - hz, d = hyp(dx, dz), rl = this.at(this.prn, Math.min(tl, 1.2)), a = mix(h.reach0, h.reachR, rl) * this.b.leg, c = a + 0.12 * this.b.leg; this.hX = hx; this.hZ = hz; this.hR = c; if (d > a) { const q = (a + (c - a) * Math.tanh((d - a) / (c - a))) / d; x = hx + dx * q; z = hz + dz * q; } }
    // never across the standing foot
    if (o.down) { const rx = x - o.x, rz = z - o.z, lat = (rx * cz - rz * sx) * f.s, need = h.notOver + 0.02 * (1 - this.run) - h.crossBy * (1 - this.run) * (this.inTurn || 0) * sm((Math.abs(rx * sx + rz * cz) - 0.15) / 0.25); if (lat < need) { const d = Math.min(need - lat, 0.22); x += cz * d * f.s; z -= sx * d * f.s; } }
    const turnIn = wrap(mix(thf, th, this.run) - this.at(this.pth, tl)) * f.s, hipOut = mix(h.hipOut, 0.62, this.run), hipIn = mix(h.hipIn, 0.50, this.run), hipTurn = turnIn > 0 ? hipOut * Math.tanh(turnIn / hipOut) : -hipIn * Math.tanh(turnIn * turnIn / (0.2 * (1 - this.run) - turnIn + 1e-9) / hipIn);      // a hip turns the foot only so far out, and less in
    let g = 0, yaw = this.at(this.pth, tl) + f.s * hipTurn + f.s * (h.toeStand * (1 - sm(um / 0.55)) + h.toeOut * (this.s.toeOut ?? 1) + (this.s.toeD ?? 0) + (f.s > 0 ? 1.2 : -1.2)) * D2R * mix(1, 0.55, this.run) + f.eT + f.s * ((um < 0.5 ? (f.oy || 0) * (1 - sm(um / 0.5)) : 0) + this.odd[f.s > 0 ? 0 : 1].out * D2R);
    { const in0 = -f.s * wrap(yaw - this.at(this.pth, tl)); if (in0 > 0.38) yaw += f.s * (in0 - 0.38 - 0.12 * Math.tanh((in0 - 0.38) / 0.12)); }      // toes far inwards: no
    if (o.down && this.run < 0.5 && this.apart(x, z, yaw, o, f.s, h.shoes) > 0) { this.beside(o, x, z, yaw, f.s); x = _s[0]; z = _s[1]; }
    if (this.hold) { this.hold(x, z, this.at(this.px, tl), this.at(this.pz, tl), _s); x = _s[0]; z = _s[1]; }
    if (!this.flat) { g = this.settle(f, o, x, z, yaw, th); x = _s[0]; z = _s[1]; } else f.ng = 0;
    if (this.flat && !f.down && this.fx && this.run < 0.5) {         // no further to the side than the leg reaches from where his weight will be then: the rest is left to the next step
      const k = clamp(tl / 0.05, 0, 23.999), i = k | 0, wx = mix(this.fx[i], this.fx[i + 1], k - i), wz = mix(this.fz[i], this.fz[i + 1], k - i), l = (x - wx) * cz - (z - wz) * sx, m = h.wideMax * this.b.leg, a = Math.abs(l);
      if (a > m * 0.8) { const d = (a - (m * 0.8 + m * 0.2 * Math.tanh((a - m * 0.8) / (m * 0.2)))) * Math.sign(l) * (1 - this.run * 2); x -= cz * d; z += sx * d; }
    }
    f.nx = x; f.nz = z; f.nyaw = yaw;
    if (!f.down) {                                                   // the foot in the air is led to a new place, never thrown there
      const q = this.dt, M = f.mj || (f.mj = new Float64Array(6)); if (f.fresh) { f.fresh = false; f.tx = x; f.tz = z; f.tyaw = yaw; M.fill(0); f.tg = g; f.vg = 0; }
      // with the least jerk that still gets it there in time; what cannot be reached any more is left to the next step
      const tr = Math.max(tl, 0.085), far = 0.012 + h.footAcc * tr * tr / 5.77; let dx = x - f.tx, dz = z - f.tz, dy = clamp(wrap(yaw - f.tyaw), -far * 4, far * 4); const m = hyp(dx, dz); if (m > far) { dx *= far / m; dz *= far / m; }
      const a = 60 / (tr * tr * tr), b = 36 / (tr * tr), c = 9 / tr, D = 1 + c * q + b * q * q;   // taken a little implicitly: calm at any rate of pictures
      M[1] = (M[1] + q * (a * dx - b * M[0])) / D; M[0] += M[1] * q; f.tx += M[0] * q; M[3] = (M[3] + q * (a * dz - b * M[2])) / D; M[2] += M[3] * q; f.tz += M[2] * q; M[5] = (M[5] + q * (a * dy - b * M[4])) / D; M[4] += M[5] * q; f.tyaw += M[4] * q;
      { const w = 18, k = q * w * w, c = 2 * w * q; f.vg += (g - f.tg) * k * 2.2 - c * 1.5 * f.vg; f.tg += f.vg * q; }
    }
  }

  /** The pressure point now and in the time to come; the body is its smoothed copy. */
  weight(dt, beta) {
    const f0 = this.f[0], f1 = this.f[1], h = this.h, w = this.w, T = 1 / this.rate, run = this.run;
    // standing: slow shift of weight from leg to leg, and sway that never stops
    const n = this.nv; if (!this.walking) this.idle(dt);
    const mx = (f0.x + f1.x) / 2, mz = (f0.z + f1.z) / 2, sx = Math.sin(this.th), cz = Math.cos(this.th);
    const dx = (f0.x - f1.x) / 2, dz = (f0.z - f1.z) / 2, rs = Math.max((this.s.restless ?? 1) - 1, 0), sw = this.shift * 0.62 + (0.05 + 0.03 * rs) * n[1] + (this.sway = clamp(0.16 * rs * n[28], -0.4, 0.4)) * Math.sin(this.swP = (this.swP || 0) + dt * (2.3 + 0.8 * n[29]));
    const fw = (h.copBack + h.copFront) / 2 + (0.010 + 0.006 * rs) * n[2] + h.standF;
    const Sx = mx + dx * sw + sx * fw, Sz = mz + dz * sw + cz * fw;
    const c = this._c || (this._c = [0, 0]), M = 24, d = 0.05, X = this.qx || (this.qx = new Float64Array(M + 1)), Z = this.qz || (this.qz = new Float64Array(M + 1));
    for (let k = 0; k < M; k++) {
      const t = (k + 0.5) * d, en = this.walking ? clamp(this.eng + t / 0.30, 0, 1) : clamp(this.eng - t / 0.45, 0, 1), g = sm(en); let x = Sx, z = Sz;
      if (g > 0.001) { this.press(t, T, beta, c); x = mix(Sx, c[0], g); z = mix(Sz, c[1], g); }
      X[k] = x; Z[k] = z;
    }
    const p0x = X[0], p0z = Z[0];
    // where the weight wants to be, worked out backwards from the end; then the body itself, run forward: he knows where he will be at the next landing
    const q0 = Math.exp(-w * d), tt = M * d + 0.3; X[M] = this.walking ? this.at(this.px, tt) : Sx; Z[M] = this.walking ? this.at(this.pz, tt) : Sz;
    for (let k = M - 1; k >= 0; k--) { X[k] = q0 * X[k + 1] + (1 - q0) * X[k]; Z[k] = q0 * Z[k + 1] + (1 - q0) * Z[k]; }
    const FX = this.fx || (this.fx = new Float64Array(M + 1)), FZ = this.fz || (this.fz = new Float64Array(M + 1)); FX[0] = this.cx; FZ[0] = this.cz; if (this.first) { FX[0] = X[0]; FZ[0] = Z[0]; }
    const erx = this.first ? 0 : this.xix - X[0], erz = this.first ? 0 : this.xiz - Z[0], q1 = Math.exp(-w * (h.press - 1) * d); let ek = 1;
    for (let k = 0; k < M; k++) { FX[k + 1] = FX[k] * q0 + (1 - q0) * ((X[k] + X[k + 1]) / 2 + erx * ek); FZ[k + 1] = FZ[k] * q0 + (1 - q0) * ((Z[k] + Z[k + 1]) / 2 + erz * ek); ek *= q1; }
    let rx = X[0], rz = Z[0];
    if (run > 0.001) { const a = run; const l = 1 / w - dt; rx = mix(rx, this.bx + this.ux * l, a); rz = mix(rz, this.bz + this.uz * l, a); }
    if (this.first) { this.xix = rx; this.xiz = rz; }
    // the wish can change at once, the body cannot: he can only press harder with the heel, the toe or the edge of the foot he stands on.
    // What that cannot do has to wait for the next foot: the plan moves along with him.
    const ex = this.xix - rx, ez = this.xiz - rz, sn = Math.sin(this.th), cs = Math.cos(this.th);
    this.both = mix(this.both ?? 1, f0.down && f1.down ? 1 : 0, 1 - Math.exp(-dt / 0.04)); const S = this.lean(ex * h.press, ez * h.press, p0x, p0z), pf = S[0], pl = S[1];
    const of = ex - pf / h.press, ol = ez - pl / h.press, eo = hyp(of, ol);
    if (this.walking && run < 0.99) {                                // what the next footprint has to make good: the error as it will have grown by then
      const a = f0.down ? f1 : f0, nl = (1 - Math.max(f0.ph, f1.ph)) * T, g = Math.exp(-w * nl); let ox = of, oz = ol;
      if (!a.down) { const s = g * (1 - Math.exp(-w * 0.5 * T)), qx = ex - (a.nx - a.tx) * s, qz = ez - (a.nz - a.tz) * s, q = this.lean(qx * h.press, qz * h.press, p0x, p0z); ox = qx - q[0] / h.press; oz = qz - q[1] / h.press; }   // the foot is still on its way there
      const k = (1 - run) * (1 - Math.exp(-dt * h.follow)) / Math.max(g, 0.22), m = hyp(ox, oz) * k; if (m > 1e-6) { let q = m > 2.2 * dt ? k * 2.2 * dt / m : k; const nx = this.bx + ox * q - this.cx, nz = this.bz + oz * q - this.cz, far = mix(h.farGo, 0.26 + 0.05 * hyp(this.ux, this.uz), this.step1d ? 1 - this.step1 : 0); if (hyp(nx, nz) > far && nx * ox + nz * oz > 0) q = 0; this.bx += ox * q; this.bz += oz * q; }
    } else if (!this.walking) { const k = 1 - Math.exp(-dt / 0.35); this.bx += (mx + sx * fw - this.bx) * k; this.bz += (mz + cz * fw - this.bz) * k; }       // standing: his way begins between his feet
    // thrown off his way: it begins anew where he is, and as fast as he really goes
    if (this.walking && run < 0.5 && eo > h.lost && (this.cvx - this.ux) * this.ux + (this.cvz - this.uz) * this.uz < 0) { const uu = Math.max(hyp(this.ux, this.uz), 0.05), k = (1 - Math.exp(-dt / 0.12)) * sm((eo - h.lost) / 0.12) * ((this.cvx - this.ux) * this.ux + (this.cvz - this.uz) * this.uz) / (uu * uu); this.ux += this.ux * k; this.uz += this.uz * k; }
    // standing, and the weight has got away from under him: a step catches him, with the foot of the side he falls to
    this.off = eo; if (!this.walking) { this.tip = eo > 0.035 ? (this.tip || 0) + dt * (1 + 40 * eo) : 0; if (this.tip > 0.16) { this.tip = 0; this.stir = true; this.hurry = 1.9; const la = of * cs - ol * sn, fa = of * sn + ol * cs; this.stirFoot = Math.abs(la) > 0.4 * Math.abs(fa) ? (la > 0 ? 0 : 1) : (this.f[0].load < this.f[1].load ? 0 : 1); this.mend = null; } } else this.tip = 0;
    if (run < 0.5 && eo > 0.1) { const k = Math.max((1 - 0.1 / eo) * (1 - Math.exp(-dt / 0.08)), run < 0.01 ? 1 - 0.35 / eo : 0); this.xix -= of * k; this.xiz -= ol * k; }            // never further than a step can mend
    const ax = w * (this.xix - p0x - pf), az = w * (this.xiz - p0z - pl);
    // running: carried from flight to flight, a short damped follow
    const q = 13, bx = this.vxi - (q * q * ex + 2 * q * this.vxi) * dt, bz = this.vzi - (q * q * ez + 2 * q * this.vzi) * dt;
    this.vxi = mix(ax, bx, run); this.vzi = mix(az, bz, run); this.xix += this.vxi * dt; this.xiz += this.vzi * dt;
    const lx = this.xix + this.vxi * 2 / q * run, lz = this.xiz + this.vzi * 2 / q * run;
    const ocx = this.cvx, ocz = this.cvz; this.cvx = w * (lx - this.cx); this.cvz = w * (lz - this.cz);
    this.cx += this.cvx * dt; this.cz += this.cvz * dt;
    this.cax = this.first ? 0 : (this.cvx - ocx) / dt; this.caz = this.first ? 0 : (this.cvz - ocz) / dt;
    // who carries him now
    for (const f of this.f) {
      const g = this.gaitLoad(f.ph, beta, f), st = f.s > 0 ? 0.5 + 0.5 * sw : 0.5 - 0.5 * sw; f.load = f.down ? mix(st, g, sm(this.eng)) : 0;
    }
  }
  /** How far can he press? With the heel, the ball and the edge of the foot he stands on; on two feet anywhere between them. Wish in, what is possible out (never a hard edge). */
  lean(x, z, p0x, p0z) {
    const h = this.h, o = this._ln || (this._ln = [0, 0]), sn = Math.sin(this.th), cs = Math.cos(this.th), v = this.s.vigour ?? 1, q = this.both, soft = (a, l) => l * Math.tanh(a / l), rf = h.reachF * v, a = soft(x * sn + z * cs, rf), b = soft(x * cs - z * sn, h.reachS);
    o[0] = a * sn + b * cs; o[1] = a * cs - b * sn; if (q < 0.01) return o;
    const [f, g] = this.f; let dx = f.x - g.x, dz = f.z - g.z; const d = hyp(dx, dz); if (d < 0.05) return o; dx /= d; dz /= d;
    const fw = Math.abs(dx * sn + dz * cs), sw = Math.abs(dx * cs - dz * sn), eA = 0.10 * fw + 0.03 * sw, eB = (0.10 * sw + 0.04 * fw) * v, u = x * dx + z * dz, w = x * -dz + z * dx, c = (p0x - g.x) * dx + (p0z - g.z) * dz;
    const A = soft(u, Math.max(u > 0 ? d - c + eA : c + eA, 0.04)), B = soft(w, Math.max(eB, 0.04));
    o[0] = mix(o[0], A * dx - B * dz, q); o[1] = mix(o[1], A * dz + B * dx, q); return o;
  }
  /** he is a little faster and slower within each step */
  surge(ph) { const h = this.h; return mix(h.fwdM * Math.min(this.amp, 1.8) * Math.sin(2 * (TAU * ph - h.fwdPh)), -h.fwdRun * Math.sin(2 * (TAU * ph - h.fwdRunPh)), this.run); }
  /** how far the hip joints sit ahead of the middle of his weight: standing not at all, walking a little */
  hipA(v) { return mix(mix(this.h.hipStand + (this.s.hipStand ?? 0), this.h.hipAhead + this.h.hipBack + this.h.hipV * clamp(v - 1.1, -0.4, 0.6), sm(v / 0.9)), this.h.runHip, this.run); }
  /** the hip of leg f at its landing, t seconds from now: x, z */
  hipThen(f, t, o) {
    const h = this.h, k = clamp((t + this.dt) / 0.05, 0, 23.999), i = k | 0, r = this.run; let x = mix(this.fx[i], this.fx[i + 1], k - i), z = mix(this.fz[i], this.fz[i + 1], k - i);
    if (r > 0.001) { x = mix(x, this.cx + this.at(this.px, t) - this.bx, r); z = mix(z, this.cz + this.at(this.pz, t) - this.bz, r); }
    const th = this.at(this.pth, t), y = th + f.s * (this.yawAtLanding || 0), a = this.hipA(mix(hyp(this.at(this.pux, t), this.at(this.puz, t)), this.amp, Math.exp(-t / 0.22))) - (this.backNow || 0) + this.surge(0), hw = f.s * this.b.hipHalf;
    // and as far to the side as his hips will have swung by then
    const c = Math.cos(th), sn = Math.sin(th), l = (1 - r) * ((h.swayX - h.swayV * sm((this.amp - 1.15) / 0.45)) * clamp((x - this.at(this.px, t)) * c - (z - this.at(this.pz, t)) * sn, -0.05, 0.05) * sm(this.eng) * (this.s.sway ?? 1) + this.sideL[0] * f.s + this.sideL[1]);
    o[0] = x + sn * a + c * l + Math.cos(y) * hw + Math.sin(y) * this.b.hipFwd; o[1] = z + c * a - sn * l - Math.sin(y) * hw + Math.cos(y) * this.b.hipFwd; return th;
  }
  gaitLoad(p, beta, f) {
    const ds = Math.max(beta - 0.5, 0.04);
    if (f && f.down && !f.live) return p > 0.5 ? sm((p - 1 + 0.10) / 0.10) : 1;   // the first standing leg takes over before it "lands"
    if (p >= beta) return 0;
    if (p < ds) return sm(p / ds); if (p > beta - ds) return sm((beta - p) / ds); return 1;
  }
  press(t, T, beta, out) {
    const h = this.h, run = this.run; let X = 0, Z = 0, W = 0, bx = 0, bz = 0, bw = -1;
    for (let i = 0; i < 2; i++) {
      const f = this.f[i]; let p = f.ph + t / T, n = 0; const p0 = p; while (p >= 1) { p -= 1; n++; }
      let x, z, yaw, live = f.live;
      if (n === 0) { if (f.down) { x = f.x; z = f.z; yaw = f.yaw; } else { if (p >= beta || run > 0.5) continue; x = f.gx; z = f.gz; yaw = f.gy0; } }      // a foot that had to leave early: the weight still goes over as it was meant to
      else {
        if (f.down && !f.live && n === 1) { x = f.x; z = f.z; yaw = f.yaw; live = true; }
        else {
          const m = (f.down && !f.live) ? n - 1 : n;
          const tl = t - p * T, tm = tl + beta * T * 0.5, th = this.at(this.pth, tl + 0.12);
          if (m === 1) { x = f.down ? f.nx : f.tx; z = f.down ? f.nz : f.tz; yaw = f.down ? f.nyaw : f.tyaw; }
          else {
            const w2 = this.w * this.w, W2 = this.walkW() / 2 * f.s; x = this.at(this.px, tm) - this.at(this.pax, tm) / w2; z = this.at(this.pz, tm) - this.at(this.paz, tm) / w2;
            const mid = (h.copBack + h.copFront) / 2; x += Math.cos(th) * W2 - Math.sin(th) * mid; z += -Math.sin(th) * W2 - Math.cos(th) * mid; yaw = th;
          }
          live = true;
        }
      }
      const w = this.gaitLoad(p, beta, n === 0 ? f : null), al = mix(h.copBack, h.copFront, clamp(p / beta, 0, 1)), ou = h.copOut * f.s * Math.sin(Math.PI * clamp(p / beta, 0, 1));
      const sn = Math.sin(yaw), cs = Math.cos(yaw), qx = x + sn * al + cs * ou, qz = z + cs * al - sn * ou;
      X += w * qx; Z += w * qz; W += w; const cl = w + 0.001 * (1 - Math.min(p, 1 - p)); if (cl > bw) { bw = cl; bx = qx; bz = qz; }
    }
    if (W > 1e-3) { out[0] = X / W; out[1] = Z / W; } else if (bw >= 0) { out[0] = bx; out[1] = bz; } else { out[0] = this.at(this.px, t); out[1] = this.at(this.pz, t); }
  }
  /** where a standing foot likes to be, a little off the drawing: ahead, aside, turned */
  place(f) { const k = (this.s.uneven ?? 1) * (this.s.calm ? 0 : 1); f.ox = clamp(0.035 * k * this.gauss(), -0.09, 0.09); f.oz = clamp(0.018 * k * this.gauss(), -0.03, 0.05); f.oy = clamp(3 * k * this.gauss(), -6, 9) * D2R; }
  walkW() { return mix(this.h.width * (this.s.width ?? 1) * this.b.height / 1.8, this.h.runWidth, this.run); }
  idle(dt) {
    this.shiftT += dt; this.restT = (this.restT || 0) + dt;
    if (this.mend != null) {                                     // first the weight goes over to the other leg, then the foot leaves
      if (this.shift * this.mend < -0.62 || this.restT > 1.6) { const k = this.mend > 0 ? 0 : 1; this.place(this.f[k]); this.stirFoot = k; this.stir = true; this.mend = null; this.restT = 0; }
    } else if (this.restT > (this.restN ?? 2)) {                 // uncomfortable? a small step puts it right; and now and then he moves for no reason at all
      const [a, c] = this.f, sx = Math.sin(this.th), cz = Math.cos(this.th), dx = a.x - c.x, dz = a.z - c.z, lat = dx * cz - dz * sx, fwd = dx * sx + dz * cz, W = this.stanceW(), ya = Math.abs(wrap(a.yaw - this.th)), yc = Math.abs(wrap(c.yaw - this.th)), bad = lat < 0.45 * W || Math.abs(fwd) > 0.33 || Math.max(ya, yc) > 0.75;
      this.restT = 0; this.restN = bad ? 1.5 : (10 + 22 * this.rnd()) / Math.sqrt(this.s.restless ?? 1); if (bad || (!this.s.calm && this.rnd() < 0.15)) { this.mend = (bad ? ya > yc + 0.1 : this.rnd() < 0.5) ? 1 : -1; this.shiftTo = -0.86 * this.mend; this.shiftT = -1.2; this.anew(0.6); }
    }
    if (this.shiftT > this.shiftN) { this.shiftT = 0; this.anew(0.7); this.shiftN = (4 + 9 * this.rnd()) / (this.s.restless ?? 1); const r = this.rnd(); this.shiftTo = r < 0.25 ? 0.15 * this.gauss() : (this.shiftTo > 0 ? -1 : 1) * (0.45 + 0.4 * this.rnd()); }
    const k = 2.6 * Math.pow(this.s.restless ?? 1, 0.35); this.shiftv = (this.shiftv || 0) + (k * k * (this.shiftTo - this.shift) - 2 * k * (this.shiftv || 0)) * dt; this.shift += this.shiftv * dt;
  }

  trunk(dt, beta, u, inp) {
    const h = this.h, b = this.b, s = this.s, n = this.nv, run = this.run, e = sm(this.eng), th = TAU * this.ph, ph = this.ph; this.shv13 = this.shv ? this.shv[13] / D2R : 0;
    // how hard he is really walking: follows the speed of the body, not the wish
    const cv = hyp(this.cvx, this.cvz); this.amp += (Math.min(cv, 7) - this.amp) * (1 - Math.exp(-dt / 0.22)); const v = this.amp, vn = v / 1.3, go = this.go = sm(v / 0.65); this.offP = h.kneeOffP + h.kneeOffPV * clamp(v - 1.18, -0.6, 0.9); this.offW = mix(h.kneeOffPow, h.kneeOffPowS, sm((1.25 - v) / 0.4)); this.offP = Math.min(this.offP, beta - lin(v, 0.3, h.kneeOffT, 0.85, 0.155) * this.rate * (1 - run));
    // ---- height -----------------------------------------------------------------------------------------
    const legR = k => Math.sqrt(b.thigh * b.thigh + b.shin * b.shin + 2 * b.thigh * b.shin * Math.cos(k * D2R));
    const st = this.f[0].ph < 0.5 ? this.f[0] : this.f[1], nx = st === this.f[0] ? this.f[1] : this.f[0]; // st landed last, nx lands next
    const pst = st.ph;                                         // 0..0.5 since the last landing
    this.soft = Math.max(sm(((s.flat ?? 0) - 3) / 8), h.softA);            // who walks on bent knees is carried on a smooth path, and the knees follow; who walks on straight ones is lifted by them
    const ap = h.apex + h.apexV * clamp(v - 1.3, -0.6, 0.6), apexK = mix(h.kneeStandD + 1.5, h.kneeApexD * (s.kneeSoft ?? 1), go) + this.give + (s.flat ?? 0) * mix(0.9, 1, go) + (s.standKnee ?? 0) * (1 - go) + 9 * this.lvl;
    const apexOf = (g, f) => g + b.ankle + legR(Math.max(apexK + (f ? f.eH || 0 : 0), 3));
    // height at the next landing: the front leg, nearly straight, must reach its footprint
    const reach = (f, tgx, tgz, tg, hs, kn) => {
      const o = _c; this.hipThen(f, (1 - f.ph) / this.rate, o); const hx = o[0], hz = o[1];
      const c = Math.cos(hs), si = Math.sin(hs), back = hs > 0 ? b.heelBack * c - b.ankle * si - b.heelBack : 0, up = hs > 0 ? b.ankle * c + b.heelBack * si - h.heelSoft * sm(hs / 0.175) : hs < -0.02 ? (b.ankle - b.ballH) * c - b.ball * si + b.ballH : b.ankle;
      const axx = tgx + Math.sin(f.nyaw ?? f.yaw) * back, azz = tgz + Math.cos(f.nyaw ?? f.yaw) * back, d2 = (axx - hx) ** 2 + (azz - hz) ** 2, r = legR(kn ?? Math.max(h.kneeLandD + (s.kLand ?? 0) + this.give + 5 * this.lvl + this.odd[f.s > 0 ? 0 : 1].land + (f.eK || 0), 2));
      return tg + up + Math.sqrt(Math.max(r * r - d2, 0.2)) - b.hipHalf * Math.sin((this.rollAtLanding || 0) + f.s * this.pos2());
    };
    let y;
    if (this.walking && this.eng > 0) {
      const tgtx = nx.down ? nx.nx : nx.tx + (nx.ofx || 0), tgtz = nx.down ? nx.nz : nx.tz + (nx.ofz || 0);
      const gn = nx.down ? nx.ng ?? nx.g : nx.tg; let yc = reach(nx, tgtx ?? nx.x, tgtz ?? nx.z, gn, nx.hsT ?? 0.2);
      if (gn - st.g > 0.01) { const o = _c; this.hipThen(st, (1 - nx.ph) / this.rate, o); ankleOf(_a, b, h, st.x, st.g, st.z, st.yaw, -h.pushD * D2R, null); const r = legR(h.pushKneeD), d2 = (_a[0] - o[0]) ** 2 + (_a[2] - o[1]) ** 2, yt = _a[1] + Math.sqrt(Math.max(r * r - d2, 0.2)), k = sm((gn - st.g - 0.01) / 0.05); yc = mix(yc, Math.min(yc, yt), k); }
      const c0 = 1 - Math.cos(2 * TAU * ap) + h.up4 * (Math.cos(4 * TAU * ap) - 1);
      const xl = (0.5 - ap) * 2, a0 = apexOf(st.g, st), a1 = apexOf(gn, nx), Azn = clamp((mix(a0, a1, sm(xl)) - yc) / c0, 0.002, 0.14);
      // on bent knees: a soft wave, lowest just after the heel has landed, highest a little after the legs have passed, quicker up than down
      const so = this.soft, k2 = so * (s.bob ?? h.bobA) * 0.01 * Math.pow(clamp(v / 1.2, 0.1, 1.7), 1.4), k4 = so * (s.bob4 ?? h.bobA4) * 0.01 * clamp(v / 1.2, 0, 1.6), pb = 0.28 + (s.bobP ?? h.bobAP) + h.bobPV * clamp(v - 1.3, 0, 0.5), wave = q => k2 * (Math.cos(2 * TAU * (q - pb)) - Math.cos(2 * TAU * (ap - pb))) + k4 * (Math.cos(4 * TAU * (q - 0.215)) - Math.cos(4 * TAU * (ap - 0.215)));
      this.yNext = mix(a0, a1, sm(xl)) - (1 - so) * Azn * (1 - Math.cos(TAU * xl) + h.up4 * (Math.cos(2 * TAU * xl) - 1)) + wave(0.5);
      { const q = this.upw, g = nx === this.f[0] ? 1 : -1; this.yNext += (g * q[0] + q[2] + g * q[4] + q[6]) * e * Math.min(v / 1.25, 1.2) * (1 - run) + 0.0028 * n[3] * e * (1 - run); }      // the handwriting of the height as it will be at the landing
      // a long step pulls him down: the front leg never has to stretch out quite straight to reach the ground
      const drop = clamp(st.g - gn, 0, 0.3); let dipN = 0; if (so > 0.01) { const g = (this.yNext - reach(nx, tgtx ?? nx.x, tgtz ?? nx.z, gn, nx.hsT ?? 0.2, h.kneeLeastD)) / 0.005; dipN = Math.min(so * 0.005 * (g > 30 ? g : g < -30 ? 0 : Math.log(1 + Math.exp(g))), 0.035 + drop) * (1 - sm(((1 - nx.ph) / this.rate - 0.06) / (0.24 + 0.24 * sm(drop / 0.12)))); }      // seen for sure only in the last moments
      nx.dip = nx.dipN !== nx.n || nx.dip == null ? 0 : nx.dip + (dipN - nx.dip) * (1 - Math.exp(-dt / 0.05)); nx.dipN = nx.n; this.yNext -= nx.dip;
      const dip = nx.dip + (st.dip || 0) * (1 - sm(pst / 0.3));
      if (pst >= ap) { nx.Az = Azn; nx.apexFrom = a0; }
      const f = pst >= ap ? nx : st, x = pst >= ap ? (pst - ap) * 2 : (pst + 0.5 - ap) * 2;        // 0 apex .. 1 next apex
      const from = f.apexFrom ?? apexOf(f.g, f), to = pst >= ap ? apexOf(gn, nx) : apexOf(st.g, st);
      y = mix(from, to, sm(x)) - (1 - so) * (f.Az || 0.01) * (1 - Math.cos(TAU * x) + h.up4 * (Math.cos(2 * TAU * x) - 1)) + wave(pst) - dip;
    } else y = apexOf(Math.min(this.f[0].g, this.f[1].g));
    // running: caught by the leg, thrown, and in between nothing holds him: a stone's path
    if (run > 0) {
      const T = 0.5 / this.rate, tc = Math.min(beta / this.rate, T * 0.94), tf = T - tc, t = pst / this.rate, ld = h.runLandD + h.brkKneeD * this.brk + h.bnkKneeD * (this.bnk || 0), tgx = nx.down ? nx.nx : nx.tx, tgz = nx.down ? nx.nz : nx.tz;
      let yc = reach(nx, tgx ?? nx.x, tgz ?? nx.z, nx.down ? nx.g : nx.tg, h.runToe + h.brkToe * this.brk, ld), q = st.run0;
      if (!nx.down) { const lo = nx.tg + b.ankle + 0.88 * (b.thigh + b.shin); if (yc < lo) { const w = reach(nx, nx.nx, nx.nz, nx.tg, h.runToe + h.brkToe * this.brk, ld); if (w > yc) yc = mix(yc, w, sm((lo - yc) / 0.06)); } }      // turned round in full flight: the foot is still on its way to a nearer place, he does not squat for the old one
      if (!q || q.n !== st.n) { q = st.run0 = { n: st.n, y: (this.yR ?? yc) + (this.yRv ?? 0) * (dt - Math.min(t, dt)), v: this.yRv ?? -0.8 }; if (this.yR == null) q.y = yc; }
      const yt = yc + h.runRise * (1 - this.brk) * (1 - 0.8 * (this.bnk || 0)) + h.brkRise * this.brk, vt = clamp((yc - yt) / tf + G * tf / 2, 0.1, 2.2); let yr, vr;
      if (t < tc) { const x = t / tc, x2 = x * x, x3 = x2 * x, x4 = x3 * x, x5 = x4 * x, A = -G * h.runSoft * tc * tc, at = z => 0; yr = q.y * (1 - 10 * x3 + 15 * x4 - 6 * x5) + q.v * tc * (x - 6 * x3 + 8 * x4 - 3 * x5) + A * (0.5 * x2 - x3 + 0.5 * x4) + vt * tc * (-4 * x3 + 7 * x4 - 3 * x5) + yt * (10 * x3 - 15 * x4 + 6 * x5); q.yt = yt; q.vt = vt; }
      else { const w = t - tc, x = clamp(w / tf, 0, 1), y1 = q.yt ?? yt, v1 = q.vt ?? vt; yr = y1 + v1 * w - G * w * w / 2 + (yc - (y1 + v1 * tf - G * tf * tf / 2)) * sm(x); }
      this.yRv = this.yR == null ? -0.8 : clamp((yr - this.yR) / dt, -2.5, 2.5); this.yR = yr; this.yRunNext = yc;
      y = mix(y, yr, sm(run));
    } else { this.yR = null; }
    // standing: on one leg more than on the other, knees just off straight
    const yS = apexOf(Math.min(this.f[0].g, this.f[1].g)) + 0.002 * n[3] + b.leg * 0.0035 - 0.012 * Math.abs(this.shift);
    y = mix(yS, y, e);
    if (this.walking !== this.wasW) { if (!this.first) { this.yo = (this.yLast ?? y) - y; this.yov = this.yVel || 0; } this.wasW = this.walking; }
    if (this.yo || this.yov) { const w = 11, d = dt; this.yov += (-w * w * this.yo - 2 * w * this.yov) * d; this.yo += this.yov * d; y += this.yo; if (Math.abs(this.yo) < 1e-5 && Math.abs(this.yov) < 1e-4) this.yo = this.yov = 0; }
    { const g = this.walking && !this.first ? this.goT || 0 : 9, w = 9, q = h.sinkGo * (1 - run) * sm(g / 0.12) * (1 - sm((g - 0.55) / 0.35)); this.skv = (this.skv || 0) + (w * w * (q - (this.sk || 0)) - 2 * w * (this.skv || 0)) * dt; this.sk = (this.sk || 0) + this.skv * dt; y -= this.sk; }      // he sinks a little into the start
    this.yVel = this.yLast == null ? 0 : (y - this.yLast) / dt; this.yLast = y;
    { const q = this.upw, c1 = Math.cos(th), s1 = Math.sin(th); let c = c1, sn = s1, a = 0; for (let i = 0; i < 8; i += 2) { a += q[i] * c + q[i + 1] * sn; const t = c * c1 - sn * s1; sn = sn * c1 + c * s1; c = t; } const t6 = 6 * th; y += a * e * Math.min(v / 1.25, 1.2) * (1 - run) + this.shv13 * 0.0045 + 0.0028 * n[3] * e * (1 - run) + this.thA * e * (1 - run) * sm(v / 0.6) * 0.001 * h.thump * (0.62 * Math.cos(t6 + h.thumpA * D2R) + 0.05 * Math.cos(8 * th + h.thumpB * D2R) + 0.27 * Math.cos(10 * th + h.thumpC * D2R)); }      // the blow of the landing: down at once, thrown back, down again; people all do it alike
    this.y = y;
    // ---- the beats: pelvis, chest and head turn, nod and tilt with the stride ------------------------------
    const B = this.beats, c1 = Math.cos(th), s1 = Math.sin(th), kv = clamp((v - 1.0) / 0.6, -0.6, 1.7), en = e * Math.min(1, v / 0.55) * (1 + 0.07 * n[14]), lively = 1 + mix(h.varyFast * sm((v - 1.25) / 0.45), h.varyRun, run);
    for (const d of DOF) {
      const q = B[d], vi = VARY_N[d], vz = VARY_T[d]; let c = c1, sn = s1, val = 0;
      for (let i = 0; i < 10; i += 2) { const x = mix(q.s[i] + (q.b[i] - q.s[i]) * kv, q.r[i], run), y2 = mix(q.s[i + 1] + (q.b[i + 1] - q.s[i + 1]) * kv, q.r[i + 1], run), l = i >> 1, z = vi && l < 4 ? vz[l] * lively * D2R : 0; val += (z ? x + this.vX[vi + i] * z : x) * c + (z ? y2 + this.vX[vi + i + 1] * z : y2) * sn; const t = c * c1 - sn * s1; sn = sn * c1 + c * s1; c = t; }
      q.now = carry(q.jc || (q.jc = new Float64Array(5)), val * en, dt, mix(0.0045, 0.016, run) * this.k60, 9);
    }
    { const k = this.walking && hyp(this.pux[14], this.puz[14]) < 0.25 && v < 1.1 ? 1 : 0; this.halt = (this.halt || 0) + (k - (this.halt || 0)) * (1 - Math.exp(-dt / 0.15)); { const q = this.halt * (1 - run); B.pRol.now *= 1 - 0.5 * q; B.pYaw.now *= 1 - 0.4 * q; B.cYaw.now *= 1 - 0.4 * q; } }
    { const k = sm((Math.abs(this.thd) - 0.3) / 1.0) * (1 - run); this.inTurn = (this.inTurn || 0) + (k - (this.inTurn || 0)) * (1 - Math.exp(-dt / 0.12)); B.pRol.now *= (1 - h.turnTilt * this.inTurn) * mix(mix(h.slowTilt, 1, sm((v - 0.3) / 0.9)), 1, run); B.pYaw.now *= 1 - h.turnCalm * this.inTurn; }      // in a turn the hips go round evenly over the outer foot, they do not swing to and fro as well
    { const q = B.pYaw; let y = 0; for (let i = 0; i < 10; i += 4) y += mix(q.s[i] + (q.b[i] - q.s[i]) * kv, q.r[i], run); this.yawAtLanding = y * en; const r = B.pRol; y = 0; for (let i = 0; i < 10; i += 4) y += mix(r.s[i] + (r.b[i] - r.s[i]) * kv, r.r[i], run); this.rollAtLanding = y * en;
      const u = B.pSid, w = B.cRol; let od = 0, ev = 0; for (let i = 0; i < 10; i += 2) { const z = (u.s[i] + (u.b[i] - u.s[i]) * kv) * 0.01 / D2R + 0.10 * (w.s[i] + (w.b[i] - w.s[i]) * kv); if (i & 2) ev += z; else od += z; } this.sideL[0] = od * en; this.sideL[1] = ev * en + 0.10 * (this.pos ? this.pos[5] : 0); }
    // ---- what is not rhythm: lean into the start, against the stop, into the curve; the weight on one leg ------
    const sx = Math.sin(this.th), cz = Math.cos(this.th), af = this.ax * sx + this.az * cz, al = this.ax * cz - this.az * sx, G1 = 1 / G;
    const a1 = ((this.at(this.pux, h.leanSee) - this.ux) * sx + (this.at(this.puz, h.leanSee) - this.uz) * cz) / h.leanSee; this.goL = (this.goL || 0) + (a1 - (this.goL || 0)) * (1 - Math.exp(-dt / (a1 > (this.goL || 0) ? 0.03 : h.leanHold)));
    { const q = clamp(this.goL * h.leanGo * G1, 0, 0.3) * (1 - run), w = 11; this.fallv = (this.fallv || 0) + (w * w * (q - (this.fall || 0)) - 1.5 * w * (this.fallv || 0)) * dt; this.fall = (this.fall || 0) + this.fallv * dt; }      // he falls into his start: the chest goes ahead, the hips do not go back for it, the arms are left behind
    { const q = Math.min(1, Math.abs(this.thd) / 1.4); this.tl = (this.tl || 0) + (q - (this.tl || 0)) * (1 - Math.exp(-dt / (q > (this.tl || 0) ? 0.06 : 0.45))); } const dyn = clamp(mix(this.goL > 0 ? this.goL * h.leanGo : a1 * h.leanStop, af * (af < 0 ? h.runBrakeP : h.runGoP), run) * G1, -0.3, 0.3);
    const pose = this._tg || (this._tg = new Float64Array(6));
    const id = 1 - e, il = id * (1 + h.restBody * Math.max((s.restless ?? 1) - 1, 0)); pose[0] = (1.25 + 2.45 * il) * D2R * n[4]; pose[1] = (h.tiltD + run * e * h.runTilt + (1.4 + 0.6 * il) * mix(0.95, h.standHips, id) * n[6] + (s.tilt ?? 0) * (1 - 0.6 * run)) * D2R + clamp(af * G1, -0.3, 0.3) * (af < 0 ? h.hipsStop : 0.15); pose[2] = (1.55 - 0.4 * il) * D2R * n[5] + (1 - e) * this.shift * 4.2 * D2R - clamp(al * G1, -0.25, 0.25) * h.bankHip * (1 - run);
    pose[3] = pose[0] * id + (2.4 + 0.9 * il) * D2R * n[7]; pose[4] = (h.leanD * (s.lean ?? 1) + h.leanStand * (1 - sm(v / 0.7)) + h.leanSlow * sm(v / 0.4) * (1 - sm((v - 0.8) / 0.4)) + (s.chestD ?? 0) * (1 - 0.6 * run) + h.leanV * Math.min(v - 1.3, 0.35) * e * (1 - run) + run * e * h.runLean + (1.9 + 1.4 * il) * n[9]) * D2R + dyn * (1 - 0.25 * this.tl); pose[1] += h.hipsGo * dyn * this.tl;      // the trunk goes before the feet do
    pose[5] = -clamp(al * G1, -0.25, 0.25) * h.bankTrunk - (1 - e * sm((v - 0.2) / 0.6)) * (1 - run) * D2R * (h.sideGo * clamp(this.vside || 0, -0.8, 0.8) + h.overFoot * clamp(((this.cx - (this.f[0].x + this.f[1].x) / 2) * cz - (this.cz - (this.f[0].z + this.f[1].z) / 2) * sx) * 10, -2, 2) + h.idleRol * n[8]) - h.turnList * D2R * clamp(this.thd, -2, 2) * Math.min(v, 1) * (1 - run) + ((1.95 - 1.25 * id + 0.1 * il) * n[8] + (s.list ?? 0.6) * (0.25 + 0.75 * e * sm(v / 0.7)) - (1 - e) * (this.shift * (0.9 + h.overLean * Math.min(Math.max((s.restless ?? 1) - 1, 0), 2)) + 0.7 * (s.shoulderHigh ?? 0.012) / D2R)) * D2R;
    if (!this.flat) { const g = clamp((st.rel || 0) / 0.18, -1, 1.2) * e; this.grade = (this.grade || 0) + (g - (this.grade || 0)) * (1 - Math.exp(-dt / 0.25)); pose[4] += (this.grade > 0 ? 8 : -1.5) * this.grade * D2R; pose[1] += (this.grade > 0 ? 4 : 0) * this.grade * D2R; }
    pose[4] += h.turnLean * D2R * Math.min(Math.abs(this.thd), 2.5) * (1 - run); pose[3] += (h.chestLook * (this.hdl || 0) + h.chestTurn * this.thd * (1 - 0.5 * run)) * (s.turnTwist ?? 1);
    if (this.reachT) { const r = this.reachT; pose[3] += 0.20 * r; pose[0] += 0.05 * r; pose[4] += 0.05 * Math.abs(r); }
    if (this.first) { this.pos = Float64Array.from(pose); this.posv = new Float64Array(6); this.kick = new Float64Array(8); this.kickv = new Float64Array(8); this.push = new Float64Array(8); }
    this.vside = this.cvx * cz - this.cvz * sx;
    this.shiver(dt);
    if (this.shove > 1e-5) { const q = this.shove * (1 - Math.exp(-dt / 0.05)); this.shove -= q; this.posv[4] += q; this.posv[1] += 0.6 * q; }
    for (let i = 0; i < 6; i++) { const w = i < 3 ? 15 : 11, z = i < 3 ? 0.9 : 0.75; this.posv[i] += (w * w * (pose[i] - this.pos[i]) - 2 * z * w * this.posv[i]) * dt; this.pos[i] += this.posv[i] * dt; }
    // ---- the blow of the heel runs up him: a few damped springs, struck at every landing, never twice alike ------
    for (let i = 0; i < 8; i++) { const w = KW[i], z = KZ[i], p = this.push[i] * (1 - Math.exp(-dt / 0.018)); this.push[i] -= p; this.kickv[i] += p * mix(h.blowK[i], 1, run) + (-w * w * this.kick[i] - 2 * z * w * this.kickv[i]) * dt; this.kick[i] += this.kickv[i] * dt; }
    const K = this.kick; this.jolt = K[7];
    const S = this.shv; for (let i = 0; i < 3; i++) { const d = i === 0 ? 'Yaw' : i === 1 ? 'Pit' : 'Rol'; this.pel[i] = this.pos[i] + B['p' + d].now + K[i] + S[i]; this.tr[i] = this.pos[i + 3] + B['c' + d].now + K[i + 3] + S[i + 3] * h.fineC + (i === 1 ? S[20] : i === 2 ? -S[21] : 0) * 0.2 / 0.45 * h.steady * (1 - run); }      // the trunk takes up what trembles below it: the neck is the quietest place
    // breath
    { const q = run * sm(v / 5); this.puff = (this.puff || 0) + (q - (this.puff || 0)) * (1 - Math.exp(-dt / (q > (this.puff || 0) ? h.puffUp : h.puffOff))); } const bf = lin(v, 0, 0.23, 5, 0.62) + 0.34 * this.puff * (1 - run); this.breath += bf * dt; const br = (mix(h.breathe, 1, sm(v / 0.8)) + 2.4 * this.puff) * Math.sin(TAU * this.breath) + 0.25 * Math.sin(2 * TAU * this.breath + 0.6); this.br = br;
    // ---- where he looks ---------------------------------------------------------------------------------
    this.glT -= dt;
    if (this.halt > 0.3 && this.walking && Math.abs(this.glY) > 0.2) this.glT = Math.min(this.glT, 0);
    if (this.glT <= 0 && this.halt > 0.3 && this.walking) { this.glY *= 0.3; this.glT = 0.4 + 0.5 * this.rnd(); }
    if (this.glT < 0) { const still = 1 - e, r = this.glHome ? 0 : this.rnd(); this.glHome = false; if (still > 0.5) this.anew(0.25); this.glT = (0.9 + 3.6 * this.rnd() - 0.4 * still) / (s.looks ?? 1) / (1 + h.lookMore * still); if (r < mix(mix(0.25, 0.42, sm((v - 0.7) / 0.6)), 0.42, still)) { this.glY = 0; this.glP = 0; } else { this.glY = clamp(this.gauss() * mix(mix(h.glanceSlow, h.glanceWalk, sm((v - 0.7) / 0.6)), h.glance, still), -62, 62) * D2R; this.glR = (this.gauss() * mix(2.5, 5, still) - h.lookTilt * mix(0.5, 1, still) * this.glY / D2R) * D2R; this.glP = (this.gauss() * mix(4.5, 6, still) + (this.rnd() < h.floorLook * still ? 9 + 11 * this.rnd() : 0)) * D2R; } if (s.calm) this.glY = this.glP = 0; if (!this.glY || s.calm) this.glR = 0; }
    { const q = Math.min(1, Math.abs(wrap(this.at(this.pth, 0.5) - this.th)) / 0.5); this.floor = this.floor || 0; if (q > 0.35 && this.floor < 0.2) this.floorR = this.gauss() * 0.3; this.floor += (q - this.floor) * (1 - Math.exp(-dt / (q > this.floor ? 0.2 : h.floorFor))); }      // he looks at the floor before he turns, and a little longer
    const look = inp.look; const gy = look ? wrap(look.yaw - this.th) : h.headLead * D2R * Math.tanh(h.headGo * (s.headLead ?? 1) * wrap(this.at(this.pth, h.headSee) - this.th) / (h.headLead * D2R)) + this.glY, gp = look ? look.pitch : this.glP + (h.headDownD - 8 * run + (s.headDown ?? 0) * (1 - 0.5 * run) + 3.5 * n[25]) * D2R + clamp(af * G1, -0.3, 0.3) * 0.15 + h.fallHead * (this.fall || 0) + ((s.turnDown ?? 6) * this.floor * (1 - h.floorWalk * sm((v - 0.2) / 0.5)) + (s.lookDown ?? 0) * (0.35 + 0.65 * e)) * (1 - run) * D2R + 0.15 * (this.on || 0) + 0.10 * sm((1.6 - (this.next ?? 9)) / 0.8) * (1 - (this.on || 0));
    const hg = clamp(gy, -1.4, 1.4), wh = (look ? 10 : 9) / (1 + 0.4 * Math.abs(hg - (this.headR ?? 0))); // the head is turned upon the body, ahead of it
    this.headR = this.headR ?? 0; this.headYv += (wh * wh * (hg - this.headR) - 2 * 0.95 * wh * this.headYv) * dt; this.headR += this.headYv * dt; this.headY = this.th + this.headR; this.hdl = (this.hdl || 0) + (this.headR - (this.hdl || 0)) * (1 - Math.exp(-dt / 0.25));
    this.headPv += (64 * (gp - this.headP) - 2 * 8 * this.headPv) * dt; this.headP += this.headPv * dt;
  }
  pos2() { return this.pos ? this.pos[2] : 0; }
  /** muscles never pull quite evenly: a fine unrest of about a tenth of a degree, nine beats a second, stronger when he moves */
  shiver(dt) {
    if (!this.shv) for (const k of ['shv', 'shw', 'sha', 'shb', 'shc']) this[k] = new Float64Array(24);
    const h = this.h, w = TAU * 8.5, z = 0.30, a = (0.028 + 0.028 * Math.min(this.amp, 2)) * D2R * (this.s.shiver ?? 1), k = Math.sqrt(4 * z * w * w * w * 12 * dt) * a;
    const w2 = TAU * 4.3, z2 = 0.45, a2 = (0.17 - 0.095 * sm(this.eng) + 0.02 * Math.min(this.amp, 2)) * D2R * (this.s.shiver ?? 1), k2 = Math.sqrt(4 * z2 * w2 * w2 * w2 * 12 * dt) * a2;
    for (let i = 0; i < 24; i++) { this.shw[i] += (-w * w * this.sha[i] - 2 * z * w * this.shw[i]) * dt + k * (this.rnd() - 0.5); this.sha[i] += this.shw[i] * dt; this.shc[i] += (-w2 * w2 * this.shb[i] - 2 * z2 * w2 * this.shc[i]) * dt + k2 * (this.rnd() - 0.5); this.shb[i] += this.shc[i] * dt; this.shv[i] += ((this.sha[i] * 1.35 * h.fineK[i] * (i < 14 ? 1 : 1 - (1 - h.stillQ) * this.still) + this.shb[i] * mix(h.quickK[i], h.restK[i], this.still)) * (i < 6 || i === 13 || i > 19 && i < 22 ? 1 - (1 - h.stillTrunk) * this.still : 1) - this.shv[i]) * (1 - Math.exp(-dt / 0.017)); }
  }
  /** the foot comes down: how hard, on which side */
  strike(f) {
    const g = () => 1 + 0.35 * (this.s.uneven ?? 1) * this.gauss(), v = Math.min(this.amp, 2), on = 1 - sm(v / 0.6), k = (0.35 + 0.5 * v + this.h.blowStand * on) * (this.s.heavy ?? 1), p = this.push; p[5] += f.s * this.h.blowTilt * on * D2R * g();
    for (let i = 0; i < 7; i++) p[i] += (BLOW.side[i] ? f.s : 1) * mix(BLOW.walk[i] * k, BLOW.run[i], this.run) * D2R * g();
    p[7] += mix(0.55 + 0.35 * v, 2.2, this.run) * g();
  }

  legs(dt, beta) {
    const b = this.b, h = this.h, s = this.s, P = this.P, Q = this.Q, th = this.th, run = this.run, e = sm(this.eng);
    const pel = this.pel, qp = _q0; ypr(qp, th + pel[0], pel[1], pel[2] + this.jolt * 0.004);
    // the pelvis carries the trunk: when the chest goes forward the hips go back
    const back = this.backNow = 0.17 * Math.sin(this.tr[1] - h.fallHips * (this.fall || 0)) * mix(1, 0.6, run), side = 0.10 * Math.sin(-this.tr[2]) + run * e * h.runSway * Math.sin(TAU * (this.ph - h.runSwayPh)), sx = Math.sin(th), cz = Math.cos(th);
    const ha = this.hipA(this.amp); const tf = this.shv ? this.shv[20] * 0.2 : 0, ts = this.shv ? this.shv[21] * 0.2 : 0; let cx = this.cx - sx * (back - ha + tf) - cz * (side + ts), czz = this.cz - cz * (back - ha + tf) + sx * (side + ts);
    const fw = this.surge(this.ph) * e; cx += sx * fw; czz += cz * fw;
    // the hips swing further over the standing leg than the middle of his weight does
    { const l = (h.swayX - h.swayV * sm((this.amp - 1.15) / 0.45)) * clamp((this.cx - this.bx) * cz - (this.cz - this.bz) * sx, -0.05, 0.05) * e * (1 - run) * (s.sway ?? 1) + this.beats.pSid.now / D2R * 0.01; cx += cz * l; czz -= sx * l; }
    // whatever jumps in all this is led over: no hip is thrown aside in a sixtieth of a second
    { const J = this.jh || (this.jh = [new Float64Array(5), new Float64Array(5)]), dx = cx - this.cx, dz = czz - this.cz, g = mix(0.0011, 0.004, run) * this.k60, f = carry(J[0], dx * sx + dz * cz, dt, g, 9), l = carry(J[1], dx * cz - dz * sx, dt, g, 9); cx = this.cx + f * sx + l * cz; czz = this.cz + f * cz - l * sx; }
    // mid-hip point, then the origin of the pelvis above it
    let y = this.y - 0.006 * this.jolt;
    const hip = (f, i) => rot(_h[i], qp, f.s * b.hipHalf, -b.hipDrop, b.hipFwd);
    hip(this.f[0], 0); hip(this.f[1], 1);
    // standing: the knees are held, he sways over his ankles, and the height follows
    { const q = this.still * (1 - e * (this.walking ? 1 : 0.4)); if (q > 0.001 && this.f[0].down && this.f[1].down) { let sw = 0, sy = 0; for (let i = 0; i < 2; i++) { const f = this.f[i], H = _h[i], L = legLen(b, Math.max(h.kneeStandD + 0.9 * (s.flat ?? 0) + (s.standKnee ?? 0) + this.odd[i].hold, 1) * D2R), dx = f.x - cx - H[0], dz = f.z - czz - H[2], w = (f.load + 0.05) ** 3; sw += w; sy += w * (f.g + b.ankle + Math.sqrt(Math.max(L * L - dx * dx - dz * dz, 0.1)) - H[1]); } y = mix(y, sy / sw, q); } }
    // while one leg carries him, its knee decides how high he is
    { let i = this.f[0].ph < 0.5 ? 0 : 1; if (!this.flat) { const f = this.f[i], q = this.f[1 - i], l = sm((Math.max(Math.abs(f.rel || 0), Math.abs((q.ng ?? f.g) - f.g)) - 0.01) / 0.05); this.lvl += (l - this.lvl) * (1 - Math.exp(-dt / 0.05)); } for (const k of [0, 1]) if (this.f[k].first0 && !this.f[k].landed && this.f[k].down && (!this.f[k].live || this.f[k].ph < 0.5)) i = k;
      const f = this.f[i], p = f.ph; if (f.down && this.walking && run < 1 && (f.landed || f.first0)) {
      const W = (f.landed ? sm((p - h.arcA) / h.arcB) * e : 1) * (f.live ? sm((h.arcD - p) / h.arcC) : 1) * (1 - run) * (1 - this.lvl) * (1 - this.soft); if (W > 0) {
        const H = _h[i], L = legLen(b, this.kneeSt(f, i, p, beta)), dx = f.x - cx - H[0], dz = f.z - czz - H[2], up = p > 0.22 && f.live ? h.calfD * D2R * Math.pow((p - 0.22) / 0.18, 1.6) * b.ball * Math.min(1, this.amp) : 0, d = f.g + b.ankle + up + Math.sqrt(Math.max(L * L - dx * dx - dz * dz, 0.1)) - H[1] - y; y += W * clamp(d, -0.03, 0.03);
      } } }
    y = carry(this.yc || (this.yc = new Float64Array(5)), y, dt, mix(h.gapY, 0.009, run), 14);
    // feet that stand: rolled over heel, sole, ball, toe
    for (let i = 0; i < 2; i++) {
      const f = this.f[i];
      if (f.down) {
        // no sole is nailed to the ground: leather and flesh give two or three millimetres while the weight goes over
        if (f.landed && this.walking && f.tc < 0.6) { const k = (this.s.uneven ?? 1) * (1 - run); if (f.tc < dt * 1.5) { f.cF = k * (0.0015 + 0.0015 * clamp(this.gauss(), -1.5, 1.5)); f.cL = k * 0.0022 * clamp(this.gauss(), -1.5, 1.5); } const d = sm(f.tc / 0.6) - sm((f.tc - dt) / 0.6), s1 = Math.sin(f.yaw), c1 = Math.cos(f.yaw); f.x += ((f.cF || 0) * s1 + (f.cL || 0) * c1) * d; f.z += ((f.cF || 0) * c1 - (f.cL || 0) * s1) * d; }
        const p = f.ph; let pit = 0;
        const H = _h[i], Hx = cx + H[0], Hy = y + H[1], Hz = czz + H[2];
        const tw = f.twist || 0, s0 = Math.sin(f.yaw), c0 = Math.cos(f.yaw), s1 = Math.sin(f.yaw + tw), c1 = Math.cos(f.yaw + tw), pv = b.ball + (f.onToe || 0);
        const far = z => { ankleOf(_a, b, h, f.x, f.g, f.z, f.yaw, z, null); if (tw) { const w = (_a[0] - f.x) * s0 + (_a[2] - f.z) * c0 - pv; _a[0] = f.x + s0 * pv + s1 * w + (f.tipX || 0); _a[2] = f.z + c0 * pv + c1 * w + (f.tipZ || 0); } return hyp3(_a[0] - Hx, _a[1] - Hy, _a[2] - Hz); };
        if (f.landed && f.tc < 0.6) {
          if (f.hs > 0.02 && !f.ranIn) {                                // the knee gives in its own time; the foot comes down as fast as that and the body's travel make it
            const Lw = legLen(b, this.kneeSt(f, i, p, beta)), w = 0.028, d0 = far(0);
            let z = (d0 - Lw) / 0.063; for (let k = 0; k < 2 && z > 0.02; k++) z = (d0 - Lw) / Math.max((d0 - far(z)) / z, 0.02);
            z = Math.min(z > 20 * w ? z : z < -20 * w ? 0 : w * Math.log(1 + Math.exp(z / w)), f.hs) * (this.walking ? 1 - sm((f.tc - 0.07) / (0.18 * clamp(1.35 / Math.max(this.amp, 0.3), 0.55, 1))) : 0);
            // ... but never slapped down: the muscles on the shin brake it all the way
            if (f.tc < dt * 1.5) { f.pitL = f.hs; f.pitV = clamp(f.pitchV || 0, -4, 0); }
            const wz = h.slapW * (0.72 + 0.22 * clamp(this.amp, 0.4, 2.2)), x0 = f.pitL - z, q = f.pitV + wz * x0, ez = Math.exp(-wz * dt); f.pitL = Math.max(z + (x0 + q * dt) * ez, 0); f.pitV = (f.pitV - q * wz * dt) * ez; pit = f.pitL;
          } else { const q = f.hs >= 0 ? mix(h.fallW, h.runFall, run) : 30; pit = (f.hs + (f.hsd + q * f.hs) * f.tc) * Math.exp(-q * f.tc); }
        }
        // the knee lets go when the weight leaves the leg; the heel rises by what the leg is then too short
        let kd = (f.landed && f.live || f.first0 && !f.landed) && this.walking ? this.kneeSt(f, i, p, beta) / D2R : Math.max(h.kneeHoldD + this.odd[i].hold, 0.6) + this.kDs, rise = 0;
        if (!f.landed && !f.first0 && f.live && this.walking) kd += (h.kneeOffD + this.odd[i].off - kd) * Math.pow(clamp((p - this.offP) / (beta - this.offP), 0, 1.2), this.offW);
        { const m = (this.walking ? 1 : 0) + (f.landed ? 2 : 0) + (f.live ? 4 : 0); if (f.km !== m) { if (f.km != null && f.kdL != null && !(f.km === 1 && m === 5)) f.kO = f.kdL - kd; f.km = m; } f.kO = (f.kO || 0) * Math.exp(-dt / 0.09); if (f.landed && f.tc < dt * 1.5) f.kO = this.walking ? 0 : clamp(f.pk / D2R - kd, 0, 40); kd += f.kO; f.kdL = kd; }
        if (f.landed && f.live && this.walking && run < 0.1 && this.soft > 0.01) {   // carried on a soft path, the knees learn from step to step what that path asks of them
          const learn = (k, at) => { if (p >= at && f[k + 'n'] !== f.n) { f[k + 'n'] = f.n; const a = f[k] || 0; f[k] = a + 0.6 * (clamp(this.soft * (f.pk / D2R - (kd - f.kO - a)), -22, 10) - a); } }; learn('aL', h.kneeLoadT); learn('aM', 0.235);
        }
        if (f.landed && f.live && this.walking && run < 0.5) {              // a knee that has carried him over gives again by a few degrees at most, till it lets go
          if (f.tc < dt * 1.5 || p < 0.16) f.kMin = 99; else if (p < h.kneeLowP) f.kMin = Math.min(f.kMin ?? 99, f.pk / D2R);
          const x = ((f.kMin ?? 99) + h.regiveD + 70 * sm((p - Math.max(h.kneeLowP + (s.kLowP ?? 0), this.offP)) / 0.12) - kd) / 1.2; if (x < 25) kd -= 1.2 * Math.log(1 + Math.exp(-x)) ;
        }
        const ac = 2 * b.thigh * b.shin;
        if (run > 0) {                                                  // a runner's knee gives as far as the body falls into it, then it stretches in its own time and the heel comes up
          const x = p / beta, d0 = far(pit), kr = Math.acos(clamp((d0 * d0 - b.thigh ** 2 - b.shin ** 2) / ac, -1, 1)) / D2R; if (!(f.kM > kr) && (x < 0.62 || f.kM == null)) { f.kM = kr; f.xM = x; }
          kd = mix(kd, h.runOffD + (f.kM - h.runOffD) * Math.pow(0.5 + 0.5 * Math.cos(Math.PI * clamp((x - f.xM) / (1 - f.xM), 0, 1)), h.runOffPow), run);
        }
        const kc = f.kc || (f.kc = new Float64Array(5)); if (f.landed && f.tc < dt * 1.5 || run === 0) kc[0] = 0; else kd = carry(kc, kd, dt, 3, 16);
        const on1 = this.walking && f.live ? mix(sm((p - h.riseA) / h.riseB), sm((p / beta - 0.15) / 0.2), run) : f.landed ? sm((f.tc - 0.15) / 0.30) : 1;      // a foot just set down comes to lie flat before anything lifts its heel
        const on = f.onS = f.landed && f.tc < dt * 1.5 || f.onS == null ? on1 : f.onS + (on1 - f.onS) * (1 - Math.exp(-dt / (on1 < f.onS ? 0.08 : 0.004)));
        if (on > 0) {
          let q = f.rise || 0; const D = z => far(pit - z);
          const d0 = D(0), full = b.leg, ka = d0 < full ? Math.acos(clamp((d0 * d0 - b.thigh ** 2 - b.shin ** 2) / ac, -1, 1)) : -Math.sqrt(4 * full * (d0 - full) / ac), wk = h.kneeSoftD * D2R, kk = this.first ? kd * D2R : Math.min(kd * D2R, f.pk + clamp(f.pkd || 0, -8, 12) * dt + h.kneeJerkD * D2R);
          if (ka < kk + 6 * wk) { const kw = kk + (ka < kk - 25 * wk ? 0 : wk * Math.log(1 + Math.exp((ka - kk) / wk))), Lw = Math.sqrt(b.thigh ** 2 + b.shin ** 2 + ac * Math.cos(kw));
            for (let k = 0; k < 4; k++) { const e0 = D(q) - Lw, g = (D(q + 0.01) - Lw - e0) / 0.01; q -= clamp(e0 / Math.min(g, -0.02), -0.25, 0.25); q = clamp(q, 0, 1.35); } rise = q; }
        }
        if ((rise > mix(h.riseMax, 1.27, run) || run > 0.3 && rise - (f.rise || 0) > h.peel * dt * 60 || run < 0.5 && p > 0.5 && rise > 0.25 && kd * D2R - f.pk > h.lostD * D2R && (f.pkd || 0) < 0) && f.live && this.walking && p > mix(0.5, beta * 0.6, run)) { this.liftOff(f, p - this.rate * dt); this.aim(f, this.f[1 - i], beta); continue; }
        if (!this.flat && run < 0.5 && this.walking) for (let k = 0; k < 3; k++) { ankleOf(_a, b, h, f.x, f.g, f.z, f.yaw, pit - rise * on, null); const dx = _a[0] - Hx, dy = _a[1] - Hy, dz = _a[2] - Hz, d = Math.min(hyp3(dx, dy, dz), b.leg * 0.9999), fx = dx * Math.sin(f.yaw) + dz * Math.cos(f.yaw), kn = Math.acos(clamp((d * d - b.thigh ** 2 - b.shin ** 2) / ac, -1, 1)), lean = Math.atan2(-fx, -dy) + Math.atan2(b.thigh * Math.sin(kn), b.shin + b.thigh * Math.cos(kn)), over = lean + pit - rise * on - h.dorsiMaxD * D2R; if (over > 0) rise += over * 0.8; else break; }
        f.rise = rise; rise *= on; pit -= rise; rise = Math.min(rise, Math.max(0, -pit)); {      // only a heel that is off the ground can swing
          const e = f.s * wrap(f.yaw - th), m = e > 0 ? h.pivOut : h.pivIn; f.twT = f.s * (h.heelInD + this.odd[i].heel) * D2R * sm(rise / 0.7) - f.s * Math.sign(e) * Math.max(0, Math.abs(e) - m * Math.tanh(Math.abs(e) / m)) * h.pivot * sm(rise / h.pivBy) * (1 - run) + (this.shv ? this.shv[18 + i] * sm(rise / 0.25) : 0); this.twistBy(f, dt); }
        f.pitch = pit; ankleOf(f.A, b, h, f.x, f.g, f.z, f.yaw, pit, f);
        if (f.twist) { const s0 = Math.sin(f.yaw), c0 = Math.cos(f.yaw), y1 = f.yaw + f.twist, pv = b.ball + f.onToe, fw = (f.A[0] - f.x) * s0 + (f.A[2] - f.z) * c0 - pv; f.A[0] = f.x + s0 * pv + Math.sin(y1) * fw; f.A[2] = f.z + c0 * pv + Math.cos(y1) * fw; tip(f, b, s0, c0); f.A[0] += f.tipX; f.A[2] += f.tipZ; } else f.tipX = f.tipZ = 0;   // the heel swings in about the ball of the foot, wherever that has rolled to; once the ball is up, about the tip of the toe
        { const l = f.s * Math.sin((f.edge || 0) * D2R * Math.min(1, this.amp / 0.6)) * b.ankle; f.A[0] += Math.cos(f.yaw) * l; f.A[2] -= Math.sin(f.yaw) * l; }   // rolled over the edge of the sole, not over the ankle
      }
    }
    // the highest the standing legs allow; when they allow more again the hips take their time to come up
    let low = 0; for (let i = 0; i < 2; i++) {
      const f = this.f[i]; if (!f.down) continue;
      const H = _h[i], dx = f.A[0] - (cx + H[0]), dz = f.A[2] - (czz + H[2]), rm = legLen(b, h.leastD * D2R), lim = f.A[1] + Math.sqrt(Math.max(rm * rm - dx * dx - dz * dz, 0.05)) - H[1];
      const g = y - lim, k = h.leastSoft; if (g > 0.002 && this.walking && f.live && f.ph > mix(0.45, beta * 0.6, run) && f.ph < 0.97) { this.liftOff(f, f.ph - this.rate * dt); this.aim(f, this.f[1 - i], beta); continue; } if (g > -k) { const m = g > k ? g : (g + k) * (g + k) / (4 * k); y -= m; low += m; } // a foot he can no longer reach has left the ground
    }
    { const q = (this.low || 0) * Math.exp(-dt / h.lowT); if (low < q) { y -= q - low; low = q; } this.low = low; }
    const W = P; W[0] = cx; W[1] = y; W[2] = czz; Q[0] = qp[0]; Q[1] = qp[1]; Q[2] = qp[2]; Q[3] = qp[3];
    for (let i = 0; i < 2; i++) {
      const f = this.f[i], H = _h[i], hx = cx + H[0], hy = y + H[1], hz = czz + H[2];
      const jt = i ? J.thighR : J.thighL;
      if (!f.down) this.swing(f, hx, hy, hz, beta);
      // remember how the foot moves as seen from the hip: the swing starts from it
      const rx = f.A[0] - hx, ry = f.A[1] - hy, rz = f.A[2] - hz, fx = rx * sx + rz * cz, lx = rx * cz - rz * sx;
      const a = Math.atan2(fx, -ry), r = hyp(fx, ry);
      this.leg(f, jt, hx, hy, hz); f.pitchV = f.pP == null ? 0 : (f.pitch - f.pP) / dt; f.pP = f.pitch;
      const dor = f.pitch + f.sig, kne = f.knee, thi = a + Math.atan2(b.shin * Math.sin(kne), b.thigh + b.shin * Math.cos(kne));
      if (!this.first) { const q = 0.5, id = 1 / dt; f.was = [f.pad || 0, f.prd || 0, f.pld || 0, f.pdd || 0, f.pkd || 0, f.pud || 0]; f.pad = mix(f.pad || 0, (a - f.pa) * id, q); f.prd = mix(f.prd || 0, (r - f.pr) * id, q); f.pld = mix(f.pld || 0, (lx - f.pl) * id, q); f.pdd = mix(f.pdd || 0, (dor - f.pd) * id, q); f.pkd = mix(f.pkd || 0, (kne - f.pk) * id, q); f.pud = mix(f.pud || 0, (thi - f.pu) * id, q); }
      f.pa = a; f.pr = r; f.pl = lx; f.pd = dor; f.pk = kne; f.pu = thi; { const V = f.Av || (f.Av = [0, 0, 0]), B = f.Ap || (f.Ap = [f.A[0], f.A[1], f.A[2]]); for (let k = 0; k < 3; k++) { V[k] = mix(V[k], (f.A[k] - B[k]) / dt, 0.5); B[k] = f.A[k]; } }
    }
  }
  /** the knee of a leg that landed: gives with the weight, stretches till he is well past it, lets go before the toes leave (radians) */
  kneeSt(f, i, p, beta) {
    const h = this.h, dv = clamp(this.amp - 1.28, -0.8, 0.8), go = this.go ?? 1, flat = (this.s.flat ?? 0) * mix(0.9, 1, go) + (this.s.standKnee ?? 0) * (1 - go), hold = Math.max(mix(h.kneeStandD, h.kneeHoldD + h.kneeHoldV * dv, go) + this.odd[i].hold, 0.6) + this.give + 9 * this.lvl, pk = h.kneeLoadT, ph = h.kneeLowP + (this.s.kLowP ?? 0);
    if (!f.landed) {                                           // the leg he pushes off from at the very first step: unlocks a little, then carries him over
      const p1 = Math.max(beta - 0.56, f.p00), x = clamp(((f.live ? p : p - 1) - p1) / (ph - p1), 0, 1); let k = mix(f.k00 / D2R, Math.max(hold + h.firstHold, 1), sm(x)) + h.unlockD * bump(clamp(((f.live ? p : p - 1) - f.p00) / (ph - f.p00), 0, 1), 1.6, 2.6);
      if (f.live && p > this.offP) k += (h.kneeOffD + this.odd[i].off - Math.max(hold + h.firstHold, 1)) * Math.pow(clamp((p - this.offP) / (beta - this.offP), 0, 1.2), this.offW); return k * D2R;
    }
    const load0 = (h.kneeLoadD + h.kneeLoadV * dv) * (this.s.kneeSoft ?? 1) + f.eG + this.give - h.turnLoad * (this.tnk || 0), load = Math.max(load0 + (this.s.kLoad ?? 0) * mix(0.35, 1, go) + (f.aL || 0), f.k1 / D2R + 1);
    // gives under the load, carries him past the middle on a knee more or less bent, straightens behind him
    const pm = 0.235, pn = pm + (this.s.kHold ?? 0), low = Math.max(hold - (this.s.kneeDip ?? 0) + (this.s.kLow ?? 0) + (1 - go) * 0.7 * flat, 0.6), M = clamp(hold + 0.36 * (load0 - hold) + flat + (f.aM || 0), low, load + 4), N2 = pn > pm ? mix(M, low, 0.10) : M, d1 = (M - load) / (pm - pk), d2 = pn > pm ? (N2 - M) / (pn - pm) : (low - M) / (ph - pm), d3 = (low - N2) / (ph - pn), hm = (a, b) => a * b > 0 ? 2 * a * b / (a + b) : 0, m = hm(d1, d2), m2 = pn > pm ? hm(d2, d3) : m;
    let k = p < pk ? herm(p / pk, f.k1, f.k1d * pk / this.rate, load * D2R, 0) / D2R : p < pm ? herm((p - pk) / (pm - pk), load, 0, M, m * (pm - pk)) : p < pn ? herm((p - pm) / (pn - pm), M, m * (pn - pm), N2, m2 * (pn - pm)) : p < ph ? herm((p - pn) / (ph - pn), N2, m2 * (ph - pn), low, 0) : low;
    if (p > this.offP) k += (h.kneeOffD + this.odd[i].off - low) * Math.pow(clamp((p - this.offP) / (beta - this.offP), 0, 1.2), this.offW);
    return k * D2R;
  }
  /** The leg in the air: a pendulum hung from the moving hip, that has to be at its footprint in time. */
  swing(f, hx, hy, hz, beta) {
    const b = this.b, h = this.h, run = this.run, s = clamp((f.ph - f.phOff) / (1 - f.phOff), 0, 1), T = (1 - f.phOff) / this.rate, tl = (1 - s) * T;
    const th = this.th, tl2 = this.at(this.pth, tl) - this.pth[0], thl = th + tl2;
    // where the hip will be when the foot lands
    const o = _c; this.hipThen(f, tl, o); const near = sm(tl / 0.14), Hx = mix(hx + this.at(this.pux, tl / 2) * tl, o[0], near), Hz = mix(hz + this.at(this.puz, tl / 2) * tl, o[1], near);      // the nearer the landing, the more surely he feels where his hip will be
    const Hy = mix(hy, this.yLand(tl) - b.hipDrop + b.hipHalf * Math.sin((this.rollAtLanding || 0) + f.s * this.pos2()), mix(sm(tl / 0.10), 1, run)); f.pred = [Hx, Hy, Hz];
    // the footprint, with the foot pitched as it will arrive
    const legA = Math.atan2(((f.tx - Hx) * Math.sin(thl) + (f.tz - Hz) * Math.cos(thl)), Hy - f.tg - b.ankle);
    let hs = clamp(mix((h.dorsiLandD + (this.amp < 1.18 ? h.landDV : h.landDF) * clamp(this.amp - 1.18, -0.8, 0.9) + (this.s.landD ?? 0) - h.turnFlat * (this.tnk || 0)) * D2R + legA - h.kneeLandD * 0.5 * D2R, h.runToe + h.brkToe * (this.brk || 0), run), -0.07, 0.50) + (this.flat ? 0 : (1 - run) * sm((Math.abs(f.tg - f.gg) - 0.02) / 0.08) * (f.tg > f.gg ? -0.16 : -0.42)); if (!this.flat && f.tg - f.gg > 0.03) hs = Math.max(hs, -0.09); f.hsT = f.hsT == null ? hs : mix(f.hsT, hs, 0.35);
    const A = _a; ankleOf(A, b, h, f.tx, f.tg, f.tz, f.tyaw, f.hsT, null);
    // nobody steps further than his leg reaches: what is too far is left to the next step
    { const dx = A[0] - Hx, dz = A[2] - Hz, m = hyp(dx, dz) || 1, vy = Hy - A[1], Rk = legLen(b, h.kneeLeastD * D2R), g = (m - Math.sqrt(Math.max(Rk * Rk - vy * vy, 0.01))) / 0.008, p = (1 - run) * (this.flat ? 1 : (1 - sm((this.on || 0) * 3)) * (Math.abs(f.tg - (f === this.f[0] ? this.f[1] : this.f[0]).g) > 0.03 ? 0 : 1)) * 0.008 * (g > 30 ? g : g < -30 ? 0 : Math.log(1 + Math.exp(g))) / m; f.ofx = -dx * p; f.ofz = -dz * p; A[0] += f.ofx; A[2] += f.ofz; f.cut = p * m; }
    const X1 = A[0], Y1 = A[1], Z1 = A[2], dgS = f.tg - f.gg;
    const rx = A[0] - Hx, ry = A[1] - Hy, rz = A[2] - Hz, sn = Math.sin(thl), cs = Math.cos(thl), fx = rx * sn + rz * cs, eo = f.s * Math.sin(h.landEdgeD * D2R * Math.min(1, this.amp / 0.6)) * b.ankle; let lx = rx * cs - rz * sn + eo;      // he lands on the outer edge of the heel: the ankle comes in from outside
    const v = this.amp, a = b.thigh, c2 = b.shin, g1 = (a + c2 - hyp3(rx, ry, rz)) / 0.004, r1 = a + c2 - Math.max(g1 > 30 ? g1 : g1 < -30 ? 0 : Math.log(1 + Math.exp(g1)), 0.01) * 0.004, od = this.odd[f.s > 0 ? 0 : 1];
    // thigh and knee as they will be at the landing
    let k1 = Math.acos(clamp((r1 * r1 - a * a - c2 * c2) / (2 * a * c2), -1, 1)), u1 = Math.atan2(fx, -ry) + Math.atan2(c2 * Math.sin(k1), a + c2 * Math.cos(k1));
    { const w = 22, q = this.dt, k = w * w * q, c = 2 * w * q; if (!f.swinging) { f.e1 = [u1, k1, lx]; f.e1v = [0, 0, 0]; } const E = f.e1, V = f.e1v, z = sm((s - 0.5) / 0.4);
      V[0] += (u1 - E[0]) * k - c * V[0]; V[1] += (k1 - E[1]) * k - c * V[1]; V[2] += (lx - E[2]) * k - c * V[2]; E[0] += V[0] * q; E[1] += V[1] * q; E[2] += V[2] * q; u1 = mix(E[0], u1, z); k1 = mix(E[1], k1, z); lx = mix(E[2], lx, z); }
    let kn = 0, hp = 0;
    if (run < 1) {
      let kpD = (h.kneeSwingD + h.kneeSwingV * (v - 1.28)) * lin(v, 0.2, h.slowFold, 0.9, 1) * (1 - h.turnFold * this.tn) + h.turnKnee * this.tnk + f.eC * 2 + od.knee + (this.s.kSwing ?? 0); { const m = h.kneeSwingD + h.kneeSwingV * (v - 1.28) + 6; if (kpD > m) kpD = m + 5 * Math.tanh((kpD - m) / 5); } const kp = Math.max(kpD * D2R, f.k0 + 0.05); const kr = (h.kneeLandD + (this.s.kLand ?? 0)) * D2R; kn = spline4(s, f.k0, f.k0d * T, (h.foldAt + h.foldV * clamp(v - 1.18, -0.6, 0.9)) * Math.min(1, h.foldMost / T), Math.max(kp, k1 + 0.06), h.openAt, Math.max(k1 + (h.kneeEndD - h.kneeEndS * clamp(1.15 - v, 0, 0.35) + (this.s.kEnd ?? 0)) * D2R - kr, 0.07), k1, h.kneeEndV * T);
      // the thigh is flung forward in the first third, is nearly there after two thirds, and waits for the shin
      const ue = (h.footIn * v - 1.04 * hyp(this.at(this.pux, tl), this.at(this.puz, tl))) / Math.max(-ry, 0.4) + 0.5 * h.kneeEndV;
      hp = spline4(s, f.u0, f.u0d * T, 0.30, mix(f.u0, u1, h.thighA + h.thighAV * (v - 1.3) + (f.eU || 0)), h.thighBP, u1 + (h.thighBD + h.turnThigh * this.tnk) * D2R, u1, ue * T);
    }
    if (run > 0) {                                             // runner: heel to the seat, thigh high, and back to the ground before it lands
      const vg = clamp((this.at(this.pux, tl) * sn + this.at(this.puz, tl) * cs) / 3.4, 0.1, 1.25);      // he pulls the foot back under him as fast as the ground runs past, no faster
      const kp = (lin(v, 2.4, 90, 5.5, h.kneeSwingRunD) + f.eC * 2 + od.knee) * D2R, kr = spline4(s, f.k0, Math.max(f.k0d, -2) * T, h.runFoldAt, kp, h.runOpenAt, k1 - h.runOpenD * D2R, k1, 2.6 * vg * T);
      const hr = spline4(s, f.u0, f.u0d * T, 0.36, mix(f.u0, u1, h.runThighA), h.runHighAt, u1 + lin(v, 2.4, 8.5, 5.5, h.runThighBD) * D2R, u1, -1.8 * vg * T); kn = mix(kn, kr, run); hp = mix(hp, hr, run);
    }
    const wl = (this.at(this.pth, tl + 0.05) - this.at(this.pth, tl)) / 0.05, vl = -(this.at(this.pux, tl) * cs - this.at(this.puz, tl) * sn) - fx * wl; f.vl = f.swinging ? mix(f.vl, vl, 0.3) : vl; const lh = h00_(s) * f.l0 + fling(s) * T * f.l0d + h01_(s) * lx + (s * s * s - s * s) * T * h.landSide * f.vl + f.s * ((h.circ + od.circ) * bump(s, h.bumpA, h.bumpB) + run * h.runCirc * bump(s, 1.15, 2.4));
    const sx = Math.sin(th), cz = Math.cos(th), ff = a * Math.sin(hp) + c2 * Math.sin(hp - kn); let yy = -(a * Math.cos(hp) + c2 * Math.cos(hp - kn)); { const q = yy * yy - lh * lh; yy = -Math.sqrt(Math.max(q, 0.01)); }
    f.A[0] = hx + ff * sx + lh * cz; f.A[1] = hy + yy; f.A[2] = hz + ff * cz - lh * sx;
    if (!this.flat) { const hi = this.hump(f, dgS), w = sm((Math.max(hi, Math.abs(dgS)) - 0.015) / 0.05) * (1 - run); if (w > 0) this.over(f, s, T, X1, Y1, Z1, hi, w); else f.plan = null; }
    const wo = f.wo = !this.flat && f.plan ? sm((Math.max(this.hump(f, dgS), Math.abs(dgS)) - 0.015) / 0.05) * (1 - run) : 0;
    // a small step on the spot is no stride: the foot goes straight over, low, without swinging back
    const small = f.small = f.swinging ? f.small : Math.max((1 - sm((Math.atan2(fx, -ry) - f.a0 - h.nearD * D2R) / (h.nearW * D2R))) * (1 - sm((v - 0.9) / 0.4)), (1 - sm((hyp(f.tx - f.gx, f.tz - f.gz) - 0.16 - 0.24 * clamp(Math.abs(wrap(f.tyaw - f.gy0)) / 0.7, 0, 1) * (1 - sm((v - 0.25) / 0.3))) / 0.26)) * (1 - sm((v - 0.35) / 0.35))) * (1 - run) * (this.flat ? 1 : 1 - sm((Math.abs(dgS) - 0.015) / 0.05));      // ... nor is one that has no way forward because he turned over the foot
    if (small > 0) { const L = f.L0, V = f.Lv, g = s < 0.32 ? s * (1 - s / 0.32) ** 2 * T : 0, z = qui(s / 0.97), up = h.lowLift + 0.06 * hyp(f.tx - f.gx, f.tz - f.gz); const O = this.f[f.s > 0 ? 1 : 0], ex = X1 - L[0], ez = Z1 - L[2], el = hyp(ex, ez) || 1, sd = Math.tanh(((O.x - (L[0] + X1) / 2) * ez - (O.z - (L[2] + Z1) / 2) * ex) / el / 0.04), bw = h.spotBow * Math.min(1, el / 0.2) * bump(s, 1.3, 1.3) / el; for (let k = 0; k < 3; k++) f.A[k] = mix(f.A[k], L[k] + V[k] * g + ((k === 0 ? X1 : k === 1 ? Y1 : Z1) - L[k]) * z + (k === 0 ? -ez * sd * bw : k === 1 ? up * bump(s, 1.4, 1.6) + h.spotHeel * bump(s, 1, 3) : ex * sd * bw), small); }
    f.lo = eo * (1 - small) * (1 - wo);
    // shoe past shoe: what is missing on the way past the standing foot is seen from the first moment and gone round in one bow
    { const O = this.f[f.s > 0 ? 1 : 0]; if (!f.swinging) { f.by = 0; f.byv = 0; } const rk = 1 - sm(this.run / 0.8); if (O.down && rk > 0 || Math.abs(f.by) > 0.001) { const L = f.L0, y0 = f.gy0 ?? f.yaw; let need = 0;
        if (O.down && rk > 0) for (let k = Math.max(0, Math.ceil((s - 0.2) / 0.1)); k < 6; k++) { const t = 0.2 + 0.1 * k, z = qui(t / 0.97), bow = bump(t, 1.3, 1.3); let px = L[0] + (X1 - L[0]) * z, pz = L[2] + (Z1 - L[2]) * z; if (small < 1) { this.hipThen(f, (t - s) * T, _p); const la = (_p[0] - px) * cz - (_p[1] - pz) * sx + h00_(t) * f.l0 + fling(t) * T * f.l0d + h01_(t) * lx + f.s * (h.circ + od.circ) * bump(t, h.bumpA, h.bumpB); px += cz * la * (1 - small); pz -= sx * la * (1 - small); }
          const m = this.apart(px, pz, y0 + (f.tyaw - y0) * this.yawShare(f, y0, t), O, f.s, h.shoes) ; if (m > 0) need = Math.max(need, m / bow); }
        if (!f.swinging) f.byT = need; const w = 26, q = this.dt; f.byT = s < 0.65 ? need : f.byT; f.byv += ((f.byT - f.by) * w * w - 2 * w * f.byv) * q; f.by += f.byv * q; const m = f.by * rk * bump(s, 1.3, 1.3); f.A[0] += Math.cos(O.yaw) * f.s * m; f.A[2] -= Math.sin(O.yaw) * f.s * m; } }
    // the ankle returns to square before the middle of the swing; the foot is carried by the shin
    const de = mix(h.dorsiEnd, h.runDorsiEnd, run), dt1 = (mix(h.dorsiD + h.dorsiDV * clamp(v - 1.18, -0.8, 0.9), h.runDorsiD, run) + od.dorsi) * D2R, q = clamp(s / de, 0, 1), g2 = q * q, g3 = g2 * q, Td = T * de;
    f.dor = (2 * g3 - 3 * g2 + 1) * f.d0 + mix(-h.dorsiMore * Math.tanh(-f.d0d * s * T * Math.exp(-s * T / h.dorsiKeep) * (1 - sm((s - 0.4) / 0.35)) * lin(v, 0.9, h.dorsiV0, 1.3, h.dorsiV) * (1 - h.dorsiFast * sm((v - 1.35) / 0.5)) / h.dorsiMore), (g3 - 2 * g2 + q) * Td * h.runDorsiV * f.d0d, run) + (-2 * g3 + 3 * g2) * dt1 + (f.hsT + mix(k1 - u1, f.sig, sm((s - 0.7) / 0.2)) - dt1) * sm((s - 0.70) / 0.30) + h.slapIn * (1 - run) * tl * Math.exp(-tl / h.slapT) * Math.min(1, v);      // the sole is already on its way down when the heel touches
    if (wo > 0) f.dor = mix(f.dor, mix(f.pit0 ?? f.pitch, f.hsT, sm(s / f.plan[5])) + (f.sig || 0), wo * sm(s / 0.10));
    if (small > 0) f.dor = mix(f.dor, mix(f.pit0 ?? f.pitch, f.hsT + 3 * D2R * bump(s, 2, 1.5), sm(s / 0.7)) - h.spotDropD * D2R * bump(s, 1, 3) + (f.sig || 0), small);      // the toes hang while he sets a foot round
    if (f.dor < -0.35) f.dor = -0.35 - 0.33 * Math.tanh((-0.35 - f.dor) / 0.33);      // no ankle points further than that
    // heel, ball and toe keep clear of the ground while he carries the foot past
    { let g = 0; if (!this.flat) { const g0 = this.ground(f.A[0], f.A[2]); if (!f.swinging) f.gc = g0; f.gc += (g0 - f.gc) * (1 - Math.exp(-this.dt * (g0 > f.gc ? 30 : 9))); g = f.gc; }          // an edge passes under him: the foot answers softly
      const end = 1 - sm((s - 0.66) / 0.22), c = h.clear * sm(s / 0.30) * end, sg = (f.sig || 0) + (kn - hp - (f.swinging && f.kq != null ? f.kq : f.k0 - f.u0)) * (1 - small) * (1 - wo); f.kq = kn - hp; let p = f.dor - sg; if (!f.swinging) { f.po = clamp((f.pitchV || 0) - (p - f.pitch) / this.dt, -9, 9); f.pot = 0; } f.pot += this.dt; p += f.po * f.pot * Math.exp(-f.pot / h.pitKeep);       // with the shin where it is in this picture, not in the last
      if (s > 0.1 && wo < 1) { const kp = 0.05, qs = (c - 0.004 + b.ankle + g - f.A[1]) / (b.ball + b.toeLen), pl = qs <= -1 ? -9 : Math.asin(Math.min(qs, 0.48)), z = (pl - p) / kp; if (z > -5 && p > -1.55) { const d = kp * Math.log(1 + Math.exp(Math.min(z, 30))) * sm((p + 1.55) / 0.8) * sm((s - 0.1) / 0.22) * (1 - sm((s - 0.9) / 0.1)) * (1 - wo); f.dor += d; p += d; } }      // before the toes would touch he lifts them
      f.gp = p; const cp = Math.cos(p), sp = Math.sin(p), y0 = f.A[1] - b.ankle * cp - g, bl = y0 + b.ball * sp, tq = p + (f.toe || 0), low = Math.min(y0 - b.heelBack * sp + h.heelSoft * sm(p / 0.175), bl, bl + b.toeLen * Math.sin(tq)), k = 0.007 - 0.004 * (1 - end), z = (c - low) / k, up = z > -6 ? k * Math.log(1 + Math.exp(Math.min(z, 30))) * sm(s / 0.12) * (1 - sm((s - 0.88) / 0.12)) * (1 - wo) : 0, u = low + up; f.A[1] += up + (u > 0.003 ? 0 : u < -0.003 ? -u : (0.003 - u) ** 2 / 0.012) * sm(s / 0.05) * (1 - sm((s - 0.96) / 0.04)) * (1 - wo); }      // and never through the floor
    if (!f.swinging) f.tw0 = clamp(f.twist + (f.twV || 0) * 0.04, -1.2, 1.2); f.twT = f.tw0 * (1 - sm(s)); this.twistBy(f, this.dt); f.swinging = true; f.yawK = f.yaw + (f.tyaw - f.yaw) * this.yawShare(f, f.yaw, s); f.yawN = f.yawK + f.twist + f.s * (h.whipD + od.whip + (f.eZ || 0)) * D2R * whip(s, h.whipAt * (1 - run)) * Math.min(1, this.amp / 0.8) * (1 - h.whipTurn * (1 - run) * sm((Math.abs(f.tyaw - f.yaw) - 0.2) / 0.9)) * (1 - 0.85 * sm((f.s * f.tw0 / D2R - 2) / 14)); f.sw = s;
  }
  /** the heel swings about the ball in its own time: nothing whirls round between two pictures */
  twistBy(f, dt) { const w = f.landed && f.tc < dt * 1.5 ? 0 : this.h.twistW; if (!w || this.first) { f.twist = f.twT; f.twV = 0; return; } f.twV = (f.twV || 0) + (w * w * (f.twT - f.twist) - 2 * w * (f.twV || 0)) * dt; f.twist += f.twV * dt; }
  /** how much of its turn a foot in the air has done: one that is to point further inwards waits, its toes still hang outwards when it leaves */
  yawShare(f, y0, s) {                                               // a foot opens early and comes in late, and is still turning when it lands
    const h = this.h, dy = f.s * (f.tyaw - y0), big = sm(Math.abs(dy) / 1.2); let r;
    if (dy < 0) { const e = clamp((s - 0.8) / 0.2, 0, 1); r = Math.pow(clamp((s - 0.08 * e * e) / 0.92, 0, 1), mix(h.yawIn0, h.yawIn1, big)); }
    else { const w = h.yawOutAt * (1 - big); r = sm(Math.pow(clamp((s - w) / (1 - w), 0, 1), mix(1, h.yawOut1, big))); }
    return mix(r, sm(s), this.run);
  }
  /** the way of a foot over an edge: first up and then forward when it climbs, first forward and then down when it descends; planned as it leaves so that heel and toe clear every edge */
  over(f, s, T, X1, Y1, Z1, hi, w) {
    const L = f.L0, V = f.Lv, b = this.b, h = this.h, up = f.tg >= f.gg - 0.01, o = _p; let q = f.plan;
    if (!q || hyp(q[2] - X1, q[3] - Z1) > 0.05 || Math.abs(q[4] - Y1) > 0.03) {
      const p0 = f.pit0 ?? f.pitch, old = q; let best = -9, D = 0, C = h.stepClear, U = 0; q = f.plan = [0, C, X1, Z1, Y1, q ? q[5] : 0.75, q ? q[6] : 0];
      let n = 0, hard = 0; for (let t = Math.max(0.06, s); t < 0.97; t += 0.06) OVER_S[n++] = t;
      for (let r = q[6]; r < (up ? 6 : 3) && best < 0.012; r++) {
        q[5] = OVER_T[r]; q[7] = OVER_B[r]; for (let i = 0; i < n; i++) {          // where heel, ball and toe are under the ankle at every moment: the same for all ways of this kind
          const t = OVER_S[i], y = mix(f.gy0 ?? f.tyaw, f.tyaw, sm(t)), p = mix(p0, f.hsT, sm(t / q[5])), cp = Math.cos(p), sp = Math.sin(p), sx = Math.sin(y), cz = Math.cos(y), tq = p + (f.toe0 || 0) * Math.exp(-t * T / 0.065), jy = b.ball * sp - (b.ankle - b.ballH) * cp, jf = b.ball * cp + (b.ankle - b.ballH) * sp;
          for (let k = 0; k < 3; k++) { const a = k === 0 ? -b.heelBack : b.ball, lo = k === 2 ? b.ballH * Math.cos(tq) - jy - b.toeLen * Math.sin(tq) : b.ankle * cp - a * sp, fw = k === 2 ? jf + b.toeLen * Math.cos(tq) + b.ballH * Math.sin(tq) : a * cp + b.ankle * sp, m = 9 * i + 3 * k; OVER_P[m] = lo; OVER_P[m + 1] = sx * fw; OVER_P[m + 2] = cz * fw; }
        }
        for (let c = h.stepClear; c < 0.16 && best < 0.012; c += 0.03) for (let d = up ? 0 : 0.10; d < 0.37 && best < 0.012; d += 0.05) {
          q[0] = d; q[1] = c; const need = best + (r ? 0.004 : 0); let m = 9, at = 0; for (let j = 0; j < n && m > need; j++) {          // a way that is worse than the best so far is dropped at once; the moment at which the last one failed is tried first
            const i = j === 0 ? hard : j <= hard ? j - 1 : j, t = OVER_S[i]; this.overAt(o, q, t, T, L, V, X1, Y1, Z1, up, hi, f);
            for (let k = 0; k < (t > 0.10 ? 3 : 1); k++) { const l = 9 * i + 3 * k, e = o[1] - OVER_P[l] - this.ground(o[0] + OVER_P[l + 1], o[2] + OVER_P[l + 2]); if (e < m) { m = e; at = i; if (m <= need) break; } }
          } if (m > need) { best = m; D = d; C = c; U = r; } else hard = at; } }
      q[0] = D; q[1] = C; q[6] = U; q[5] = OVER_T[U]; q[7] = OVER_B[U]; if (!old) f.oc = [new Float64Array(5), new Float64Array(5), new Float64Array(5)];
    }
    this.overAt(o, q, s, T, L, V, X1, Y1, Z1, up, hi, f); for (let k = 0; k < 3; k++) f.A[k] = mix(f.A[k], carry(f.oc[k], o[k], this.dt, 0.02, 16), w);
  }
  overAt(o, q, s, T, L, V, X1, Y1, Z1, up, hi, f) {
    const g = s < 0.32 ? s * (1 - s / 0.32) ** 2 * T : 0, d = q[0], z = up ? qui((s - d) / (0.95 - d)) : qui(s / (1.02 - d)), top = f.gg + Math.max(hi, f.tg - f.gg, 0) + this.b.ankle + q[1] * (up ? 1 : 0.55);
    const bk = q[7] ? q[7] * bump(s, 0.7, 2.4) : 0, dx = X1 - L[0], dz = Z1 - L[2], dl = bk ? bk / (hyp(dx, dz) || 1) : 0;      // toes close to the riser: first back and up
    o[0] = L[0] + V[0] * g * (q[7] ? 0.3 : 1) + dx * (z - dl); o[2] = L[2] + V[2] * g * (q[7] ? 0.3 : 1) + dz * (z - dl);
    o[1] = up ? spline3(s, L[1], V[1] * T, 0.56, Math.max(top, L[1] + 0.02), Y1, -0.22 * T) : spline3(s, L[1], V[1] * T * 0.6, 0.30 + d * 0.4, Math.max(top, L[1] - 0.01), Y1, -0.45 * T);
  }
  /** the highest thing between where the foot left and where it goes, above where it left */
  hump(f, dg) { let m = Math.max(dg, 0); for (let i = 1; i < 6; i++) { const t = i / 6, g = this.ground(mix(f.gx, f.tx, t), mix(f.gz, f.tz, t)) - f.gg; if (g > m) m = g; } return m; }
  /** height of the body at the landing of this foot, as trunk() worked it out */
  yLand(t = 0) { const o = this.yc, k = o ? (o[3] + (o[4] + 14 * o[3]) * t) * Math.exp(-14 * t) : 0; return k + mix(this.yNext ?? this.y, this.yRunNext ?? this.y, this.run > 0 ? sm(this.run) : 0); }

  leg(f, jt, hx, hy, hz) {
    // flesh and shoe are soft: around the moment it lands the foot takes on what it is told within a hundredth of a second, not at once
    const O = f.O || (f.O = [f.A[0], f.A[1], f.A[2], f.pitch]), soft = this.first ? 0 : this.h.footSoft * (1 - this.run) * (f.down ? (f.landed ? 1 - sm((f.tc - 0.05) / 0.12) : 0) : sm(((f.sw || 0) - 0.78) / 0.16));
    this.limb(f, f.A, null, jt, hx, hy, hz); if (soft < 1e-4) { O[0] = f.A[0]; O[1] = f.A[1]; O[2] = f.A[2]; O[3] = f.pitch; return; }
    const k = 1 - Math.exp(-this.dt / soft); for (let i = 0; i < 3; i++) O[i] += (f.A[i] - O[i]) * k; O[3] += (f.pitch - O[3]) * k; if (f.down) { const ex = O[0] - f.A[0], ez = O[2] - f.A[2], m = hyp(ex, ez), q = m > 0.003 ? (0.003 + 0.003 * Math.tanh((m - 0.003) / 0.003)) / m : 1; O[0] = f.A[0] + ex * q; O[2] = f.A[2] + ez * q; } this.limb(f, O, O[3] - f.pitch, jt, hx, hy, hz);
  }
  limb(f, A, late, jt, hx, hy, hz) {
    const b = this.b, P = this.P, Q = this.Q, a = b.thigh, c = b.shin;
    let dx = A[0] - hx, dy = A[1] - hy, dz = A[2] - hz, d = hyp3(dx, dy, dz); if (!f.down) { const g = a + c - d, w = d + g - (g + Math.sqrt(g * g + 6e-6)) / 2, q = w / d; A[0] = hx + dx * q; A[1] = hy + dy * q; A[2] = hz + dz * q; dx *= q; dy *= q; dz *= q; d = w; }      // a leg that swings never snaps straight
    const m = (a + c) * 0.9999; if (d > m) { const k = m / d; A[0] = hx + dx * k; A[1] = hy + dy * k; A[2] = hz + dz * k; dx *= k; dy *= k; dz *= k; d = m; }
    dx /= d; dy /= d; dz /= d;
    // the knee points between the way the pelvis faces and the way the foot points
    const fy = f.down ? f.yaw + (f.twist || 0) : f.yawN + (this.shv ? this.shv[f.s > 0 ? 18 : 19] : 0), ky = this.th + this.legTurn(f, f.down ? f.yaw : f.yawK) + (f.down ? 0 : f.s * this.run * (this.h.runKneeOut * bump(f.sw || 0, 2, 2) - this.h.runKneeIn * bump(f.sw || 0, 1.2, 3.6))), kx = Math.sin(ky), kz = Math.cos(ky);
    let q = kx * dx + kz * dz, nx = kx - dx * q, ny = -dy * q, nz = kz - dz * q, nl = hyp3(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    const p = (a * a - c * c + d * d) / (2 * d), e = Math.sqrt(Math.max(a * a - p * p, 0));
    const Kx = hx + dx * p + nx * e, Ky = hy + dy * p + ny * e, Kz = hz + dz * p + nz * e;
    // hinge axis = left
    const lx = -dy * nz + dz * ny, ly = -dz * nx + dx * nz, lz = -dx * ny + dy * nx;
    P[3 * jt] = hx; P[3 * jt + 1] = hy; P[3 * jt + 2] = hz; P[3 * jt + 3] = Kx; P[3 * jt + 4] = Ky; P[3 * jt + 5] = Kz;
    frame(Q, jt, hx - Kx, hy - Ky, hz - Kz, lx, ly, lz); frame(Q, jt + 1, Kx - A[0], Ky - A[1], Kz - A[2], lx, ly, lz);
    // how far the shin leans forward, seen along the foot
    const sy = Math.sin(fy), cy = Math.cos(fy), sf = (Kx - A[0]) * sy + (Kz - A[2]) * cy; if (late == null) { f.sig = Math.atan2(sf, Ky - A[1]);
    if (!f.down) { f.pitch = f.gp; f.toe *= this.toeK; }
    f.knee = Math.acos(clamp((d * d - a * a - c * c) / (2 * a * c), -1, 1)); }
    P[3 * jt + 6] = A[0]; P[3 * jt + 7] = A[1]; P[3 * jt + 8] = A[2];
    const pitch = f.pitch + (late || 0); { const e1 = f.down ? this.h.landEdgeD * Math.exp(-f.tc / 0.055) * (f.landed && f.hs > 0.02 ? 1 : 0) : mix(this.h.inEdgeD * bump(f.sw || 0, 1.2, 1.2), this.h.landEdgeD, sm(((f.sw || 0) - 0.55) / 0.4)); if (late == null) f.edge = mix(f.edge || 0, e1, 0.6); ypr(_q1, fy, -pitch, -f.s * f.edge * D2R * Math.min(1, this.amp / 0.6)); put(Q, jt + 2, _q1); }
    const T = _v; rot(T, _q1, 0, b.ballH - b.ankle, b.ball); P[3 * jt + 9] = A[0] + T[0]; P[3 * jt + 10] = A[1] + T[1]; P[3 * jt + 11] = A[2] + T[2];
    if (late == null) f.tw = f.down ? toeTurn(f.twist || 0) : (f.tw || 0) * this.toeK; ypr(_q2, fy - f.tw, -(pitch + f.toe), 0); put(Q, jt + 3, _q2);   // the heel swings in or out, the toes stay where they are planted
  }

  /** which way the knee looks: it follows the pelvis and the foot, inwards when the foot lands, outwards when it leaves */
  legTurn(f, fy) {
    const h = this.h, a = TAU * f.ph, L = h.legTurnD, od = this.odd[f.s > 0 ? 0 : 1], k = sm(this.eng) * Math.min(1, this.amp / 0.7) * (1 - 0.6 * this.run) * (this.s.legTurn ?? 1) * od.turn, tO = f.s * (h.toeOut * (this.s.toeOut ?? 1) + (this.s.toeD ?? 0) + od.out) * D2R;
    return h.legFoot * (f.down ? 1 : 1 - h.legFree * bump(f.sw || 0, 1, 1)) * clamp(wrap(fy - this.th - tO), -1.3, 1.3) + f.s * D2R * (h.legOutD + (L[0] * Math.cos(a) + L[1] * Math.sin(a) + L[2] * Math.cos(2 * a) + L[3] * Math.sin(2 * a)) * k) + tO * 0.4 * (1 - sm(this.eng));
  }

  /** a hand goes to a thing: how far it has got (0 hanging .. 1 there), and the shoulder that goes with it */
  grasp(dt, t) {
    const G = this.gr || (this.gr = [{ k: 0, v: 0, x: 0, y: 0, z: 0, on: false }, { k: 0, v: 0, x: 0, y: 0, z: 0, on: false }]); this.reachT = 0;
    for (let i = 0; i < 2; i++) { const g = G[i], me = t && (t.side > 0 ? 0 : 1) === i; if (me) { g.x = t.x; g.y = t.y; g.z = t.z; g.dx = t.dx; g.dz = t.dz; } g.on = !!me; const w = me ? 8.5 : 6.5; g.v += (w * w * ((me ? 1 : 0) - g.k) - 2 * w * g.v) * dt; g.k = clamp(g.k + g.v * dt, 0, 1); this.reachT += (i ? 1 : -1) * g.k; }
  }
  /** the arm bent so that the wrist lies where the hand has got to; the elbow hangs and points outwards */
  take(i, g, jc, ja, sd, dt) {
    const b = this.b, P = this.P, Q = this.Q, k = sm(g.k), a = b.uarm, c = b.farm, x = P[3 * ja], y = P[3 * ja + 1], z = P[3 * ja + 2], ex = P[3 * ja + 3], ey = P[3 * ja + 4], ez = P[3 * ja + 5], wx = P[3 * ja + 6], wy = P[3 * ja + 7], wz = P[3 * ja + 8];
    // the hand travels in a shallow arc, forward and up
    let tx = mix(wx, g.x, k), ty = mix(wy, g.y, k) - 0.05 * Math.sin(Math.PI * k), tz = mix(wz, g.z, k), dx = tx - x, dy = ty - y, dz = tz - z, d = hyp3(dx, dy, dz); const m = (a + c) * 0.985; if (d > m) { const q = m / d; dx *= q; dy *= q; dz *= q; d = m; } dx /= d; dy /= d; dz /= d;
    const th = this.th, sx = Math.sin(th), cz = Math.cos(th); let nx = ex - x, ny = ey - y, nz = ez - z; { const wdx = wx - x, wdy = wy - y, wdz = wz - z, wl = hyp3(wdx, wdy, wdz), q = (nx * wdx + ny * wdy + nz * wdz) / (wl * wl); nx -= wdx * q; ny -= wdy * q; nz -= wdz * q; const l = hyp3(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; }
    nx = mix(nx, sd * 0.45 * cz - 0.25 * sx, k); ny = mix(ny, -0.9, k); nz = mix(nz, -sd * 0.45 * sx - 0.25 * cz, k); { const q = nx * dx + ny * dy + nz * dz; nx -= dx * q; ny -= dy * q; nz -= dz * q; const l = hyp3(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; }
    // neither the elbow nor the hand may tip over from one picture to the next when he steps about before the handle: ten turns of a radian a second at most
    const most = 10 * dt; if (g.rk) { const q = nx * g.nx + ny * g.ny + nz * g.nz, w = Math.acos(clamp(q, -1, 1)); if (w > most) { const t = most / w; nx = mix(g.nx, nx, t); ny = mix(g.ny, ny, t); nz = mix(g.nz, nz, t); const o = nx * dx + ny * dy + nz * dz; nx -= dx * o; ny -= dy * o; nz -= dz * o; const l = hyp3(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; } } g.nx = nx; g.ny = ny; g.nz = nz;
    const p = (a * a - c * c + d * d) / (2 * d), e = Math.sqrt(Math.max(a * a - p * p, 0)), Ex = x + dx * p + nx * e, Ey = y + dy * p + ny * e, Ez = z + dz * p + nz * e, Wx = x + dx * d, Wy = y + dy * d, Wz = z + dz * d;
    const lx = dy * nz - dz * ny, ly = dz * nx - dx * nz, lz = dx * ny - dy * nx; frame(Q, ja, x - Ex, y - Ey, z - Ez, lx, ly, lz); frame(Q, ja + 1, Ex - Wx, Ey - Wy, Ez - Wz, lx, ly, lz);
    const A = this.arm[i]; get(_q0, Q, ja + 1); const pr = mix(A.pr, 78 * D2R, k); ypr(_q2, -sd * pr * this.h.foreTwist, 0, 0); mul(_q1n, _q0, _q2); put(Q, ja + 1, _q1n); ypr(_q2, -sd * pr, 0, 0); mul(_q3, _q0, _q2); ypr(_q2, 0, mix(A.wn, 0.25, k), A.wt * (1 - k)); mul(_q0, _q3, _q2); put(Q, ja + 2, _q0);
    if (g.dx != null) { const q = sm((g.k - 0.45) / 0.45), dy1 = -0.20, l1 = 1 / hyp(1, dy1), ax = g.dx * l1, ay = dy1 * l1, az = g.dz * l1; if (q > 0) { frame(Q, ja + 2, -ax, -ay, -az, -sd * ax * ay, sd * (1 - ay * ay), -sd * az * ay); get(_q3, Q, ja + 2); slerp(_q0, _q0, _q3, q); put(Q, ja + 2, _q0); } }          // the palm lies on the handle from above, the fingers point at the door and close round it
    { const r = g.rq || (g.rq = new Float64Array(4)); _q2[0] = -_q1n[0]; _q2[1] = -_q1n[1]; _q2[2] = -_q1n[2]; _q2[3] = _q1n[3]; mul(_q3, _q2, _q0); if (g.rk) { const w = 2 * Math.acos(Math.min(1, Math.abs(r[0] * _q3[0] + r[1] * _q3[1] + r[2] * _q3[2] + r[3] * _q3[3]))); if (w > most) { slerp(_q3, r, _q3, most / w); mul(_q0, _q1n, _q3); put(Q, ja + 2, _q0); } } r[0] = _q3[0]; r[1] = _q3[1]; r[2] = _q3[2]; r[3] = _q3[3]; g.rk = true; }
    const curl = mix(A.cu ?? (sd > 0 ? 0.64 : 0.69), 1.25, sm((g.k - 0.7) / 0.3)); ypr(_q2, 0, -0.10, -sd * curl); mul(_q3, _q0, _q2); put(Q, ja + 3, _q3);
    child(P, Q, b.off, ja + 1); child(P, Q, b.off, ja + 2); child(P, Q, b.off, ja + 3); g.gap = hyp3(P[3 * ja + 6] - g.x, P[3 * ja + 7] - g.y, P[3 * ja + 8] - g.z);
  }

  arms(dt, u) {
    const b = this.b, h = this.h, s = this.s, P = this.P, Q = this.Q, off = b.off, th = this.th, pel = this.pel, tr = this.tr, run = this.runA = Math.max(this.run, (this.runA || 0) - dt / h.armsDown * (0.35 + (this.runA || 0))), e = sm(this.eng), n = this.nv, v = this.amp;      // out of a run the arms sink slowly
    // the arms swing for the step that is coming, not for the one that was: they start with the first step and let go before the last
    { const k = Math.max(hyp(this.pux[h.armSee], this.puz[h.armSee]), v); this.vA = this.vA == null ? k : this.vA + (k - this.vA) * (1 - Math.exp(-dt / 0.08)); } const w = mix(this.vA, v, run);
    // the first stroke starts from arms that hang: straight back with the leg that goes, straight forward on the other side. And the last one is over before the foot is
    const idle = 1 - e * sm(v / 0.8), go1 = this.goA != null && this.goA - h.armPh < 1 ? Math.max(0, (this.goA - this.goP) / (1 + h.armPh - this.goP)) : null; if (go1 == null) this.goA = null;
    { const st = this.walking && hyp(this.pux[16], this.puz[16]) < 0.3 && run < 0.3; this.apx = (this.apx || 0) + (st ? Math.min(this.rate * h.armEnd, Math.max(0, h.armEndMax - this.apx) / 0.05) : this.walking ? -this.apx / 0.4 : 0) * dt; }
    // spine: from pelvis to chest in three joints, neck and head after it
    const jl = this.jolt, chY = th + tr[0], chP = tr[1] + 0.006 * this.br + 0.010 * jl, chR = tr[2] - 0.004 * jl;
    ypr(_q1, chY, chP, chR); const qc = _q1; put(Q, J.chest, qc);
    // from the pelvis to the chest every axis has its own share at each joint. Seen from behind the small of the back takes up the tilt of the hips at once, so that the chest stays over them; a runner bends there too
    const pY = pel[0], pP = pel[1], pR = pel[2] + jl * 0.004, bow = h.backBowD * e * D2R, br = (h.runBowD * run) * D2R, bend = e * (1 - run) * Math.min(1, v / 0.6) * D2R, c1 = Math.cos(TAU * this.ph), s1 = Math.sin(TAU * this.ph);
    ypr(_q2, th + mix(pY, tr[0], 0.33), mix(pP, chP, 0.50) + bow + br, 0.35 * chR - 0.03 * pR + bend * (0.75 * c1 + 0.55 * s1) + this.crook[0]); put(Q, J.spine, _q2);
    ypr(_q2, th + mix(pY, tr[0], 0.78), mix(pP, chP, 0.74) + 0.2 * bow + 0.88 * br, 0.76 * chR - 0.31 * pR + bend * (0.95 * c1 + 0.45 * s1) + this.crook[1]); put(Q, J.loin, _q2);
    for (let j = J.spine; j <= J.neck; j++) child(P, Q, off, j);
    // head: held by the eyes; a nod against the rise and fall
    const B = this.beats, hp = this.headP + B.hPit.now + this.kick[6] + this.shv[6] + (2.6 * n[15] + 2.4 * n[16]) * (1 - 0.4 * e) * D2R, hr = 1.3 * B.hRol.now + this.shv[7] + h.headChest * (1 - 0.5 * (this.inTurn || 0)) * this.pos[5] + (s.headTilt ?? 1) * (h.headWag * (1 + 0.5 * idle) * n[10] + (this.glRn = (this.glRn || 0) + ((this.glR || 0) - (this.glRn || 0)) * (1 - Math.exp(-dt / 0.16))) / D2R + (this.floorR || 0) * (s.turnDown ?? 6) * (this.floor || 0) * (1 - h.floorWalk * sm((v - 0.2) / 0.5))) * D2R + (s.headT ?? 0) * D2R + 0.012 * wrap(this.headY - chY) - h.headInto * (1 - h.headIntoV * sm((v - 0.25) / 0.5)) * (this.thHead = (this.thHead || 0) + (this.thd - (this.thHead || 0)) * (1 - Math.exp(-dt / 0.12)));      // the head tilts into the turn
    ypr(_q3, this.headY + B.hYaw.now + this.shv[12] + (1.0 + 0.9 * e) * D2R * n[11], hp, hr); slerp(_q2, qc, _q3, 0.32); ypr(_q0, 0, (h.neckD + (s.neckD ?? 0)) * D2R, (s.neckT ?? 0) * D2R); mul(_q1n, _q2, _q0); put(Q, J.neck, _q1n); put(Q, J.head, _q3); put(Q, J.crown, _q3);
    child(P, Q, off, J.head); child(P, Q, off, J.crown);
    // shoulders: a girdle that hangs, lifts with the breath, drops with the step
    const ay = this.first ? 0 : clamp((P[1] - this.py1) / dt, -3, 3); const acy = this.first ? 0 : clamp((ay - this.pvy) / dt, -25, 25); this.py1 = P[1]; this.pvy = ay;
    const sub = 2, d = dt / sub, wi = b.off;
    for (let i = 0; i < 2; i++) {
      const A = this.arm[i], sd = A.s, jc = i ? J.clavR : J.clavL, ja = jc + 1;
      this.girdv[i] += (-22 * 22 * this.gird[i] - 2 * 0.7 * 22 * this.girdv[i] - acy * h.gird) * dt; this.gird[i] += this.girdv[i] * dt;
      const lift = this.gird[i] / 0.17 * (0.6 - 0.35 * run) + 0.010 * this.br + (sd > 0 ? 1 : -1) * (s.shoulderHigh ?? 0.012);
      const fwd = 0.13 * (A.th - 0.05) + (s.round ?? 0.06);
      ypr(_q2, -sd * fwd, 0, sd * lift); mul(_q3, qc, _q2); put(Q, jc, _q3); child(P, Q, off, jc); child(P, Q, off, ja);
      // how the shoulder itself is thrown about
      const x = P[3 * ja], y = P[3 * ja + 1], z = P[3 * ja + 2]; let fa = 0, la = 0, va = 0;
      if (this.first) { A.sx = x; A.sy = y; A.sz = z; A.vx = this.cvx; A.vy = 0; A.vz = this.cvz; }
      else {
        const vx = (x - A.sx) / dt, vy = (y - A.sy) / dt, vz = (z - A.sz) / dt, sx = Math.sin(chY), cz = Math.cos(chY);
        const qx = clamp((vx - A.vx) / dt, -30, 30), qy = clamp((vy - A.vy) / dt, -30, 30), qz = clamp((vz - A.vz) / dt, -30, 30);
        fa = qx * sx + qz * cz; la = (qx * cz - qz * sx) * sd; va = qy; A.sx = x; A.sy = y; A.sz = z; A.vx = vx; A.vy = vy; A.vz = vz;
        A.fa = mix(A.fa || 0, fa, 0.5); A.la = mix(A.la || 0, la, 0.5); A.va = mix(A.va || 0, va, 0.5); fa = A.fa; la = A.la; va = A.va;
      }
      // what the muscles would like: back when the same leg lands, forward when the other does
      const ap = h.armPh + h.armLate * sm((v - 0.95) / 0.5) * (1 - run), ph = TAU * (this.ph + this.apx + (sd > 0 ? 0 : 0.5) - ap), pe = TAU * (this.ph + this.apx + (sd > 0 ? 0 : 0.5) - ap - h.elbowPh * (1 - run));
      const tq = (this.inTurn || 0) * e * (1 - run) * (s.turnArms ? s.turnArms[sd * this.thd > 0 ? 1 : 0] : 1), tin = sd * this.thd > 0 ? h.elbowInner : 1;                  // who walks a bend keeps his arms nearer: elbows bent, upper arms back
      const od = this.odd[i], own = (sd > 0 ? 1.04 : 0.96) * od.arm * (s.armSwing ?? 1) * (1 + 0.15 * n[12 + i]) * (1 - 0.75 * (this.gr ? this.gr[1 - i].k : 0));      // one hand at the door: the other hangs
      const wide = h.armA + h.armV * (Math.min(w, 1.6) - 1.3) + h.armBrisk * sm((w - 1.05) / 0.55);      // brisk walkers fling their arms
      const amp = Math.max(wide, 5) * clamp(w / 0.75, 0, 1) * (go1 == null ? e : i === this.goF ? h.arm1 : h.arm1b) * (1 + h.armGo * (this.goB || 0)) * own * D2R * (1 - 0.3 * (this.on || 0)) * (1 - run) * (1 - h.turnSwing * (this.tlA = Math.max(Math.min(tq, 1.3), (this.tlA || 0) * Math.exp(-0.5 * dt / h.swingBack))) * (1 - run)), rs = run * e * 1.2 * (sd > 0 ? 1.04 : 0.96) * od.arm * Math.pow(s.armSwing ?? 1, 0.35) * (1 + 0.15 * n[12 + i]) * D2R, ra = rs * lin(v, 2.5, 0.85, 5.5, 1.45), rp = TAU * (this.ph + (sd > 0 ? 0 : 0.5)), RA = h.runArm, RE = h.runElb, a0 = mix((h.arm0 + h.arm0V * (v - 1.3) * e - h.armBack * sm((w - 1.2) / 0.5)) * mix(h.armStand, 1, e), h.arm0Run, run) * D2R + 0.022 * n[17 + i] + od.back * e + (s.armRest ?? 0) * (1 - e) * D2R + h.idleArm * od.restA * idle + run * this.runOdd[2 + i] + (s.armD ?? 0) * mix(0.25, 1, e) * D2R - h.fallArm * (this.fall || 0) - h.turnArm * D2R * tq;
      const om = TAU * this.rate; let c = Math.cos(ph), sn = Math.sin(ph), cc = c; if (go1 != null) { const g = i === this.goF ? 1 : -1, k = 1 / (1 + h.armPh - this.goP), a = Math.PI * go1; c = g * (1 - Math.cos(a)) / 2; sn = -g * k * Math.sin(a) / 4; cc = -g * k * k * Math.cos(a) / 8; } const r1 = rp + RA[1] * D2R, r2 = 2 * rp + RA[3] * D2R, u1 = rp + RE[1] * D2R, u2 = 2 * rp + RE[3] * D2R;
      const ref = a0 - amp * c + ra * (RA[0] * Math.cos(r1) + RA[2] * Math.cos(r2)), refd = amp * om * sn - ra * om * (RA[0] * Math.sin(r1) + 2 * RA[2] * Math.sin(r2)), refdd = amp * om * om * cc - ra * om * om * (RA[0] * Math.cos(r1) + 4 * RA[2] * Math.cos(r2));
      const e0 = mix(mix(h.elbowStand, h.elbow0 + h.elbowV * (v - 1.3), sm(v / 0.8)), h.elbow0Run, run) * (s.elbow ?? 1) * D2R + (s.elbowD ?? 0) * mix(0.5, 1, e) * D2R + (sd > 0 ? 0.03 : -0.02) + 0.028 * n[19 + i] + od.elbow + (s.elbowRest ?? 0) * (1 - e) * D2R + h.idleElbow * od.restE * idle + run * this.runOdd[i] + h.turnElbow * D2R * tq * tin, ea = Math.max(h.elbowSwing + h.elbowSwingV * (w - 1.3), 3) * (s.elbowSwing ?? 1) * clamp(w / 0.75, 0, 1) * e * own * D2R * (1 - run);
      const er = e0 - ea * Math.cos(pe) - h.elbow2 * ea * Math.cos(2 * (pe - TAU * h.elbow2Ph)) + rs * (RE[0] * Math.cos(u1) + RE[2] * Math.cos(u2)), erd = ea * om * Math.sin(pe) - rs * om * (RE[0] * Math.sin(u1) + 2 * RE[2] * Math.sin(u2)), erdd = ea * om * om * Math.cos(pe) - rs * om * om * (RE[0] * Math.cos(u1) + 4 * RE[2] * Math.cos(u2));
      for (let k = 0; k < sub; k++) pendulum(A, d, fa, va, tr[1], ref, refd, refdd, er, erd, erdd, run, mix(h.armHold1, h.armHold, sm(v / 0.9)));
      // sideways: hangs just off the hip, is thrown out in a turn
      const lb = la - h.armInner * (1 - run) * clamp(this.thd * u * sd, 0, 2);       // the inner arm is not pressed into his side
      const ab0 = (mix(h.armOutD, 6.5, run) * (s.armOut ?? 1) * mix(0.6, 1, e) + (s.armOutD ?? 0) * mix(0.7, 1, e) + od.hang + h.idleSide * od.restS * idle + 1.0 * n[21 + i]) * D2R + 0.35 * Math.max(0, 0.10 - Math.abs(A.th)) * 0.3; A.abd += (-30 * (A.ab - ab0) - 2 * 0.45 * 5.5 * A.abd - (lb - 0.7 * (1 - run) * Math.max(0, lb - 0.5)) * h.armSide * (1 - h.sideCalm * sm((v - 1.2) / 0.5) * (1 - (this.inTurn || 0))) * (1 - 0.65 * run) * (1 - 0.7 * this.still)) * dt; A.ab += A.abd * dt; 
      // the hand comes last
      A.wd += (-150 * (A.w - 0.10 - 0.035 * n[26 + i]) - 2 * 0.35 * 12.2 * A.wd - h.wristLag * (1 - 0.4 * run) * (A.thdd + A.edd)) * dt; A.w += A.wd * dt; A.wsd = (A.wsd || 0) + (-170 * ((A.ws || 0) - 0.030 * n[25 - i]) - 2 * 0.35 * 13 * (A.wsd || 0) - h.wristSide * (1 - 0.6 * run) * la * 9) * dt; A.ws = (A.ws || 0) + A.wsd * dt;
      { const p = this.pen[i], z = A.z || (A.zc = [0, 1, 2, 3, 4, 5].map(() => new Float64Array(5)), A.z = new Float64Array(6)), k = e * Math.min(1, w / 0.55) * clamp((h.armA + h.armV * (Math.min(w, 1.6) - 1.3) + h.penBrisk * sm((w - 1.05) / 0.55)) / (h.armA - 0.05 * h.armV), 0.4, 1.9) * (1 - 0.7 * run), c1 = Math.cos(rp), s1 = Math.sin(rp); for (let j = 0; j < 6; j++) { let c = c1, sn = s1, a = 0; for (let m = 11 * j + 1, o = 48 * i + 8 * j, l = 0; m < 11 * j + 11; m += 2, l++) { const z = l < 4 ? VARY_A[j][l] * D2R : 0; a += (l < 4 ? p[m] + this.vX[o + 2 * l] * z : p[m]) * c + (l < 4 ? p[m + 1] + this.vX[o + 2 * l + 1] * z : p[m + 1]) * sn; const t = c * c1 - sn * s1; sn = sn * c1 + c * s1; c = t; } z[j] = (j === 2 ? 1 - 0.35 * sm((v - 1.3) / 0.4) : 1) * carry(A.zc[j], p[11 * j] * mix(0.25, 1, e) * (1 - 0.3 * run) + k * a, dt, 0.02, 10); } }
      const Z = A.z, bend = soft0(A.e + this.shv[8 + i] + Z[1], 0.04), open = soft0(A.ab + Z[2], h.armNear);
      const flex = A.th + this.shv[10 + i] + Z[0], inw = mix(h.armInD, h.armInRun, run) * D2R * (s.armIn ?? 1) - (s.armTwD ?? 0) * D2R * (1 - 0.6 * run) + clamp(mix(h.armTurn, 0.3, run) * (A.th - a0), -0.38, 0.38) + 0.04 * n[23 + i];
      // upper arm in the frame of the heading (gravity does not care which way the chest leans)
      ypr(_q0, chY - (1 - h.armYaw) * tr[0], 0, chR * h.armRoll); const ql = _q2; ypr(ql, 0, 0, sd * (open + h.armOutSw * (flex - a0) * (1 - run))); mul(_q3, _q0, ql); ypr(ql, 0, -flex, 0); mul(_q0, _q3, ql); ypr(ql, -sd * inw, 0, 0); mul(_q3, _q0, ql); put(Q, ja, _q3);
      ypr(ql, 0, -bend, 0); mul(_q0, _q3, ql); const pron = A.pr = (mix(16, 8, run) * (s.palmsBack ?? 1) + ((s.palmD ?? 0) + od.palm) * (1 - 0.6 * run)) * D2R + 0.10 * A.e - clamp(h.pronSwing * (1 - run) * (flex - a0), -0.4, 0.4) + Z[3] + this.shv[22 + i]; ypr(ql, -sd * pron * h.foreTwist, 0, 0); mul(_q1n, _q0, ql); put(Q, ja + 1, _q1n); ypr(ql, -sd * pron, 0, 0); mul(_q3, _q0, ql);
      const wr = s.wrist ?? 1, lo = wr * this.loose[i] * sm((amp / D2R - h.looseFrom) / h.looseTo) * (flex - a0);
      A.wn = (s.wristD ?? 0) * D2R + wr * h.wristArm * (flex - a0) - lo - (wr === 1 ? A.w : 0.10 + wr * (A.w - 0.10)) * 0.75 + this.shv[14 + i] + wr * Z[4]; A.wt = sd * ((s.wristSideD ?? 0) * D2R + wr * Z[5] + this.shv[16 + i] + wr * A.ws + 0.9 * lo - 0.05 - 0.35 * wr * Math.abs(A.w - 0.1)); ypr(ql, 0, A.wn, A.wt); mul(_q0, _q3, ql); put(Q, ja + 2, _q0);
      const curl = A.cu = (sd > 0 ? 0.64 : 0.69) + 0.02 * n[12 + i] + run * 0.6 * (s.fist ?? 1); ypr(ql, 0, -0.10, -sd * curl); mul(_q3, _q0, ql); put(Q, ja + 3, _q3);
      child(P, Q, off, ja + 1); child(P, Q, off, ja + 2); child(P, Q, off, ja + 3);
      if (this.gr[i].k > 0.002) this.take(i, this.gr[i], jc, ja, sd, dt); else this.gr[i].rk = false;
    }
  }
}

/** Upper arm and forearm as a double pendulum on a moving shoulder, lightly led by muscles. */
function pendulum(A, d, fa, va, lean, ref, refd, refdd, er, erd, erdd, run, hold) {
  const m1 = 2.2, m2 = 1.72, l1 = 0.305, r1 = 0.133, r2 = 0.172, I1 = 0.0212, I2 = 0.024;
  const g = G + va, t1 = A.th, t2 = A.th + A.e, w1 = A.thd, w2 = A.thd + A.ed, c = Math.cos(t1 - t2), s = Math.sin(t1 - t2);
  const M11 = m1 * r1 * r1 + I1 + m2 * l1 * l1, M12 = m2 * l1 * r2 * c, M22 = m2 * r2 * r2 + I2, k1 = m1 * r1 + m2 * l1, k2 = m2 * r2;
  // muscles: enough to do the wished swing by themselves, and a soft pull back to it
  const tr2 = ref + er, cr = Math.cos(ref - tr2), sr = Math.sin(ref - tr2), rd2 = refd + erd, rdd2 = refdd + erdd;
  const hk = hold + (0.85 - hold) * run, gf = G + hk * va, hf = hk * fa; // a runner holds his arms against the shaking, a walker a little
  const F1 = M11 * refdd + m2 * l1 * r2 * cr * rdd2 + m2 * l1 * r2 * sr * rd2 * rd2 + k1 * (gf * Math.sin(ref) + hf * Math.cos(ref)), F2 = m2 * l1 * r2 * cr * refdd + M22 * rdd2 - m2 * l1 * r2 * sr * refd * refd + k2 * (gf * Math.sin(tr2) + hf * Math.cos(tr2));
  const kp = mix(5.5, 22, run), kd = mix(1.1, 2.4, run), kpe = mix(3.2, 9, run), kde = mix(0.40, 0.55, run);
  const T2 = F2 + kpe * (er - A.e) + kde * (erd - A.ed) + (A.e < 0.10 ? 60 * (0.10 - A.e) : 0), T1 = F1 + F2 + kp * (ref - t1) + kd * (refd - w1);
  const b1 = T1 - T2 - m2 * l1 * r2 * s * w2 * w2 - k1 * (g * Math.sin(t1) + fa * Math.cos(t1)), b2 = T2 + m2 * l1 * r2 * s * w1 * w1 - k2 * (g * Math.sin(t2) + fa * Math.cos(t2));
  const det = M11 * M22 - M12 * M12, q1 = (b1 * M22 - b2 * M12) / det, q2 = (M11 * b2 - M12 * b1) / det;
  A.thd += q1 * d; A.ed += (q2 - q1) * d; A.th += A.thd * d; A.e += A.ed * d; A.thdd = q1; A.edd = q2 - q1;
  if (A.e < 0.03) { A.e = 0.03; if (A.ed < 0) A.ed *= -0.1; }
}

/** what would jump at a stroke is carried over: the gap is kept as an offset that dies away. o = [set, last, speed, offset, its speed] */
function carry(o, v, dt, gap, w) {
  if (!o[0]) { o[0] = 1; o[1] = v; o[2] = o[3] = o[4] = 0; return v; }
  o[4] += (-w * w * o[3] - 2 * w * o[4]) * dt; o[3] += o[4] * dt; let x = v + o[3]; const p = o[1] + o[2] * dt;
  if (Math.abs(x - p) > gap) { const y = p + (x > p ? gap : -gap); o[3] += y - x; x = y; o[4] = 0; }
  o[2] = (x - o[1]) / dt; o[1] = x; return x;
}
/** the least distance of two straight pieces in the plane; 0 when they cross */
function seg2(ax, az, bx, bz, cx, cz, dx, dz) {
  const X = (px, pz, qx, qz, rx, rz) => (qx - px) * (rz - pz) - (qz - pz) * (rx - px), a = X(ax, az, bx, bz, cx, cz), b = X(ax, az, bx, bz, dx, dz), c = X(cx, cz, dx, dz, ax, az), d = X(cx, cz, dx, dz, bx, bz); if (a * b < 0 && c * d < 0) return 0;
  const P = (px, pz, qx, qz, rx, rz) => { const ux = qx - px, uz = qz - pz, t = Math.max(0, Math.min(1, ((rx - px) * ux + (rz - pz) * uz) / (ux * ux + uz * uz))); return hyp(px + t * ux - rx, pz + t * uz - rz); };
  return Math.min(P(ax, az, bx, bz, cx, cz), P(ax, az, bx, bz, dx, dz), P(cx, cz, dx, dz, ax, az), P(cx, cz, dx, dz, bx, bz));
}
const qui = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * t * (10 + t * (6 * t - 15));
const h00_ = s => (2 * s - 3) * s * s + 1, h10_ = s => ((s - 2) * s + 1) * s, h01_ = s => (3 - 2 * s) * s * s;
/** 0 at both ends, 1 at its top */
/** the foot hangs turned out through most of the swing and comes straight just before it lands */
// what is never the same twice: how much the 1st, 2nd, 3rd and 4th wave of a stride changes from stride to stride, degrees (measured on 23 walks)
const VARY_A = [[0.63, 0.5, 0.1, 0.07], [1.7, 1.45, 0.3, 0.2], [0.52, 0.43, 0.08, 0.06], [0.8, 0.6, 0.4, 0.3], [0.7, 0.6, 0.5, 0.43], [0.5, 0.4, 0.3, 0.25]];
const VARY_T = { pYaw: [0.4, 0.34, 0.14, 0.12], pPit: [0.14, 0.12, 0.06, 0.05], pRol: [0.3, 0.26, 0.2, 0.18], cYaw: [0.55, 0.47, 0.2, 0.17], cPit: [0.07, 0.07, 0.07, 0.06], cRol: [0.35, 0.3, 0.14, 0.1] };
const VARY_N = Object.fromEntries(Object.keys(VARY_T).map((k, i) => [k, 96 + 8 * (k === 'cYaw' ? 0 : i)]));      // hips and chest are turned further or less far together
function whip(s, a) { return sm((s - a) / 0.20) * (1 - 0.28 * sm((s - 0.30) / 0.25)) * (1 - sm((s - 0.66) / 0.32)); }
/** what the leg still has of its sideways speed when it leaves the ground: gone sooner than the swing */
const fling = s => { const q = 1 - s; return s <= 0 || s >= 1 ? 0 : s * q * q * q * q; };
function bump(s, a, b) { const p = a / (a + b); return s <= 0 || s >= 1 ? 0 : Math.pow(s / p, a) * Math.pow((1 - s) / (1 - p), b); }
/** the smoothest bend through start (value, slope), one or two points on the way, end (value, slope) */
function spline3(s, y0, m0, x1, y1, y2, m2) { const h0 = x1, h1 = 1 - x1, m1 = (3 * ((y1 - y0) / (h0 * h0) + (y2 - y1) / (h1 * h1)) - m0 / h0 - m2 / h1) / (2 * (1 / h0 + 1 / h1)); return s < x1 ? herm(s / h0, y0, m0 * h0, y1, m1 * h0) : herm((s - x1) / h1, y1, m1 * h1, y2, m2 * h1); }
function spline4(s, y0, m0, x1, y1, x2, y2, y3, m3) {
  const h0 = x1, h1 = x2 - x1, h2 = 1 - x2, d0 = (y1 - y0) / (h0 * h0), d1 = (y2 - y1) / (h1 * h1), d2 = (y3 - y2) / (h2 * h2), a = 2 * (1 / h0 + 1 / h1), b = 1 / h1, c = 2 * (1 / h1 + 1 / h2), r1 = 3 * (d0 + d1) - m0 / h0, r2 = 3 * (d1 + d2) - m3 / h2, D = a * c - b * b, m1 = (r1 * c - b * r2) / D, m2 = (a * r2 - b * r1) / D;
  return s < x1 ? herm(s / h0, y0, m0 * h0, y1, m1 * h0) : s < x2 ? herm((s - x1) / h1, y1, m1 * h1, y2, m2 * h1) : herm((s - x2) / h2, y2, m2 * h2, y3, m3 * h2);
}
/** never below m, and no edge where it stops */
const soft0 = (x, m) => { const z = (x - m) / 0.03; return z > 8 ? x : z < -8 ? m : m + 0.03 * Math.log(1 + Math.exp(z)); };
/** hip to ankle with the knee bent by k */
const legLen = (b, k) => Math.sqrt(b.thigh * b.thigh + b.shin * b.shin + 2 * b.thigh * b.shin * Math.cos(k));
function herm(t, a, p, b, q) { const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a + (t3 - 2 * t2 + t) * p + (3 * t2 - 2 * t3) * b + (t3 - t2) * q; }

/** where the ankle is when a foot stands on the ground pitched: over the heel, over the ball, over the toe */
function ankleOf(A, b, h, x, g, z, yaw, pit, f) {
  let y, fw, toe = 0, on = 0;
  if (pit >= 0) { const c = Math.cos(pit), s = Math.sin(pit); y = b.ankle * c + b.heelBack * s - h.heelSoft * sm(pit / 0.175); fw = b.heelBack * c - b.ankle * s - b.heelBack; }
  else {
    const p = -pit, m = h.toeMaxD * D2R, k = p * p / (p + m), c = Math.cos(p), s = Math.sin(p), u = b.ankle - b.ballH; y = u * c + b.ball * s; fw = u * s - b.ball * c + b.ball; toe = p;
    if (k > 0) { const kc = Math.cos(k), ks = Math.sin(k), tl = b.toeLen; y += b.ballH * kc + tl * ks; on = b.ballH * ks - tl * kc + tl; fw += on; toe = p - k; } else y += b.ballH;
  }
  A[0] = x + Math.sin(yaw) * fw; A[1] = g + y; A[2] = z + Math.cos(yaw) * fw; if (f) { f.toe = toe; f.onToe = on; }
}
/** a foot that turns while the ball is off the ground turns about the tip of the toe: how far that carries the ball aside */
function tip(f, b, s0, c0) {
  const e = f.twist - toeTurn(f.twist), r = b.toeLen - f.onToe, w = sm(f.onToe / 0.006) * r; f.tipX = w * (s0 - Math.sin(f.yaw + e)); f.tipZ = w * (c0 - Math.cos(f.yaw + e));
}
/** the toes stay where they are planted while the heel swings, as far as their joint allows */
const toeTurn = t => 0.42 * Math.tanh(t / 0.42);
const P0 = (P, i) => P[i];
/** ways to carry a foot over an edge, tried in this order: how soon it is level again, how far it first goes back */
const OVER_T = [0.75, 0.52, 0.36, 0.95, 0.75, 0.95], OVER_B = [0, 0, 0, 0.04, 0.07, 0.10], OVER_S = new Float64Array(20), OVER_P = new Float64Array(180);

/** slow noise with memory: damped springs knocked about at random; each channel has spread 1 */
class Slow {
  constructor(n, rnd, k = 1) {
    this.n = n; this.g = k; this.v = new Float64Array(n); this.rnd = rnd; const F = [0.07, 0.31, 1.15], K = [0.74, 0.58, 0.34];
    this.m = F.length; this.x = new Float64Array(n * 3); this.y = new Float64Array(n * 3); this.w = F.map(f => TAU * f); this.k = K; this.s = this.w.map(w => Math.sqrt(4 * 0.7 * w * w * w * 12));
    for (let i = 0; i < 900; i++) this.step(1 / 15);
  }
  step(dt) {
    const q = Math.sqrt(dt); for (let i = 0; i < this.n; i++) { let v = 0; for (let j = 0; j < 3; j++) { const a = i * 3 + j, w = this.w[j]; this.y[a] += (-w * w * this.x[a] - 1.4 * w * this.y[a]) * dt + this.s[j] * q * (this.rnd() - 0.5); this.x[a] += this.y[a] * dt; v += this.k[j] * this.x[a]; } this.v[i] = v * this.g; }
  }
}

// ---- turning in space, x y z w -------------------------------------------------------------------------
const _p = new Float64Array(3), _s = new Float64Array(2), _c = new Float64Array(2), _q0 = new Float64Array(4), _q1 = new Float64Array(4), _q2 = new Float64Array(4), _q3 = new Float64Array(4), _q1n = new Float64Array(4), _v = new Float64Array(3), _a = new Float64Array(3), _h = [new Float64Array(3), new Float64Array(3)];
function ypr(q, yaw, pitch, roll) { const a = Math.cos(yaw / 2), b = Math.sin(yaw / 2), c = Math.cos(pitch / 2), d = Math.sin(pitch / 2), e = Math.cos(roll / 2), f = Math.sin(roll / 2); q[0] = a * d * e + b * c * f; q[1] = b * c * e - a * d * f; q[2] = a * c * f - b * d * e; q[3] = a * c * e + b * d * f; return q; }
function mul(o, p, q) { const a = p[0], b = p[1], c = p[2], d = p[3], x = q[0], y = q[1], z = q[2], w = q[3]; o[0] = d * x + a * w + b * z - c * y; o[1] = d * y - a * z + b * w + c * x; o[2] = d * z + a * y - b * x + c * w; o[3] = d * w - a * x - b * y - c * z; return o; }
function slerp(o, p, q, t) { let d = p[0] * q[0] + p[1] * q[1] + p[2] * q[2] + p[3] * q[3], s = d < 0 ? -1 : 1; const a = 1 - t, b = t * s; let x = a * p[0] + b * q[0], y = a * p[1] + b * q[1], z = a * p[2] + b * q[2], w = a * p[3] + b * q[3]; const l = 1 / Math.hypot(x, y, z, w); o[0] = x * l; o[1] = y * l; o[2] = z * l; o[3] = w * l; return o; }
function rot(o, q, x, y, z) { const a = q[0], b = q[1], c = q[2], w = q[3], tx = 2 * (b * z - c * y), ty = 2 * (c * x - a * z), tz = 2 * (a * y - b * x); o[0] = x + w * tx + b * tz - c * ty; o[1] = y + w * ty + c * tx - a * tz; o[2] = z + w * tz + a * ty - b * tx; return o; }
function put(Q, j, q) { j *= 4; Q[j] = q[0]; Q[j + 1] = q[1]; Q[j + 2] = q[2]; Q[j + 3] = q[3]; }
function get(q, Q, j) { j *= 4; q[0] = Q[j]; q[1] = Q[j + 1]; q[2] = Q[j + 2]; q[3] = Q[j + 3]; return q; }
const _qq = new Float64Array(4), _vv = new Float64Array(3);
function child(P, Q, off, j) { const p = PARENT[j]; get(_qq, Q, p); rot(_vv, _qq, off[3 * j], off[3 * j + 1], off[3 * j + 2]); P[3 * j] = P[3 * p] + _vv[0]; P[3 * j + 1] = P[3 * p + 1] + _vv[1]; P[3 * j + 2] = P[3 * p + 2] + _vv[2]; }
/** frame from the up-axis along the bone and the hinge axis (left) */
function frame(Q, j, ux, uy, uz, lx, ly, lz) {
  const l = 1 / hyp3(ux, uy, uz); ux *= l; uy *= l; uz *= l; const m = 1 / hyp3(lx, ly, lz); lx *= m; ly *= m; lz *= m;
  const fx = ly * uz - lz * uy, fy = lz * ux - lx * uz, fz = lx * uy - ly * ux; // left x up = forward
  matq(Q, j, lx, ux, fx, ly, uy, fy, lz, uz, fz);
}
function matq(Q, j, a, b, c, d, e, f, g, h, i) {
  const t = a + e + i; let x, y, z, w; if (t > 0) { const s = 0.5 / Math.sqrt(t + 1); w = 0.25 / s; x = (h - f) * s; y = (c - g) * s; z = (d - b) * s; } else if (a > e && a > i) { const s = 2 * Math.sqrt(1 + a - e - i); w = (h - f) / s; x = 0.25 * s; y = (b + d) / s; z = (c + g) / s; } else if (e > i) { const s = 2 * Math.sqrt(1 + e - a - i); w = (c - g) / s; x = (b + d) / s; y = 0.25 * s; z = (f + h) / s; } else { const s = 2 * Math.sqrt(1 + i - a - e); w = (d - b) / s; x = (c + g) / s; y = (f + h) / s; z = 0.25 * s; }
  j *= 4; Q[j] = x; Q[j + 1] = y; Q[j + 2] = z; Q[j + 3] = w;
}
export { ypr, mul, rot, slerp, clamp, mix, sm, wrap, D2R, frame, get, put };
