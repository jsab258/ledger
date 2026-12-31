// The second town. Each of its changes stands behind a switch of its own, and a switch that is off is not there at all: no offer, no entry, no
// chance asked, no field in the save. With all of them off this is the first town to the letter (check/old.mjs compares a hundred lives).
// jobs: fewer thefts, and jobs that take days to prepare. court: an arrest goes on to a court. honest: a cab firm, a rider, a neighbour.
// lose: one person who stands by him and whom he can lose. answers: what he does shows in the streets and in the end. repeats: nothing three times a week.
// The third town has six more. two: two people want the same hours of him. left: whoever is left out answers by the next evening. why: he can find
// out who saw it and who told. weeks: every week its own job and its own end. face: an answer at once, and no deed held up for ever. book: before
// the third, the sixth and the last week the town reads out what nobody has answered. With these six off it is the second town to the letter.
// Owns: on.
export const SECOND = ['jobs', 'court', 'honest', 'lose', 'answers', 'repeats'], THIRD = ['two', 'left', 'why', 'weeks', 'face', 'book'];
export const ALL = [...SECOND, ...THIRD];
// whoever switches on one of the six new ones gets the second town with it: they stand on its rules
export const set = (W, l) => { const has = l ?? ALL, under = has.some((k) => THIRD.includes(k)) ? SECOND : [], q = ALL.filter((k) => has.includes(k) || under.includes(k)); if (q.length) W.on = q; };
export const on = (W, k) => !!W.on && W.on.includes(k);
