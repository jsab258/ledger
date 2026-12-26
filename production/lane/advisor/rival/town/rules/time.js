// The clock: minutes from Monday 15 October 1990, 00:00. One minute here is two real seconds. Light and weather are read
// from the day's row and the seed; nothing in this file is remembered.
export const DAY = 1440;
export const dayOf = (m) => Math.floor(m / DAY), minOf = (m) => ((m % DAY) + DAY) % DAY, wday = (m) => ((dayOf(m) % 7) + 7) % 7, weekOf = (m) => Math.floor(dayOf(m) / 7) + 1;
export const NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const hhmm = (m) => { const x = Math.round(minOf(m)); return `${String(Math.floor(x / 60) % 24).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`; };
// chance from a seed and a content key only: the same question always gets the same answer, however much happened before it
export const rnd = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h ^= h >>> 13; h = Math.imul(h, 1540483477); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
// one out of a list: each draws a lot of his own, so that one name more or less in the list changes nothing for the others
export const pick = (l, s) => { let b, v = -1; for (const x of l) { const r = rnd(`${s}|${x && typeof x === 'object' ? x.id ?? JSON.stringify(x) : x}`); if (r > v) { v = r; b = x; } } return b; };
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

export function weather(D, seed, m) {
  const d = Math.min(48, Math.max(0, dayOf(m))), date = D.cal[d].date, p = D.weights.find((w) => date >= w.from && date <= w.to) ?? D.weights.at(-1);
  const r = rnd(`${seed}|weather|${d}`), type = r < p.w.dry_day ? 'dry' : r < p.w.dry_day + p.w.drizzle_day ? 'drizzle' : 'rain', b = rnd(`${seed}|weather|${d}|${Math.floor(minOf(m) / 180)}`);
  if (type === 'dry') return 'dry_overcast'; if (type === 'drizzle') return b < 0.6 ? 'drizzle' : 'dry_overcast'; return b < 0.5 ? 'rain' : b < 0.8 ? 'drizzle' : 'dry_overcast';
}
// how wet the street is: it takes the wettest of now and the last hours, drying slowly, faster by day
export function wetness(D, seed, m) { let w = 0; for (let h = 0; h < 8; h++) { const x = D.sky[weather(D, seed, m - h * 60)].wet - h * (minOf(m) > 480 && minOf(m) < 1080 ? 0.2 : 0.08); if (x > w) w = x; } return Math.max(0.4, w); }
export const lampsLit = (D, m) => { const s = D.sun[Math.min(48, dayOf(m))], x = minOf(m); return x >= s.lampOn || x <= s.lampOff; };
export const isDark = (D, m) => { const s = D.sun[Math.min(48, dayOf(m))], x = minOf(m); return x > s.down + 25 || x < s.up - 25; };
// light on a face at a place: day 1, under a lamp 0.7, unlit street 0.25, a doorway or yard 0.12, a lit room 1
export function light(D, m, place, how) { const p = D.place[place]; if (!isDark(D, m)) return 1; if (how === 'dark') return 0.12; if (p?.indoor) return how === 'open' ? 1 : 0.12; return D.n['unlit_kinds'].includes(p?.kind) ? 0.25 : 0.7; }
export const band = (D, m) => { const x = minOf(m); return (D.bands.find((b) => (b.a < b.b ? x >= b.a && x < b.b : x >= b.a || x < b.b)) ?? D.bands[0]).id; };
