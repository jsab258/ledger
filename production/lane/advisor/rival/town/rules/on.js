// The second town. Each of its changes stands behind a switch of its own, and a switch that is off is not there at all: no offer, no entry, no
// chance asked, no field in the save. With all of them off this is the first town to the letter (check/old.mjs compares a hundred lives).
// jobs: fewer thefts, and jobs that take days to prepare. court: an arrest goes on to a court. honest: a cab firm, a rider, a neighbour.
// lose: one person who stands by him and whom he can lose. answers: what he does shows in the streets and in the end. repeats: nothing three times a week.
// Owns: on.
export const ALL = ['jobs', 'court', 'honest', 'lose', 'answers', 'repeats'];
export const set = (W, l) => { const q = ALL.filter((k) => (l ?? ALL).includes(k)); if (q.length) W.on = q; };
export const on = (W, k) => !!W.on && W.on.includes(k);
