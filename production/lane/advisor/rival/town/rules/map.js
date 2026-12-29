// The map in metres and minutes. A game minute is two real seconds, so on foot 2.8 m go by in it, on a bike 10, in a car 18.
export const SPEED = { foot: 2.8, bike: 10, car: 18 };
const STREETS = 1.25, OFF = 14; // streets are a quarter longer than the crow flies; places off the Hook lie 14 minutes beyond its edge
export const metres = (D, a, b) => { if (a === b) return 0; const p = D.place[a]?.xy, q = D.place[b]?.xy; if (!p || !q) return 300; return Math.hypot(p[0] - q[0], p[1] - q[1]); };
export function minutes(D, a, b, how = 'foot') { if (a === b) return 0; const off = (D.place[a]?.off ? OFF : 0) + (D.place[b]?.off ? OFF : 0), m = metres(D, a, b) * STREETS; return Math.ceil(m / (off ? SPEED.car : SPEED[how])) + off; }
// the shops that have shut for good in the life that is being lived: said at the door of the town (town.js) before anything moves
let closed = null; export const shutFor = (s) => { closed = s ?? null; };
export const shutGood = (at, m) => !!closed?.[at] && m >= closed[at].m;
// a table where people meet, as long as there is one
export const tableAt = (D) => [D.roles.caff, D.roles.chips].find((p) => !closed?.[p]) ?? D.roles.office;
export const isOpen = (D, place, m) => { const p = D.place[place]; if (!p || closed?.[place]) return false; if (p.access === 'public') return true; const d = ((Math.floor(m / 1440) % 7) + 7) % 7, x = ((m % 1440) + 1440) % 1440; return p.hours.some((h) => h.days.includes(d) && x >= h.a && x < h.b); };
export const opensNext = (D, place, m) => { for (let t = Math.ceil(m / 30) * 30, i = 0; i < 48 * 8; i++, t += 30) if (isOpen(D, place, t)) return t; return null; };
export const outdoors = (D, place) => !D.place[place]?.indoor;
