// people.js - three people. One code moves them all; what makes each himself is a short sheet of numbers.
// Taken from what real people of their age, sex and weight do (ref/people), leaning a little to the edge of the group, so that one knows them from afar.
//   body: the lengths (parts of the height). build: only how the grey figure looks. sheet: how he moves (1 = as anybody, ...D = degrees more).
export const PEOPLE = {
  // a lean man who is used to walking: long easy steps, chest a little forward, arms loose, looks about him
  frank: { name: 'Frank', age: 32, seed: 48, body: { height: 1.81, hipWidth: 0.047, shoulderWidth: 0.109 }, build: { girth: 0.97, shoulders: 1.06 },
    sheet: { stride: 1.05, width: 1.15, sway: 1, vigour: 1.05, armSwing: 1.05, elbowSwing: 0.62, elbowD: -1, armOutD: 1, tilt: -1, chestD: -2.5, headDown: -9, neckD: -8, toeD: 0, kneeD: 0, flat: -6, standKnee: -7, hipStand: -0.045, landD: 2, looks: 1.3, headTilt: 0.4, turnDown: 2.5, standWide: 1.05, restless: 1.0, wrist: 0.45, fist: 0.6 } },
  // twenty-five kilos too many: short steps on wide feet turned out, goes over from one leg to the other, leans back against the belly, arms held off by the body, back of the hand to the front
  ron: { name: 'Ron', age: 58, seed: 14, body: { height: 1.75, hipWidth: 0.052, shoulderWidth: 0.110, legs: 0.98 }, build: { girth: 1.16, belly: 0.85, shoulders: 1.02, limb: 1.12, leg: 1.06 },
    sheet: { stride: 0.88, width: 3.1, waddle: 0.4, sway: 1.7, vigour: 0.78, heavy: 1.5, armSwing: 0.85, elbowD: -1, elbowSwing: 0.45, armOutD: 9, armTwD: -8, palmD: 14, tilt: 3, chestD: -7, round: 0.10, headDown: -5, neckD: -8, toeD: 9, kneeD: 3, flat: 1, standKnee: -8, hipStand: -0.03, landD: -5, legTurn: 0.8,
      beat: { pRol: 0.65, pYaw: 0.9, cRol: 2.0, cYaw: 1.0, hRol: 1.3, hYaw: 0.8, hPit: 0.8 }, uneven: 1.25, looks: 0.7, headTilt: 0.5, turnDown: 3.5, standWide: 1.55, restless: 1.7, wrist: 0.5, fist: 1 } },
  // a small brisk woman: quick steps on a narrow line, the hips go, the chest turns and stays level, elbows bent and near the body
  rita: { name: 'Rita', age: 56, seed: 52, body: { height: 1.63, hipWidth: 0.0545, shoulderWidth: 0.0975 }, build: { girth: 0.99, hips: 1.18, bust: 0.9, shoulders: 0.90, limb: 0.88, leg: 1.02, hair: 1 },
    sheet: { stride: 0.90, width: 0.7, sway: 0.8, vigour: 0.98, heavy: 0.8, armSwing: 0.80, elbowD: 9, elbowSwing: 1.15, armOutD: -1, armTwD: 6, palmD: -5, tilt: 4, chestD: -3, round: 0.05, headDown: -8, neckD: -5, toeD: -4, kneeD: -1, flat: -5, standKnee: -7, hipStand: -0.045, landD: 1, legTurn: 1.35,
      beat: { pRol: 1.7, pYaw: 1.25, cRol: 0.55, cYaw: 1.45, hRol: 0.6, hYaw: 0.9 }, uneven: 0.9, looks: 1.0, headTilt: 0.5, turnDown: 3, standWide: 0.6, restless: 0.8, wrist: 0.35, fist: 0.5 } },
};
export const NAMES3 = Object.keys(PEOPLE);
