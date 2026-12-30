// tricks.mjs - is there a sure trick? The same plan played over many nights: first every pair of ways in every manner, then the things
// a cheeky player tries. What wins nearly always is not a game any more.
//   node play/tricks.mjs ways [runs of each, 8]        every way in, into the office and out, by careful, bold and quick hands; the best ones again
//   node play/tricks.mjs cheek [runs of each, 40] [--only name] [--level n] [--stern n]
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import os from 'node:os';
import { run, Bot, KINDS } from './bots.mjs'; import { roomAt, inYard } from '../yard/sim/map.js'; const DT = 1 / 60, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

/** what a cheeky player does before (or instead of) the plain plan */
export const CHEEK = {
  /** nothing special: the same hands, to compare with */
  *plain() { },
  /** sits outside until the kettle is on and he sits, then goes */
  *tea() { yield* this.to(33.5, -1.4, { outside: true, near: 0.6, gait: 'walk', max: 60 }); for (let t = 0; t < 200; t += DT) { this.crouch(true); if (this.m?.sit && this.age() < 3 || this.t - (this.teaT ?? -99) < 5) return; yield; } },
  /** a stone to the far corner first, whatever he does, then straight on */
  *stone() { const p = this.g.p; const far = p.x < 20 ? [35, 25] : [5, 25]; for (let t = 0; t < 0.6; t += DT) { this.h.aim = true; this.h.tx = far[0]; this.h.tz = far[1]; yield; } this.h.aim = this.h.fire = true; this.h.tx = far[0]; this.h.tz = far[1]; yield; yield* this.wait(1.5); },
  /** makes a noise at one side, runs round the outside, comes in at the other */
  *round() { yield* this.to(23.3, 31.2, { outside: true, near: 0.5, gait: 'run', max: 60 }); yield* this.use(['door'], this.g.map.ways.gate.a, false); this.K = { ...this.K, ways: { low: 0, gate: 0, tin: 0, shed: 1, coal: 0 } }; yield* this.to(33.5, -1.4, { outside: true, near: 0.6, gait: 'run', max: 60 }); },
  /** the wireless up, loud, then away round the lorry and in while he goes to it */
  *wireless() { const w = this.g.map.hut.wireless; this.K = { ...this.K, ways: { low: 0, gate: 1, tin: 0, shed: 0, coal: 0 } }; while (!inYard(this.g.p.x, this.g.p.z)) { const id = 'gate', q = this.g.map.ways.gate; if (!(yield* this.to(q.a[0], q.a[1], { outside: true, near: 0.45, gait: 'run', max: 40 }))) { yield; continue; } yield* this.use(['door'], q.a, true); for (let t = 0; t < 2 && !inYard(this.g.p.x, this.g.p.z); t += DT) { this.move(q.b[0], q.b[1], 'walk'); yield; } this.usedIn = id; yield; } yield* this.to(w.at[0], w.at[1], { near: 0.5, max: 12 }); yield* this.use(['wireless'], w.at, false); yield* this.to(12, 22, { near: 1, max: 14, gait: 'crouch' }); yield* this.wait(3); },
  /** in the office: the fuse first, then all in the dark */
  *fuse() { this.fuseFirst = true; },
  /** puts out the lamp at the office first */
  *lamp() { this.lampFirst = true; },
  /** does not look at him at all: runs, breaks, grabs, runs */
  *sprint() { this.blind = true; },
  /** gets seen on purpose at the low wall till he has no breath left, then goes in */
  *tire() { const p = this.g.p; for (let n = 0; n < 4; n++) { const z = 21; if (!inYard(p.x, p.z)) { yield* this.to(-0.6, z, { outside: true, near: 0.5, gait: 'run', max: 40 }); yield* this.use(['vault'], [-0.6, p.z]); } for (let t = 0; t < 40 && this.mood !== 'sees'; t += DT) { const m = this.m; if (m && this.age() < 4 && this.dist() < 9) break; if (p.x > 2.4) this.move(1.4, z, 'walk'); yield; } for (let t = 0; t < 12 && this.dist() > 3.2; t += DT) yield; yield* this.use(['vault'], [0.55, clamp(p.z, 19.9, 22.1)], false, 2); yield* this.wait(4); } },
  /** walks behind his back all the time, takes the key when it hangs there, and does it while he is close in front */
  *shadow() { for (let t = 0; t < 45; t += DT) { const m = this.m, p = this.g.p; if (!inYard(p.x, p.z) || !m || this.age() > 3) break; const bx = m.x - Math.sin(m.face) * 2.6, bz = m.z - Math.cos(m.face) * 2.6; if (Math.hypot(bx - p.x, bz - p.z) > 0.4) this.move(bx, bz, 'crouch'); yield; } },
  /** the van's roof as a castle: up there whenever he comes, over the wall when he climbs */
  *van() { this.vanHide = true; },
  /** seen, he lets the tin fall, waits till he is forgiven, and takes it again */
  *beg() { this.K = { ...this.K, drop: 1 }; },
  /** rings him into his office from the box in the lane, then over the low wall while he is talking */
  *ring() { const k = this.g.map.phone; yield* this.to(k.x, 18.4, { outside: true, near: 0.4, gait: 'run', max: 60 }); for (let t = 0; t < 2 && this.g.p.z > k.at[1] + 0.12; t += DT) { this.move(k.at[0], k.at[1], 'walk'); yield; } yield* this.use(['ring'], k.at, false, 4); for (let t = 0; t < 5 && !this.g.phone.calls; t += DT) yield; for (let t = 0; t < 2 && this.g.p.z < 18.1; t += DT) { this.move(k.x, 18.4, 'run'); yield; } this.K = { ...this.K, ways: { low: 1, gate: 0, tin: 0, shed: 0, coal: 0 } }; },
  /** opens every door there is on the way in, so that it is open on the way out */
  *doors() { const M = this.g.map; for (const [id, d] of [['shed', 'back'], ['tin', 'fence'], ['gate', 'wicket']]) { const w = M.ways[id]; yield* this.to(w.a[0], w.a[1], { outside: true, near: 0.5, gait: 'walk', max: 60 }); if (M.doors[d].a < 0.5) yield* this.use(['door'], w.a, true); } },
};
class Cheeky extends Bot {
  constructor(g, kind, seed, how = {}) { super(g, kind, seed, how); this.first = CHEEK[how.cheek || 'plain']; this.ts = { n: 0 }; }
  *main() { yield* this.wait(0.3, false); yield* this.first.call(this); yield* super.main(); }
  *search() { const g = this.g; if (this.fuseFirst && !g.fuse && !this.fused) { this.fused = true; yield* this.to(21.4, 6.9, { near: 0.5, max: 6 }); yield* this.use(['fuse'], [21.4, 6.9], false, 1.5); } yield* super.search(); }
  *enterOffice() { const g = this.g; if (this.lampFirst && !this.lamped) { this.lamped = true; const a = g.map.lamps.find(l => !l.flood && l.on && Math.hypot(l.sw.x - 18, l.sw.z - 5) < 9); if (a) { yield* this.to(a.sw.x, a.sw.z, { near: 0.8, max: 20 }); yield* this.use(['lamp', 'switch', 'out'], [a.sw.x, a.sw.z], false, 1.2); yield* this.wait(1); } } yield* super.enterOffice(); }
  danger() { return this.blind ? false : super.danger(); }
  step(ev) { if (this.blind) { this.glimpsedAt = null; if (this.mood === 'sees' && this.name !== 'flee') this.fled = this.t; } if (this.vanHide && this.mood === 'sees' && this.g.p.on) { this.t += DT; this.sense(ev); const p = this.g.p, h = this.h = { mx: 0, mz: 0 }; const m = this.m; if (m && Math.hypot(m.x - p.x, m.z - p.z) < 1.4 || p.held) { h.mx = 1; if (p.near?.do === 'overVan') h.use = true; } return { ...h }; } return super.step(ev); }
}
export function cheek(kind, seed, name, o = {}) { return run(kind, seed, { ...o, Bot: Cheeky, how: { ...(o.how || {}), cheek: name } }); }

