// Money: every penny that moves goes from one pot to another, in one entry, so that the sums can be done again from the record.
// His pots: pocket (lawful, on him), dirty (night money, on him), tin (the firm's, lawful), night (night money put by), bank.
// Everyone else is a pot too ("p:who"), and so are the shops, the council and the street. Debts and favours stand in one list.
// Owns: money, debts.
import { note, use, entry } from './record.js';
export const MINE = ['pocket', 'dirty', 'tin', 'night', 'bank'];
export const start = (W, D) => { W.money = { pocket: Math.round(D.t['econ.start_pocket_pounds'] * 100), dirty: 0, tin: Math.round(D.t['econ.rent_week1_tin_found_pounds'] * 100), night: 0, bank: 0, town: 0 }; W.money.town = -W.money.pocket - W.money.tin; W.debts = []; };
// pays: [[from, to, pence], ...]; the entry is refused whole when one of his pots cannot bear it
export function move(W, e, pays) { pays = pays.filter((p) => p[2] > 0).map(([a, b, p]) => [a, b, Math.round(p)]); const need = {}; for (const [a, , p] of pays) if (MINE.includes(a)) need[a] = (need[a] ?? 0) + p; for (const a in need) if (W.money[a] < need[a]) return null;
  for (const [a, b, p] of pays) { W.money[a] = (W.money[a] ?? 0) - p; W.money[b] = (W.money[b] ?? 0) + p; } use(W, 'purse.move', pays.length); return note(W, { ...e, n: { ...(e.n ?? {}), pay: pays }, c: [...(e.c ?? []), ...(pays.some((p) => MINE.includes(p[0]) || MINE.includes(p[1])) ? ['purse'] : [])] }); }
export const onHim = (W) => W.money.pocket + W.money.dirty;
export const worth = (W) => MINE.reduce((s, k) => s + W.money[k], 0);
// what he pays out of: night money first for small things nobody asks about, lawful money for what leaves paper
export function out(W, pence, to, how = {}) { const clean = how.clean, order = clean ? ['pocket', ...(how.office ? ['tin'] : [])] : pence > 2000 && !how.dirty ? ['pocket', 'dirty', ...(how.office ? ['tin', 'night'] : [])] : ['dirty', 'pocket', ...(how.office ? ['night', 'tin'] : [])]; if (how.bank) order.push('bank'); const pays = []; let left = pence; for (const a of order) { const x = Math.min(left, W.money[a]); if (x > 0) { pays.push([a, to, x]); left -= x; } } return left > 0 ? null : pays; }
export const spend = (W, e, pence, to, how) => { const p = out(W, pence, to, how); return p ? move(W, e, p) : null; };
// one ledger for what is owed, either way: money or a favour
export function owe(W, d) { const id = `debt.${d.who}.${d.to}.${d.what}.${Math.round(W.now)}`; W.debts.push({ id, who: d.who, to: d.to, what: d.what, pence: d.pence ?? 0, why: d.why, from: d.from, open: true, m: W.now }); use(W, 'purse.debt'); return id; }
export const debt = (W, id) => W.debts.find((d) => d.id === id); export const owed = (W, who, to, what) => W.debts.filter((d) => d.open && d.who === who && d.to === to && (!what || d.what === what));
export const lower = (W, id, pence, by) => { const d = debt(W, id); if (!d) return; d.pence = Math.max(0, d.pence - pence); if (!d.pence) { d.open = false; d.by = by; } use(W, 'purse.debt'); };
export const strike = (W, id, by) => { const d = debt(W, id); if (d) { d.open = false; d.by = by; } };
export const gbp = (p) => (p % 100 ? `£${(p / 100).toFixed(2)}` : `£${p / 100}`);
export { entry };
