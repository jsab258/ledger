// Whom somebody suspects when nobody has told him outright. Each reason is a thing he holds; the sum is only ever a guess.
// s: { frank: [reasons], darren: [reasons] } with reasons named as in numbers.suspect
export function suspects(s, N) {
  const U = N.suspect, sum = (list) => list.reduce((a, r) => a + (typeof r === 'string' ? U[r] : r), 0);
  const frank = Math.max(0, Math.min(1, sum(s.frank))), darren = Math.max(0, Math.min(1, sum(s.darren)));
  const who = Math.abs(frank - darren) < U.gap ? 'either' : frank > darren ? 'frank' : 'darren';
  return { who, frank, darren, firm: Math.max(frank, darren) >= U.firm };
}
