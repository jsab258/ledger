// One writer for each field, by watching. node check/writers.mjs [seeds]. The whole state is wrapped; every write is stopped and
// asked which rule file it came from. A field is its path with ids left out: deeds.*.sev, me.where, money.*. Two files on one path: a fault.
import fs from 'node:fs'; import path from 'node:path'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import { fileURLToPath } from 'node:url';
import { HOME, loadTown } from '../load.mjs'; import { begin, next, answer } from '../rules/town.js'; import { decide, STYLES } from '../play/franks.mjs';
const me = fileURLToPath(import.meta.url);
function watch(seed, style) {
  const D = loadTown(), by = {}, idset = new Set([...D.ids, D.roles.me, ...Object.keys(D.place), ...Object.keys(D.rivals.firms), 'street']), files = new Map(); Error.stackTraceLimit = 8; Error.prepareStackTrace = (_, s) => s;
  const fileOf = (u) => { let f = files.get(u); if (f === undefined) { const m = u?.match(/\/town\/rules\/([a-z]+)\.js$/); f = m ? m[1] : u && /\/town\/(play|check)\//.test(u) && !u.endsWith('writers.mjs') ? 'outside' : null; files.set(u, f); } return f; };
  const isId = (k) => typeof k === 'symbol' || /^\d+$/.test(k) || /[.|: ]/.test(k) || idset.has(k), names = new WeakMap(), proxies = new WeakMap(), raw = new WeakMap(); let on = true;
  const seen = (p) => { if (!on) return; let f = null; for (const s of new Error().stack) { f = fileOf(s.getFileName()); if (f) break; } if (!f) return; const q = (by[p] ??= {}); q[f] = (q[f] ?? 0) + 1; };
  const wrap = (o, p) => { if (o === null || typeof o !== 'object' || raw.has(o)) return o; let x = proxies.get(o); if (x) return x; names.set(o, p); x = new Proxy(o, {
    get: (t, k) => { const v = t[k]; if (typeof v !== 'object' || v === null || typeof k === 'symbol') return v; const y = proxies.get(v); if (y) return y; if (p === '' && !Object.prototype.propertyIsEnumerable.call(t, k)) return v; return wrap(v, `${p}${p ? '.' : ''}${isId(k) ? '*' : k}`); },
    set: (t, k, v, r) => { if (!(Array.isArray(t) && k === 'length')) seen(`${p}${p ? '.' : ''}${isId(k) ? '*' : String(k)}`); t[k] = raw.get(v) ?? v; return true; },
    deleteProperty: (t, k) => { seen(`${p}${p ? '.' : ''}${isId(k) ? '*' : String(k)}`); return delete t[k]; } }); proxies.set(o, x); raw.set(x, o); return x; };
  const W0 = begin(D, seed), W = wrap(W0, ''); let a, n = 0; while ((a = next(W, D))) { on = false; const id = decide(style, a, W, D); on = true; answer(W, D, id); if (++n > 4000) break; } return by;
}
if (!isMainThread) { for (const [s, y] of workerData) parentPort.postMessage(watch(s, y)); }
else {
  const n = Number(process.argv[2] ?? 2), jobs = []; for (const y of Object.keys(STYLES)) for (let s = 1; s <= n; s++) jobs.push([s, y]); const all = {}, W = 5; let done = 0; await Promise.all(Array.from({ length: W }, (_, i) => new Promise((ok, no) => { const w = new Worker(me, { workerData: jobs.filter((_, j) => j % W === i) }); w.on('message', (by) => { done++; for (const p in by) for (const f in by[p]) (all[p] ??= {})[f] = (all[p][f] ?? 0) + by[p][f]; }); w.on('error', no); w.on('exit', ok); })));
  const two = Object.entries(all).filter(([, f]) => Object.keys(f).length > 1).sort(), own = {}; for (const f of fs.readdirSync(path.join(HOME, 'rules'))) { const m = fs.readFileSync(path.join(HOME, 'rules', f), 'utf8').match(/\/\/ Owns: ([^\n]*)/); if (m) own[f.slice(0, -3)] = m[1]; }
  for (const [p, f] of two) console.log(`${p}  ${Object.entries(f).map(([k, v]) => k + ' ' + v).join(', ')}`);
  console.log(`${done} lives watched, ${Object.keys(all).length} fields written, ${two.length} by more than one file.`); fs.mkdirSync(path.join(HOME, 'out'), { recursive: true }); fs.writeFileSync(path.join(HOME, 'out', 'writers.json'), JSON.stringify(all)); process.exit(two.length ? 1 : 0);
}
