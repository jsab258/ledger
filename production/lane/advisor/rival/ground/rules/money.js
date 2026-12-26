// Every pound comes from somebody and goes to somebody. The purse is only what these lines add up to.
export function flow(S, pence, from, to, why) {
  S.flows.push({ min: S.min, pence, from, to, why });
  if (to === 'frank') S.frank.pence += pence;
  if (from === 'frank') S.frank.pence -= pence;
  return S.frank.pence;
}
export const inPocket = (S) => S.frank.pence;
export function owe(S, to, pence, what) {
  const o = { to, pence, what, min: S.min, paid: false };
  S.owed.push(o);
  return o;
}
// Sheila's count: what is there against the rent, and what is left over or short.
export function counted(pence, N) {
  const rent = N.money.rent;
  return pence >= rent ? { paid: true, over: pence - rent, short: 0 } : { paid: false, over: 0, short: rent - pence };
}
// Where the money in his pocket came from, in the order it came, spent money taken off the oldest first.
export function sources(S) {
  const pots = [];
  for (const f of S.flows) {
    if (f.to === 'frank') pots.push({ why: f.why, from: f.from, pence: f.pence });
    if (f.from === 'frank') {
      let left = f.pence;
      for (const p of pots) {
        const take = Math.min(p.pence, left);
        p.pence -= take;
        left -= take;
      }
    }
  }
  return pots.filter((p) => p.pence > 0);
}
// What is still to be paid for the glass: the pane, less what he has put on her counter for it.
export const glassLeft = (S, N, owner) => S.flows.reduce((n, f) => (f.from === 'frank' && f.to === (owner || 'rita') && f.why === 'glass' ? n - f.pence : n), N.money.glass);
