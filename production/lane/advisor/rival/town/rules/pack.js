// The save: the whole state as text, small and exact. Every string that is used twice stands once in a table; an entry of the
// record is a row of values; what can be worked out again (an entry's name, the index, whom it touches) is left out.
// Owns nothing.
const COLS = ['m', 'r', 'k', 'who', 'to', 'at', 'n', 'mt', 'settles', 'lifts', 'here', 'knows', 'b', 'c', 'v'];
const nameOf = (x) => `${Math.round(x.m)}.${x.k}.${x.who ?? ''}.${x.to ?? ''}`; const touch = (x) => [...(x.who ? ['p:' + x.who] : []), ...(x.to ? ['p:' + x.to] : [])];
const same = (a, b) => a.length === b.length && a.every((k, i) => k === b[i]);
export function pack(W) {
  const seen = {}, log = W.log.map((x) => { let id = nameOf(x); while (seen[id]) id += "'"; seen[id] = 1; if (id !== x.id) throw new Error('an entry lost its name: ' + x.id); const own = touch(x), head = x.c.filter((k) => !own.includes(k)), exact = same([...new Set([...head, ...own])], x.c); const row = COLS.map((k) => (k === 'c' ? (exact ? (head.length ? head : 0) : { all: x.c }) : k === 'v' ? (x.v === 1 ? 0 : x.v + 1) : k === 'b' ? (x.b.length ? x.b : 0) : x[k] ?? 0)); while (row.at(-1) === 0) row.pop(); return row; });
  const rest = {}; for (const k of Object.keys(W)) if (k !== 'log' && k !== 'index') rest[k] = W[k]; const tree = JSON.parse(JSON.stringify({ rest, log })), n = new Map(), walk = (v) => { if (typeof v === 'string') n.set(v, (n.get(v) ?? 0) + 1); else if (v && typeof v === 'object') { if (!Array.isArray(v)) for (const k of Object.keys(v)) n.set(k, (n.get(k) ?? 0) + 1); for (const k in v) walk(v[k]); } }; walk(tree);
  const table = [...n].filter(([s, c]) => c > 1 && (s.length - 4) * c > s.length).sort((a, b) => b[1] - a[1]).map(([s]) => s), at = new Map(table.map((s, i) => [s, '~' + i.toString(36)])), swap = (s) => at.get(s) ?? (s[0] === '~' ? '~~' + s : s), put = (v) => (typeof v === 'string' ? swap(v) : Array.isArray(v) ? v.map(put) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, q]) => [swap(k), put(q)])) : v);
  return JSON.stringify({ v: 1, table, ...put(tree) });
}
export function unpack(text) {
  const S = JSON.parse(text), back = (s) => (s[0] !== '~' ? s : s[1] === '~' ? s.slice(2) : S.table[parseInt(s.slice(1), 36)]), get = (v) => (typeof v === 'string' ? back(v) : Array.isArray(v) ? v.map(get) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, q]) => [back(k), get(q)])) : v), key = (k) => (S.table.includes(k) ? '~' + S.table.indexOf(k).toString(36) : k);
  const rest = get(S[key('rest')]), index = {}, log = S[key('log')].map((r0) => { const r = get(r0), x = { id: '' }; COLS.forEach((k, i) => { const v = r[i]; if (k === 'b') x.b = v || []; else if (k === 'c') x.c = v && v.all ? v.all : [...new Set([...(v || []), ...touch(x)])]; else if (k === 'v') x.v = v ? v - 1 : 1; else if (k === 'm') x.m = v ?? 0; else if (v !== undefined && v !== 0) x[k] = v; }); let id = nameOf(x); while (index[id] !== undefined) id += "'"; x.id = id; index[id] = -1; return x; }); log.forEach((x, i) => { index[x.id] = i; }); return { ...rest, log, index };
}