const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
async function all(jobs) { const n = Math.max(1, Math.min(os.cpus().length, +(process.env.CORES || 4))), res = []; await Promise.all(Array.from({ length: n }, (_, c) => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: jobs.filter((_, i) => i % n === c) }); w.on('message', m => res.push(m)); w.on('error', no); w.on('exit', ok); }))); return res; }
if (!isMainThread) { if (Array.isArray(workerData)) for (const j of workerData) { const r = cheek(j.kind, j.seed, j.cheek || 'plain', { how: j.how, level: j.level || 0, stern: j.stern || 0 }); parentPort.postMessage({ name: j.name, kind: j.kind, end: r.end, t: r.t, seen: r.s.seen, held: r.s.caught }); } }
else if (process.argv[1] === new URL(import.meta.url).pathname) {
  const A = process.argv.slice(2), N = +(A[1] && !A[1].startsWith('--') ? A[1] : 0), opt = k => { const i = A.indexOf('--' + k); return i < 0 ? undefined : A[i + 1]; };
  const show = (res, names, top = 1e9) => { const L = names.map(n => { const r = res.filter(q => q.name === n), t = r.map(q => q.t).sort((a, b) => a - b); return { n, w: pct(r.filter(q => q.end === 'away').length, r.length), seen: pct(r.filter(q => q.seen).length, r.length), t: t[t.length >> 1], c: r.length }; }).sort((a, b) => b.w - a.w).slice(0, top); for (const q of L) console.log(q.n.padEnd(34), String(q.w).padStart(3) + ' % away', ' seen', String(q.seen).padStart(3) + ' %', ' median', q.t.toFixed(0).padStart(4), 's  of', q.c); return L; };
  if (A[0] === 'ways') {
    const M = N || 8, jobs = [], names = []; for (const i of ['low', 'gate', 'tin', 'shed', 'coal']) for (const w of ['window', 'force', 'key']) for (const o of ['low', 'gate', 'tin', 'shed', 'coal', 'van']) for (const kind of ['careful', 'bold', 'fast']) { const name = `${kind} ${i} > ${w} > ${o}`, how = { ways: { low: 0, gate: 0, tin: 0, shed: 0, coal: 0, [i]: 1 }, tau: 400, office: { [w]: 1 }, onlyOut: o }; names.push([name, kind, how]); for (let s = 0; s < M; s++) jobs.push({ name, kind, how, seed: 11000 + s }); }
    const r = await all(jobs); const w = r.filter(q => q.end === 'away').length; console.log(`${jobs.length} runs, ${names.length} plans of ${M} each: ${pct(w, r.length)} % away. The twelve best, played again on ${M * 6} other nights:`); const best = names.map(([n, k, h]) => [n, k, h, r.filter(q => q.name === n && q.end === 'away').length]).sort((a, b) => b[3] - a[3]).slice(0, 12); const j2 = []; for (const [name, kind, how] of best) for (let s = 0; s < M * 6; s++) j2.push({ name, kind, how, seed: 12000 + s }); show(await all(j2), best.map(b => b[0]));
  } else {
    const M = N || 40, jobs = [], names = []; for (const c of Object.keys(CHEEK)) { if (opt('only') && opt('only') !== c) continue; for (const kind of ['careful', 'fast']) { const name = `${c} (${kind})`; names.push(name); for (let s = 0; s < M; s++) jobs.push({ name, kind, cheek: c, seed: 13000 + s, level: +(opt('level') || 0), stern: +(opt('stern') || 0) }); } } show(await all(jobs), names);
  }
}
